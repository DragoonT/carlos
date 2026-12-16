/**
 * @file The shorts pivot: the catalogue's shorts shelf as a paged poster grid.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import streaming from "../controllers/streaming.ts";

class StreamingShorts extends View {
  connected() {
    return streaming.load();
  }

  render() {
    return html`<div class="st-place st-films">
      <streaming-shelf-grid shelf-id="shorts" show-sub></streaming-shelf-grid>
    </div>`;
  }
}

View.register("streaming-shorts", StreamingShorts);
