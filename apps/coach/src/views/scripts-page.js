import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class CoachScripts extends View {
  render() {
    return html`<div class="coach-page"><delivery-scripts style="height:100%"></delivery-scripts></div>`;
  }
}

View.register("coach-scripts", CoachScripts);
