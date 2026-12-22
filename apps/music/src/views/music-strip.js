/**
 * @file The strip at the foot of the collection, an artist and a record: the sleeve of what plays,
 * its title and artist, and Play/Pause and Next. A tap on the sleeve or words opens now playing.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { problemText } from "../lib/format.js";
import music from "../controllers/music.js";
import { nextIcon, pauseIcon, playIcon } from "../lib/glyphs.js";

class MusicStrip extends View {
  render() {
    const info = music.currentInfo.value;
    if (info === null) return nothing;
    const { state, problem } = music.playStatus.value;
    const playing = state === "playing";
    const active = playing || state === "opening";
    const artist = info.artist.length > 0 ? info.artist : music.albumFor(info.albumId)?.artist ?? "";
    const label = artist.length > 0 ? artist : t("music.manyArtists");
    return html`<div class="strip">
      <button type="button" class="strip-main" @click=${() => music.openNow()}>
        <music-sleeve .albumId=${info.albumId} .name=${info.albumName} .artist=${label} .cover=${info.cover}></music-sleeve>
        <span class="t">
          <span class="clip">${info.title}</span>
          <small class="clip">${state === "failed" ? problemText(problem) : label}</small>
        </span>
      </button>
      <button type="button" class="strip-control" aria-label=${active ? t("music.controls.pause") : t("music.controls.play")} @click=${() => music.toggle()}>
        ${active ? pauseIcon(26) : playIcon(26)}
      </button>
      <button type="button" class="strip-control" aria-label=${t("music.controls.next")} @click=${() => music.next()}>${nextIcon(22)}</button>
    </div>`;
  }
}

View.register("music-strip", MusicStrip);
