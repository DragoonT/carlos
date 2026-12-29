import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import home from "../controllers/home.js";

/** @import { HomeTile } from "../lib/home.js" */

/**
 * @param {string} icon
 * @param {string} className
 * @param {string} label
 * @param {() => void} action
 */
const button = (icon, className, label, action) => html`
  <button type="button" class=${"workout-act " + className} aria-label=${label} @click=${(/** @type {Event} */ event) => { event.stopPropagation(); action(); }}>
    <lc-icon name=${"os-" + icon}></lc-icon><span>${label}</span>
  </button>`;

class WorkoutTile extends View.props({
  entry: /** @type {import("@lightstart/light/types").TypeDefinition<HomeTile | null>} */ (T.object({ attribute: false, defaultValue: null })),
}) {
  connected() {
    this.classList.add("tile", "workout");
    this.dataset.role = "live";
    this.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("button") !== null) return;
      const workout = this.entry?.workout;
      if (workout !== undefined) apps.launch(workout.app);
    });
  }

  render() {
    const workout = this.entry?.workout;
    if (workout === undefined) return nothing;
    const strip = (this.entry?.steps ?? 3) === 1;
    const eyebrow = workout.title.length > 0 ? workout.title : t(workout.state === "paused" ? "home.live.paused" : "home.live.running");
    const first = workout.figures[0];
    const rest = workout.figures.slice(1).map((figure) => figure.value).join(" · ");
    const paused = workout.state === "paused";
    const toggle = paused ? "resume" : "pause";
    const toggleLabel = t(paused ? "home.live.resume" : "home.live.pause");
    const toggleIcon = paused ? "play" : "pause";
    this.classList.toggle("strip", strip);
    this.style.setProperty("--carlos-tile", "var(--carlos-app-games)");
    return html`
      <carlos-tile class="workout-tile" .role=${"content"}>
        ${strip ? nothing : html`<span class="workout-eyebrow">${eyebrow}</span>`}
        ${first === undefined ? nothing : html`<span class="workout-figure">${first.value}</span>`}
        ${rest.length > 0 ? html`<span class="workout-rest">${rest}</span>` : nothing}
        <span class="workout-actions">
          ${button(toggleIcon, "toggle", toggleLabel, () => { void home.actions?.workout(toggle); })}
          ${strip ? nothing : button("clock", "lap", t("home.live.lap"), () => { void home.actions?.workout("lap"); })}
        </span>
      </carlos-tile>
    `;
  }
}

View.register("carlos-tile-workout", WorkoutTile);
