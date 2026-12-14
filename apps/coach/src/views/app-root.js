import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";

const PLACES = [
  { path: "/", name: "Home", icon: "home", match: ["/drill", "/take", "/lab"] },
  { path: "/scripts", name: "Scripts", icon: "file-text", match: ["/script"] },
  { path: "/progress", name: "Progress", icon: "trending-up" },
];

/** @param {string} path @param {string[]} [match] */
const isOn = (path, match = []) => {
  const here = currentRoute.value?.path ?? "";
  if (here === path) return true;
  return match.some((prefix) => here === prefix || here.startsWith(`${prefix}/`));
};

class AppRoot extends View {
  render() {
    const here = currentRoute.value?.path ?? "";
    const detail = here.startsWith("/drill") || here.startsWith("/take") || here.startsWith("/script/");
    return html`
      <main class="coach-app ${detail ? "editing" : "browsing"}">
        <aside class="coach-nav" aria-label="Coach">
          <div class="coach-brand">Coach</div>
          <nav class="coach-places">
            ${PLACES.map((place) => html`
              <button class="coach-place ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
                <lc-icon name=${place.icon} size="16"></lc-icon>
                <span>${place.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="coach-bar">
          <button class="coach-title" aria-label="Coach" @click=${() => navigate("/")}>Coach</button>
          <span class="coach-spacer"></span>
          ${PLACES.map((place) => html`<button class="coach-link" @click=${() => navigate(place.path)}>${place.name}</button>`)}
        </header>
        <section class="coach-body"><app-container></app-container></section>
        <nav class="coach-tabs" aria-label="Coach">
          ${PLACES.map((place) => html`
            <button class="coach-tab ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
              <lc-icon name=${place.icon} size="18"></lc-icon>
              <span>${place.name}</span>
            </button>`)}
        </nav>
      </main>
    `;
  }
}

View.register("app-root", AppRoot);
