/**
 * @file Fitness's frame: the eyebrow and the three pivots on a phone, the nav pane on a desktop,
 * and the place the route answers under them. The app follows carlOS's own size class.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { currentRoute, navigate } from "@lightstart/app/web";
import fitness from "../controllers/fitness.js";
import workout from "../controllers/workout.js";

const PLACES = ["today", "history", "plans"];
const WORKOUT_PATHS = ["/start", "/run", "/done", "/strength", "/rest"];

/** @param {string} path @returns {boolean} */
const isWorkout = (path) => WORKOUT_PATHS.some((entry) => path === entry || path.startsWith(entry + "/"));

/**
 * The word beside FITNESS on a workout screen.
 * @param {string} path
 * @returns {string}
 */
const workoutName = (path) => {
  if (path.startsWith("/start")) return t("fitness.screen.start");
  if (path.startsWith("/strength")) return t("fitness.kind.strength");
  if (path.startsWith("/rest")) return t("fitness.screen.rest");
  if (path.startsWith("/done")) {
    const finished = workout.finished.value;
    return t("fitness.kind." + (finished === null ? "run" : finished.kind));
  }
  const session = workout.session.value;
  return t("fitness.kind." + (session === null ? "run" : session.kind));
};

/** @param {string} path @returns {string} */
const placeOf = (path) => {
  if (path.startsWith("/history")) return "history";
  if (path.startsWith("/plans") || path.startsWith("/plan")) return "plans";
  return "today";
};

/** @param {string} place @returns {string} */
const pathOf = (place) => (place === "history" ? "/history" : place === "plans" ? "/plans" : "/");

class FitnessRoot extends View {
  static icons = ["sun", "clock", "list"];

  firstUpdated() {
    this._syncSize();
  }

  updated() {
    this._syncSize();
  }

  _syncSize() {
    if (typeof document === "undefined") return;
    const size = fitness.compact.value ? "compact" : "expanded";
    if (document.documentElement.dataset.size !== size) document.documentElement.dataset.size = size;
  }

  render() {
    const route = currentRoute.value;
    const path = route?.routePath ?? "/";
    const place = placeOf(path);
    if (isWorkout(path))
      return html`
        <main class="fit-app">
          <header class="fit-head">
            <div class="fit-eyebrow">${t("fitness.title")} · ${workoutName(path)}</div>
          </header>
          <div class="fit-scroll"><app-container></app-container></div>
        </main>
      `;

    if (!fitness.compact.value) {
      const sections = [{
        items: PLACES.map((id) => ({
          id,
          icon: id === "today" ? "sun" : id === "history" ? "clock" : "list",
          text: t("fitness.places." + id),
          on: id === place,
        })),
      }];
      return html`
        <main class="fit-app wide">
          <aside class="fit-side">
            <div class="fit-eyebrow">${t("fitness.title")}</div>
            <carlos-nav-pane class="fit-nav" .sections=${sections}
              @navigate=${(/** @type {CustomEvent<{ id: string }>} */ event) => navigate(pathOf(event.detail.id))}></carlos-nav-pane>
          </aside>
          <section class="fit-main"><app-container></app-container></section>
        </main>
      `;
    }
    const options = PLACES.map((id) => ({ value: id, label: t("fitness.places." + id) }));
    return html`
      <main class="fit-app">
        <header class="fit-head">
          <div class="fit-eyebrow">${t("fitness.title")}</div>
          <lc-segmented class="fit-pivots" size="lg" .options=${options} .value=${place}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => navigate(pathOf(event.detail.value))}></lc-segmented>
        </header>
        <div class="fit-scroll"><app-container></app-container></div>
      </main>
    `;
  }
}

View.register("fitness-root", FitnessRoot);
