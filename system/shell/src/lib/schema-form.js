/** Form fields from a WebMCP tool's input schema. */

/** @typedef {"text" | "number" | "integer" | "switch" | "choice"} FieldKind */
/** @typedef {{ name: string, label: string, kind: FieldKind, required: boolean, options?: string[], description?: string, min?: number, max?: number, defaultValue?: unknown }} Field */

const PROBLEM = "This tool's input needs a form carlOS cannot draw yet.";

/**
 * @param {string} name
 * @returns {string}
 */
export function labelOf(name) {
  const spaced = String(name)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
  if (spaced === "") return "";
  const lower = spaced.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/**
 * @param {unknown} schema
 * @returns {{ fields: Field[] } | { problem: string }}
 */
export function formFields(schema) {
  if (!isRecord(schema)) return { problem: PROBLEM };
  if ("oneOf" in schema || "$ref" in schema) return { problem: PROBLEM };
  const hasProperties = "properties" in schema && schema.properties !== undefined;
  if (schema.type !== undefined && schema.type !== "object") return { problem: PROBLEM };
  if (schema.type !== "object" && !hasProperties) return { problem: PROBLEM };

  const requiredValue = "required" in schema ? schema.required : undefined;
  if (
    requiredValue !== undefined &&
    (!Array.isArray(requiredValue) || requiredValue.some((item) => typeof item !== "string"))
  ) {
    return { problem: PROBLEM };
  }
  const requiredNames = Array.isArray(requiredValue) ? requiredValue : [];

  const propsValue = "properties" in schema ? schema.properties : undefined;
  if (propsValue === undefined) return { fields: [] };
  if (!isRecord(propsValue)) return { problem: PROBLEM };

  /** @type {Field[]} */
  const fields = [];
  for (const [name, raw] of Object.entries(propsValue)) {
    if (!isRecord(raw)) return { problem: PROBLEM };
    if ("oneOf" in raw || "$ref" in raw) return { problem: PROBLEM };

    const type = raw.type;
    if (type !== "string" && type !== "number" && type !== "integer" && type !== "boolean") {
      return { problem: PROBLEM };
    }
    if ("enum" in raw && type !== "string") return { problem: PROBLEM };

    /** @type {FieldKind} */
    let kind;
    /** @type {string[] | undefined} */
    let options;
    if (type === "string") {
      if ("enum" in raw) {
        const values = raw.enum;
        if (!Array.isArray(values) || values.some((value) => typeof value !== "string")) {
          return { problem: PROBLEM };
        }
        kind = "choice";
        options = values.map((value) => String(value));
      } else {
        kind = "text";
      }
    } else if (type === "number") {
      kind = "number";
    } else if (type === "integer") {
      kind = "integer";
    } else {
      kind = "switch";
    }

    /** @type {Field} */
    const field = {
      name,
      label: labelOf(name),
      kind,
      required: requiredNames.includes(name),
    };
    if (options !== undefined) field.options = options;
    if (typeof raw.description === "string") field.description = raw.description;
    if (typeof raw.minimum === "number") field.min = raw.minimum;
    if (typeof raw.maximum === "number") field.max = raw.maximum;
    if ("default" in raw) field.defaultValue = raw.default;
    fields.push(field);
  }
  return { fields };
}

/**
 * @param {Field[]} fields
 * @param {Record<string, unknown>} values
 * @returns {Record<string, unknown>}
 */
export function inputFrom(fields, values) {
  /** @type {Record<string, unknown>} */
  const input = {};
  for (const field of fields) {
    const raw = values[field.name];
    if (field.kind === "switch") {
      input[field.name] = Boolean(raw);
      continue;
    }
    const empty = raw === undefined || raw === null || raw === "";
    if (field.kind === "number" || field.kind === "integer") {
      if (empty) {
        if (field.required) input[field.name] = "";
        continue;
      }
      const parsed = Number(raw);
      input[field.name] = Number.isFinite(parsed) ? parsed : raw;
      continue;
    }
    if (empty) {
      if (field.required) input[field.name] = "";
      continue;
    }
    input[field.name] = String(raw);
  }
  return input;
}

/**
 * @param {Field[]} fields
 * @param {Record<string, unknown>} values
 * @returns {string[]}
 */
export function missingRequired(fields, values) {
  /** @type {string[]} */
  const missing = [];
  for (const field of fields) {
    if (!field.required || field.kind === "switch") continue;
    const raw = values[field.name];
    if (raw === undefined || raw === null || (typeof raw === "string" && raw.trim() === "")) {
      missing.push(field.label);
    }
  }
  return missing;
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
