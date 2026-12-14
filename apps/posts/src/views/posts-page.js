import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class PostsPage extends View {
  render() {
    return html`<div class="posts-page"><social-posts-list-view .uri=${routeUri()}></social-posts-list-view></div>`;
  }
}

View.register("posts-page", PostsPage);
