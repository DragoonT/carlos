/**
 * @file A record: its sleeve and facts, the one play block (which toggles while this record plays)
 * and shuffle, then its songs. A song tapped plays the record from there and the page stays; a
 * record with many artists orders its songs by title and draws no numbers.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import music from "../controllers/music.js";
import { pauseIcon, playIcon } from "../lib/glyphs.js";
import { albumIdFromParam, hasManyArtists, timeText, yearText } from "../lib/music.js";
import { durationText, songCount, totalDuration } from "../lib/format.js";

class MusicRecord extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    const album = music.albumFor(albumIdFromParam(this.id));
    if (album === null) return html`<div class="music-app"><music-strip></music-strip></div>`;
    const many = hasManyArtists(album);
    const year = yearText(album.year);
    const status = music.playStatus.value;
    const info = music.currentInfo.value;
    const here = info?.albumId === album.id;
    const opening = here && status.state === "opening";
    const playing = opening || (here && status.state === "playing");
    const songsLine = songCount(album.tracks.length);
    const length = durationText(totalDuration(album.tracks));
    const artistName = album.artist.length > 0 ? album.artist : t("music.manyArtists");
    const currentId = info?.trackId ?? "";
    return html`<div class="music-app">
      <div class="page-head">
        <button type="button" class="back" aria-label=${t("music.back")} @click=${() => music.goBack()}><lc-icon name="chevron-left" size="22"></lc-icon></button>
        <h1 class="name">${album.name}</h1>
      </div>
      <div class="top">
        <div class="rec"><music-sleeve .albumId=${album.id} .name=${album.name} .artist=${artistName} .cover=${music.coverFor(album.id)}></music-sleeve></div>
        <div class="side">
          <p>${artistName}${year.length > 0 ? html`<br>${year}<br>${songsLine}, ${length}` : html`<br>${songsLine}<br>${length}`}</p>
          <div class="acts">
            <button type="button" class=${"go" + (opening ? " opening" : "")} aria-label=${playing ? t("music.record.pause", { name: album.name }) : t("music.record.play", { name: album.name })} @click=${() => music.toggleAlbum(album.id)}>
              ${playing ? pauseIcon(36) : playIcon(34)}
            </button>
            <button type="button" class="also" aria-label=${t("music.record.shuffle", { name: album.name })} @click=${() => music.shuffleAlbum(album.id)}><lc-icon name="shuffle" size="26"></lc-icon></button>
          </div>
        </div>
      </div>
      <div class=${"body music-scroll" + (many ? " tall" : "")}>
        <div class="song-list">
          ${album.tracks.map((track, index) => {
            const on = currentId.length > 0 && track.id === currentId;
            return key(track.id, html`<button type="button" class=${"song-row" + (on ? " on" : "")} data-track=${track.id} aria-current=${on ? "true" : nothing} @click=${() => music.playTrack(album.id, index)}>
              ${many ? nothing : html`<span class="no num">${String(track.track > 0 ? track.track : index + 1)}</span>`}
              <span class="what">
                <span class="clip">${track.title}</span>
                ${many ? html`<small class="clip">${track.artist}</small>` : nothing}
              </span>
              <span class="len num">${timeText(track.duration)}</span>
            </button>`);
          })}
        </div>
      </div>
      <music-strip></music-strip>
    </div>`;
  }
}

View.register("music-record", MusicRecord);
