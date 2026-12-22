/**
 * @file The crate: each artist's name as the divider over their records standing behind it, last
 * played first and larger, "Many artists" last and the system's own after everything.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import music from "../controllers/music.js";
import { recordCount } from "../lib/format.js";

class MusicCrate extends View {
  render() {
    return html`${music.crates.value.map((crate) => key(crate.key, html`<section class=${"crate" + (crate.first ? " first" : "")}>
      <h2>
        <button type="button" class="artist-name" @click=${() => music.openArtist(crate.key)}>${crate.name.length > 0 ? crate.name : t("music.manyArtists")}</button>
        <small>${recordCount(crate.albums.length)}</small>
      </h2>
      <div class="stand">
        ${crate.albums.map((album) => key(album.id, html`<button type="button" class="rec" data-album=${album.id} aria-label=${album.name} @click=${() => music.openAlbum(album.id)}>
          <music-sleeve .albumId=${album.id} .name=${album.name} .artist=${album.artist.length > 0 ? album.artist : t("music.manyArtists")} .cover=${music.coverFor(album.id)} ?lazy=${true}></music-sleeve>
        </button>`))}
      </div>
    </section>`))}`;
  }
}

View.register("music-crate", MusicCrate);
