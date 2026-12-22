export default {
  "/": { name: "collection", title: "Music", view: "music-collection" },
  "/artist/:name": { name: "artist", title: "Artist", view: "music-artist" },
  "/album/:id": { name: "album", title: "Album", view: "music-record" },
  "/now": { name: "now", title: "Now playing", view: "music-now" },
};
