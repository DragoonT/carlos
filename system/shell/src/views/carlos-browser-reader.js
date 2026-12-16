import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, unsafeHTML } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { readingMinutes } from "../lib/reader.js";
import { sanitizeArticle } from "../lib/reader-sanitize.js";

/**
 * The Browser's Reader: an article in carlOS's type on the ground, with the size and Listen
 * controls in a foot bar.
 * @typedef {{
 *   title: string,
 *   byline: string,
 *   excerpt: string,
 *   content: string,
 *   textContent: string,
 *   length: number,
 *   siteName: string,
 *   images: { src: string, alt: string }[],
 * } | null} ReaderArticle
 */
class BrowserReader extends View.props({
  article: T.object({ attribute: false, defaultValue: /** @type {ReaderArticle} */ (null) }),
  host: T.string({ defaultValue: "" }),
  size: T.number({ defaultValue: 2 }),
  speaking: T.boolean({ defaultValue: false }),
}) {
  render() {
    const article = /** @type {ReaderArticle} */ (this.article);
    const host = this.host;
    const size = this.size;
    const speaking = this.speaking;
    if (article === null) {
      return html`
        <div class="reader">
          <div class="eyebrow">${t("browserReader.eyebrow", { host })}</div>
          <p class="reader-empty">${t("browserReader.notArticle")}</p>
        </div>
      `;
    }
    const baseUrl = host.length > 0 ? "https://" + host + "/" : undefined;
    const content = sanitizeArticle(article.content || "", baseUrl);
    const title = article.title || "";
    const byline = article.byline || "";
    const minutes = readingMinutes(article.textContent || "");
    const bylineLine = byline.length > 0
      ? byline + " · " + t("browserReader.minutes", { n: minutes })
      : t("browserReader.minutes", { n: minutes });
    const images = Array.isArray(article.images) ? article.images : [];
    return html`
      <div class="reader" data-size=${String(size)}>
        <div class="reader-page">
          <div class="eyebrow">${t("browserReader.eyebrow", { host })}</div>
          <h1>${title}</h1>
          <div class="by">${bylineLine}</div>
          ${images.map((image, index) => html`<img class="pic" key=${"reader-image-" + String(index)} src=${image.src} alt=${image.alt || ""} loading="lazy">`)}
          <div class="reader-body">${unsafeHTML(content)}</div>
        </div>
        <div class="listen">
          <button type="button" class="sz" aria-label=${t("browserReader.smaller")} ?disabled=${size <= 1} @click=${() => this.$emit("reader-size", -1)}>A−</button>
          <button type="button" class="sz" aria-label=${t("browserReader.larger")} ?disabled=${size >= 4} @click=${() => this.$emit("reader-size", 1)}>A+</button>
          <span class="grow"></span>
          ${speaking
            ? html`<button type="button" class="play" @click=${() => this.$emit("reader-stop")}><lc-icon name="os-pause"></lc-icon>${t("browserReader.stop")}</button>`
            : html`<button type="button" class="play" @click=${() => this.$emit("reader-listen")}><lc-icon name="os-play"></lc-icon>${t("browserReader.listen")}</button>`}
          <button type="button" class="nb" aria-label=${t("browserReader.close")} @click=${() => this.$emit("reader-close")}><lc-icon name="os-x"></lc-icon></button>
        </div>
      </div>
    `;
  }
}

View.register("carlos-browser-reader", BrowserReader);
