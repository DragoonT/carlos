/**
 * @file The small pieces every Streaming screen shares about films and providers: the route
 * shapes, each provider's mark colour and short name, the metadata lines and the public-domain
 * wording. Kept apart from the views so they are simple to read and test.
 */
import type { Film, FilmDetails } from "../providers/types.ts";

/** The archive provider's id, the only one plugged in today. */
export const ARCHIVE_PROVIDER = "archive";

/** A provider's mark: its solid colour, the ink on it and the short name drawn on the mark. */
export interface ProviderMark {
  background: string;
  ink: string;
  short: string;
}

/** Each provider's mark. A provider without one gets a neutral mark. */
export const PROVIDER_MARKS: Readonly<Record<string, ProviderMark>> = Object.freeze({
  archive: { background: "#f2f0ea", ink: "#121212", short: "Archive" },
  youtube: { background: "#e62117", ink: "#ffffff", short: "YouTube" },
  peertube: { background: "#f1680d", ink: "#1a1208", short: "PeerTube" },
  blender: { background: "#1b2a3a", ink: "#f5a623", short: "Blender" },
  nasa: { background: "#0b3d91", ink: "#ffffff", short: "NASA" },
  commons: { background: "#2a6f97", ink: "#ffffff", short: "Commons" },
});

/**
 * A provider's mark, falling back to its id's first letters.
 * @param {string} id
 * @returns {ProviderMark}
 */
export const providerMark = (id: string): ProviderMark =>
  PROVIDER_MARKS[id] ?? { background: "#3a3f47", ink: "#ffffff", short: id.slice(0, 2) };

/**
 * The film page's path.
 * @param {string} providerId
 * @param {string} filmId
 * @returns {string}
 */
export const filmPath = (providerId: string, filmId: string): string => {
  const query = providerId === ARCHIVE_PROVIDER ? "" : "?provider=" + encodeURIComponent(providerId);
  return "/film/" + encodeURIComponent(filmId) + query;
};

/**
 * The player's path.
 * @param {string} providerId
 * @param {string} filmId
 * @param {{ restart?: boolean, part?: number }} [options]
 * @returns {string}
 */
export const playPath = (providerId: string, filmId: string, options: { restart?: boolean; part?: number } = {}): string => {
  const params = new URLSearchParams();
  if (providerId !== ARCHIVE_PROVIDER) params.set("provider", providerId);
  if (options.restart === true) params.set("restart", "1");
  if (typeof options.part === "number" && options.part > 0) params.set("part", String(options.part));
  const query = params.toString();
  return "/film/" + encodeURIComponent(filmId) + "/play" + (query.length > 0 ? "?" + query : "");
};

/**
 * The provider id a route names: its `provider` query when it has one, else the Archive.
 * @param {unknown} query
 * @returns {string}
 */
export const providerOfQuery = (query: unknown): string => {
  if (typeof query !== "object" || query === null) return ARCHIVE_PROVIDER;
  const record = query as Record<string, unknown>;
  const value = record["provider"];
  if (typeof value === "string" && value.length > 0) return value;
  if (Array.isArray(value) && typeof value[0] === "string" && value[0].length > 0) return value[0];
  return ARCHIVE_PROVIDER;
};

/**
 * Whether a route's query asks for a restart.
 * @param {unknown} query
 * @returns {boolean}
 */
export const restartOfQuery = (query: unknown): boolean => {
  if (typeof query !== "object" || query === null) return false;
  const record = query as Record<string, unknown>;
  const value = record["restart"];
  return value === "1" || value === "true" || (Array.isArray(value) && (value[0] === "1" || value[0] === "true"));
};

/**
 * The part index a route's query names, or 0.
 * @param {unknown} query
 * @returns {number}
 */
export const partOfQuery = (query: unknown): number => {
  if (typeof query !== "object" || query === null) return 0;
  const record = query as Record<string, unknown>;
  const value = record["part"];
  const raw = Array.isArray(value) ? value[0] : value;
  const number = typeof raw === "string" ? Number(raw) : typeof raw === "number" ? raw : 0;
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
};

/**
 * The line under a search result: `1932 · Internet Archive`, either part left out when unknown.
 * @param {Pick<Film, "year">} film
 * @param {string} providerName
 * @returns {string}
 */
export const filmMeta = (film: Pick<Film, "year">, providerName: string): string =>
  [film.year ?? "", providerName].filter((part) => part.length > 0).join(" · ");

/**
 * The public-domain wording for a film: plain information, nothing when unknown.
 * @param {boolean | null} value
 * @param {{ publicDomain: string, mayCopyright: string }} words
 * @returns {string}
 */
export const publicDomainLine = (value: boolean | null, words: { publicDomain: string; mayCopyright: string }): string => {
  if (value === true) return words.publicDomain;
  if (value === false) return words.mayCopyright;
  return "";
};

/**
 * The cast and public-domain line under a film's description.
 * @param {FilmDetails} film
 * @param {{ withCast: (cast: string) => string, publicDomain: string, mayCopyright: string }} words
 * @returns {string}
 */
export const filmCreditsLine = (
  film: FilmDetails,
  words: { withCast: (cast: string) => string; publicDomain: string; mayCopyright: string },
): string => {
  const parts: string[] = [];
  if (film.cast.length > 0) parts.push(words.withCast(film.cast.join(", ")));
  const domain = publicDomainLine(film.publicDomain, words);
  if (domain.length > 0) parts.push(domain);
  return parts.join(" · ");
};

/**
 * How many whole minutes are left in a film, or null when the duration is unknown.
 * @param {number} position
 * @param {number} duration
 * @returns {number | null}
 */
export const minutesLeft = (position: number, duration: number): number | null => {
  if (!Number.isFinite(duration) || duration <= 0) return null;
  const left = Math.max(0, duration - Math.max(0, position));
  return Math.max(1, Math.round(left / 60));
};

/**
 * The title card's year line: the year as text, or empty.
 * @param {string | number | null | undefined} year
 * @returns {string}
 */
export const yearText = (year: string | number | null | undefined): string =>
  year === null || year === undefined ? "" : String(year);
