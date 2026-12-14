import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { instagramProvider, saveWorkerConfig, workerConfig } from "@carlos/instagram";
import { routeUri } from "../lib/uri.js";
import social from "../controllers/social.js";

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

class AccountsPage extends View {
  instagramUrl = "";
  instagramKey = "";
  instagramMessage = "";
  instagramBusy = false;

  connected() {
    const config = workerConfig();
    this.instagramUrl = config.url;
    this.instagramKey = config.key;
  }

  /** @param {string} message */
  _setMessage(message) {
    this.instagramMessage = message;
    this.$requestUpdate();
  }

  async _saveWorker() {
    saveWorkerConfig({ url: this.instagramUrl, key: this.instagramKey });
    await instagramProvider().refresh();
    this._setMessage("Saved. The worker's accounts are listed below.");
  }

  async _refresh() {
    await instagramProvider().refresh();
    this._setMessage("Refreshed.");
  }

  async _connect() {
    if (this.instagramBusy) return;
    this.instagramBusy = true;
    this._setMessage("Opening the Instagram login in a window…");
    try {
      await social.connectInstagram();
      this._setMessage("Connected. The account's profile is linked.");
    } catch (error) {
      this._setMessage(messageOf(error));
    } finally {
      this.instagramBusy = false;
      this.$requestUpdate();
    }
  }

  _workerCard() {
    const configured = Boolean(this.instagramUrl.trim() && this.instagramKey.trim());
    return html`
      <section class="posts-worker" aria-label="Instagram worker">
        <div>
          <h2>Instagram worker</h2>
          <p>
            Posts publishes through your own Cloudflare worker, which holds the Meta app secret and the
            accounts' tokens. Paste the worker's address and the device key it printed when you deployed it.
          </p>
        </div>
        <label>
          <span>Worker URL</span>
          <lc-input type="url" fullWidth placeholder="https://my-instagram.example.workers.dev"
            .value=${this.instagramUrl}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.instagramUrl = event.detail.value; }}></lc-input>
        </label>
        <label>
          <span>Device key</span>
          <lc-input type="password" fullWidth placeholder="the key the deploy script printed"
            .value=${this.instagramKey}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.instagramKey = event.detail.value; }}></lc-input>
        </label>
        <p class="posts-worker-note">
          The key is kept in Posts' own app storage. carlOS's password store cannot be reached from an app
          yet, so it is not kept there; treat this app's storage like the rest of the phone's data.
        </p>
        <div class="posts-worker-actions">
          <lc-button size="sm" variant="primary" @click=${() => void this._saveWorker()}>Save</lc-button>
          <lc-button size="sm" ghost @click=${() => void this._refresh()}>Refresh accounts</lc-button>
          <lc-button size="sm" ?disabled=${!configured || this.instagramBusy} @click=${() => void this._connect()}>
            ${this.instagramBusy ? "Connecting…" : "Connect an account"}
          </lc-button>
        </div>
        ${this.instagramMessage ? html`<p class="posts-worker-message">${this.instagramMessage}</p>` : ""}
      </section>
    `;
  }

  render() {
    return html`
      <div class="posts-page posts-accounts">
        ${this._workerCard()}
        <social-accounts-view .uri=${routeUri()}></social-accounts-view>
      </div>
    `;
  }
}

View.register("accounts-page", AccountsPage);
