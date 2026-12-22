import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fieldAttrs, readCode, readWhole, typeInto } from "../src/attach/type.js";
import { fieldScript } from "../src/lib/frame.js";

const KEY_CODES = {
  Backspace: 8, Tab: 9, Enter: 13, Escape: 27,
  PageUp: 33, PageDown: 34, End: 35, Home: 36,
  ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40,
  Insert: 45, Delete: 46,
  F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117,
  F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123,
};

/**
 * @param {Element} target
 * @param {string[]} types
 */
const record = (target, types) => {
  /** @type {KeyboardEvent[]} */
  const events = [];
  for (const type of types) target.addEventListener(type, (event) => events.push(/** @type {KeyboardEvent} */ (event)));
  return events;
};

/** @param {string} [value] */
const textInput = (value = "") => {
  const box = document.createElement("input");
  box.value = value;
  document.body.append(box);
  box.focus();
  return box;
};

/** @param {string} [value] */
const textArea = (value = "") => {
  const area = document.createElement("textarea");
  area.value = value;
  document.body.append(area);
  area.focus();
  return area;
};

describe("typeInto sends every PC key", () => {
  it("sends every KeyName with its key, code, keyCode and modifiers", () => {
    const box = textInput();
    try {
      for (const [name, keyCode] of Object.entries(KEY_CODES)) {
        const events = record(box, ["keydown", "keyup"]);
        assert.equal(typeInto({ key: /** @type {import("../src/lib/keyboard.js").KeyName} */ (name) }), true, name);
        assert.equal(events.length, 2, name);
        const [down, up] = events;
        assert.equal(down?.type, "keydown", name);
        assert.equal(up?.type, "keyup", name);
        assert.equal(down?.key, name, name);
        assert.equal(down?.code, name, name);
        assert.equal(down?.keyCode, keyCode, name);
        assert.equal(down?.which, keyCode, name);
        assert.equal(up?.keyCode, keyCode, name);
        assert.equal(down?.ctrlKey, false, name);
        assert.equal(down?.altKey, false, name);
        assert.equal(down?.shiftKey, false, name);
        assert.equal(down?.metaKey, false, name);
      }
      const events = record(box, ["keydown", "keyup"]);
      typeInto({ key: "F5", ctrl: true, alt: true, shift: true, meta: true });
      const [down] = events;
      assert.equal(down?.key, "F5");
      assert.equal(down?.ctrlKey, true);
      assert.equal(down?.altKey, true);
      assert.equal(down?.shiftKey, true);
      assert.equal(down?.metaKey, true);
    } finally {
      box.remove();
    }
  });

  it("sends a chord's US layout code and key code, inserting only without Ctrl, Alt or Meta", () => {
    const box = textInput();
    try {
      const events = record(box, ["keydown", "keyup", "beforeinput", "input"]);
      typeInto({ chord: "c", ctrl: true });
      assert.equal(box.value, "");
      assert.equal(events.length, 2);
      assert.equal(events[0]?.key, "c");
      assert.equal(events[0]?.code, "KeyC");
      assert.equal(events[0]?.keyCode, 67);
      assert.equal(events[0]?.which, 67);
      assert.equal(events[0]?.ctrlKey, true);
      assert.equal(events[1]?.type, "keyup");

      const number = record(box, ["keydown", "keyup"]);
      typeInto({ chord: "1", alt: true });
      assert.equal(box.value, "");
      assert.equal(number[0]?.code, "Digit1");
      assert.equal(number[0]?.keyCode, 49);
      assert.equal(number[0]?.altKey, true);

      const equal = record(box, ["keydown", "keyup"]);
      typeInto({ chord: "=", meta: true });
      assert.equal(box.value, "");
      assert.equal(equal[0]?.code, "Equal");
      assert.equal(equal[0]?.keyCode, 187);
      assert.equal(equal[0]?.metaKey, true);

      const shifted = record(box, ["keydown", "keyup"]);
      typeInto({ chord: "A", shift: true });
      assert.equal(box.value, "A");
      assert.equal(shifted[0]?.code, "KeyA");
      assert.equal(shifted[0]?.keyCode, 65);
      assert.equal(shifted[0]?.shiftKey, true);
    } finally {
      box.remove();
    }
  });

  it("inserts Tab only in a textarea and editable element, and deletes forward with Delete", () => {
    const box = textInput("ab");
    box.setSelectionRange(1, 1);
    typeInto({ key: "Tab" });
    assert.equal(box.value, "ab");
    typeInto({ key: "Delete" });
    assert.equal(box.value, "a");
    box.remove();

    const area = textArea("ab");
    area.setSelectionRange(1, 1);
    typeInto({ key: "Tab" });
    assert.equal(area.value, "a\tb");
    area.setSelectionRange(1, 1);
    typeInto({ key: "Delete" });
    assert.equal(area.value, "ab");
    area.setSelectionRange(0, 0);
    typeInto({ key: "Delete" });
    assert.equal(area.value, "b");
    area.remove();
  });

  it("moves by word with Ctrl and extends the selection with Shift", () => {
    const box = textInput("foo bar");
    box.setSelectionRange(7, 7);
    typeInto({ key: "ArrowLeft", ctrl: true });
    assert.equal(box.selectionStart, 4);
    typeInto({ key: "ArrowRight", ctrl: true });
    assert.equal(box.selectionStart, 7);
    box.setSelectionRange(4, 4);
    typeInto({ key: "ArrowLeft" });
    assert.equal(box.selectionStart, 3);
    typeInto({ key: "ArrowRight", shift: true });
    assert.deepEqual([box.selectionStart, box.selectionEnd], [3, 4]);
    typeInto({ key: "ArrowRight", shift: true });
    assert.deepEqual([box.selectionStart, box.selectionEnd], [3, 5]);
    box.remove();
  });

  it("moves a textarea's caret by line, Home and End, and leaves a one-line input on Up and Down", () => {
    const area = textArea("abc\ndefgh");
    area.setSelectionRange(5, 5);
    typeInto({ key: "ArrowUp" });
    assert.equal(area.selectionStart, 1);
    typeInto({ key: "ArrowDown" });
    assert.equal(area.selectionStart, 5);
    area.setSelectionRange(6, 6);
    typeInto({ key: "Home" });
    assert.equal(area.selectionStart, 4);
    typeInto({ key: "End" });
    assert.equal(area.selectionStart, 9);
    area.setSelectionRange(6, 6);
    typeInto({ key: "Home", ctrl: true });
    assert.equal(area.selectionStart, 0);
    typeInto({ key: "End", ctrl: true });
    assert.equal(area.selectionStart, 9);
    area.setSelectionRange(2, 2);
    typeInto({ key: "PageDown" });
    assert.equal(area.selectionStart, 2);
    typeInto({ key: "PageUp" });
    assert.equal(area.selectionStart, 2);
    typeInto({ key: "Escape" });
    assert.equal(area.selectionStart, 2);
    area.remove();

    const box = textInput("abcd");
    box.setSelectionRange(2, 2);
    typeInto({ key: "ArrowUp" });
    assert.equal(box.selectionStart, 2);
    typeInto({ key: "ArrowDown" });
    assert.equal(box.selectionStart, 2);
    box.remove();
  });

  it("lets a page that cancels keydown handle the key, and still sends keyup", () => {
    const box = textInput();
    try {
      /** @type {string[]} */
      const seen = [];
      box.addEventListener("keydown", (event) => {
        seen.push("down:" + event.key);
        event.preventDefault();
      });
      box.addEventListener("keyup", (event) => seen.push("up:" + event.key));
      assert.equal(typeInto({ key: "Escape" }), true);
      assert.deepEqual(seen, ["down:Escape", "up:Escape"]);
      assert.equal(typeInto({ chord: "c", ctrl: true }), true);
      assert.deepEqual(seen, ["down:Escape", "up:Escape", "down:c", "up:c"]);
    } finally {
      box.remove();
    }
  });

  it("reads data-keyboard in fieldAttrs and in a frame's field script", async () => {
    const box = textInput();
    box.setAttribute("data-keyboard", "terminal");
    assert.equal(fieldAttrs(box).keyboard, "terminal");
    box.remove();

    const frame = document.createElement("iframe");
    document.body.append(frame);
    try {
      const doc = frame.contentDocument;
      const win = /** @type {(Window & typeof globalThis) | null} */ (frame.contentWindow);
      if (doc === null || win === null) throw new Error("the frame has no document");
      /** @type {string[]} */
      const logs = [];
      win.console.log = (...parts) => logs.push(parts.map(String).join(" "));
      new win.Function(fieldScript("tok"))();
      const area = doc.createElement("textarea");
      area.setAttribute("data-keyboard", "terminal");
      doc.body.append(area);
      area.focus();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const edit = logs
        .filter((line) => line.startsWith("tok"))
        .map((line) => JSON.parse(line.slice(3)))
        .find((value) => value.edit === true);
      assert.equal(edit?.field?.keyboard, "terminal");
    } finally {
      frame.remove();
    }
  });
});

describe("replacing", () => {
  it("replaces text before the caret in an input as one beforeinput and input", () => {
    const box = textInput("Bom dai");
    try {
      box.setSelectionRange(7, 7);
      const events = record(box, ["keydown", "beforeinput", "input"]);
      assert.equal(typeInto({ text: "dia", replace: 3 }), true);
      assert.equal(box.value, "Bom dia");
      assert.equal(box.selectionStart, 7);
      assert.equal(events.length, 2);
      assert.equal(events.filter((event) => event.type === "beforeinput").length, 1);
      assert.equal(events.filter((event) => event.type === "input").length, 1);
      for (const event of events) {
        const input = /** @type {InputEvent} */ (/** @type {unknown} */ (event));
        assert.equal(input.inputType, "insertReplacementText");
        assert.equal(input.data, "dia");
      }
    } finally {
      box.remove();
    }
  });

  it("replaces text before the caret in a text area", () => {
    const area = textArea("um dois tres");
    try {
      area.setSelectionRange(7, 7);
      assert.equal(typeInto({ text: "DOIS", replace: 4 }), true);
      assert.equal(area.value, "um DOIS tres");
      assert.equal(area.selectionStart, 7);
    } finally {
      area.remove();
    }
  });

  it("replaces no more than what is before the caret", () => {
    const box = textInput("ab");
    try {
      box.setSelectionRange(2, 2);
      assert.equal(typeInto({ text: "x", replace: 9 }), true);
      assert.equal(box.value, "x");
    } finally {
      box.remove();
    }
  });

  it("replaces the whole value with all", () => {
    const box = textInput("velho texto");
    try {
      assert.equal(typeInto({ text: "Tudo novo", replace: "all" }), true);
      assert.equal(box.value, "Tudo novo");
    } finally {
      box.remove();
    }
  });

  it("replaces text in an email input with no selection", () => {
    const box = document.createElement("input");
    box.type = "email";
    box.value = "ana@exmaple";
    document.body.append(box);
    box.focus();
    try {
      assert.equal(typeInto({ text: "example", replace: 7 }), true);
      assert.equal(box.value, "ana@example");
      assert.equal(typeInto({ text: "outro@example.com", replace: "all" }), true);
      assert.equal(box.value, "outro@example.com");
    } finally {
      box.remove();
    }
  });

  it("replaces text in a contenteditable element", () => {
    const editable = document.createElement("div");
    editable.contentEditable = "true";
    document.body.append(editable);
    editable.textContent = "Oi Ana";
    editable.focus();
    try {
      const selection = /** @type {Selection} */ (editable.ownerDocument.getSelection());
      const range = editable.ownerDocument.createRange();
      range.selectNodeContents(editable);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      assert.equal(typeInto({ text: "Bia", replace: 3 }), true);
      assert.equal(editable.textContent, "Oi Bia");
      assert.equal(typeInto({ text: "Tchau", replace: "all" }), true);
      assert.equal(editable.textContent, "Tchau");
    } finally {
      editable.remove();
    }
  });

  it("selects what a cancelled replacement would replace", () => {
    const box = textInput("Bom dai");
    try {
      box.setSelectionRange(7, 7);
      box.addEventListener("beforeinput", (event) => event.preventDefault());
      assert.equal(typeInto({ text: "dia", replace: 3 }), true);
      assert.equal(box.value, "Bom dai");
      assert.deepEqual([box.selectionStart, box.selectionEnd], [4, 7]);
    } finally {
      box.remove();
    }
  });

  it("stops selecting backwards once an emoji has counted for both of its units", () => {
    const editable = document.createElement("div");
    editable.contentEditable = "true";
    document.body.append(editable);
    editable.textContent = "ab Oi 👍";
    editable.focus();
    try {
      const selection = /** @type {Selection} */ (editable.ownerDocument.getSelection());
      const range = editable.ownerDocument.createRange();
      range.selectNodeContents(editable);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      assert.equal(typeInto({ text: "X", replace: 5 }), true);
      assert.equal(editable.textContent, "ab X");
    } finally {
      editable.remove();
    }
  });

  it("treats a replace of 0 as a plain one-character insert", () => {
    const box = textInput();
    try {
      const events = record(box, ["keydown", "beforeinput", "input"]);
      assert.equal(typeInto({ text: "a", replace: 0 }), true);
      assert.equal(box.value, "a");
      assert.equal(events.filter((event) => event.type === "keydown").length, 1);
      const input = /** @type {InputEvent} */ (/** @type {unknown} */ (events.find((event) => event.type === "input")));
      assert.equal(input.inputType, "insertText");
    } finally {
      box.remove();
    }
  });
});

describe("reading the whole text", () => {
  it("reads an input's whole value", () => {
    const box = textInput("Oi Ana");
    try {
      assert.equal(readWhole(100), "Oi Ana");
    } finally {
      box.remove();
    }
  });

  it("reads a textarea's whole value with its line break", () => {
    const area = textArea("um\ndois");
    try {
      assert.equal(readWhole(100), "um\ndois");
    } finally {
      area.remove();
    }
  });

  it("reads a password input as false", () => {
    const box = document.createElement("input");
    box.type = "password";
    box.value = "segredo";
    document.body.append(box);
    box.focus();
    try {
      assert.equal(readWhole(100), false);
    } finally {
      box.remove();
    }
  });

  it("reads a contenteditable element's lines joined by a line break", () => {
    const editable = document.createElement("div");
    editable.contentEditable = "true";
    const first = document.createElement("div");
    first.textContent = "um";
    const second = document.createElement("div");
    second.textContent = "dois";
    editable.append(first, second);
    document.body.append(editable);
    editable.focus();
    try {
      assert.equal(readWhole(100), "um\ndois");
    } finally {
      editable.remove();
    }
  });

  it("gives one character past max when the text is longer", () => {
    const box = textInput("abcdefgh");
    try {
      const text = readWhole(5);
      assert.equal(typeof text, "string");
      assert.equal(/** @type {string} */ (text).length, 6);
    } finally {
      box.remove();
    }
  });

  it("gives false with no field focused and no fallback", () => {
    /** @type {HTMLElement | null} */ (document.activeElement instanceof HTMLElement ? document.activeElement : null)?.blur();
    assert.equal(readWhole(100), false);
  });

  it("reads the fallback field when the focus is not on a field", () => {
    const box = document.createElement("input");
    box.value = "guardado";
    const button = document.createElement("button");
    document.body.append(box, button);
    button.focus();
    try {
      assert.equal(readWhole(100, box), "guardado");
    } finally {
      box.remove();
      button.remove();
    }
  });

  it("evaluates readCode to the same answer as readWhole", () => {
    const box = document.createElement("input");
    box.value = "abcdefgh";
    box.setAttribute("data-carlos-field", "");
    document.body.append(box);
    box.focus();
    try {
      const fromCode = /** @type {string | false} */ ((0, eval)(readCode(5)));
      assert.equal(fromCode, readWhole(5, box));
      assert.equal(fromCode, "abcdef");
    } finally {
      box.remove();
    }
  });
});
