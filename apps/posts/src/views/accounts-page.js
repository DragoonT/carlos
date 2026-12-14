import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class AccountsPage extends View {
  render() {
    return html`<div class="posts-page"><social-accounts-view .uri=${routeUri()}></social-accounts-view></div>`;
  }
}

View.register("accounts-page", AccountsPage);
