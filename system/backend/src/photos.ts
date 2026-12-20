/**
 * @file The photos the camera takes and the ones already in Pictures: a JPEG becomes a file in
 * the home's Pictures folder, under its own name, and the page gets them back as small JPEG data
 * URLs (an Isolated Web App cannot load a file). Pictures and one level of its subfolders (where
 * screenshots live) are indexed, each photo named by its path relative to Pictures; hidden files
 * and folders are skipped and the walk stops there so a deep tree cannot hold up a scan. An
 * iPhone's HEIC/HEIF picture is decoded to a JPEG by the shared `Playable` copies; its thumbnail
 * and view are made from that JPEG. Nothing here reaches outside the folder, and an existing
 * photo is never overwritten. Deleted photos go to the freedesktop Trash.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import type { Stats } from "node:fs";
import { basename, dirname, extname, join, resolve, sep } from "node:path";
import type { PhotoEntry, PhotoThumb } from "../contract.ts";
import { recordOf } from "../host/check.ts";
import photoModel from "@carlos/models/photo.ts";
import { readJson } from "../host/json-file.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { asyncMethod, defineService, type Service } from "../host/service.ts";
import { hashFile } from "./hash.ts";
import type { Playable } from "./playable.ts";

const MAX_BYTES = 30 * 1024 * 1024;

/** How many folder levels under Pictures are indexed: Pictures itself and its direct subfolders. */
const MAX_PHOTO_DEPTH = 1;

const pad = (value: number): string => String(value).padStart(2, "0");

/** A timestamp the way cameras name photos: IMG_YYYYMMDD_HHMMSS. */
const stamp = (now: Date): string =>
  String(now.getFullYear()) +
  pad(now.getMonth() + 1) +
  pad(now.getDate()) +
  "_" +
  pad(now.getHours()) +
  pad(now.getMinutes()) +
  pad(now.getSeconds());

/** A timestamp the way a Trash entry names its deletion: YYYY-MM-DDTHH:MM:SS. */
const deletionDate = (now: Date): string =>
  String(now.getFullYear()) +
  "-" +
  pad(now.getMonth() + 1) +
  "-" +
  pad(now.getDate()) +
  "T" +
  pad(now.getHours()) +
  ":" +
  pad(now.getMinutes()) +
  ":" +
  pad(now.getSeconds());

const isHeic = (name: string): boolean => {
  const extension = extname(name).toLowerCase();
  return extension === ".heic" || extension === ".heif";
};

const isPhoto = (name: string): boolean => {
  const extension = extname(name).toLowerCase();
  return extension === ".jpg" || extension === ".jpeg" || extension === ".png" || extension === ".heic" || extension === ".heif";
};

const takenAt = (name: string, mtime: number): number => {
  const match = /^IMG_(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})/.exec(name);
  if (match === null) return mtime;
  const when = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5]),
    Number(match[6]),
  ).getTime();
  return Number.isNaN(when) ? mtime : when;
};

const readHead = (path: string, size: number): Uint8Array => {
  const length = Math.min(size, 1024 * 1024);
  if (length <= 0) return new Uint8Array(0);
  return readFileSync(path).subarray(0, length);
};

interface Size {
  width: number;
  height: number;
}

const jpegSize = (bytes: Uint8Array): Size | null => {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let at = 2;
  while (at + 1 < bytes.length) {
    if (bytes[at] !== 0xff) {
      at++;
      continue;
    }
    const marker = bytes[at + 1];
    if (marker === 0xff) {
      at++;
      continue;
    }
    // Markers without a length: SOI, EOI, TEM and the restart markers.
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      at += 2;
      continue;
    }
    if (at + 3 >= bytes.length) return null;
    const length = ((bytes[at + 2] ?? 0) << 8) | (bytes[at + 3] ?? 0);
    if (length < 2) return null;
    // SOF0 (baseline) and SOF2 (progressive): precision, then height and width, big-endian.
    if (marker === 0xc0 || marker === 0xc2) {
      if (at + 9 > bytes.length) return null;
      const height = ((bytes[at + 5] ?? 0) << 8) | (bytes[at + 6] ?? 0);
      const width = ((bytes[at + 7] ?? 0) << 8) | (bytes[at + 8] ?? 0);
      return { width, height };
    }
    at += 2 + length;
  }
  return null;
};

const pngSize = (bytes: Uint8Array): Size | null => {
  if (bytes.length < 24) return null;
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < signature.length; i++) if (bytes[i] !== signature[i]) return null;
  if (bytes[12] !== 0x49 || bytes[13] !== 0x48 || bytes[14] !== 0x44 || bytes[15] !== 0x52) return null;
  const width =
    (bytes[16] ?? 0) * 0x1000000 + (bytes[17] ?? 0) * 0x10000 + (bytes[18] ?? 0) * 0x100 + (bytes[19] ?? 0);
  const height =
    (bytes[20] ?? 0) * 0x1000000 + (bytes[21] ?? 0) * 0x10000 + (bytes[22] ?? 0) * 0x100 + (bytes[23] ?? 0);
  return { width, height };
};

const sizeOf = (name: string, bytes: Uint8Array): Size | null =>
  extname(name).toLowerCase() === ".png" ? pngSize(bytes) : jpegSize(bytes);

const scaled = (size: Size | null, longSide: number): Size => {
  if (size === null || size.width <= 0 || size.height <= 0) return { width: longSide, height: longSide };
  const factor = Math.min(1, longSide / Math.max(size.width, size.height));
  return {
    width: Math.max(1, Math.round(size.width * factor)),
    height: Math.max(1, Math.round(size.height * factor)),
  };
};

export interface PhotosOptions {
  /** How GStreamer is run; tests replace it with a fake that writes the output. */
  run?: Runner;
  /** The shared Playable copies HEIC/HEIF pictures are decoded into; none leaves them unconverted. */
  playable?: Playable;
}

const command = (input: string, output: string, size: Size, quality: number): string[] => [
  "gst-launch-1.0",
  "-q",
  "filesrc",
  // Quoted, as gst-launch parses the joined arguments: a name may hold spaces.
  'location="' + input + '"',
  "!",
  "decodebin",
  "!",
  "videoconvert",
  "!",
  "videoscale",
  "!",
  "video/x-raw,width=" + String(size.width) + ",height=" + String(size.height),
  "!",
  "jpegenc",
  "quality=" + String(quality),
  "!",
  "filesink",
  'location="' + output + '"',
];

const dataUrl = (bytes: Uint8Array): string =>
  "data:image/jpeg;base64," + Buffer.from(bytes).toString("base64");

const pictureData = async (path: string, cache: string, size: Size, quality: number, run: Runner): Promise<string> => {
  if (!existsSync(cache)) {
    mkdirSync(dirname(cache), { recursive: true });
    const result = await run("gst-launch-1.0", command(path, cache, size, quality).slice(1), { timeoutMs: 20000 });
    if (result.code !== 0 || !existsSync(cache)) {
      try {
        rmSync(cache, { force: true });
      } catch {
        // Nothing to clean up.
      }
      throw new Error("could not make the picture");
    }
  }
  return dataUrl(readFileSync(cache));
};

/**
 * A small thumbnail (long side 256 px) for a file at any path, as a JPEG data URL, cached by key
 * and modification time. Shared with the library, which keeps images under the same pictures.
 */
export const thumbDataUrl = async (home: string, path: string, key: string, mtime: number, run: Runner): Promise<string> => {
  const info = statSync(path);
  const target = scaled(sizeOf(path, readHead(path, info.size)), 256);
  const cache = join(home, ".cache/carlos/thumbs", "256", key + "-" + String(mtime) + ".jpg");
  return pictureData(path, cache, target, 80, run);
};

export class Photos {
  home: string;
  run: Runner;
  /** A camera's label for a photo just written, until the next scan puts it in the photo's row. */
  private labels: Map<string, string>;
  private timer: ReturnType<typeof setInterval> | null;
  private scanning: Promise<PhotoEntry[]> | null;
  private playable: Playable | null;

  constructor(home: string, options: PhotosOptions = {}) {
    this.home = home;
    this.run = options.run ?? defaultRun;
    this.labels = new Map();
    this.timer = null;
    this.scanning = null;
    this.playable = options.playable ?? null;
  }

  /** Bring the old camera labels (`photos.json`) into the rows, then keep the rows in step with Pictures: now, and every minute. */
  async open(): Promise<void> {
    const file = this.indexFile();
    if (existsSync(file)) {
      const record = recordOf(readJson(file));
      if (record !== null) for (const key of Object.keys(record)) {
        const value = record[key];
        if (typeof value === "string") this.labels.set(key, value);
      }
      try {
        renameSync(file, file + ".bak");
      } catch {
        // Left where it is: the labels are read again at the next start.
      }
    }
    await this.index();
    if (this.timer === null) this.timer = setInterval(() => void this.index().catch(() => undefined), 60000);
  }

  stop(): void {
    if (this.timer === null) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  /**
   * Pictures as the `photo` rows (each by its file name): a picture new to the folder is added, one
   * that changed is edited, one gone is removed. A scan already running is answered rather than doubled.
   */
  async index(): Promise<PhotoEntry[]> {
    if (this.scanning !== null) return this.scanning;
    const scanning = this.scan();
    this.scanning = scanning;
    try {
      return await scanning;
    } finally {
      this.scanning = null;
    }
  }

  private async scan(): Promise<PhotoEntry[]> {
    const rows = new Map<string, Record<string, unknown>>();
    for (const row of await photoModel.getAll({})) rows.set(String(row["id"]), row);
    const entries: PhotoEntry[] = [];
    for (const entry of await this.read()) {
      const row = rows.get(entry.name);
      rows.delete(entry.name);
      const label = this.labels.get(entry.name);
      const kept = typeof row?.["camera"] === "string" ? row["camera"] : "";
      entry.camera = label ?? kept;
      entries.push(entry);
      const fields = { name: entry.name, takenAt: entry.takenAt, width: entry.width, height: entry.height, camera: entry.camera, bytes: entry.bytes };
      if (row === undefined) await photoModel.add({ id: entry.name, name: fields.name, takenAt: fields.takenAt, width: fields.width, height: fields.height, camera: fields.camera, bytes: fields.bytes });
      else if (row["takenAt"] !== fields.takenAt || row["width"] !== fields.width || row["height"] !== fields.height || row["camera"] !== fields.camera || row["bytes"] !== fields.bytes) await photoModel.edit(entry.name, fields);
      if (label !== undefined) this.labels.delete(entry.name);
    }
    for (const id of rows.keys()) await photoModel.remove(id);
    return entries;
  }

  /**
   * Write a JPEG to Pictures, answering the photo's path relative to the home. A name already
   * taken gets _1, _2, ... before the extension.
   * @param data
   * @param camera
   */
  save(data: Uint8Array, camera = ""): string {
    // A JPEG starts with its SOI marker, FF D8.
    if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) throw new Error("not a JPEG");
    if (data.length > MAX_BYTES) throw new Error("photo too large");
    const folder = join(this.home, "Pictures");
    mkdirSync(folder, { recursive: true });
    const base = "IMG_" + stamp(new Date());
    let name = base + ".jpg";
    for (let n = 1; existsSync(join(folder, name)); n++) name = base + "_" + String(n) + ".jpg";
    writeFileSync(join(folder, name), data);
    if (camera.length > 0) this.labels.set(name, camera);
    this.index().catch(() => undefined);
    return "Pictures/" + name;
  }

  /** Pictures and its direct subfolders as they are on disk, newest first (no camera labels). */
  private async read(): Promise<PhotoEntry[]> {
    const folder = join(this.home, "Pictures");
    let root: string;
    try {
      root = realpathSync(folder);
    } catch {
      return [];
    }
    const entries: PhotoEntry[] = [];
    await this.readFolder(folder, root, "", 0, entries);
    entries.sort((a, b) => {
      if (a.takenAt !== b.takenAt) return b.takenAt - a.takenAt;
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
    return entries;
  }

  private async readFolder(folder: string, root: string, prefix: string, depth: number, entries: PhotoEntry[]): Promise<void> {
    let names: string[];
    try {
      names = readdirSync(folder);
    } catch {
      return;
    }
    names.sort();
    for (const name of names) {
      if (name.startsWith(".")) continue;
      const path = join(folder, name);
      let info: Stats;
      try {
        info = statSync(path);
      } catch {
        continue;
      }
      if (info.isDirectory()) {
        if (depth >= MAX_PHOTO_DEPTH) continue;
        let real: string;
        try {
          real = realpathSync(path);
        } catch {
          continue;
        }
        if (!real.startsWith(root + sep)) continue;
        await this.readFolder(path, root, prefix + name + "/", depth + 1, entries);
        continue;
      }
      if (!info.isFile() || !isPhoto(name)) continue;
      let real: string;
      try {
        real = realpathSync(path);
      } catch {
        continue;
      }
      if (!real.startsWith(root + sep)) continue;
      const relative = prefix + name;
      let size: Size | null = null;
      if (isHeic(name)) {
        const copy = await this.copyOf(name, path);
        if (copy !== null) {
          try {
            const copyInfo = statSync(copy);
            size = sizeOf(copy, readHead(copy, copyInfo.size));
          } catch {
            size = null;
          }
        }
      } else {
        try {
          size = sizeOf(name, readHead(path, info.size));
        } catch {
          size = null;
        }
      }
      entries.push({
        name: relative,
        takenAt: takenAt(name, info.mtimeMs),
        width: size !== null ? size.width : 0,
        height: size !== null ? size.height : 0,
        camera: "",
        bytes: info.size,
      });
    }
  }

  /** The converted JPEG for a HEIC/HEIF picture through the shared copies, or null when it cannot be made. */
  private async copyOf(name: string, path: string): Promise<string | null> {
    if (this.playable === null) return null;
    const ext = extname(name).toLowerCase().replace(/^\.+/, "");
    const source = { kind: "image" as const, ext, path, codec: "", duration: 0, width: 0, height: 0, audio: false };
    return this.playable.ensure(hashFile(path), source);
  }

  /** The file to read a picture from: the converted JPEG for a HEIC, the picture itself otherwise. */
  private async pictureSource(name: string, path: string): Promise<string> {
    if (!isHeic(name)) return path;
    const copy = await this.copyOf(name, path);
    if (copy === null) throw new Error("could not convert the picture");
    return copy;
  }

  /** Small thumbnails (long side 256 px) as JPEG data URLs, for these names. */
  async photoThumbs(names: string[]): Promise<PhotoThumb[]> {
    const thumbs: PhotoThumb[] = [];
    for (let i = 0; i < names.length; i += 2) {
      const made = await Promise.all(names.slice(i, i + 2).map((name) => this.thumb(name)));
      for (const thumb of made) thumbs.push(thumb);
    }
    return thumbs;
  }

  /** A photo at screen size (long side 1600 px at most) as a JPEG data URL. */
  async photoView(name: string): Promise<string> {
    const path = this.check(name);
    const info = statSync(path);
    const source = await this.pictureSource(name, path);
    let dimensions: Size | null;
    if (source === path) {
      dimensions = this.dimensions(name, path, info.size);
    } else {
      try {
        const sourceInfo = statSync(source);
        dimensions = sizeOf(source, readHead(source, sourceInfo.size));
      } catch {
        dimensions = null;
      }
    }
    const target = scaled(dimensions, 1600);
    const cache = this.cachePath(name, info.mtimeMs, 1600);
    return this.picture(source, cache, target, 88);
  }

  /** Move a photo to the Trash; answers the photos left. */
  deletePhoto(name: string): Promise<PhotoEntry[]> {
    const path = this.check(name);
    const files = join(this.home, ".local/share/Trash/files");
    const infoDir = join(this.home, ".local/share/Trash/info");
    mkdirSync(files, { recursive: true });
    mkdirSync(infoDir, { recursive: true });
    const target = this.freeName(files, basename(name));
    renameSync(path, join(files, target));
    const entry =
      "[Trash Info]\nPath=" +
      encodeURI(resolve(path)) +
      "\nDeletionDate=" +
      deletionDate(new Date()) +
      "\n";
    writeFileSync(join(infoDir, target + ".trashinfo"), entry);
    this.dropCache(name);
    this.labels.delete(name);
    return this.index();
  }

  private async thumb(name: string): Promise<PhotoThumb> {
    const path = this.check(name);
    const info = statSync(path);
    const source = await this.pictureSource(name, path);
    const data = await thumbDataUrl(this.home, source, name, info.mtimeMs, this.run);
    return { name, data };
  }

  private picture(path: string, cache: string, size: Size, quality: number): Promise<string> {
    return pictureData(path, cache, size, quality, this.run);
  }

  private dimensions(name: string, path: string, bytes: number): Size | null {
    try {
      return sizeOf(name, readHead(path, bytes));
    } catch {
      return null;
    }
  }

  private cachePath(name: string, mtime: number, longSide: number): string {
    return join(this.home, ".cache/carlos/thumbs", String(longSide), name + "-" + String(mtime) + ".jpg");
  }

  private dropCache(name: string): void {
    const parent = dirname(name);
    const base = basename(name);
    for (const longSide of [256, 1600]) {
      const folder = join(this.home, ".cache/carlos/thumbs", String(longSide));
      const dir = parent === "." ? folder : join(folder, parent);
      let names: string[];
      try {
        names = readdirSync(dir);
      } catch {
        continue;
      }
      for (const cached of names) {
        if (!cached.startsWith(base + "-")) continue;
        try {
          rmSync(join(dir, cached), { force: true });
        } catch {
          // Another one may have gone already.
        }
      }
    }
  }

  private freeName(folder: string, name: string): string {
    if (!existsSync(join(folder, name))) return name;
    const extension = extname(name);
    const base = extension.length > 0 ? name.slice(0, name.length - extension.length) : name;
    for (let n = 2; ; n++) {
      const candidate = base + " (" + String(n) + ")" + extension;
      if (!existsSync(join(folder, candidate))) return candidate;
    }
  }

  private check(name: string): string {
    // A name is a path relative to Pictures: no absolute path, no `..`, no empty or hidden
    // segment. gst-launch reads its arguments as one pipeline description, so a quote, a
    // backslash, a "!" or a control character in a segment could change the pipeline and is
    // refused too.
    if (typeof name !== "string" || name.length === 0 || name.startsWith("/") || name.includes("\\")) {
      throw new Error("invalid photo name");
    }
    const parts = name.split("/");
    for (const part of parts) {
      if (part.length === 0 || part === "." || part === ".." || part.startsWith(".") || /["!\u0000-\u001f]/.test(part)) {
        throw new Error("invalid photo name");
      }
    }
    const folder = resolve(this.home, "Pictures");
    const path = join(folder, ...parts);
    if (!path.startsWith(folder + sep)) throw new Error("invalid photo name");
    let info: Stats;
    let real: string;
    try {
      info = statSync(path);
      real = realpathSync(path);
    } catch {
      throw new Error("no such photo");
    }
    // A link inside Pictures may not lead out of it.
    if (!real.startsWith(realpathSync(folder) + sep)) throw new Error("invalid photo name");
    if (!info.isFile()) throw new Error("no such photo");
    return path;
  }

  private indexFile(): string {
    return join(this.home, ".local/share/carlos/photos.json");
  }


}

export const photosService = (photos: Photos): Service =>
  defineService({
    name: "photos",
    methods: [
      asyncMethod("photoThumbs", ["strings"], (args) => photos.photoThumbs(args.strings(0))),
      asyncMethod("photoView", ["string"], (args) => photos.photoView(args.str(0))),
    ],
    events: [],
  });
