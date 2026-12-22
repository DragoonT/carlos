/**
 * @file One view draws every layer's rows from the board model (`lib/keyboard-board.js`).
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { keyPart } from "./carlos-keyboard-parts.js";

/** @import { Row } from "../lib/keyboard-board.js" */

class KeyboardBoard extends View.props({
  rows: /** @type {import("@lightstart/light/types").TypeDefinition<Row[]>} */ (T.array({ attribute: false, defaultValue: [] })),
  down: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
}) {
  render() {
    return html`${this.rows.map((row) => html`<div class=${"keyrow" + (row.inset ? " inset" : "")}>${row.keys.map((key) => keyPart(key, this.down))}</div>`)}`;
  }
}

View.register("carlos-keyboard-board", KeyboardBoard);
