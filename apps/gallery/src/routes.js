export default {
  "/": { name: "gallery", title: "Gallery", view: "gallery-grid" },
  "/photo/:name": { name: "photo", title: "Photo", view: "gallery-viewer" },
};
