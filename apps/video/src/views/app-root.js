import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";
import { dialogs } from "@carlos/studio/host/index.js";
import { pickLibrary } from "../lib/seams.js";
import { installDialogs } from "./dialogs.js";

installDialogs();

class AppRoot extends View {
  render() {
    const route = currentRoute.value;
    const editing = route?.name === "video-project";
    const templates = route?.name === "video-templates";
    return html`
      <main class="video-app ${editing ? "editing" : "browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${() => navigate("/")}>Video</button>
          <span class="video-spacer"></span>
          ${editing ? html`<button class="video-link" @click=${() => this._pick()}>Pick media</button>` : ""}
          <button class="video-link ${templates ? "on" : ""}" @click=${() => navigate("/templates")}>Templates</button>
          <button class="video-link ${RouteIsProjects(route) ? "on" : ""}" @click=${() => navigate("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `;
  }

  async _pick() {
    const items = await pickLibrary();
    if (items.length === 0) {
      dialogs.message("No media picked.", { kind: "info" });
      return;
    }
    for (const item of items)
      await studioDoc.insertItem({
        id: `asset:${item.uri}`,
        kind: "asset",
        label: item.name,
        icon: "image",
        category: item.kind,
        asset: { uri: item.uri, kind: item.kind, ext: item.ext },
      });
  }
}

/** @param {{ name?: string | null } | null | undefined} route */
function RouteIsProjects(route) {
  return route?.name === "video-projects";
}

View.register("app-root", AppRoot);
