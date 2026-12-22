import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { boxAt, boardOf, extraRowOf, keyOf, nearestBox, popupOver, previewOver } from "../src/lib/keyboard-board.js";
import { DEFAULT_LAYOUT } from "../src/lib/keyboard-layout.js";
import { EMOJI } from "../src/lib/keyboard.js";

/** @import { BoardSpec, Key, Row } from "../src/lib/keyboard-board.js" */

/** @param {Partial<BoardSpec>} [overrides] @returns {BoardSpec} */
const board = (overrides = {}) => /** @type {BoardSpec} */ ({
  layer: "letters",
  shift: "off",
  layout: DEFAULT_LAYOUT,
  enter: "enter",
  padKey: ".",
  sideKey: ",",
  ...overrides,
});

/** @param {ReadonlyArray<Row>} rows @param {string} id @returns {Key} */
const found = (rows, id) => {
  const key = keyOf(rows, id);
  if (key === null) throw new Error("missing key " + id);
  return key;
};

describe("letters", () => {
  it("has four rows of ten, nine, nine and five keys with the second inset", () => {
    const rows = boardOf(board());
    assert.equal(rows.length, 4);
    assert.deepEqual(rows.map((row) => row.keys.length), [10, 9, 9, 5]);
    assert.deepEqual(rows.map((row) => row.inset), [false, true, false, false]);
  });

  it("orders the third row from shift to Backspace", () => {
    const rows = boardOf(board());
    assert.deepEqual(rows[2].keys.map((key) => key.id), [
      "action:shift", "char:z", "char:x", "char:c", "char:v", "char:b", "char:n", "char:m", "action:backspace",
    ]);
  });

  it("orders the bottom row from the layer key to Enter", () => {
    const rows = boardOf(board());
    assert.deepEqual(rows[3].keys.map((key) => key.id), [
      "action:layer", "char:,", "action:space", "char:.", "action:enter",
    ]);
    assert.equal(rows[3].keys[0].text, "&123");
    assert.equal(rows[3].keys[1].base, ",");
    assert.equal(rows[3].keys[1].char, ",");
    assert.equal(rows[3].keys[2].word, "keyboard.space");
  });

  it("puts second options on the letter rows and long-press options first", () => {
    const rows = boardOf(board());
    assert.equal(rows[0].keys.map((key) => key.hint).join(""), "1234567890");
    assert.equal(rows[1].keys.map((key) => key.hint).join(""), "@#$%&-+()");
    assert.equal(rows[2].keys.map((key) => key.hint).join(""), "*\"':;!?");
    const q = found(rows, "char:q");
    assert.equal(q.variants[0], "1");
    assert.equal(q.preselect, "1");
    assert.deepEqual(found(rows, "char:e").variants, ["3", "é", "è", "ê", "ë"]);
    const z = found(rows, "char:z");
    assert.equal(z.hint, "*");
    assert.equal(z.preselect, "*");
    const a = found(rows, "char:a");
    assert.deepEqual(a.variants, ["@", "á", "à", "â", "ã", "ä", "ª"]);
    assert.equal(a.preselect, "@");
    assert.deepEqual(rows[3].keys.map((key) => key.hint), ["", "", "", "", ""]);
  });

  it("keeps the sign first on a capital's variants when shift is once", () => {
    const once = boardOf(board({ shift: "once" }));
    const a = found(once, "char:a");
    assert.equal(a.char, "A");
    assert.deepEqual(a.variants, ["@", "Á", "À", "Â", "Ã", "Ä", "ª"]);
  });

  it("uppercases the letters and their variants when shift is on", () => {
    const once = boardOf(board({ shift: "once" }));
    const q = found(once, "char:q");
    assert.equal(q.char, "Q");
    assert.equal(q.text, "Q");
    assert.equal(found(once, "action:shift").state, "once");
    assert.deepEqual(found(once, "char:e").variants, ["3", "É", "È", "Ê", "Ë"]);
    const lock = boardOf(board({ shift: "lock" }));
    assert.equal(found(lock, "action:shift").state, "lock");
  });

  it("draws the side key asked for", () => {
    const rows = boardOf(board({ sideKey: "@" }));
    const key = found(rows, "char:@");
    assert.equal(key.base, "@");
    assert.equal(key.char, "@");
  });

  it("leaves a ten-key second row without inset", () => {
    const layout = { ...DEFAULT_LAYOUT, letters: ["qwertyuiop", "asdfghjklç", "zxcvbnm"] };
    const rows = boardOf(board({ layout }));
    assert.equal(rows[1].keys.length, 10);
    assert.equal(rows[1].inset, false);
  });
});

describe("symbols", () => {
  it("leads with the second symbols page and puts the emoji key in the bottom row", () => {
    const rows = boardOf(board({ layer: "symbols" }));
    const lead = rows[2].keys[0];
    assert.equal(lead.id, "action:symbols2");
    assert.equal(lead.text, "=\\<");
    assert.equal(lead.label, "keyboard.aria.symbolsMore");
    assert.deepEqual(rows[3].keys.map((key) => key.id), [
      "action:layer", "action:emoji", "action:space", "char:.", "action:enter",
    ]);
    assert.equal(rows[3].keys[0].text, "abc");
    for (const row of rows) for (const key of row.keys) assert.equal(key.hint, "");
    assert.deepEqual(found(rows, "char:-").variants, ["–", "—"]);
  });

  it("leads the second symbols page back to the first", () => {
    const rows = boardOf(board({ layer: "symbols2" }));
    const lead = rows[2].keys[0];
    assert.equal(lead.id, "action:symbols");
    assert.equal(lead.text, "&123");
    assert.equal(lead.label, "keyboard.aria.symbolsFirst");
  });
});

describe("pad", () => {
  it("draws three digit rows and the layer, beside zero, zero, Backspace and Enter row", () => {
    const rows = boardOf(board({ layer: "pad", padKey: "." }));
    assert.deepEqual(rows.map((row) => row.keys.length), [3, 3, 3, 5]);
    assert.deepEqual(rows[3].keys.map((key) => key.id), [
      "action:layer", "char:.", "char:0", "action:backspace", "action:enter",
    ]);
    for (const row of rows.slice(0, 3)) for (const key of row.keys) assert.equal(key.set, "pad");
    assert.equal(found(rows, "char:0").set, "pad");
    assert.equal(found(rows, "char:.").set, "pad");
    assert.equal(found(rows, "action:enter").set, "");
  });

  it("draws a blank beside zero for a PIN", () => {
    const rows = boardOf(board({ layer: "pad", padKey: "" }));
    const beside = rows[3].keys[1];
    assert.equal(beside.id, "blank");
    assert.equal(beside.blank, true);
    assert.equal(beside.set, "pad");
    assert.equal(beside.char, null);
    assert.equal(beside.action, null);
  });

  it("draws the plus beside zero for a phone number", () => {
    const rows = boardOf(board({ layer: "pad", padKey: "+" }));
    const beside = rows[3].keys[1];
    assert.equal(beside.id, "char:+");
    assert.equal(beside.char, "+");
  });
});

describe("emoji", () => {
  it("draws the four EMOJI rows and the layer, space, Backspace and Enter row", () => {
    const rows = boardOf(board({ layer: "emoji" }));
    assert.equal(rows.length, 5);
    for (let index = 0; index < 4; index += 1) {
      assert.equal(rows[index].keys.length, 8);
      assert.deepEqual(rows[index].keys.map((key) => key.char), EMOJI[index]);
      for (const key of rows[index].keys) assert.equal(key.set, "emoji");
    }
    assert.deepEqual(rows[4].keys.map((key) => key.id), [
      "action:layer", "action:space", "action:backspace", "action:enter",
    ]);
  });
});

describe("more", () => {
  it("draws three rows of six named keys and the bottom row", () => {
    const rows = boardOf(board({ layer: "more" }));
    assert.equal(rows.length, 4);
    for (let index = 0; index < 3; index += 1) {
      assert.equal(rows[index].keys.length, 6);
      for (const key of rows[index].keys) assert.equal(key.set, "more");
    }
    const home = rows[0].keys[0];
    assert.equal(home.id, "action:key:Home");
    assert.equal(home.text, "Home");
    assert.equal(home.label, "keyboard.aria.home");
    const f7 = found(rows, "action:key:F7");
    assert.equal(f7.name, "F7");
    assert.equal(f7.label, "");
    assert.deepEqual(rows[3].keys.map((key) => key.id), [
      "action:letters", "action:symbols", "action:space", "action:enter",
    ]);
  });
});

describe("Enter", () => {
  it("draws the return mark for a plain Enter", () => {
    const enter = found(boardOf(board()), "action:enter");
    assert.equal(enter.icon, "os-enter");
    assert.equal(enter.word, "");
    assert.equal(enter.label, "keyboard.enter.enter");
    assert.equal(enter.enter, "enter");
  });

  it("draws the hint's word when it has one", () => {
    const enter = found(boardOf(board({ enter: "search" })), "action:enter");
    assert.equal(enter.icon, "");
    assert.equal(enter.word, "keyboard.enter.search");
    assert.equal(enter.label, "keyboard.enter.search");
  });
});

describe("repeat", () => {
  it("repeats only Backspace on the letters board", () => {
    const rows = boardOf(board());
    const repeating = rows.flatMap((row) => row.keys).filter((key) => key.repeat).map((key) => key.id);
    assert.deepEqual(repeating, ["action:backspace"]);
  });

  it("repeats only the four arrows on the extra row", () => {
    const repeating = extraRowOf({ ctrl: "off", alt: "off" }).filter((key) => key.repeat).map((key) => key.id);
    assert.deepEqual(repeating, [
      "action:key:ArrowLeft", "action:key:ArrowDown", "action:key:ArrowUp", "action:key:ArrowRight",
    ]);
  });
});

describe("extraRowOf", () => {
  it("lists the nine keys in order with the modifiers' states", () => {
    const keys = extraRowOf({ ctrl: "once", alt: "lock" });
    assert.deepEqual(keys.map((key) => key.id), [
      "action:key:Escape", "action:key:Tab", "action:ctrl", "action:alt",
      "action:key:ArrowLeft", "action:key:ArrowDown", "action:key:ArrowUp", "action:key:ArrowRight",
      "action:more",
    ]);
    assert.equal(keys[2].state, "once");
    assert.equal(keys[3].state, "lock");
    for (const key of keys) {
      assert.equal(key.set, "extra");
      assert.equal(key.tone, "plain");
    }
  });

  it("has no states with both modifiers off", () => {
    const keys = extraRowOf({ ctrl: "off", alt: "off" });
    assert.equal(keys[2].state, "");
    assert.equal(keys[3].state, "");
  });
});

describe("keyOf", () => {
  it("finds a key by id and answers null for an unknown id", () => {
    const rows = boardOf(board());
    assert.equal(found(rows, "char:a").id, "char:a");
    assert.equal(keyOf(rows, "char:nope"), null);
  });
});

describe("nearestBox", () => {
  const boxes = [
    { id: "a", left: 0, top: 0, right: 10, bottom: 10 },
    { id: "b", left: 20, top: 0, right: 30, bottom: 10 },
  ];

  it("finds the box containing the point", () => {
    assert.equal(nearestBox(boxes, 5, 5), "a");
  });

  it("finds the nearer box in a gap and breaks ties by order", () => {
    assert.equal(nearestBox(boxes, 18, 5), "b");
    assert.equal(nearestBox(boxes, 15, 5), "a");
  });

  it("gives a point left of the first box to the first box", () => {
    assert.equal(nearestBox(boxes, -5, 5), "a");
  });

  it("answers null when there are no boxes", () => {
    assert.equal(nearestBox([], 5, 5), null);
  });
});

describe("boxAt", () => {
  const boxes = [
    { id: "a", left: 0, top: 0, right: 10, bottom: 10 },
    { id: "b", left: 20, top: 0, right: 30, bottom: 10 },
  ];

  it("finds a box inside and on its edges, and null outside", () => {
    assert.equal(boxAt(boxes, 5, 5), "a");
    assert.equal(boxAt(boxes, 0, 0), "a");
    assert.equal(boxAt(boxes, 10, 10), "a");
    assert.equal(boxAt(boxes, 20, 10), "b");
    assert.equal(boxAt(boxes, 15, 5), null);
    assert.equal(boxAt(boxes, -1, 5), null);
  });
});

describe("previewOver and popupOver", () => {
  const host = { left: 0, top: 0, right: 400, bottom: 300 };

  it("places the preview and alternates over a key in the middle", () => {
    const key = { left: 100, top: 50, right: 150, bottom: 100 };
    assert.deepEqual(previewOver(key, host), { left: 93, width: 64, bottom: 256 });
    assert.deepEqual(popupOver(key, host, 3), { left: 125, bottom: 256 });
  });

  it("keeps the alternates inside the host at the left edge", () => {
    const key = { left: 0, top: 50, right: 50, bottom: 100 };
    assert.deepEqual(previewOver(key, host), { left: -7, width: 64, bottom: 256 });
    assert.deepEqual(popupOver(key, host, 3), { left: 72, bottom: 256 });
  });

  it("keeps the alternates inside the host at the right edge", () => {
    const key = { left: 350, top: 50, right: 400, bottom: 100 };
    assert.deepEqual(previewOver(key, host), { left: 343, width: 64, bottom: 256 });
    assert.deepEqual(popupOver(key, host, 3), { left: 328, bottom: 256 });
  });
});

describe("the key shape", () => {
  it("gives every key of every layer and the extra row every field", () => {
    const fields = [
      "action", "base", "blank", "char", "enter", "hint", "icon", "id", "label", "name",
      "preselect", "repeat", "set", "state", "text", "tone", "variants", "word",
    ];
    /** @type {Key[]} */
    const keys = [];
    for (const layer of /** @type {const} */ (["letters", "symbols", "symbols2", "pad", "emoji", "more"])) for (const row of boardOf(board({ layer }))) keys.push(...row.keys);
    for (const row of boardOf(board({ layer: "pad", padKey: "" }))) keys.push(...row.keys);
    keys.push(...extraRowOf({ ctrl: "off", alt: "off" }));
    for (const key of keys) assert.deepEqual(Object.keys(key).sort(), fields, key.id);
  });
});
