/**
 * Article HTML sanitising for the Reader: a tolerant tokenizer and a small allow-list that run
 * in Node and the browser alike.
 */

const ALLOWED = new Set([
  "p", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "figure", "figcaption", "img",
  "a", "em", "strong", "br", "pre", "code",
]);

const DROP = new Set(["script", "style", "iframe", "object", "embed", "form", "svg", "math"]);

const VOID = new Set(["br", "img", "embed"]);

/**
 * @param {string} html
 * @returns {Generator<{ type: "text", value: string } | { type: "open", name: string, attrs: { name: string, value: string }[], selfClosing: boolean } | { type: "close", name: string }>}
 */
function* tokenize(html) {
  let i = 0;
  const n = html.length;
  while (i < n) {
    const lt = html.indexOf("<", i);
    if (lt < 0) {
      yield { type: "text", value: html.slice(i) };
      break;
    }
    if (lt > i) yield { type: "text", value: html.slice(i, lt) };
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      i = end < 0 ? n : end + 3;
      continue;
    }
    if (html[lt + 1] === "!" || html[lt + 1] === "?") {
      const end = html.indexOf(">", lt + 2);
      i = end < 0 ? n : end + 1;
      continue;
    }
    if (html[lt + 1] === "/") {
      const match = /^<\/([a-zA-Z][a-zA-Z0-9:-]*)\s*>/.exec(html.slice(lt));
      if (match) {
        yield { type: "close", name: match[1].toLowerCase() };
        i = lt + match[0].length;
        continue;
      }
      yield { type: "text", value: "<" };
      i = lt + 1;
      continue;
    }
    const nameMatch = /^<([a-zA-Z][a-zA-Z0-9:-]*)/.exec(html.slice(lt));
    if (!nameMatch) {
      yield { type: "text", value: "<" };
      i = lt + 1;
      continue;
    }
    const name = nameMatch[1].toLowerCase();
    let j = lt + nameMatch[0].length;
    /** @type {{ name: string, value: string }[]} */
    const attrs = [];
    let selfClosing = false;
    while (j < n) {
      while (j < n && /\s/.test(html[j])) j++;
      if (j >= n) break;
      if (html[j] === ">") {
        j++;
        break;
      }
      if (html[j] === "/" && html[j + 1] === ">") {
        selfClosing = true;
        j += 2;
        break;
      }
      if (html[j] === "/") {
        j++;
        continue;
      }
      let k = j;
      while (k < n && !/[\s"'>/=]/.test(html[k])) k++;
      if (k === j) {
        j++;
        continue;
      }
      const attrName = html.slice(j, k).toLowerCase();
      j = k;
      while (j < n && /\s/.test(html[j])) j++;
      let value = "";
      if (html[j] === "=") {
        j++;
        while (j < n && /\s/.test(html[j])) j++;
        if (html[j] === '"' || html[j] === "'") {
          const quote = html[j];
          j++;
          const end = html.indexOf(quote, j);
          if (end < 0) {
            value = html.slice(j);
            j = n;
          } else {
            value = html.slice(j, end);
            j = end + 1;
          }
        } else {
          const start = j;
          while (j < n && !/[\s>]/.test(html[j])) j++;
          value = html.slice(start, j);
        }
      }
      attrs.push({ name: attrName, value });
    }
    if (name === "script" || name === "style") {
      const close = new RegExp("</" + name + "\\s*>", "i");
      const rest = html.slice(j);
      const end = close.exec(rest);
      j = end ? j + end.index + end[0].length : n;
      yield { type: "open", name, attrs, selfClosing };
      if (!selfClosing && end) yield { type: "close", name };
      i = j;
      continue;
    }
    yield { type: "open", name, attrs, selfClosing };
    i = j;
  }
}

/**
 * @param {string} value
 * @returns {string}
 */
function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    })
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => {
      if (name === "amp") return "&";
      if (name === "lt") return "<";
      if (name === "gt") return ">";
      if (name === "quot") return '"';
      return "'";
    });
}

/**
 * @param {string} value
 * @returns {string}
 */
function escapeText(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * @param {string} value
 * @returns {string}
 */
function escapeAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * @param {string} value
 * @param {string} [baseUrl]
 * @returns {string | null}
 */
function safeUrl(value, baseUrl) {
  const trimmed = decodeEntities(value).trim();
  if (trimmed.length === 0) return null;
  let url;
  try {
    url = baseUrl ? new URL(trimmed, baseUrl) : new URL(trimmed);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  return url.href;
}

/**
 * @param {{ name: string, value: string }[]} attrs
 * @param {string} name
 * @returns {string | null}
 */
function attrOf(attrs, name) {
  for (const attr of attrs) if (attr.name === name) return attr.value;
  return null;
}

/**
 * Sanitise an article's HTML, keeping only the allowed elements and attributes and resolving
 * URLs against baseUrl.
 * @param {string} html
 * @param {string} [baseUrl]
 * @returns {string}
 */
export function sanitizeArticle(html, baseUrl) {
  let out = "";
  /** @type {string[]} */
  const dropping = [];
  for (const token of tokenize(html)) {
    if (token.type === "text") {
      if (dropping.length === 0) out += escapeText(decodeEntities(token.value));
      continue;
    }
    if (token.type === "open") {
      if (dropping.length > 0) {
        if (DROP.has(token.name) && !VOID.has(token.name) && !token.selfClosing) dropping.push(token.name);
        continue;
      }
      if (DROP.has(token.name)) {
        if (!VOID.has(token.name) && !token.selfClosing) dropping.push(token.name);
        continue;
      }
      if (!ALLOWED.has(token.name)) continue;
      if (token.name === "img") {
        const src = attrOf(token.attrs, "src");
        const alt = attrOf(token.attrs, "alt");
        const safe = src === null ? null : safeUrl(src, baseUrl);
        out += "<img";
        if (safe !== null) out += ' src="' + escapeAttr(safe) + '"';
        if (alt !== null) out += ' alt="' + escapeAttr(decodeEntities(alt)) + '"';
        out += ">";
        continue;
      }
      if (token.name === "br") {
        out += "<br>";
        continue;
      }
      if (token.name === "a") {
        const href = attrOf(token.attrs, "href");
        const safe = href === null ? null : safeUrl(href, baseUrl);
        if (safe !== null) {
          out += '<a href="' + escapeAttr(safe) + '" rel="noopener noreferrer" target="_blank">';
        } else {
          out += "<a>";
        }
        continue;
      }
      out += "<" + token.name + ">";
      if (token.selfClosing) out += "</" + token.name + ">";
      continue;
    }
    if (dropping.length > 0) {
      if (dropping[dropping.length - 1] === token.name) dropping.pop();
      continue;
    }
    if (!ALLOWED.has(token.name) || VOID.has(token.name)) continue;
    out += "</" + token.name + ">";
  }
  return out;
}
