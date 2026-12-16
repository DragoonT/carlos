/** @file The Browser's error page: its icon, headline, sentence, actions and Details line. */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";

/** @import { ErrorPage } from "../lib/browser-errors.js" */

const STATE = "position:absolute;left:0;right:0;top:var(--layout-statusbar);bottom:calc(var(--layout-navbar-clear) + 60px);padding:70px 24px 0;background:var(--color-bar);color:var(--text-color);overflow:auto";
const HEADLINE = "margin:16px 0 0;font:300 32px/1.12 var(--font-family-base);letter-spacing:-0.01em";
const BODY = "margin:14px 0 0;font:400 17px/1.5 var(--font-family-base);color:var(--text-secondary)";
const ACTS = "display:flex;gap:18px;align-items:center;margin-top:26px";
const SOLID = "display:flex;align-items:center;height:48px;padding:0 20px;background:var(--text-color);color:var(--color-bar);font:600 16px/1 var(--font-family-base);white-space:nowrap;border:0;cursor:pointer";
const WORD = "display:flex;align-items:center;min-height:44px;padding:0 6px;font:400 16px/1 var(--font-family-base);color:var(--text-color);background:none;border:0;cursor:pointer";
const ICON = "display:block;width:40px;height:40px";
const DETAILS = "margin:24px 0 0;font:400 13px/1.4 var(--font-mono);color:var(--text-muted);word-break:break-word";

class BrowserError extends View.props({
  page: /** @type {import("@lightstart/light/types").TypeDefinition<ErrorPage | null>} */ (T.object({ attribute: false, defaultValue: null })),
  details: T.string({ defaultValue: "" }),
}) {
  showDetails = signal(false);

  updated() {
    if (this.page === null) this.showDetails.value = false;
  }

  render() {
    const page = this.page;
    if (page === null) return html``;
    const shown = this.details.length > 0 && this.showDetails.value;
    return html`
      <div class="error-state" style=${STATE}>
        <lc-icon name=${"os-" + page.icon} style=${ICON}></lc-icon>
        <h1 style=${HEADLINE}>${t(page.title.key, page.title.values)}</h1>
        <p style=${BODY}>${t(page.body.key, page.body.values)}</p>
        <div class="error-acts" style=${ACTS}>
          ${page.actions.map((action) => html`
            <button
              type="button"
              style=${action.solid ? SOLID : WORD}
              @click=${() => {
                if (action.id === "details") this.showDetails.value = true;
                this.$emit("error-action", { id: action.id });
              }}
            >${t(action.key)}</button>
          `)}
        </div>
        ${shown ? html`<p class="error-details" style=${DETAILS}>${this.details}</p>` : nothing}
      </div>
    `;
  }
}

View.register("carlos-browser-error", BrowserError);
