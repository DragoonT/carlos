import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";
import studio from "@carlos/studio/controllers/studio.js";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";
import { dialogs } from "@carlos/studio/host/index.js";
import { pickLibrary } from "../lib/seams.js";
import { installDialogs } from "./dialogs.js";

installDialogs();

class AppRoot extends View {
  render() {
    const route = currentRoute.value;
    const editing = route?.name === "image-project";
    const templates = route?.name === "image-templates";
    return html`
      <main class="image-app ${editing ? "editing" : "browsing"}">
        <header class="image-bar">
          <button class="image-title" aria-label="Projects" @click=${() => navigate("/")}>Image</button>
          <span class="image-spacer"></span>
          ${editing
            ? html`<button class="image-link" @click=${() => this._pick()}>Pick media</button>`
            : html`<button class="image-link" @click=${() => this._new()}>New</button>`}
          <button class="image-link ${templates ? "on" : ""}" @click=${() => navigate("/templates")}>Templates</button>
          <button class="image-link ${route?.name === "image-projects" ? "on" : ""}" @click=${() => navigate("/")}>Projects</button>
        </header>
        <section class="image-body"><app-container></app-container></section>
      </main>
    `;
  }

  async _new() {
    const name = await dialogs.prompt("Name the image", { value: "Untitled image" });
    const title = (name ?? "").trim();
    if (!title) return;
    const made = await studio.createProject({ name: title, kind: "image", format: "portrait-45", open: true });
    if (made?.ok === false) dialogs.message((made.errors || []).join("; ") || "The image could not be made.", { kind: "error" });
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

View.register("app-root", AppRoot);
