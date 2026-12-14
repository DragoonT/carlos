/**
 * Template kinds: the variables every template of a kind fills from, their
 * defaults, and which paths a template may read.
 */
import { COUNTERS, isBlank } from "./markup.js";

/** @import { TemplateKind, VariableSpec } from "../../types.ts" */

/** The id a template document may take: `name` or `group/name`. */
export const TEMPLATE_ID_RE = /^[a-z0-9][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)?$/;

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * A variable's key, whichever spelling it uses.
 * @param {VariableSpec} spec
 */
export const variableKey = (spec) => String(spec.key ?? spec.id ?? "");

/**
 * A variable's default, whichever spelling it uses.
 * @param {VariableSpec} spec
 */
export const variableDefault = (spec) => (spec.default !== undefined ? spec.default : spec.defaultValue);

/**
 * The value a variable holds when it has no default and nothing was given:
 * an empty list, false, null for structured data, else empty text.
 * @param {VariableSpec} spec
 */
export const blankValue = (spec) => (spec.type === "list" ? [] : spec.type === "boolean" ? false : spec.type === "json" ? null : "");

/**
 * @param {VariableSpec[] | undefined} specs
 * @param {Record<string, unknown>} values
 * @returns {Record<string, unknown>}
 */
const fillDefaults = (specs, values) => {
  const out = { ...values };
  for (const spec of specs ?? []) {
    const key = variableKey(spec);
    if (!key) continue;
    const fallback = variableDefault(spec);
    if (isBlank(out[key]) && fallback !== undefined) out[key] = structuredClone(fallback);
    if (out[key] === undefined) out[key] = blankValue(spec);
    const list = out[key];
    if (spec.type === "list" && spec.itemSchema?.length && Array.isArray(list))
      out[key] = list.map((item) => (isRecord(item) ? fillDefaults(spec.itemSchema, item) : item));
  }
  return out;
};

/**
 * Inputs with the kind's defaults under them. A blank input counts as
 * missing, so a template never reads a field the form left empty, and a
 * variable given nothing and with no default is there, blank, so its
 * placeholders fill empty.
 * @param {TemplateKind} kind
 * @param {Record<string, unknown> | null | undefined} inputs
 */
export const withDefaults = (kind, inputs) => fillDefaults(kind.variables, inputs ?? {});

/**
 * What a kind's templates fill from, as far as it can be had synchronously:
 * the inputs over the kind's defaults, then what its `derive` computes. A
 * kind's `prepare`, which may wait, runs after this where there is time.
 * @param {TemplateKind} kind
 * @param {Record<string, unknown> | null | undefined} inputs
 * @returns {Record<string, unknown>}
 */
export const kindData = (kind, inputs) => {
  const data = withDefaults(kind, inputs);
  return kind.derive ? { ...data, ...kind.derive(data) } : data;
};

/**
 * The variables a kind declares by key, with what `prepare` computes merged in.
 * @param {TemplateKind} kind
 * @returns {Map<string, VariableSpec>}
 */
export const declaredVariables = (kind) => {
  /** @type {Map<string, VariableSpec>} */
  const map = new Map();
  for (const spec of [...kind.variables, ...(kind.computed ?? [])]) {
    const key = variableKey(spec);
    if (!key) continue;
    const prev = map.get(key);
    map.set(key, prev ? { ...prev, ...spec, itemSchema: [...(prev.itemSchema ?? []), ...(spec.itemSchema ?? [])] } : spec);
  }
  return map;
};

/**
 * @param {VariableSpec | null} list
 * @param {string[]} rest
 */
const itemPathOk = (list, rest) => {
  if (!rest.length || !list?.itemSchema?.length) return true;
  return list.itemSchema.some((field) => variableKey(field) === rest[0]);
};

/**
 * Whether a path reads something the kind declares. Inside a repeat, `row`
 * says which list is repeated and under which alias, since its item fields
 * are in scope both bare and under the alias.
 * @param {Map<string, VariableSpec>} vars
 * @param {string} path
 * @param {{ as: string, list: VariableSpec | null } | null} [row]
 */
export const isDeclaredPath = (vars, path, row = null) => {
  const [head, ...rest] = path.split(".");
  if (head.startsWith("$")) return COUNTERS.includes(head) && !rest.length;
  if (row) {
    if (head === row.as) return itemPathOk(row.list, rest);
    if (row.list?.itemSchema?.some((field) => variableKey(field) === head)) return true;
  }
  const spec = vars.get(head);
  if (!spec) return false;
  if (spec.type !== "list" || !rest.length) return true;
  if (!/^\d+$/.test(rest[0])) return false;
  return itemPathOk(spec, rest.slice(1));
};

/**
 * The kind's sample with each list cut or grown to the given length, for
 * previews of a short and a long fill.
 * @param {TemplateKind} kind
 * @param {Record<string, number>} [lengths]
 */
export const sampleData = (kind, lengths = {}) => {
  const sample = withDefaults(kind, structuredClone(kind.sample ?? {}));
  for (const [key, length] of Object.entries(lengths)) {
    const list = sample[key];
    if (!Array.isArray(list) || !list.length) continue;
    sample[key] = Array.from({ length: Math.max(0, Math.floor(length)) }, (_, i) => structuredClone(list[i % list.length]));
  }
  return sample;
};
