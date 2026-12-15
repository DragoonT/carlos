import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class StreamingRoot extends View {
  render() {
    return html`<main class="app"></main>`;
  }
}

View.register("streaming-root", StreamingRoot);
