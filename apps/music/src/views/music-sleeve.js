/**
 * @file A record's sleeve: the cover picture as an `img` with its name for a screen reader, or the
 * sleeve carlOS draws when the record has none (its colour from the album id, paper or press ink
 * by contrast, its name fitted at the lower left).
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing, svg } from "@lightstart/light/html";
import { plainSleeve } from "../lib/music.js";

class MusicSleeve extends View.props({
  albumId: T.string({ defaultValue: "", attribute: false }),
  name: T.string({ defaultValue: "", attribute: false }),
  artist: T.string({ defaultValue: "", attribute: false }),
  cover: T.string({ defaultValue: "", attribute: false }),
  lazy: T.boolean({ defaultValue: false }),
}) {
  render() {
    const label = this.artist.trim().length > 0 ? `${this.name}, ${this.artist}` : this.name;
    if (this.cover.length > 0)
      return html`<img class="sleeve" src=${this.cover} alt=${label} decoding="async" loading=${this.lazy ? "lazy" : "eager"}>`;
    const plain = plainSleeve({ id: this.albumId, name: this.name });
    return html`<svg class="sleeve" viewBox="0 0 300 300" role="img" aria-label=${label}>
      <rect width="300" height="300" fill=${plain.fill}></rect>
      ${plain.lines.map((line) => svg`<text x="18" y=${String(line.y)} font-size=${String(plain.size)} font-weight="700" text-anchor="start" fill=${plain.ink} letter-spacing=${String(-plain.size * 0.025)}>${line.text}</text>`)}
      ${plain.dot ? svg`<circle cx="256" cy="48" r="24" fill=${plain.ink}></circle>` : nothing}
    </svg>`;
  }
}

View.register("music-sleeve", MusicSleeve);
