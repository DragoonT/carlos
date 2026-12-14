/**
 * @file The media library's importers: Pexels, Giphy, Tenor, Jamendo, Freesound and YouTube search,
 * and the two importers that bring a file in — a direct HTTPS URL, and yt-dlp for a page. Ported
 * from `@lightstart/library`'s tool server (`light-private/library/importers`), which read the
 * providers' keys from `ctx.env`; here each provider reads its key from carlOS's password store.
 *
 * The keys live under fixed secret ids:
 *   importers/pexels, importers/giphy, importers/tenor, importers/jamendo, importers/freesound
 * YouTube search and the URL importer need no key; YouTube search needs `yt-dlp` on the PATH.
 *
 * Hosts reached over the network (for docs/privacy.md):
 *   api.pexels.com        Pexels search (Authorization: the Pexels key)
 *   images.pexels.com     the photo files and previews Pexels names
 *   videos.pexels.com     the video files Pexels names
 *   api.giphy.com         Giphy search (api_key in the query)
 *   media.giphy.com       the GIF files Giphy names
 *   tenor.googleapis.com  Tenor search (key in the query)
 *   media.tenor.com       the GIF files Tenor names
 *   api.jamendo.com       Jamendo search (client_id in the query)
 *   www.jamendo.com       the track files, images and pages Jamendo names
 *   freesound.org         Freesound search (token in the query), pages and people
 *   cdn.freesound.org     the preview sounds Freesound names
 *   www.youtube.com       YouTube pages, search and downloads through yt-dlp
 *   i.ytimg.com           YouTube thumbnails
 *   (any HTTPS host a direct URL import names; yt-dlp names the sites it supports)
 *
 * Nothing here downloads over plain HTTP: a direct import requires an https:// address, and every
 * file is capped at 500 MB and must answer an image/, video/ or audio/ content type.
 *
 * A search item carries its licence honestly: Pexels's licence, GIPHY's terms, Tenor's terms,
 * Jamendo's and Freesound's per-track Creative Commons licence, and YouTube's own. An import writes
 * the file under `<kind folder>/Imported/<provider>/`, names it from its title, tells the library
 * (noteChanged), and returns the facts (source, author, licence, page) for the caller to pass to
 * `libraryUpdate`, since the library's `update` has no method for lineage yet.
 */
import {
  closeSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { parseJson, recordOf } from "../host/check.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { asyncMethod, defineService, type Service } from "../host/service.ts";

/** The kind of file an item is, as the library and the picker see it. */
export type ImportKind = "image" | "video" | "audio" | "gif";

/** The providers. Pexels's photos and videos share a key but search different endpoints. */
export type ImportProvider =
  | "pexels-photos"
  | "pexels-videos"
  | "giphy"
  | "tenor"
  | "jamendo"
  | "freesound"
  | "youtube"
  | "url";

/** One result of a stock search, with the file's URL and the page it came from. */
export interface ImportSearchItem {
  /** The provider's own item id, prefixed by the provider, so importItem can find it again. */
  id: string;
  provider: ImportProvider;
  kind: ImportKind;
  title: string;
  author: string;
  licence: string;
  /** The file itself. For YouTube this is the watch page; yt-dlp fetches the file. */
  url: string;
  /** A thumbnail or a still. */
  preview: string;
  /** The page a person would credit. */
  page: string;
  width?: number;
  height?: number;
  /** Milliseconds, as the library keeps it. */
  duration?: number;
}

export interface ImportSearchResult {
  items: ImportSearchItem[];
  /** The next page number, when the provider says there is one. */
  next?: number;
}

/** A provider that cannot answer: no key, no network, or no yt-dlp. */
export interface ImportUnavailable {
  unavailable: string;
}

export type ImportSearchAnswer = ImportSearchResult | ImportUnavailable;

/** The facts kept beside an imported file, for the library's lineage. */
export interface ImportFacts {
  title: string;
  provider: ImportProvider;
  source: string;
  author: string;
  licence: string;
  page: string;
}

export interface ImportResult {
  /** The file's path relative to the home, with forward slashes. */
  path: string;
  mime: string;
  kind: ImportKind;
  size: number;
  provider: ImportProvider;
  facts: ImportFacts;
}

/** The part of carlOS's password store the importers read. */
export interface SecretReader {
  secret(id: string): string | null;
}

/** The part of the media library the importers tell about a written file. */
export interface ImportLibrary {
  noteChanged(paths: string[]): Promise<unknown>;
}

export interface ImportersOptions {
  /** The person's home; files land under Pictures, Videos and Music in it. */
  home: string;
  /** carlOS's password store, for the providers' keys. */
  passwords: SecretReader;
  /** The HTTP client; the global `fetch` on carlOS. */
  fetch?: typeof fetch;
  /** How yt-dlp is run; a test replaces it with a fake. */
  run?: Runner;
  /** Whether a command or path is there; `/usr/bin` in a test. */
  exists?: (path: string) => boolean;
  /** Whether yt-dlp is usable; defaults to finding it on the PATH. */
  ytdlp?: boolean;
  /** Told after each file is written. */
  library?: ImportLibrary | null;
}

/** The most bytes one import may write: 500 MB. */
export const MAX_IMPORT_BYTES = 500 * 1024 * 1024;

const SECRET_NAME: Record<string, string> = {
  "pexels-photos": "importers/pexels",
  "pexels-videos": "importers/pexels",
  giphy: "importers/giphy",
  tenor: "importers/tenor",
  jamendo: "importers/jamendo",
  freesound: "importers/freesound",
};

const LICENCE: Record<string, string> = {
  "pexels-photos": "Pexels licence",
  "pexels-videos": "Pexels licence",
  giphy: "GIPHY terms",
  tenor: "Tenor terms",
  jamendo: "Jamendo",
  freesound: "Freesound",
  youtube: "YouTube's own",
  url: "Unknown",
};

const MIME_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
  "video/x-matroska": "mkv",
  "video/x-m4v": "m4v",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/ogg": "ogg",
  "audio/flac": "flac",
  "audio/mp4": "m4a",
  "audio/aac": "aac",
  "audio/opus": "opus",
};

const EXT_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  m4v: "video/x-m4v",
  mkv: "video/x-matroska",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  ogg: "audio/ogg",
  flac: "audio/flac",
  m4a: "audio/mp4",
  aac: "audio/aac",
  opus: "audio/opus",
};

/** Folder names the library scans. */
const FOLDER: Record<string, string> = { image: "Pictures", gif: "Pictures", video: "Videos", audio: "Music" };

const arrayOf = (value: unknown): unknown[] => (Array.isArray(value) ? (value as unknown[]) : []);

const num = (value: unknown): number | null => {
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
};

const field = (record: Record<string, unknown>, key: string, fallback = ""): string => {
  const value = record[key];
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return fallback;
};

const fieldNum = (record: Record<string, unknown>, key: string): number | null => num(record[key]);

const normalizeProvider = (value: string): ImportProvider => {
  const provider = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (provider === "pexels" || provider === "pexels-video" || provider === "pexels-videos") return "pexels-videos";
  if (provider === "pexels-photo" || provider === "pexels-photos") return "pexels-photos";
  if (provider === "giphy" || provider === "tenor" || provider === "jamendo" || provider === "freesound" || provider === "youtube" || provider === "url") return provider;
  return provider as ImportProvider;
};

const isProvider = (provider: ImportProvider): boolean =>
  provider === "pexels-photos" ||
  provider === "pexels-videos" ||
  provider === "giphy" ||
  provider === "tenor" ||
  provider === "jamendo" ||
  provider === "freesound" ||
  provider === "youtube" ||
  provider === "url";

const queryString = (pairs: [string, string][]): string => {
  const parts: string[] = [];
  for (const pair of pairs) parts.push(encodeURIComponent(pair[0]) + "=" + encodeURIComponent(pair[1]));
  return parts.join("&");
};

const bodyOf = async (response: Response): Promise<unknown> => {
  try {
    return (await response.json()) as unknown;
  } catch {
    return null;
  }
};

const lastLine = (text: string): string => {
  const lines = text.trim().split(/\r?\n/);
  const last = lines[lines.length - 1];
  return last === undefined ? "" : last.trim();
};

const stemOf = (name: string): string => {
  const ext = extname(name);
  return ext.length > 0 ? name.slice(0, name.length - ext.length) : name;
};

const nameFromUrl = (url: string): string => {
  try {
    const parsed = new URL(url);
    const last = parsed.pathname.split("/").pop() ?? "";
    const name = decodeURIComponent(last);
    return name.length > 0 ? name : "download";
  } catch {
    return "download";
  }
};

const hintExtension = (url: string): string => {
  const ext = extname(nameFromUrl(url)).toLowerCase().replace(/^\.+/, "");
  return EXT_MIME[ext] === undefined ? "" : ext;
};

const kindOfMime = (mime: string): ImportKind | null => {
  if (mime === "image/gif") return "gif";
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  return null;
};

const safeName = (title: string): string => {
  const cleaned = title
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^\.+/, "")
    .trim()
    .slice(0, 80)
    .replace(/[. ]+$/, "")
    .trim();
  return cleaned.length > 0 ? cleaned : "imported";
};

const safeProvider = (provider: string): string => (/^[a-z0-9-]+$/.test(provider) ? provider : "url");

const escapeCc = (url: string): string => {
  const license = /creativecommons\.org\/licenses\/([a-z-]+)\/([0-9.]+)/i.exec(url);
  if (license !== null) return "CC-" + license[1].toUpperCase() + " " + license[2];
  const publicDomain = /creativecommons\.org\/publicdomain\/([a-z0-9-]+)\/([0-9.]+)?/i.exec(url);
  if (publicDomain !== null) {
    if (publicDomain[1] === "zero") return "CC0 1.0";
    return publicDomain[2] === undefined ? "CC-" + publicDomain[1].toUpperCase() : "CC-" + publicDomain[1].toUpperCase() + " " + publicDomain[2];
  }
  return "";
};

const thumbnailOf = (row: Record<string, unknown>): string => {
  if (typeof row["thumbnail"] === "string") return row["thumbnail"];
  const thumbnails = arrayOf(row["thumbnails"]).map((value) => recordOf(value) ?? {});
  if (thumbnails.length > 0) {
    const last = thumbnails[thumbnails.length - 1];
    const first = thumbnails[0];
    const fromLast = last === undefined ? "" : field(last, "url");
    if (fromLast.length > 0) return fromLast;
    return first === undefined ? "" : field(first, "url");
  }
  const id = field(row, "id");
  return id.length > 0 ? "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg" : "";
};

interface Downloaded {
  path: string;
  mime: string;
  kind: ImportKind;
  size: number;
}

/** The importers, their searches and their file writes. */
export class Importers {
  home: string;
  passwords: SecretReader;
  private fetcher: typeof fetch;
  private runner: Runner;
  private exists: (path: string) => boolean;
  private library: ImportLibrary | null;
  private ytdlp: boolean;
  private seen: Map<string, ImportSearchItem>;

  constructor(options: ImportersOptions) {
    this.home = resolve(options.home);
    this.passwords = options.passwords;
    this.fetcher = options.fetch ?? fetch;
    this.runner = options.run ?? defaultRun;
    this.exists = options.exists ?? ((path: string) => existsSync(path));
    this.library = options.library ?? null;
    this.ytdlp = options.ytdlp ?? this.findOnPath("yt-dlp");
    this.seen = new Map();
  }

  /** Search one provider; a missing key or no network answers plainly. */
  async importSearch(providerInput: string, query: string, pageInput: number): Promise<ImportSearchAnswer> {
    const provider = normalizeProvider(providerInput);
    if (!isProvider(provider) || provider === "url") throw new Error("unknown importer: " + providerInput);
    const q = typeof query === "string" ? query.trim() : "";
    if (q.length === 0) throw new Error("a search query is required");
    let page = Math.floor(pageInput);
    if (!(page > 0)) page = 1;
    const secretName = SECRET_NAME[provider];
    let secret = "";
    if (secretName !== undefined) {
      secret = this.passwords.secret(secretName) ?? "";
      if (secret.trim().length === 0) return { unavailable: "needs a key" };
    }
    if (provider === "youtube") {
      if (!this.ytdlp) return { unavailable: "yt-dlp is not installed" };
      return this.remember(await this.searchYoutube(q, page));
    }
    let response: Response;
    try {
      response = await this.fetcher(this.searchUrl(provider, q, page, secret), { headers: this.headersFor(provider, secret) });
    } catch {
      return { unavailable: "offline" };
    }
    if (!response.ok) throw new Error(this.label(provider) + " answered HTTP " + String(response.status));
    return this.remember(this.parse(provider, await bodyOf(response), page));
  }

  /** Keep what a search answered, so importItem can find an item by the id it showed. */
  private remember(answer: ImportSearchAnswer): ImportSearchAnswer {
    if ("items" in answer) {
      for (const item of (answer as ImportSearchResult).items) this.seen.set(item.id, item);
    }
    return answer;
  }

  /**
   * Bring one item in: a direct https:// file, or an id a search answered (or a YouTube watch page).
   * A plain URL that is not itself media falls back to yt-dlp when it is installed.
   */
  async importItem(providerInput: string, idOrUrl: string): Promise<ImportResult> {
    const provider = normalizeProvider(providerInput);
    if (!isProvider(provider)) throw new Error("unknown importer: " + providerInput);
    const raw = typeof idOrUrl === "string" ? idOrUrl.trim() : "";
    if (raw.length === 0) throw new Error("an item id or URL is required");
    const isUrl = /^https?:\/\//i.test(raw);
    let target = this.seen.get(raw);
    if (target === undefined && isUrl) {
      target = {
        id: raw,
        provider,
        kind: "image",
        title: nameFromUrl(raw),
        author: "",
        licence: LICENCE[provider] ?? "Unknown",
        url: raw,
        preview: raw,
        page: raw,
      };
    }
    if (target === undefined && provider === "youtube") {
      const id = raw;
      const page = /^[A-Za-z0-9_-]{11}$/.test(id) ? "https://www.youtube.com/watch?v=" + id : "";
      if (page.length === 0) throw new Error("unknown YouTube item: " + raw);
      target = {
        id: "yt-" + id,
        provider: "youtube",
        kind: "video",
        title: id,
        author: "",
        licence: LICENCE["youtube"],
        url: page,
        preview: "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg",
        page,
      };
    }
    if (target === undefined) throw new Error("unknown item; search for it first: " + raw);
    const item = target;

    let downloaded: Downloaded;
    if (provider === "youtube") {
      downloaded = await this.ytdlpDownload(item.page.length > 0 ? item.page : item.url, provider, item.title, hintExtension(item.url));
    } else {
      try {
        downloaded = await this.fetchDownload(item.url, provider, item.title, hintExtension(item.url));
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (provider === "url" && message.indexOf("content type") >= 0 && this.ytdlp) {
          downloaded = await this.ytdlpDownload(item.url, provider, item.title, hintExtension(item.url));
        } else {
          throw error;
        }
      }
    }
    const facts: ImportFacts = {
      title: item.title.length > 0 ? item.title : stemOf(nameFromUrl(item.url)),
      provider,
      source: provider === "url" ? item.url : provider,
      author: item.author,
      licence: item.licence.length > 0 ? item.licence : (LICENCE[provider] ?? "Unknown"),
      page: item.page,
    };
    this.changed(downloaded.path);
    return { path: downloaded.path, mime: downloaded.mime, kind: downloaded.kind, size: downloaded.size, provider, facts };
  }

  private label(provider: ImportProvider): string {
    if (provider === "pexels-photos" || provider === "pexels-videos") return "Pexels";
    if (provider === "freesound") return "Freesound";
    if (provider === "youtube") return "YouTube";
    return provider.charAt(0).toUpperCase() + provider.slice(1);
  }

  private headersFor(provider: ImportProvider, secret: string): Record<string, string> {
    const headers: Record<string, string> = { "user-agent": "carlos-shell" };
    if (provider === "pexels-photos" || provider === "pexels-videos") headers["authorization"] = secret;
    return headers;
  }

  private searchUrl(provider: ImportProvider, query: string, page: number, secret: string): string {
    if (provider === "pexels-photos") {
      return "https://api.pexels.com/v1/search?" + queryString([["query", query], ["per_page", "30"], ["page", String(page)]]);
    }
    if (provider === "pexels-videos") {
      return "https://api.pexels.com/videos/search?" + queryString([["query", query], ["per_page", "30"], ["page", String(page)]]);
    }
    if (provider === "giphy") {
      return (
        "https://api.giphy.com/v1/gifs/search?" +
        queryString([["api_key", secret], ["q", query], ["limit", "30"], ["offset", String((page - 1) * 30)], ["rating", "pg-13"]])
      );
    }
    if (provider === "tenor") {
      return "https://tenor.googleapis.com/v2/search?" + queryString([["q", query], ["key", secret], ["limit", "30"], ["media_filter", "gif,tinygif"]]);
    }
    if (provider === "jamendo") {
      return (
        "https://api.jamendo.com/v3.0/tracks/?" +
        queryString([
          ["client_id", secret],
          ["format", "jsonpretty"],
          ["limit", "30"],
          ["offset", String((page - 1) * 30)],
          ["search", query],
          ["include", "musicinfo+licenses"],
          ["audioformat", "mp32"],
          ["audiodlformat", "mp32"],
          ["imagesize", "300"],
        ])
      );
    }
    return (
      "https://freesound.org/apiv2/search/text/?" +
      queryString([
        ["query", query],
        ["fields", "id,name,previews,images,duration,license,username,download,url"],
        ["page_size", "30"],
        ["page", String(page)],
        ["filter", "duration:[0 TO 30]"],
        ["sort", "score"],
        ["token", secret],
      ])
    );
  }

  private parse(provider: ImportProvider, body: unknown, page: number): ImportSearchResult {
    if (provider === "pexels-photos" || provider === "pexels-videos") return this.parsePexels(provider, body, page);
    if (provider === "giphy") return this.parseGiphy(body, page);
    if (provider === "tenor") return this.parseTenor(body);
    if (provider === "jamendo") return this.parseJamendo(body, page);
    return this.parseFreesound(body, page);
  }

  private parsePexels(provider: ImportProvider, body: unknown, page: number): ImportSearchResult {
    const record = recordOf(body) ?? {};
    const photos = provider === "pexels-photos";
    const rows = arrayOf(record[photos ? "photos" : "videos"]);
    const items: ImportSearchItem[] = [];
    for (const value of rows) {
      const row = recordOf(value);
      if (row === null) continue;
      const item = photos ? this.pexelsPhoto(row, provider) : this.pexelsVideo(row, provider);
      if (item !== null) items.push(item);
    }
    const result: ImportSearchResult = { items };
    if (typeof record["next_page"] === "string" && (record["next_page"] as string).length > 0) result.next = page + 1;
    return result;
  }

  private pexelsPhoto(row: Record<string, unknown>, provider: ImportProvider): ImportSearchItem | null {
    const src = recordOf(row["src"]) ?? {};
    const url = field(src, "original") || field(src, "large2x") || field(src, "large");
    if (url.length === 0) return null;
    const id = field(row, "id");
    const item: ImportSearchItem = {
      id: "pexels-img-" + id,
      provider,
      kind: "image",
      title: field(row, "alt", "Pexels #" + id),
      author: field(row, "photographer"),
      licence: LICENCE[provider],
      url,
      preview: field(src, "medium") || field(src, "small") || url,
      page: field(row, "url"),
    };
    const width = fieldNum(row, "width");
    const height = fieldNum(row, "height");
    if (width !== null) item.width = width;
    if (height !== null) item.height = height;
    return item;
  }

  private pexelsVideo(row: Record<string, unknown>, provider: ImportProvider): ImportSearchItem | null {
    const files = arrayOf(row["video_files"]).map((value) => recordOf(value) ?? {});
    const usable: Record<string, unknown>[] = [];
    for (const file of files) if (field(file, "link").length > 0) usable.push(file);
    if (usable.length === 0) return null;
    usable.sort((a, b) => (fieldNum(b, "height") ?? 0) - (fieldNum(a, "height") ?? 0));
    let best: Record<string, unknown> | null = null;
    for (const file of usable) {
      if ((fieldNum(file, "height") ?? 0) <= 1080) {
        best = file;
        break;
      }
    }
    if (best === null) best = usable[usable.length - 1] ?? null;
    if (best === null) return null;
    const id = field(row, "id");
    const user = recordOf(row["user"]) ?? {};
    const width = fieldNum(row, "width") ?? fieldNum(best, "width");
    const height = fieldNum(row, "height") ?? fieldNum(best, "height");
    const duration = fieldNum(row, "duration");
    const item: ImportSearchItem = {
      id: "pexels-vid-" + id,
      provider,
      kind: "video",
      title: "Pexels #" + id,
      author: field(user, "name", "Pexels"),
      licence: LICENCE[provider],
      url: field(best, "link"),
      preview: field(row, "image"),
      page: field(row, "url"),
    };
    if (width !== null) item.width = width;
    if (height !== null) item.height = height;
    if (duration !== null) item.duration = Math.round(duration * 1000);
    return item;
  }

  private parseGiphy(body: unknown, page: number): ImportSearchResult {
    const record = recordOf(body) ?? {};
    const items: ImportSearchItem[] = [];
    for (const value of arrayOf(record["data"])) {
      const row = recordOf(value);
      if (row === null) continue;
      const images = recordOf(row["images"]) ?? {};
      const original = recordOf(images["original"]) ?? {};
      const downsized = recordOf(images["downsized_medium"]) ?? {};
      const fixed = recordOf(images["fixed_width"]) ?? {};
      const url = field(downsized, "url") || field(original, "url");
      if (url.length === 0) continue;
      const id = field(row, "id");
      const item: ImportSearchItem = {
        id: "giphy-" + id,
        provider: "giphy",
        kind: "gif",
        title: field(row, "title", "Giphy #" + id),
        author: field(row, "username"),
        licence: LICENCE["giphy"],
        url,
        preview: field(fixed, "url") || url,
        page: field(row, "url"),
      };
      const width = fieldNum(original, "width");
      const height = fieldNum(original, "height");
      if (width !== null) item.width = width;
      if (height !== null) item.height = height;
      items.push(item);
    }
    const result: ImportSearchResult = { items };
    const pagination = recordOf(record["pagination"]) ?? {};
    const total = fieldNum(pagination, "total_count") ?? 0;
    const count = fieldNum(pagination, "count") ?? items.length;
    if ((page - 1) * 30 + count < total) result.next = page + 1;
    return result;
  }

  private parseTenor(body: unknown): ImportSearchResult {
    const record = recordOf(body) ?? {};
    const items: ImportSearchItem[] = [];
    for (const value of arrayOf(record["results"])) {
      const row = recordOf(value);
      if (row === null) continue;
      const formats = recordOf(row["media_formats"]) ?? {};
      const gif = recordOf(formats["gif"]) ?? {};
      const tiny = recordOf(formats["tinygif"]) ?? {};
      const url = field(gif, "url");
      if (url.length === 0) continue;
      const id = field(row, "id");
      const dims = arrayOf(gif["dims"]).map((dim) => num(dim));
      const item: ImportSearchItem = {
        id: "tenor-" + id,
        provider: "tenor",
        kind: "gif",
        title: field(row, "content_description") || field(row, "title") || "Tenor #" + id,
        author: "",
        licence: LICENCE["tenor"],
        url,
        preview: field(tiny, "url") || url,
        page: field(row, "itemurl") || field(row, "url"),
      };
      const width = dims[0];
      const height = dims[1];
      if (width !== null && width !== undefined) item.width = width;
      if (height !== null && height !== undefined) item.height = height;
      const duration = num(gif["duration"]);
      if (duration !== null && duration > 0) item.duration = Math.round(duration * 1000);
      items.push(item);
    }
    return { items };
  }

  private parseJamendo(body: unknown, page: number): ImportSearchResult {
    const record = recordOf(body) ?? {};
    const headers = recordOf(record["headers"]) ?? {};
    const status = field(headers, "status");
    if (status.length > 0 && status !== "success") throw new Error("Jamendo: " + (field(headers, "error_message") || status));
    const items: ImportSearchItem[] = [];
    for (const value of arrayOf(record["results"])) {
      const row = recordOf(value);
      if (row === null) continue;
      const audio = field(row, "audio");
      if (audio.length === 0) continue;
      const id = field(row, "id");
      const licence = escapeCc(field(row, "license_ccurl")) || LICENCE["jamendo"];
      const item: ImportSearchItem = {
        id: "jamendo-" + id,
        provider: "jamendo",
        kind: "audio",
        title: field(row, "name", "(untitled)"),
        author: field(row, "artist_name"),
        licence,
        url: field(row, "audiodownload") || audio,
        preview: field(row, "album_image") || field(row, "image"),
        page: field(row, "shareurl"),
      };
      const duration = fieldNum(row, "duration");
      if (duration !== null) item.duration = Math.round(duration * 1000);
      items.push(item);
    }
    const result: ImportSearchResult = { items };
    const total = fieldNum(headers, "results_count");
    if (total !== null && page * 30 < total) result.next = page + 1;
    return result;
  }

  private parseFreesound(body: unknown, page: number): ImportSearchResult {
    const record = recordOf(body) ?? {};
    const items: ImportSearchItem[] = [];
    for (const value of arrayOf(record["results"])) {
      const row = recordOf(value);
      if (row === null) continue;
      const previews = recordOf(row["previews"]) ?? {};
      const images = recordOf(row["images"]) ?? {};
      const url = field(previews, "preview-hq-mp3") || field(previews, "preview-lq-mp3");
      if (url.length === 0) continue;
      const id = field(row, "id");
      const licence = escapeCc(field(row, "license")) || LICENCE["freesound"];
      const item: ImportSearchItem = {
        id: "fs-" + id,
        provider: "freesound",
        kind: "audio",
        title: field(row, "name", "(untitled)"),
        author: field(row, "username"),
        licence,
        url,
        preview: field(images, "waveform_l") || field(images, "waveform_m") || field(images, "spectral_l"),
        page: "https://freesound.org/s/" + id + "/",
      };
      const duration = fieldNum(row, "duration");
      if (duration !== null) item.duration = Math.round(duration * 1000);
      items.push(item);
    }
    const result: ImportSearchResult = { items };
    if (typeof record["next"] === "string" && (record["next"] as string).length > 0) result.next = page + 1;
    return result;
  }

  private async searchYoutube(query: string, page: number): Promise<ImportSearchAnswer> {
    const limit = 25;
    const want = limit * page;
    const result = await this.runner("yt-dlp", ["ytsearch" + String(want) + ":" + query, "--flat-playlist", "--dump-json", "--no-warnings"], {
      timeoutMs: 60000,
    });
    if (result.code === -1 && !result.timedOut) return { unavailable: "yt-dlp is not installed" };
    if (result.code !== 0) throw new Error("YouTube search failed: " + (lastLine(result.stderr) || "yt-dlp exited " + String(result.code)));
    const all: ImportSearchItem[] = [];
    for (const line of result.stdout.split(/\r?\n/)) {
      const text = line.trim();
      if (text.length === 0) continue;
      const row = recordOf(parseJson(text));
      if (row === null) continue;
      const item = youtubeItem(row);
      if (item !== null) all.push(item);
    }
    const start = (page - 1) * limit;
    const items = all.slice(start, start + limit);
    const answer: ImportSearchResult = { items };
    if (all.length >= want) answer.next = page + 1;
    return answer;
  }

  private findOnPath(command: string): boolean {
    for (const dir of (process.env["PATH"] ?? "").split(":")) {
      if (dir.length > 0 && this.exists(join(dir, command))) return true;
    }
    return false;
  }

  private changed(path: string): void {
    if (this.library === null) return;
    void this.library.noteChanged([path]).catch(() => undefined);
  }

  private isHttps(url: string): boolean {
    try {
      return new URL(url).protocol === "https:";
    } catch {
      return false;
    }
  }

  private extensionFor(mime: string, hint: string): string {
    const known = MIME_EXT[mime];
    if (known !== undefined) return known;
    return /^[a-z0-9]{1,5}$/.test(hint) ? hint : "bin";
  }

  private destination(provider: ImportProvider, kind: ImportKind, title: string, extension: string): { rel: string; file: string } {
    const folder = FOLDER[kind] ?? "Pictures";
    const owner = safeProvider(provider);
    let base = safeName(title);
    const suffix = "." + extension.toLowerCase();
    if (base.toLowerCase().endsWith(suffix)) base = base.slice(0, base.length - suffix.length).trim();
    if (base.length === 0) base = "imported";
    const dir = join(this.home, folder, "Imported", owner);
    mkdirSync(dir, { recursive: true });
    let name = base + "." + extension;
    let count = 1;
    while (existsSync(join(dir, name))) {
      count += 1;
      name = base + "-" + String(count) + "." + extension;
    }
    return { rel: [folder, "Imported", owner, name].join("/"), file: join(dir, name) };
  }

  /** Fetch a direct HTTPS file into its kind's folder, checking its type and size. */
  private async fetchDownload(url: string, provider: ImportProvider, title: string, hint: string): Promise<Downloaded> {
    if (!this.isHttps(url)) throw new Error("the import is not an HTTPS address");
    let response: Response;
    try {
      response = await this.fetcher(url, { headers: { "user-agent": "carlos-shell", accept: "*/*" }, redirect: "follow" });
    } catch {
      throw new Error("the import is offline");
    }
    if (!response.ok) throw new Error("the import answered HTTP " + String(response.status));
    const rawType = response.headers.get("content-type") ?? "";
    const mime = rawType.split(";")[0].trim().toLowerCase();
    const kind = kindOfMime(mime);
    if (kind === null) throw new Error("the import answered an unsupported content type: " + (mime.length > 0 ? mime : "none"));
    const declared = Number(response.headers.get("content-length") ?? "");
    if (Number.isFinite(declared) && declared > MAX_IMPORT_BYTES) throw new Error("the file is larger than 500 MB");
    const extension = this.extensionFor(mime, hint);
    const target = this.destination(provider, kind, title, extension);
    const part = target.file + ".part";
    let received = 0;
    const fd = openSync(part, "w");
    try {
      if (response.body !== null && typeof response.body.getReader === "function") {
        const reader = response.body.getReader();
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          const value = chunk.value;
          if (value === undefined) continue;
          const buffer = Buffer.from(value);
          received += buffer.length;
          if (received > MAX_IMPORT_BYTES) throw new Error("the file is larger than 500 MB");
          writeSync(fd, buffer);
        }
      } else {
        const data = Buffer.from(await response.arrayBuffer());
        received = data.length;
        if (received > MAX_IMPORT_BYTES) throw new Error("the file is larger than 500 MB");
        writeSync(fd, data);
      }
    } catch (error) {
      closeSync(fd);
      rmSync(part, { force: true });
      throw error;
    }
    closeSync(fd);
    if (received === 0) {
      rmSync(part, { force: true });
      throw new Error("the import is empty");
    }
    renameSync(part, target.file);
    return { path: target.rel, mime, kind, size: received };
  }

  /** Download a page with yt-dlp into a temporary folder, then into its kind's folder. */
  private async ytdlpDownload(url: string, provider: ImportProvider, title: string, hint: string): Promise<Downloaded> {
    if (!this.ytdlp) throw new Error("yt-dlp is not installed");
    if (!this.isHttps(url)) throw new Error("the import is not an HTTPS address");
    const dir = mkdtempSync(join(tmpdir(), "carlos-imports-"));
    try {
      const result = await this.runner(
        "yt-dlp",
        [url, "--no-playlist", "--no-warnings", "--no-progress", "-f", "best[ext=mp4]/best", "-o", join(dir, "out.%(ext)s")],
        { timeoutMs: 10 * 60 * 1000 },
      );
      if (result.code === -1 && !result.timedOut) throw new Error("yt-dlp is not installed");
      if (result.code !== 0) throw new Error("yt-dlp failed: " + (lastLine(result.stderr) || "exit " + String(result.code)));
      let name = "";
      for (const entry of readdirSync(dir)) {
        if (entry.startsWith("out.")) {
          name = entry;
          break;
        }
      }
      if (name.length === 0) throw new Error("yt-dlp produced no file");
      const from = join(dir, name);
      const size = statSync(from).size;
      if (size > MAX_IMPORT_BYTES) throw new Error("the file is larger than 500 MB");
      if (size === 0) throw new Error("the import is empty");
      const extension = extname(name).toLowerCase().replace(/^\.+/, "");
      const mime = EXT_MIME[extension] ?? "application/octet-stream";
      const kind = kindOfMime(mime) ?? "video";
      const target = this.destination(provider, kind, title, /^[a-z0-9]{1,5}$/.test(extension) ? extension : hint || "mp4");
      copyFileSync(from, target.file);
      return { path: target.rel, mime, kind, size };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}

const youtubeItem = (row: Record<string, unknown>): ImportSearchItem | null => {
  const id = field(row, "id");
  const page = typeof row["url"] === "string" && (row["url"] as string).startsWith("http") ? (row["url"] as string) : id.length > 0 ? "https://www.youtube.com/watch?v=" + id : "";
  if (page.length === 0) return null;
  const duration = num(row["duration"]);
  const item: ImportSearchItem = {
    id: "yt-" + (id.length > 0 ? id : page),
    provider: "youtube",
    kind: "video",
    title: field(row, "title", "(untitled)"),
    author: field(row, "channel") || field(row, "uploader"),
    licence: LICENCE["youtube"],
    url: page,
    preview: thumbnailOf(row),
    page,
  };
  if (duration !== null && duration > 0) item.duration = Math.round(duration * 1000);
  return item;
};

export const importersService = (importers: Importers): Service =>
  defineService({
    name: "importers",
    methods: [
      asyncMethod("importSearch", ["string", "string", "number"], (args) => importers.importSearch(args.str(0), args.str(1), args.num(2))),
      asyncMethod("importItem", ["string", "string"], (args) => importers.importItem(args.str(0), args.str(1))),
    ],
    events: [],
  });
