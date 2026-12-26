export default {
  "/": { name: "sessions", title: "Lightcode", view: "lightcode-sessions" },
  "/session/:computer/:key": { name: "session", title: "Lightcode", view: "lightcode-session" },
  "/session/:computer/:key/page/:page": { name: "page", title: "Lightcode", view: "lightcode-page" },
  "/session/:computer/:key/page/:page/:node": { name: "folder", title: "Lightcode", view: "lightcode-page" },
  "/session/:computer/:key/item/:page/:node": { name: "item", title: "Lightcode", view: "lightcode-page" },
};
