import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class CoachTake extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="coach-page"><delivery-take-review .id=${this.id}></delivery-take-review></div>`;
  }
}

View.register("coach-take", CoachTake);
