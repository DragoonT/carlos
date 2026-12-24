/**
 * @file The Browser's Share sheet: the page's title, the people to message it to, Copy link, a QR
 * code to show another phone, and Messages. The page is the active tab's url and pageTitle, or a
 * link the Browser shares instead.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing, unsafeHTML } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";
import { encode, toSvg } from "@lightstart/qr";
import browser from "../controllers/browser.js";
import contact from "../models/contact.js";
import { compose } from "../controllers/people-sheets.js";
import { hostOf } from "../lib/browser.js";
import { choosePeople, colourForName, firstNameOf, initialOf, shareMessage } from "../lib/share.js";

/** @import { ContactRow } from "../models/contact.js" */
/** @typedef {{ type: "close" } | { type: "save-pdf" }} ShareEvent */

class BrowserShare extends View.props({
  open: T.boolean({ defaultValue: false }),
}) {
  copied = signal(false);
  qrOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<ContactRow[]>} */
  contacts = signal(/** @type {ContactRow[]} */ ([]));
  _loaded = false;
  _wasOpen = false;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _copiedTimer = null;

  connected() {
    this.$own(() => {
      if (this._copiedTimer !== null) clearTimeout(this._copiedTimer);
    });
    return null;
  }

  updated() {
    if (this.open && !this._wasOpen) {
      this.copied.value = false;
      this.qrOpen.value = false;
    }
    this._wasOpen = this.open;
    if (!this.open || this._loaded) return;
    this._loaded = true;
    void contact.getAll().then((rows) => {
      this.contacts.value = rows;
    }).catch(() => {});
  }

  _close() {
    this.$emit("carlos-browser-share", /** @type {ShareEvent} */ ({ type: "close" }));
  }

  /** @param {string} to @param {string} text */
  _compose(to, text) {
    this._close();
    void compose({ app: "Browser", to, text });
  }

  async _copy() {
    const shared = browser.sharing.value;
    const tab = browser.activeTab();
    const url = shared !== null ? shared.url : tab === null ? "" : tab.url;
    if (url.length === 0) return;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    this.copied.value = true;
    if (this._copiedTimer !== null) clearTimeout(this._copiedTimer);
    this._copiedTimer = setTimeout(() => {
      this._copiedTimer = null;
      this.copied.value = false;
    }, 1800);
  }

  _toggleQr() {
    this.qrOpen.value = !this.qrOpen.value;
  }

  _savePdf() {
    this.$emit("carlos-browser-share", /** @type {ShareEvent} */ ({ type: "save-pdf" }));
  }

  render() {
    if (!this.open) return nothing;
    const shared = browser.sharing.value;
    const tab = browser.activeTab();
    const url = shared !== null ? shared.url : tab === null ? "" : tab.url;
    const pageTitle = shared !== null ? shared.title.trim() : tab === null ? "" : tab.pageTitle.trim();
    const caption = pageTitle.length > 0 ? pageTitle : url;
    const host = hostOf(url);
    const text = shareMessage(pageTitle, url);
    const people = choosePeople(this.contacts.value);
    const qrSvg = this.qrOpen.value && url.length > 0
      ? toSvg(encode(url, { level: "M" }), { margin: 2, size: 220 })
      : "";
    return html`
      <carlos-sheet class="share-sheet" ?open=${true} ?grip=${true} ?closable=${true} closeLabel=${t("browser.close")}
        title=${t("browserShare.title")} caption=${caption}
        @close=${() => this._close()}>
        ${people.length > 0
          ? html`<div class="share-people">
              ${people.map((person) => html`
                <button type="button" class="share-person" data-number=${person.number} @click=${() => this._compose(person.number, text)}>
                  <span class="share-mark" style=${"background:" + colourForName(person.name)}>${initialOf(person.name)}</span>
                  <span class="share-name">${firstNameOf(person.name)}</span>
                </button>
              `)}
            </div>`
          : nothing}
        <div class="share-cmds">
          <button type="button" class="share-cmd share-copy" data-command="copy" @click=${() => void this._copy()}>
            <span class="share-ci"><lc-icon name="os-globe"></lc-icon></span>
            <span>${this.copied.value ? t("browserShare.copied") : t("browserShare.copyLink")}</span>
          </button>
          <button type="button" class="share-cmd share-qr-btn" data-command="qr" aria-expanded=${this.qrOpen.value ? "true" : "false"} @click=${() => this._toggleQr()}>
            <span class="share-ci"><lc-icon name="os-qr"></lc-icon></span>
            <span>${t("browserShare.qr")}</span>
          </button>
          ${shared === null
            ? html`<button type="button" class="share-cmd share-pdf" data-command="pdf" @click=${() => this._savePdf()}>
                <span class="share-ci"><lc-icon name="os-download"></lc-icon></span>
                <span>${t("browserShare.savePdf")}</span>
              </button>`
            : nothing}
          <button type="button" class="share-cmd share-messages" data-command="messages" @click=${() => this._compose("", text)}>
            <span class="share-ci"><lc-icon name="os-message"></lc-icon></span>
            <span>${t("browserShare.messages")}</span>
          </button>
        </div>
        ${(() => {
          const notice = browser.pdfNotice.value;
          if (notice === null) return nothing;
          const status = notice.kind === "saved" ? t("browserShare.savedPdf", { name: notice.name }) : notice.text;
          return html`<div class="share-status" role="status">${status}</div>`;
        })()}
        ${qrSvg.length > 0
          ? html`<div class="share-qr" role="img" aria-label=${t("browserShare.qrLabel", { host })}>
              ${unsafeHTML(qrSvg)}
              <div class="share-qr-host">${host}</div>
            </div>`
          : nothing}
      </carlos-sheet>
    `;
  }
}

View.register("carlos-browser-share", BrowserShare);
