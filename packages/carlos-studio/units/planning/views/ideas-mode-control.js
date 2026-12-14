import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import planning from "../controllers/planning.js";

const MODES = [
  { value: "board", label: "Board" },
  { value: "hooks", label: "Hooks" },
];

/** The Ideas page's switch between the board and the hook library. */
export default defineComponent({
  tag: "planning-ideas-mode-control",
  props: {
    id: "",
    ideasMode: T.string({ defaultValue: "board", sync: "planning" }),
  },

  render() {
    return html`
      <lc-segmented size="sm" .value=${this.ideasMode} .options=${MODES}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => planning.setIdeasMode(e.detail.value)}></lc-segmented>
    `;
  },
});
