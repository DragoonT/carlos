import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class CoachLab extends View {
  render() {
    return html`<div class="coach-page"><delivery-lab style="height:100%"></delivery-lab></div>`;
  }
}

View.register("coach-lab", CoachLab);
