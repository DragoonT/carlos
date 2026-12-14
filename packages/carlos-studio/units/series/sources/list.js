/**
 * The list source: each edition is a title and a list typed in by hand (five
 * bars, three day trips), filled into any template kind whose variables carry
 * a list. An edition is ready once it holds the series' `minItems` entries.
 */
import { varKey } from "../../../lib/variable-form.js";
import studio from "../../../controllers/studio.js";

/** @import { Series, SeriesEdition, SeriesSource, TemplateKind, VariableSpec } from "../../../types.ts" */

const TITLE_KEYS = ["coverTitle", "title"];

/** @param {TemplateKind} kind @returns {VariableSpec | null} */
export const listVariable = (kind) => (kind.creates ? kind.variables.find((v) => v.type === "list" && varKey(v)) ?? null : null);

/** @returns {TemplateKind[]} */
export const listKinds = () => studio.templateKinds().filter((kind) => listVariable(kind));

/** @param {Series} series */
const kindOf = (series) => (series.kind ? studio.templateKind(series.kind) : null);

/** @param {Series} series */
const listOf = (series) => {
  const kind = kindOf(series);
  return kind ? listVariable(kind) : null;
};

/** @param {VariableSpec | null} list @param {SeriesEdition} edition */
const entriesOf = (list, edition) => {
  const value = list ? edition.inputs[varKey(list)] : null;
  return Array.isArray(value) ? /** @type {Array<Record<string, unknown>>} */ (value) : [];
};

/** @param {VariableSpec | null} list @param {Record<string, unknown>} entry */
const isFilled = (list, entry) => {
  const first = list?.itemSchema?.map(varKey).find(Boolean);
  if (first) return String(entry?.[first] ?? "").trim() !== "";
  return entry != null && Object.values(entry).some((v) => String(v ?? "").trim() !== "");
};

/** @param {Series} series @param {SeriesEdition} edition */
export const filledCount = (series, edition) => {
  const list = listOf(series);
  return entriesOf(list, edition).filter((entry) => isFilled(list, entry)).length;
};

/** @param {Series} series */
export const itemNoun = (series) => String(listOf(series)?.label || "entries").toLowerCase();

/** @type {SeriesSource} */
export const listSource = {
  id: "list",
  label: "A list per edition",
  description: "Type in each edition's title and its entries: places, tips, picks.",
  icon: "list-ordered",
  kinds: () => listKinds().map((kind) => kind.id),
  fields(series) {
    const list = listOf(series);
    /** @type {VariableSpec[]} */
    const title = [{ key: "title", label: "Edition title", type: "text", required: true, placeholder: "5 bars in Copacabana" }];
    if (!list) return title;
    return [...title, { ...list, default: [], itemSchema: (list.itemSchema || []).filter((item) => !item.advanced) }];
  },
  editionLabel(series, edition) {
    return String(edition.inputs.title || "").trim() || series.title;
  },
  async ready(series, edition) {
    const want = Math.max(1, series.minItems || 0);
    const have = filledCount(series, edition);
    return have >= want ? { ok: true } : { ok: false, missing: `${have} of ${want} ${itemNoun(series)} filled` };
  },
  async inputs(series, edition) {
    const kind = kindOf(series);
    const list = listOf(series);
    const { title, ...rest } = edition.inputs;
    /** @type {Record<string, unknown>} */
    const out = { ...rest };
    if (list) out[varKey(list)] = entriesOf(list, edition).filter((entry) => isFilled(list, entry));
    const titleKey = kind ? TITLE_KEYS.find((key) => kind.variables.some((v) => varKey(v) === key)) : null;
    if (titleKey && String(title || "").trim()) out[titleKey] = String(title).trim();
    return out;
  },
};

export default listSource;
