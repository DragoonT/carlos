/**
 * @file The screen's edge while Carlos works: a 4 px line in the theme's accent, dimmed while he
 * waits, drawn over everything and taking no pointer events.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import carlos from "../controllers/carlos.js";

class CarlosEdge extends View {
  render() {
    if (carlos.phase.value !== "working") return nothing;
    const paused = carlos.paused.value || carlos.over.value;
    return html`<div class=${paused ? "edge paused" : "edge"} aria-hidden="true"></div>`;
  }
}

View.register("carlos-edge", CarlosEdge);
