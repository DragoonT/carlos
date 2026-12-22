/**
 * @file An artist's page: the name and counts, Play all and Shuffle all, and their records by year
 * with their sleeves and years.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import music from "../controllers/music.js";
import { playIcon } from "../lib/glyphs.js";
import { artistKeyFromParam, yearText } from "../lib/music.js";
import { recordCount, songCount } from "../lib/format.js";

class MusicArtist extends View.props({
  name: T.string({ defaultValue: "" }),
}) {
  render() {
    const artistKey = artistKeyFromParam(this.name);
    const crate = music.crateFor(artistKey);
    const name = crate !== null && crate.name.length > 0 ? crate.name : crate !== null ? t("music.manyArtists") : artistKey;
    const albums = crate?.albums ?? [];
    const tracks = albums.flatMap((album) => album.tracks);
    return html`<div class="music-app">
      <div class="page-head">
        <button type="button" class="back" aria-label=${t("music.back")} @click=${() => music.goBack()}><lc-icon name="chevron-left" size="22"></lc-icon></button>
        <h1 class="name">${name}</h1>
      </div>
      ${crate === null ? nothing : html`<div class="under">${recordCount(albums.length)}, ${songCount(tracks.length)}</div>
      <div class="body music-scroll">
        <div class="acts">
          <button type="button" class="go" aria-label=${t("music.artist.playAll")} @click=${() => music.playArtist(artistKey)}>${playIcon(34)}</button>
          <button type="button" class="also" aria-label=${t("music.artist.shuffleAll")} @click=${() => music.shuffleArtist(artistKey)}><lc-icon name="shuffle" size="26"></lc-icon></button>
        </div>
        <div class="shelf two">
          ${albums.map((album) => {
            const year = yearText(album.year);
            return key(album.id, html`<button type="button" class="rec" data-album=${album.id} aria-label=${year.length > 0 ? `${album.name}, ${year}` : album.name} @click=${() => music.openAlbum(album.id)}>
              <music-sleeve .albumId=${album.id} .name=${album.name} .artist=${album.artist.length > 0 ? album.artist : t("music.manyArtists")} .cover=${music.coverFor(album.id)} ?lazy=${true}></music-sleeve>
              ${year.length > 0 ? html`<span class="yr num">${year}</span>` : nothing}
            </button>`);
          })}
        </div>
      </div>`}
      <music-strip></music-strip>
    </div>`;
  }
}

View.register("music-artist", MusicArtist);
