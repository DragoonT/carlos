/**
 * @file The page's half of the access layer: the script that forwards the access shim's
 * `carlos-access` events to the shell as a console line carrying the frame's token, the parsed
 * detail and the frame's real origin, and the permissions the protocol knows. The backend's
 * main-world shim is listed beside it in the registry until its source moves here.
 */

/** The permissions an access ask may want. @type {string[]} */
export const ACCESS_WANT = ["camera", "microphone", "location", "clipboard-read"];

/** The uses an access stop report may name. @type {string[]} */
export const ACCESS_STOP = ["camera", "microphone", "location"];

/**
 * The script that forwards the access shim's `carlos-access` events to the shell as a console line
 * carrying the frame's token, the parsed detail and the frame's real origin: the page cannot read
 * the token to speak for it (`docs/permissions.md`, "How a frame's web permission reaches the
 * broker").
 * @param {string} token
 * @returns {string}
 */
export const accessScript = (token) => `(() => {
  const token = ${JSON.stringify(token)};
  addEventListener("carlos-access", (event) => {
    const detail = event.detail;
    if (typeof detail !== "string" || detail.length > 2000) return;
    let access;
    try { access = JSON.parse(detail); } catch (error) { return; }
    console.log(token + JSON.stringify({ access, origin: location.origin }));
  }, true);
})();`;

/** @type {import("./index.js").Layer} */
export const accessRelay = {
  name: "access-relay",
  descriptorName: "carlos-access",
  world: "isolated",
  runAt: "document-start",
  allFrames: true,
  matchAboutBlank: true,
  kinds: ["tab", "private", "site", "app"],
  replaces: [],
  wraps: [],
  listens: ["carlos-access"],
  answers: "console line",
  urlPatterns: (context) => context.urlPatterns ?? ["http://*/*", "https://*/*"],
  source: ({ fieldToken, token }) => accessScript(fieldToken ?? token ?? ""),
};

/** @type {import("./index.js").Layer} */
export const access = {
  name: "access",
  world: "main",
  runAt: "document-start",
  allFrames: true,
  matchAboutBlank: true,
  kinds: ["tab", "private", "site", "app", "component", "preview"],
  replaces: [],
  wraps: [
    "navigator.mediaDevices.getUserMedia",
    "navigator.getUserMedia",
    "navigator.webkitGetUserMedia",
    "navigator.geolocation.getCurrentPosition",
    "navigator.geolocation.watchPosition",
    "navigator.clipboard.read",
    "navigator.clipboard.readText",
    "MediaStreamTrack.prototype.stop",
  ],
  listens: [],
  answers: "carlos-access event, to the access relay",
  deliveredBy: "backend",
};
