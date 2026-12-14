/**
 * The small JSON store under Studio's root that holds onboarding, challenges
 * and template-defaults records.
 */
import { files } from "../host/index.js";
import { root } from "./fs.js";
import { MEDIA_ROOT_NAME } from "../lib/paths.js";

/** Studio's own records sit beside the projects, so nothing of Studio's lies loose in the root. */
const folder = () => `${root()}/${MEDIA_ROOT_NAME}/_studio`;

/**
 * A small JSON store under the root for the records the old workbench kept
 * in its config folder: onboarding, challenges and template defaults.
 */
export const configProvider = {
  /** @param {string} name */
  async read(name) {
    if (root() === "") return null;
    const source = await files.read(`${folder()}/${name}`).catch(() => null);
    if (source === null) return null;
    try {
      return /** @type {unknown} */ (JSON.parse(source));
    } catch {
      return null;
    }
  },
  /** @param {string} name @param {unknown} value */
  async write(name, value) {
    if (root() === "") return;
    await files.write(`${folder()}/${name}`, JSON.stringify(value, null, 2));
  },
  async flush() {},
  /** @param {string} _name @param {() => void} _listener */
  onChange(_name, _listener) {
    return () => {};
  },
};
