import { defineMixin } from "@lightstart/light";
import T from "@lightstart/light/types";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { LazyThumbSpec } from "../types.ts" */

/**
 * Load a thumbnail only when its card scrolls into view: one
 * IntersectionObserver over the cards matching each spec's `selector`,
 * re-armed after every render, that calls `this[load](card.dataset[key])`
 * for each card that becomes visible. Pass one spec, or an array of them
 * when a view has several kinds of card.
 * @param {LazyThumbSpec | LazyThumbSpec[]} specs
 */
export const withLazyThumbs = (specs) => {
  const list = Array.isArray(specs) ? specs : [specs];
  return defineMixin({
    props: {
      _thumbObserver: /** @type {Prop<IntersectionObserver | null>} */ (T.object({ reactive: false, defaultValue: null })),
    },

    connected() {
      this.$own(() => {
        this._thumbObserver?.disconnect();
        this._thumbObserver = null;
      });
    },

    updated() {
      queueMicrotask(() => this._observeThumbs());
    },

    _observeThumbs() {
      if (!this.isConnected) return;
      this._thumbObserver?.disconnect();
      this._thumbObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = /** @type {HTMLElement} */ (entry.target);
          const spec = list.find((candidate) => el.matches(candidate.selector));
          if (spec) /** @type {Record<string, (value: string) => void>} */ (this)[spec.load](el.dataset[spec.key] || "");
        }
      }, { rootMargin: list[0]?.rootMargin || "200px" });
      for (const spec of list) for (const el of this.querySelectorAll(spec.selector)) this._thumbObserver.observe(el);
    },
  });
};

/**
 * Call `method` the first time the host itself scrolls into view (and every
 * time it comes back), for a drawing that is not worth making off screen.
 * @param {string} method
 */
export const withVisible = (method) => defineMixin({
  connected() {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) /** @type {Record<string, () => void>} */ (this)[method]();
    }, { rootMargin: "100px" });
    observer.observe(this);
    this.$own(() => observer.disconnect());
  },
});
