/**
 * @file The system media library: every image, video and sound the person keeps under Pictures,
 * Videos and Music, identified by its content (SHA-256 hex cut to 24 characters, the name
 * `@lightstart/library` uses) and left where it is. An index at `<state>/library/index.json` holds
 * each item and a cache of every path's size and mtime, so a file that did not change is never
 * hashed again; a large new file is hashed by `sha256sum`, so a folder of new music does not hold
 * the thread the page is served from, and a scan saves as it goes. Sidecars sit beside the index in the same format the old library writes:
 * `<hash>.md` (flow-style YAML frontmatter and a notes body) and `<hash>.transcript.json`, so an
 * old `_library` folder can be imported by hash later without conversion.
 *
 * A file moved or renamed keeps its hash, its sidecar and its tags; a hash whose paths are all
 * gone stays in the index for 30 days marked missing, then is dropped with its sidecars. A
 * picture's width and height are read from its JPEG or PNG header (no decoding); a HEIC/HEIF
 * picture is converted by `Playable` in the background and its size read from that JPEG. A video's
 * or a sound's facts (its duration, and a video's width and height) are read once per hash with
 * `gst-discoverer-1.0`, in the background after the scan, two at a time and with a short timeout
 * each; when the tool is not installed (a laptop without GStreamer) they stay absent.
 */
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import type { Stats } from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";
import type {
  LibraryChange,
  LibraryItem,
  LibraryItemDetail,
  LibraryKind,
  LibraryList,
  LibraryTranscript,
  PhotoThumb,
} from "../contract.ts";
import { boolOf, numberOf, recordOf, stringsOf, textOf } from "../host/check.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { asyncMethod, defineService, method, type Service } from "../host/service.ts";
import { readAudioTags } from "./audio-tags.ts";
import { hashFile } from "./hash.ts";
import { thumbDataUrl } from "./photos.ts";
import { conversionFor, playableFor, type PlayableSource } from "./playable.ts";

export { hashFile };

/** How long a hash whose files are all gone stays in the index. */
const MISSING_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
/** How many files are hashed between yields of the scan. */
const YIELD_EVERY = 8;
/** Files over this size are hashed by `sha256sum`, off this thread, in bytes. */
const HASH_APART = 1024 * 1024;
/** How long `sha256sum` may take over one file before it is killed. */
const HASH_TIMEOUT_MS = 300000;
/** How many files a scan hashes between savings of what it has, so a stopped scan goes on from there. */
const SAVE_EVERY = 50;
/** The most items one list answers. */
const MAX_LIMIT = 200;
/** The most hashes one app's grants keep, the wildcard aside. */
const MAX_GRANTS = 2000;
/** How long the discoverer may take over one file before it is killed. */
const DISCOVER_TIMEOUT_MS = 8000;
/** How many files are probed at once, so a scan's facts do not saturate the phone. */
const PROBE_WORKERS = 2;
/** How long a poster frame's pipeline may take before it is killed. */
const POSTER_TIMEOUT_MS = 15000;
/** A poster's long side, in pixels, and its JPEG quality. */
const POSTER_LONG_SIDE = 256;
const POSTER_QUALITY = 80;
/** The same quality on ffmpeg's JPEG scale (2 best, 31 worst). */
const POSTER_FFMPEG_QUALITY = 4;

const MIME_BY_EXT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  heic: "image/heic",
  heif: "image/heif",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  m4v: "video/x-m4v",
  mkv: "video/x-matroska",
  wav: "audio/wav",
  mp3: "audio/mpeg",
  aac: "audio/aac",
  ogg: "audio/ogg",
  flac: "audio/flac",
  m4a: "audio/mp4",
  opus: "audio/opus",
};

const IMAGE_EXT = ["png", "jpg", "jpeg", "webp", "avif", "gif", "svg", "heic", "heif"];
const VIDEO_EXT = ["mp4", "webm", "mov", "m4v", "mkv"];
const AUDIO_EXT = ["wav", "mp3", "aac", "ogg", "flac", "m4a", "opus"];

const extOf = (name: string): string => extname(name).toLowerCase().replace(/^\.+/, "");

const kindForExt = (ext: string): LibraryKind | null => {
  if (IMAGE_EXT.indexOf(ext) >= 0) return "image";
  if (VIDEO_EXT.indexOf(ext) >= 0) return "video";
  if (AUDIO_EXT.indexOf(ext) >= 0) return "audio";
  return null;
};

const kindOf = (value: string): LibraryKind | null => {
  if (value === "image" || value === "video" || value === "audio") return value;
  return null;
};

const mimeForExt = (ext: string): string => MIME_BY_EXT[ext] ?? "application/octet-stream";

const stem = (name: string): string => {
  const ext = extname(name);
  return ext.length > 0 ? name.slice(0, name.length - ext.length) : name;
};

const copyStrings = (values: string[]): string[] => {
  const copy: string[] = [];
  for (const value of values) copy.push(value);
  return copy;
};

/** The strings in a value, with empty ones dropped and repeats removed. */
const cleanStrings = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  const list = value as unknown[];
  for (const item of list) {
    if (typeof item !== "string") continue;
    const text = item.trim();
    if (text.length === 0 || out.indexOf(text) >= 0) continue;
    out.push(text);
  }
  return out;
};

/** A pool of hashers, so a test can count the times a file is read. */
export type HashFile = (path: string) => string;

interface Entry {
  hash: string;
  kind: LibraryKind;
  mime: string;
  size: number;
  paths: string[];
  mtime: number;
  added: number;
  missing: boolean;
  missingSince: number;
  width: number;
  height: number;
  duration: number;
  codec: string;
  codecKnown: boolean;
  audio: boolean;
  audioKnown: boolean;
}

interface CacheEntry {
  size: number;
  mtime: number;
  hash: string;
}

interface Found {
  path: string;
  rel: string;
  size: number;
  mtime: number;
  kind: LibraryKind;
  mime: string;
}

interface Size {
  width: number;
  height: number;
}

interface Markdown {
  frontmatter: Record<string, unknown>;
  body: string;
}

interface Scored {
  item: LibraryItem;
  rank: number;
}

/** A library video Chromium cannot play, with the source facts a conversion needs. */
export interface ConvertibleVideo {
  hash: string;
  source: PlayableSource;
}

interface FoundConvertible extends ConvertibleVideo {
  added: number;
}

interface ListOptions {
  kind: LibraryKind | null;
  query: string;
  tag: string;
  sort: "recent" | "name";
  offset: number;
  limit: number;
}

export interface LibraryOptions {
  /** The person's home; the roots and every kept path are under it. */
  home: string;
  /** The state folder; the index and the sidecars live under `<dir>/library`. */
  dir: string;
  /** Where to look, relative to the home. */
  roots?: string[];
  now?: () => number;
  emit?: (event: string, value: unknown) => void;
  /** How a file is hashed; a test counts the reads with its own. */
  hash?: HashFile;
  /** How a thumbnail's GStreamer pipeline is run; tests replace it with a fake. */
  run?: Runner;
}

const emptyChange = (): LibraryChange => ({ added: 0, removed: 0, changed: 0 });

const changeTotal = (change: LibraryChange): number => change.added + change.removed + change.changed;

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

const samePaths = (a: string[], b: string[]): boolean => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
  return true;
};

const jpegSize = (bytes: Uint8Array): Size | null => {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let at = 2;
  while (at + 1 < bytes.length) {
    if (bytes[at] !== 0xff) {
      at += 1;
      continue;
    }
    const marker = bytes[at + 1];
    if (marker === 0xff) {
      at += 1;
      continue;
    }
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      at += 2;
      continue;
    }
    if (at + 3 >= bytes.length) return null;
    const length = ((bytes[at + 2] ?? 0) << 8) | (bytes[at + 3] ?? 0);
    if (length < 2) return null;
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
  for (let i = 0; i < signature.length; i += 1) if (bytes[i] !== signature[i]) return null;
  if (bytes[12] !== 0x49 || bytes[13] !== 0x48 || bytes[14] !== 0x44 || bytes[15] !== 0x52) return null;
  const width =
    (bytes[16] ?? 0) * 0x1000000 + (bytes[17] ?? 0) * 0x10000 + (bytes[18] ?? 0) * 0x100 + (bytes[19] ?? 0);
  const height =
    (bytes[20] ?? 0) * 0x1000000 + (bytes[21] ?? 0) * 0x10000 + (bytes[22] ?? 0) * 0x100 + (bytes[23] ?? 0);
  return { width, height };
};

interface MediaInfo {
  duration: number;
  width: number;
  height: number;
  codec: string;
  audio: boolean;
}

/** The seconds a `gst-discoverer` duration such as `0:00:12.500000000` names. */
const secondsOf = (text: string): number => {
  const match = /(\d+):(\d{1,2}):(\d{2})(?:\.(\d+))?/.exec(text);
  if (match === null) return 0;
  const fraction = match[4] === undefined ? 0 : Number("0." + match[4]);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]) + fraction;
};

/**
 * The duration and, for a video, the size in `gst-discoverer-1.0 -v`'s output. The first value of
 * each key wins, so a stream's own duration does not replace the container's.
 */
export const parseMediaInfo = (stdout: string): MediaInfo => {
  const info: MediaInfo = { duration: 0, width: 0, height: 0, codec: "", audio: false };
  for (const line of stdout.split(/\r?\n/)) {
    const trimmed = line.trim();
    const at = trimmed.indexOf(":");
    if (at <= 0) continue;
    const key = trimmed.slice(0, at).trim().toLowerCase();
    if (key === "audio codec") {
      info.audio = true;
      continue;
    }
    if (key !== "duration" && key !== "width" && key !== "height" && key !== "video codec") continue;
    const value = trimmed.slice(at + 1).trim();
    if (key === "duration") {
      if (info.duration === 0) info.duration = Math.round(secondsOf(value) * 1000);
    } else if (key === "video codec") {
      if (info.codec === "") info.codec = value;
    } else {
      const size = Number.parseInt(value, 10);
      if (size > 0 && info[key] === 0) info[key] = size;
    }
  }
  return info;
};

const DANGEROUS_KEYS = ["__proto__", "constructor", "prototype"];

const dangerous = (key: string): boolean => DANGEROUS_KEYS.indexOf(key) >= 0;

const sanitize = (value: unknown): unknown => {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) {
    const list = value as unknown[];
    const out: unknown[] = [];
    for (const item of list) out.push(sanitize(item));
    return out;
  }
  const record = value as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(record)) {
    if (dangerous(key)) continue;
    out[key] = sanitize(record[key]);
  }
  return out;
};

const unescapeDoubleQuoted = (value: string): string =>
  value.replace(/\\(.)/g, (_match: string, char: string) => {
    if (char === "n") return "\n";
    if (char === "t") return "\t";
    if (char === "r") return "\r";
    if (char === '"') return '"';
    if (char === "\\") return "\\";
    return char;
  });

const escapeDoubleQuoted = (value: string): string =>
  value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r");

const parseScalar = (value: string): unknown => {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) return unescapeDoubleQuoted(value.slice(1, -1));
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'");
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "") return null;
  if (value.startsWith("[") && value.endsWith("]")) {
    try {
      return sanitize(JSON.parse(value) as unknown);
    } catch {
      const items: string[] = [];
      for (const item of value.slice(1, -1).split(",")) items.push(item.trim().replace(/^["']|["']$/g, ""));
      return items;
    }
  }
  if (value.startsWith("{") && value.endsWith("}")) {
    try {
      return sanitize(JSON.parse(value) as unknown);
    } catch {
      return value;
    }
  }
  if (value !== "" && !Number.isNaN(Number(value))) return Number(value);
  return value;
};

/** The flow-style frontmatter `@lightstart/library` writes, read without a YAML dependency. */
const parseYaml = (text: string): Record<string, unknown> => {
  const result: Record<string, unknown> = {};
  const lines = text.split(/\r?\n/);
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? "";
    const trimmed = line.trim();
    if (trimmed.length === 0 || trimmed.startsWith("#")) {
      index += 1;
      continue;
    }
    const colon = trimmed.indexOf(":");
    if (colon === -1) {
      index += 1;
      continue;
    }
    const key = trimmed.slice(0, colon).trim();
    if (dangerous(key)) {
      index += 1;
      continue;
    }
    const value = trimmed.slice(colon + 1).trim();
    if (value === "|" || value === ">") {
      const fold = value === ">";
      index += 1;
      const block: string[] = [];
      let indent = -1;
      while (index < lines.length) {
        const bodyLine = lines[index] ?? "";
        if (bodyLine.trim() === "") {
          block.push("");
          index += 1;
          continue;
        }
        const leading = bodyLine.length - bodyLine.trimStart().length;
        if (indent < 0) {
          if (leading === 0) break;
          indent = leading;
        }
        if (leading < indent) break;
        block.push(bodyLine.slice(indent));
        index += 1;
      }
      while (block.length > 0 && (block[block.length - 1] ?? "") === "") block.pop();
      result[key] = fold ? block.join(" ") : block.join("\n");
      continue;
    }
    result[key] = parseScalar(value);
    index += 1;
  }
  return result;
};

const parseMarkdown = (content: string): Markdown => {
  const lines = content.split(/\r?\n/);
  if ((lines[0] ?? "") !== "---") return { frontmatter: {}, body: content };
  let close = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i] === "---") {
      close = i;
      break;
    }
  }
  if (close < 0) return { frontmatter: {}, body: content };
  const frontmatter = parseYaml(lines.slice(1, close).join("\n"));
  let first = close + 1;
  while (first < lines.length && lines[first] === "") first += 1;
  return { frontmatter, body: lines.slice(first).join("\n") };
};

const needsDoubleQuotes = (value: string): boolean =>
  value === "" ||
  value === "true" ||
  value === "false" ||
  value === "null" ||
  value === "---" ||
  (!Number.isNaN(Number(value)) && value.trim() !== "") ||
  value.includes(":") ||
  value.includes("#") ||
  value.startsWith(" ") ||
  value.endsWith(" ") ||
  value.startsWith("-") ||
  value.startsWith("?") ||
  value.startsWith("!") ||
  value.startsWith("&") ||
  value.startsWith("*") ||
  value.startsWith("@") ||
  value.startsWith("`") ||
  (value.startsWith("{") && value.endsWith("}")) ||
  (value.startsWith("[") && value.endsWith("]")) ||
  (value.startsWith('"') && value.endsWith('"')) ||
  (value.startsWith("'") && value.endsWith("'"));

const serializeYaml = (value: Record<string, unknown>): string => {
  const lines: string[] = [];
  for (const key of Object.keys(value)) {
    const item = value[key];
    if (item === undefined) continue;
    if (item === null) lines.push(key + ": null");
    else if (typeof item === "boolean" || typeof item === "number") lines.push(key + ": " + String(item));
    else if (Array.isArray(item) || typeof item === "object") lines.push(key + ": " + JSON.stringify(item));
    else {
      const text = String(item);
      if (text.includes("\n")) {
        lines.push(key + ": |");
        for (const line of text.split("\n")) lines.push("  " + line);
      } else if (needsDoubleQuotes(text)) lines.push(key + ': "' + escapeDoubleQuoted(text) + '"');
      else lines.push(key + ": " + text);
    }
  }
  return lines.join("\n");
};

const serializeMarkdown = (frontmatter: Record<string, unknown>, body: string): string =>
  "---\n" + serializeYaml(frontmatter) + "\n---\n\n" + (body.length > 0 ? body : "");

const hasLineage = (data: Record<string, unknown>): boolean => {
  const from = data["derivedFrom"];
  if (Array.isArray(from) && from.length > 0) return true;
  if (data["derivedVia"] !== undefined && data["derivedVia"] !== null) return true;
  if (data["generation"] !== undefined && data["generation"] !== null) return true;
  if (data["source"] !== undefined && data["source"] !== null) return true;
  return false;
};

const FOLD: Record<string, string> = {
  à: "a", á: "a", â: "a", ã: "a", ä: "a", å: "a",
  è: "e", é: "e", ê: "e", ë: "e",
  ì: "i", í: "i", î: "i", ï: "i",
  ò: "o", ó: "o", ô: "o", õ: "o", ö: "o",
  ù: "u", ú: "u", û: "u", ü: "u",
  ç: "c", ñ: "n", ý: "y", ÿ: "y",
};

/** Case- and accent-insensitive text, for search. */
const fold = (value: string): string => {
  const lower = value.toLowerCase();
  let out = "";
  for (let i = 0; i < lower.length; i += 1) {
    const char = lower.charAt(i);
    const mapped = FOLD[char];
    out += mapped === undefined ? char : mapped;
  }
  return out;
};

const tokenize = (query: string): string[] => {
  const tokens: string[] = [];
  for (const token of fold(query).split(/\s+/)) if (token.length > 0) tokens.push(token);
  return tokens;
};

const transcriptText = (value: unknown): string => {
  const record = recordOf(value);
  if (record === null) return "";
  const parts: string[] = [];
  const text = record["text"];
  if (typeof text === "string") parts.push(text);
  const words = record["words"];
  if (Array.isArray(words)) {
    const list = words as unknown[];
    for (const word of list) {
      const item = recordOf(word);
      if (item !== null && typeof item["text"] === "string") parts.push(item["text"]);
    }
  }
  const segments = record["segments"];
  if (Array.isArray(segments)) {
    const list = segments as unknown[];
    for (const segment of list) {
      const item = recordOf(segment);
      if (item !== null && typeof item["text"] === "string") parts.push(item["text"]);
    }
  }
  return parts.join(" ");
};

export class Library {
  private home: string;
  private stateDirPath: string;
  private sidecarDir: string;
  private roots: string[];
  private clock: () => number;
  private emit: (event: string, value: unknown) => void;
  private hasher: HashFile;
  private run: Runner;
  private items: Map<string, Entry>;
  private cache: Map<string, CacheEntry>;
  private allowed: Map<string, string[]>;
  private scanning: Promise<LibraryChange> | null;
  private probing: Promise<void> | null;
  private discovererMissing: boolean;

  constructor(options: LibraryOptions) {
    const absolute = resolve(options.home);
    this.home = existsSync(absolute) ? realpathSync(absolute) : absolute;
    this.stateDirPath = options.dir;
    this.sidecarDir = join(options.dir, "library");
    this.roots = options.roots ?? ["Pictures", "Videos", "Music"];
    this.clock = options.now ?? (() => Date.now());
    this.emit = options.emit ?? (() => undefined);
    this.hasher = options.hash ?? hashFile;
    this.run = options.run ?? defaultRun;
    this.items = new Map();
    this.cache = new Map();
    this.allowed = new Map();
    this.scanning = null;
    this.probing = null;
    this.discovererMissing = false;
    this.load();
    this.loadGrants();
  }

  /** Read the index and scan the roots in the background, at low priority. */
  async open(): Promise<void> {
    this.scan().catch(() => undefined);
  }

  /** Scan now; a scan already running is answered rather than doubled. */
  scan(): Promise<LibraryChange> {
    if (this.scanning !== null) return this.scanning;
    const running = this.scanNow();
    this.scanning = running;
    const ended = (): void => {
      this.scanning = null;
    };
    running.then(ended, ended);
    return running;
  }

  /**
   * Read the facts the index is missing (a video's or a sound's duration, a video's size) with
   * `gst-discoverer-1.0`, two files at a time. The scan starts it in the background; a test awaits
   * it. Once the tool is found missing (a laptop without GStreamer) nothing else is run, and the
   * facts stay absent.
   */
  async probe(): Promise<void> {
    if (this.probing !== null) return this.probing;
    const running = this.probeNow();
    this.probing = running;
    try {
      await running;
    } finally {
      this.probing = null;
    }
  }

  /**
   * Rescan after paths changed (a Files edit, a save): the given paths are inspected, and the
   * unchanged files are never hashed again. A path outside the home or under a hidden folder is
   * ignored.
   */
  async noteChanged(paths: string[]): Promise<LibraryChange> {
    const now = this.clock();
    const counts = emptyChange();
    let changed = false;
    for (const input of paths) {
      const rel = this.relativeOf(input);
      if (rel === null) continue;
      const old = this.cache.get(rel);
      const found = this.inspect(rel);
      if (found === null) {
        if (old !== undefined) {
          this.dropPath(old.hash, rel, counts);
          this.cache.delete(rel);
          changed = true;
        }
      } else {
        if (found.rel !== rel && old !== undefined) {
          this.dropPath(old.hash, rel, counts);
          this.cache.delete(rel);
        }
        await this.applyFound(found, now, counts);
        changed = true;
      }
      await this.yieldNow();
    }
    if (changed) {
      for (const entry of this.items.values()) {
        if (entry.paths.length === 0 && !entry.missing) {
          entry.missing = true;
          entry.missingSince = now;
          counts.changed += 1;
        }
      }
      this.save();
      this.announce(counts);
      void this.probe();
    }
    return counts;
  }

  /** Everything the library holds, filtered, sorted and paged. */
  list(input: unknown): LibraryList {
    const options = this.listOptions(input);
    const tokens = tokenize(options.query);
    const matched: LibraryItem[] = [];
    for (const [hash, entry] of this.items) {
      if (entry.missing) continue;
      if (options.kind !== null && entry.kind !== options.kind) continue;
      const side = this.sidecarOf(hash);
      const tags = stringsOf(side.frontmatter, "tags");
      if (options.tag.length > 0) {
        const wanted = fold(options.tag);
        let has = false;
        for (const tag of tags) if (fold(tag) === wanted) has = true;
        if (!has) continue;
      }
      if (tokens.length > 0 && this.rankOf(hash, entry, side, tags, tokens) < 0) continue;
      matched.push(this.toItem(hash, entry, side, tags));
    }
    if (options.sort === "name") matched.sort((a: LibraryItem, b: LibraryItem): number => a.title.localeCompare(b.title) || a.name.localeCompare(b.name));
    else matched.sort((a: LibraryItem, b: LibraryItem): number => b.added - a.added || a.title.localeCompare(b.title));
    const total = matched.length;
    const items: LibraryItem[] = [];
    const end = Math.min(matched.length, options.offset + options.limit);
    for (let i = options.offset; i < end; i += 1) {
      const item = matched[i];
      if (item !== undefined) items.push(item);
    }
    return { items, total };
  }

  /** One item with every path and its notes, or null. */
  /** The item a file under the home is, by its path relative to the home, or null when it is not in the library. */
  lookup(path: string): LibraryItemDetail | null {
    const entry = this.cache.get(path.replace(/^\/+/, ""));
    return entry === undefined ? null : this.get(entry.hash);
  }

  get(hash: string): LibraryItemDetail | null {
    const entry = this.items.get(hash);
    if (entry === undefined) return null;
    const side = this.sidecarOf(hash);
    const tags = stringsOf(side.frontmatter, "tags");
    const item = this.toItem(hash, entry, side, tags);
    const paths: string[] = [];
    for (const path of entry.paths) paths.push(path);
    return { ...item, paths, notes: side.body, missing: entry.missing };
  }

  /** Items ranked by where the words matched: title and tags, then the name, then the transcript. */
  search(query: string, limit: number): LibraryItem[] {
    const tokens = tokenize(query);
    if (tokens.length === 0) return [];
    let max = Math.floor(limit);
    if (!(max > 0)) max = 50;
    if (max > MAX_LIMIT) max = MAX_LIMIT;
    const scored: Scored[] = [];
    for (const [hash, entry] of this.items) {
      if (entry.missing) continue;
      const side = this.sidecarOf(hash);
      const tags = stringsOf(side.frontmatter, "tags");
      const rank = this.rankOf(hash, entry, side, tags, tokens);
      if (rank < 0) continue;
      scored.push({ item: this.toItem(hash, entry, side, tags), rank });
    }
    scored.sort((a: Scored, b: Scored): number => a.rank - b.rank || b.item.added - a.item.added || a.item.title.localeCompare(b.item.title));
    const items: LibraryItem[] = [];
    for (let i = 0; i < scored.length && i < max; i += 1) {
      const entry = scored[i];
      if (entry !== undefined) items.push(entry.item);
    }
    return items;
  }

  /** Set the title, tags or notes, writing the compatible sidecar; answers the item. */
  update(hash: string, input: unknown): LibraryItemDetail {
    const entry = this.items.get(hash);
    if (entry === undefined) throw new Error("no such asset");
    const inputRecord = recordOf(input) ?? {};
    const file = this.sidecarPath(hash);
    const existing = existsSync(file);
    const side = existing ? this.sidecarOf(hash) : { frontmatter: {}, body: "" };
    const data: Record<string, unknown> = {};
    for (const key of Object.keys(side.frontmatter)) data[key] = side.frontmatter[key];
    let title = typeof data["title"] === "string" ? (data["title"] as string) : "";
    let tags = stringsOf(data, "tags");
    let body = side.body;
    if (typeof inputRecord["title"] === "string") title = inputRecord["title"];
    if (Array.isArray(inputRecord["tags"])) tags = cleanStrings(inputRecord["tags"]);
    if (typeof inputRecord["notes"] === "string") body = inputRecord["notes"];
    const meaningful = title.trim().length > 0 || tags.length > 0 || body.trim().length > 0 || hasLineage(data);
    if (!meaningful && !existing) {
      const kept = this.get(hash);
      if (kept === null) throw new Error("no such asset");
      return kept;
    }
    if (!meaningful && existing && !hasLineage(data)) {
      rmSync(file, { force: true });
      const kept = this.get(hash);
      if (kept === null) throw new Error("no such asset");
      return kept;
    }
    const name = this.nameOf(entry);
    const now = new Date(this.clock()).toISOString();
    data["type"] = "library-asset";
    data["id"] = hash;
    data["hash"] = hash;
    data["ext"] = extOf(name);
    data["mimeType"] = entry.mime;
    data["kind"] = entry.kind;
    data["size"] = entry.size;
    data["title"] = title.trim().length > 0 ? title : stem(basename(name));
    data["tags"] = tags;
    if (typeof data["createdAt"] !== "string") data["createdAt"] = now;
    data["updatedAt"] = now;
    mkdirSync(this.sidecarDir, { recursive: true });
    writeFileSync(file, serializeMarkdown(data, body));
    const updated = this.get(hash);
    if (updated === null) throw new Error("no such asset");
    return updated;
  }

  /** The transcript JSON beside an item, or null. */
  transcript(hash: string): LibraryTranscript | null {
    const value = readJson(this.transcriptPath(hash));
    return recordOf(value);
  }

  /**
   * Small JPEG thumbnails (long side 256 px) for these hashes: a picture's thumbnail by GStreamer,
   * a video's poster frame (made once and kept as `<hash>.poster.jpg` beside the index). A sound
   * keeps no thumbnail.
   */
  async thumbs(hashes: string[]): Promise<PhotoThumb[]> {
    const thumbs: PhotoThumb[] = [];
    for (const hash of hashes) {
      const entry = this.items.get(hash);
      if (entry === undefined || entry.kind === "audio") continue;
      try {
        if (entry.kind === "image") {
          const path = this.absoluteOf(hash);
          if (path === null) continue;
          const source = this.sourceOf(hash);
          let picture = path;
          if (source !== null && conversionFor(source) !== null) {
            const copy = await playableFor(this, this.run).ensure(hash, source);
            if (copy === null) continue;
            picture = copy;
          }
          thumbs.push({ name: hash, data: await thumbDataUrl(this.home, picture, hash, entry.mtime, this.run) });
        } else {
          const data = await this.posterDataUrl(hash, entry);
          if (data !== null) thumbs.push({ name: hash, data });
        }
      } catch {
        // A picture or video whose thumbnail cannot be made is drawn as a neutral tile by the page.
      }
    }
    return thumbs;
  }

  /** Keep a transcriber's words beside an item, as `<hash>.transcript.json`. */
  setTranscript(hash: string, transcript: unknown): boolean {
    if (!this.items.has(hash)) throw new Error("no such asset");
    mkdirSync(this.sidecarDir, { recursive: true });
    writeFileSync(this.transcriptPath(hash), JSON.stringify(transcript ?? null, null, 2));
    return true;
  }

  /** The current absolute path of an item, or null when it is gone or leaves the home. */
  resolve(hash: string): string | null {
    return this.absoluteOf(hash);
  }

  /** The state folder the library lives under (`<state>/library` holds the index). */
  stateDir(): string {
    return this.stateDirPath;
  }

  /** An item's kind, extension, source path, codec, duration, size and sound, or null when it has no file. */
  sourceOf(hash: string): PlayableSource | null {
    const entry = this.items.get(hash);
    if (entry === undefined) return null;
    const path = this.absoluteOf(hash);
    if (path === null) return null;
    return {
      kind: entry.kind,
      ext: extOf(path),
      path,
      codec: entry.codec,
      duration: entry.duration,
      width: entry.width,
      height: entry.height,
      audio: entry.audio,
    };
  }

  /** The videos Chromium cannot play, newest added first, with the source facts a conversion needs. */
  convertibleVideos(): ConvertibleVideo[] {
    const found: FoundConvertible[] = [];
    for (const [hash, entry] of this.items) {
      if (entry.kind !== "video") continue;
      const source = this.sourceOf(hash);
      if (source === null || conversionFor(source) === null) continue;
      found.push({ hash, source, added: entry.added });
    }
    found.sort(
      (a: FoundConvertible, b: FoundConvertible): number =>
        b.added - a.added || compareStrings(a.hash, b.hash),
    );
    const result: ConvertibleVideo[] = [];
    for (const item of found) result.push({ hash: item.hash, source: item.source });
    return result;
  }

  /** A video's source path, codec and duration, or null when the hash is not a video with a file. */
  videoOf(hash: string): { path: string; codec: string; duration: number } | null {
    const entry = this.items.get(hash);
    if (entry === undefined || entry.kind !== "video") return null;
    const path = this.absoluteOf(hash);
    if (path === null) return null;
    return { path, codec: entry.codec, duration: entry.duration };
  }

  /** The hashes an app may read from the loopback route; "*" stands for every item. */
  grantsOf(app: string): string[] {
    return copyStrings(this.allowed.get(app) ?? []);
  }

  /** Whether an app may read one hash from the loopback route. */
  granted(app: string, hash: string): boolean {
    const hashes = this.allowed.get(app);
    if (hashes === undefined) return false;
    return hashes.indexOf("*") >= 0 || hashes.indexOf(hash) >= 0;
  }

  /**
   * Replace an app's grants: the hashes `media.pick` shared with it, and "*" when it may read the
   * whole library. Anything else is left out.
   */
  setGrants(app: string, hashes: string[]): boolean {
    const clean: string[] = [];
    for (const value of hashes) {
      if (typeof value !== "string") continue;
      const hash = value.trim();
      if (hash !== "*" && !/^[0-9a-f]{24}$/.test(hash)) continue;
      if (clean.indexOf(hash) < 0) clean.push(hash);
    }
    const wildcard = clean.indexOf("*") >= 0;
    const rest = clean.filter((hash) => hash !== "*");
    const kept = wildcard ? ["*", ...rest.slice(Math.max(0, rest.length - MAX_GRANTS))] : rest;
    if (kept.length === 0) this.allowed.delete(app);
    else this.allowed.set(app, kept);
    this.saveGrants();
    return true;
  }

  private grantsFile(): string {
    return join(this.sidecarDir, "grants.json");
  }

  private loadGrants(): void {
    const record = recordOf(readJson(this.grantsFile()));
    if (record === null) return;
    let migrated = false;
    for (const app of Object.keys(record)) {
      const target = app === "photos" ? "gallery" : app;
      if (target !== app) migrated = true;
      const values = this.allowed.get(target) ?? [];
      const hashes: string[] = copyStrings(values);
      for (const value of stringsOf(record, app)) {
        if ((value === "*" || /^[0-9a-f]{24}$/.test(value)) && hashes.indexOf(value) < 0) hashes.push(value);
      }
      if (hashes.length > 0) this.allowed.set(target, hashes);
    }
    if (migrated) this.saveGrants();
  }

  private saveGrants(): void {
    const record: Record<string, unknown> = {};
    for (const [app, hashes] of this.allowed) record[app] = copyStrings(hashes);
    writeJson(this.grantsFile(), record);
  }

  private indexFile(): string {
    return join(this.sidecarDir, "index.json");
  }

  private sidecarPath(hash: string): string {
    return join(this.sidecarDir, hash + ".md");
  }

  private transcriptPath(hash: string): string {
    return join(this.sidecarDir, hash + ".transcript.json");
  }

  private load(): void {
    const record = recordOf(readJson(this.indexFile()));
    if (record === null) return;
    const items = recordOf(record["items"]);
    if (items !== null) {
      for (const key of Object.keys(items)) {
        const entry = this.entryOf(key, items[key]);
        if (entry !== null) this.items.set(key, entry);
      }
    }
    const cache = recordOf(record["cache"]);
    if (cache !== null) {
      for (const key of Object.keys(cache)) {
        const entry = this.cacheOf(cache[key]);
        if (entry !== null) this.cache.set(key, entry);
      }
    }
  }

  private entryOf(hash: string, value: unknown): Entry | null {
    const record = recordOf(value);
    if (record === null) return null;
    const kind = kindOf(textOf(record, "kind"));
    if (kind === null) return null;
    return {
      hash,
      kind,
      mime: textOf(record, "mime", "application/octet-stream"),
      size: numberOf(record, "size", 0),
      paths: stringsOf(record, "paths"),
      mtime: numberOf(record, "mtime", 0),
      added: numberOf(record, "added", 0),
      missing: boolOf(record, "missing", false),
      missingSince: numberOf(record, "missingSince", 0),
      width: numberOf(record, "width", 0),
      height: numberOf(record, "height", 0),
      duration: numberOf(record, "duration", 0),
      codec: typeof record["codec"] === "string" ? textOf(record, "codec") : "",
      codecKnown: typeof record["codec"] === "string",
      audio: typeof record["audio"] === "boolean" ? boolOf(record, "audio", false) : false,
      audioKnown: typeof record["audio"] === "boolean",
    };
  }

  private cacheOf(value: unknown): CacheEntry | null {
    const record = recordOf(value);
    if (record === null) return null;
    const hash = textOf(record, "hash");
    if (hash.length === 0) return null;
    return { size: numberOf(record, "size", 0), mtime: numberOf(record, "mtime", 0), hash };
  }

  private save(): void {
    const items: Record<string, unknown> = {};
    for (const [hash, entry] of this.items) {
      items[hash] = {
        kind: entry.kind,
        mime: entry.mime,
        size: entry.size,
        paths: copyStrings(entry.paths),
        mtime: entry.mtime,
        added: entry.added,
        missing: entry.missing,
        missingSince: entry.missingSince,
        width: entry.width,
        height: entry.height,
        duration: entry.duration,
        codec: entry.codec,
        audio: entry.audio,
      };
    }
    const cache: Record<string, unknown> = {};
    for (const [path, entry] of this.cache) {
      cache[path] = { size: entry.size, mtime: entry.mtime, hash: entry.hash };
    }
    writeJson(this.indexFile(), { items, cache });
  }

  private announce(change: LibraryChange): void {
    if (changeTotal(change) > 0) this.emit("libraryChanged", change);
  }

  /**
   * A file's hash without holding the thread that serves the page: a large file is read by
   * `sha256sum`, and here only when that is missing or fails. A test's own hasher is always used.
   */
  private async hashApart(file: Found): Promise<string> {
    if (this.hasher !== hashFile || file.size <= HASH_APART) return this.hasher(file.path);
    const result = await this.run("sha256sum", [file.path], { timeoutMs: HASH_TIMEOUT_MS });
    const match = /^\\?([0-9a-f]{64})\s/.exec(result.stdout);
    if (result.code === 0 && match !== null) return match[1].slice(0, 24);
    return this.hasher(file.path);
  }

  private async scanNow(): Promise<LibraryChange> {
    const found = this.walkAll();
    const counts = emptyChange();
    const byHash = new Map<string, Found[]>();
    const cache = new Map<string, CacheEntry>();
    let count = 0;
    let hashed = 0;
    for (const file of found) {
      const cached = this.cache.get(file.rel);
      let hash: string;
      if (cached !== undefined && cached.size === file.size && cached.mtime === file.mtime) hash = cached.hash;
      else {
        hash = await this.hashApart(file);
        this.cache.set(file.rel, { size: file.size, mtime: file.mtime, hash });
        hashed += 1;
        if (hashed % SAVE_EVERY === 0) this.save();
      }
      cache.set(file.rel, { size: file.size, mtime: file.mtime, hash });
      const group = byHash.get(hash);
      if (group === undefined) byHash.set(hash, [file]);
      else group.push(file);
      count += 1;
      if (count % YIELD_EVERY === 0) await this.yieldNow();
    }
    const now = this.clock();
    for (const [hash, files] of byHash) {
      files.sort((a: Found, b: Found): number => compareStrings(a.rel, b.rel));
      const first = files[0];
      if (first === undefined) continue;
      const paths: string[] = [];
      let mtime = 0;
      for (const file of files) {
        paths.push(file.rel);
        if (file.mtime > mtime) mtime = file.mtime;
      }
      const existing = this.items.get(hash);
      if (existing === undefined) {
        const entry = this.freshEntry(hash, first, now);
        entry.paths = paths;
        entry.mtime = mtime;
        this.items.set(hash, entry);
        counts.added += 1;
      } else {
        let changed = false;
        if (!samePaths(existing.paths, paths)) changed = true;
        if (existing.kind !== first.kind) {
          existing.kind = first.kind;
          changed = true;
        }
        if (existing.mime !== first.mime) {
          existing.mime = first.mime;
          changed = true;
        }
        if (existing.size !== first.size) {
          existing.size = first.size;
          changed = true;
        }
        if (existing.mtime !== mtime) {
          existing.mtime = mtime;
          changed = true;
        }
        if (existing.missing) {
          existing.missing = false;
          existing.missingSince = 0;
          changed = true;
        }
        existing.paths = paths;
        if (changed) counts.changed += 1;
      }
    }
    const gone: string[] = [];
    for (const [hash, entry] of this.items) {
      if (byHash.has(hash)) continue;
      if (!entry.missing) {
        entry.missing = true;
        entry.missingSince = now;
        counts.changed += 1;
      } else if (now - entry.missingSince >= MISSING_DAYS_MS) {
        gone.push(hash);
      }
    }
    for (const hash of gone) {
      this.items.delete(hash);
      this.dropSidecars(hash);
      counts.removed += 1;
    }
    this.cache = cache;
    this.save();
    this.announce(counts);
    // The facts cost a process per file, so they are read after the scan has answered.
    void this.probe();
    return counts;
  }

  private walkAll(): Found[] {
    const found: Found[] = [];
    const seen = new Set<string>();
    for (const root of this.roots) {
      const folder = join(this.home, root);
      if (!existsSync(folder)) continue;
      let real: string;
      try {
        real = realpathSync(folder);
      } catch {
        continue;
      }
      if (!this.within(real) || seen.has(real)) continue;
      seen.add(real);
      this.walkFolder(real, found, seen);
    }
    return found;
  }

  private walkFolder(folder: string, found: Found[], seen: Set<string>): void {
    let names: string[];
    try {
      names = readdirSync(folder);
    } catch {
      return;
    }
    names.sort((a: string, b: string): number => compareStrings(a, b));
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
        let real: string;
        try {
          real = realpathSync(path);
        } catch {
          continue;
        }
        if (!this.within(real) || seen.has(real)) continue;
        seen.add(real);
        this.walkFolder(real, found, seen);
        continue;
      }
      if (!info.isFile()) continue;
      const ext = extOf(name);
      const kind = kindForExt(ext);
      if (kind === null) continue;
      let real: string;
      try {
        real = realpathSync(path);
      } catch {
        continue;
      }
      if (!this.within(real)) continue;
      const rel = relative(this.home, real).split(sep).join("/");
      if (rel.length === 0 || rel.startsWith("..") || seen.has("f:" + rel)) continue;
      seen.add("f:" + rel);
      let realInfo: Stats;
      try {
        realInfo = statSync(real);
      } catch {
        continue;
      }
      found.push({
        path: real,
        rel,
        size: realInfo.size,
        mtime: realInfo.mtimeMs,
        kind,
        mime: mimeForExt(extOf(real)),
      });
    }
  }

  private within(path: string): boolean {
    return path === this.home || path.startsWith(this.home + sep);
  }

  /** A path a caller named, as a home-relative path, or null when it is hidden or outside. */
  private relativeOf(input: string): string | null {
    const absolute = input.startsWith("/") ? resolve(input) : resolve(this.home, input);
    if (absolute !== this.home && !absolute.startsWith(this.home + sep)) return null;
    const rel = relative(this.home, absolute).split(sep).join("/");
    if (rel.length === 0 || rel.startsWith("..")) return null;
    for (const part of rel.split("/")) if (part.startsWith(".")) return null;
    return rel;
  }

  private inspect(rel: string): Found | null {
    const absolute = join(this.home, rel);
    if (!existsSync(absolute)) return null;
    let info: Stats;
    try {
      info = statSync(absolute);
    } catch {
      return null;
    }
    if (!info.isFile()) return null;
    const kind = kindForExt(extOf(absolute));
    if (kind === null) return null;
    let real: string;
    try {
      real = realpathSync(absolute);
    } catch {
      return null;
    }
    if (!this.within(real)) return null;
    const realRel = relative(this.home, real).split(sep).join("/");
    if (realRel.length === 0 || realRel.startsWith("..")) return null;
    let realInfo: Stats;
    try {
      realInfo = statSync(real);
    } catch {
      return null;
    }
    return {
      path: real,
      rel: realRel,
      size: realInfo.size,
      mtime: realInfo.mtimeMs,
      kind,
      mime: mimeForExt(extOf(real)),
    };
  }

  private async applyFound(found: Found, now: number, counts: LibraryChange): Promise<void> {
    const old = this.cache.get(found.rel);
    let hash: string;
    if (old !== undefined && old.size === found.size && old.mtime === found.mtime) hash = old.hash;
    else hash = await this.hashApart(found);
    if (old !== undefined && old.hash !== hash) this.dropPath(old.hash, found.rel, counts);
    else if (old === undefined) this.dropRel(found.rel, counts);
    const existing = this.items.get(hash);
    if (existing === undefined) {
      this.items.set(hash, this.freshEntry(hash, found, now));
      counts.added += 1;
    } else {
      let changed = false;
      if (existing.missing) {
        existing.missing = false;
        existing.missingSince = 0;
        changed = true;
      }
      if (existing.paths.indexOf(found.rel) < 0) {
        existing.paths.push(found.rel);
        existing.paths.sort((a: string, b: string): number => compareStrings(a, b));
        changed = true;
      }
      if (existing.kind !== found.kind) {
        existing.kind = found.kind;
        changed = true;
      }
      if (existing.mime !== found.mime) {
        existing.mime = found.mime;
        changed = true;
      }
      if (existing.size !== found.size) {
        existing.size = found.size;
        changed = true;
      }
      if (existing.mtime !== found.mtime) {
        existing.mtime = found.mtime;
        changed = true;
      }
      if (changed) counts.changed += 1;
    }
    this.cache.set(found.rel, { size: found.size, mtime: found.mtime, hash });
  }

  private dropPath(hash: string, rel: string, counts: LibraryChange): void {
    const entry = this.items.get(hash);
    if (entry === undefined) return;
    const paths: string[] = [];
    let removed = false;
    for (const path of entry.paths) {
      if (path === rel) removed = true;
      else paths.push(path);
    }
    if (removed) {
      entry.paths = paths;
      counts.changed += 1;
    }
  }

  private dropRel(rel: string, counts: LibraryChange): void {
    for (const entry of this.items.values()) {
      if (entry.paths.indexOf(rel) < 0) continue;
      const paths: string[] = [];
      for (const path of entry.paths) if (path !== rel) paths.push(path);
      entry.paths = paths;
      counts.changed += 1;
    }
  }

  /** Read the missing facts of every video and sound, and convert a HEIC picture for its size, two files at a time. */
  private async probeNow(): Promise<void> {
    const pending: Entry[] = [];
    for (const entry of this.items.values()) {
      if (entry.kind === "image") {
        if (entry.width > 0 && entry.height > 0) continue;
        const source = this.sourceOf(entry.hash);
        if (source === null || conversionFor(source) === null) continue;
        pending.push(entry);
        continue;
      }
      if (entry.duration > 0 && (entry.kind !== "video" || (entry.codecKnown && entry.audioKnown))) continue;
      pending.push(entry);
    }
    if (pending.length === 0) return;
    let cursor = 0;
    let changed = false;
    let updated = 0;
    const worker = async (): Promise<void> => {
      for (;;) {
        const at = cursor;
        cursor += 1;
        const entry = pending[at];
        if (entry === undefined) return;
        if (entry.kind === "image") {
          if (await this.readPictureFacts(entry)) {
            changed = true;
            updated += 1;
          }
          continue;
        }
        if (this.discovererMissing) continue;
        const path = this.absoluteOf(entry.hash);
        if (path === null) continue;
        const info = await this.readFacts(path);
        if (info === null) continue;
        if (this.applyFacts(entry, info)) {
          changed = true;
          updated += 1;
        }
      }
    };
    const workers: Promise<void>[] = [];
    for (let i = 0; i < PROBE_WORKERS; i += 1) workers.push(worker());
    await Promise.all(workers);
    if (!changed) return;
    this.save();
    // A video's duration and size, a picture's size: the apps hear it, or a new video says 0:00
    // until the app is opened again.
    this.announce({ added: 0, removed: 0, changed: updated });
  }

  /** Convert a HEIC/HEIF picture and read its width and height from the JPEG copy. */
  private async readPictureFacts(entry: Entry): Promise<boolean> {
    const source = this.sourceOf(entry.hash);
    if (source === null) return false;
    const copy = await playableFor(this, this.run).ensure(entry.hash, source);
    if (copy === null) return false;
    let size: Size;
    try {
      size = this.imageSize(copy, statSync(copy).size);
    } catch {
      return false;
    }
    let changed = false;
    if (size.width > 0 && entry.width !== size.width) {
      entry.width = size.width;
      changed = true;
    }
    if (size.height > 0 && entry.height !== size.height) {
      entry.height = size.height;
      changed = true;
    }
    return changed;
  }

  /** A sound's duration from its own tags (falling back to `gst-discoverer-1.0` when unreadable); a video's facts from the discoverer. */
  private async readFacts(path: string): Promise<MediaInfo | null> {
    if (kindForExt(extOf(path)) === "audio") {
      const tags = readAudioTags(path);
      if (tags !== null) return { duration: Math.round(tags.duration * 1000), width: 0, height: 0, codec: "", audio: false };
    }
    const result = await this.run("gst-discoverer-1.0", ["-v", path], { timeoutMs: DISCOVER_TIMEOUT_MS });
    // A spawn that failed without timing out means the tool is not installed: nothing else is tried.
    if (result.code === -1 && !result.timedOut) {
      this.discovererMissing = true;
      return null;
    }
    if (result.code !== 0) return null;
    return parseMediaInfo(result.stdout);
  }

  /** Keep what the discoverer read, answering whether any of it was new. */
  private applyFacts(entry: Entry, info: MediaInfo): boolean {
    let changed = false;
    if (info.duration > 0 && entry.duration !== info.duration) {
      entry.duration = info.duration;
      changed = true;
    }
    if (entry.kind === "video") {
      if (!entry.codecKnown || entry.codec !== info.codec) {
        entry.codec = info.codec;
        entry.codecKnown = true;
        changed = true;
      }
      if (!entry.audioKnown || entry.audio !== info.audio) {
        entry.audio = info.audio;
        entry.audioKnown = true;
        changed = true;
      }
      if (info.width > 0 && entry.width !== info.width) {
        entry.width = info.width;
        changed = true;
      }
      if (info.height > 0 && entry.height !== info.height) {
        entry.height = info.height;
        changed = true;
      }
    }
    return changed;
  }

  private posterPath(hash: string): string {
    return join(this.sidecarDir, hash + ".poster.jpg");
  }

  /** A video's poster as a data URL, made at 10% of its length (or 1 s) once and kept. */
  private async posterDataUrl(hash: string, entry: Entry): Promise<string | null> {
    const file = this.posterPath(hash);
    if (existsSync(file)) {
      try {
        return "data:image/jpeg;base64," + readFileSync(file).toString("base64");
      } catch {
        return null;
      }
    }
    const path = this.absoluteOf(hash);
    if (path === null) return null;
    if (entry.duration === 0 || entry.width === 0 || entry.height === 0) {
      const info = await this.readFacts(path);
      if (info !== null && this.applyFacts(entry, info)) this.save();
    }
    const seconds = entry.duration > 0 ? (entry.duration / 1000) * 0.1 : 1;
    let made = await this.makePoster(path, file, entry, seconds);
    // A video shorter than the chosen moment has no frame there: its first frame will do.
    if (!made && seconds > 0) made = await this.makePoster(path, file, entry, 0);
    if (!made) {
      rmSync(file, { force: true });
      return null;
    }
    try {
      return "data:image/jpeg;base64," + readFileSync(file).toString("base64");
    } catch {
      return null;
    }
  }

  /**
   * One frame of the video as a small JPEG: ffmpeg seeks to the moment and decodes that frame alone
   * (0.7 s for 1080p HEVC on the Redmi, 1.5 s for 4K), from the file as it is, converted or not.
   * gst-play is the fallback where ffmpeg fails: on the phone its playbin hangs on the hardware
   * decoders, so it no longer comes first.
   */
  private async makePoster(path: string, file: string, entry: Entry, seconds: number): Promise<boolean> {
    mkdirSync(this.sidecarDir, { recursive: true });
    const size = this.posterSize(entry);
    rmSync(file, { force: true });
    const frame = await this.run(
      "ffmpeg",
      [
        "-nostdin",
        "-y",
        "-loglevel",
        "error",
        "-ss",
        String(seconds),
        "-i",
        path,
        "-frames:v",
        "1",
        "-vf",
        "scale=" + String(size.width) + ":" + String(size.height),
        "-q:v",
        String(POSTER_FFMPEG_QUALITY),
        file,
      ],
      { timeoutMs: POSTER_TIMEOUT_MS },
    );
    if (frame.code === 0 && this.nonEmpty(file)) return true;
    const sink =
      "videoconvert ! videoscale ! video/x-raw,width=" +
      String(size.width) +
      ",height=" +
      String(size.height) +
      " ! jpegenc quality=" +
      String(POSTER_QUALITY) +
      ' ! identity eos-after=3 ! filesink location="' +
      file +
      '"';
    const result = await this.run(
      "gst-play-1.0",
      ["-q", "--no-interactive", "--start-position", String(seconds), "--videosink", sink, path],
      { timeoutMs: POSTER_TIMEOUT_MS },
    );
    return result.code === 0 && this.nonEmpty(file);
  }

  private nonEmpty(file: string): boolean {
    try {
      return statSync(file).size > 0;
    } catch {
      return false;
    }
  }

  private posterSize(entry: Entry): Size {
    if (entry.width <= 0 || entry.height <= 0) return { width: POSTER_LONG_SIDE, height: POSTER_LONG_SIDE };
    const factor = Math.min(1, POSTER_LONG_SIDE / Math.max(entry.width, entry.height));
    return {
      width: Math.max(1, Math.round(entry.width * factor)),
      height: Math.max(1, Math.round(entry.height * factor)),
    };
  }

  private freshEntry(hash: string, found: Found, now: number): Entry {
    const size = found.kind === "image" ? this.imageSize(found.path, found.size) : { width: 0, height: 0 };
    return {
      hash,
      kind: found.kind,
      mime: found.mime,
      size: found.size,
      paths: [found.rel],
      mtime: found.mtime,
      added: now,
      missing: false,
      missingSince: 0,
      width: size.width,
      height: size.height,
      duration: 0,
      codec: "",
      codecKnown: false,
      audio: false,
      audioKnown: false,
    };
  }

  private imageSize(path: string, bytes: number): Size {
    const ext = extOf(path);
    if (ext !== "jpg" && ext !== "jpeg" && ext !== "png") return { width: 0, height: 0 };
    const length = Math.min(bytes, 1024 * 1024);
    if (length <= 0) return { width: 0, height: 0 };
    let head: Uint8Array;
    try {
      const fd = openSync(path, "r");
      try {
        const buffer = Buffer.alloc(length);
        const read = readSync(fd, buffer, 0, length, 0);
        head = buffer.subarray(0, read);
      } finally {
        closeSync(fd);
      }
    } catch {
      return { width: 0, height: 0 };
    }
    const size = ext === "png" ? pngSize(head) : jpegSize(head);
    return size === null ? { width: 0, height: 0 } : size;
  }

  private dropSidecars(hash: string): void {
    let names: string[];
    try {
      names = readdirSync(this.sidecarDir);
    } catch {
      return;
    }
    for (const name of names) {
      if (!name.startsWith(hash + ".")) continue;
      try {
        rmSync(join(this.sidecarDir, name), { force: true });
      } catch {
        // It may already be gone.
      }
    }
  }

  private nameOf(entry: Entry): string {
    const first = entry.paths[0];
    if (first === undefined) return entry.hash;
    if (first.startsWith("Pictures/")) return first.slice("Pictures/".length);
    return basename(first);
  }

  private titleOf(entry: Entry, side: Markdown): string {
    const value = side.frontmatter["title"];
    if (typeof value === "string" && value.trim().length > 0) return value;
    return stem(basename(this.nameOf(entry)));
  }

  private toItem(hash: string, entry: Entry, side: Markdown, tags: string[]): LibraryItem {
    const item: LibraryItem = {
      hash,
      kind: entry.kind,
      mime: entry.mime,
      size: entry.size,
      path: this.absoluteOf(hash) ?? "",
      name: this.nameOf(entry),
      title: this.titleOf(entry, side),
      tags: copyStrings(tags),
      added: entry.added,
      hasTranscript: existsSync(this.transcriptPath(hash)),
    };
    if (entry.width > 0) item.width = entry.width;
    if (entry.height > 0) item.height = entry.height;
    if (entry.duration > 0) item.duration = entry.duration;
    return item;
  }

  private absoluteOf(hash: string): string | null {
    const entry = this.items.get(hash);
    if (entry === undefined) return null;
    for (const rel of entry.paths) {
      const absolute = join(this.home, rel);
      if (!existsSync(absolute)) continue;
      try {
        const real = realpathSync(absolute);
        if (!this.within(real)) continue;
        if (statSync(real).isFile()) return real;
      } catch {
        // A broken link, or one that leads away: not this item's current path.
      }
    }
    return null;
  }

  private sidecarOf(hash: string): Markdown {
    const file = this.sidecarPath(hash);
    if (!existsSync(file)) return { frontmatter: {}, body: "" };
    try {
      return parseMarkdown(readFileSync(file, "utf8"));
    } catch {
      return { frontmatter: {}, body: "" };
    }
  }

  private transcriptTextOf(hash: string): string {
    return transcriptText(readJson(this.transcriptPath(hash)));
  }

  private rankOf(hash: string, entry: Entry, side: Markdown, tags: string[], tokens: string[]): number {
    const titleText = fold(this.titleOf(entry, side) + " " + tags.join(" "));
    const nameText = fold(this.nameOf(entry));
    const words = fold(this.transcriptTextOf(hash));
    let allTitle = true;
    let allName = true;
    let allWords = true;
    for (const token of tokens) {
      const inTitle = titleText.indexOf(token) >= 0;
      const inName = nameText.indexOf(token) >= 0;
      const inWords = words.indexOf(token) >= 0;
      if (!inTitle && !inName && !inWords) return -1;
      if (!inTitle) allTitle = false;
      if (!inName) allName = false;
      if (!inWords) allWords = false;
    }
    if (allTitle) return 0;
    if (allName) return 1;
    if (allWords) return 2;
    return 3;
  }

  private listOptions(input: unknown): ListOptions {
    const record = recordOf(input) ?? {};
    const kind = kindOf(textOf(record, "kind"));
    const query = textOf(record, "query");
    const tag = textOf(record, "tag");
    const sort = textOf(record, "sort") === "name" ? "name" : "recent";
    let offset = Math.floor(numberOf(record, "offset", 0));
    if (!(offset > 0)) offset = 0;
    let limit = Math.floor(numberOf(record, "limit", 100));
    if (!(limit > 0)) limit = 100;
    if (limit > MAX_LIMIT) limit = MAX_LIMIT;
    return { kind, query, tag, sort, offset, limit };
  }

  private yieldNow(): Promise<void> {
    return new Promise<void>((resolveNext) => {
      setTimeout(resolveNext, 0);
    });
  }
}

export const libraryService = (library: Library): Service =>
  defineService({
    name: "library",
    methods: [
      method("libraryList", ["value"], (args) => library.list(args.value(0))),
      method("libraryGet", ["string"], (args) => library.get(args.str(0))),
      method("libraryLookup", ["string"], (args) => library.lookup(args.str(0))),
      method("librarySearch", ["string", "number"], (args) => library.search(args.str(0), args.num(1))),
      method("libraryUpdate", ["string", "value"], (args) => library.update(args.str(0), args.value(1))),
      method("libraryTranscript", ["string"], (args) => library.transcript(args.str(0))),
      asyncMethod("libraryThumbs", ["strings"], (args) => library.thumbs(args.strings(0))),
      method("librarySetTranscript", ["string", "value"], (args) => library.setTranscript(args.str(0), args.value(1))),
      asyncMethod("libraryScan", [], () => library.scan()),
      method("libraryResolve", ["string"], (args) => library.resolve(args.str(0))),
      method("libraryGrants", ["string", "strings"], (args) => library.setGrants(args.str(0), args.strings(1))),
    ],
    events: ["libraryChanged"],
  });
