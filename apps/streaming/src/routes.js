export default {
  "/": { name: "streaming", title: "Streaming", view: "streaming-home" },
  "/film/:id": { name: "film", title: "Film", view: "streaming-film" },
  "/film/:id/play": { name: "film-play", title: "Film", view: "streaming-player" },
};
