/**
 * @file A random marker kept on each controlled frame element and the code that writes it into the
 * frame's main document (`document.documentElement.dataset.carlosFrame`), so the backend can tell
 * which Browser tab or app window a frame's WebMCP tools belong to (docs/webmcp.md).
 */

/** @type {WeakMap<object, string>} */
const tags = new WeakMap();

/** @returns {string} */
const newTag = () => {
  const random = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID().replace(/-/g, "")
    : "0123456789abcdef".split("").map(() => Math.floor(Math.random() * 16).toString(16)).join("");
  return random;
};

/**
 * The frame element's tag, made once and kept for its lifetime.
 * @param {object} frame
 * @returns {string}
 */
export const tagOf = (frame) => {
  let tag = tags.get(frame);
  if (tag === undefined) {
    tag = newTag();
    tags.set(frame, tag);
  }
  return tag;
};

/**
 * The code that marks a frame's main document with its tag.
 * @param {string} tag
 * @returns {string}
 */
export const TAG_CODE = (tag) => `document.documentElement.dataset.carlosFrame = ${JSON.stringify(tag)};`;
