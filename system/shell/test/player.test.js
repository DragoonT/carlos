import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Player } from "../src/controllers/player.js";

/** @import { AlbumRow } from "../src/models/album.js" */
/** @import { TrackRow } from "../src/models/track.js" */

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 1000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

/** @param {number} ms */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** @param {Partial<TrackRow> & { id: string }} overrides */
const trackRow = (overrides) => /** @type {TrackRow} */ (/** @type {unknown} */ ({
  id: overrides.id,
  album: overrides.album ?? "album-1",
  title: overrides.title ?? overrides.id,
  artist: overrides.artist ?? "",
  track: overrides.track ?? 1,
  duration: overrides.duration ?? 180,
}));

/** @param {Partial<AlbumRow> & { id: string }} overrides */
const albumRow = (overrides) => /** @type {AlbumRow} */ (/** @type {unknown} */ ({
  id: overrides.id,
  name: overrides.name ?? "Album",
  artist: overrides.artist ?? "Album Artist",
  year: overrides.year ?? 2024,
  system: overrides.system ?? false,
}));

const fakeAudio = () => {
  let plays = 0;
  const audio = {
    src: "",
    paused: true,
    duration: 180,
    currentTime: 0,
    error: null,
    load() {},
    play() {
      plays += 1;
      audio.paused = false;
      return Promise.resolve();
    },
    pause() {
      audio.paused = true;
    },
    /** @param {string} name */
    removeAttribute(name) {
      if (name === "src") audio.src = "";
    },
    plays: () => plays,
  };
  return audio;
};

/**
 * @param {TrackRow[]} [tracks]
 * @param {AlbumRow[]} [albums]
 */
const makePlayer = (tracks, albums) => {
  const trackRows = tracks ?? [
    trackRow({ id: "t1", artist: "Track Artist" }),
    trackRow({ id: "t2" }),
    trackRow({ id: "t3" }),
  ];
  const albumRows = albums ?? [albumRow({ id: "album-1", artist: "Album Artist" })];
  const player = new Player();
  player.albumRows = /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */ (/** @type {unknown} */ ({
    value: albumRows,
    peek: () => albumRows,
    refresh: async () => {},
  }));
  player.trackRows = /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */ (/** @type {unknown} */ ({
    value: trackRows,
    peek: () => trackRows,
    refresh: async () => {},
  }));
  player.covers.value = new Map(albumRows.map((album) => [album.id, "data:image/jpeg;base64,AA"]));
  player._loadCovers = async () => {};
  player._log = async () => {};
  const audio = fakeAudio();
  player.useAudio(/** @type {HTMLAudioElement} */ (/** @type {unknown} */ (audio)));
  return { player, audio };
};

describe("the player's status", () => {
  it("is opening synchronously before the fetch resolves, and media.now already names the song", async () => {
    const { player } = makePlayer();
    /** @type {(url: string) => void} */
    let resolveUrl = () => {};
    player._fetchUrl = () => new Promise((resolve) => {
      resolveUrl = resolve;
    });
    const started = player.playQueue(["t1"], 0);
    assert.deepEqual(player.status.value, { state: "opening", trackId: "t1", problem: "" });
    assert.equal(player.trackId.value, "t1");
    assert.equal(player.playing.value, false);
    resolveUrl("blob:t1");
    await started;
    assert.equal(player.status.value.state, "playing");
    assert.equal(player.status.value.trackId, "t1");
    assert.equal(player.playing.value, true);
  });

  it("is failed missing when the backend answers no data", async () => {
    const { player, audio } = makePlayer();
    player._fetchUrl = async () => "";
    await player.playQueue(["t1"], 0);
    assert.deepEqual(player.status.value, { state: "failed", trackId: "t1", problem: "missing" });
    assert.equal(audio.plays(), 0);
    assert.equal(audio.src, "");
  });

  it("is failed slow when the request throws or times out", async () => {
    const thrown = makePlayer();
    thrown.player._fetchUrl = async () => {
      throw new Error("offline");
    };
    await thrown.player.playQueue(["t1"], 0);
    assert.deepEqual(thrown.player.status.value, { state: "failed", trackId: "t1", problem: "slow" });

    const timed = makePlayer();
    timed.player._timeoutMs = 5;
    timed.player._fetchUrl = () => new Promise(() => {});
    await timed.player.playQueue(["t1"], 0);
    assert.deepEqual(timed.player.status.value, { state: "failed", trackId: "t1", problem: "slow" });
  });

  it("is failed damaged when play() rejects for another reason than AbortError, or the audio errors", async () => {
    const rejected = makePlayer();
    rejected.player._fetchUrl = async () => "blob:t1";
    rejected.audio.play = () => Promise.reject(Object.assign(new Error("unsupported"), { name: "NotSupportedError" }));
    await rejected.player.playQueue(["t1"], 0);
    assert.deepEqual(rejected.player.status.value, { state: "failed", trackId: "t1", problem: "damaged" });

    const aborted = makePlayer();
    aborted.player._fetchUrl = async () => "blob:t1";
    aborted.audio.play = () => Promise.reject(Object.assign(new Error("aborted"), { name: "AbortError" }));
    await aborted.player.playQueue(["t1"], 0);
    assert.notEqual(aborted.player.status.value.state, "failed");

    const errored = makePlayer();
    errored.player._queue = ["t1"];
    errored.player._index = 0;
    errored.player._request = 1;
    errored.player._audioToken = 1;
    errored.player.audioFailed("3 decode");
    assert.deepEqual(errored.player.status.value, { state: "failed", trackId: "t1", problem: "damaged" });
  });

  it("moves on after the retry delay and stops after five failures in a row", async () => {
    const moving = makePlayer([
      trackRow({ id: "t1" }),
      trackRow({ id: "t2" }),
      trackRow({ id: "t3" }),
    ]);
    moving.player._retryDelayMs = 20;
    moving.player._fetchUrl = async () => "";
    await moving.player.playQueue(["t1", "t2", "t3"], 0);
    assert.deepEqual(moving.player.status.value, { state: "failed", trackId: "t1", problem: "missing" });
    await until(() => moving.player.trackId.value === "t2" && moving.player.status.peek().state === "failed");
    await until(() => moving.player.trackId.value === "t3" && moving.player.status.peek().state === "failed");
    await wait(30);
    assert.equal(moving.player.trackId.value, "t3");

    const stopping = makePlayer(Array.from({ length: 6 }, (_, at) => trackRow({ id: "s" + String(at) })));
    stopping.player._retryDelayMs = 5;
    stopping.player._fetchUrl = async () => "";
    await stopping.player.playQueue(["s0", "s1", "s2", "s3", "s4", "s5"], 0);
    await until(() => stopping.player._failures === 5 && stopping.player.status.peek().state === "failed");
    assert.equal(stopping.player.trackId.value, "s4");
    await wait(30);
    assert.equal(stopping.player.trackId.value, "s4");
    assert.equal(stopping.player._failures, 5);
  });

  it("cancels opening to paused on toggle and ignores the late answer", async () => {
    const { player, audio } = makePlayer();
    /** @type {(url: string) => void} */
    let resolveUrl = () => {};
    player._fetchUrl = () => new Promise((resolve) => {
      resolveUrl = resolve;
    });
    const started = player.playQueue(["t1"], 0);
    assert.equal(player.status.value.state, "opening");
    await player.toggle();
    assert.deepEqual(player.status.value, { state: "paused", trackId: "t1", problem: "" });
    resolveUrl("blob:t1");
    await started;
    assert.deepEqual(player.status.value, { state: "paused", trackId: "t1", problem: "" });
    assert.equal(audio.src, "");
    assert.equal(audio.plays(), 0);
  });

  it("ignores a late answer for a song that is no longer current", async () => {
    const { player, audio } = makePlayer();
    /** @type {Map<string, (url: string) => void>} */
    const resolvers = new Map();
    player._fetchUrl = (track) => new Promise((resolve) => {
      resolvers.set(track.id, resolve);
    });
    const first = player.playQueue(["t1", "t2"], 0);
    assert.equal(player.status.value.trackId, "t1");
    player.next();
    assert.deepEqual(player.status.value, { state: "opening", trackId: "t2", problem: "" });
    resolvers.get("t2")?.("blob:t2");
    await until(() => audio.src === "blob:t2");
    resolvers.get("t1")?.("blob:t1");
    await first;
    assert.equal(audio.src, "blob:t2");
    assert.equal(player.trackId.value, "t2");
    assert.equal(player.status.value.trackId, "t2");
  });

  it("shows the track's own artist, falling back to the album's", async () => {
    const { player } = makePlayer([
      trackRow({ id: "own", artist: "Track Artist" }),
      trackRow({ id: "fallback", artist: "" }),
    ]);
    player._fetchUrl = async (track) => "blob:" + track.id;
    await player.playQueue(["own"], 0);
    assert.equal(player.artist.value, "Track Artist");
    await player.playQueue(["fallback"], 0);
    assert.equal(player.artist.value, "Album Artist");
  });
});

describe("the player's shuffle and queue", () => {
  it("keeps the current song first when shuffle is on and restores the order when it is off", async () => {
    const { player } = makePlayer([
      trackRow({ id: "a" }),
      trackRow({ id: "b" }),
      trackRow({ id: "c" }),
      trackRow({ id: "d" }),
    ]);
    player._fetchUrl = async (track) => "blob:" + track.id;
    await player.playQueue(["a", "b", "c", "d"], 1);
    assert.deepEqual(player.queue, ["a", "b", "c", "d"]);
    assert.equal(player.index, 1);
    player.setShuffle(true);
    assert.equal(player.queue[0], "b");
    assert.equal(player.index, 0);
    assert.deepEqual([...player.queue].sort(), ["a", "b", "c", "d"]);
    assert.equal(player.trackId.value, "b");
    player.setShuffle(false);
    assert.deepEqual(player.queue, ["a", "b", "c", "d"]);
    assert.equal(player.index, 1);
    assert.equal(player.trackId.value, "b");
  });

  it("starts a new queue with the asked song first when shuffle is on", async () => {
    const { player } = makePlayer([
      trackRow({ id: "a" }),
      trackRow({ id: "b" }),
      trackRow({ id: "c" }),
    ]);
    player._fetchUrl = async (track) => "blob:" + track.id;
    player.setShuffle(true);
    await player.playQueue(["a", "b", "c"], 1);
    assert.equal(player.queue[0], "b");
    assert.equal(player.index, 0);
    assert.deepEqual([...player.queue].sort(), ["a", "b", "c"]);
    player.setShuffle(false);
    assert.deepEqual(player.queue, ["a", "b", "c"]);
    assert.equal(player.index, 1);
  });

  it("replaces what is up next without interrupting the song, and refuses another current track", async () => {
    const { player, audio } = makePlayer([
      trackRow({ id: "a" }),
      trackRow({ id: "b" }),
      trackRow({ id: "c" }),
      trackRow({ id: "d" }),
    ]);
    player._fetchUrl = async (track) => "blob:" + track.id;
    await player.playQueue(["a", "b"], 0);
    const src = audio.src;
    const plays = audio.plays();
    player.setQueue(["a", "c", "d"], 0);
    assert.deepEqual(player.queue, ["a", "c", "d"]);
    assert.equal(player.index, 0);
    assert.equal(player.trackId.value, "a");
    assert.equal(audio.src, src);
    assert.equal(audio.plays(), plays);
    player.setQueue(["c", "a", "d"], 1);
    assert.deepEqual(player.queue, ["c", "a", "d"]);
    assert.equal(player.index, 1);
    assert.throws(() => player.setQueue(["x", "y"], 0), /current track/);
    assert.deepEqual(player.queue, ["c", "a", "d"]);
    assert.equal(player.index, 1);
  });

  it("keeps the order given to media.queue while shuffle is on, and a song picked from the queue keeps it too", async () => {
    const { player } = makePlayer(["a", "b", "c", "d", "e"].map((id) => trackRow({ id })));
    player._fetchUrl = async (track) => "blob:" + track.id;
    player.setShuffle(true);
    await player.playQueue(["a", "b", "c", "d", "e"], 0);
    const shown = player.queue.filter((id) => id !== "c");
    player.setQueue(shown, 0);
    assert.deepEqual(player.queue, shown);
    await player.playQueue(shown, 2);
    assert.deepEqual(player.queue, shown);
    assert.equal(player.index, 2);
    player.setShuffle(false);
    assert.deepEqual(player.queue, ["a", "b", "d", "e"]);
    assert.equal(player.queue[player.index], shown[2]);
  });

  it("stops the song before while the next one opens", async () => {
    const { player, audio } = makePlayer();
    player._timeoutMs = 0;
    player._fetchUrl = async (track) => (track.id === "t1" ? "blob:t1" : new Promise(() => {}));
    await player.playQueue(["t1"], 0);
    assert.equal(audio.paused, false);
    void player.playQueue(["t3"], 0);
    assert.equal(audio.paused, true);
    assert.deepEqual(player.status.value, { state: "opening", trackId: "t3", problem: "" });
  });

  it("resumes a paused song without saying it is opening", async () => {
    const { player, audio } = makePlayer();
    player._fetchUrl = async (track) => "blob:" + track.id;
    await player.playQueue(["t1"], 0);
    audio.pause();
    player.audioPlaying(false);
    assert.equal(player.status.value.state, "paused");
    const resumed = player.toggle();
    assert.notEqual(player.status.value.state, "opening");
    await resumed;
    assert.equal(player.status.value.state, "playing");
  });

  it("asks for a damaged song's file again when it is tried again, and says a song that is gone is missing", async () => {
    const { player } = makePlayer();
    let asked = 0;
    player._fetchUrl = async () => {
      asked += 1;
      return "blob:t1-" + String(asked);
    };
    await player.playQueue(["t1"], 0);
    player.audioFailed("3 decode");
    assert.equal(player.status.value.problem, "damaged");
    await player.play();
    assert.equal(asked, 2);
    assert.equal(player.status.value.state, "playing");
    await player.playQueue(["gone"], 0);
    assert.deepEqual(player.status.value, { state: "failed", trackId: "gone", problem: "missing" });
    player._cancelRetry();
  });

  it("prefetches the next track once playing, with one request per track at a time", async () => {
    const { player } = makePlayer([
      trackRow({ id: "a" }),
      trackRow({ id: "b" }),
    ]);
    /** @type {Map<string, number>} */
    const calls = new Map();
    /** @type {Map<string, (url: string) => void>} */
    const resolvers = new Map();
    player._fetchUrl = (track) => {
      calls.set(track.id, (calls.get(track.id) ?? 0) + 1);
      return new Promise((resolve) => {
        resolvers.set(track.id, resolve);
      });
    };
    const first = player.playQueue(["a", "b"], 0);
    resolvers.get("a")?.("blob:a");
    await first;
    await until(() => calls.get("b") === 1);
    player.next();
    await Promise.resolve();
    assert.equal(calls.get("b"), 1);
    resolvers.get("b")?.("blob:b");
    await until(() => player.trackId.value === "b" && player.status.peek().state === "playing");
  });
});
