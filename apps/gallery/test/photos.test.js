import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { batchNames, dayLabel, durationLabel, gridEntries, groupByDay, mediaUrlOf, nameFromParam, photoRoute, picturePath, posterMap, THUMB_BATCH } from "../src/lib/photos.js";

/** @param {number} day @param {number} hour @returns {number} */
const at = (day, hour) => new Date(2026, 11, day, hour, 0, 0).getTime();

/** @param {string} name @param {number} takenAt @returns {import("../src/lib/photos.js").PhotoEntry} */
const photo = (name, takenAt) => ({ id: name, name, takenAt, width: 4000, height: 3000, camera: "", bytes: 1000 });

describe("the pictures' days", () => {
  it("gathers the newest first into the days their headings name", () => {
    const rows = [photo("b.jpg", at(7, 12)), photo("a.jpg", at(7, 9)), photo("c.jpg", at(6, 18))];
    const groups = groupByDay(rows, at(7, 20));
    assert.equal(groups.length, 2);
    assert.deepEqual(groups[0].photos.map((entry) => entry.name), ["b.jpg", "a.jpg"]);
    assert.deepEqual(groups[1].photos.map((entry) => entry.name), ["c.jpg"]);
    assert.equal(groups[0].label, dayLabel(at(7, 12), at(7, 20)));
    assert.equal(groups[1].label, dayLabel(at(6, 18), at(7, 20)));
  });

  it("calls this day Today and the one before Yesterday", () => {
    assert.equal(dayLabel(at(7, 8), at(7, 20)), "Today");
    assert.equal(dayLabel(at(6, 8), at(7, 20)), "Yesterday");
    assert.notEqual(dayLabel(at(1, 8), at(7, 20)), "Today");
  });

  it("has nothing to gather when there are no photos", () => {
    assert.deepEqual(groupByDay([], at(7, 20)), []);
  });
});

describe("the route of a photo", () => {
  it("encodes the name and decodes it again", () => {
    assert.equal(photoRoute("IMG 1 & 2.jpg"), "/photo/IMG%201%20%26%202.jpg");
    assert.equal(nameFromParam("IMG%201%20%26%202.jpg"), "IMG 1 & 2.jpg");
    assert.equal(nameFromParam("IMG_1.jpg"), "IMG_1.jpg");
  });

  it("keeps a name that is not well-formed", () => {
    assert.equal(nameFromParam("a%ZZ.jpg"), "a%ZZ.jpg");
  });

  it("keeps a subfolder in the route and decodes it again", () => {
    assert.equal(photoRoute("Screenshots/Screenshot 2026-12-14 10.44.02.png"), "/photo/Screenshots%2FScreenshot%202026-12-14%2010.44.02.png");
    assert.equal(nameFromParam("Screenshots%2FScreenshot%202026-12-14%2010.44.02.png"), "Screenshots/Screenshot 2026-12-14 10.44.02.png");
  });
});

describe("thumbnail batches", () => {
  it("keeps every call at the API's limit of 60 names", () => {
    assert.equal(THUMB_BATCH, 60);
    const names = Array.from({ length: 130 }, (_, index) => "IMG_" + String(index) + ".jpg");
    const batches = batchNames(names);
    assert.deepEqual(batches.map((batch) => batch.length), [60, 60, 10]);
    assert.ok(batches.every((batch) => batch.length <= 60));
    assert.deepEqual(batches.flat(), names);
  });

  it("never widens past 60 even when asked to", () => {
    const names = Array.from({ length: 70 }, (_, index) => String(index));
    assert.deepEqual(batchNames(names, 100).map((batch) => batch.length), [60, 10]);
  });

  it("keeps an empty list empty", () => {
    assert.deepEqual(batchNames([]), []);
  });
});

describe("the grid's library entries", () => {
  /** @param {Partial<import("../src/lib/photos.js").LibraryItem>} [item] @returns {import("../src/lib/photos.js").LibraryItem} */
  const libraryItem = (item) => ({
    hash: "0123456789abcdef01234567",
    kind: "image",
    name: "dunes.png",
    title: "Dunes",
    tags: ["desert"],
    size: 1000,
    added: at(7, 12),
    url: "/.carlos/media/0123456789abcdef01234567",
    ...item,
  });

  it("draws an image with its Pictures row's date and camera", () => {
    const rows = [photo("dunes.png", at(6, 9))];
    rows[0].camera = "Ultrawide";
    const entries = gridEntries([libraryItem()], rows);
    assert.equal(entries.length, 1);
    assert.equal(entries[0].kind, "image");
    assert.equal(entries[0].title, "Dunes");
    assert.deepEqual(entries[0].tags, ["desert"]);
    assert.equal(entries[0].takenAt, at(6, 9), "the photo row's date wins");
    assert.equal(entries[0].camera, "Ultrawide");
    assert.equal(entries[0].hash, "0123456789abcdef01234567");
  });

  it("draws a video with its duration and address, in the order a search ranked them", () => {
    const matches = [
      libraryItem({ hash: "89abcdef0123456789abcdef", kind: "video", name: "clip.mp4", title: "Golden clip", duration: 125000, added: at(7, 15) }),
      libraryItem(),
      libraryItem({ hash: "abcdef0123456789abcdef01", kind: "audio", name: "song.mp3", title: "Golden song" }),
    ];
    const entries = gridEntries(matches, []);
    assert.deepEqual(entries.map((entry) => entry.name), ["clip.mp4", "dunes.png"], "a sound is left out");
    assert.equal(entries[0].kind, "video");
    assert.equal(entries[0].duration, 125000);
    assert.equal(durationLabel(entries[0].duration), "2:05");
    assert.equal(entries[0].takenAt, at(7, 15));
  });

  it("writes a duration as minutes and seconds, and an hour from an hour on", () => {
    assert.equal(durationLabel(0), "0:00");
    assert.equal(durationLabel(84000), "1:24");
    assert.equal(durationLabel(3723000), "1:02:03");
  });
});

describe("a video's poster", () => {
  it("reads the hashes and data a library.thumbs answer gives", () => {
    const posters = posterMap({
      thumbs: [
        { hash: "89abcdef0123456789abcdef", data: "data:image/jpeg;base64,AAAA" },
        { hash: "", data: "data:image/jpeg;base64,BBBB" },
        { hash: "abcdef0123456789abcdef01", data: 12 },
        "nope",
      ],
    });
    assert.deepEqual([...posters.keys()], ["89abcdef0123456789abcdef"]);
    assert.equal(posters.get("89abcdef0123456789abcdef"), "data:image/jpeg;base64,AAAA");
  });

  it("has no posters for an empty or malformed answer", () => {
    assert.equal(posterMap({ thumbs: [] }).size, 0);
    assert.equal(posterMap(null).size, 0);
    assert.equal(posterMap({ thumbs: "nope" }).size, 0);
  });

  it("asks the library for a Pictures file by its path under the home", () => {
    assert.equal(picturePath("IMG_1.jpg"), "Pictures/IMG_1.jpg");
    assert.equal(picturePath("Screenshots/Screenshot 2026-12-14 10.44.02.png"), "Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png");
  });
});

describe("a media URL for the native player", () => {
  it("drops a status or convert query", () => {
    assert.equal(mediaUrlOf("/.carlos/media/abc?status"), "/.carlos/media/abc");
    assert.equal(mediaUrlOf("/.carlos/media/abc?convert"), "/.carlos/media/abc");
    assert.equal(mediaUrlOf("/.carlos/media/abc"), "/.carlos/media/abc");
  });
});
