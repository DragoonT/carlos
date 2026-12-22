import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFieldText } from "../src/attach/field-text.js";
import { fieldScript } from "../src/lib/frame.js";

/** @param {string} value @param {string} [type] */
const input = (value, type) => {
  const box = document.createElement("input");
  if (type !== undefined) box.type = type;
  box.value = value;
  document.body.append(box);
  return box;
};

/** @param {string} value */
const textarea = (value) => {
  const area = document.createElement("textarea");
  area.value = value;
  document.body.append(area);
  return area;
};

/** @returns {Promise<void>} */
const tick = () => new Promise((resolve) => setTimeout(resolve, 10));

/** @typedef {{ before?: string, selected?: string, after?: string, secret?: boolean, label?: string }} LineText */
/** @typedef {{ edit?: boolean, text?: LineText, [key: string]: unknown }} Line */

describe("readFieldText", () => {
  it("reads an input before and after the caret and its selection", () => {
    const box = input("Bom dia Ana");
    try {
      box.focus();
      box.setSelectionRange(7, 7);
      assert.deepEqual(readFieldText(box), { before: "Bom dia", selected: "", after: " Ana", secret: false, label: "" });
      box.setSelectionRange(4, 7);
      assert.deepEqual(readFieldText(box), { before: "Bom ", selected: "dia", after: " Ana", secret: false, label: "" });
    } finally {
      box.remove();
    }
  });

  it("reads the caret's line only in a textarea", () => {
    const area = textarea("um\ndois tres\nquatro");
    try {
      area.focus();
      area.setSelectionRange(8, 8);
      const text = readFieldText(area);
      assert.ok(text !== null);
      assert.equal(text.before, "dois ");
      assert.equal(text.after, "tres");
    } finally {
      area.remove();
    }
  });

  it("shows a password as dots and never its letters", () => {
    const box = input("segredo", "password");
    try {
      box.focus();
      box.setSelectionRange(7, 7);
      const text = readFieldText(box);
      assert.deepEqual(text, { before: "•••••••", selected: "", after: "", secret: true, label: "" });
      assert.equal(/[a-z]/i.test([text.before, text.selected, text.after, text.label].join("")), false);
      assert.equal(JSON.stringify(text).includes("segredo"), false);
    } finally {
      box.remove();
    }
  });

  it("reads a number input's value and a placeholder as the label", () => {
    const number = input("42", "number");
    const empty = input("");
    empty.setAttribute("placeholder", "Message");
    try {
      const fromNumber = readFieldText(number);
      assert.ok(fromNumber !== null);
      assert.equal(fromNumber.before, "42");
      const labeled = readFieldText(empty);
      assert.ok(labeled !== null);
      assert.equal(labeled.label, "Message");
    } finally {
      number.remove();
      empty.remove();
    }
  });

  it("reads a contenteditable div around the caret", () => {
    const div = document.createElement("div");
    div.setAttribute("contenteditable", "");
    div.textContent = "Oi Ana";
    document.body.append(div);
    try {
      div.focus();
      const node = div.firstChild;
      assert.ok(node !== null);
      const range = document.createRange();
      range.setStart(node, 2);
      range.collapse(true);
      const selection = document.getSelection();
      assert.ok(selection !== null);
      selection.removeAllRanges();
      selection.addRange(range);
      assert.deepEqual(readFieldText(div), { before: "Oi", selected: "", after: " Ana", secret: false, label: "" });
    } finally {
      div.remove();
    }
  });

  it("is null for a plain div", () => {
    const div = document.createElement("div");
    document.body.append(div);
    try {
      assert.equal(readFieldText(div), null);
    } finally {
      div.remove();
    }
  });
});

describe("the field script's text lines", () => {
  it("reports the focused field's text on focus and on input, once per change, with a password as dots", async () => {
    const frame = document.createElement("iframe");
    document.body.append(frame);
    const doc = frame.contentDocument;
    const win = /** @type {(Window & typeof globalThis) | null} */ (frame.contentWindow);
    if (doc === null || win === null) throw new Error("the frame has no document");
    const token = "tok-";
    const original = win.console.log;
    /** @type {string[]} */
    const logs = [];
    win.console.log = (...parts) => logs.push(parts.map(String).join(" "));
    /** @returns {Line[]} */
    const lines = () => logs.filter((line) => line.startsWith(token)).map((line) => JSON.parse(line.slice(token.length)));
    try {
      new win.Function(fieldScript(token))();
      const box = doc.createElement("input");
      box.value = "Bom";
      doc.body.append(box);
      box.focus();
      await tick();
      const edit = lines().find((value) => value.edit === true);
      assert.ok(edit !== undefined);
      assert.equal(edit.text?.before, "Bom");

      const before = logs.length;
      box.value = "Bom dia";
      box.setSelectionRange(7, 7);
      box.dispatchEvent(new win.Event("input", { bubbles: true }));
      await tick();
      const sent = lines().filter((value) => !("edit" in value));
      const last = sent[sent.length - 1];
      assert.ok(last !== undefined);
      assert.equal(last.text?.before, "Bom dia");
      assert.equal(logs.length, before + 1);

      box.dispatchEvent(new win.Event("input", { bubbles: true }));
      await tick();
      assert.equal(logs.length, before + 1);

      const passwordStart = logs.length;
      const password = doc.createElement("input");
      password.type = "password";
      doc.body.append(password);
      password.focus();
      password.value = "segredo";
      password.setSelectionRange(7, 7);
      password.dispatchEvent(new win.Event("input", { bubbles: true }));
      await tick();
      const passwordLines = /** @type {Line[]} */ (logs.slice(passwordStart).filter((line) => line.startsWith(token)).map((line) => JSON.parse(line.slice(token.length))));
      assert.ok(passwordLines.some((value) => "text" in value));
      for (const value of passwordLines) {
        if (!("text" in value)) continue;
        assert.equal(value.text?.secret, true);
        assert.equal(/[a-z]/i.test([value.text?.before, value.text?.selected, value.text?.after, value.text?.label].join("")), false);
        assert.equal(JSON.stringify(value.text).includes("segredo"), false);
      }
      const typed = passwordLines.filter((value) => !("edit" in value));
      assert.equal(typed[typed.length - 1]?.text?.before, "•••••••");
      password.remove();
      box.remove();
    } finally {
      win.console.log = original;
      frame.remove();
    }
  });
});
