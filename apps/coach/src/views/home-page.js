import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class CoachHome extends View {
  render() {
    return html`<div class="coach-page"><delivery-home style="height:100%"></delivery-home></div>`;
  }
}

View.register("coach-home", CoachHome);
