/**
 * @file The home's lines for the notifications that wait: one for each app, the newest first, with
 * what the newest says and how many more there are. Messages has a line of its own (`lock-lines.js`),
 * and a notice that answers what the person had just done waits for nobody.
 */

/** @import { Notice } from "../controllers/notifications.js" */

const APPS = 3;

/** @typedef {{ app: string, appName: string, label: string, text: string }} NoticeLine a live line of the home */

/**
 * @param {readonly Notice[]} notices the newest first
 * @param {(app: string) => boolean} opens whether carlOS can open that app
 * @returns {NoticeLine[]}
 */
export const noticeLines = (notices, opens) => {
  /** @type {Map<string, Notice[]>} */
  const byApp = new Map();
  for (const notice of notices) {
    if (notice.answer || notice.app === "messages" || !opens(notice.app)) continue;
    const held = byApp.get(notice.app);
    if (held === undefined) byApp.set(notice.app, [notice]);
    else held.push(notice);
  }
  return [...byApp].slice(0, APPS).map(([app, [newest, ...rest]]) => {
    const name = newest.appName.length > 0 ? newest.appName : app;
    const said = [newest.title, newest.text].filter((part) => part.length > 0).join(": ");
    return { app, appName: name, label: name, text: rest.length > 0 ? said + " · +" + String(rest.length) : said };
  });
};
