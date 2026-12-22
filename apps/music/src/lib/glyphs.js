/**
 * @file The player's glyphs, drawn as the design draws them: solid play, pause and skips.
 */
import { html } from "@lightstart/light/html";

/** @param {number} size */
export const playIcon = (size) => html`<svg width=${String(size)} height=${String(size)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block"><path d="M6 3.5v17l14.5-8.5z"></path></svg>`;

/** @param {number} size */
export const pauseIcon = (size) => html`<svg width=${String(size)} height=${String(size)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block"><rect x="5.5" y="4" width="4.5" height="16"></rect><rect x="14" y="4" width="4.5" height="16"></rect></svg>`;

/** @param {number} size */
export const nextIcon = (size) => html`<svg width=${String(size)} height=${String(size)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block"><path d="M5 4.5v15l12-7.5z"></path><rect x="17" y="4.5" width="2.4" height="15"></rect></svg>`;

/** @param {number} size */
export const previousIcon = (size) => html`<svg width=${String(size)} height=${String(size)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block"><path d="M19 4.5v15L7 12z"></path><rect x="4.6" y="4.5" width="2.4" height="15"></rect></svg>`;
