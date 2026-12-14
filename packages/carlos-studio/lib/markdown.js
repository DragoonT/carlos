/**
 * The markdown record format the IDE writes and social keeps: a YAML
 * frontmatter fence in which arrays and objects are JSON, then the body. The
 * reader and writer mirror the IDE record format so records copied
 * from an older workspace read back unchanged.
 */

const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/** @param {unknown} value @returns {unknown} */
export const sanitizeKeys = (value) => {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitizeKeys);
  /** @type {Record<string, unknown>} */
  const clean = {};
  for (const [key, item] of Object.entries(value)) {
    if (DANGEROUS_KEYS.has(key)) continue;
    clean[key] = sanitizeKeys(item);
  }
  return clean;
};

/** @param {string} value */
const unescapeDoubleQuoted = (value) =>
  value.replace(/\\(.)/g, (_, /** @type {string} */ char) => {
    if (char === "n") return "\n";
    if (char === "t") return "\t";
    if (char === "r") return "\r";
    if (char === '"') return '"';
    if (char === "\\") return "\\";
    return char;
  });

/** @param {string} value */
const escapeDoubleQuoted = (value) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\t/g, "\\t")
    .replace(/\r/g, "\\r");

/** @param {string} value @returns {unknown} */
const parseScalar = (value) => {
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2)
    return unescapeDoubleQuoted(value.slice(1, -1));
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    return value.slice(1, -1).replace(/''/g, "'");
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "") return null;
  if (value.startsWith("[") && value.endsWith("]"))
    try {
      return sanitizeKeys(JSON.parse(value));
    } catch {
      return value
        .slice(1, -1)
        .split(",")
        .map((item) => item.trim().replace(/^["']|["']$/g, ""));
    }
  if (value.startsWith("{") && value.endsWith("}"))
    try {
      return sanitizeKeys(JSON.parse(value));
    } catch {
      return value;
    }
  if (!Number.isNaN(Number(value)) && value !== "") return Number(value);
  return value;
};

/** @param {string} yaml @returns {Record<string, unknown>} */
export const parseYaml = (yaml) => {
  /** @type {Record<string, unknown>} */
  const result = {};
  const lines = yaml.split(/\r?\n/);
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      index++;
      continue;
    }
    const colon = trimmed.indexOf(":");
    if (colon === -1) {
      index++;
      continue;
    }
    const key = trimmed.slice(0, colon).trim();
    if (DANGEROUS_KEYS.has(key)) {
      index++;
      continue;
    }
    const raw = trimmed.slice(colon + 1).trim();
    if (raw === "|" || raw === ">") {
      const fold = raw === ">";
      index++;
      /** @type {string[]} */
      const block = [];
      /** @type {number | null} */
      let indent = null;
      while (index < lines.length) {
        const next = lines[index];
        if (next.trim() === "") {
          block.push("");
          index++;
          continue;
        }
        const leading = next.length - next.trimStart().length;
        if (indent === null) {
          if (leading === 0) break;
          indent = leading;
        }
        if (leading < indent) break;
        block.push(next.slice(indent));
        index++;
      }
      while (block.length && block[block.length - 1] === "") block.pop();
      result[key] = fold ? block.join(" ") : block.join("\n");
      continue;
    }
    result[key] = parseScalar(raw);
    index++;
  }
  return result;
};

/** @param {string} value */
const needsDoubleQuotes = (value) =>
  value === "" ||
  value === "true" ||
  value === "false" ||
  value === "null" ||
  value === "---" ||
  (!Number.isNaN(Number(value)) && value.trim() !== "") ||
  value.includes(":") ||
  value.includes("#") ||
  value.startsWith(" ") ||
  value.endsWith(" ") ||
  value.startsWith("-") ||
  value.startsWith("?") ||
  value.startsWith("!") ||
  value.startsWith("&") ||
  value.startsWith("*") ||
  value.startsWith("@") ||
  value.startsWith("`") ||
  (value.startsWith("{") && value.endsWith("}")) ||
  (value.startsWith("[") && value.endsWith("]")) ||
  (value.startsWith('"') && value.endsWith('"')) ||
  (value.startsWith("'") && value.endsWith("'"));

/** @param {Record<string, unknown>} record @returns {string} */
export const serializeYaml = (record) => {
  /** @type {string[]} */
  const lines = [];
  for (const [key, value] of Object.entries(record)) {
    if (value === undefined) continue;
    if (value === null) lines.push(`${key}: null`);
    else if (typeof value === "boolean" || typeof value === "number") lines.push(`${key}: ${value}`);
    else if (Array.isArray(value) || typeof value === "object") lines.push(`${key}: ${JSON.stringify(value)}`);
    else if (String(value).includes("\n")) {
      lines.push(`${key}: |`);
      for (const line of String(value).split("\n")) lines.push(`  ${line}`);
    } else if (needsDoubleQuotes(String(value))) lines.push(`${key}: "${escapeDoubleQuoted(String(value))}"`);
    else lines.push(`${key}: ${value}`);
  }
  return lines.join("\n");
};

/** @param {string[]} lines */
const closingFence = (lines) => {
  if (lines[0] !== "---") return -1;
  for (let index = 1; index < lines.length; index++) if (lines[index] === "---") return index;
  return -1;
};

/**
 * @param {string} content
 * @returns {Record<string, unknown> & { body: string }}
 */
export const parseMarkdown = (content) => {
  const lines = content.split(/\r?\n/);
  const close = closingFence(lines);
  if (close === -1) return { body: content };
  const frontmatter = parseYaml(lines.slice(1, close).join("\n"));
  let first = close + 1;
  while (first < lines.length && lines[first] === "") first++;
  return { ...frontmatter, body: lines.slice(first).join("\n") };
};

/**
 * @param {Record<string, unknown>} record
 * @returns {string}
 */
export const serializeMarkdown = (record) => {
  const { body, ...frontmatter } = record;
  return `---\n${serializeYaml(frontmatter)}\n---\n\n${body || ""}`;
};
