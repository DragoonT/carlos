// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { coerceFieldValue, formFieldFor, formFieldsFor, sharedFields, sharedValues } from "../lib/props-form.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const textClip = /** @type {any} */ ({ id: "t", type: "text", start: 0, duration: 1 });
const imageClip = /** @type {any} */ ({ id: "i", type: "image", start: 0, duration: 1 });

{
  const __t = "formFieldFor: the plain types map to the form's own controls";

  eq(__t + " #1", String(formFieldFor({ key: "fontSize", label: "Size", type: "number", min: 8, step: 1 }, textClip).type), String("number"));
  eq(__t + " #2", String(formFieldFor({ key: "fontSize", label: "Size", type: "number", min: 8, step: 1 }, textClip).min), String(8));
  eq(__t + " #3", __json(formFieldFor({ key: "align", label: "Align", type: "select", options: [{ value: "l", label: "Left" }] }, textClip).options), __json([{ value: "l", label: "Left" }]));
  eq(__t + " #4", __json(formFieldFor({ key: "loop", label: "Loop", type: "boolean", help: "Repeat" }, imageClip)), __json({ name: "loop", label: "Loop", type: "checkbox", checkboxLabel: "Loop", help: "Repeat" }));
  eq(__t + " #5", String(formFieldFor({ key: "name", label: "Name", type: "mystery" }, textClip).type), String("text"));

}

{
  const __t = "formFieldFor: the text clip's body is the markup control, any other long text a textarea";

  eq(__t + " #1", String(formFieldFor({ key: "text", label: "Text", type: "longtext" }, textClip).cmsType), String("clip-markup"));
  eq(__t + " #2", String(formFieldFor({ key: "text", label: "Text", type: "longtext" }, imageClip).type), String("textarea"));
  eq(__t + " #3", String(formFieldFor({ key: "notes", label: "Notes", type: "longtext" }, textClip).type), String("textarea"));

}

{
  const __t = "formFieldFor: files and widgets are the editor's registered controls";

  const file = formFieldFor({ key: "src", label: "Image", type: "file" }, imageClip);
  eq(__t + " #1", String(file.cmsType), String("clip-file"));
  eq(__t + " #2", String(file.accept), String("image/*"));
  eq(__t + " #3", String(formFieldFor({ key: "src", label: "Sound", type: "file", accept: "audio/*" }, imageClip).accept), String("audio/*"));
  for (const type of ["color", "gradient", "pan", "font", "weight", "icon"])
    eq(__t + " #4", String(formFieldFor({ key: type, label: type, type }, textClip).cmsType), String(`clip-${type}`));

}

{
  const __t = "formFieldsFor: the layout keys belong to the Layout panel";

  const fields = formFieldsFor([
    { key: "text", label: "Text", type: "longtext" },
    { key: "box.x", label: "X", type: "number" },
    { key: "opacity", label: "Opacity", type: "number" },
    { key: "color", label: "Colour", type: "color" },
  ], textClip);
  eq(__t + " #1", __json(fields.map((f) => f.name)), __json(["text", "color"]));

}

{
  const __t = "coerceFieldValue: a number input reports text, a cleared one means unset";

  eq(__t + " #1", String(coerceFieldValue({ name: "n", type: "number" }, "42")), String(42));
  eq(__t + " #2", String(coerceFieldValue({ name: "n", type: "number" }, "")), String(null));
  eq(__t + " #3", String(coerceFieldValue({ name: "b", type: "checkbox" }, "on")), String(true));
  eq(__t + " #4", String(coerceFieldValue({ name: "t", type: "text" }, "as is")), String("as is"));
  eq(__t + " #5", String(coerceFieldValue(undefined, 7)), String(7));

}

{
  const __t = "sharedFields: what every selected clip can edit, in the first clip's order, minus layout and files";

  const text = [{ key: "text", label: "Text", type: "longtext" }, { key: "fontSize", label: "Size", type: "number" }, { key: "color", label: "Color", type: "color" }, { key: "opacity", label: "Opacity", type: "number" }];
  const image = [{ key: "src", label: "File", type: "file" }, { key: "color", label: "Tint", type: "color" }, { key: "fontSize", label: "Odd", type: "text" }];
  const fieldsOf = (/** @type {any} */ clip) => clip.type === "text" ? text : image;
  const two = /** @type {any[]} */ ([{ id: "a", type: "text" }, { id: "b", type: "text" }]);
  eq(__t + " #1" + ": " + String("opacity belongs to Layout"), __json(sharedFields(two, fieldsOf).map((f) => f.key)), __json(["text", "fontSize", "color"]));
  const mixed = /** @type {any[]} */ ([{ id: "a", type: "text" }, { id: "c", type: "image" }]);
  eq(__t + " #2" + ": " + String("a key shared with another type is not shared, nor is a file"), __json(sharedFields(mixed, fieldsOf).map((f) => f.key)), __json(["color"]));
  eq(__t + " #3", __json(sharedFields([], fieldsOf)), __json([]));

}

{
  const __t = "sharedValues: a value shows only when every clip agrees";

  const fields = [{ key: "color", label: "Color", type: "color" }, { key: "fontSize", label: "Size", type: "number" }];
  const clips = /** @type {any[]} */ ([{ id: "a", color: "#fff", fontSize: 40 }, { id: "b", color: "#fff", fontSize: 64 }]);
  eq(__t + " #1", __json(sharedValues(clips, fields)), __json({ color: "#fff" }));

}

}
await main();
done();
