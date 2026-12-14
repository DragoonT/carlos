import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";

class AppRoot extends View {
  render() {
    const route = currentRoute.value;
    const editing = route?.name === "video-project" || route?.name === "video-project-studio";
    return html`
      <main class="video-app ${editing ? "editing" : "browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${() => navigate("/")}>Video</button>
          <span class="video-spacer"></span>
          <a class="video-link" href="/" data-no-router>Projects</a>
        </header>
        <section class="video-body"><app-container></app-container></section>
      </main>
    `;
  }
}

View.register("app-root", AppRoot);
