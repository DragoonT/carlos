/**
 * @file The app's frame: the bar with its name and, on a project, the way back, over the list or
 * the open project.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";
import audio from "../controllers/audio.js";

class AudioRoot extends View {
  updated() {
    if (typeof document === "undefined") return;
    const size = audio.compact.value ? "compact" : "expanded";
    if (document.documentElement.dataset.size !== size) document.documentElement.dataset.size = size;
  }

  render() {
    const route = currentRoute.value;
    const detail = route?.name === "audio-project";
    const current = audio.current.value;
    return html`
      <main class="aud-app ${detail ? "detail" : "list"}">
        <header class="aud-bar">
          <a class="aud-title" href="/" @click=${(/** @type {Event} */ event) => { event.preventDefault(); audio.close(); navigate("/"); }}>Audio</a>
          ${detail && current !== null ? html`<span class="aud-bar-name">${current.name}</span>` : ""}
          <span class="aud-spacer"></span>
          ${detail
            ? html`<a class="aud-link" href="/" @click=${(/** @type {Event} */ event) => { event.preventDefault(); audio.close(); navigate("/"); }}>All projects</a>`
            : html`<span class="aud-hint">${audio.rows.value.length}</span>`}
        </header>
        <section class="aud-body"><app-container></app-container></section>
      </main>
    `;
  }
}

View.register("audio-root", AudioRoot);
