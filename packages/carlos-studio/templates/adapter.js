/** @import { TemplateVariable } from "../lib/types.js" */
/** @import { TemplateEntry, TemplateKind } from "../types.ts" */

/**
 * The studio a template document creates projects through. The admin phase
 * wires `createFromTemplate` to the social/studio controller.
 * @typedef {{ createFromTemplate: (args: { templateId: string, name: string, inputs: Record<string, unknown> }) => Promise<{ projects: Array<{ uri?: string }> }> }} TemplateStudio
 */
/** @type {TemplateStudio | null} */
let studio = null;

/**
 * Give a template document the studio that makes its projects.
 * @param {TemplateStudio} next
 */
export const configureTemplateStudio = (next) => { studio = next; };

/** @param {Record<string, unknown>} input */
const adaptInput = (input) => {
  const out = /** @type {TemplateVariable} */ ({
    id: String(input.key),
    label: input.label || input.key,
    type: input.type || "text",
  });
  if (input.default !== undefined) out.defaultValue = input.default;
  if (input.placeholder !== undefined) out.placeholder = String(input.placeholder);
  if (input.required !== undefined) out.required = Boolean(input.required);
  if (input.help !== undefined) out.help = String(input.help);
  const options = /** @type {Array<{ label: string, value: unknown }> | undefined} */ (input.options);
  if (options) out.options = options;
  if (input.min !== undefined) out.min = Number(input.min);
  if (input.max !== undefined) out.max = Number(input.max);
  if (input.step !== undefined) out.step = Number(input.step);
  const itemSchema = /** @type {Array<Record<string, unknown>> | undefined} */ (input.itemSchema);
  if (itemSchema) out.itemSchema = itemSchema.map(adaptInput);
  if (input.dataImporter) out.dataImporter = String(input.dataImporter);
  if (input.media) out.media = String(input.media);
  return out;
};

const KIND_ICON = /** @type {Record<string, string>} */ ({ image: "image", carousel: "layers", video: "clapperboard" });
const TITLE_KEYS = ["title", "headline", "heading", "placeName", "coverTitle"];

/** @param {Record<string, unknown> | undefined} vars @param {string} fallback */
const titleOf = (vars, fallback) => String(TITLE_KEYS.map((key) => vars?.[key]).find((v) => typeof v === "string" && v.trim()) || fallback);

/**
 * The committed thumbnail of a studio built-in as it ships, baked by
 * scripts/bake-template-thumbs.mjs; a copy someone edited has none.
 * @param {TemplateEntry} entry
 */
const bakedThumb = (entry) => (entry.builtin && !entry.edited && entry.extensionId === "studio"
  ? new URL(`./thumbs/${entry.id.replace(/\//g, "--")}.webp`, import.meta.url).href
  : undefined);

/**
 * A template document as the ide's templates browser lists it: it makes
 * projects through the studio, or hands the template to the kind's owner.
 * @param {TemplateEntry} entry
 * @param {TemplateKind} kind
 */
export const adaptDocTemplate = (entry, kind) => ({
  id: entry.id,
  name: entry.name,
  description: entry.description || kind.description || "",
  icon: kind.icon || KIND_ICON[kind.creates || "image"] || "layout-template",
  category: kind.creates || "image",
  extension: "studio",
  thumbnail: bakedThumb(entry),
  variables: kind.manage?.use ? [] : kind.variables.filter((v) => !v.advanced).map((v) => adaptInput(/** @type {Record<string, unknown>} */ (v))),

  /** @param {Record<string, unknown>} [vars] */
  getCreates(vars) {
    return Object.values(kind.outputs).filter((output) => !output.preview).map((output) => ({ type: output.kind, name: titleOf(vars, entry.name), icon: KIND_ICON[output.kind] || "clapperboard" }));
  },

  /** @param {Record<string, unknown>} [vars] */
  async execute(vars) {
    if (kind.manage?.use) {
      await kind.manage.use(entry.id);
      return {};
    }
    if (!studio) throw new Error("execute needs a studio; call configureTemplateStudio first");
    const made = await studio.createFromTemplate({ templateId: entry.id, name: titleOf(vars, entry.name), inputs: vars || {} });
    return { open: made.projects[0]?.uri };
  },
});
