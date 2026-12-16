/** A WebMCP result turned into rows, a table or text for a person. */

/**
 * @param {string} name
 * @returns {string}
 */
function labelOf(name) {
  const spaced = String(name)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
  if (spaced === "") return "";
  const lower = spaced.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/**
 * @param {unknown} value
 * @returns {string}
 */
function valueText(value) {
  if (value === undefined) return "";
  if (value !== null && typeof value === "object") {
    return JSON.stringify(value).slice(0, 120);
  }
  return String(value);
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * @param {string} output
 * @returns {{ kind: "rows", rows: { key: string, value: string }[] } | { kind: "table", columns: string[], rows: string[][], more: number } | { kind: "text", text: string }}
 */
export function answerLines(output) {
  if (output.trim() === "") return { kind: "text", text: "" };
  /** @type {unknown} */
  let parsed;
  try {
    parsed = JSON.parse(output);
  } catch {
    return { kind: "text", text: output };
  }

  if (isPlainObject(parsed)) {
    const rows = Object.keys(parsed).map((key) => ({
      key: labelOf(key),
      value: valueText(parsed[key]),
    }));
    return { kind: "rows", rows };
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) return { kind: "table", columns: [], rows: [], more: 0 };
    if (parsed.every(isPlainObject)) {
      /** @type {string[]} */
      const keys = [];
      for (const item of parsed) {
        for (const key of Object.keys(item)) {
          if (!keys.includes(key) && keys.length < 4) keys.push(key);
        }
      }
      const columns = keys.map(labelOf);
      const shown = parsed.slice(0, 20);
      const rows = shown.map((item) =>
        keys.map((key) => valueText(/** @type {Record<string, unknown>} */ (item)[key])),
      );
      return { kind: "table", columns, rows, more: Math.max(0, parsed.length - 20) };
    }
    if (parsed.every((item) => item === null || typeof item !== "object")) {
      const rows = parsed.map((item, index) => ({
        key: String(index + 1),
        value: valueText(item),
      }));
      return { kind: "rows", rows };
    }
    return { kind: "text", text: JSON.stringify(parsed) };
  }

  return { kind: "text", text: typeof parsed === "string" ? parsed : String(parsed) };
}

/**
 * @param {string} output
 * @returns {string}
 */
export function rawText(output) {
  try {
    return JSON.stringify(JSON.parse(output), null, 2);
  } catch {
    return output;
  }
}

/**
 * @param {{ status: "error" | "timeout" | "gone", error?: unknown }} result
 * @param {string} owner
 * @returns {{ key: string, values: Record<string, unknown> }}
 */
export function failureWords(result, owner) {
  if (result.status === "timeout") return { key: "tools.timeout", values: { owner } };
  if (result.status === "gone") return { key: "tools.gone", values: { owner } };
  const error =
    result.error === undefined || result.error === null ? "" : String(result.error);
  return { key: "tools.error", values: { owner, error: error.slice(0, 200) } };
}
