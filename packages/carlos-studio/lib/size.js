/**
 * The editor's size class: Compact below 600 px, Expanded above. Watches the
 * same `(max-width: 599px)` media query carlOS's shell uses, and also reads
 * Light's `env`, so a window's size and a test's overridden width agree.
 */
import { env } from "@lightstart/light/env";
import { signal } from "@lightstart/light/signals";

/** @import { Signal } from "@lightstart/light/signals" */

const QUERY = "(max-width: 599px)";

/** @returns {boolean} */
export const isCompact = () => {
  if (typeof globalThis.matchMedia === "function" && globalThis.matchMedia(QUERY).matches) return true;
  return env.width < 600;
};

/** @type {Signal<boolean>} */
export const compact = signal(isCompact());

/**
 * Call `fn` whenever the size class changes; answers the unsubscribe.
 * @param {() => void} fn
 * @returns {() => void}
 */
export const onCompact = (fn) => {
  const refresh = () => {
    const next = isCompact();
    if (compact.value !== next) compact.value = next;
    fn();
  };
  const media = typeof globalThis.matchMedia === "function" ? globalThis.matchMedia(QUERY) : null;
  const stopEnv = env.subscribe(refresh);
  media?.addEventListener?.("change", refresh);
  compact.value = isCompact();
  return () => {
    stopEnv();
    media?.removeEventListener?.("change", refresh);
  };
};
