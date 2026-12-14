import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";
import { installDialogs } from "./dialogs.js";

installDialogs();

const PLACES = [
  { path: "/social/calendar", name: "Calendar", icon: "calendar-days" },
  { path: "/social", name: "Posts", icon: "send", match: ["/social/post"] },
  { path: "/planning", name: "Ideas", icon: "lightbulb", match: ["/planning"] },
  { path: "/series", name: "Series", icon: "repeat", match: ["/series"] },
  { path: "/insights/results", name: "Results", icon: "chart-line", match: ["/insights"] },
  { path: "/social/accounts", name: "Accounts", icon: "at-sign" },
];

/** @param {{ name?: string | null } | null | undefined} route */
const pathOf = (route) => (typeof route?.name === "string" ? route.name : "");

/** @param {string} path @param {string[]} [match] */
const isOn = (path, match = []) => {
  const here = currentRoute.value?.path ?? "";
  if (here === path) return true;
  if (path === "/social" && here === "/") return true;
  return match.some((prefix) => here === prefix || here.startsWith(`${prefix}/`));
};

class AppRoot extends View {
  render() {
    const route = currentRoute.value;
    const editing = pathOf(route).startsWith("posts-post") || pathOf(route).startsWith("posts-idea") || pathOf(route).startsWith("posts-series-editor") || pathOf(route).startsWith("posts-series-new") || pathOf(route).startsWith("posts-account") || pathOf(route).startsWith("posts-strategy");
    return html`
      <main class="posts-app ${editing ? "editing" : "browsing"}">
        <aside class="posts-nav" aria-label="Posts">
          <div class="posts-brand">Posts</div>
          <nav class="posts-places">
            ${PLACES.map((place) => html`
              <button class="posts-place ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
                <lc-icon name=${place.icon} size="16"></lc-icon>
                <span>${place.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="posts-bar">
          <button class="posts-title" aria-label="Posts" @click=${() => navigate("/social")}>Posts</button>
          <span class="posts-spacer"></span>
          <button class="posts-link" @click=${() => navigate("/social")}>Posts</button>
          <button class="posts-link" @click=${() => navigate("/social/calendar")}>Calendar</button>
        </header>
        <section class="posts-body"><app-container></app-container></section>
        <nav class="posts-tabs" aria-label="Posts">
          ${PLACES.map((place) => html`
            <button class="posts-tab ${isOn(place.path, place.match) ? "on" : ""}" @click=${() => navigate(place.path)}>
              <lc-icon name=${place.icon} size="18"></lc-icon>
              <span>${place.name}</span>
            </button>`)}
        </nav>
      </main>
    `;
  }
}

View.register("app-root", AppRoot);
