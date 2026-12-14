import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class DealsPage extends View {
  render() {
    return html`<div class="deals-page"><crm-deals-view style="height:100%"></crm-deals-view></div>`;
  }
}

View.register("deals-page", DealsPage);
