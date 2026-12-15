import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

export const USER_AGENT = "carlOS-streaming-catalogue/1 (https://github.com/trycarlos/carlos)";

export const WEIGHTS = Object.freeze({
  sitelinks: 0.36,
  downloads: 0.28,
  rating: 0.2,
  awards: 0.06,
  nominations: 0.05,
  review: 0.05,
  filenamePenalty: 0.12,
  noPosterPenalty: 0.08,
});

export const GENRE_SHELVES = Object.freeze([
  Object.freeze({ id: "noir", title: Object.freeze({ en: "Film noir", pt: "Film noir" }) }),
  Object.freeze({ id: "comedy", title: Object.freeze({ en: "Comedy", pt: "Comédia" }) }),
  Object.freeze({ id: "horror", title: Object.freeze({ en: "Horror", pt: "Terror" }) }),
  Object.freeze({ id: "science-fiction", title: Object.freeze({ en: "Science fiction", pt: "Ficção científica" }) }),
  Object.freeze({ id: "western", title: Object.freeze({ en: "Western", pt: "Faroeste" }) }),
  Object.freeze({ id: "drama", title: Object.freeze({ en: "Drama", pt: "Drama" }) }),
  Object.freeze({ id: "adventure", title: Object.freeze({ en: "Adventure", pt: "Aventura" }) }),
  Object.freeze({ id: "crime", title: Object.freeze({ en: "Crime", pt: "Crime" }) }),
  Object.freeze({ id: "romance", title: Object.freeze({ en: "Romance", pt: "Romance" }) }),
  Object.freeze({ id: "war", title: Object.freeze({ en: "War", pt: "Guerra" }) }),
  Object.freeze({ id: "musical", title: Object.freeze({ en: "Musical", pt: "Musical" }) }),
  Object.freeze({ id: "animation", title: Object.freeze({ en: "Animation", pt: "Animação" }) }),
  Object.freeze({ id: "documentary", title: Object.freeze({ en: "Documentary", pt: "Documentário" }) }),
]);

const GENRE_MAP: Record<string, string> = {
  "film noir": "noir",
  noir: "noir",
  "noir film": "noir",
  "comedy film": "comedy",
  comedy: "comedy",
  "screwball comedy": "comedy",
  "romantic comedy": "comedy",
  "romantic comedy film": "comedy",
  "black comedy": "comedy",
  "black comedy film": "comedy",
  "slapstick": "comedy",
  "slapstick comedy": "comedy",
  "silent comedy": "comedy",
  "horror film": "horror",
  horror: "horror",
  "science fiction film": "science-fiction",
  "science fiction": "science-fiction",
  "sci-fi film": "science-fiction",
  "sci-fi": "science-fiction",
  "sf film": "science-fiction",
  "western film": "western",
  western: "western",
  "spaghetti western": "western",
  "drama film": "drama",
  drama: "drama",
  melodrama: "drama",
  "adventure film": "adventure",
  adventure: "adventure",
  "crime film": "crime",
  crime: "crime",
  "crime drama": "crime",
  "gangster film": "crime",
  "romance film": "romance",
  romance: "romance",
  "romantic drama": "romance",
  "war film": "war",
  war: "war",
  "musical film": "musical",
  musical: "musical",
  "musical comedy": "musical",
  "animated film": "animation",
  animation: "animation",
  "animation film": "animation",
  "animated short film": "animation",
  animated: "animation",
  "documentary film": "documentary",
  documentary: "documentary",
};

const FILE_MARKERS = new Set([
  "480p",
  "720p",
  "1080p",
  "1440p",
  "2160p",
  "4k",
  "8k",
  "uhd",
  "brrip",
  "bdrip",
  "bluray",
  "blu-ray",
  "dvdrip",
  "dvdscr",
  "hdrip",
  "webrip",
  "web-dl",
  "webdl",
  "hdtv",
  "camrip",
  "hdcam",
  "telesync",
  "remux",
  "x264",
  "x265",
  "h264",
  "h265",
  "hevc",
  "avc",
  "xvid",
  "divx",
  "aac",
  "ac3",
  "dts",
  "mp3",
  "10bit",
  "8bit",
  "hdr",
  "hdr10",
  "proper",
  "repack",
  "yify",
  "rarbg",
  "yts",
  "ytsmx",
  "ipod",
]);

const FILM_COLLECTIONS = [
  "feature_films",
  "Film_Noir",
  "SciFi_Horror",
  "Comedy_Films",
  "silent_films",
  "classic_cartoons",
  "animationandcartoons",
  "short_films",
];

const TOP_ROWS = 5000;
const METADATA_LIMIT = 3500;
const MIN_UNMATCHED_DOWNLOADS = 50000;
const SHELF_LIMIT = 120;
const MIN_SHELF_SIZE = 12;
const DESCRIPTION_LIMIT = 399;
const TV_SERIES = "Q5398426";
const TV_SEASON = "Q3464665";
const TV_EPISODE = "Q21191270";

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "\u2013",
  mdash: "\u2014",
  hellip: "\u2026",
  lsquo: "\u2018",
  rsquo: "\u2019",
  ldquo: "\u201c",
  rdquo: "\u201d",
  copy: "\u00a9",
  reg: "\u00ae",
  trade: "\u2122",
};

export interface ArchiveItem {
  identifier: string;
  title: string;
  year: number | null;
  downloads: number;
  avg_rating: number | null;
  num_reviews: number;
  collection: string[];
  formats: string[] | null;
}

export interface FilmGroup {
  id: string;
  q: string | null;
  items: ArchiveItem[];
}

export interface PlayablePart {
  url: string;
  label: string;
  seconds: number | null;
}

export interface ScoreCandidate {
  id?: string;
  title: string;
  poster: string | null;
  sitelinks: number;
  downloads: number;
  rating: number | null;
  reviews: number;
  awards: number;
  nominations: number;
  hasReviewScore: boolean;
}

export interface ClassifyInput {
  title: string;
  altTitles?: string[];
  collections?: string[];
  description?: string;
  isEpisodeInstance?: boolean;
  isNotFilmInstance?: boolean;
  minutes?: number | null;
}

export interface Classification {
  trailer: boolean;
  episode: boolean;
  notFilm: boolean;
  compilation: boolean;
  short: boolean;
  drop: "trailer" | "episode" | "notFilm" | "compilation" | null;
}

const textOf = (value: unknown): string => {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
};

const longTextOf = (value: unknown): string => {
  if (Array.isArray(value)) {
    return value
      .map((item) => longTextOf(item))
      .filter((item) => item.length > 0)
      .join("\n\n");
  }
  return textOf(value);
};

const recordOf = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

const numberOrNull = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
};

const decodeEntities = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (match, body: string) => {
    const lower = body.toLowerCase();
    if (lower.startsWith("#x")) {
      const code = Number.parseInt(lower.slice(2), 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
    }
    if (lower.startsWith("#")) {
      const code = Number.parseInt(lower.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
    }
    return ENTITIES[lower] ?? match;
  });

export const stripHtml = (html: string): string => {
  const withoutScripts = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const withBreaks = withoutScripts
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:p|div|li|ul|ol|h[1-6]|tr|blockquote|pre|section|article)\b[^>]*>/gi, "\n");
  const withoutTags = withBreaks.replace(/<[^>]*>/g, "");
  return decodeEntities(withoutTags)
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export const cutDescription = (text: string, limit: number = DESCRIPTION_LIMIT): string => {
  const clean = text.trim();
  if (clean.length <= limit) return clean;
  const slice = clean.slice(0, limit);
  let lastEnd = -1;
  const sentence = /[.!?](?:\s|$)/g;
  let match: RegExpExecArray | null;
  while ((match = sentence.exec(slice)) !== null) {
    lastEnd = match.index + 1;
  }
  if (lastEnd >= Math.floor(limit * 0.2)) return slice.slice(0, lastEnd).trim();
  const space = slice.lastIndexOf(" ");
  return (space > 0 ? slice.slice(0, space) : slice).trim();
};

export const parseSeconds = (value: unknown): number | null => {
  const direct = numberOrNull(value);
  if (direct !== null) return Math.round(Math.max(0, direct));
  const text = textOf(value);
  if (text.length === 0) return null;
  if (/^\d+(?::\d{1,2}){1,2}$/.test(text)) {
    const parts = text.split(":").map(Number);
    return Math.round(parts.reduce((total, part) => total * 60 + part, 0));
  }
  return null;
};

export const looksLikeFileName = (title: string): boolean => {
  const text = title.trim();
  if (text.length === 0) return false;
  if (/\.(mkv|mp4|m4v|avi|mov|ogv|webm|mpg|mpeg|flv|wmv|torrent)$/i.test(text)) return true;
  if (/[A-Za-z0-9]\.[A-Za-z0-9]/.test(text) || text.includes("_")) return true;
  if (
    /(?:^|[._\s-])(?:480p|720p|1080p|1440p|2160p|4k|brrip|bdrip|bluray|blu-ray|dvdrip|dvdscr|hdrip|webrip|web-dl|hdtv|x264|x265|h\.?264|h\.?265|hevc|avc|xvid|aac|ac3|remux)(?:$|[._\s-])/i.test(
      text,
    )
  ) {
    return true;
  }
  return false;
};

const isJunkParen = (inner: string): boolean =>
  /(?:^|[^\d])(?:18|19|20)\d{2}(?:[^\d]|$)/.test(inner) ||
  /\b(?:restored|remastered|remaster|hd|1080p|720p|480p|2160p|4k|imdb|bw|black\s*and\s*white|colorized|colorised|colourised)\b/i.test(
    inner,
  ) ||
  /\b\d{3,4}p\b/i.test(inner);

export const cleanArchiveTitle = (title: string): string => {
  const raw = stripHtml(textOf(title)).trim();
  if (raw.length === 0) return "";
  const fileLike = looksLikeFileName(raw);
  let text = raw.replace(/\.(mkv|mp4|m4v|avi|mov|ogv|webm|mpg|mpeg|flv|wmv|torrent)$/i, "");
  text = text.replace(/\s+starring\b[\s\S]*$/i, " ");
  let previous = "";
  while (previous !== text) {
    previous = text;
    text = text.replace(/\s*[\(\[]([^()\[\]]*)[\)\]]/g, (match: string, inner: string) =>
      isJunkParen(inner) ? " " : match,
    );
  }
  if (fileLike) {
    text = text.replace(/\b[a-z0-9-]+\.(?:com|net|org|mx|tv|io)\b/gi, " ");
    text = text.replace(/[._]+/g, " ");
    let tokens = text.split(/\s+/).filter(Boolean);
    let cut = tokens.length;
    for (let i = 0; i < tokens.length; i += 1) {
      const lower = tokens[i].toLowerCase().replace(/^[([{]+|[)\]},;]+$/g, "");
      if (FILE_MARKERS.has(lower) || /^\d{3,4}p$/.test(lower) || /^\d{1,2}x\d{3}$/.test(lower)) {
        cut = i;
        break;
      }
    }
    if (cut > 0) tokens = tokens.slice(0, cut);
    text = tokens.join(" ");
  }
  text = text.replace(/^[\s"'\u201c\u201d\u2018\u2019]+|[\s"'\u201c\u201d\u2018\u2019]+$/g, "");
  text = text.replace(/\s*\/\s*$/, "");
  let tokens = text.split(/\s+/).filter(Boolean);
  if (
    tokens.length > 1 &&
    /^(?:18|19|20)\d{2}$/.test(tokens[tokens.length - 1]) &&
    Number(tokens[tokens.length - 1]) <= new Date().getFullYear() + 1
  ) {
    tokens = tokens.slice(0, -1);
  }
  const result = tokens.join(" ").replace(/\s+/g, " ").trim();
  return result.length > 0 ? result : raw;
};

export const normalizeTitle = (title: string): string => {
  let text = stripHtml(textOf(title))
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
  text = text.replace(/[\u2019']/g, "").replace(/(\d),(?=\d)/g, "$1").replace(/&/g, " and ");
  text = text.replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  text = text.replace(/^(?:the|a)\s+/, "");
  return text;
};

const LABEL_PREFERENCE = ["en", "en-gb", "mul", "pt", "es", "fr", "de", "it", "nl"];

const isLatinText = (value: string): boolean =>
  !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Devanagari}\p{Script=Greek}\p{Script=Thai}]/u.test(
    value,
  );

export const pickWikidataLabel = (
  labels: ReadonlyArray<{ lang: string; value: string }>,
  archiveTitle: string | null = null,
): string | null => {
  for (const lang of ["en", "en-gb", "mul"]) {
    const found = labels.find((label) => label.lang === lang && label.value.trim().length > 0);
    if (found !== undefined) return found.value.trim();
  }
  const any = labels.filter((label) => label.value.trim().length > 0);
  if (any.length === 0) return null;
  if (archiveTitle !== null && archiveTitle.trim().length > 0) {
    const wanted = normalizeTitle(archiveTitle);
    const matching = any.find((label) => normalizeTitle(label.value) === wanted);
    if (matching !== undefined) return matching.value.trim();
  }
  const ranked = any.slice().sort((left, right) => {
    const latin = Number(isLatinText(right.value)) - Number(isLatinText(left.value));
    if (latin !== 0) return latin;
    const leftPref = LABEL_PREFERENCE.indexOf(left.lang);
    const rightPref = LABEL_PREFERENCE.indexOf(right.lang);
    const leftRank = leftPref === -1 ? LABEL_PREFERENCE.length : leftPref;
    const rightRank = rightPref === -1 ? LABEL_PREFERENCE.length : rightPref;
    if (leftRank !== rightRank) return leftRank - rightRank;
    return left.lang.localeCompare(right.lang) || left.value.localeCompare(right.value);
  });
  return ranked[0].value.trim();
};

export const mapGenre = (label: string): string | null => {
  const lower = label.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  if (lower.length === 0) return null;
  if (GENRE_MAP[lower]) return GENRE_MAP[lower];
  const withoutFilm = lower.replace(/\s+films?$/, "");
  if (GENRE_MAP[withoutFilm]) return GENRE_MAP[withoutFilm];
  return null;
};

export const mapGenres = (labels: readonly string[]): string[] => {
  const found = new Set<string>();
  for (const label of labels) {
    const mapped = mapGenre(label);
    if (mapped !== null) found.add(mapped);
  }
  return GENRE_SHELVES.map((shelf) => shelf.id).filter((id) => found.has(id));
};

export const isTrailer = (title: string, collections: readonly string[] = []): boolean => {
  if (/\btrailer\b/i.test(title.replace(/[._]+/g, " "))) return true;
  return collections.some(
    (collection) => !/^fav-/i.test(collection) && /trailer/i.test(collection),
  );
};

export const isEpisodeTitle = (title: string, isEpisodeInstance: boolean = false): boolean => {
  if (isEpisodeInstance) return true;
  const text = title.replace(/[._]+/g, " ");
  return /\bS\d{1,2}E\d{1,3}\b/i.test(text) || /\bseason\s+\d+\s+episode\s+\d+\b/i.test(text);
};

export const isNotFilmTitle = (title: string): boolean => {
  const text = title.replace(/[._]+/g, " ");
  if (/\bcomplete\b[\s\S]*\bseries\b/i.test(text)) return true;
  if (/\bepisodes\b/i.test(text)) return true;
  if (/\bseason\b/i.test(text)) return true;
  if (/\bS\d{1,2}(?:E\d{1,3})?\b/i.test(text)) return true;
  return false;
};

export const isCompilation = (title: string, description: string = ""): boolean => {
  const text = title.replace(/[._]+/g, " ");
  if (
    /\b(?:collection|film\s*fest(?:ival)?|festival|compilation|anthology|double\s+feature|triple\s+feature|quadruple\s+feature)\b/i.test(
      text,
    )
  ) {
    return true;
  }
  if (/\b(?:a|this|the)\s+(?:collection|compilation|anthology)\b/i.test(description)) return true;
  if (
    /\b(?:collection|compilation|anthology)\s+of\s+(?:\w+\s+){0,3}(?:films|shorts|cartoons|movies)\b/i.test(
      description,
    )
  ) {
    return true;
  }
  return false;
};

export const isShort = (minutes: number | null): boolean =>
  minutes !== null && Number.isFinite(minutes) && minutes < 40;

export const classifyFilm = (input: ClassifyInput): Classification => {
  const titles = [input.title, ...(input.altTitles ?? [])];
  const collections = input.collections ?? [];
  const description = input.description ?? "";
  const trailer = titles.some((title) => isTrailer(title, collections));
  const episode =
    input.isEpisodeInstance === true ||
    titles.some((title) => isEpisodeTitle(title, input.isEpisodeInstance === true));
  const notFilm =
    input.isNotFilmInstance === true ||
    titles.some((title) => isNotFilmTitle(title)) ||
    titles.some((title) => isEpisodeTitle(title, input.isEpisodeInstance === true));
  const compilation = titles.some((title) => isCompilation(title, description));
  const short = isShort(input.minutes ?? null);
  const drop = trailer
    ? "trailer"
    : episode
      ? "episode"
      : notFilm
        ? "notFilm"
        : compilation
          ? "compilation"
          : null;
  return { trailer, episode, notFilm, compilation, short, drop };
};

export const normalize = (values: readonly number[]): number[] => {
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values.map((value) => {
    if (max === min) return max > 0 ? 1 : 0;
    return (value - min) / (max - min);
  });
};

export const bayesianRating = (rating: number | null, reviews: number): number => {
  const count = Number.isFinite(reviews) ? Math.max(0, reviews) : 0;
  const prior = 3.0;
  const priorWeight = 10;
  if (rating === null || !Number.isFinite(rating)) return prior;
  return (rating * count + prior * priorWeight) / (count + priorWeight);
};

export interface PreScoreCandidate {
  id?: string;
  title: string;
  sitelinks: number;
  downloads: number;
  rating: number | null;
  reviews: number;
}

export const computePreScores = (
  candidates: readonly PreScoreCandidate[],
  weights = WEIGHTS,
): number[] => {
  if (candidates.length === 0) return [];
  const sitelinks = normalize(candidates.map((c) => Math.log(Math.max(0, c.sitelinks) + 1)));
  const downloads = normalize(candidates.map((c) => Math.log(Math.max(0, c.downloads) + 1)));
  const ratings = normalize(candidates.map((c) => bayesianRating(c.rating, c.reviews)));
  const total = weights.sitelinks + weights.downloads + weights.rating || 1;
  return candidates.map(
    (c, i) =>
      (weights.sitelinks * sitelinks[i] + weights.downloads * downloads[i] + weights.rating * ratings[i]) /
      total,
  );
};

export const computeScores = (
  candidates: readonly ScoreCandidate[],
  weights = WEIGHTS,
): number[] => {
  if (candidates.length === 0) return [];
  const sitelinks = normalize(candidates.map((c) => Math.log(Math.max(0, c.sitelinks) + 1)));
  const downloads = normalize(candidates.map((c) => Math.log(Math.max(0, c.downloads) + 1)));
  const ratings = normalize(candidates.map((c) => bayesianRating(c.rating, c.reviews)));
  return candidates.map((c, i) => {
    let score = 0;
    score += weights.sitelinks * sitelinks[i];
    score += weights.downloads * downloads[i];
    score += weights.rating * ratings[i];
    score += weights.awards * (c.awards > 0 ? 1 : 0);
    score += weights.nominations * (c.nominations > 0 ? 1 : 0);
    score += weights.review * (c.hasReviewScore ? 1 : 0);
    if (looksLikeFileName(c.title)) score -= weights.filenamePenalty;
    if (c.poster === null) score -= weights.noPosterPenalty;
    return Math.min(1, Math.max(0, score));
  });
};

const formatRank = (format: string): number => {
  const lower = format.trim().toLowerCase();
  if (lower === "h.264" || lower === "h.264 ia") return 0;
  if (lower === "mpeg4") return 1;
  if (lower === "512kb mpeg4") return 2;
  return 3;
};

const partOf = (file: { name: string; title: string }): number | null => {
  const haystack = file.name + " " + file.title;
  const named = /(?:part|pt|disc|disk|chapter|episode|ep)[\s._-]*(\d+)/i.exec(haystack);
  if (named !== null) return Number(named[1]);
  const trailing = /(?:^|[_\-. ])(\d{1,3})(?=\.[^.]+$)/.exec(file.name);
  if (trailing !== null) return Number(trailing[1]);
  return null;
};

const naturalCompare = (left: string, right: string): number => {
  const order = left.localeCompare(right, "en", { numeric: true, sensitivity: "base" });
  if (order !== 0) return order;
  return left < right ? -1 : left > right ? 1 : 0;
};

export const pickPlayableParts = (metadata: unknown, identifier: string): PlayablePart[] => {
  const root = recordOf(metadata);
  const rawFiles = root !== null && Array.isArray(root["files"]) ? root["files"] : [];
  const candidates: Array<{
    name: string;
    title: string;
    duration: number | null;
    part: number | null;
    rank: number;
  }> = [];
  for (const raw of rawFiles) {
    const file = recordOf(raw);
    if (file === null) continue;
    const name = textOf(file["name"]);
    if (name.length === 0 || !name.toLowerCase().endsWith(".mp4")) continue;
    const format = textOf(file["format"]);
    const title = stripHtml(textOf(file["title"]));
    candidates.push({
      name,
      title,
      duration: parseSeconds(file["length"]),
      part: partOf({ name, title }),
      rank: formatRank(format),
    });
  }
  if (candidates.length === 0) return [];
  const best = Math.min(...candidates.map((file) => file.rank));
  const chosen = candidates.filter((file) => file.rank === best);
  chosen.sort((left, right) => {
    if (left.part !== null && right.part !== null && left.part !== right.part) return left.part - right.part;
    if (left.part !== null && right.part === null) return -1;
    if (left.part === null && right.part !== null) return 1;
    return naturalCompare(left.name, right.name);
  });
  return chosen.map((file, index) => {
    const label =
      file.title.length > 0
        ? file.title
        : file.part !== null
          ? "Part " + String(file.part)
          : chosen.length > 1
            ? "Part " + String(index + 1)
            : "";
    return {
      url:
        "https://archive.org/download/" +
        encodeURIComponent(identifier) +
        "/" +
        encodeURIComponent(file.name),
      label,
      seconds: file.duration,
    };
  });
};

export const itemFormatTier = (formats: readonly string[] | null): number => {
  if (formats === null || formats.length === 0) return 2;
  const lower = formats.map((format) => format.trim().toLowerCase());
  if (lower.some((format) => format === "h.264" || format === "h.264 ia" || format === "h264" || format === "h264 ia")) {
    return 0;
  }
  if (
    lower.some(
      (format) =>
        format === "mpeg4" ||
        format === "512kb mpeg4" ||
        format === "mpeg-4" ||
        format.includes("mp4"),
    )
  ) {
    return 1;
  }
  return 3;
};

export const choosePlayableItem = (items: readonly ArchiveItem[]): ArchiveItem | null => {
  if (items.length === 0) return null;
  const sorted = items.slice().sort((left, right) => {
    const tier = itemFormatTier(left.formats) - itemFormatTier(right.formats);
    if (tier !== 0) return tier;
    const downloads = (right.downloads ?? 0) - (left.downloads ?? 0);
    if (downloads !== 0) return downloads;
    return left.identifier.localeCompare(right.identifier);
  });
  return sorted[0];
};

export const groupFilms = (
  wikidataIds: Iterable<string>,
  iaToFilm: ReadonlyMap<string, string>,
  archiveItems: readonly ArchiveItem[],
  minUnmatchedDownloads: number = MIN_UNMATCHED_DOWNLOADS,
): { groups: FilmGroup[]; unmatchedKept: number; unmatchedDropped: number } => {
  const groups = new Map<string, FilmGroup>();
  for (const q of wikidataIds) {
    groups.set(q, { id: q, q, items: [] });
  }
  let unmatchedKept = 0;
  let unmatchedDropped = 0;
  const seenUnmatched = new Set<string>();
  for (const item of archiveItems) {
    const q = iaToFilm.get(item.identifier) ?? null;
    if (q !== null) {
      let group = groups.get(q);
      if (group === undefined) {
        group = { id: q, q, items: [] };
        groups.set(q, group);
      }
      if (!group.items.some((existing) => existing.identifier === item.identifier)) {
        group.items.push(item);
      }
    } else if ((item.downloads ?? 0) >= minUnmatchedDownloads) {
      const id = "ia:" + item.identifier;
      if (seenUnmatched.has(item.identifier) || groups.has(id)) continue;
      seenUnmatched.add(item.identifier);
      groups.set(id, { id, q: null, items: [item] });
      unmatchedKept += 1;
    } else {
      unmatchedDropped += 1;
    }
  }
  return { groups: [...groups.values()], unmatchedKept, unmatchedDropped };
};

const archiveYear = (value: unknown): number | null => {
  const direct = numberOrNull(value);
  if (direct !== null) {
    const year = Math.trunc(direct);
    return year >= 1800 && year <= 2100 ? year : null;
  }
  const text = textOf(value);
  const match = /(1[89]\d{2}|20\d{2})/.exec(text);
  return match !== null ? Number(match[1]) : null;
};

const commonsUrl = (value: unknown): string | null => {
  const text = textOf(value);
  if (text.length === 0) return null;
  const marker = "/Special:FilePath/";
  const index = text.indexOf(marker);
  if (index >= 0) {
    const file = text.slice(index + marker.length).split("?")[0];
    if (file.length === 0) return null;
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + file + "?width=480";
  }
  return (
    "https://commons.wikimedia.org/wiki/Special:FilePath/" +
    encodeURIComponent(text.replace(/^File:/i, "")) +
    "?width=480"
  );
};

const idFromUri = (uri: string): string => {
  const index = uri.lastIndexOf("/");
  return index >= 0 ? uri.slice(index + 1) : uri;
};

const parseCollection = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map((entry) => textOf(entry)).filter((entry) => entry.length > 0);
  const text = textOf(value);
  return text.length > 0 ? [text] : [];
};

const parseFormats = (value: unknown): string[] | null => {
  if (value === undefined || value === null) return null;
  if (Array.isArray(value)) return value.map((entry) => textOf(entry)).filter((entry) => entry.length > 0);
  const text = textOf(value);
  return text.length > 0 ? [text] : null;
};

const parseArchiveDoc = (doc: Record<string, unknown>): ArchiveItem | null => {
  const identifier = textOf(doc["identifier"]);
  if (identifier.length === 0) return null;
  return {
    identifier,
    title: textOf(doc["title"]) || identifier,
    year: archiveYear(doc["year"] ?? doc["date"]),
    downloads: numberOrNull(doc["downloads"]) ?? 0,
    avg_rating: numberOrNull(doc["avg_rating"]),
    num_reviews: numberOrNull(doc["num_reviews"]) ?? 0,
    collection: parseCollection(doc["collection"]),
    formats: parseFormats(doc["format"]),
  };
};

const hashOf = (text: string): string => createHash("sha256").update(text).digest("hex").slice(0, 32);

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const createLimiter = (max: number) => {
  let active = 0;
  const waiters: Array<() => void> = [];
  const acquire = (): Promise<void> => {
    if (active < max) {
      active += 1;
      return Promise.resolve();
    }
    return new Promise((resolve) => waiters.push(resolve));
  };
  const release = (): void => {
    const next = waiters.shift();
    if (next !== undefined) next();
    else active -= 1;
  };
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    await acquire();
    try {
      return await fn();
    } finally {
      release();
    }
  };
};

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const cacheDir = path.join(toolsDir, ".cache");
const catalogueDir = path.resolve(toolsDir, "../catalogue");

const archiveLimiter = createLimiter(4);
const wikiLimiter = createLimiter(2);
const sparqlLimiter = createLimiter(1);
let lastSparqlStart = 0;

const stats = { requests: 0, cacheHits: 0 };

const fetchText = async (
  url: string,
  options: RequestInit = {},
): Promise<string> => {
  let attempt = 0;
  while (true) {
    stats.requests += 1;
    try {
      const response = await fetch(url, {
        ...options,
        headers: { "User-Agent": USER_AGENT, ...(options.headers ?? {}) },
      });
      if (response.ok) return await response.text();
      if (response.status === 404) {
        const error = new Error("not found: " + url) as Error & { status?: number };
        error.status = 404;
        throw error;
      }
      if ((response.status === 429 || response.status >= 500) && attempt < 6) {
        const retryAfter = Number(response.headers.get("retry-after"));
        const wait =
          Number.isFinite(retryAfter) && retryAfter > 0
            ? retryAfter * 1000
            : Math.min(30000, 1000 * 2 ** attempt + Math.floor(Math.random() * 500));
        await sleep(wait);
        attempt += 1;
        continue;
      }
      const failure = new Error("HTTP " + String(response.status) + " for " + url) as Error & {
        status?: number;
      };
      failure.status = response.status;
      throw failure;
    } catch (error) {
      const known = error as Error & { status?: number };
      if (
        known.status !== undefined &&
        known.status < 500 &&
        known.status !== 429
      ) {
        throw error;
      }
      if (attempt >= 6) throw error;
      const wait = Math.min(30000, 1000 * 2 ** attempt + Math.floor(Math.random() * 500));
      await sleep(wait);
      attempt += 1;
    }
  }
};

const cachedText = async (
  prefix: string,
  key: string,
  load: () => Promise<string>,
): Promise<string> => {
  const file = path.join(cacheDir, prefix + "-" + hashOf(key) + ".json");
  try {
    const saved = await readFile(file, "utf8");
    stats.cacheHits += 1;
    return saved;
  } catch {
    // cache miss
  }
  const text = await load();
  await writeFile(file, text);
  return text;
};

const archiveJson = async (url: string): Promise<unknown> => {
  const text = await cachedText("archive", url, () => archiveLimiter(() => fetchText(url)));
  return JSON.parse(text);
};

const wikiJson = async (url: string): Promise<unknown> => {
  const text = await cachedText("wikipedia", url, () => wikiLimiter(() => fetchText(url)));
  return JSON.parse(text);
};

const sparql = async (query: string): Promise<Array<Record<string, { value: string; type?: string }>>> => {
  const text = await cachedText("wikidata", query, () =>
    sparqlLimiter(async () => {
      const wait = Math.max(0, 1000 - (Date.now() - lastSparqlStart));
      if (wait > 0) await sleep(wait);
      lastSparqlStart = Date.now();
      return fetchText("https://query.wikidata.org/sparql", {
        method: "POST",
        headers: {
          Accept: "application/sparql-results+json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ query }).toString(),
      });
    }),
  );
  const parsed = JSON.parse(text) as { results?: { bindings?: Array<Record<string, { value: string; type?: string }>> } };
  return parsed.results?.bindings ?? [];
};

const searchUrl = (
  query: string,
  fields: readonly string[],
  rows: number,
  sortDownloads: boolean = false,
): string => {
  const params = new URLSearchParams();
  params.set("q", query);
  for (const field of fields) params.append("fl[]", field);
  if (sortDownloads) params.append("sort[]", "downloads desc");
  params.set("rows", String(rows));
  params.set("page", "1");
  params.set("output", "json");
  return "https://archive.org/advancedsearch.php?" + params.toString();
};

const queryDocs = (data: unknown): Array<Record<string, unknown>> => {
  const root = recordOf(data);
  const response = recordOf(root?.["response"]);
  if (response === null || !Array.isArray(response["docs"])) return [];
  return response["docs"].filter((doc): doc is Record<string, unknown> => recordOf(doc) !== null);
};

const queryNumFound = (data: unknown): number => {
  const root = recordOf(data);
  const response = recordOf(root?.["response"]);
  return numberOrNull(response?.["numFound"]) ?? 0;
};

const quoteSparqlString = (value: string): string => JSON.stringify(value);

const chunks = <T>(items: readonly T[], size: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
};

const mapLimit = async <T, R>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> => {
  const results: R[] = new Array(items.length);
  let next = 0;
  const run = async (): Promise<void> => {
    while (true) {
      const index = next;
      next += 1;
      if (index >= items.length) return;
      results[index] = await worker(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()));
  return results;
};

const buildFactsQuery = (ids: readonly string[]): string => {
  const values = ids.map((id) => "wd:" + id).join(" ");
  return (
    "SELECT ?film ?filmLabel ?sitelinks ?year ?duration ?poster ?image ?copyright ?awards ?nominations ?review ?isEpisode WHERE { " +
    "VALUES ?film { " +
    values +
    " } " +
    'OPTIONAL { ?film rdfs:label ?filmLabel . FILTER(LANG(?filmLabel) = "en") } ' +
    "OPTIONAL { ?film wikibase:sitelinks ?sitelinks } " +
    "OPTIONAL { ?film wdt:P3383 ?poster } " +
    "OPTIONAL { ?film wdt:P18 ?image } " +
    "OPTIONAL { ?film wdt:P6216 ?copyright } " +
    "OPTIONAL { ?film wdt:P444 ?review } " +
    "OPTIONAL { SELECT ?film (MIN(YEAR(?date)) AS ?year) WHERE { VALUES ?film { " +
    values +
    " } ?film wdt:P577 ?date } GROUP BY ?film } " +
    "OPTIONAL { SELECT ?film (MIN(?dur) AS ?duration) WHERE { VALUES ?film { " +
    values +
    " } ?film wdt:P2047 ?dur } GROUP BY ?film } " +
    "OPTIONAL { SELECT ?film (COUNT(DISTINCT ?award) AS ?awards) WHERE { VALUES ?film { " +
    values +
    " } ?film wdt:P166 ?award } GROUP BY ?film } " +
    "OPTIONAL { SELECT ?film (COUNT(DISTINCT ?nom) AS ?nominations) WHERE { VALUES ?film { " +
    values +
    " } ?film wdt:P1411 ?nom } GROUP BY ?film } " +
    "BIND(EXISTS { ?film wdt:P31/wdt:P279* wd:Q21191270 } AS ?isEpisode) " +
    "}"
  );
};

const buildNamesQuery = (ids: readonly string[]): string => {
  const values = ids.map((id) => "wd:" + id).join(" ");
  return (
    "SELECT ?film ?kind ?label WHERE { " +
    "VALUES ?film { " +
    values +
    " } " +
    '{ ?film wdt:P136 ?item . ?item rdfs:label ?label . FILTER(LANG(?label) = "en") BIND("genre" AS ?kind) } ' +
    "UNION " +
    '{ ?film wdt:P57 ?item . ?item rdfs:label ?label . FILTER(LANG(?label) = "en") BIND("director" AS ?kind) } ' +
    "UNION " +
    '{ ?film wdt:P161 ?item . ?item rdfs:label ?label . FILTER(LANG(?label) = "en") BIND("cast" AS ?kind) } ' +
    "}"
  );
};

interface WikidataFacts {
  label: string | null;
  sitelinks: number;
  year: number | null;
  minutes: number | null;
  poster: string | null;
  image: string | null;
  copyrights: string[];
  awards: number;
  nominations: number;
  hasReviewScore: boolean;
  isEpisode: boolean;
}

const emptyFacts = (): WikidataFacts => ({
  label: null,
  sitelinks: 0,
  year: null,
  minutes: null,
  poster: null,
  image: null,
  copyrights: [],
  awards: 0,
  nominations: 0,
  hasReviewScore: false,
  isEpisode: false,
});

const loadWikidataDetails = async (
  ids: readonly string[],
): Promise<{
  facts: Map<string, WikidataFacts>;
  names: Map<string, { genres: string[]; directors: string[]; cast: string[] }>;
}> => {
  const facts = new Map<string, WikidataFacts>();
  const names = new Map<string, { genres: string[]; directors: string[]; cast: string[]; sets: {
    genres: Set<string>;
    directors: Set<string>;
    cast: Set<string>;
  } }>();
  const batches = chunks(ids, 200);
  for (let batchIndex = 0; batchIndex < batches.length; batchIndex += 1) {
    const batch = batches[batchIndex];
    const factRows = await sparql(buildFactsQuery(batch));
    for (const row of factRows) {
      if (!row.film) continue;
      const id = idFromUri(row.film.value);
      let entry = facts.get(id);
      if (entry === undefined) {
        entry = emptyFacts();
        facts.set(id, entry);
      }
      if (row.filmLabel?.value && entry.label === null) entry.label = row.filmLabel.value;
      if (row.sitelinks?.value) entry.sitelinks = Math.max(entry.sitelinks, Number(row.sitelinks.value) || 0);
      if (row.year?.value) {
        const year = Number(row.year.value);
        if (Number.isFinite(year)) entry.year = year;
      }
      if (row.duration?.value) {
        const duration = Number(row.duration.value);
        if (Number.isFinite(duration)) entry.minutes = duration;
      }
      if (row.poster?.value && entry.poster === null) entry.poster = row.poster.value;
      if (row.image?.value && entry.image === null) entry.image = row.image.value;
      if (row.copyright?.value && !entry.copyrights.includes(row.copyright.value)) {
        entry.copyrights.push(row.copyright.value);
      }
      if (row.awards?.value) entry.awards = Number(row.awards.value) || 0;
      if (row.nominations?.value) entry.nominations = Number(row.nominations.value) || 0;
      if (row.review?.value) entry.hasReviewScore = true;
      if (row.isEpisode?.value === "true" || row.isEpisode?.value === "1") entry.isEpisode = true;
    }
    const nameRows = await sparql(buildNamesQuery(batch));
    for (const row of nameRows) {
      if (!row.film || !row.kind || !row.label?.value) continue;
      const id = idFromUri(row.film.value);
      let entry = names.get(id);
      if (entry === undefined) {
        entry = {
          genres: [],
          directors: [],
          cast: [],
          sets: { genres: new Set(), directors: new Set(), cast: new Set() },
        };
        names.set(id, entry);
      }
      const label = row.label.value;
      if (row.kind.value === "genre") entry.sets.genres.add(label);
      else if (row.kind.value === "director") entry.sets.directors.add(label);
      else if (row.kind.value === "cast") entry.sets.cast.add(label);
    }
    if (batches.length > 1) {
      process.stderr.write("wikidata details " + String(batchIndex + 1) + "/" + String(batches.length) + "\n");
    }
  }
  const cleanNames = new Map<string, { genres: string[]; directors: string[]; cast: string[] }>();
  for (const [id, entry] of names) {
    cleanNames.set(id, {
      genres: [...entry.sets.genres],
      directors: [...entry.sets.directors],
      cast: [...entry.sets.cast],
    });
  }
  return { facts, names: cleanNames };
};

interface WikidataTitleInfo {
  labels: Array<{ lang: string; value: string }>;
  aliases: string[];
  sitelinks: number;
  year: number | null;
  tvTypes: Set<string>;
  matchingTitles: Set<string>;
}

const buildTitleQuery = (ids: readonly string[]): string => {
  const values = ids.map((id) => "wd:" + id).join(" ");
  return (
    "SELECT ?film ?sitelinks ?year ?label ?lang ?alias ?tvType WHERE { " +
    "VALUES ?film { " +
    values +
    " } " +
    "OPTIONAL { ?film wikibase:sitelinks ?sitelinks } " +
    "OPTIONAL { SELECT ?film (MIN(YEAR(?date)) AS ?year) WHERE { VALUES ?film { " +
    values +
    " } ?film wdt:P577 ?date } GROUP BY ?film } " +
    "OPTIONAL { ?film wdt:P31/wdt:P279* ?tvType . VALUES ?tvType { wd:" +
    TV_SERIES +
    " wd:" +
    TV_SEASON +
    " wd:" +
    TV_EPISODE +
    " } } " +
    'OPTIONAL { ?film rdfs:label ?label . FILTER(LANG(?label) IN ("en", "en-gb", "mul")) BIND(LANG(?label) AS ?lang) } ' +
    'OPTIONAL { ?film skos:altLabel ?alias . FILTER(LANG(?alias) = "en") } ' +
    "}"
  );
};

const loadWikidataTitles = async (ids: readonly string[]): Promise<Map<string, WikidataTitleInfo>> => {
  const info = new Map<string, WikidataTitleInfo>();
  const ensure = (id: string): WikidataTitleInfo => {
    let entry = info.get(id);
    if (entry === undefined) {
      entry = { labels: [], aliases: [], sitelinks: 0, year: null, tvTypes: new Set(), matchingTitles: new Set() };
      info.set(id, entry);
    }
    return entry;
  };
  for (const id of ids) ensure(id);
  const batches = chunks(ids, 200);
  for (let batchIndex = 0; batchIndex < batches.length; batchIndex += 1) {
    const batch = batches[batchIndex];
    const rows = await sparql(buildTitleQuery(batch));
    for (const row of rows) {
      if (!row.film) continue;
      const entry = ensure(idFromUri(row.film.value));
      if (row.sitelinks?.value) {
        entry.sitelinks = Math.max(entry.sitelinks, Number(row.sitelinks.value) || 0);
      }
      if (row.year?.value) {
        const year = Number(row.year.value);
        if (Number.isFinite(year)) entry.year = year;
      }
      if (row.tvType?.value) entry.tvTypes.add(idFromUri(row.tvType.value));
      if (row.label?.value) {
        const lang = row.lang?.value ?? "";
        const value = row.label.value.trim();
        if (value.length > 0 && !entry.labels.some((label) => label.lang === lang && label.value === value)) {
          entry.labels.push({ lang, value });
        }
      }
      if (row.alias?.value) {
        const value = row.alias.value.trim();
        if (value.length > 0 && !entry.aliases.includes(value)) entry.aliases.push(value);
      }
    }
    if (batches.length > 1) {
      process.stderr.write("wikidata titles " + String(batchIndex + 1) + "/" + String(batches.length) + "\n");
    }
  }
  const missing = ids.filter((id) => (info.get(id)?.labels.length ?? 0) === 0);
  for (const batch of chunks(missing, 200)) {
    const query =
      "SELECT ?film ?label ?lang WHERE { VALUES ?film { " +
      batch.map((id) => "wd:" + id).join(" ") +
      " } ?film rdfs:label ?label . BIND(LANG(?label) AS ?lang) }";
    const rows = await sparql(query);
    for (const row of rows) {
      if (!row.film || !row.label?.value) continue;
      const entry = ensure(idFromUri(row.film.value));
      const lang = row.lang?.value ?? "";
      const value = row.label.value.trim();
      if (value.length > 0 && !entry.labels.some((label) => label.lang === lang && label.value === value)) {
        entry.labels.push({ lang, value });
      }
    }
  }
  for (const entry of info.values()) {
    for (const label of entry.labels) {
      if (label.lang === "en" || label.lang === "en-gb" || label.lang === "mul") {
        const normalized = normalizeTitle(label.value);
        if (normalized.length > 0) entry.matchingTitles.add(normalized);
      }
    }
    for (const alias of entry.aliases) {
      const normalized = normalizeTitle(alias);
      if (normalized.length > 0) entry.matchingTitles.add(normalized);
    }
  }
  return info;
};

const loadEnwikiTitles = async (ids: readonly string[]): Promise<Map<string, string>> => {
  const titles = new Map<string, string>();
  for (const batch of chunks(ids, 200)) {
    const query =
      "SELECT ?film ?article WHERE { VALUES ?film { " +
      batch.map((id) => "wd:" + id).join(" ") +
      " } ?article schema:about ?film ; schema:isPartOf <https://en.wikipedia.org/> . }";
    const rows = await sparql(query);
    for (const row of rows) {
      if (!row.film || !row.article?.value) continue;
      const q = idFromUri(row.film.value);
      const marker = "/wiki/";
      const index = row.article.value.indexOf(marker);
      if (index < 0) continue;
      const raw = row.article.value.slice(index + marker.length);
      let title = raw;
      try {
        title = decodeURIComponent(raw);
      } catch {
        title = raw;
      }
      title = title.replace(/_/g, " ");
      if (title.length > 0) titles.set(q, title);
    }
  }
  return titles;
};

const loadWikipediaImages = async (titlesByFilm: Map<string, string>): Promise<Map<string, string>> => {
  const images = new Map<string, string>();
  const entries = [...titlesByFilm.entries()];
  for (const batch of chunks(entries, 50)) {
    const params = new URLSearchParams();
    params.set("action", "query");
    params.set("format", "json");
    params.set("prop", "pageimages");
    params.set("piprop", "original|name");
    params.set("redirects", "1");
    params.set("titles", batch.map((entry) => entry[1]).join("|"));
    const url = "https://en.wikipedia.org/w/api.php?" + params.toString();
    const data = await wikiJson(url);
    const root = recordOf(data);
    const query = recordOf(root?.["query"]);
    if (query === null) continue;
    const normalized = new Map<string, string>();
    if (Array.isArray(query["normalized"])) {
      for (const raw of query["normalized"]) {
        const item = recordOf(raw);
        if (item !== null) normalized.set(String(item["from"] ?? ""), String(item["to"] ?? ""));
      }
    }
    const redirects = new Map<string, string>();
    if (Array.isArray(query["redirects"])) {
      for (const raw of query["redirects"]) {
        const item = recordOf(raw);
        if (item !== null) redirects.set(String(item["from"] ?? ""), String(item["to"] ?? ""));
      }
    }
    const pages = recordOf(query["pages"]);
    const byTitle = new Map<string, string>();
    if (pages !== null) {
      for (const value of Object.values(pages)) {
        const page = recordOf(value);
        if (page === null) continue;
        const title = textOf(page["title"]);
        const pageimage = textOf(page["pageimage"]);
        if (title.length > 0 && pageimage.length > 0) {
          byTitle.set(
            title,
            "https://en.wikipedia.org/wiki/Special:FilePath/" +
              encodeURIComponent(pageimage) +
              "?width=480",
          );
        }
      }
    }
    const resolveTitle = (title: string): string => {
      let current = title;
      for (let i = 0; i < 4; i += 1) {
        const next = normalized.get(current) ?? redirects.get(current);
        if (next === undefined || next === current) break;
        current = next;
      }
      return current;
    };
    for (const [q, title] of batch) {
      const url = byTitle.get(resolveTitle(title)) ?? byTitle.get(title);
      if (url !== undefined) images.set(q, url);
    }
  }
  return images;
};

interface InternalFilm {
  id: string;
  title: string;
  year: number | null;
  minutes: number | null;
  genres: string[];
  directors: string[];
  cast: string[];
  poster: string | null;
  wikipediaImage: string | null;
  description: string;
  publicDomain: boolean | null;
  archive: string;
  parts: PlayablePart[];
  score: number;
  signals: {
    sitelinks: number;
    downloads: number;
    rating: number | null;
    reviews: number;
    awards: number;
  };
  short: boolean;
  nominations: number;
  hasReviewScore: boolean;
  itemTitles: string[];
  collections: string[];
}

const writeReport = async (
  films: readonly InternalFilm[],
  shelves: Array<{ id: string; title: { en: string; pt: string }; films: string[] }>,
  counts: Record<string, number>,
  osms: string[],
  sizes: { raw: number; gzip: number },
): Promise<void> => {
  const lines: string[] = [];
  lines.push("# Streaming catalogue report");
  lines.push("");
  lines.push("Generated " + new Date().toISOString() + " from the Internet Archive and Wikidata.");
  lines.push("");
  lines.push("## Weights");
  lines.push("");
  lines.push("```json");
  lines.push(JSON.stringify(WEIGHTS, null, 2));
  lines.push("```");
  lines.push("");
  lines.push("## Counts");
  lines.push("");
  lines.push("| Step | Count |");
  lines.push("|---|---:|");
  lines.push("| Wikidata films with an Archive id | " + String(counts.wikidataCandidates) + " |");
  lines.push("| Archive film collections checked | " + String(counts.archiveCollections) + " |");
  lines.push("| Archive top downloads fetched | " + String(counts.archiveTopItems) + " |");
  lines.push("| Archive items matched to Wikidata (P724 or title/year) | " + String(counts.archiveMatchedItems) + " |");
  lines.push("| Unlinked Archive items matched by title and year | " + String(counts.titleMatched) + " |");
  lines.push("| Unmatched Archive items kept | " + String(counts.unmatchedKept) + " |");
  lines.push("| Unmatched Archive items dropped (under 50,000 downloads) | " + String(counts.unmatchedDropped) + " |");
  lines.push("| Films after grouping | " + String(counts.grouped) + " |");
  lines.push("| Dropped before pre-rank: no Archive item | " + String(counts.droppedNoArchiveItem) + " |");
  lines.push("| Dropped before pre-rank: not films (TV series/season/episode titles) | " + String(counts.droppedNotFilmPre) + " |");
  lines.push("| Dropped before pre-rank: trailers | " + String(counts.droppedTrailerPre) + " |");
  lines.push("| Dropped before pre-rank: compilations | " + String(counts.droppedCompilationPre) + " |");
  lines.push("| Pre-ranked candidates | " + String(counts.preRanked) + " |");
  lines.push("| Metadata fetched (best by pre-rank) | " + String(counts.metadataFetched) + " |");
  lines.push("| Dropped: below pre-rank cut | " + String(counts.droppedBelowPreRank) + " |");
  lines.push("| Dropped: no playable MP4 | " + String(counts.droppedNoMp4) + " |");
  lines.push("| Dropped: trailers (after metadata) | " + String(counts.droppedTrailer) + " |");
  lines.push("| Dropped: TV episodes and episode titles | " + String(counts.droppedEpisode) + " |");
  lines.push("| Dropped: not films (TV series/seasons/episodes) | " + String(counts.droppedNotFilm) + " |");
  lines.push("| Dropped: compilations (after metadata) | " + String(counts.droppedCompilation) + " |");
  lines.push("| Kept as shorts (shorts shelf only) | " + String(counts.shorts) + " |");
  lines.push("| Dropped by size filter (not on a shelf, score under 0.15) | " + String(counts.droppedSmallScore) + " |");
  lines.push("| Final films in file | " + String(films.length) + " |");
  lines.push("");
  if (osms.length > 0) {
    lines.push("Collections found: " + osms.join(", ") + ".");
    lines.push("");
  }
  const posters = films.filter((film) => film.poster !== null).length;
  const withWikipedia = films.filter((film) => film.poster !== null || film.wikipediaImage !== null).length;
  const wikipediaOnly = films.filter((film) => film.poster === null && film.wikipediaImage !== null).length;
  const pdTrue = films.filter((film) => film.publicDomain === true).length;
  const pdFalse = films.filter((film) => film.publicDomain === false).length;
  const pdNull = films.filter((film) => film.publicDomain === null).length;
  lines.push("## Coverage");
  lines.push("");
  lines.push("- Poster (Commons): " + String(posters) + " / " + String(films.length) + " (" +
    (films.length > 0 ? (100 * posters / films.length).toFixed(1) : "0.0") + "%)");
  lines.push("- Poster or Wikipedia lead image: " + String(withWikipedia) + " / " + String(films.length) + " (" +
    (films.length > 0 ? (100 * withWikipedia / films.length).toFixed(1) : "0.0") + "%), " +
    String(wikipediaOnly) + " from Wikipedia only");
  lines.push("- publicDomain true: " + String(pdTrue));
  lines.push("- publicDomain false: " + String(pdFalse));
  lines.push("- publicDomain null: " + String(pdNull));
  lines.push("");
  lines.push("## File size");
  lines.push("");
  lines.push("- Raw: " + String(sizes.raw) + " bytes (" + (sizes.raw / 1024 / 1024).toFixed(2) + " MB)");
  lines.push("- Gzipped (level 9): " + String(sizes.gzip) + " bytes (" + (sizes.gzip / 1024).toFixed(1) + " KB)");
  lines.push("");
  const sorted = films.slice().sort((left, right) => right.score - left.score || left.id.localeCompare(right.id));
  const formatSignals = (film: InternalFilm): string =>
    [
      String(film.signals.sitelinks),
      String(film.signals.downloads),
      film.signals.rating === null ? "–" : film.signals.rating.toFixed(2),
      String(film.signals.reviews),
      String(film.signals.awards),
    ].join(" / ");
  lines.push("## Top 60");
  lines.push("");
  lines.push("| # | Film | Score | sitelinks / downloads / rating / reviews / awards |");
  lines.push("|---:|---|---:|---|");
  sorted.slice(0, 60).forEach((film, index) => {
    lines.push("| " + String(index + 1) + " | " + film.title + " (" + String(film.year ?? "?") + ") | " +
      film.score.toFixed(3) + " | " + formatSignals(film) + " |");
  });
  lines.push("");
  const shelvedIds = new Set<string>();
  for (const shelf of shelves) for (const id of shelf.films) shelvedIds.add(id);
  const shelved = films.filter((film) => shelvedIds.has(film.id)).sort((left, right) =>
    left.score - right.score || left.id.localeCompare(right.id));
  lines.push("## 20 lowest-scoring films that still made a shelf");
  lines.push("");
  lines.push("| Score | Film | Signals |");
  lines.push("|---:|---|---|");
  shelved.slice(0, 20).forEach((film) => {
    lines.push("| " + film.score.toFixed(3) + " | " + film.title + " (" + String(film.year ?? "?") + ") | " +
      formatSignals(film) + " |");
  });
  lines.push("");
  lines.push("## Shelves");
  lines.push("");
  lines.push("| Shelf | Title (en / pt) | Films |");
  lines.push("|---|---|---:|");
  for (const shelf of shelves) {
    lines.push("| " + shelf.id + " | " + shelf.title.en + " / " + shelf.title.pt + " | " + String(shelf.films.length) + " |");
  }
  lines.push("");
  await writeFile(path.join(catalogueDir, "report.md"), lines.join("\n"));
};

export const buildCatalogue = async (): Promise<void> => {
  await mkdir(cacheDir, { recursive: true });
  await mkdir(catalogueDir, { recursive: true });
  const started = Date.now();

  process.stderr.write("wikidata candidates\n");
  const candidateRows = await sparql(
    "SELECT ?film ?ia WHERE { ?film wdt:P31/wdt:P279* wd:Q11424 ; wdt:P724 ?ia . }",
  );
  const filmIds = new Set<string>();
  const iaToFilm = new Map<string, string>();
  for (const row of candidateRows) {
    if (!row.film || !row.ia) continue;
    const q = idFromUri(row.film.value);
    const identifier = row.ia.value;
    filmIds.add(q);
    if (identifier.length > 0 && !iaToFilm.has(identifier)) iaToFilm.set(identifier, q);
  }
  const wikidataCandidateCount = filmIds.size;

  process.stderr.write("archive collections\n");
  const collectionChecks = await Promise.all(
    FILM_COLLECTIONS.map(async (collection) => {
      const url = searchUrl("collection:" + collection + " AND mediatype:movies", ["identifier"], 0);
      const data = await archiveJson(url);
      return { collection, count: queryNumFound(data) };
    }),
  );
  const validCollections = collectionChecks.filter((entry) => entry.count > 0).map((entry) => entry.collection);

  process.stderr.write("archive top items\n");
  const topQuery = "(" + validCollections.map((collection) => "collection:" + collection).join(" OR ") + ") AND mediatype:movies";
  const topUrl = searchUrl(
    topQuery,
    ["identifier", "title", "year", "downloads", "avg_rating", "num_reviews", "collection"],
    TOP_ROWS,
    true,
  );
  const topDocs = queryDocs(await archiveJson(topUrl));
  const topItems = new Map<string, ArchiveItem>();
  for (const doc of topDocs) {
    const item = parseArchiveDoc(doc);
    if (item !== null) topItems.set(item.identifier, item);
  }

  process.stderr.write("matching archive items to wikidata\n");
  const unmatchedTopIds = [...topItems.keys()].filter((identifier) => !iaToFilm.has(identifier));
  for (const batch of chunks(unmatchedTopIds, 200)) {
    const query =
      "SELECT ?film ?ia WHERE { VALUES ?ia { " +
      batch.map((id) => quoteSparqlString(id)).join(" ") +
      " } ?film wdt:P724 ?ia . }";
    const rows = await sparql(query);
    for (const row of rows) {
      if (!row.film || !row.ia) continue;
      const q = idFromUri(row.film.value);
      filmIds.add(q);
      if (!iaToFilm.has(row.ia.value)) iaToFilm.set(row.ia.value, q);
    }
  }

  process.stderr.write("wikidata titles\n");
  const titleInfo = await loadWikidataTitles([...filmIds]);

  process.stderr.write("matching unlinked archive items by title and year\n");
  const titleIndex = new Map<string, Set<string>>();
  for (const [q, info] of titleInfo) {
    if (info.year === null) continue;
    for (const normalized of info.matchingTitles) {
      let set = titleIndex.get(normalized);
      if (set === undefined) {
        set = new Set<string>();
        titleIndex.set(normalized, set);
      }
      set.add(q);
    }
  }
  let titleMatched = 0;
  for (const [identifier, item] of topItems) {
    if (iaToFilm.has(identifier)) continue;
    const normalized = normalizeTitle(cleanArchiveTitle(item.title));
    if (normalized.length === 0 || item.year === null) continue;
    const candidates = titleIndex.get(normalized);
    if (candidates === undefined) continue;
    const fitting: string[] = [];
    for (const q of candidates) {
      const info = titleInfo.get(q);
      if (info === undefined || info.year === null) continue;
      if (Math.abs(info.year - item.year) <= 1) fitting.push(q);
    }
    if (fitting.length === 1) {
      iaToFilm.set(identifier, fitting[0]);
      titleMatched += 1;
    }
  }

  process.stderr.write("archive item stats\n");
  const itemsById = new Map<string, ArchiveItem>(topItems);
  const statsIds = [...iaToFilm.keys()];
  const statsFields = ["identifier", "title", "year", "downloads", "avg_rating", "num_reviews", "format"];
  for (const batch of chunks(statsIds, 30)) {
    const query = "identifier:(" + batch.map((id) => quoteSparqlString(id)).join(" OR ") + ")";
    const docs = queryDocs(await archiveJson(searchUrl(query, statsFields, Math.max(100, batch.length * 2))));
    for (const doc of docs) {
      const item = parseArchiveDoc(doc);
      if (item === null) continue;
      const existing = itemsById.get(item.identifier);
      if (existing !== undefined) {
        itemsById.set(item.identifier, {
          ...item,
          collection: existing.collection.length > 0 ? existing.collection : item.collection,
        });
      } else {
        itemsById.set(item.identifier, item);
      }
    }
  }
  if (statsIds.length > 0) {
    process.stderr.write("archive item stats done (" + String(statsIds.length) + " ids)\n");
  }

  let archiveMatchedItems = 0;
  for (const identifier of itemsById.keys()) {
    if (iaToFilm.has(identifier)) archiveMatchedItems += 1;
  }
  const groupedResult = groupFilms(filmIds, iaToFilm, [...itemsById.values()], MIN_UNMATCHED_DOWNLOADS);
  const allGroups = groupedResult.groups;
  const counts: Record<string, number> = {
    wikidataCandidates: wikidataCandidateCount,
    archiveCollections: validCollections.length,
    archiveTopItems: topItems.size,
    archiveMatchedItems,
    titleMatched,
    unmatchedKept: groupedResult.unmatchedKept,
    unmatchedDropped: groupedResult.unmatchedDropped,
    grouped: allGroups.length,
    droppedNoArchiveItem: 0,
    droppedNotFilmPre: 0,
    droppedTrailerPre: 0,
    droppedCompilationPre: 0,
    preRanked: 0,
    metadataFetched: 0,
    droppedBelowPreRank: 0,
    droppedNoMp4: 0,
    droppedTrailer: 0,
    droppedEpisode: 0,
    droppedNotFilm: 0,
    droppedCompilation: 0,
    shorts: 0,
    droppedSmallScore: 0,
  };

  interface PreCandidate {
    group: FilmGroup;
    chosen: ArchiveItem;
    itemTitle: string;
    sitelinks: number;
    downloads: number;
    rating: number | null;
    reviews: number;
    preScore: number;
  }
  const preCandidates: PreCandidate[] = [];
  for (const group of allGroups) {
    if (group.items.length === 0) {
      counts.droppedNoArchiveItem += 1;
      continue;
    }
    const chosen = choosePlayableItem(group.items);
    if (chosen === null) {
      counts.droppedNoArchiveItem += 1;
      continue;
    }
    const itemTitle = stripHtml(chosen.title) || chosen.identifier;
    const rawArchiveTitle = cleanArchiveTitle(itemTitle) || cleanArchiveTitle(chosen.title) || chosen.identifier;
    const info = group.q !== null ? titleInfo.get(group.q) : undefined;
    const label = group.q !== null ? pickWikidataLabel(info?.labels ?? [], rawArchiveTitle) : null;
    const displayTitle = label ?? rawArchiveTitle;
    const tvTypes = info?.tvTypes ?? new Set<string>();
    const pre = classifyFilm({
      title: displayTitle,
      altTitles: [itemTitle, rawArchiveTitle],
      collections: chosen.collection,
      isEpisodeInstance: tvTypes.has(TV_EPISODE),
      isNotFilmInstance: tvTypes.size > 0,
    });
    if (pre.drop !== null) {
      if (pre.drop === "trailer") counts.droppedTrailerPre += 1;
      else if (pre.drop === "compilation") counts.droppedCompilationPre += 1;
      else counts.droppedNotFilmPre += 1;
      continue;
    }
    preCandidates.push({
      group,
      chosen,
      itemTitle,
      sitelinks: info?.sitelinks ?? 0,
      downloads: group.items.reduce((sum, item) => sum + (item.downloads ?? 0), 0),
      rating: chosen.avg_rating,
      reviews: chosen.num_reviews,
      preScore: 0,
    });
  }
  const preScores = computePreScores(
    preCandidates.map((candidate) => ({
      id: candidate.group.id,
      title: candidate.itemTitle,
      sitelinks: candidate.sitelinks,
      downloads: candidate.downloads,
      rating: candidate.rating,
      reviews: candidate.reviews,
    })),
    WEIGHTS,
  );
  preCandidates.forEach((candidate, index) => {
    candidate.preScore = preScores[index];
  });
  preCandidates.sort(
    (left, right) => right.preScore - left.preScore || left.group.id.localeCompare(right.group.id),
  );
  const selected = preCandidates.slice(0, METADATA_LIMIT);
  counts.preRanked = preCandidates.length;
  counts.metadataFetched = selected.length;
  counts.droppedBelowPreRank = preCandidates.length - selected.length;

  process.stderr.write("archive metadata (" + String(selected.length) + " items)\n");
  let metadataDone = 0;
  const metadataResults = await mapLimit(selected, 8, async (entry) => {
    const url = "https://archive.org/metadata/" + encodeURIComponent(entry.chosen.identifier);
    let data: unknown = null;
    try {
      data = await archiveJson(url);
    } catch {
      data = null;
    }
    metadataDone += 1;
    if (metadataDone % 250 === 0) {
      process.stderr.write("metadata " + String(metadataDone) + "/" + String(selected.length) + "\n");
    }
    return data;
  });

  interface PendingFilm {
    group: FilmGroup;
    chosen: ArchiveItem;
    itemTitle: string;
    rawArchiveTitle: string;
    title: string;
    collections: string[];
    description: string;
    parts: PlayablePart[];
    totalSeconds: number | null;
  }
  const pending: PendingFilm[] = [];
  for (let i = 0; i < selected.length; i += 1) {
    const entry = selected[i];
    const data = metadataResults[i];
    const root = recordOf(data);
    if (root === null) {
      counts.droppedNoMp4 += 1;
      continue;
    }
    const metadata = recordOf(root["metadata"]) ?? {};
    const parts = pickPlayableParts(data, entry.chosen.identifier);
    if (parts.length === 0) {
      counts.droppedNoMp4 += 1;
      continue;
    }
    const description = cutDescription(stripHtml(longTextOf(metadata["description"])));
    const metadataCollections = parseCollection(metadata["collection"]);
    const collections = [...new Set([...entry.chosen.collection, ...metadataCollections])];
    const metadataTitle = stripHtml(longTextOf(metadata["title"])) || entry.itemTitle;
    const altTitle = stripHtml(entry.chosen.title) || entry.itemTitle;
    const rawArchiveTitle =
      cleanArchiveTitle(metadataTitle) ||
      cleanArchiveTitle(entry.itemTitle) ||
      cleanArchiveTitle(entry.chosen.title) ||
      entry.chosen.identifier;
    const info = entry.group.q !== null ? titleInfo.get(entry.group.q) : undefined;
    const label = entry.group.q !== null ? pickWikidataLabel(info?.labels ?? [], rawArchiveTitle) : null;
    const title = label ?? rawArchiveTitle;
    const tvTypes = info?.tvTypes ?? new Set<string>();
    const classify = classifyFilm({
      title,
      altTitles: [metadataTitle, altTitle],
      collections,
      description,
      isEpisodeInstance: tvTypes.has(TV_EPISODE),
      isNotFilmInstance: tvTypes.size > 0,
    });
    if (classify.drop !== null) {
      if (classify.drop === "trailer") counts.droppedTrailer += 1;
      else if (classify.drop === "episode") counts.droppedEpisode += 1;
      else if (classify.drop === "notFilm") counts.droppedNotFilm += 1;
      else counts.droppedCompilation += 1;
      continue;
    }
    const withSeconds = parts.some((part) => part.seconds !== null);
    const totalSeconds = withSeconds
      ? parts.reduce((sum, part) => sum + (part.seconds ?? 0), 0)
      : null;
    pending.push({
      group: entry.group,
      chosen: entry.chosen,
      itemTitle: metadataTitle,
      rawArchiveTitle,
      title,
      collections,
      description,
      parts,
      totalSeconds,
    });
  }

  const qIds = [...new Set(pending.filter((entry) => entry.group.q !== null).map((entry) => entry.group.q as string))];
  process.stderr.write("wikidata details (" + String(qIds.length) + " films)\n");
  const details = await loadWikidataDetails(qIds);

  const films: InternalFilm[] = [];
  for (const entry of pending) {
    const { group, chosen, itemTitle, rawArchiveTitle, title, collections, description, parts, totalSeconds } = entry;
    const secondsMinutes = totalSeconds !== null ? Math.round(totalSeconds / 60) : null;
    const facts = group.q !== null ? details.facts.get(group.q) ?? emptyFacts() : emptyFacts();
    const names = group.q !== null ? details.names.get(group.q) : undefined;
    const info = group.q !== null ? titleInfo.get(group.q) : undefined;
    const genreLabels = names?.genres ?? [];
    const genres = mapGenres(genreLabels);
    const directors = names?.directors ?? [];
    const cast = (names?.cast ?? []).slice(0, 4);
    const year = info?.year ?? facts.year ?? chosen.year;
    const minutes = facts.minutes !== null ? Math.round(facts.minutes) : secondsMinutes;
    const poster = commonsUrl(facts.poster ?? facts.image);
    const publicDomain =
      facts.copyrights.length === 0 ? null : facts.copyrights.some((uri) => idFromUri(uri) === "Q19652");
    const tvTypes = info?.tvTypes ?? new Set<string>();
    const finalCheck = classifyFilm({
      title,
      altTitles: [itemTitle],
      collections,
      description,
      isEpisodeInstance: tvTypes.has(TV_EPISODE) || facts.isEpisode,
      isNotFilmInstance: tvTypes.size > 0,
      minutes,
    });
    if (finalCheck.drop !== null) {
      if (finalCheck.drop === "trailer") counts.droppedTrailer += 1;
      else if (finalCheck.drop === "episode") counts.droppedEpisode += 1;
      else if (finalCheck.drop === "notFilm") counts.droppedNotFilm += 1;
      else counts.droppedCompilation += 1;
      continue;
    }
    const downloads = group.items.reduce((sum, item) => sum + (item.downloads ?? 0), 0);
    films.push({
      id: group.id,
      title,
      year,
      minutes,
      genres,
      directors,
      cast,
      poster,
      wikipediaImage: null,
      description,
      publicDomain,
      archive: chosen.identifier,
      parts,
      score: 0,
      signals: {
        sitelinks: info?.sitelinks ?? facts.sitelinks,
        downloads,
        rating: chosen.avg_rating,
        reviews: chosen.num_reviews,
        awards: facts.awards,
      },
      short: finalCheck.short,
      nominations: facts.nominations,
      hasReviewScore: facts.hasReviewScore,
      itemTitles: [itemTitle],
      collections,
    });
  }
  counts.shorts = films.filter((film) => film.short).length;

  const scores = computeScores(
    films.map((film) => ({
      id: film.id,
      title: film.title,
      poster: film.poster,
      sitelinks: film.signals.sitelinks,
      downloads: film.signals.downloads,
      rating: film.signals.rating,
      reviews: film.signals.reviews,
      awards: film.signals.awards,
      nominations: film.nominations,
      hasReviewScore: film.hasReviewScore,
    })),
    WEIGHTS,
  );
  films.forEach((film, index) => {
    film.score = Math.round(scores[index] * 1000) / 1000;
  });
  films.sort((left, right) => right.score - left.score || left.id.localeCompare(right.id));

  const shelfDefs: Array<{
    id: string;
    title: { en: string; pt: string };
    floor: number;
    match: (film: InternalFilm) => boolean;
  }> = [
    { id: "top", title: { en: "The best", pt: "Os melhores" }, floor: 0, match: (film) => !film.short },
    ...GENRE_SHELVES.map((shelf) => ({
      id: shelf.id,
      title: shelf.title,
      floor: 0.25,
      match: (film: InternalFilm) => !film.short && film.genres.includes(shelf.id),
    })),
    {
      id: "silent",
      title: { en: "Silent films", pt: "Filmes mudos" },
      floor: 0.2,
      match: (film) => !film.short && film.year !== null && film.year < 1930,
    },
    { id: "shorts", title: { en: "Shorts", pt: "Curtas" }, floor: 0.2, match: (film) => film.short },
  ];
  const shelves: Array<{ id: string; title: { en: string; pt: string }; films: string[] }> = [];
  for (const definition of shelfDefs) {
    const matched = films
      .filter((film) => definition.match(film) && film.score >= definition.floor)
      .sort((left, right) => right.score - left.score || left.id.localeCompare(right.id))
      .slice(0, SHELF_LIMIT)
      .map((film) => film.id);
    if (matched.length >= MIN_SHELF_SIZE) {
      shelves.push({ id: definition.id, title: definition.title, films: matched });
    }
  }

  const shelvedIds = new Set<string>();
  for (const shelf of shelves) for (const id of shelf.films) shelvedIds.add(id);
  const finalFilms = films.filter((film) => shelvedIds.has(film.id) || film.score >= 0.15);
  counts.droppedSmallScore = films.length - finalFilms.length;

  const needImages = finalFilms.filter((film) => film.poster === null && film.id.startsWith("Q"));
  if (needImages.length > 0) {
    process.stderr.write("wikipedia lead images (" + String(needImages.length) + " films)\n");
    const enwikiTitles = await loadEnwikiTitles(needImages.map((film) => film.id));
    const wikiImages = await loadWikipediaImages(enwikiTitles);
    for (const film of needImages) {
      film.wikipediaImage = wikiImages.get(film.id) ?? null;
    }
  }

  const output = {
    version: 1,
    generated: new Date().toISOString(),
    provider: "archive",
    shelves,
    films: finalFilms.map((film) => ({
      id: film.id,
      title: film.title,
      year: film.year,
      minutes: film.minutes,
      genres: film.genres,
      directors: film.directors,
      cast: film.cast,
      poster: film.poster,
      wikipediaImage: film.wikipediaImage,
      description: film.description,
      publicDomain: film.publicDomain,
      archive: film.archive,
      parts: film.parts,
      score: film.score,
      signals: film.signals,
    })),
  };
  const json = JSON.stringify(output) + "\n";
  await writeFile(path.join(catalogueDir, "archive.json"), json);
  let gzipBytes = 0;
  try {
    gzipBytes = execFileSync("gzip", ["-9", "-c", path.join(catalogueDir, "archive.json")], {
      maxBuffer: 64 * 1024 * 1024,
    }).byteLength;
  } catch {
    gzipBytes = gzipSync(Buffer.from(json), { level: 9 }).byteLength;
  }
  const sizes = {
    raw: Buffer.byteLength(json),
    gzip: gzipBytes,
  };
  await writeReport(finalFilms, shelves, counts, validCollections, sizes);

  const elapsed = ((Date.now() - started) / 1000).toFixed(1);
  process.stderr.write(
    "done in " + elapsed + "s: " + String(finalFilms.length) + " films, " +
      String(stats.requests) + " requests, " + String(stats.cacheHits) + " cache hits, " +
      String(sizes.raw) + " bytes raw, " + String(sizes.gzip) + " bytes gzip\n",
  );
};

const isMain = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  await buildCatalogue();
}
