import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";

const PLACES = [
  { path: "/deals", name: "Deals", icon: "briefcase", match: ["/deal"] },
  { path: "/media-kit", name: "Media kit", icon: "file-text" },
];

/** @param {string} path @param {string[]} [match] */
const isOn = (path, match = []) => {
  const here = currentRoute.value?.path ?? "";
  if (here === path) return true;
  if (path === "/deals" && here === "/") return true;
  return match.some((prefix) => here === prefix || here.startsWith(`${prefix}/`));
};

class AppRoot extends View {
  render() {
    const editing = (currentRoute.value?.name ?? "").startsWith("deal");
    return html`
      <main class="deals-app ${editing ? "editing" : "browsing"}">
        <aside class="deals-nav" aria-label="Deals">
          <div class="deals-brand">Deals</div>
          <nav class="deals-places">
            ${PLACES.map((place) => html`
              <button class="deals-place ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
                <lc-icon name=${place.icon} size="16"></lc-icon>
                <span>${place.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="deals-bar">
          <button class="deals-title" aria-label="Deals" @click=${() => navigate("/deals")}>Deals</button>
          <span class="deals-spacer"></span>
          <button class="deals-link" @click=${() => navigate("/deals")}>Deals</button>
          <button class="deals-link" @click=${() => navigate("/media-kit")}>Media kit</button>
        </header>
        <section class="deals-body"><app-container></app-container></section>
        <nav class="deals-tabs" aria-label="Deals">
          ${PLACES.map((place) => html`
            <button class="deals-tab ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
              <lc-icon name=${place.icon} size="18"></lc-icon>
              <span>${place.name}</span>
            </button>`)}
        </nav>
      </main>
    `;
  }
}

View.register("app-root", AppRoot);
