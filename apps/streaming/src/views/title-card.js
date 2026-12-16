/**
 * @file The title card drawn wherever a film has no poster: a solid colour from the film's id,
 * the title in white at a light weight sized to fit two to four lines, and the year in the corner.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { titleCardColor, titleCardLayout } from "../lib/title-card.ts";

class FilmTitleCard extends View.props({
  id: "",
  title: "",
  year: "",
  width: 112,
  height: 160,
}) {
  render() {
    const layout = titleCardLayout(this.title, { width: Number(this.width) || 112, height: Number(this.height) || 160 });
    const color = titleCardColor(this.id);
    const label = this.year.length > 0 ? this.title + " (" + this.year + ")" : this.title;
    return html`<div class="st-titlecard" style=${"background:" + color + ";--st-tc-size:" + String(layout.fontSize) + "px"} role="img" aria-label=${label}>
      <span class="st-titlecard-lines">${layout.lines.map((line, index) => html`${index > 0 ? html`<br>` : nothing}${line}`)}</span>
      ${this.year.length > 0 ? html`<span class="st-titlecard-year">${this.year}</span>` : nothing}
    </div>`;
  }
}

View.register("streaming-title-card", FilmTitleCard);
