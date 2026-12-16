import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  TITLE_CARD_COLORS,
  TITLE_CARD_MAX_LINES,
  titleCardColor,
  titleCardLayout,
  titleWords,
  wrapTitle,
} from "../src/lib/title-card.ts";

describe("title card", () => {
  it("chooses a colour deterministically from the film id, from the approved set", () => {
    const first = titleCardColor("Q1066714");
    assert.equal(titleCardColor("Q1066714"), first);
    assert.ok((TITLE_CARD_COLORS as readonly string[]).includes(first));
    const seen = new Set<string>();
    for (let index = 0; index < 40; index += 1) seen.add(titleCardColor("film-" + String(index)));
    assert.ok(seen.size > 1, "different ids can take different colours");
    for (const color of seen) assert.ok((TITLE_CARD_COLORS as readonly string[]).includes(color));
  });

  it("wraps without ever splitting a word, even when a word is wider than the line", () => {
    assert.deepEqual(wrapTitle("Extraordinary Gentlemen", 4), ["Extraordinary", "Gentlemen"]);
    assert.deepEqual(wrapTitle("Night of the Living Dead", 10), ["Night of", "the Living", "Dead"]);
    for (const line of wrapTitle("The Cabinet of Dr. Caligari", 8)) {
      assert.ok(!line.startsWith(" ") && !line.endsWith(" "));
    }
  });

  it("lays a title out in two to four lines, sized to fit, keeping every word whole", () => {
    for (const title of [
      "The Cabinet of Dr. Caligari",
      "Night of the Living Dead",
      "His Girl Friday",
      "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",
    ]) {
      const layout = titleCardLayout(title);
      assert.ok(layout.lines.length >= 2 && layout.lines.length <= TITLE_CARD_MAX_LINES, title);
      assert.ok(layout.fontSize >= 7 && layout.fontSize <= 24, title);
      assert.equal(layout.lines.join(" "), titleWords(title).join(" "));
      assert.equal(layout.longest, Math.max(...layout.lines.map((line) => line.length)));
    }
    const short = titleCardLayout("Cops");
    assert.deepEqual(short.lines, ["Cops"]);
    const words = new Set(titleWords("His Girl Friday"));
    for (const line of titleCardLayout("His Girl Friday").lines) {
      for (const word of line.split(" ")) assert.ok(words.has(word));
    }
  });

  it("sizes a small card down and uses the given width and height", () => {
    const large = titleCardLayout("The General", { width: 320, height: 474 });
    const small = titleCardLayout("The General", { width: 44, height: 64 });
    assert.ok(small.fontSize < large.fontSize);
  });
});
