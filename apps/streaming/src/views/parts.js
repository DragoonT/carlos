/**
 * @file Shared pieces of Streaming's screens: a film's art (its poster or the title card when it
 * has none), a progress line, a provider's square mark and the metadata lines.
 */
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { formatLength } from "../lib/playback.ts";
import { providerMark, yearText } from "../lib/films.ts";

/** @typedef {{ id: string, title: string, year?: string | number | null, poster?: string, minutes?: number | null }} FilmArt */

/**
 * A film's poster, or its title card when the catalogue has no poster for it.
 * @param {FilmArt} film
 * @param {{ width?: number, height?: number, cls?: string, eager?: boolean }} [options]
 */
export const filmArt = (film, options = {}) => {
  const width = options.width ?? 112;
  const height = options.height ?? 160;
  const cls = options.cls ?? "";
  if (typeof film.poster === "string" && film.poster.length > 0) {
    return html`<img class=${"st-art " + cls} src=${film.poster} alt=${film.title} loading=${options.eager === true ? "eager" : "lazy"} decoding="async">`;
  }
  return html`<streaming-title-card .id=${film.id} .title=${film.title} .year=${yearText(film.year)} .width=${width} .height=${height}></streaming-title-card>`;
};

/**
 * A thin progress line.
 * @param {number} fraction 0 to 1
 * @param {string} [cls]
 */
export const progressLine = (fraction, cls = "") => {
  const percent = Math.max(0, Math.min(100, fraction * 100));
  return html`<div class=${"st-prog " + cls} aria-hidden="true"><i style=${"width:" + percent.toFixed(2) + "%"}></i></div>`;
};

/**
 * A provider's solid square with its short name.
 * @param {string} id
 */
export const providerSquare = (id) => {
  const mark = providerMark(id);
  return html`<span class="st-provider-square" style=${"background:" + mark.background + ";color:" + mark.ink} aria-hidden="true">${mark.short}</span>`;
};

/**
 * The caption under a film: `1940 · 1 h 32 min`, leaving out what is unknown.
 * @param {{ year?: string | number | null, minutes?: number | null }} film
 * @returns {string}
 */
export const filmSub = (film) => {
  const year = yearText(film.year);
  const length = formatLength(film.minutes ?? null);
  return [year, length].filter((part) => part.length > 0).join(" · ");
};

/**
 * The length label for any film, with the loaded details' own runtime when minutes are absent.
 * @param {{ minutes?: number | null, runtime?: string | null }} film
 * @returns {string}
 */
export const filmLength = (film) => {
  const length = formatLength(film.minutes ?? null);
  if (length.length > 0) return length;
  return typeof film.runtime === "string" ? film.runtime : "";
};

/**
 * A film's eyebrow or empty when there is nothing to say.
 * @param {string[]} parts
 * @returns {string}
 */
export const joinDots = (parts) => parts.filter((part) => part.length > 0).join(" · ");

/**
 * A count with the language's grouping: `3,485` in English, `3.485` in Portuguese.
 * @param {number} value
 * @param {string} language
 * @returns {string}
 */
export const formatCount = (value, language) =>
  new Intl.NumberFormat(language.toLowerCase().startsWith("pt") ? "pt-BR" : "en").format(Math.max(0, Math.round(value)));

/**
 * A small empty message in place of a list that has nothing.
 * @param {string} text
 */
export const quietLine = (text) => html`<p class="st-quiet">${text}</p>`;
export { nothing };
export { t };
