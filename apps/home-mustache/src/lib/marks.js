/**
 * @file An app's mark as the Mustache home draws it: its picture, its glyph in the ink or nothing
 * according to the person's marks setting; a folder's colours as a small grid.
 */
import { html, nothing } from "@lightstart/light/html";

/** @import { HomeApp } from "../controllers/home.js" */

/**
 * An app's mark, as the home's setting says: its colour with its glyph, its glyph in the ink, or
 * nothing; a colour carlOS says vanishes on the ground (the contrast rule) draws its glyph in the ink.
 * @param {HomeApp} app
 * @param {string} marks
 */
export const mark = (app, marks) => {
  if (marks === "plain") return nothing;
  const markOf = app.mark;
  if (Array.isArray(markOf.tiles) && markOf.tiles.length > 0)
    return html`<span class="mh-fold" aria-hidden="true">${markOf.tiles.map((color) => html`<i style=${"background:" + color}></i>`)}</span>`;
  const letter = (markOf.text.length > 0 ? markOf.text : app.name.charAt(0)).slice(0, 2);
  const inner = markOf.image.length > 0
    ? html`<img src=${markOf.image} alt="" @error=${(/** @type {Event} */ event) => {
      const image = /** @type {HTMLImageElement} */ (event.currentTarget);
      const fallback = document.createElement("b");
      fallback.textContent = letter;
      image.replaceWith(fallback);
    }}>`
    : markOf.glyph.length > 0
      ? html`<i style=${"-webkit-mask-image:url(\"" + markOf.glyph + "\");mask-image:url(\"" + markOf.glyph + "\")"}></i>`
      : html`<b>${letter}</b>`;
  if (marks === "glyph" || markOf.on === "ink") return html`<span class="mh-glyph">${inner}</span>`;
  return html`<span class="mh-sq" style=${"background:" + markOf.color + ";color:" + (markOf.ink ? "#15171c" : "#ffffff")}>${inner}</span>`;
};
