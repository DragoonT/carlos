import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class DealPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="deals-page"><crm-deal-editor .id=${this.id}></crm-deal-editor></div>`;
  }
}

View.register("deal-page", DealPage);
