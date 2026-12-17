/**
 * @file The Browser's site sheet: the current tab's host, whether the connection is private, the
 * tools it offers, Carlos's choice for them, its permissions, its blocked count, its stored data
 * and the way to install it as an app. Every action changes the controller or runs one of
 * lib/site-sheet's scripts in the active tab.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";
import browser from "../controllers/browser.js";
import identity from "../controllers/identity.js";
import permissions from "../controllers/permissions.js";
import store from "../controllers/store.js";
import tools from "../controllers/tools.js";
import { hostOf } from "../lib/browser.js";
import { originOfUrl } from "../lib/frame.js";
import { clearCode, estimateCode, formatSize, parseUsage } from "../lib/site-sheet.js";

/** @import { CarlosChoice } from "@carlos/ai" */

/**
 * @typedef {{
 *   type: "close",
 * }} SiteSheetEvent
 */

class BrowserSite extends View.props({
  open: T.boolean({ defaultValue: false }),
  url: T.string({ defaultValue: "" }),
  run: /** @type {import("@lightstart/light/types").TypeDefinition<(code: string) => Promise<unknown>>} */ (T.function({ defaultValue: () => Promise.resolve(null) })),
}) {
  choosing = signal(false);
  confirmClear = signal(false);
  clearing = signal(false);
  usage = signal("…");
  _asked = "";

  updated() {
    const wanted = this.open ? this.url : "";
    if (wanted === this._asked) return;
    this._asked = wanted;
    this.choosing.value = false;
    this.confirmClear.value = false;
    this.clearing.value = false;
    if (!this.open || this.url.length === 0) return;
    this.usage.value = "…";
    void this._loadUsage(this.url);
  }

  /** @param {string} url */
  async _loadUsage(url) {
    const run = typeof this.run === "function" ? this.run : () => Promise.resolve(null);
    const value = await Promise.resolve(run(estimateCode())).catch(() => null);
    if (!this.open || this.url !== url) return;
    this.usage.value = formatSize(parseUsage(value));
  }

  _showTools() {
    tools.openPane();
    browser.closeSite();
  }

  _toggleChoosing() {
    this.choosing.value = !this.choosing.value;
  }

  /** @param {CarlosChoice} choice */
  async _chooseCarlos(choice) {
    await permissions.setCarlosChoice(originOfUrl(this.url), choice);
    this.choosing.value = false;
  }

  _changePermissions() {
    browser.openSitePermissions();
  }

  _askClear() {
    this.confirmClear.value = true;
  }

  async _confirmClear() {
    if (this.clearing.value) return;
    this.clearing.value = true;
    const run = typeof this.run === "function" ? this.run : () => Promise.resolve(null);
    try {
      await Promise.resolve(run(clearCode())).catch(() => null);
    } finally {
      this.clearing.value = false;
      this.confirmClear.value = false;
      browser.reload();
      browser.closeSite();
    }
  }

  _install() {
    void store.addSite(this.url);
    browser.closeSite();
  }

  /** @param {boolean} desktop */
  async _setDesktopSite(desktop) {
    const host = hostOf(this.url);
    if (host.length === 0) return;
    await identity.setMode(host, desktop ? "desktop" : "mobile");
    // Sites that redirected the phone to a /mobile path (WhatsApp Web) need the root again
    // when asked for their desktop version; anything else reloads in place.
    let root = "";
    try {
      const address = new URL(this.url);
      if (desktop && /(^|\/)mobile(\/|$)/i.test(address.pathname)) root = address.origin + "/";
    } catch {}
    if (root.length > 0) browser.navigate(root);
    else browser.reload();
  }

  render() {
    if (!this.open) return nothing;
    const host = hostOf(this.url);
    const origin = originOfUrl(this.url);
    let protocol = "";
    try {
      protocol = new URL(this.url).protocol;
    } catch {
      protocol = "";
    }
    const secure = protocol === "https:";
    const connection = secure ? t("browserSite.private") : protocol === "http:" ? t("browserSite.notPrivate") : "";
    const desktop = identity.modeFor(host) === "desktop";
    const frontTools = tools.front.value;
    const toolCount = frontTools.length;
    const toolSummary = frontTools.map((tool) => (tool.title.trim().length > 0 ? tool.title.trim() : tool.name)).join(" · ");
    const choice = permissions.carlosChoice(origin);
    const choiceWords = {
      read: t("browserSite.carlosChoices.read"),
      ask: t("browserSite.carlosChoices.ask"),
      never: t("browserSite.carlosChoices.never"),
    }[choice];
    /** @type {ReadonlyArray<{ value: CarlosChoice, labelKey: string, hintKey: string }>} */
    const choices = [
      { value: "read", labelKey: "browserSite.carlosOptions.read.label", hintKey: "browserSite.carlosOptions.read.hint" },
      { value: "ask", labelKey: "browserSite.carlosOptions.ask.label", hintKey: "browserSite.carlosOptions.ask.hint" },
      { value: "never", labelKey: "browserSite.carlosOptions.never.label", hintKey: "browserSite.carlosOptions.never.hint" },
    ];
    const stop = (/** @type {MouseEvent} */ event) => event.stopPropagation();
    return html`<carlos-sheet class="site-sheet" ?open=${true} ?grip=${true} ?closable=${true} closeLabel=${t("browser.close")}
      title=${host} caption=${connection}
      @close=${() => this.$emit("carlos-browser-site", { type: "close" })}>
      ${toolCount > 0
        ? html`<lc-list-row class="site-row site-tools-row" label=${t("browserSite.tools", { n: toolCount })} hint=${toolSummary}
            @select=${() => this._showTools()}>
            <button slot="trailing" type="button" class="site-action" @click=${(/** @type {MouseEvent} */ event) => {
              stop(event);
              this._showTools();
            }}>${t("browserSite.show")}</button>
          </lc-list-row>`
        : nothing}
      <lc-list-row class="site-row site-carlos-row" label=${t("browserSite.carlos")} hint=${choiceWords}
        @select=${() => this._toggleChoosing()}></lc-list-row>
      ${this.choosing.value
        ? html`<div class="site-choices" role="radiogroup" aria-label=${t("browserSite.carlos")}>
            ${choices.map((option) => key(option.value, html`
              <button type="button" role="radio" aria-checked=${choice === option.value ? "true" : "false"}
                class=${"site-choice" + (choice === option.value ? " on" : "")} data-choice=${option.value}
                @click=${() => void this._chooseCarlos(option.value)}>
                <span class="site-radio" aria-hidden="true"></span>
                <span class="site-choice-text">
                  <span class="site-choice-label">${t(option.labelKey)}</span>
                  <span class="site-choice-hint">${t(option.hintKey)}</span>
                </span>
              </button>
            `))}
          </div>`
        : nothing}
      <lc-list-row class="site-row site-agent-row" label=${t("browserSite.desktopSite")}
        hint=${desktop ? t("browserSite.desktopSiteHint") : t("browserSite.phoneSiteHint")}>
        <lc-switch slot="trailing" ?checked=${desktop} aria-label=${t("browserSite.desktopSite")}
          @change=${(/** @type {CustomEvent<{ checked?: boolean }>} */ event) => void this._setDesktopSite(event.detail?.checked === true)}></lc-switch>
      </lc-list-row>
      <lc-list-row class="site-row site-permissions-row" label=${t("browserSite.permissions")}
        @select=${() => this._changePermissions()}>
        <button slot="trailing" type="button" class="site-action" @click=${(/** @type {MouseEvent} */ event) => {
          stop(event);
          this._changePermissions();
        }}>${t("browserSite.change")}</button>
      </lc-list-row>
      <lc-list-row static class="site-row site-blocked-row" label=${t("browserSite.blocked", { n: browser.blockedCount.value })}></lc-list-row>
      <lc-list-row class="site-row site-stored-row" label=${t("browserSite.stored")} hint=${this.usage.value}
        ?disabled=${this.clearing.value} @select=${() => this._askClear()}>
        <button slot="trailing" type="button" class="site-action" ?disabled=${this.clearing.value} @click=${(/** @type {MouseEvent} */ event) => {
          stop(event);
          this._askClear();
        }}>${t("browserSite.clear")}</button>
      </lc-list-row>
      ${this.confirmClear.value
        ? html`<div class="site-clear-confirm" role="alertdialog" aria-label=${t("browserSite.clear")}>
            <p class="site-clear-text">${t("browserSite.clearAsk", { host })}</p>
            <div class="site-clear-actions">
              <button type="button" class="site-confirm-cancel" @click=${() => {
                this.confirmClear.value = false;
              }}>${t("browserSite.cancel")}</button>
              <button type="button" class="site-confirm-clear" ?disabled=${this.clearing.value}
                @click=${() => void this._confirmClear()}>${t("browserSite.clear")}</button>
            </div>
          </div>`
        : nothing}
      ${secure
        ? html`<lc-list-row class="site-row site-install-row" label=${t("browserSite.install")} hint=${t("browserSite.installHint")}
            @select=${() => this._install()}></lc-list-row>`
        : nothing}
    </carlos-sheet>`;
  }
}

View.register("carlos-browser-site", BrowserSite);
