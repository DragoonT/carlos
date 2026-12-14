/**
 * @file The media picker's pure pieces: the words its header uses from the kinds an app asked for,
 * the places and kind chips it shows, the items under each, pick order and its limit, a duration,
 * and the words around a transcript match.
 */

/** The kinds in the order the picker names and shows them. */
export const KIND_ORDER = Object.freeze(["image", "video", "audio"]);

/** The place ids, in the board's order. Imported is left out until it has items. */
export const PLACE_ORDER = Object.freeze(["recent", "photos", "videos", "music", "recordings", "discover"]);

/**
 * The stock providers Discover offers, in the order it names them. A provider fits the kinds it
 * answers; its licence is the short name shown under it, and a keyed one lives in the password
 * store under its fixed secret id.
 * @typedef {{ id: string, kind: "image" | "video" | "audio", licence: string, secret?: string }} StockProvider
 */

/** @type {readonly StockProvider[]} */
export const PROVIDERS = Object.freeze([
  { id: "pexels-photos", kind: "image", licence: "Pexels licence", secret: "importers/pexels" },
  { id: "giphy", kind: "image", licence: "GIPHY terms", secret: "importers/giphy" },
  { id: "tenor", kind: "image", licence: "Tenor terms", secret: "importers/tenor" },
  { id: "pexels-videos", kind: "video", licence: "Pexels licence", secret: "importers/pexels" },
  { id: "youtube", kind: "video", licence: "YouTube's own" },
  { id: "jamendo", kind: "audio", licence: "Jamendo", secret: "importers/jamendo" },
  { id: "freesound", kind: "audio", licence: "Freesound", secret: "importers/freesound" },
]);

/** The locale key of each kind's word in the header. */
const KIND_WORD = { image: "mediaPicker.kindWord.image", video: "mediaPicker.kindWord.video", audio: "mediaPicker.kindWord.audio" };

/** @typedef {{ hash: string, kind: string, mime: string, path?: string, name?: string, title?: string, tags?: string[], hasTranscript?: boolean, width?: number, height?: number, duration?: number }} MediaItem */
/** @typedef {(key: string, params?: Record<string, string | number>) => string} Translate */

/**
 * The kinds a request named, in the picker's order, without repeats.
 * @param {string[]} kinds
 * @returns {string[]}
 */
export const kindsOf = (kinds) => KIND_ORDER.filter((kind) => kinds.includes(kind));

/**
 * The kinds as one phrase: "photos", "photos or videos", "photos, videos or sounds".
 * @param {string[]} kinds
 * @param {Translate} t
 * @returns {string}
 */
export const kindsPhrase = (kinds, t) => {
  const words = kindsOf(kinds).map((kind) => t(KIND_WORD[/** @type {"image" | "video" | "audio"} */ (kind)]));
  if (words.length <= 1) return words[0] ?? "";
  if (words.length === 2) return words[0] + t("mediaPicker.join.or") + words[1];
  return words.slice(0, -1).join(t("mediaPicker.join.comma")) + t("mediaPicker.join.or") + words[words.length - 1];
};

/**
 * The sheet's title: "<app> wants <kinds>".
 * @param {string[]} kinds
 * @param {string} appName
 * @param {Translate} t
 * @returns {string}
 */
export const titleOf = (kinds, appName, t) => t("mediaPicker.title", { app: appName, kinds: kindsPhrase(kinds, t) });

/**
 * The kind chips: All, then only the requested kinds.
 * @param {string[]} kinds
 * @returns {string[]}
 */
export const kindChoices = (kinds) => ["all", ...kindsOf(kinds)];

/**
 * The stock providers that answer the kinds a request named, in Discover's order.
 * @param {string[]} kinds
 * @returns {string[]}
 */
export const providersFor = (kinds) => PROVIDERS.filter((provider) => kinds.includes(provider.kind)).map((provider) => provider.id);

/**
 * A stock provider by its id, or null when it is not one Discover offers.
 * @param {string} id
 * @returns {StockProvider | null}
 */
export const providerOf = (id) => PROVIDERS.find((provider) => provider.id === id) ?? null;

/**
 * A provider's licence short name, or "" when it is not one Discover offers.
 * @param {string} id
 * @returns {string}
 */
export const providerLicence = (id) => providerOf(id)?.licence ?? "";

/**
 * Why a provider cannot answer, in plain words; a missing key says which secret to add and where.
 * @param {string} id
 * @param {string} reason
 * @param {Translate} t
 * @returns {string}
 */
export const unavailableMessage = (id, reason, t) => {
  const name = t("mediaPicker.discover.provider." + id);
  const note = String(reason ?? "").trim();
  if (/key/i.test(note)) return t("mediaPicker.discover.needsKey", { provider: name, secret: providerOf(id)?.secret ?? "" });
  return t("mediaPicker.discover.unavailable", { provider: name, reason: note.length > 0 ? note : t("mediaPicker.discover.offline") });
};

/**
 * Whether an item lives under Videos/Screen recordings.
 * @param {MediaItem} item
 * @returns {boolean}
 */
export const isRecording = (item) => {
  const path = String(item.path ?? "").replace(/\\/g, "/");
  return /(^|\/)Videos\/Screen recordings\//.test(path);
};

/**
 * The places the picker shows: Recent always, each kind's place when it was asked for, Screen
 * recordings only when the library holds one, and Discover last.
 * @param {MediaItem[]} items
 * @param {string[]} kinds
 * @returns {string[]}
 */
export const placesFor = (items, kinds) => {
  /** @type {string[]} */
  const places = ["recent"];
  if (kinds.includes("image")) places.push("photos");
  if (kinds.includes("video")) places.push("videos");
  if (kinds.includes("audio")) places.push("music");
  if (kinds.includes("video") && items.some(isRecording)) places.push("recordings");
  places.push("discover");
  return places;
};

/**
 * The items a place holds.
 * @param {MediaItem[]} items
 * @param {string} place
 * @returns {MediaItem[]}
 */
export const itemsInPlace = (items, place) => {
  if (place === "photos") return items.filter((item) => item.kind === "image");
  if (place === "videos") return items.filter((item) => item.kind === "video" && !isRecording(item));
  if (place === "music") return items.filter((item) => item.kind === "audio");
  if (place === "recordings") return items.filter((item) => item.kind === "video" && isRecording(item));
  return items;
};

/**
 * The items a place holds and a kind chip lets through, limited to the kinds the app asked for.
 * @param {MediaItem[]} items
 * @param {string} place
 * @param {string} kind
 * @param {string[]} kinds
 * @returns {MediaItem[]}
 */
export const visibleItems = (items, place, kind, kinds) => {
  const inPlace = itemsInPlace(items.filter((item) => kinds.includes(item.kind)), place);
  return kind === "all" ? inPlace : inPlace.filter((item) => item.kind === kind);
};

/**
 * Add a hash to the selection in pick order, or take it out; a full selection keeps what it has.
 * @param {string[]} selected
 * @param {string} hash
 * @param {number} max
 * @returns {string[]}
 */
export const toggleSelection = (selected, hash, max) => {
  if (selected.includes(hash)) return selected.filter((entry) => entry !== hash);
  if (selected.length >= max) return selected;
  return [...selected, hash];
};

/**
 * The number a picked item carries, 1 first, or 0 when it is not picked.
 * @param {string[]} selected
 * @param {string} hash
 * @returns {number}
 */
export const orderOf = (selected, hash) => {
  const at = selected.indexOf(hash);
  return at < 0 ? 0 : at + 1;
};

/**
 * A duration in milliseconds as m:ss, or h:mm:ss when it is an hour or longer.
 * @param {unknown} value
 * @returns {string}
 */
export const durationLabel = (value) => {
  const ms = typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
  if (ms === 0) return "";
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const two = (/** @type {number} */ part) => String(part).padStart(2, "0");
  return hours > 0 ? String(hours) + ":" + two(minutes) + ":" + two(seconds) : String(minutes) + ":" + two(seconds);
};

/**
 * The words a transcript holds, from its text, words or segments.
 * @param {unknown} value
 * @returns {string}
 */
export const transcriptTextOf = (value) => {
  if (typeof value !== "object" || value === null) return "";
  const record = /** @type {Record<string, unknown>} */ (value);
  /** @type {string[]} */
  const parts = [];
  if (typeof record["text"] === "string") parts.push(record["text"]);
  for (const field of ["words", "segments"]) {
    const list = record[field];
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      if (typeof entry !== "object" || entry === null) continue;
      const text = /** @type {Record<string, unknown>} */ (entry)["text"];
      if (typeof text === "string") parts.push(text);
    }
  }
  return parts.join(" ");
};

/** @param {string} value @returns {string[]} */
const tokensOf = (value) => value.toLowerCase().split(/\s+/).filter((token) => token.length > 0);

/** @param {string} value @returns {string} */
const fold = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

/**
 * The quoted words around a query's first match in a transcript, with ellipses where it was cut.
 * @param {string} text
 * @param {string} query
 * @returns {string}
 */
export const snippetAround = (text, query) => {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length === 0) return "";
  const lowered = flat.toLowerCase();
  const folded = fold(flat);
  let at = -1;
  for (const token of tokensOf(query)) {
    const found = lowered.indexOf(token);
    const near = found < 0 ? folded.indexOf(fold(token)) : found;
    if (near >= 0 && (at < 0 || near < at)) at = near;
  }
  if (at < 0) return flat.length > 120 ? flat.slice(0, 120).trim() + "…" : flat;
  const start = Math.max(0, at - 40);
  const end = Math.min(flat.length, at + 80);
  return (start > 0 ? "…" : "") + flat.slice(start, end).trim() + (end < flat.length ? "…" : "");
};

/**
 * Whether a query's words all appear in an item's title, tags or file name.
 * @param {MediaItem} item
 * @param {string} query
 * @returns {boolean}
 */
export const matchesMeta = (item, query) => {
  const haystack = fold(String(item.title ?? "") + " " + (item.tags ?? []).join(" ") + " " + String(item.name ?? ""));
  return tokensOf(query).every((token) => haystack.includes(fold(token)));
};

/**
 * The first result that matched only in its transcript, with the words around the match.
 * @param {MediaItem[]} items
 * @param {string} query
 * @param {Record<string, unknown>} transcripts
 * @returns {{ item: MediaItem, snippet: string } | null}
 */
export const findTranscriptMatch = (items, query, transcripts) => {
  for (const item of items) {
    if (item.hasTranscript !== true || matchesMeta(item, query)) continue;
    const text = transcriptTextOf(transcripts[item.hash]);
    const folded = fold(text);
    if (!tokensOf(query).every((token) => folded.includes(fold(token)))) continue;
    const snippet = snippetAround(text, query);
    if (snippet.length > 0) return { item, snippet };
  }
  return null;
};
