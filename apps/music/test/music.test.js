import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  albumIdFromParam,
  albumRoute,
  artistKeyFromParam,
  artistRoute,
  batchIds,
  buildSongLayout,
  clamp,
  COVER_BATCH,
  coverPriority,
  crates,
  durationUnits,
  effectiveStatus,
  filterSongs,
  fold,
  isMediaStatus,
  isReading,
  letterAt,
  letterOf,
  letterOffset,
  MAX_COVER_BATCH,
  MAX_QUEUE,
  numberText,
  plainSleeve,
  problemKey,
  problemOfError,
  queueAround,
  recordsOrder,
  songsOf,
  sortTracks,
  timeText,
  titleSize,
  tracksByAlbum,
  visibleItems,
  yearText,
} from "../src/lib/music.js";

/** @import { Album, MediaNow, PlayStatus, Song } from "../src/lib/music.js" */
/** @import { TrackRow } from "../src/models/track.js" */

/**
 * @param {string} id @param {string} album @param {number} trackNo @param {string} [title] @param {string} [artist] @param {number} [duration] @returns {TrackRow}
 */
const track = (id, album, trackNo, title = id, artist = "Elis & Tom", duration = 200) => ({ id, album, title, artist, track: trackNo, duration });

/**
 * @param {string} id @param {string} name @param {string} artist @param {number} year @param {boolean} [system] @param {TrackRow[]} [tracks] @returns {Album}
 */
const album = (id, name, artist, year, system = false, tracks = []) => ({ id, name, artist, year, system, tracks });

/** @param {Partial<MediaNow>} patch @returns {MediaNow} */
const now = (patch) => ({
  trackId: "t1",
  albumId: "a1",
  title: "Águas de Março",
  artist: "Elis & Tom",
  album: "Águas de Março",
  year: 1974,
  cover: "",
  playing: false,
  position: 30,
  duration: 200,
  at: 1_000_000,
  shuffle: false,
  repeat: false,
  index: 0,
  queue: ["t1"],
  ...patch,
});

/** @param {string} title @param {Partial<{ artist: string, album: string }>} [patch] @returns {Song} */
const song = (title, patch = {}) => ({
  id: title,
  title,
  artist: patch.artist ?? "Elis",
  albumId: "a1",
  album: patch.album ?? "Record",
  duration: 200,
  track: 1,
  search: [fold(title), fold(patch.artist ?? "Elis"), fold(patch.album ?? "Record")].join(" "),
});

describe("time and year text", () => {
  it("writes a length in seconds as m:ss", () => {
    assert.equal(timeText(0), "0:00");
    assert.equal(timeText(5), "0:05");
    assert.equal(timeText(65), "1:05");
    assert.equal(timeText(3600), "60:00");
  });

  it("reads a missing, infinite or negative length as 0:00", () => {
    assert.equal(timeText(-1), "0:00");
    assert.equal(timeText(Number.NaN), "0:00");
    assert.equal(timeText(Number.POSITIVE_INFINITY), "0:00");
    assert.equal(timeText(undefined), "0:00");
  });

  it("writes a year when positive, or nothing", () => {
    assert.equal(yearText(1974), "1974");
    assert.equal(yearText(0), "");
    assert.equal(yearText(-1), "");
    assert.equal(yearText(undefined), "");
  });

  it("clamps a number between two bounds", () => {
    assert.equal(clamp(5, 0, 1), 1);
    assert.equal(clamp(-2, 0, 1), 0);
  });
});

describe("track order by album", () => {
  it("groups tracks by album in one pass", () => {
    const rows = [track("a", "a1", 2), track("b", "a2", 1), track("c", "a1", 1)];
    const map = tracksByAlbum(rows);
    assert.deepEqual(map.get("a1")?.map((entry) => entry.id), ["a", "c"]);
    assert.deepEqual(map.get("a2")?.map((entry) => entry.id), ["b"]);
  });

  it("orders numbered tracks first and then by title", () => {
    const rows = [track("b", "a1", 2, "B"), track("a", "a1", 1, "A"), track("z", "a1", 0, "Z"), track("y", "a1", 0, "Y")];
    assert.deepEqual(sortTracks(rows).map((entry) => entry.id), ["a", "b", "y", "z"]);
  });

  it("orders a many-artists record by title alone", () => {
    const rows = [track("b", "a1", 5, "Beta"), track("a", "a1", 1, "Alpha"), track("c", "a1", 3, "Gamma")];
    assert.deepEqual(sortTracks(rows, true).map((entry) => entry.id), ["a", "b", "c"]);
  });
});

describe("crates", () => {
  const many = album("mixed", "Best Brazilian music", "", 0);
  const ze = [
    album("lamina", "A Terceira Lâmina", "Zé Ramalho", 1981),
    album("raul", "Canta Raul Seixas", "Zé Ramalho", 2001),
    album("nordestina", "Nação Nordestina", "Zé Ramalho", 2000),
    album("ze2", "Outro disco", "Ze Ramalho", 1999),
  ];
  const alceu = [album("cavalo", "Cavalo de Pau", "Alceu Valença", 1982), album("lunar", "Forró Lunar", "Alceu Valença", 2001)];
  const bob = [album("exodus", "Exodus", "Bob Marley", 1977)];
  const system = [album("sys", "System Song", "carlOS", 2024, true)];

  it("groups by folded artist under the most common spelling", () => {
    const list = crates([...ze, ...alceu, ...bob], "");
    const zeCrate = list.find((crate) => crate.key === "ze ramalho");
    assert.equal(zeCrate?.name, "Zé Ramalho");
    assert.equal(zeCrate?.albums.length, 4);
    assert.deepEqual(list.map((crate) => crate.name), ["Alceu Valença", "Bob Marley", "Zé Ramalho"]);
  });

  it("orders records in a crate by year then name", () => {
    const list = crates(ze, "");
    const zeCrate = list.find((crate) => crate.key === "ze ramalho");
    assert.deepEqual(zeCrate?.albums.map((entry) => entry.id), ["lamina", "ze2", "nordestina", "raul"]);
  });

  it("puts the last played artist first and larger, Many artists last and the system after everything", () => {
    const list = crates([...ze, ...alceu, ...bob, many, ...system], "ze ramalho");
    assert.equal(list[0]?.key, "ze ramalho");
    assert.equal(list[0]?.first, true);
    assert.equal(list.filter((crate) => crate.first).length, 1);
    assert.equal(list[list.length - 2]?.name, "");
    assert.equal(list[list.length - 1]?.system, true);
    assert.equal(list[list.length - 1]?.key, "system:carlos");
  });

  it("has no larger crate when the last played artist is not here", () => {
    const list = crates([...ze, ...alceu], "unknown");
    assert.equal(list.some((crate) => crate.first), false);
  });

  it("orders records by name, the system's own after the person's", () => {
    const list = recordsOrder([album("b", "Bravo", "X", 2000), album("a", "Alpha", "X", 2000), album("s", "A System", "S", 2020, true)]);
    assert.deepEqual(list.map((entry) => entry.id), ["a", "b", "s"]);
  });
});

describe("songs by title and find", () => {
  it("sorts by folded title and files digits and others under #", () => {
    const albums = [
      album("a1", "Record", "Elis", 2000, false, [
        track("1", "a1", 1, "Zebra"),
        track("2", "a1", 2, "Águas de Março"),
        track("3", "a1", 3, "2001"),
        track("4", "a1", 4, "Canção agalopada"),
      ]),
    ];
    const list = songsOf(albums);
    assert.deepEqual(list.map((entry) => entry.title), ["2001", "Águas de Março", "Canção agalopada", "Zebra"]);
    assert.deepEqual(list.map((entry) => letterOf(entry.title)), ["#", "A", "C", "Z"]);
  });

  it("filters locally by folded title, artist and record name, every word matching", () => {
    const list = [
      song("Tropicana", { artist: "Alceu Valença", album: "Cavalo de Pau" }),
      song("Morena Tropicana", { artist: "Alceu Valença", album: "Best Brazilian music" }),
      song("Lâmina", { artist: "Zé Ramalho", album: "A Terceira Lâmina" }),
    ];
    assert.deepEqual(filterSongs(list, "tropic").map((entry) => entry.title), ["Tropicana", "Morena Tropicana"]);
    assert.deepEqual(filterSongs(list, "lamina").map((entry) => entry.title), ["Lâmina"]);
    assert.deepEqual(filterSongs(list, "alceu cavalo").map((entry) => entry.title), ["Tropicana"]);
    assert.deepEqual(filterSongs(list, "   ").length, 3);
  });

  it("lays songs out under letters and windows only the visible rows", () => {
    const songs = [song("Alpha"), song("Águas"), song("Beta"), song("2001")];
    const layout = buildSongLayout(songs, true);
    assert.deepEqual(layout.letters.map((entry) => entry.letter), ["#", "A", "B"]);
    const seen = visibleItems(layout.items, 0, 60, 0);
    assert.equal(seen.length, 2, "the # heading and its song");
    assert.equal(layout.items.length, 7, "three headings and four songs");
    const offsetB = letterOffset(layout, "B");
    assert.equal(letterOffset(layout, "C"), layout.total - 60, "past the last letter, the last song");
    assert.equal(letterAt(layout, offsetB), "B");
  });

  it("lays filtered songs out as rows with room for the count", () => {
    const layout = buildSongLayout([song("One"), song("Two")], false, 32);
    assert.equal(layout.items.length, 2);
    assert.equal(layout.items[0]?.y, 32);
    assert.equal(layout.total, 32 + 120);
  });
});

describe("queue and cover limits", () => {
  it("caps a long queue around the asked index", () => {
    const ids = Array.from({ length: 1500 }, (_, index) => String(index));
    const middle = queueAround(ids, 900);
    assert.equal(middle.ids.length, MAX_QUEUE);
    assert.equal(middle.ids[middle.index], "900");
    assert.equal(middle.ids[0], String(900 - 500));
    const start = queueAround(ids, 2);
    assert.equal(start.ids[0], "0");
    assert.equal(start.index, 2);
    const end = queueAround(ids, 1499);
    assert.equal(end.index, 999);
    assert.equal(end.ids[end.index], "1499");
    assert.deepEqual(queueAround([], 0), { ids: [], index: 0 });
  });

  it("batches covers twelve at a time and never past sixty", () => {
    assert.equal(MAX_COVER_BATCH, 60);
    assert.equal(COVER_BATCH, 12);
    const ids = Array.from({ length: 30 }, (_, index) => "a" + String(index));
    assert.deepEqual(batchIds(ids, COVER_BATCH).map((batch) => batch.length), [12, 12, 6]);
    const wide = Array.from({ length: 130 }, (_, index) => String(index));
    assert.deepEqual(batchIds(wide).map((batch) => batch.length), [60, 60, 10]);
    assert.deepEqual(batchIds(wide, 100).map((batch) => batch.length), [60, 60, 10]);
    assert.deepEqual(batchIds([]), []);
  });

  it("asks the first record of every crate before any crate's second", () => {
    const crate = (/** @type {string[]} */ ids) => ({ key: ids.join(","), name: "", first: false, system: false, albums: ids.map((id) => album(id, id, "", 0)) });
    assert.deepEqual(coverPriority([crate(["a1", "a2"]), crate(["b1", "b2"]), crate(["c1"])]), ["a1", "b1", "c1", "a2", "b2"]);
  });
});

describe("the drawn sleeve", () => {
  it("picks a stable palette colour from the album id", () => {
    const first = plainSleeve({ id: "album-1", name: "Um Disco" });
    const again = plainSleeve({ id: "album-1", name: "Um Disco" });
    assert.deepEqual(first, again);
    assert.ok(["#d80073", "#a20025", "#00aba9", "#fa6800", "#f0a30a", "#1ba1e2", "#008a00", "#4d5b70", "#1e2433"].includes(first.fill));
    assert.ok(first.ink === "#f3ead8" || first.ink === "#2a2320");
  });

  it("fits a name in up to four lines, never cutting a long word", () => {
    for (const name of ["Best Brazilian music", "Apenas um rapaz latino-americano", "Supercalifragilisticexpialidocious", "Um"]) {
      const sleeve = plainSleeve({ id: "x", name });
      assert.ok(sleeve.size > 0);
      assert.ok(sleeve.lines.length >= 1 && sleeve.lines.length <= 4, `${name} fits in four lines`);
      for (const line of sleeve.lines)
        assert.ok(18 + line.text.length * 0.56 * sleeve.size <= 282.001, `"${line.text}" fits the width`);

      const joined = sleeve.lines.map((line) => line.text).join(" ");
      assert.equal(joined.replace(/\s+/g, " "), name.replace(/\s+/g, " "), "every word is kept whole");
    }
  });

  it("keeps a word of one or two letters beside another", () => {
    assert.deepEqual(plainSleeve({ id: "x", name: "A Terceira Lâmina" }).lines.map((line) => line.text), ["A Terceira", "Lâmina"]);
    assert.deepEqual(plainSleeve({ id: "x", name: "Samba do Arnesto" }).lines.map((line) => line.text), ["Samba do", "Arnesto"]);
  });

  it("leaves the dot out when the text reaches it", () => {
    const long = plainSleeve({ id: "x", name: "A Terceira Lâmina" });
    const one = plainSleeve({ id: "x", name: "Um" });
    assert.equal(one.dot, true);
    assert.ok(typeof long.dot === "boolean");
    if (long.lines.some((line) => 18 + line.text.length * 0.56 * long.size >= 256 - 24 && line.y - long.size * 0.78 <= 48 + 24)) assert.equal(long.dot, false);
  });

  it("steps a long title down to 30 px, clamps the rest in CSS", () => {
    assert.equal(titleSize("Galope rasante", 358), 38);
    assert.equal(titleSize("Apenas um rapaz latino‑americano sem dinheiro", 358), 30);
  });
});

describe("the status, problems and routes", () => {
  it("derives playing and paused from media.now without a status mirror", () => {
    assert.deepEqual(effectiveStatus({ now: null, mirror: null, local: null }), { state: "idle", trackId: "", problem: "" });
    assert.deepEqual(effectiveStatus({ now: now({ playing: true }), mirror: null, local: null }), { state: "playing", trackId: "t1", problem: "" });
    assert.deepEqual(effectiveStatus({ now: now({ playing: false }), mirror: null, local: null }), { state: "paused", trackId: "t1", problem: "" });
  });

  it("lets the mirrors replace the local opening and keeps a local failure", () => {
    const local = /** @type {PlayStatus} */ ({ state: "opening", trackId: "t2", problem: "" });
    assert.equal(effectiveStatus({ now: now({ trackId: "t2", playing: true }), mirror: null, local }).state, "playing");
    assert.equal(effectiveStatus({ now: now({ trackId: "t1", playing: true }), mirror: null, local }).state, "opening");
    assert.equal(effectiveStatus({ now: now({ playing: true }), mirror: { state: "playing", trackId: "t1", problem: "" }, local: { state: "opening", trackId: "t2", problem: "" } }).state, "opening");
    const failed = /** @type {PlayStatus} */ ({ state: "failed", trackId: "t2", problem: "damaged" });
    assert.equal(effectiveStatus({ now: null, mirror: null, local: failed }).state, "failed");
    assert.equal(effectiveStatus({ now: null, mirror: { state: "failed", trackId: "t2", problem: "missing" }, local: failed }).problem, "missing");
  });

  it("reads a problem from an error, defaulting to damaged", () => {
    assert.equal(problemOfError(new Error("the file is missing")), "missing");
    assert.equal(problemOfError(new Error("decode failed: damaged")), "damaged");
    assert.equal(problemOfError(new Error("timed out")), "slow");
    assert.equal(problemOfError({ problem: "slow" }), "slow");
    assert.equal(problemOfError(new Error("other")), "damaged");
    assert.equal(problemKey(""), "music.problem.damaged");
    assert.equal(problemKey("missing"), "music.problem.missing");
  });

  it("validates the mirrored shapes", () => {
    assert.equal(isMediaStatus(null), true);
    assert.equal(isMediaStatus({ state: "opening", trackId: "t", problem: "" }), true);
    assert.equal(isMediaStatus({ state: "bad", trackId: "t", problem: "" }), false);
    assert.equal(isReading(null), true);
    assert.equal(isReading({ done: 1, total: 2 }), true);
    assert.equal(isReading({ done: "1", total: 2 }), false);
  });

  it("groups numbers and durations for the language", () => {
    assert.equal(numberText(1246, "en"), "1,246");
    assert.equal(numberText(1246, "pt"), "1.246");
    assert.deepEqual(durationUnits(0), { hours: 0, minutes: 0 });
    assert.deepEqual(durationUnits(2454), { hours: 0, minutes: 41 });
    assert.deepEqual(durationUnits(560 * 60), { hours: 9, minutes: 20 });
  });

  it("encodes album and artist routes", () => {
    assert.equal(albumRoute("a b & c"), "/album/a%20b%20%26%20c");
    assert.equal(albumIdFromParam("a%20b%20%26%20c"), "a b & c");
    assert.equal(albumIdFromParam("a%ZZ"), "a%ZZ");
    assert.equal(artistRoute("ze ramalho"), "/artist/ze%20ramalho");
    assert.equal(artistKeyFromParam("ze%20ramalho"), "ze ramalho");
  });
});
