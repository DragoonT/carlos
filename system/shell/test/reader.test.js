import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { READABILITY_SOURCE } from "../src/lib/readability-source.js";
import { paragraphsOf, parseReader, readableCode, readerCode, readingMinutes } from "../src/lib/reader.js";

describe("readability source", () => {
  it("holds Readability as a string", () => {
    assert.equal(typeof READABILITY_SOURCE, "string");
    assert.match(READABILITY_SOURCE, /function Readability/);
  });
});

describe("readerCode", () => {
  it("sources Readability once on the window and parses a document clone", () => {
    const code = readerCode();
    assert.equal(typeof code, "string");
    assert.match(code, /window\.__carlosReadability/);
    assert.ok(code.includes(READABILITY_SOURCE));
    assert.match(code, /function Readability/);
    assert.match(code, /new Readability\(document\.cloneNode\(true\)\)\.parse\(\)/);
    assert.match(code, /images/);
    assert.match(code, /JSON\.stringify/);
    assert.match(code, /return null/);
  });
});

describe("readableCode", () => {
  it("checks for an article element or more than 400 words in paragraphs", () => {
    const code = readableCode();
    assert.match(code, /querySelector\("article"\)/);
    assert.match(code, /querySelectorAll\("p"\)/);
    assert.match(code, /words>400/);
    assert.match(code, /"true"/);
    assert.match(code, /"false"/);
  });
});

describe("parseReader", () => {
  it("parses the first item of the executeScript answer", () => {
    const article = { title: "T", byline: "B", excerpt: "E", content: "<p>C</p>", textContent: "C", length: 1, siteName: "S", images: [] };
    assert.deepEqual(parseReader([JSON.stringify(article)]), article);
  });

  it("returns null for a non-article", () => {
    assert.equal(parseReader([null]), null);
    assert.equal(parseReader(["null"]), null);
    assert.equal(parseReader([""]), null);
    assert.equal(parseReader(null), null);
    assert.equal(parseReader([]), null);
  });

  it("returns null for an answer that is not an object", () => {
    assert.equal(parseReader(["[1,2]"]), null);
    assert.equal(parseReader(["not json"]), null);
  });
});

describe("readingMinutes", () => {
  it("is always at least one minute", () => {
    assert.equal(readingMinutes(""), 1);
    assert.equal(readingMinutes("one two three"), 1);
  });

  it("counts 200 words a minute rounded up", () => {
    /** @param {number} count @returns {string} */
    const words = (count) => Array.from({ length: count }, (_, i) => "w" + String(i)).join(" ");
    assert.equal(readingMinutes(words(200)), 1);
    assert.equal(readingMinutes(words(201)), 2);
    assert.equal(readingMinutes(words(400)), 2);
    assert.equal(readingMinutes(words(401)), 3);
  });
});

describe("paragraphsOf", () => {
  it("splits into trimmed non-empty paragraphs", () => {
    assert.deepEqual(paragraphsOf("  First line.\n\nSecond line.\n  \n\n Third line.  "), ["First line.", "Second line.", "Third line."]);
  });

  it("splits single newlines too and drops blank text", () => {
    assert.deepEqual(paragraphsOf("a\r\nb\n\n\n c "), ["a", "b", "c"]);
    assert.deepEqual(paragraphsOf("   \n\n  "), []);
  });
});
