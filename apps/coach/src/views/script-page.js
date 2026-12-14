import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class CoachScript extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="coach-page"><delivery-script-editor .id=${this.id}></delivery-script-editor></div>`;
  }
}

View.register("coach-script", CoachScript);
