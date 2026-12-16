import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SAVE_STEP_SECONDS,
  createProgressSaver,
  formatClock,
  formatLength,
  formatTimeLeft,
  isNearEnd,
  nextFilmFor,
  nextFilmInShelf,
  progressFraction,
} from "../src/lib/playback.ts";

describe("playback arithmetic", () => {
  it("formats clocks, time left and film lengths", () => {
    assert.equal(formatClock(252), "4:12");
    assert.equal(formatClock(2292), "38:12");
    assert.equal(formatClock(3850), "1:04:10");
    assert.equal(formatTimeLeft(348), "−5:48");
    assert.equal(formatTimeLeft(-5), "−0:00");
    assert.equal(formatLength(13), "13 min");
    assert.equal(formatLength(68), "1 h 8 min");
    assert.equal(formatLength(null), "");
    assert.equal(progressFraction(30, 100), 0.3);
    assert.equal(progressFraction(30, 0), 0);
  });

  it("chooses the next film on the same shelf, and nothing at the end", () => {
    assert.equal(nextFilmInShelf(["a", "b", "c"], "a"), "b");
    assert.equal(nextFilmInShelf(["a", "b", "c"], "c"), null);
    assert.equal(nextFilmInShelf(["a", "b"], "missing"), null);
    const shelves = [
      { id: "top", title: "The best", films: ["x", "a"] },
      { id: "noir", title: "Film noir", films: ["a", "b", "c"] },
    ];
    assert.deepEqual(nextFilmFor(shelves, "x"), { shelfId: "top", filmId: "a" });
    assert.equal(nextFilmFor(shelves, "a"), null);
    assert.deepEqual(nextFilmFor(shelves, "b"), { shelfId: "noir", filmId: "c" });
    assert.equal(nextFilmFor(shelves, "c"), null);
    assert.equal(nextFilmFor(shelves, "missing"), null);
  });

  it("offers the next film in the last minute", () => {
    assert.equal(isNearEnd(39, 100), false);
    assert.equal(isNearEnd(40, 100), true);
    assert.equal(isNearEnd(20, 60), true);
    assert.equal(isNearEnd(0, 61), false);
    assert.equal(isNearEnd(0, 0), false);
  });

  it("saves every five seconds of playback, and on pause and on close", () => {
    assert.equal(SAVE_STEP_SECONDS, 5);
    const saved: number[] = [];
    const saver = createProgressSaver((input) => saved.push(input.position), { start: 0 });
    assert.equal(saver.tick({ position: 1, duration: 100, part: 0 }), false);
    assert.equal(saver.tick({ position: 4.9, duration: 100, part: 0 }), false);
    assert.equal(saver.tick({ position: 5, duration: 100, part: 0 }), true);
    assert.deepEqual(saved, [5]);
    assert.equal(saver.tick({ position: 9, duration: 100, part: 0 }), false);
    assert.equal(saver.tick({ position: 10, duration: 100, part: 0 }), true);
    assert.deepEqual(saved, [5, 10]);
    saver.pause({ position: 10.2, duration: 100, part: 0 });
    assert.deepEqual(saved, [5, 10, 10.2]);
    saver.close({ position: 11, duration: 100, part: 0 });
    assert.deepEqual(saved, [5, 10, 10.2, 11]);
    saver.reset(20);
    assert.equal(saver.tick({ position: 24, duration: 100, part: 0 }), false);
    assert.equal(saver.tick({ position: 25, duration: 100, part: 0 }), true);
    assert.deepEqual(saved.at(-1), 25);
  });
});
