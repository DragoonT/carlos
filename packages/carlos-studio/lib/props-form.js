/**
 * The inspector's field list as the form engine reads it. A clip type declares
 * its editable properties as PropsFields; this turns them into FormFields, naming
 * the editor's own controls by `cmsType` so the registry draws them, and leaves
 * out the layout keys the Layout panel owns. Pure: the editor attaches what a
 * control needs (a thumbnail, the brand kit, its callbacks) when it draws.
 */

/** @import { PropsField, Layer } from "../types.ts" */
/** @import { FormField } from "@lightstart/components/types.ts" */

export const LAYOUT_KEYS = new Set(["box.x", "box.y", "rotation", "opacity"]);

const WIDGET_TYPES = new Set(["color", "gradient", "pan", "font", "weight", "icon"]);

/** @param {PropsField} field @param {Layer | null} clip @returns {FormField} */
export const formFieldFor = (field, clip) => {
  /** @type {FormField} */
  const base = { name: field.key, label: field.label, type: "text" };
  if (field.help) base.help = field.help;
  if (field.options) base.options = field.options;
  if (field.min != null) base.min = field.min;
  if (field.max != null) base.max = field.max;
  if (field.step != null) base.step = field.step;
  if (field.type === "longtext")
    return field.key === "text" && clip?.type === "text"
      ? { ...base, cmsType: "clip-markup" }
      : { ...base, type: "textarea", rows: 3 };
  if (field.type === "boolean") return { ...base, type: "checkbox", checkboxLabel: field.label };
  if (field.type === "file") return { ...base, cmsType: "clip-file", accept: field.accept || "image/*" };
  if (WIDGET_TYPES.has(field.type)) return { ...base, cmsType: `clip-${field.type}` };
  if (field.type === "select" || field.type === "number") return { ...base, type: field.type };
  return base;
};

/** @param {PropsField[]} fields @param {Layer | null} clip */
export const formFieldsFor = (fields, clip) =>
  fields.filter((field) => !LAYOUT_KEYS.has(field.key)).map((field) => formFieldFor(field, clip));

/**
 * What the clip stores for a value the form reported: a number input reports
 * text, a cleared one an empty string that means unset.
 * @param {FormField | undefined} field @param {unknown} value
 */
export const coerceFieldValue = (field, value) => {
  if (field?.type === "number") return value === "" || value == null ? null : Number(value);
  if (field?.type === "checkbox") return !!value;
  return value;
};

/**
 * The fields a multi-selection shares: present on every clip with the same
 * key and type, minus the layout keys and files. Order follows the first clip.
 * @param {Layer[]} clips @param {(clip: Layer) => PropsField[]} fieldsOf
 * @returns {PropsField[]}
 */
export const sharedFields = (clips, fieldsOf) => {
  if (!clips.length) return [];
  const [first, ...rest] = clips.map((clip) => fieldsOf(clip));
  return first.filter((field) =>
    !LAYOUT_KEYS.has(field.key) && field.type !== "file" &&
    rest.every((fields) => fields.some((f) => f.key === field.key && f.type === field.type)));
};

/**
 * The values a form over several clips shows: a field's value when every clip
 * agrees, nothing when they differ.
 * @param {Layer[]} clips @param {PropsField[]} fields
 * @returns {Record<string, unknown>}
 */
export const sharedValues = (clips, fields) => {
  /** @type {Record<string, unknown>} */
  const data = {};
  for (const field of fields) {
    const values = clips.map((clip) => /** @type {Record<string, unknown>} */ (clip)[field.key]);
    if (values.every((v) => v === values[0])) data[field.key] = values[0];
  }
  return data;
};
