/**
 * @file The Music app's pure parts, kept outside the views and the controller so they can be tested
 * under node: the time and year text, track order, the crates an artist's records stand in, the
 * records and songs order, the local find, the queue's cap, covers' batches and priority, the drawn
 * sleeve and its fit, the text of a problem, the effective play status and the routes.
 */

/** @import { TrackRow } from "../models/track.js" */

/**
 * What carlOS's player mirrors as `media.now`: the track that is loaded, its album, and the queue
 * around it. The position is in seconds as of `at`, in milliseconds since the epoch.
 * @typedef {{
 *   trackId: string,
 *   albumId: string,
 *   title: string,
 *   artist: string,
 *   album: string,
 *   year: number,
 *   cover: string,
 *   playing: boolean,
 *   position: number,
 *   duration: number,
 *   at: number,
 *   shuffle: boolean,
 *   repeat: boolean,
 *   index: number,
 *   queue: string[],
 * }} MediaNow
 */

/**
 * What carlOS mirrors as `media.status`.
 * @typedef {{ state: "idle" | "opening" | "playing" | "paused" | "failed", trackId: string, problem: "" | "missing" | "damaged" | "slow" }} MediaStatus
 */

/** @typedef {{ done: number, total: number }} MusicReading */

/**
 * An album with its tracks, as the collection and the album route draw it.
 * @typedef {{ id: string, name: string, artist: string, year: number, system?: boolean, tracks: TrackRow[] }} Album
 */

/**
 * A crate of records under one artist's most common spelling.
 * @typedef {{ key: string, name: string, first: boolean, system: boolean, albums: Album[] }} Crate
 */

/**
 * One of the songs the Songs place lists.
 * @typedef {{
 *   id: string,
 *   title: string,
 *   artist: string,
 *   albumId: string,
 *   album: string,
 *   duration: number,
 *   track: number,
 *   search: string,
 * }} Song
 */

/**
 * The drawn sleeve's layout for an album with no picture.
 * @typedef {{ fill: string, ink: string, size: number, lines: Array<{ text: string, y: number }>, dot: boolean }} PlainSleeve
 */

/**
 * What the player is doing, as the app draws it.
 * @typedef {{ state: "idle" | "opening" | "playing" | "paused" | "failed", trackId: string, problem: "" | "missing" | "damaged" | "slow" }} PlayStatus
 */

/** The most album ids one `music.covers` call may carry. */
export const MAX_COVER_BATCH = 60;

/** How many album ids one covers call asks for at a time. */
export const COVER_BATCH = 12;

/** The most track ids one `media.play` or `media.queue` call may carry. */
export const MAX_QUEUE = 1000;

/** The colours a drawn sleeve picks from by its album id. */
export const SLEEVE_PALETTE = Object.freeze([
  "#d80073",
  "#a20025",
  "#00aba9",
  "#fa6800",
  "#f0a30a",
  "#1ba1e2",
  "#008a00",
  "#4d5b70",
  "#1e2433",
]);

export const SLEEVE_PAPER = "#f3ead8";
export const SLEEVE_PRESS = "#2a2320";

/** @param {number} value */
const pad = (value) => String(value).padStart(2, "0");

/**
 * A length in seconds as `m:ss`; a missing, infinite or negative number reads `0:00`.
 * @param {unknown} seconds
 * @returns {string}
 */
export const timeText = (seconds) => {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  return String(minutes) + ":" + pad(whole % 60);
};

/**
 * An album's year as text, or "" when it is not a positive number.
 * @param {unknown} year
 * @returns {string}
 */
export const yearText = (year) => (typeof year === "number" && year > 0 ? String(year) : "");

/**
 * Keep `value` between `low` and `high`.
 * @param {number} value
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

/**
 * A word for matching: lower case, no accents, and every run of punctuation and space as one space.
 * @param {unknown} value
 * @returns {string}
 */
export const fold = (value) => {
  const text = typeof value === "string" ? value : "";
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
};

/** @param {string} language @returns {string} */
export const localeOf = (language = "en") => (language === "pt" ? "pt-BR" : "en-GB");

/**
 * A whole number grouped in the language's own way: `1,246` in English, `1.246` in Portuguese.
 * @param {number} value
 * @param {string} [language]
 * @returns {string}
 */
export const numberText = (value, language = "en") => {
  const whole = Number.isFinite(value) ? Math.round(value) : 0;
  return new Intl.NumberFormat(localeOf(language)).format(whole);
};

/**
 * An album's tracks in track order: numbered by `track` first, then by title; in a record with no
 * album artist the tracks are ordered by title alone and carry no numbers.
 * @param {TrackRow[]} tracks
 * @param {boolean} [manyArtists]
 * @returns {TrackRow[]}
 */
export const sortTracks = (tracks, manyArtists = false) => {
  const copy = [...tracks];
  if (manyArtists) return copy.sort((left, right) => left.title.localeCompare(right.title));
  return copy.sort((left, right) => (left.track > 0 ? left.track : 9999) - (right.track > 0 ? right.track : 9999) || left.title.localeCompare(right.title));
};

/**
 * The tracks grouped by album in one pass, so each album reads its own list from the map.
 * @param {TrackRow[]} tracks
 * @returns {Map<string, TrackRow[]>}
 */
export const tracksByAlbum = (tracks) => {
  /** @type {Map<string, TrackRow[]>} */
  const map = new Map();
  for (const track of tracks) {
    const list = map.get(track.album);
    if (list === undefined) map.set(track.album, [track]);
    else list.push(track);
  }
  return map;
};

/** @param {Album} album @returns {boolean} */
export const hasManyArtists = (album) => album.artist.trim().length === 0;

/**
 * The display name most albums of one folded artist carry: the most common spelling, ties broken
 * alphabetically.
 * @param {string[]} names
 * @returns {string}
 */
const commonSpelling = (names) => {
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts.entries()].sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))[0]?.[0] ?? "";
};

/**
 * Records in a crate: by year, then by name.
 * @param {Album[]} albums
 * @returns {Album[]}
 */
export const sortRecords = (albums) =>
  [...albums].sort((left, right) => (left.year || 0) - (right.year || 0) || left.name.localeCompare(right.name));

/**
 * Group albums into crates by their folded artist, the system's own after the person's. A crate's
 * name is the artist's most common spelling; "Many artists" (the empty artist) is last among its
 * kind. The last played artist's crate comes first and is marked larger.
 * @param {Album[]} albums
 * @param {string} [lastArtistKey]
 * @returns {Crate[]}
 */
export const crates = (albums, lastArtistKey = "") => {
  /**
   * @param {Album[]} list
   * @param {boolean} system
   * @returns {Crate[]}
   */
  const group = (list, system) => {
    /** @type {Map<string, Album[]>} */
    const groups = new Map();
    for (const album of list) {
      const key = fold(album.artist);
      const bucket = groups.get(key);
      if (bucket === undefined) groups.set(key, [album]);
      else bucket.push(album);
    }
    /** @type {Crate[]} */
    const out = [];
    for (const [key, groupAlbums] of groups) {
      const name = key.length === 0 ? "" : commonSpelling(groupAlbums.map((album) => album.artist));
      out.push({
        key: system ? "system:" + key : key,
        name,
        first: false,
        system,
        albums: sortRecords(groupAlbums),
      });
    }
    out.sort((left, right) => {
      if ((left.name.length === 0) !== (right.name.length === 0)) return left.name.length === 0 ? 1 : -1;
      return fold(left.name).localeCompare(fold(right.name)) || left.name.localeCompare(right.name);
    });
    return out;
  };
  const mine = group(albums.filter((album) => album.system !== true), false);
  if (lastArtistKey.length > 0) {
    const at = mine.findIndex((crate) => crate.key === lastArtistKey);
    if (at > 0) {
      const [crate] = mine.splice(at, 1);
      if (crate !== undefined) mine.unshift(crate);
    }
    const first = mine.find((crate) => crate.key === lastArtistKey);
    if (first !== undefined) first.first = true;
  }
  const own = group(albums.filter((album) => album.system === true), true);
  return [...mine, ...own];
};

/**
 * All records by name, the person's before the system's.
 * @param {Album[]} albums
 * @returns {Album[]}
 */
export const recordsOrder = (albums) => {
  const byName = (/** @type {Album} */ left, /** @type {Album} */ right) =>
    fold(left.name).localeCompare(fold(right.name)) || left.name.localeCompare(right.name);
  return [...albums.filter((album) => album.system !== true).sort(byName), ...albums.filter((album) => album.system === true).sort(byName)];
};

/**
 * The letter a song is filed under: A to Z by its folded title, digits and everything else under
 * "#".
 * @param {string} title
 * @returns {string}
 */
export const letterOf = (title) => {
  const folded = fold(title);
  const first = folded.charAt(0);
  return first >= "a" && first <= "z" ? first.toUpperCase() : "#";
};

/**
 * Every song of the albums as a flat list, sorted by folded title.
 * @param {Album[]} albums
 * @returns {Song[]}
 */
export const songsOf = (albums) => {
  /** @type {Array<{ order: string, song: Song }>} */
  const songs = [];
  for (const album of albums) {
    const record = fold(album.name);
    for (const track of album.tracks) {
      const title = fold(track.title);
      const artist = fold(track.artist);
      songs.push({
        order: [title, artist, record, track.id].join("\u0000"),
        song: {
          id: track.id,
          title: track.title,
          artist: track.artist,
          albumId: album.id,
          album: album.name,
          duration: track.duration,
          track: track.track,
          search: [title, artist, record].join(" "),
        },
      });
    }
  }
  songs.sort((left, right) => (left.order < right.order ? -1 : left.order > right.order ? 1 : 0));
  return songs.map((entry) => entry.song);
};

/**
 * The songs whose folded title, artist and record name hold every word typed, in order.
 * @param {Song[]} songs
 * @param {string} query
 * @returns {Song[]}
 */
export const filterSongs = (songs, query) => {
  const words = fold(query).split(" ").filter((word) => word.length > 0);
  if (words.length === 0) return songs;
  return songs.filter((song) => words.every((word) => song.search.includes(word)));
};

/**
 * A queue capped around the asked index: at most `max` ids, keeping the asked track at the new
 * index.
 * @param {string[]} ids
 * @param {number} index
 * @param {number} [max]
 * @returns {{ ids: string[], index: number }}
 */
export const queueAround = (ids, index, max = MAX_QUEUE) => {
  if (ids.length === 0) return { ids: [], index: 0 };
  const at = clamp(Math.trunc(index), 0, ids.length - 1);
  const width = Math.max(1, Math.min(MAX_QUEUE, Math.trunc(max)));
  if (ids.length <= width) return { ids: [...ids], index: at };
  const start = clamp(at - Math.floor(width / 2), 0, ids.length - width);
  return { ids: ids.slice(start, start + width), index: at - start };
};

/**
 * Split `ids` into batches of at most `size`, never wider than the API's 60 album ids.
 * @param {string[]} ids
 * @param {number} [size]
 * @returns {string[][]}
 */
export const batchIds = (ids, size = MAX_COVER_BATCH) => {
  const width = Math.max(1, Math.min(size, MAX_COVER_BATCH));
  /** @type {string[][]} */
  const batches = [];
  for (let index = 0; index < ids.length; index += width) batches.push(ids.slice(index, index + width));
  return batches;
};

/**
 * The order covers are asked for in: every crate's first record before any crate's second, so the
 * visible crates' first sleeves come first.
 * @param {Crate[]} crateList
 * @returns {string[]}
 */
export const coverPriority = (crateList) => {
  /** @type {string[]} */
  const out = [];
  /** @type {Set<string>} */
  const seen = new Set();
  const depth = crateList.reduce((most, crate) => Math.max(most, crate.albums.length), 0);
  for (let step = 0; step < depth; step += 1)
    for (const crate of crateList) {
      const album = crate.albums[step];
      if (album === undefined || seen.has(album.id)) continue;
      seen.add(album.id);
      out.push(album.id);
    }

  return out;
};

/**
 * FNV-1a over the album id, stable across runs, and a colour from the sleeve palette.
 * @param {string} id
 * @returns {string}
 */
export const sleeveColour = (id) => {
  let hash = 2166136261;
  for (let index = 0; index < id.length; index += 1) {
    hash ^= id.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  const choice = (hash >>> 0) % SLEEVE_PALETTE.length;
  return SLEEVE_PALETTE[choice] ?? SLEEVE_PALETTE[0];
};

/** @param {string} hex @returns {[number, number, number]} */
const channels = (hex) => {
  const value = hex.replace("#", "");
  return [Number.parseInt(value.slice(0, 2), 16) / 255, Number.parseInt(value.slice(2, 4), 16) / 255, Number.parseInt(value.slice(4, 6), 16) / 255];
};

/** @param {number} c */
const linear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** @param {string} hex */
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map(linear);
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
};

/** @param {string} left @param {string} right */
const contrast = (left, right) => {
  const a = luminance(left);
  const b = luminance(right);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

/**
 * The drawn sleeve: its colour by album id, paper or press ink by contrast, and the name set as
 * large as it fits in up to four lines at the lower left. Average glyph width 0.56 em; a long word
 * is never cut, the type shrinks until it fits. The dot at the upper right is left out when the
 * text reaches it.
 * @param {{ id: string, name: string }} album
 * @returns {PlainSleeve}
 */
export const plainSleeve = ({ id, name }) => {
  const fill = sleeveColour(id);
  const ink = contrast(SLEEVE_PAPER, fill) >= contrast(SLEEVE_PRESS, fill) ? SLEEVE_PAPER : SLEEVE_PRESS;
  const words = String(name).trim().split(/\s+/).filter((word) => word.length > 0);
  const text = words.length > 0 ? words : [String(name)];
  const left = 18;
  const right = 282;
  const bottom = 270;
  const width = right - left;
  const charWidth = 0.56;
  const maxLines = 4;
  /** @type {{ text: string[], size: number } | null} */
  let fit = null;
  for (let size = 110; size >= 4; size -= 1) {
    const limit = width / (charWidth * size);
    /** @type {string[]} */
    const lines = [];
    let current = "";
    let broke = false;
    for (const word of text) {
      if (word.length > limit) {
        broke = true;
        break;
      }
      const next = current.length === 0 ? word : current + " " + word;
      if (next.length <= limit || current.length === 0) current = next;
      else {
        lines.push(current);
        current = word;
      }
    }
    if (broke) continue;
    if (current.length > 0) lines.push(current);
    if (lines.length > maxLines) continue;
    // A short word ("A", "do") keeps the next one's company while the letters stay large enough.
    if (size > 30 && lines.length > 1 && lines.some((line) => line.length <= 2)) continue;
    const height = (lines.length - 1) * size * 0.94 + size;
    if (height > bottom - 12) continue;
    fit = { text: lines, size };
    break;
  }
  const chosen = fit ?? { text: [text.join(" ")], size: 4 };
  const size = chosen.size;
  const lines = chosen.text.map((line, index) => ({
    text: line,
    y: bottom - (chosen.text.length - 1 - index) * size * 0.94,
  }));
  const dotX = 256;
  const dotY = 48;
  const dotR = 24;
  const reaches = lines.some((line) => {
    const lineRight = left + line.text.length * charWidth * size;
    const lineTop = line.y - size * 0.78;
    const lineBottom = line.y + size * 0.22;
    return lineRight >= dotX - dotR && lineBottom >= dotY - dotR && lineTop <= dotY + dotR;
  });
  return { fill, ink, size, lines, dot: !reaches };
};

/**
 * The title's size: 38 px when it fits two lines at the given width, else 30 px.
 * @param {string} title
 * @param {number} width
 * @returns {number}
 */
export const titleSize = (title, width) => {
  const fitted = (/** @type {number} */ size) => {
    const limit = Math.max(1, width) / (0.56 * size);
    const words = title.trim().split(/\s+/).filter((word) => word.length > 0);
    if (words.length === 0) return true;
    let lines = 1;
    let current = 0;
    for (const word of words) {
      if (word.length > limit) return false;
      const next = current === 0 ? word.length : current + 1 + word.length;
      if (next <= limit) current = next;
      else {
        lines += 1;
        current = word.length;
      }
    }
    return lines <= 2;
  };
  return fitted(38) ? 38 : 30;
};

/**
 * The position the app shows, in seconds: the value carlOS sent, advanced by the app's own clock
 * while the track plays, and kept inside its length. With nothing loaded it is 0.
 * @param {MediaNow | null} now
 * @param {number} clock
 * @returns {number}
 */
export const shownPosition = (now, clock) => {
  if (now === null) return 0;
  const elapsed = now.playing && Number.isFinite(now.at) ? Math.max(0, (clock - now.at) / 1000) : 0;
  const position = now.position + elapsed;
  if (now.duration > 0) return clamp(position, 0, now.duration);
  return Math.max(0, position);
};

/**
 * A length of time as hours and minutes for its text.
 * @param {number} seconds
 * @returns {{ hours: number, minutes: number }}
 */
export const durationUnits = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return { hours: 0, minutes: 0 };
  const minutes = Math.round(seconds / 60);
  return { hours: Math.floor(minutes / 60), minutes: minutes % 60 };
};

/**
 * Whether a value is the media.now shape: null, or the loaded track with its position and time.
 * @param {unknown} value
 * @returns {value is MediaNow | null}
 */
export const isMediaNow = (value) =>
  value === null ||
  (typeof value === "object" &&
    value !== null &&
    typeof Reflect.get(value, "trackId") === "string" &&
    typeof Reflect.get(value, "position") === "number" &&
    typeof Reflect.get(value, "at") === "number");

/**
 * Whether a value is the media.status shape.
 * @param {unknown} value
 * @returns {value is MediaStatus | null}
 */
export const isMediaStatus = (value) => {
  if (value === null) return true;
  if (typeof value !== "object") return false;
  const state = Reflect.get(value, "state");
  const trackId = Reflect.get(value, "trackId");
  const problem = Reflect.get(value, "problem");
  return (
    (state === "idle" || state === "opening" || state === "playing" || state === "paused" || state === "failed") &&
    typeof trackId === "string" &&
    (problem === "" || problem === "missing" || problem === "damaged" || problem === "slow")
  );
};

/**
 * Whether a value is the music.reading shape.
 * @param {unknown} value
 * @returns {value is MusicReading | null}
 */
export const isReading = (value) => {
  if (value === null) return true;
  if (typeof value !== "object") return false;
  const done = Reflect.get(value, "done");
  const total = Reflect.get(value, "total");
  return typeof done === "number" && Number.isFinite(done) && typeof total === "number" && Number.isFinite(total);
};

/**
 * The status the app should draw: the local optimistic one, else the mirrored one, else derived
 * from media.now.
 * @param {{ now: MediaNow | null, mirror: MediaStatus | null, local: PlayStatus | null }} state
 * @returns {PlayStatus}
 */
export const effectiveStatus = ({ now, mirror, local }) => {
  if (local !== null) {
    if (local.state === "failed") {
      if (mirror !== null && mirror.state === "failed" && mirror.trackId === local.trackId) return mirror;
      return local;
    }
    if (mirror !== null && mirror.trackId === local.trackId && mirror.state !== "opening") return mirror;
    if (mirror === null && now !== null && now.trackId === local.trackId && now.playing)
      return { state: "playing", trackId: now.trackId, problem: "" };

    return local;
  }
  if (mirror !== null) return mirror;
  if (now === null) return { state: "idle", trackId: "", problem: "" };
  return { state: now.playing ? "playing" : "paused", trackId: now.trackId, problem: "" };
};

/**
 * The reason a request failed, as one of the player's problems.
 * @param {unknown} error
 * @returns {"" | "missing" | "damaged" | "slow"}
 */
export const problemOfError = (error) => {
  if (typeof error === "object" && error !== null) {
    const given = Reflect.get(error, "problem");
    if (given === "missing" || given === "damaged" || given === "slow") return given;
  }
  const message = error instanceof Error ? error.message : String(error ?? "");
  if (/missing|not found|not there|no such file|enoent/i.test(message)) return "missing";
  if (/slow|timeout|timed out|took too long/i.test(message)) return "slow";
  return "damaged";
};

/**
 * The locale key of a problem's sentence.
 * @param {"" | "missing" | "damaged" | "slow"} problem
 * @returns {string}
 */
export const problemKey = (problem) =>
  problem === "missing" ? "music.problem.missing" : problem === "slow" ? "music.problem.slow" : "music.problem.damaged";

/**
 * Where Music opens an album: its route, with the album id encoded.
 * @param {string} id
 * @returns {string}
 */
export const albumRoute = (id) => "/album/" + encodeURIComponent(id);

/**
 * The album id a `/album/:id` route carries, decoded; the text as it is when not well-formed.
 * @param {string} param
 * @returns {string}
 */
export const albumIdFromParam = (param) => {
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
};

/**
 * Where Music opens an artist's crate: its folded key encoded.
 * @param {string} key
 * @returns {string}
 */
export const artistRoute = (key) => "/artist/" + encodeURIComponent(key);

/**
 * The artist key an `/artist/:name` route carries, decoded.
 * @param {string} param
 * @returns {string}
 */
export const artistKeyFromParam = (param) => {
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
};

/** The fixed height of a letter heading in the Songs list. */
export const LETTER_HEIGHT = 48;

/** The fixed height of a song row in the Songs list. */
export const SONG_HEIGHT = 60;

/**
 * The Songs list laid out as fixed-height items for the virtual list: letter headings and rows,
 * or only rows while the find field filters. A `leading` height (the result count) can sit first.
 * @param {Song[]} songs
 * @param {boolean} [grouped]
 * @param {number} [leading]
 * @returns {{ items: Array<{ kind: "letter", letter: string, y: number, height: number } | { kind: "song", song: Song, y: number, height: number }>, total: number, letters: Array<{ letter: string, y: number }> }}
 */
export const buildSongLayout = (songs, grouped = true, leading = 0) => {
  /** @type {Array<{ kind: "letter", letter: string, y: number, height: number } | { kind: "song", song: Song, y: number, height: number }>} */
  const items = [];
  /** @type {Array<{ letter: string, y: number }>} */
  const letters = [];
  let y = leading;
  if (!grouped) {
    for (const song of songs) {
      items.push({ kind: "song", song, y, height: SONG_HEIGHT });
      y += SONG_HEIGHT;
    }
    return { items, total: y, letters };
  }
  /** @type {Map<string, Song[]>} */
  const byLetter = new Map();
  for (const song of songs) {
    const letter = letterOf(song.title);
    const list = byLetter.get(letter);
    if (list === undefined) byLetter.set(letter, [song]);
    else list.push(song);
  }
  const order = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
  for (const letter of order) {
    const list = byLetter.get(letter);
    if (list === undefined || list.length === 0) continue;
    items.push({ kind: "letter", letter, y, height: LETTER_HEIGHT });
    letters.push({ letter, y });
    y += LETTER_HEIGHT;
    for (const song of list) {
      items.push({ kind: "song", song, y, height: SONG_HEIGHT });
      y += SONG_HEIGHT;
    }
  }
  return { items, total: y, letters };
};

/**
 * The items of a fixed-height virtual list that intersect the window, with a small buffer.
 * @template {{ y: number, height: number }} T
 * @param {T[]} items
 * @param {number} top
 * @param {number} height
 * @param {number} [buffer]
 * @returns {T[]}
 */
export const visibleItems = (items, top, height, buffer = SONG_HEIGHT) => {
  const start = top - buffer;
  const end = top + height + buffer;
  let low = 0;
  let high = items.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    const item = items[mid];
    if (item !== undefined && item.y + item.height < start) low = mid + 1;
    else high = mid;
  }
  /** @type {T[]} */
  const out = [];
  for (let index = low; index < items.length; index += 1) {
    const item = items[index];
    if (item === undefined || item.y > end) break;
    out.push(item);
  }
  return out;
};

/**
 * The y offset of a letter in the Songs layout: the letter itself, else the next letter that has
 * songs, else the end.
 * @param {{ letters: Array<{ letter: string, y: number }>, total: number }} layout
 * @param {string} letter
 * @returns {number}
 */
export const letterOffset = (layout, letter) => {
  const order = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
  const from = order.indexOf(letter);
  if (from < 0) return 0;
  for (let index = from; index < order.length; index += 1) {
    const wanted = order[index];
    const found = layout.letters.find((entry) => entry.letter === wanted);
    if (found !== undefined) return found.y;
  }
  return Math.max(0, layout.total - SONG_HEIGHT);
};

/**
 * The letter the scroll position is under, for the alphabet's lit glyph.
 * @param {{ letters: Array<{ letter: string, y: number }> }} layout
 * @param {number} top
 * @returns {string}
 */
export const letterAt = (layout, top) => {
  const letters = [...layout.letters].sort((left, right) => left.y - right.y);
  if (letters.length === 0) return "";
  let chosen = letters[0];
  for (const entry of letters) if (entry.y <= top + LETTER_HEIGHT / 2) chosen = entry;
  return chosen?.letter ?? "";
};
