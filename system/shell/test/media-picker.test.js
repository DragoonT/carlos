import assert from "node:assert/strict";
import { describe, it } from "node:test";
import words from "../src/locales/en/media-picker.js";
import {
  durationLabel,
  findTranscriptMatch,
  itemsInPlace,
  kindChoices,
  placesFor,
  providersFor,
  titleOf,
  toggleSelection,
  unavailableMessage,
  visibleItems,
} from "../src/lib/media-picker.js";

/**
 * A translator over the English media picker's own words, so the title is built as the sheet does.
 * @param {string} path
 * @returns {unknown}
 */
const leaf = (path) => {
  let value = /** @type {unknown} */ (words);
  for (const key of path.split(".").slice(1)) {
    value = typeof value === "object" && value !== null ? /** @type {Record<string, unknown>} */ (value)[key] : undefined;
  }
  return value;
};

/**
 * @param {string} key
 * @param {Record<string, string | number>} [params]
 * @returns {string}
 */
const t = (key, params = {}) => {
  const text = leaf(key);
  if (typeof text !== "string") return key;
  let out = text;
  for (const [name, value] of Object.entries(params)) out = out.replaceAll("{" + name + "}", String(value));
  return out;
};

/** @type {import("../src/lib/media-picker.js").MediaItem[]} */
const items = [
  { hash: "a".repeat(24), kind: "image", mime: "image/jpeg", name: "beach.jpg", title: "Beach", path: "Pictures/beach.jpg" },
  { hash: "b".repeat(24), kind: "video", mime: "video/mp4", name: "clip.mp4", title: "Clip", path: "Videos/clip.mp4", duration: 8400 },
  { hash: "c".repeat(24), kind: "video", mime: "video/webm", name: "screen.webm", title: "Screen", path: "Videos/Screen recordings/screen.webm" },
  { hash: "d".repeat(24), kind: "audio", mime: "audio/mpeg", name: "voice.mp3", title: "Voice", path: "Music/voice.mp3", duration: 64000 },
];

describe("the media picker's title", () => {
  it("names the kinds and the app", () => {
    assert.equal(titleOf(["image"], "Photos", t), "Photos wants photos");
    assert.equal(titleOf(["image", "video"], "Video", t), "Video wants photos or videos");
    assert.equal(titleOf(["image", "video", "audio"], "Studio", t), "Studio wants photos, videos or sounds");
  });

  it("shows All and only the requested kinds", () => {
    assert.deepEqual(kindChoices(["video", "image"]), ["all", "image", "video"]);
  });
});

describe("the media picker's places", () => {
  it("offers Recent, each requested kind, Screen recordings when one is there, and Discover", () => {
    assert.deepEqual(placesFor(items, ["image", "video"]), ["recent", "photos", "videos", "recordings", "discover"]);
    assert.deepEqual(placesFor(items, ["audio"]), ["recent", "music", "discover"]);
    assert.deepEqual(placesFor(items.filter((item) => item.path !== "Videos/Screen recordings/screen.webm"), ["video"]), ["recent", "videos", "discover"]);
  });

  it("puts each item under its place, keeping recordings out of Videos", () => {
    assert.deepEqual(itemsInPlace(items, "photos").map((item) => item.hash), ["a".repeat(24)]);
    assert.deepEqual(itemsInPlace(items, "videos").map((item) => item.hash), ["b".repeat(24)]);
    assert.deepEqual(itemsInPlace(items, "recordings").map((item) => item.hash), ["c".repeat(24)]);
    assert.deepEqual(itemsInPlace(items, "music").map((item) => item.hash), ["d".repeat(24)]);
    assert.deepEqual(visibleItems(items, "recent", "video", ["image", "video"]).map((item) => item.hash), ["b".repeat(24), "c".repeat(24)]);
    assert.deepEqual(visibleItems(items, "recent", "all", ["image"]).map((item) => item.hash), ["a".repeat(24)]);
  });
});

describe("the media picker's Discover", () => {
  it("offers the stock providers that fit the requested kinds", () => {
    assert.deepEqual(providersFor(["image"]), ["pexels-photos", "giphy", "tenor"]);
    assert.deepEqual(providersFor(["video"]), ["pexels-videos", "youtube"]);
    assert.deepEqual(providersFor(["audio"]), ["jamendo", "freesound"]);
    assert.deepEqual(providersFor(["audio", "video", "image"]), ["pexels-photos", "giphy", "tenor", "pexels-videos", "youtube", "jamendo", "freesound"]);
    assert.deepEqual(providersFor([]), []);
  });

  it("says a provider needs a key and where to add it", () => {
    assert.equal(
      unavailableMessage("pexels-photos", "needs a key", t),
      "Pexels photos needs a key: add it in Settings › Passwords as importers/pexels",
    );
    assert.equal(unavailableMessage("giphy", "needs a key", t), "Giphy needs a key: add it in Settings › Passwords as importers/giphy");
    assert.equal(unavailableMessage("youtube", "no yt-dlp", t), "YouTube cannot answer: no yt-dlp");
  });
});

describe("the media picker's picks", () => {
  it("keeps pick order and stops at max", () => {
    let picked = toggleSelection([], "b".repeat(24), 2);
    picked = toggleSelection(picked, "a".repeat(24), 2);
    assert.deepEqual(picked, ["b".repeat(24), "a".repeat(24)]);
    picked = toggleSelection(picked, "d".repeat(24), 2);
    assert.deepEqual(picked, ["b".repeat(24), "a".repeat(24)], "a third pick is refused at max 2");
    picked = toggleSelection(picked, "b".repeat(24), 2);
    assert.deepEqual(picked, ["a".repeat(24)], "tapping a picked item takes it out");
  });

  it("writes durations in tabular figures", () => {
    assert.equal(durationLabel(8400), "0:08");
    assert.equal(durationLabel(64000), "1:04");
    assert.equal(durationLabel(3_660_000), "1:01:00");
    assert.equal(durationLabel(0), "");
  });
});

describe("the media picker's transcript match", () => {
  it("finds the quoted words around a match that only the transcript holds", () => {
    const clip = items[1];
    assert.ok(clip !== undefined);
    const match = findTranscriptMatch([{ ...clip, hasTranscript: true, tags: [] }], "shadow", {
      [clip.hash]: { text: "The rooftops catch the last light, where the shadow links meet." },
    });
    assert.ok(match !== null);
    assert.match(match.snippet, /shadow links/);
  });
});
