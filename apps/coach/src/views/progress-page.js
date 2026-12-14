import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class CoachProgress extends View {
  render() {
    return html`<div class="coach-page"><delivery-progress style="height:100%"></delivery-progress></div>`;
  }
}

View.register("coach-progress", CoachProgress);
