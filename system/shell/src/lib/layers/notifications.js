/**
 * @file The notifications shim, injected by the backend in the main world and guarding itself by
 * host. Its source moves into this registry in a later step; until then it is listed here so the
 * registry names every layer a frame sees.
 */

/** @type {import("./index.js").Layer} */
export const notifications = {
  name: "notifications",
  world: "main",
  runAt: "document-start",
  allFrames: true,
  matchAboutBlank: true,
  kinds: ["tab", "private", "site", "app", "component", "preview"],
  replaces: ["window.Notification", "ServiceWorkerRegistration.prototype.showNotification"],
  wraps: ["navigator.permissions.query"],
  listens: [],
  answers: "binding __carlosNotify",
  deliveredBy: "backend",
};
