/**
 * @file The script that stops a page's `tel:`, `sms:` and `mailto:` links and tells the shell, so
 * the system's own sheet asks before anything leaves the page. On a phone it also takes a touch
 * long press on an http(s) link, cancels the page's own menu and selection, and reports the link
 * and its text for the shell's link sheet. While a finger is on a link the link cannot be dragged:
 * Chromium would start a drag at the long press and send the menu event only when the finger
 * lifts. It runs in the isolated world with the frame's token,
 * so a page cannot speak for another frame.
 */

/**
 * @param {string} token
 * @param {{ hold?: boolean }} [options] whether a touch long press on a link is reported too
 * @returns {string}
 */
export const linkScript = (token, options = {}) => {
  const hold = options !== null && typeof options === "object" && options.hold === true;
  const holdCode = hold
    ? `
  const XLINK = "http://www.w3.org/1999/xlink";
  const isEditable = (node) => node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement || (node instanceof HTMLElement && node.isContentEditable);
  const collapse = (value) => String(value || "").replace(/\\s+/g, " ").trim().slice(0, 200);
  const linkText = (anchor) => {
    const own = typeof anchor.innerText === "string" ? anchor.innerText.trim() : "";
    if (own.length > 0) return collapse(own);
    const labelled = (anchor.getAttribute("aria-label") || anchor.getAttribute("title") || "").trim();
    if (labelled.length > 0) return collapse(labelled);
    const image = anchor.querySelector("img[alt]");
    return collapse(image ? image.getAttribute("alt") : "");
  };
  const linkOf = (event) => {
    for (const node of event.composedPath()) {
      if (!(node instanceof Element)) continue;
      if (isEditable(node)) return null;
      if (node.matches("a[href], area[href]") || (node.localName === "a" && (node.hasAttributeNS(XLINK, "href") || node.hasAttribute("xlink:href")))) return node;
    }
    return null;
  };
  let still = [];
  const release = () => {
    for (const [node, value, priority] of still) {
      if (value.length > 0) node.style.setProperty("-webkit-user-drag", value, priority);
      else node.style.removeProperty("-webkit-user-drag");
      if (node.getAttribute("style") === "") node.removeAttribute("style");
    }
    still = [];
  };
  addEventListener("touchstart", (event) => {
    release();
    const anchor = linkOf(event);
    if (!anchor || anchor.getAttribute("draggable") === "true") return;
    for (const node of event.composedPath()) {
      if (node.style && (node === anchor || node.localName === "img")) {
        still.push([node, node.style.getPropertyValue("-webkit-user-drag"), node.style.getPropertyPriority("-webkit-user-drag")]);
        node.style.setProperty("-webkit-user-drag", "none", "important");
      }
      if (node === anchor) break;
    }
  }, { capture: true, passive: true });
  addEventListener("touchend", release, true);
  addEventListener("touchcancel", release, true);
  addEventListener("contextmenu", (event) => {
    if (!(event.sourceCapabilities && event.sourceCapabilities.firesTouchEvents)) return;
    const anchor = linkOf(event);
    if (!anchor) return;
    let url = null;
    try {
      const href = anchor.getAttribute("href") ?? anchor.getAttributeNS(XLINK, "href") ?? anchor.getAttribute("xlink:href") ?? "";
      url = new URL(href, document.baseURI);
    } catch {
      return;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const selection = getSelection();
    if (selection) selection.removeAllRanges();
    console.log(token + JSON.stringify({ hold: url.href, text: linkText(anchor) }));
  }, true);
`
    : "";
  return `(() => {
  const token = ${JSON.stringify(token)};
  const wanted = /^(tel|sms|mailto):/i;
  addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!anchor) return;
    const href = anchor.href || anchor.getAttribute("href") || "";
    if (!wanted.test(href)) return;
    event.preventDefault();
    event.stopPropagation();
    console.log(token + JSON.stringify({ link: href, origin: location.origin }));
  }, true);${holdCode}
})();`;
};

/** @type {import("./index.js").Layer} */
export const links = {
  name: "links",
  descriptorName: "carlos-links",
  world: "isolated",
  runAt: "document-start",
  allFrames: true,
  matchAboutBlank: true,
  kinds: ["tab", "private"],
  replaces: [],
  wraps: [],
  listens: ["click", "contextmenu", "touchstart", "touchend", "touchcancel"],
  answers: "console line",
  urlPatterns: () => ["http://*/*", "https://*/*"],
  source: ({ token, noMenu }) => linkScript(token ?? "", { hold: noMenu === true }),
};
