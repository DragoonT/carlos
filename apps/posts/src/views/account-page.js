import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class AccountPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><social-account-view .uri=${`social://account/${this.id}`}></social-account-view></div>`;
  }
}

View.register("account-page", AccountPage);
