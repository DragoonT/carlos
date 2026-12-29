import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { withLive } from "../src/lib/home-live.js";

/** @import { HomeTile } from "../src/lib/home.js" */

const person = /** @type {HomeTile} */ ({ id: "tile:me", kind: "person", cols: 2, steps: 4 });
const hub = /** @type {HomeTile} */ ({ id: "tile:messages", kind: "hub", cols: 2, steps: 4 });
const door = /** @type {HomeTile} */ ({ id: "files", kind: "door", cols: 1, steps: 2 });
const today = (steps = 4) => /** @type {HomeTile} */ ({ id: "tile:today", kind: "today", cols: 4, steps });
const player = /** @type {HomeTile} */ ({ id: "tile:player", kind: "player", cols: 4, steps: 1 });
const workout = { app: "fitness", appName: "Fitness", kind: "run", state: /** @type {const} */ ("recording"), title: "", figures: [{ label: "Distance", value: "5.42 km" }, { label: "Time", value: "31:08" }] };
/** @param {string} app */
const line = (app) => ({ app, appName: app, label: app, text: "two stops away" });
/** @param {string} app */
const notice = (app) => ({ app, appName: app, label: app, text: "3 files · +2", notice: /** @type {const} */ (true) });
/** @param {readonly HomeTile[]} tiles @returns {number} */
const totalSteps = (tiles) => tiles.reduce((sum, tile) => sum + tile.steps, 0);

describe("withLive", () => {
  it("answers the same array object when there is no workout and no line; a lone notice is no line", () => {
    const tiles = [person, hub, today(), door];
    assert.equal(withLive(tiles, { workout: null, lines: [], fits: () => true }), tiles);
    assert.equal(withLive(tiles, { workout: null, lines: [notice("files")], fits: () => true }), tiles);
  });

  it("puts the workout and the non-notice lines right after the leading person and hub, workout first", () => {
    const tiles = [person, hub, today(), player, door];
    const lines = [line("files"), notice("mail"), line("github")];
    const result = withLive(tiles, { workout, lines, fits: () => true });
    assert.deepEqual(result.map((tile) => tile.id), ["tile:me", "tile:messages", "live:workout", "live:files", "live:github", "tile:today", "tile:player", "files"]);
    const shown = result.find((tile) => tile.id === "live:workout");
    assert.equal(shown?.kind, "workout");
    assert.equal(shown?.cols, 4);
    assert.equal(shown?.steps, 3);
    assert.equal(shown?.workout, workout);
    const first = result.find((tile) => tile.id === "live:files");
    assert.equal(first?.kind, "line");
    assert.equal(first?.cols, 4);
    assert.equal(first?.steps, 1);
    assert.deepEqual(first?.line, lines[0]);
  });

  it("puts the live blocks at the start when there are no leading person or hub tiles", () => {
    const tiles = [door];
    const result = withLive(tiles, { workout, lines: [line("files")], fits: () => true });
    assert.deepEqual(result.map((tile) => tile.id), ["live:workout", "live:files", "files"]);
  });

  it("takes room from Today first: 4 to 3, then to 2, before anything else", () => {
    const start = [today(), player, door];
    const three = withLive(start, { workout, lines: [], fits: (tiles) => totalSteps(tiles) <= 9 });
    assert.equal(three.find((tile) => tile.id === "tile:today")?.steps, 3);
    assert.ok(three.some((tile) => tile.id === "tile:player"));
    const two = withLive(start, { workout, lines: [], fits: (tiles) => totalSteps(tiles) <= 8 });
    assert.equal(two.find((tile) => tile.id === "tile:today")?.steps, 2);
    assert.ok(two.some((tile) => tile.id === "tile:player"));
    assert.equal(start[0].steps, 4, "the input Today is not changed");
  });

  it("puts the player's strip out after Today, unless a song is playing", () => {
    const start = [door];
    const lines = [line("files")];
    const fits = (/** @type {readonly HomeTile[]} */ tiles) => tiles.every((tile) => tile.kind !== "player");
    const stopped = withLive([player, ...start], { workout: null, lines, playing: false, fits });
    assert.equal(stopped.some((tile) => tile.kind === "player"), false);
    assert.ok(stopped.some((tile) => tile.id === "live:files"));
    const playing = withLive([player, ...start], { workout: null, lines, playing: true, fits });
    assert.ok(playing.some((tile) => tile.kind === "player"));
    assert.ok(playing.some((tile) => tile.id === "live:files"));
  });

  it("puts a stopped player out before shrinking the workout, and keeps a playing player until the workout is a strip", () => {
    const start = [door];
    const lines = [line("files")];
    const stopped = withLive([today(), player, ...start], {
      workout,
      lines,
      playing: false,
      fits: (tiles) => tiles.every((tile) => tile.kind !== "player"),
    });
    assert.equal(stopped.some((tile) => tile.kind === "player"), false);
    assert.equal(stopped.find((tile) => tile.id === "live:workout")?.steps, 3, "the workout keeps its 3 steps");
    assert.ok(stopped.some((tile) => tile.id === "live:files"), "the line stays");
    const playing = withLive([player, ...start], {
      workout,
      lines,
      playing: true,
      fits: (tiles) => tiles.every((tile) => tile.id !== "live:workout" || tile.steps === 1),
    });
    assert.ok(playing.some((tile) => tile.kind === "player"), "a playing player stays through the workout's strip");
    assert.equal(playing.find((tile) => tile.id === "live:workout")?.steps, 1);
  });

  it("shrinks the workout to its 1-step strip after the player", () => {
    const start = [today(), door];
    const result = withLive(start, { workout, lines: [], playing: false, fits: (tiles) => totalSteps(tiles) <= 5 });
    assert.equal(result.find((tile) => tile.id === "tile:today")?.steps, 2);
    assert.equal(result.find((tile) => tile.id === "live:workout")?.steps, 1);
    assert.equal(result.some((tile) => tile.kind === "player"), false);
  });

  it("hands back the room the workout's strip leaves over: the player first, in its place, then Today", () => {
    const start = [player, today(), door];
    const give = (/** @type {number} */ room) => withLive(start, { workout, lines: [], playing: false, fits: (tiles) => totalSteps(tiles) <= room });
    const six = give(6);
    assert.deepEqual(six.map((tile) => tile.id), ["live:workout", "tile:player", "tile:today", "files"]);
    assert.deepEqual(six.map((tile) => tile.steps), [1, 1, 2, 2]);
    // One more step and the whole workout fits without the player, so nothing is over to hand back.
    assert.deepEqual(give(7).map((tile) => tile.id + ":" + tile.steps), ["live:workout:3", "tile:today:2", "files:2"]);
    // Without a player the step over goes to Today, and never past the size it was given.
    const grown = withLive([today(), door], { workout, lines: [], fits: (tiles) => totalSteps(tiles) <= 6 });
    assert.deepEqual(grown.map((tile) => tile.id + ":" + tile.steps), ["live:workout:1", "tile:today:3", "files:2"]);
    const strip = withLive([today(3), door], { workout, lines: [], fits: (tiles) => tiles.every((tile) => tile.id !== "live:workout" || tile.steps === 1) });
    assert.equal(strip.find((tile) => tile.id === "tile:today")?.steps, 3);
  });

  it("drops lines from the last, keeping the first when there is no workout", () => {
    const lines = [line("files"), line("mail"), line("github")];
    const noWorkout = withLive([door], { workout: null, lines, fits: (tiles) => totalSteps(tiles) <= 3 });
    assert.deepEqual(noWorkout.map((tile) => tile.id), ["live:files", "files"]);
    const withWorkout = withLive([door], {
      workout,
      lines,
      fits: (tiles) => tiles.every((tile) => tile.kind !== "line"),
    });
    assert.deepEqual(withWorkout.map((tile) => tile.id), ["live:workout", "files"]);
    assert.equal(withWorkout[0].steps, 1);
  });

  it("puts the player out even while playing when there is a workout, and keeps the workout strip when it still does not fit", () => {
    const start = [today(), player, door];
    const result = withLive(start, { workout, lines: [], playing: true, fits: (tiles) => totalSteps(tiles) <= 5 });
    assert.equal(result.some((tile) => tile.kind === "player"), false);
    assert.equal(result.find((tile) => tile.id === "live:workout")?.steps, 1);
    assert.equal(result.find((tile) => tile.id === "tile:today")?.steps, 2);
    const never = withLive(start, { workout, lines: [], playing: true, fits: () => false });
    assert.ok(never.some((tile) => tile.id === "live:workout" && tile.steps === 1));
    assert.deepEqual(never.find((tile) => tile.id === "files"), door);
  });

  it("changes or removes nothing but Today, the player and the live blocks", () => {
    const start = [person, hub, today(), player, door];
    const before = JSON.stringify(start);
    const lines = [line("files"), line("mail")];
    const result = withLive(start, { workout, lines, playing: false, fits: (tiles) => totalSteps(tiles) <= 8 });
    assert.equal(JSON.stringify(start), before, "the input tiles are not mutated");
    for (const tile of result) {
      if (tile.id === "tile:today" || tile.id === "tile:player" || tile.id.startsWith("live:")) continue;
      const original = start.find((entry) => entry.id === tile.id);
      assert.equal(tile, original, tile.id + " is the same tile");
    }
    assert.equal(start.find((tile) => tile.id === "tile:today")?.steps, 4);
  });
});
