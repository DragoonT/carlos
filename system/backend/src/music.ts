/**
 * @file The music in the home's Music folder: every audio file found under it, grouped into
 * records by folder (a disc folder joining its album folder), with each record's cover. Tags are
 * read straight from the files (audio-tags) with GStreamer only as a fallback; the index under
 * ~/.cache/carlos/music makes a later start immediate. A JPEG or PNG cover is served as it is,
 * and only a larger or other picture goes through gst-launch-1.0. The page never learns a path:
 * it gets an opaque id per track and a keyed loopback URL, and only files whose real location is
 * under Music are served.
 */
import albumModel from "@carlos/models/album.ts";
import trackModel from "@carlos/models/track.ts";
import { createHash, randomBytes } from "node:crypto";
import {
  closeSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  readSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import type { Dirent } from "node:fs";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { tmpdir } from "node:os";
import type { MusicAlbum, MusicCover, MusicTrack, MusicTrackData } from "../contract.ts";
import { readAudioTags, readEmbeddedPicture } from "./audio-tags.ts";
import { groupMusicRecords, isDiscFolder, type MusicRecord } from "./music-records.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { asyncMethod, defineService, type Service } from "../host/service.ts";

export interface MusicOptions {
  run?: Runner;
  system?: string;
  now?: () => number;
  /** Told each time a scan's progress changes (musicReading). */
  emit?: (event: string, value: unknown) => void;
}

const AUDIO = new Set([".flac", ".mp3", ".ogg", ".opus", ".m4a", ".wav"]);
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png"]);
const COVER_BASES = ["cover", "folder", "front"];
const INDEX_VERSION = 2;
/** A second walk of the folders is skipped this soon after the last one, once something was loaded. */
const WALK_INTERVAL_MS = 10000;
/** How many files are read between yields of a scan, so the page's calls are answered meanwhile. */
const YIELD_EVERY = 20;
/** A scan reading more than this many files reports its progress. */
const PROGRESS_THRESHOLD = 40;
/** The minimum time between progress events while reading. */
const PROGRESS_INTERVAL_MS = 200;
/** How often the very first scan brings the album and track rows in step with what it has read. */
const INTERIM_INTERVAL_MS = 1500;
/** A picture this small that is already JPEG or PNG is answered without a converter. */
const MAX_DIRECT_COVER = 500 * 1024;
/** The smallest fallback sidecar picture picked by size. */
const MIN_LARGEST_COVER = 20 * 1024;

const isAudio = (name: string): boolean => AUDIO.has(extname(name).toLowerCase());

const sha = (value: string): string => createHash("sha1").update(value).digest("hex").slice(0, 20);

const idOf = (value: string): string => sha(value);

const dataUrl = (bytes: Uint8Array): string =>
  "data:image/jpeg;base64," + Buffer.from(bytes).toString("base64");

const imageMime = (bytes: Uint8Array): string => {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  return "";
};

const directDataUrl = (bytes: Uint8Array): string => {
  if (bytes.length === 0 || bytes.length > MAX_DIRECT_COVER) return "";
  const mime = imageMime(bytes);
  if (mime.length === 0) return "";
  return "data:" + mime + ";base64," + Buffer.from(bytes).toString("base64");
};

const secondsOf = (text: string): number => {
  const match = /(\d+):(\d{1,2}):(\d{2})(?:\.(\d+))?/.exec(text);
  if (match === null) return 0;
  const fraction = match[4] === undefined ? 0 : Number("0." + match[4]);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]) + fraction;
};

interface Tags {
  [key: string]: string;
}

/** The tags and duration in `gst-discoverer-1.0 -v`'s output; the first value of a key wins. */
export const parseDiscoverer = (stdout: string): { duration: number; tags: Tags } => {
  const tags: Tags = {};
  let duration = 0;
  for (const line of stdout.split(/\r?\n/)) {
    const trimmed = line.trim();
    const at = trimmed.indexOf(":");
    if (at <= 0) continue;
    const key = trimmed.slice(0, at).trim().toLowerCase();
    const value = trimmed.slice(at + 1).trim();
    if (key === "duration") {
      duration = secondsOf(value);
      continue;
    }
    if (!/^[a-z][a-z ]*$/.test(key)) continue;
    if (Object.hasOwn(tags, key)) continue;
    tags[key] = value;
  }
  return { duration, tags };
};

/** The art in a `gst-launch-1.0 -m` tag message, if it printed one. */
export const parseEmbeddedArt = (stdout: string): Uint8Array | null => {
  // The message escapes punctuation inside its quoted taglist: `image\=\(sample\)<hex>:`.
  const flat = stdout.replace(/\\/g, "");
  const match = /image=\(sample\)([0-9a-fA-F]+):/.exec(flat);
  if (match === null || match[1] === undefined) return null;
  return Buffer.from(match[1], "hex");
};

const yearOf = (value: string | undefined): number => {
  if (value === undefined) return 0;
  const match = /^(\d{4})/.exec(value.trim());
  return match === null ? 0 : Number(match[1]);
};

const numberIn = (value: string | undefined): number => {
  if (value === undefined) return 0;
  const match = /^(\d+)/.exec(value.trim());
  return match === null ? 0 : Number(match[1]);
};

const typeOf = (path: string): string => {
  switch (extname(path).toLowerCase()) {
    case ".mp3":
      return "audio/mpeg";
    case ".ogg":
    case ".opus":
      return "audio/ogg";
    case ".m4a":
      return "audio/mp4";
    case ".wav":
      return "audio/wav";
    default:
      return "audio/flac";
  }
};

interface Tagged {
  path: string;
  relative: string;
  kind: string;
  size: number;
  mtime: number;
  title: string;
  artist: string;
  albumArtist: string;
  album: string;
  year: number;
  track: number;
  duration: number;
  hasImage: boolean;
}

interface Cover {
  /** A sidecar image, or a track whose embedded art is used. */
  path: string;
  embedded: boolean;
  mtime: number;
  /** A data URL already answered, so a later call reads nothing. */
  data: string;
}

interface AlbumRecord {
  album: MusicAlbum;
  cover: Cover | null | undefined;
  kind: string;
  folder: string;
  songs: Tagged[];
}

interface FoundFile {
  path: string;
  relative: string;
  kind: string;
  size: number;
  mtime: number;
}

export class Music {
  home: string;
  run: Runner;
  /** Asked of every stream request: a page that does not know it gets nothing. */
  token: string;
  root: string;
  systemRoot: string;
  albums: MusicAlbum[];
  records: Map<string, AlbumRecord>;
  files: Map<string, FoundFile>;
  entries: Map<string, Tagged>;
  cacheSet: boolean;
  indexLoaded: boolean;
  lastWalk: number;
  now: () => number;
  emit: (event: string, value: unknown) => void;
  rowsReady: boolean;
  rowsWait: Promise<void> | null;
  syncChain: Promise<void>;
  scanning: Promise<void> | null;
  private watch: ReturnType<typeof setInterval> | null = null;

  constructor(home: string, options: MusicOptions = {}) {
    this.home = home;
    this.run = options.run ?? defaultRun;
    this.now = options.now ?? (() => Date.now());
    this.emit = options.emit ?? (() => undefined);
    // The key in the stream URL is all that guards it, so it comes from the system's secure random
    // source, as the camera's does.
    this.token = randomBytes(16).toString("hex");
    this.root = join(home, "Music");
    this.systemRoot = options.system ?? "";
    this.albums = [];
    this.records = new Map();
    this.files = new Map();
    this.entries = new Map();
    this.cacheSet = false;
    this.indexLoaded = false;
    this.lastWalk = -1;
    this.rowsReady = false;
    this.rowsWait = null;
    this.syncChain = Promise.resolve();
    this.scanning = null;
    this.loadIndex();
  }

  /**
   * Every album in Music. Before anything was read the scan is waited for; once the index was
   * loaded the albums answer at once (the album and track rows are written first) and the rescan
   * carries on behind.
   */
  async library(): Promise<MusicAlbum[]> {
    if (!this.indexLoaded) {
      await this.refresh();
    } else {
      if (!this.rowsReady) await this.ensureRows();
      void this.refresh().catch(() => undefined);
    }
    return this.albums.map((album) => ({ ...album, tracks: album.tracks.map((track) => ({ ...track })) }));
  }

  /** Small covers as JPEG or PNG data URLs, at most two made at a time. */
  async covers(albumIds: string[]): Promise<MusicCover[]> {
    const valid: string[] = [];
    for (const albumId of albumIds) {
      if (typeof albumId !== "string" || albumId.length === 0) continue;
      if (!valid.includes(albumId)) valid.push(albumId);
    }
    let unknown = false;
    for (const albumId of valid) {
      if (!this.records.has(albumId)) {
        unknown = true;
        break;
      }
    }
    if (unknown) await this.refresh();
    const wanted: string[] = [];
    for (const albumId of valid) if (this.records.has(albumId)) wanted.push(albumId);
    const covers: MusicCover[] = [];
    for (let i = 0; i < wanted.length; i += 2) {
      const made = await Promise.all(wanted.slice(i, i + 2).map((albumId) => this.coverFor(albumId)));
      for (const cover of made) if (cover !== null) covers.push(cover);
    }
    return covers;
  }

  /**
   * The real file for a track id, with symlinks resolved, or null when it is not under the root it
   * was found in.
   * @param trackId
   */
  async file(trackId: string): Promise<string | null> {
    let found = this.files.get(trackId);
    if (found === undefined) {
      await this.refresh();
      found = this.files.get(trackId);
    }
    if (found === undefined) return null;
    const root = found.kind === "system" ? this.systemRoot : this.root;
    if (root.length === 0) return null;
    try {
      return this.under(root, found.path);
    } catch {
      return null;
    }
  }

  /**
   * A loopback URL the page's <audio> can load, with this instance's key.
   * @param trackId
   * @param origin
   */
  async url(trackId: string, origin: string): Promise<string> {
    if (origin.length === 0) return "";
    if ((await this.file(trackId)) === null) return "";
    return origin + "/music/" + encodeURIComponent(trackId) + "?k=" + this.token;
  }

  /**
   * Resolve a path under Music and refuse anything whose real location is outside it, or that is
   * not a regular audio file.
   * @param path
   */
  resolve(path: string): string {
    return this.under(this.root, path);
  }

  /** Resolve a path under the system folder, with the same check as the home folder's. */
  resolveSystem(path: string): string {
    if (this.systemRoot.length === 0) throw new Error("no system music");
    return this.under(this.systemRoot, path);
  }

  /** Resolve a path under `root`, refusing one whose real location is outside it. */
  private under(root: string, path: string): string {
    const base = realpathSync(root);
    const real = realpathSync(resolve(root, path));
    if (real !== base && !real.startsWith(base + sep)) throw new Error("outside Music");
    if (!statSync(real).isFile()) throw new Error("not a file");
    if (!isAudio(real)) throw new Error("not audio");
    return real;
  }

  /** The bytes of a file from `start` for `length` bytes, without reading the rest. */
  read(path: string, start: number, length: number): Uint8Array {
    const fd = openSync(path, "r");
    try {
      const buffer = Buffer.alloc(length);
      const read = readSync(fd, buffer, 0, length, start);
      return buffer.subarray(0, read);
    } finally {
      closeSync(fd);
    }
  }

  /** The content type of a track. */
  typeOf(path: string): string {
    return typeOf(path);
  }

  /**
   * A track's whole file, base64, with its media type, for the page's blob: URL; empty for a track
   * that is not there or a file too large to send at once (over 64 MB).
   * @param trackId
   */
  async track(trackId: string): Promise<MusicTrackData> {
    const path = await this.file(trackId);
    if (path === null) return { type: "", data: "" };
    try {
      const size = statSync(path).size;
      if (size <= 0 || size > 64 * 1024 * 1024) return { type: "", data: "" };
      return { type: typeOf(path), data: Buffer.from(this.read(path, 0, size)).toString("base64") };
    } catch {
      return { type: "", data: "" };
    }
  }

  private async refresh(): Promise<void> {
    if (this.scanning !== null) return this.scanning;
    if (this.cacheSet && this.lastWalk >= 0 && this.now() - this.lastWalk < WALK_INTERVAL_MS) return;
    this.scanning = this.scan().finally(() => {
      this.scanning = null;
    });
    return this.scanning;
  }

  private async scan(): Promise<void> {
    this.lastWalk = this.now();
    const found: FoundFile[] = [];
    for (const file of this.walk(this.root, "home")) found.push(file);
    if (this.systemRoot.length > 0) {
      for (const file of this.walk(this.systemRoot, "system")) found.push(file);
    }
    await this.yieldNow();
    const next = new Map<string, Tagged>();
    const previous = this.entries;
    const firstScan = !this.indexLoaded && !this.cacheSet;
    let toRead = 0;
    for (const file of found) {
      const cached = previous.get(file.kind + "\u0000" + file.relative);
      if (cached === undefined || cached.size !== file.size || cached.mtime !== file.mtime) toRead += 1;
    }
    const reporting = toRead > PROGRESS_THRESHOLD;
    let progressDone = 0;
    let lastProgress = this.now();
    if (reporting) this.emit("musicReading", { done: 0, total: toRead });
    let lastInterim = this.now();
    let processed = 0;
    for (const file of found) {
      const key = file.kind + "\u0000" + file.relative;
      const cached = previous.get(key);
      let tagged: Tagged;
      const reused = cached !== undefined && cached.size === file.size && cached.mtime === file.mtime;
      if (reused && cached !== undefined) {
        tagged = {
          path: file.path,
          relative: file.relative,
          kind: file.kind,
          size: file.size,
          mtime: file.mtime,
          title: cached.title,
          artist: cached.artist,
          albumArtist: cached.albumArtist,
          album: cached.album,
          year: cached.year,
          track: cached.track,
          duration: cached.duration,
          hasImage: cached.hasImage,
        };
      } else {
        tagged = await this.tag(file.path, file.relative, file.kind, file.size, file.mtime);
        progressDone += 1;
        if (reporting && progressDone < toRead && this.now() - lastProgress >= PROGRESS_INTERVAL_MS) {
          lastProgress = this.now();
          this.emit("musicReading", { done: progressDone, total: toRead });
        }
      }
      next.set(key, tagged);
      processed += 1;
      if (firstScan && processed < found.length && this.now() - lastInterim >= INTERIM_INTERVAL_MS) {
        const partial: Tagged[] = [];
        for (const entry of next.values()) partial.push(entry);
        this.entries = next;
        this.applyTagged(partial);
        await this.syncRows(false);
        lastInterim = this.now();
      }
      if (processed % YIELD_EVERY === 0) await this.yieldNow();
    }
    if (reporting) this.emit("musicReading", { done: toRead, total: toRead });
    this.entries = next;
    const list: Tagged[] = [];
    for (const entry of next.values()) list.push(entry);
    this.applyTagged(list);
    this.cacheSet = true;
    this.saveIndex();
    await this.syncRows(true);
    this.rowsReady = true;
  }

  private applyTagged(tagged: Tagged[]): void {
    const byKind = new Map<string, Tagged[]>();
    for (const song of tagged) {
      const list = byKind.get(song.kind);
      if (list === undefined) byKind.set(song.kind, [song]);
      else list.push(song);
    }
    const grouped: MusicRecord[] = [];
    for (const kind of ["home", "system"]) {
      const list = byKind.get(kind);
      if (list === undefined) continue;
      const root = kind === "system" ? this.systemRoot : this.root;
      const rootName = basename(root) || "Music";
      for (const record of groupMusicRecords(list, rootName)) grouped.push(record);
    }
    const albums: MusicAlbum[] = [];
    const records = new Map<string, AlbumRecord>();
    const files = new Map<string, FoundFile>();
    for (const record of grouped) {
      const albumId = idOf(record.kind + "\u0000" + record.folder);
      const tracks: MusicTrack[] = [];
      const songs: Tagged[] = [];
      for (const recorded of record.songs) {
        const song = recorded.song;
        const trackId = song.kind === "system" ? idOf("system:" + song.relative) : idOf(song.relative);
        files.set(trackId, { path: song.path, relative: song.relative, kind: song.kind, size: song.size, mtime: song.mtime });
        tracks.push({ id: trackId, title: recorded.title, artist: recorded.artist, track: recorded.track, duration: song.duration });
        songs.push(song);
      }
      const album: MusicAlbum = {
        id: albumId,
        name: record.name,
        artist: record.artist,
        year: record.year,
        tracks,
      };
      albums.push(album);
      records.set(albumId, { album, cover: undefined, kind: record.kind, folder: record.folder, songs });
    }
    this.albums = albums;
    this.records = records;
    this.files = files;
  }

  private indexPath(): string {
    return join(this.home, ".cache/carlos/music/index.json");
  }

  private loadIndex(): void {
    const raw = readJson(this.indexPath());
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return;
    const record = raw as Record<string, unknown>;
    if (record["version"] !== INDEX_VERSION) return;
    const files = record["files"];
    if (!Array.isArray(files)) return;
    const entries = new Map<string, Tagged>();
    for (const value of files as unknown[]) {
      const entry = this.entryFromIndex(value);
      if (entry !== null) entries.set(entry.kind + "\u0000" + entry.relative, entry);
    }
    this.entries = entries;
    const list: Tagged[] = [];
    for (const entry of entries.values()) list.push(entry);
    this.applyTagged(list);
    this.cacheSet = true;
    this.indexLoaded = true;
    this.rowsReady = false;
    this.lastWalk = -1;
  }

  private entryFromIndex(value: unknown): Tagged | null {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const record = value as Record<string, unknown>;
    const kind = record["kind"];
    if (kind !== "home" && kind !== "system") return null;
    const relative = record["relative"];
    if (typeof relative !== "string" || relative.length === 0 || relative.startsWith("/")) return null;
    for (const part of relative.split("/")) {
      if (part === "" || part === "." || part === "..") return null;
    }
    const size = record["size"];
    const mtime = record["mtime"];
    if (typeof size !== "number" || !Number.isFinite(size) || size < 0) return null;
    if (typeof mtime !== "number" || !Number.isFinite(mtime) || mtime < 0) return null;
    const tagsValue = record["tags"];
    if (typeof tagsValue !== "object" || tagsValue === null || Array.isArray(tagsValue)) return null;
    const tags = tagsValue as Record<string, unknown>;
    const title = tags["title"];
    const artist = tags["artist"];
    const albumArtist = tags["albumArtist"];
    const album = tags["album"];
    const year = tags["year"];
    const track = tags["track"];
    const duration = tags["duration"];
    const hasImage = tags["hasImage"];
    if (typeof title !== "string" || typeof artist !== "string" || typeof albumArtist !== "string" || typeof album !== "string") return null;
    if (typeof year !== "number" || !Number.isFinite(year)) return null;
    if (typeof track !== "number" || !Number.isFinite(track)) return null;
    if (typeof duration !== "number" || !Number.isFinite(duration)) return null;
    if (typeof hasImage !== "boolean") return null;
    let base = kind === "system" ? this.systemRoot : this.root;
    if (base.length === 0) return null;
    try {
      base = realpathSync(base);
    } catch {
      // The folder may only be created later; the stored relative path still names the file.
    }
    return {
      path: join(base, relative),
      relative,
      kind,
      size,
      mtime,
      title,
      artist,
      albumArtist,
      album,
      year,
      track,
      duration,
      hasImage,
    };
  }

  private saveIndex(): void {
    const files: Record<string, unknown>[] = [];
    for (const entry of this.entries.values()) {
      files.push({
        kind: entry.kind,
        relative: entry.relative,
        size: entry.size,
        mtime: entry.mtime,
        tags: {
          title: entry.title,
          artist: entry.artist,
          albumArtist: entry.albumArtist,
          album: entry.album,
          year: entry.year,
          track: entry.track,
          duration: entry.duration,
          hasImage: entry.hasImage,
        },
      });
    }
    try {
      writeJson(this.indexPath(), { version: INDEX_VERSION, files });
    } catch {
      // The index is a cache: a write that fails only means the next start reads the files again.
    }
  }

  /** The `album` and `track` rows brought in step with a scan: new ones added in bulk, changed ones edited, gone ones removed. */
  private syncRows(prune = true): Promise<void> {
    const run = (): Promise<void> => this.doSyncRows(prune);
    const next = this.syncChain.then(run, run);
    this.syncChain = next.catch(() => undefined);
    return next;
  }

  private ensureRows(): Promise<void> {
    if (this.rowsReady) return Promise.resolve();
    if (this.rowsWait === null) {
      this.rowsWait = this.syncRows().then(() => {
        this.rowsReady = true;
        this.rowsWait = null;
      });
    }
    return this.rowsWait;
  }

  private async doSyncRows(prune: boolean): Promise<void> {
    const albums = this.albums;
    const albumRows = new Map<string, Record<string, unknown>>();
    for (const row of await albumModel.getAll({})) albumRows.set(String(row["id"]), row);
    const trackRows = new Map<string, Record<string, unknown>>();
    for (const row of await trackModel.getAll({})) trackRows.set(String(row["id"]), row);
    const albumAdds: Array<{ id: string; name: string; artist: string; year: number; system: boolean }> = [];
    const trackAdds: Array<{ id: string; album: string; title: string; artist: string; track: number; duration: number }> = [];
    for (const album of albums) {
      const row = albumRows.get(album.id);
      albumRows.delete(album.id);
      const system = this.records.get(album.id)?.kind === "system";
      if (row === undefined) albumAdds.push({ id: album.id, name: album.name, artist: album.artist, year: album.year, system });
      else if (row["name"] !== album.name || row["artist"] !== album.artist || row["year"] !== album.year || row["system"] !== system) {
        await albumModel.edit(album.id, { name: album.name, artist: album.artist, year: album.year, system });
      }
      for (const track of album.tracks) {
        const kept = trackRows.get(track.id);
        trackRows.delete(track.id);
        const fields = { album: album.id, title: track.title, artist: track.artist, track: track.track, duration: track.duration };
        if (kept === undefined) trackAdds.push({ id: track.id, ...fields });
        else if (
          kept["album"] !== fields.album ||
          kept["title"] !== fields.title ||
          kept["artist"] !== fields.artist ||
          kept["track"] !== fields.track ||
          kept["duration"] !== fields.duration
        ) {
          await trackModel.edit(track.id, fields);
        }
      }
    }
    if (albumAdds.length > 0) await albumModel.addMany(albumAdds);
    if (trackAdds.length > 0) await trackModel.addMany(trackAdds);
    if (prune) {
      const goneTracks: string[] = [];
      for (const id of trackRows.keys()) goneTracks.push(id);
      if (goneTracks.length > 0) await trackModel.removeAll({ id: { in: goneTracks } });
      const goneAlbums: string[] = [];
      for (const id of albumRows.keys()) goneAlbums.push(id);
      if (goneAlbums.length > 0) await albumModel.removeAll({ id: { in: goneAlbums } });
    }
  }

  /** Scan now when there is no index yet; with one loaded the albums are already there and the scan runs behind. */
  async open(): Promise<void> {
    if (this.indexLoaded) void this.refresh().catch(() => undefined);
    else await this.refresh();
    if (this.watch === null) this.watch = setInterval(() => void this.refresh().catch(() => undefined), 300000);
  }

  stop(): void {
    if (this.watch === null) return;
    clearInterval(this.watch);
    this.watch = null;
  }

  private walk(folder: string, kind: string): FoundFile[] {
    if (folder.length === 0 || !existsSync(folder)) return [];
    let root: string;
    try {
      root = realpathSync(folder);
    } catch {
      return [];
    }
    const found: FoundFile[] = [];
    const visit = (folder: string): void => {
      let entries: Dirent[];
      try {
        entries = readdirSync(folder, { withFileTypes: true });
      } catch {
        return;
      }
      entries.sort((a, b) => a.name.localeCompare(b.name));
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const path = join(folder, entry.name);
        if (entry.isDirectory()) {
          visit(path);
          continue;
        }
        if (!isAudio(entry.name)) continue;
        try {
          const real = realpathSync(path);
          if (real !== root && !real.startsWith(root + sep)) continue;
          const info = statSync(real);
          if (info.isFile()) {
            found.push({
              path: real,
              relative: relative(root, real).split(sep).join("/"),
              kind,
              size: info.size,
              mtime: info.mtimeMs,
            });
          }
        } catch {
          // A link that leads nowhere, or outside the folder, is not part of the library.
        }
      }
    };
    visit(root);
    return found;
  }

  private async tag(path: string, relativePath: string, kind: string, size: number, mtime: number): Promise<Tagged> {
    const fallback: Tagged = {
      path,
      relative: relativePath,
      kind,
      size,
      mtime,
      title: "",
      artist: "",
      albumArtist: "",
      album: "",
      year: 0,
      track: 0,
      duration: 0,
      hasImage: false,
    };
    const parsed = readAudioTags(path);
    if (parsed !== null) {
      return {
        path,
        relative: relativePath,
        kind,
        size,
        mtime,
        title: parsed.title.trim(),
        artist: parsed.artist.trim(),
        albumArtist: parsed.albumArtist.trim(),
        album: parsed.album.trim(),
        year: parsed.year,
        track: parsed.track,
        duration: parsed.duration,
        hasImage: parsed.hasImage,
      };
    }
    const result = await this.run("gst-discoverer-1.0", ["-v", path], { timeoutMs: 20000 });
    if (result.code !== 0) return fallback;
    const { duration, tags } = parseDiscoverer(result.stdout);
    return {
      path,
      relative: relativePath,
      kind,
      size,
      mtime,
      title: (tags["title"] ?? "").trim(),
      artist: (tags["artist"] ?? "").trim(),
      albumArtist: (tags["album artist"] ?? "").trim(),
      album: (tags["album"] ?? "").trim(),
      year: yearOf(tags["datetime"] ?? tags["date"] ?? tags["year"]),
      track: numberIn(tags["track number"]),
      duration,
      hasImage: tags["image"] !== undefined,
    };
  }

  private coverFolders(record: AlbumRecord): string[] {
    const dirs: string[] = [];
    const add = (dir: string): void => {
      if (dir.length === 0 || dirs.includes(dir)) return;
      dirs.push(dir);
    };
    const root = record.kind === "system" ? this.systemRoot : this.root;
    if (root.length > 0) {
      let base = root;
      try {
        base = realpathSync(root);
      } catch {
        // The folder may be gone; the songs' own paths still name their folders.
      }
      add(record.folder.length > 0 ? join(base, record.folder) : base);
    }
    for (const song of record.songs) {
      const dir = dirname(song.path);
      add(dir);
      if (isDiscFolder(basename(dir))) add(dirname(dir));
    }
    return dirs;
  }

  /** A copy that broke off leaves an empty picture, which is no cover. */
  private hasBytes(path: string): boolean {
    try {
      const info = statSync(path);
      return info.isFile() && info.size > 0;
    } catch {
      return false;
    }
  }

  private isImageFile(path: string): boolean {
    try {
      const head = this.read(path, 0, 8);
      return imageMime(head).length > 0;
    } catch {
      return false;
    }
  }

  private sidecarIn(folders: string[]): string {
    const listings: Array<{ folder: string; names: string[] }> = [];
    for (const folder of folders) {
      try {
        const names = readdirSync(folder);
        names.sort((a, b) => a.localeCompare(b));
        listings.push({ folder, names });
      } catch {
        // A folder that went away has no sidecar.
      }
    }
    for (const base of COVER_BASES) {
      for (const ext of [".jpg", ".jpeg", ".png"]) {
        const wanted = base + ext;
        for (const listing of listings) {
          for (const name of listing.names) {
            if (name.toLowerCase() === wanted && this.hasBytes(join(listing.folder, name))) return join(listing.folder, name);
          }
        }
      }
    }
    for (const listing of listings) {
      for (const name of listing.names) {
        const lower = name.toLowerCase();
        if (lower.startsWith("album") && IMAGE_EXT.has(extname(lower)) && this.hasBytes(join(listing.folder, name))) return join(listing.folder, name);
      }
    }
    let bestPath = "";
    let bestSize = -1;
    for (const listing of listings) {
      for (const name of listing.names) {
        if (!IMAGE_EXT.has(extname(name.toLowerCase()))) continue;
        const path = join(listing.folder, name);
        try {
          const info = statSync(path);
          if (!info.isFile() || info.size < MIN_LARGEST_COVER || info.size <= bestSize) continue;
          if (!this.isImageFile(path)) continue;
          bestPath = path;
          bestSize = info.size;
        } catch {
          // A file that went away is not the largest cover.
        }
      }
    }
    return bestPath;
  }

  private findCover(record: AlbumRecord): Cover | null {
    const sidecar = this.sidecarIn(this.coverFolders(record));
    if (sidecar.length > 0) {
      try {
        const info = statSync(sidecar);
        if (info.isFile()) return { path: sidecar, embedded: false, mtime: info.mtimeMs, data: "" };
      } catch {
        // Fall through to embedded art.
      }
    }
    if (record.album.artist.length > 0) {
      for (const song of record.songs) {
        if (!song.hasImage) continue;
        try {
          const info = statSync(song.path);
          if (info.isFile()) return { path: song.path, embedded: true, mtime: info.mtimeMs, data: "" };
        } catch {
          // Try the next song with embedded art.
        }
      }
    }
    return null;
  }

  private async coverFor(albumId: string): Promise<MusicCover | null> {
    const record = this.records.get(albumId);
    if (record === undefined) return null;
    if (record.cover === undefined) record.cover = this.findCover(record);
    const cover = record.cover;
    if (cover === null || cover === undefined) return null;
    if (cover.data.length > 0) return { albumId, data: cover.data };
    if (cover.embedded) {
      let art = readEmbeddedPicture(cover.path);
      if (art === null) art = await this.embeddedArt(cover.path);
      if (art === null) return null;
      const direct = directDataUrl(art);
      if (direct.length > 0) {
        cover.data = direct;
        return { albumId, data: direct };
      }
      return await this.convertCover(albumId, cover, cover.path, art);
    }
    let bytes: Uint8Array;
    try {
      bytes = readFileSync(cover.path);
    } catch {
      return null;
    }
    const direct = directDataUrl(bytes);
    if (direct.length > 0) {
      cover.data = direct;
      return { albumId, data: direct };
    }
    return await this.convertCover(albumId, cover, cover.path, null);
  }

  private async convertCover(albumId: string, cover: Cover, input: string, art: Uint8Array | null): Promise<MusicCover | null> {
    const cache = join(
      this.home,
      ".cache/carlos/music",
      albumId + "-" + String(Math.round(cover.mtime)) + ".jpg",
    );
    // Made under another name and renamed when whole: a session that ends half way leaves no broken cover.
    if (!this.hasBytes(cache)) {
      mkdirSync(dirname(cache), { recursive: true });
      let source = input;
      let temporary = "";
      const partial = cache + "." + randomBytes(4).toString("hex") + ".part.jpg";
      try {
        if (art !== null) {
          const folder = mkdtempSync(join(tmpdir(), "carlos-music-"));
          temporary = join(folder, "art");
          writeFileSync(temporary, art);
          source = temporary;
        }
        const made = await this.run("gst-launch-1.0", this.coverCommand(source, partial), { timeoutMs: 20000 });
        if (made.code !== 0 || !this.hasBytes(partial)) return null;
        renameSync(partial, cache);
      } finally {
        rmSync(partial, { force: true });
        if (temporary.length > 0) rmSync(dirname(temporary), { recursive: true, force: true });
      }
    }
    try {
      const data = dataUrl(readFileSync(cache));
      cover.data = data;
      return { albumId, data };
    } catch {
      return null;
    }
  }

  private async embeddedArt(path: string): Promise<Uint8Array | null> {
    // Quoted, as gst-launch parses the joined arguments: a name may hold spaces.
    const result = await this.run(
      "gst-launch-1.0",
      [
        "-m",
        "filesrc",
        'location="' + path + '"',
        "!",
        "decodebin",
        "!",
        "fakesink",
      ],
      { timeoutMs: 20000 },
    );
    return parseEmbeddedArt(result.stdout);
  }

  private yieldNow(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }

  private coverCommand(input: string, output: string): string[] {
    return [
      "-q",
      "filesrc",
      'location="' + input + '"',
      "!",
      "decodebin",
      "!",
      "videoconvert",
      "!",
      "videoscale",
      "!",
      "video/x-raw,width=512,height=512",
      "!",
      "jpegenc",
      "quality=82",
      "!",
      "filesink",
      'location="' + output + '"',
    ];
  }
}

export const musicService = (music: Music): Service =>
  defineService({
    name: "music",
    methods: [
      asyncMethod("musicCovers", ["strings"], (args) => music.covers(args.strings(0))),
      asyncMethod("musicTrack", ["string"], (args) => music.track(args.str(0))),
    ],
    events: ["musicReading"],
  });
