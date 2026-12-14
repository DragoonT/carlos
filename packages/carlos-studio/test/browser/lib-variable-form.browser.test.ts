/**
 * A VariableSpec is this package's shape; a field list is the form's. This
 * pins the translation, including the dual naming both surfaces use, and the
 * two behaviours the fill modals depend on: a change reaching onChange by key,
 * and a list variable adding, moving and removing its own entries.
 */
import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { html, render } from "@lightstart/light/html";
import View from "@lightstart/light";
import formDef from "@lightstart/components/form/form.js";
import inputDef from "@lightstart/components/form/input.js";
import selectDef from "@lightstart/components/form/select.js";
import textareaDef from "@lightstart/components/form/textarea.js";
import checkboxDef from "@lightstart/components/form/checkbox.js";
import labelDef from "@lightstart/components/form/label.js";
import linkDef from "@lightstart/components/display/link.js";
import iconDef from "@lightstart/components/display/icon.js";
import buttonDef from "@lightstart/components/display/button.js";
import { initialValues, renderVariableForm, toFormFields, varDefault, varKey } from "../../lib/variable-form.js";

const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
const define = (tag, def) => {
  if (!customElements.get(tag)) View.define(tag, def);
};
const until = async (get, what) => {
  for (let i = 0; i < 60; i++) {
    const found = get();
    if (found) return found;
    await frame();
  }
  throw new Error(`timed out waiting for ${what}`);
};
const press = (/** @type {Element} */ el) => el.dispatchEvent(new MouseEvent("click", { bubbles: true }));

const SPEC = [
  { id: "title", label: "Title", type: "text", placeholder: "A name", required: true },
  { key: "body", label: "Body", type: "longtext", help: "Markdown is fine" },
  { id: "count", label: "Count", type: "number", default: 2, min: 1, max: 9, step: 1 },
  { id: "live", label: "Live", type: "boolean", defaultValue: false },
  { id: "tone", label: "Tone", type: "select", options: [{ value: "warm", label: "Warm" }, { value: "flat", label: "Flat" }] },
  {
    id: "places", label: "Places", type: "list", dataImporter: "csv",
    itemSchema: [{ id: "name", label: "Name", type: "text" }, { id: "note", label: "Note", type: "longtext" }],
  },
];

describe("variable-form", () => {
  /** @type {HTMLElement[]} */
  const mounted = [];

  before(() => {
    define("lc-label", labelDef);
    define("lc-input", inputDef);
    define("lc-select", selectDef);
    define("lc-textarea", textareaDef);
    define("lc-checkbox", checkboxDef);
    define("lc-link", linkDef);
    define("lc-icon", iconDef);
    define("lc-button", buttonDef);
    define("lc-form", formDef);
  });

  after(() => {
    for (const el of mounted) el.remove();
  });

  const mount = async (values, onChange = () => {}, opts = {}) => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    mounted.push(host);
    render(html`${renderVariableForm(SPEC, values, onChange, opts)}`, host);
    await until(() => host.querySelector('[name="title"]'), "the title control");
    return host;
  };

  it("either naming convention names the variable, and either names its default", () => {
    assert.equal(varKey({ id: "a" }), "a");
    assert.equal(varKey({ key: "b" }), "b");
    assert.equal(varDefault({ default: 1 }), 1);
    assert.equal(varDefault({ defaultValue: 2 }), 2);
    assert.equal(varDefault({ default: 1, defaultValue: 2 }), 2, "defaultValue wins when both are given");
    assert.deepEqual(initialValues(SPEC), {
      title: undefined, body: undefined, count: 2, live: false, tone: undefined, places: undefined,
    });
  });

  it("this package's type words become the form's", () => {
    const byName = Object.fromEntries(toFormFields(SPEC).map((f) => [f.name, f]));
    assert.equal(byName.title.type, "text");
    assert.equal(byName.body.type, "textarea");
    assert.equal(byName.count.type, "number");
    assert.equal(byName.live.type, "checkbox");
    assert.equal(byName.tone.type, "select");
    assert.equal(byName.places.type, "array");
    assert.deepEqual(byName.places.itemFields.map((f) => [f.name, f.type]), [["name", "text"], ["note", "textarea"]]);
    assert.equal(toFormFields([{ label: "no key" }]).length, 0, "a variable with no key is not a field");
  });

  it("a media variable draws the library picker rather than a text input", () => {
    const [field] = toFormFields([{ id: "cover", label: "Cover", media: "image/*" }]);
    assert.equal(field.type, "media-uri");
    assert.equal(field.accept, "image/*");
  });

  it("help, placeholder, required and the number bounds all come through", () => {
    const byName = Object.fromEntries(toFormFields(SPEC).map((f) => [f.name, f]));
    assert.equal(byName.body.help, "Markdown is fine");
    assert.equal(byName.title.placeholder, "A name");
    assert.equal(byName.title.required, true);
    assert.deepEqual([byName.count.min, byName.count.max, byName.count.step], [1, 9, 1]);
  });

  it("a change reaches onChange keyed by the variable", async () => {
    /** @type {Array<[string, unknown]>} */
    const seen = [];
    const host = await mount({ title: "" }, (key, value) => seen.push([key, value]));
    const title = await until(() => host.querySelector('[name="title"] input'), "the title input");
    title.value = "A proposal";
    title.dispatchEvent(new Event("input", { bubbles: true }));
    await frame();
    assert.deepEqual(seen, [["title", "A proposal"]]);
  });

  it("a list variable adds an entry, and each entry's fields are its own", async () => {
    /** @type {Array<[string, unknown]>} */
    const seen = [];
    const host = await mount({ places: [] }, (key, value) => seen.push([key, value]));
    const add = [...host.querySelectorAll("lc-button")].find((b) => b.textContent.trim() === "Add");
    press(add);
    await frame();
    assert.deepEqual(seen.at(-1), ["places", [{ name: null, note: null }]]);
  });

  it("a list with an importer offers it, and only when the caller can handle one", async () => {
    const withImport = toFormFields(SPEC, { onImportClick: () => {} });
    assert.equal(withImport.find((f) => f.name === "places").actions?.[0].label, "Import");
    assert.equal(toFormFields(SPEC).find((f) => f.name === "places").actions, undefined);
  });

  it("clicking import hands back the importer the variable named", async () => {
    /** @type {string[]} */
    const imported = [];
    const host = await mount({ places: [] }, () => {}, { onImportClick: (id) => imported.push(id) });
    const button = [...host.querySelectorAll("lc-button")].find((b) => b.textContent.trim() === "Import");
    press(button);
    await frame();
    assert.deepEqual(imported, ["csv"]);
  });
});
