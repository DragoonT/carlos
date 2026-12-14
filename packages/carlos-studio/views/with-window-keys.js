import { defineMixin } from "@lightstart/light";

/**
 * Route `keydown` on the window to `method` while the component is connected,
 * for editors whose shortcuts apply outside their own box.
 * @param {string} method
 */
export const withWindowKeys = (method) => defineMixin({
  connected() {
    const onKey = (/** @type {KeyboardEvent} */ e) => /** @type {Record<string, (e: KeyboardEvent) => void>} */ (this)[method](e);
    window.addEventListener("keydown", onKey);
    this.$own(() => window.removeEventListener("keydown", onKey));
  },
});
