import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class StrategyPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><planning-strategy-view .id=${this.id}></planning-strategy-view></div>`;
  }
}

View.register("strategy-page", StrategyPage);
