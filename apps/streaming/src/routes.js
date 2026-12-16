export default {
  "/": { name: "streaming-home", title: "Streaming", view: "streaming-home" },
  "/films": { name: "streaming-films", title: "Films", view: "streaming-films" },
  "/shorts": { name: "streaming-shorts", title: "Shorts", view: "streaming-shorts" },
  "/providers": { name: "streaming-providers", title: "Providers", view: "streaming-providers" },
  "/search": { name: "streaming-search", title: "Search", view: "streaming-search" },
  "/film/:id": { name: "streaming-film", title: "Film", view: "streaming-film" },
  "/film/:id/play": { name: "streaming-film-play", title: "Play", view: "streaming-player" },
};
