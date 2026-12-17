/**
 * @file The files the shell page may browse: a user's home directory as a small file-system
 * API. Paths are relative to the home, and nothing outside it, after symlinks, is ever reached.
 */
import {
  appendFileSync,
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  openSync,
  readdirSync,
  readFileSync,
  readSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  statfsSync,
  writeFileSync,
} from "node:fs";
import type { Stats } from "node:fs";
import { randomBytes } from "node:crypto";
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import type { Entry, FileRead, FileStat, GameRead, Listing, Place, Storage } from "../contract.ts";
import { defineService, method, type Service } from "../host/service.ts";
import { sign, verify } from "./signing.ts";

/** The part of the media library Files tells when it changes a file; absent, a change tells no one. */
export interface FileLibrary {
  noteChanged(paths: string[]): Promise<unknown>;
}

const invalid = (): Error => new Error("invalid path");

/** The largest JSON text an app may keep as a game save. */
export const MAX_GAME_SAVE = 256 * 1024;
/** The most bytes `readFile` answers as text. */
export const MAX_FILE_READ_TEXT = 8 * 1024 * 1024;
/** The most bytes `readFile` answers as base64 data. */
export const MAX_FILE_READ_BYTES = 16 * 1024 * 1024;
/** The most bytes one `writeFile` may write, a part of a file written in parts included. */
export const MAX_FILE_WRITE = 16 * 1024 * 1024;
/** The most bytes a file written in parts may reach. */
export const MAX_FILE_PARTS = 4 * 1024 * 1024 * 1024;
/** An upload's id, which names its temporary file beside the target. */
const UPLOAD_ID = /^[a-z0-9]{8,40}$/;

/**
 * A part of a file too large for one write (a render's MP4): its upload's id, its index from 0, and
 * whether it is the last. The parts go to a temporary file beside the target, renamed onto it after
 * the last, so the file never shows half written.
 */
export interface WritePart {
  id: string;
  index: number;
  last: boolean;
}

/** A read's byte range from what the app sent, or null for the whole file. */
export const readRangeOf = (value: unknown): { offset: number; length: number } | null => {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const offset = record["offset"];
  const length = record["length"];
  return typeof offset === "number" && typeof length === "number" ? { offset, length } : null;
};

/** A write's part from what the app sent, or null for a whole file. */
export const writePartOf = (value: unknown): WritePart | null => {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const id = record["id"];
  const index = record["index"];
  if (typeof id !== "string" || typeof index !== "number") return null;
  return { id, index, last: record["last"] === true };
};

/** An app id, as the catalogue and the host API make them. */
const GAME_ID = /^[a-z0-9-]{1,40}$/;

let tempSeq = 0;

const parentOf = (path: string): string => {
  const at = path.lastIndexOf("/");
  return at < 0 ? "" : path.slice(0, at);
};

export class Files {
  home: string;
  /** Where the per-device signing key lives, outside the person's home. */
  stateDir: string;

  private key: Buffer | null = null;
  private library: FileLibrary | null;

  constructor(home: string, stateDir?: string, library?: FileLibrary | null) {
    const absolute = resolve(home);
    this.home = existsSync(absolute) ? realpathSync(absolute) : absolute;
    this.stateDir = stateDir === undefined ? join(dirname(this.home), "." + basename(this.home) + "-state") : resolve(stateDir);
    this.library = library === undefined || library === null ? null : library;
  }

  places(): Place[] {
    const places: Place[] = [{ id: "home", name: "Home", path: "" }];
    const named: { id: "downloads" | "documents" | "music" | "pictures" | "videos"; name: string }[] = [
      { id: "downloads", name: "Downloads" },
      { id: "documents", name: "Documents" },
      { id: "music", name: "Music" },
      { id: "pictures", name: "Pictures" },
      { id: "videos", name: "Videos" },
    ];
    for (const place of named) {
      const path = join(this.home, place.name);
      try {
        if (existsSync(path) && statSync(path).isDirectory()) places.push({ id: place.id, name: place.name, path: place.name });
      } catch {
        continue;
      }
    }
    return places;
  }

  listDir(path: string, scope = ""): Listing {
    const absolute = this.locate(path, scope);
    let info: Stats;
    try {
      info = statSync(absolute);
    } catch {
      throw new Error("no such folder");
    }
    if (!info.isDirectory()) throw new Error("no such folder");
    const entries: Entry[] = [];
    for (const name of readdirSync(absolute)) {
      if (name.startsWith(".")) continue;
      let entry: Stats;
      try {
        entry = statSync(join(absolute, name));
      } catch {
        continue;
      }
      const folder = entry.isDirectory();
      entries.push({
        name,
        kind: folder ? "folder" : "file",
        size: folder ? 0 : entry.size,
        modified: entry.mtimeMs,
        type: folder ? "Folder" : this.typeOf(name),
      });
    }
    entries.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "folder" ? -1 : 1;
      const left = a.name.toLowerCase();
      const right = b.name.toLowerCase();
      if (left < right) return -1;
      if (left > right) return 1;
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
    return { path, entries };
  }

  makeDir(path: string, scope = ""): Listing {
    if (path.length === 0) throw new Error("already exists");
    const absolute = this.locate(path, scope);
    try {
      mkdirSync(absolute);
    } catch {
      if (existsSync(absolute)) throw new Error("already exists");
      throw new Error("no such folder");
    }
    return this.listDir(parentOf(path), scope);
  }

  rename(path: string, name: string, scope = ""): Listing {
    if (path.length === 0) throw invalid();
    const target = this.checkName(name);
    const source = this.locate(path, scope);
    if (!existsSync(source)) throw new Error("no such file or folder");
    const parent = parentOf(path);
    const destinationPath = parent.length === 0 ? target : parent + "/" + target;
    const destination = this.locate(destinationPath, scope);
    if (existsSync(destination)) throw new Error("already exists");
    try {
      renameSync(source, destination);
    } catch {
      throw new Error("could not rename");
    }
    this.changed([path, destinationPath]);
    return this.listDir(parent, scope);
  }

  remove(path: string, scope = ""): Listing {
    if (path.length === 0) throw new Error("cannot remove the home folder");
    const target = this.locate(path, scope);
    if (!existsSync(target)) throw new Error("no such file or folder");
    try {
      rmSync(target, { recursive: true, force: true });
    } catch {
      throw new Error("could not remove");
    }
    this.changed([path]);
    return this.listDir(parentOf(path), scope);
  }

  /** A file's contents: its UTF-8 text, or its bytes as base64. */
  readFile(path: string, as: string, scope = "", range: { offset: number; length: number } | null = null): FileRead {
    const target = this.locate(path, scope);
    let info: Stats;
    try {
      info = statSync(target);
    } catch {
      throw new Error("no such file");
    }
    if (!info.isFile()) throw new Error("no such file");
    if (as === "text") {
      if (info.size > MAX_FILE_READ_TEXT) throw new Error("the file is larger than " + String(MAX_FILE_READ_TEXT) + " bytes");
      return { text: readFileSync(target, "utf8") };
    }
    if (as === "bytes" && range !== null) {
      if (!Number.isInteger(range.offset) || !Number.isInteger(range.length) || range.offset < 0 || range.length < 0) throw new Error("invalid range");
      const length = Math.max(0, Math.min(range.length, MAX_FILE_READ_BYTES, info.size - range.offset));
      const buffer = Buffer.alloc(length);
      const fd = openSync(target, "r");
      try {
        let read = 0;
        while (read < length) {
          const got = readSync(fd, buffer, read, length - read, range.offset + read);
          if (got === 0) break;
          read += got;
        }
        return { data: buffer.subarray(0, read).toString("base64"), size: info.size };
      } finally {
        closeSync(fd);
      }
    }
    if (as === "bytes") {
      if (info.size > MAX_FILE_READ_BYTES) throw new Error("the file is larger than " + String(MAX_FILE_READ_BYTES) + " bytes");
      return { data: readFileSync(target).toString("base64") };
    }
    throw new Error("invalid read");
  }

  /** Write a file atomically, making the folders above it inside the scope. */
  writeFile(path: string, text: string | null, data: string | null, scope = "", part: WritePart | null = null): boolean {
    let bytes: Buffer;
    if (text !== null && data === null) bytes = Buffer.from(text, "utf8");
    else if (data !== null && text === null) bytes = Buffer.from(data, "base64");
    else throw new Error("nothing to write");
    if (bytes.length > MAX_FILE_WRITE) throw new Error("the file is larger than " + String(MAX_FILE_WRITE) + " bytes");
    const target = this.writeTarget(path, scope);
    if (part !== null) return this.writePart(path, target, bytes, part);
    const temp = target + "." + String(process.pid) + "." + String(++tempSeq) + ".tmp";
    try {
      writeFileSync(temp, bytes);
      renameSync(temp, target);
    } catch {
      try {
        rmSync(temp, { force: true });
      } catch {}
      throw new Error("could not write");
    }
    this.changed([path]);
    return true;
  }

  /** Append one part of a file written in parts; the last renames the whole onto the target. */
  private writePart(path: string, target: string, bytes: Buffer, part: WritePart): boolean {
    if (!UPLOAD_ID.test(part.id) || !Number.isInteger(part.index) || part.index < 0) throw new Error("invalid part");
    const temp = target + ".upload-" + part.id + ".tmp";
    if (part.index > 0 && !existsSync(temp)) throw new Error("no such upload");
    try {
      if (part.index === 0) writeFileSync(temp, bytes);
      else appendFileSync(temp, bytes);
      if (statSync(temp).size > MAX_FILE_PARTS) throw new Error("too large");
      if (part.last) renameSync(temp, target);
    } catch (error) {
      try {
        rmSync(temp, { force: true });
      } catch {}
      throw new Error(error instanceof Error && error.message === "too large" ? "the file is larger than " + String(MAX_FILE_PARTS) + " bytes" : "could not write");
    }
    if (part.last) this.changed([path]);
    return true;
  }

  /** What is at a path: a file or a folder, its size and when it changed; null when nothing is. */
  stat(path: string, scope = ""): FileStat | null {
    const target = this.locate(path, scope);
    if (!existsSync(target)) return null;
    let info: Stats;
    try {
      info = statSync(target);
    } catch {
      return null;
    }
    const folder = info.isDirectory();
    return { kind: folder ? "folder" : "file", size: folder ? 0 : info.size, mtime: info.mtimeMs };
  }

  move(paths: string[], folder: string): Listing {
    const destination = this.folder(folder);
    const changed: string[] = [];
    for (const path of paths) {
      const source = this.source(path);
      if (parentOf(path) === folder || realpathSync(dirname(source)) === destination.real) continue;
      this.refuseInside(source, destination);
      const target = join(destination.absolute, this.freeName(destination.absolute, basename(path)));
      try {
        renameSync(source, target);
      } catch (error) {
        if (!this.crossDevice(error)) throw new Error("could not move");
        try {
          cpSync(source, target, { recursive: true, errorOnExist: true, force: false });
          rmSync(source, { recursive: true, force: true });
        } catch {
          throw new Error("could not move");
        }
      }
      changed.push(path, this.relativeToHome(target));
    }
    this.changed(changed);
    return this.listDir(folder);
  }

  copy(paths: string[], folder: string): Listing {
    const destination = this.folder(folder);
    const changed: string[] = [];
    for (const path of paths) {
      const source = this.source(path);
      this.refuseInside(source, destination);
      const target = join(destination.absolute, this.freeName(destination.absolute, basename(path)));
      try {
        cpSync(source, target, { recursive: true, errorOnExist: true, force: false });
      } catch {
        throw new Error("could not copy");
      }
      changed.push(this.relativeToHome(target));
    }
    this.changed(changed);
    return this.listDir(folder);
  }

  saveGame(id: string, data: string): boolean {
    return this.writeGame(id, "save.json", "save", data);
  }

  loadGame(id: string): GameRead | null {
    return this.readGame(id, "save.json", "save");
  }

  saveProgress(id: string, data: string): boolean {
    return this.writeGame(id, "progress.json", "progress", data);
  }

  loadProgress(id: string): GameRead | null {
    return this.readGame(id, "progress.json", "progress");
  }

  storage(): Storage {
    const info = statfsSync(this.home);
    return { total: info.bsize * info.blocks, free: info.bsize * info.bavail };
  }

  private writeGame(id: string, name: string, kind: string, data: string): boolean {
    if (data.length > MAX_GAME_SAVE) throw new Error("the save is longer than " + String(MAX_GAME_SAVE) + " characters");
    const target = this.gamePath(id, name, true);
    if (target === null) throw new Error("invalid game");
    let value: unknown;
    try {
      value = JSON.parse(data) as unknown;
    } catch {
      throw new Error("could not save");
    }
    const text = JSON.stringify(value);
    const record = { v: 1, data: value, mac: sign(this.gameKey(), [id, kind, text]) };
    const temp = target + "." + String(process.pid) + "." + String(++tempSeq) + ".tmp";
    try {
      writeFileSync(temp, JSON.stringify(record), "utf8");
      renameSync(temp, target);
    } catch {
      try {
        rmSync(temp, { force: true });
      } catch {}
      throw new Error("could not save");
    }
    return true;
  }

  private readGame(id: string, name: string, kind: string): GameRead | null {
    const target = this.gamePath(id, name, false);
    if (target === null || !existsSync(target)) return null;
    let parsed: unknown;
    try {
      parsed = JSON.parse(readFileSync(target, "utf8")) as unknown;
    } catch {
      return null;
    }
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
      const record = parsed as Record<string, unknown>;
      if (record["v"] === 1 && Object.prototype.hasOwnProperty.call(record, "data") && typeof record["mac"] === "string") {
        const intact = verify(this.gameKey(), [id, kind, JSON.stringify(record["data"])], record["mac"]);
        return { data: record["data"], intact };
      }
    }
    return { data: parsed, intact: false };
  }

  private gameKey(): Buffer {
    if (this.key !== null) return this.key;
    const file = join(this.stateDir, "game.key");
    mkdirSync(this.stateDir, { recursive: true, mode: 0o700 });
    try {
      this.key = readFileSync(file);
    } catch {
      const key = randomBytes(32);
      try {
        writeFileSync(file, key, { mode: 0o600, flag: "wx" });
        this.key = key;
      } catch (error) {
        if (typeof error === "object" && error !== null && (error as NodeJS.ErrnoException).code === "EEXIST") {
          this.key = readFileSync(file);
        } else {
          throw new Error("could not sign the save");
        }
      }
    }
    return this.key;
  }

  private gamePath(id: string, name: string, create: boolean): string | null {
    if (!GAME_ID.test(id)) throw new Error("invalid game");
    const dir = join(this.home, "Games", id);
    if (!create && !existsSync(dir)) return null;
    mkdirSync(dir, { recursive: true });
    if (!this.contains(realpathSync(dir))) throw new Error("outside the home");
    return join(dir, name);
  }

  private folder(path: string): { absolute: string; real: string } {
    const absolute = this.locate(path);
    let info: Stats;
    try {
      info = statSync(absolute);
    } catch {
      throw new Error("no such folder");
    }
    if (!info.isDirectory()) throw new Error("no such folder");
    return { absolute, real: realpathSync(absolute) };
  }

  private source(path: string): string {
    if (path.length === 0) throw invalid();
    const absolute = this.locate(path);
    if (!existsSync(absolute)) throw new Error("no such file or folder");
    return absolute;
  }

  private refuseInside(source: string, destination: { real: string }): void {
    let info: Stats;
    try {
      info = statSync(source);
    } catch {
      throw new Error("no such file or folder");
    }
    if (!info.isDirectory()) return;
    if (this.isWithin(realpathSync(source), destination.real)) throw new Error("cannot move a folder into itself");
  }

  private isWithin(parent: string, child: string): boolean {
    const inside = relative(parent, child);
    if (inside.length === 0) return true;
    if (inside === ".." || inside.startsWith(".." + sep)) return false;
    return !isAbsolute(inside);
  }

  private freeName(directory: string, name: string): string {
    if (!existsSync(join(directory, name))) return name;
    const extension = extname(name);
    const base = extension.length === 0 ? name : name.slice(0, -extension.length);
    for (let count = 2; ; count += 1) {
      const candidate = base + " (" + String(count) + ")" + extension;
      if (!existsSync(join(directory, candidate))) return candidate;
    }
  }

  private crossDevice(error: unknown): boolean {
    return typeof error === "object" && error !== null && (error as NodeJS.ErrnoException).code === "EXDEV";
  }

  private checkName(name: string): string {
    if (name.length === 0 || name === "." || name === ".." || name.includes("/") || name.includes("\u0000")) throw new Error("invalid name");
    return name;
  }

  private segments(path: string): string[] {
    if (path.includes("\u0000")) throw invalid();
    if (path.startsWith("/")) throw new Error("absolute paths are not allowed");
    if (path.length === 0) return [];
    const parts = path.split("/");
    for (const part of parts) {
      if (part.length === 0 || part === "." || part === "..") throw invalid();
    }
    return parts;
  }

  private locate(path: string, scope = ""): string {
    const parts = this.segments(path);
    const absolute = parts.length === 0 ? this.home : join(this.home, parts.join("/"));
    let real;
    if (existsSync(absolute)) {
      real = realpathSync(absolute);
    } else {
      const parent = dirname(absolute);
      if (!existsSync(parent)) throw new Error("no such folder");
      real = join(realpathSync(parent), basename(absolute));
    }
    if (!this.contains(real)) throw new Error("outside the home");
    if (scope.length > 0) {
      this.withinScope(path, scope);
      if (!this.isWithin(this.scopeBase(scope), real)) throw new Error("outside the scope");
    }
    return absolute;
  }

  /** The real root a scope names: the folder itself, or where it will be made, inside the home. */
  private scopeBase(scope: string): string {
    const parts = this.segments(scope);
    let absolute = parts.length === 0 ? this.home : join(this.home, parts.join("/"));
    const rest: string[] = [];
    while (!existsSync(absolute)) {
      const parent = dirname(absolute);
      if (parent === absolute) break;
      rest.unshift(basename(absolute));
      absolute = parent;
    }
    let real = realpathSync(absolute);
    if (!this.contains(real)) throw new Error("outside the home");
    for (const name of rest) real = join(real, name);
    return real;
  }

  /** The absolute path a scope names, refusing a path outside it; its real root is `base`. */
  private withinScope(path: string, scope: string): { absolute: string; base: string } {
    const scopeParts = this.segments(scope);
    const parts = this.segments(path);
    for (let index = 0; index < scopeParts.length; index += 1) {
      if (parts[index] !== scopeParts[index]) throw new Error("outside the scope");
    }
    const base = this.scopeBase(scope);
    const rest = parts.slice(scopeParts.length);
    return { absolute: rest.length === 0 ? base : join(base, rest.join("/")), base };
  }

  /** Where a write goes: its folders made inside the scope, never through a symlink that leaves it. */
  private writeTarget(path: string, scope: string): string {
    const { absolute, base } = this.withinScope(path, scope);
    if (absolute === base) throw invalid();
    mkdirSync(base, { recursive: true });
    const parent = dirname(absolute);
    const rest = relative(base, parent);
    let current = base;
    if (rest.length > 0) {
      for (const part of rest.split(sep)) {
        current = join(current, part);
        if (existsSync(current)) {
          if (!this.isWithin(base, realpathSync(current))) throw new Error("outside the scope");
        } else {
          mkdirSync(current);
        }
      }
    }
    return absolute;
  }

  /** Tell the media library what changed, when one is here to tell. */
  private changed(paths: string[]): void {
    if (this.library === null || paths.length === 0) return;
    void this.library.noteChanged(paths).catch(() => {});
  }

  /** An absolute path under the home, as the home-relative path the library takes. */
  private relativeToHome(absolute: string): string {
    return relative(this.home, absolute).split(sep).join("/");
  }

  private contains(real: string): boolean {
    const inside = relative(this.home, real);
    if (inside.length === 0) return true;
    if (inside === ".." || inside.startsWith(".." + sep)) return false;
    return !isAbsolute(inside);
  }

  private typeOf(name: string): string {
    switch (extname(name).toLowerCase().slice(1)) {
      case "png":
        return "PNG image";
      case "jpg":
      case "jpeg":
        return "JPEG image";
      case "gif":
        return "GIF image";
      case "webp":
        return "WebP image";
      case "svg":
        return "SVG image";
      case "pdf":
        return "PDF document";
      case "zip":
        return "ZIP archive";
      case "tar":
      case "tgz":
        return "Tar archive";
      case "gz":
      case "xz":
      case "zst":
        return "Archive";
      case "iso":
      case "img":
      case "qcow2":
      case "raw":
        return "Disk image";
      case "mp3":
        return "MP3 audio";
      case "flac":
        return "FLAC audio";
      case "ogg":
        return "Ogg audio";
      case "opus":
        return "Opus audio";
      case "wav":
        return "WAV audio";
      case "m4a":
        return "M4A audio";
      case "mp4":
        return "MP4 video";
      case "webm":
        return "WebM video";
      case "mkv":
        return "MKV video";
      case "txt":
        return "Text";
      case "md":
        return "Markdown";
      case "json":
        return "JSON";
      case "html":
      case "htm":
        return "HTML document";
      default:
        return "File";
    }
  }
}

export const filesService = (files: Files): Service =>
  defineService({
    name: "files",
    methods: [
      method("places", [], () => files.places()),
      method("listDir", ["string", "string"], (args) => files.listDir(args.str(0), args.str(1))),
      method("makeDir", ["string", "string"], (args) => files.makeDir(args.str(0), args.str(1))),
      method("rename", ["string", "string", "string"], (args) => files.rename(args.str(0), args.str(1), args.str(2))),
      method("remove", ["string", "string"], (args) => files.remove(args.str(0), args.str(1))),
      method("move", ["strings", "string"], (args) => files.move(args.strings(0), args.str(1))),
      method("copy", ["strings", "string"], (args) => files.copy(args.strings(0), args.str(1))),
      method("readFile", ["string", "string", "string", "value"], (args) => files.readFile(args.str(0), args.str(1), args.str(2), readRangeOf(args.value(3)))),
      method("writeFile", ["string", "value", "value", "string", "value"], (args) => {
        const text = args.value(1);
        const data = args.value(2);
        return files.writeFile(args.str(0), typeof text === "string" ? text : null, typeof data === "string" ? data : null, args.str(3), writePartOf(args.value(4)));
      }),
      method("stat", ["string", "string"], (args) => files.stat(args.str(0), args.str(1))),
      method("storage", [], () => files.storage()),
      method("saveGame", ["string", "string"], (args) => files.saveGame(args.str(0), args.str(1))),
      method("loadGame", ["string"], (args) => files.loadGame(args.str(0))),
      method("saveProgress", ["string", "string"], (args) => files.saveProgress(args.str(0), args.str(1))),
      method("loadProgress", ["string"], (args) => files.loadProgress(args.str(0))),
    ],
    events: [],
  });
