import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class CoachDrill extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="coach-page"><delivery-drill .id=${this.id}></delivery-drill></div>`;
  }
}

View.register("coach-drill", CoachDrill);
