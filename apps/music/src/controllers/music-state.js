/**
 * @file What Music is holding that is not the route: the place of the collection (artists,
 * records or songs), where it was scrolled, and the folded name of the artist last played, whose
 * crate stands first and larger. All are bound to the `resume` adapter, so an app carlOS puts to
 * sleep comes back where it was. The route carries the rest, and `media.now` tells the app on
 * waking what plays.
 */
import { defineController } from "@lightstart/light/controller";

/** @typedef {"artists" | "records" | "songs"} Place */

export const musicState = defineController({
  name: "music-state",

  props: {
    place: /** @type {Place} */ ("artists"),
    scroll: 0,
    lastArtist: "",
  },

  sync: {
    place: "resume",
    scroll: "resume",
    lastArtist: "resume",
  },

  /** @param {number} top */
  setScroll(top) {
    this.scroll = top;
  },

  /** @param {Place} place */
  setPlace(place) {
    if (this.place === place) return;
    this.place = place;
    this.scroll = 0;
  },

  /** @param {string} artist */
  setLastArtist(artist) {
    if (this.lastArtist !== artist) this.lastArtist = artist;
  },
});

export default musicState;
