/**
 * Template markup: the pure pieces a template document is filled with.
 *
 * A path names a value in a scope (`items.0.name`, `$page`), and `a||b` takes
 * the first that is not blank. An expression is a path followed by filters
 * (`{n|pad:2}`, `{handle|at}`). A placeholder is an expression in braces
 * inside text; `{{` writes a literal brace, and braces around anything that
 * is not an expression stay as typed. A condition is a term or an array of
 * terms that must all hold: `path`, `!path`, `path=literal`, `path!=literal`.
 * A bind sets a layer prop from an expression, or from a lookup
 * `{ path, map, fallback }`, and a blank result keeps the authored value.
 */

/** Keys only markup uses, stripped from every filled layer and page. */
export const MARKUP_KEYS = ["bind", "showIf", "when", "repeat", "keep", "cycle", "at", "highlight"];

/** Layout keys: read after every layer is filled, then stripped too. */
export const LAYOUT_KEYS = ["stack", "flow", "attach"];

/** Layer props a bind may not set. */
export const RESERVED_BIND_TARGETS = new Set(["id", "type", "parentId", "bind", "showIf", "when", "repeat", "keep", "highlight"]);

/** The counters fill adds to a scope. */
export const COUNTERS = ["$i", "$n", "$total", "$rest", "$empty", "$page", "$pages", "$first", "$last", "$single", "$multi"];

const SEGMENT = String.raw`\$?[A-Za-z_][\w-]*|\d+`;
const PATH = new RegExp(`^(?:${SEGMENT})(?:\\.(?:${SEGMENT}))*$`);
const FILTER = /^([a-z]+)(?::(.*))?$/;

/**
 * Blank: nothing to show. `0` and `false` are values, not blanks.
 * @param {unknown} v
 */
export const isBlank = (v) =>
  v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length);

/**
 * Truthy the way a template means it: not blank, not `false`, not `0`.
 * @param {unknown} v
 */
export const isTruthy = (v) => !isBlank(v) && v !== false && v !== 0;

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * Whether a string is a single path.
 * @param {string} path
 */
export const isPath = (path) => PATH.test(path);

/**
 * The value a single path names in a scope, or undefined.
 * @param {unknown} scope
 * @param {string} path
 * @returns {unknown}
 */
const lookup = (scope, path) => {
  let cur = /** @type {unknown} */ (scope);
  for (const key of path.split(".")) {
    if (cur === null || cur === undefined) return undefined;
    if (typeof cur !== "object") return undefined;
    cur = /** @type {Record<string, unknown>} */ (cur)[key];
  }
  return cur;
};

/**
 * The value a path, or a `||` chain of paths, names in a scope. A chain gives
 * the first value that is not blank, else the last one's.
 * @param {unknown} scope
 * @param {string} expr
 * @returns {unknown}
 */
export const resolvePath = (scope, expr) => {
  const parts = expr.split("||").map((p) => p.trim());
  let last;
  for (const part of parts) {
    last = lookup(scope, part);
    if (!isBlank(last)) return last;
  }
  return last;
};

/**
 * Split an expression on its single `|` filter separators, keeping `||`.
 * @param {string} expr
 * @returns {string[]}
 */
const splitFilters = (expr) => {
  const out = [];
  let cur = "";
  let quote = "";
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      cur += ch;
      if (ch === quote) quote = "";
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "|" && expr[i + 1] === "|") {
      cur += "||";
      i++;
      continue;
    }
    if (ch === "|") {
      out.push(cur);
      cur = "";
      continue;
    }
    cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
};

/** @param {string | undefined} raw */
const unquote = (raw) => {
  const s = String(raw ?? "").trim();
  return (s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"')) ? s.slice(1, -1) : s;
};

/**
 * A hex color mixed toward black by `amount` (0 to 1); anything else unchanged.
 * @param {unknown} color
 * @param {number} amount
 */
export const darkenHex = (color, amount) => {
  const m = String(color ?? "").match(/^#?([0-9a-f]{6})$/i);
  if (!m) return color;
  const v = parseInt(m[1], 16);
  const t = Math.max(0, Math.min(1, amount));
  const ch = (/** @type {number} */ n) => Math.round(n * (1 - t)).toString(16).padStart(2, "0");
  return `#${ch((v >> 16) & 255)}${ch((v >> 8) & 255)}${ch(v & 255)}`;
};

/** @type {Record<string, (v: unknown, arg: string) => unknown>} */
const FILTERS = {
  upper: (v) => (isBlank(v) ? v : String(v).toUpperCase()),
  lower: (v) => (isBlank(v) ? v : String(v).toLowerCase()),
  pad: (v, arg) => (isBlank(v) ? v : String(v).padStart(Number(arg) || 2, "0")),
  bare: (v) => (isBlank(v) ? v : String(v).replace(/^@+/, "")),
  at: (v) => (isBlank(v) ? "" : `@${String(v).replace(/^@+/, "")}`),
  prefix: (v, arg) => (isBlank(v) ? "" : `${unquote(arg)}${v}`),
  suffix: (v, arg) => (isBlank(v) ? "" : `${v}${unquote(arg)}`),
  default: (v, arg) => (isBlank(v) ? unquote(arg) : v),
  darken: (v, arg) => (isBlank(v) ? v : darkenHex(v, Number(arg) || 0)),
  first: (v) => (Array.isArray(v) ? v[0] : v),
  last: (v) => (Array.isArray(v) ? v[v.length - 1] : v),
  len: (v) => (Array.isArray(v) ? v.length : isBlank(v) ? 0 : String(v).length),
  lines: (v) => (isBlank(v) ? 0 : String(v).split("\n").length),
  mod: (v, arg) => {
    const n = Number(v);
    const by = Number(arg) || 1;
    return Number.isFinite(n) ? ((n % by) + by) % by : v;
  },
  plus: (v, arg) => {
    const n = Number(v);
    return Number.isFinite(n) && !isBlank(v) ? n + (Number(arg) || 0) : v;
  },
};

/** The filter names an expression may use. */
export const FILTER_NAMES = Object.keys(FILTERS);

/**
 * An expression parsed, or null when the text is not one.
 * @param {string} expr
 * @returns {{ path: string, filters: Array<{ name: string, arg: string }> } | null}
 */
export const parseExpr = (expr) => {
  const [head, ...rest] = splitFilters(expr);
  const paths = head.split("||").map((p) => p.trim());
  if (!paths.length || !paths.every(isPath)) return null;
  /** @type {Array<{ name: string, arg: string }>} */
  const filters = [];
  for (const raw of rest) {
    const m = FILTER.exec(raw);
    if (!m || !FILTERS[m[1]]) return null;
    filters.push({ name: m[1], arg: m[2] ?? "" });
  }
  return { path: head, filters };
};

/**
 * The value an expression gives in a scope.
 * @param {unknown} scope
 * @param {string} expr
 * @returns {unknown}
 */
export const evalExpr = (scope, expr) => {
  const parsed = parseExpr(expr);
  if (!parsed) return undefined;
  let v = resolvePath(scope, parsed.path);
  for (const f of parsed.filters) v = FILTERS[f.name](v, f.arg);
  return v;
};

/** @param {unknown} v */
const asText = (v) => (v === null || v === undefined || typeof v === "object" ? "" : String(v));

const PLACEHOLDER = /\{\{|\{([^{}]+)\}/g;

/**
 * Text with every placeholder filled from a scope. `{{` writes `{`. A
 * placeholder whose path names nothing stays as typed, so a typo shows,
 * except in an empty clone, whose item has no fields; one whose value is
 * blank, an object or a list writes nothing.
 * @param {string} text
 * @param {unknown} scope
 * @returns {string}
 */
export const fillText = (text, scope) => {
  if (typeof text !== "string" || !text.includes("{")) return text;
  const empty = isObject(scope) && scope.$empty === true;
  return text.replace(PLACEHOLDER, (match, body) => {
    if (match === "{{") return "{";
    const parsed = parseExpr(body);
    if (!parsed) return match;
    let v = resolvePath(scope, parsed.path);
    if (v === undefined && !parsed.filters.some((f) => f.name === "default")) return empty ? "" : match;
    for (const f of parsed.filters) v = FILTERS[f.name](v, f.arg);
    return asText(v);
  });
};

/**
 * Single-brace `{key}` substitution for flat values: what a caption, a
 * proposal or a template input writes. Unknown keys stay as typed.
 * @param {string} template
 * @param {Record<string, unknown>} values
 * @returns {string}
 */
export const interpolate = (template, values) => {
  if (typeof template !== "string" || !template.includes("{")) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const v = values?.[key];
    return v == null ? match : String(v);
  });
};

/**
 * Every path a text's placeholders read, first path of each `||` chain included.
 * @param {unknown} text
 * @returns {string[]}
 */
export const placeholdersIn = (text) => {
  if (typeof text !== "string") return [];
  const out = [];
  for (const m of text.matchAll(PLACEHOLDER)) {
    if (m[0] === "{{" || !m[1]) continue;
    const parsed = parseExpr(m[1]);
    if (parsed) out.push(...parsed.path.split("||").map((p) => p.trim()));
  }
  return out;
};

const OPS = ["!=", ">=", "<=", "=", ">", "<"];

/**
 * One condition term read apart: `[!]expr`, or `expr OP literal` with OP one
 * of `=`, `!=`, `>`, `<`, `>=`, `<=`. Operators inside quoted filter
 * arguments do not count.
 * @param {unknown} raw
 * @returns {{ negate: boolean, lhs: string, op: string, rhs: string }}
 */
export const parseTerm = (raw) => {
  const term = String(raw ?? "").trim();
  let quote = "";
  for (let i = 1; i < term.length; i++) {
    const ch = term[i];
    if (quote) {
      if (ch === quote) quote = "";
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    const op = OPS.find((o) => term.startsWith(o, i));
    if (op) return { negate: false, lhs: term.slice(0, i).trim(), op, rhs: unquote(term.slice(i + op.length)) };
  }
  return term.startsWith("!") ? { negate: true, lhs: term.slice(1).trim(), op: "", rhs: "" } : { negate: false, lhs: term, op: "", rhs: "" };
};

/**
 * The paths a condition reads.
 * @param {unknown} condition
 * @returns {string[]}
 */
export const conditionPaths = (condition) => {
  const terms = Array.isArray(condition) ? condition : condition == null ? [] : [condition];
  return terms.flatMap((t) => {
    const parsed = parseExpr(parseTerm(t).lhs);
    return parsed ? parsed.path.split("||").map((p) => p.trim()) : [];
  });
};

/**
 * Whether a condition holds in a scope. None holds; an array holds when every
 * term does. `=` and `!=` compare text, the others numbers.
 * @param {unknown} condition
 * @param {unknown} scope
 * @returns {boolean}
 */
export const cond = (condition, scope) => {
  if (condition === undefined || condition === null || condition === "") return true;
  const terms = Array.isArray(condition) ? condition : [condition];
  return terms.every((raw) => {
    const { negate, lhs, op, rhs } = parseTerm(raw);
    const value = evalExpr(scope, lhs);
    if (!op) return negate ? !isTruthy(value) : isTruthy(value);
    if (op === "=") return asText(value) === rhs;
    if (op === "!=") return asText(value) !== rhs;
    const a = Number(value);
    const b = Number(rhs);
    if (isBlank(value) || !Number.isFinite(a) || !Number.isFinite(b)) return false;
    return op === ">" ? a > b : op === "<" ? a < b : op === ">=" ? a >= b : a <= b;
  });
};

/**
 * Apply a list of `when` rules in place: each rule whose `if` holds sets its
 * props. A string value is filled as text first, so it may carry placeholders.
 * @param {Record<string, unknown>} target
 * @param {unknown} rules
 * @param {unknown} scope
 */
export const applyWhen = (target, rules, scope) => {
  if (!Array.isArray(rules)) return;
  for (const rule of rules) {
    if (!isObject(rule) || !isObject(rule.set) || !cond(rule.if, scope)) continue;
    for (const [prop, value] of Object.entries(/** @type {Record<string, unknown>} */ (rule.set))) {
      if (RESERVED_BIND_TARGETS.has(prop.split(".")[0])) continue;
      setPath(target, prop, typeof value === "string" ? fillText(value, scope) : structuredClone(value));
    }
  }
};

/**
 * The value at a dotted prop path of an object.
 * @param {unknown} obj
 * @param {string} path
 */
export const getPath = (obj, path) => lookup(obj, path);

/**
 * Set a dotted prop path on an object in place, creating objects on the way.
 * Numeric segments index arrays that already exist.
 * @param {Record<string, unknown>} obj
 * @param {string} path
 * @param {unknown} value
 */
export const setPath = (obj, path, value) => {
  const keys = path.split(".");
  let cur = /** @type {Record<string, unknown>} */ (obj);
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const next = cur[key];
    if (next === null || typeof next !== "object") cur[key] = {};
    else cur[key] = Array.isArray(next) ? [...next] : { ...next };
    cur = /** @type {Record<string, unknown>} */ (cur[key]);
  }
  cur[keys[keys.length - 1]] = value;
};

/**
 * A bound value shaped like the value it replaces: a number stays a number
 * (a value that is not one keeps the authored number), a boolean stays a
 * boolean, anything else is text; objects and lists pass through, and a prop
 * the layer does not set takes the value as it is.
 * @param {unknown} authored
 * @param {unknown} value
 * @returns {unknown}
 */
export const coerceLike = (authored, value) => {
  if (authored === undefined || authored === null) return value !== null && typeof value === "object" ? structuredClone(value) : value;
  if (typeof authored === "number") {
    const n = Number(value);
    return Number.isFinite(n) ? n : authored;
  }
  if (typeof authored === "boolean") return value === true || value === "true";
  if (value !== null && typeof value === "object") return structuredClone(value);
  return String(value);
};

/**
 * The value a bind gives in a scope, or undefined when it gives nothing.
 * @param {unknown} bind a expression, or `{ path, map, fallback }`
 * @param {unknown} scope
 * @returns {unknown}
 */
export const bindValue = (bind, scope) => {
  if (typeof bind === "string") {
    const v = evalExpr(scope, bind);
    return isBlank(v) ? undefined : v;
  }
  if (!isObject(bind)) return undefined;
  const spec = /** @type {{ path?: unknown, map?: unknown, fallback?: unknown }} */ (bind);
  const v = typeof spec.path === "string" ? evalExpr(scope, spec.path) : undefined;
  if (isObject(spec.map)) {
    const map = /** @type {Record<string, unknown>} */ (spec.map);
    const hit = isBlank(v) ? undefined : map[String(v)];
    const out = hit === undefined ? spec.fallback : hit;
    return isBlank(out) ? undefined : out;
  }
  if (isBlank(v)) return isBlank(spec.fallback) ? undefined : spec.fallback;
  return v;
};

/**
 * Apply a layer's binds in place. Reserved targets are skipped; a bind that
 * gives nothing keeps the authored value.
 * @param {Record<string, unknown>} layer
 * @param {unknown} binds
 * @param {unknown} scope
 */
export const applyBinds = (layer, binds, scope) => {
  if (!isObject(binds)) return;
  for (const [prop, bind] of Object.entries(/** @type {Record<string, unknown>} */ (binds))) {
    if (RESERVED_BIND_TARGETS.has(prop.split(".")[0])) continue;
    const v = bindValue(bind, scope);
    if (v === undefined) continue;
    setPath(layer, prop, coerceLike(getPath(layer, prop), v));
  }
};

/**
 * A layer or page without its markup keys, and without its layout keys too
 * when `layout` is set.
 * @template {object} T
 * @param {T} obj
 * @param {{ layout?: boolean }} [opts]
 * @returns {T}
 */
export const stripMarkup = (obj, { layout = false } = {}) => {
  const out = /** @type {Record<string, unknown>} */ ({ ...obj });
  for (const key of MARKUP_KEYS) delete out[key];
  if (layout) for (const key of LAYOUT_KEYS) delete out[key];
  return /** @type {T} */ (out);
};
