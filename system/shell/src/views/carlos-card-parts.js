/**
 * @file The card's quick actions and its long list: Carlos's own actions as tiles in two columns,
 * grouped by the level of the thing they act on, with the mustache mark before each title. The
 * words are the caller's; this file draws them.
 */
import { html, key, nothing, svg } from "@lightstart/light/html";
import { label } from "../lib/carlos-work.js";
import { MUSTACHE } from "./carlos-boot.js";

/** @import { ActionGroup, QuickAction } from "../lib/quick-actions.js" */
/** @import { Thing } from "@carlos/ai" */

/** @typedef {ReturnType<typeof html>} Template */
/** @typedef {Pick<Thing, "type">} Typed */
/** @typedef {readonly [string, string]} Word */

/** @type {Record<string, Word>} */
const TITLES = {
  reply: ["actionReply", "Reply"],
  remind: ["actionRemind", "Remind me"],
  summarize: ["actionSummarize", "Summarize"],
  explain: ["actionExplain", "Explain"],
  translate: ["actionTranslate", "Translate"],
  send: ["actionSend", "Send to…"],
  text: ["actionText", "Text someone"],
  newReminder: ["actionNewReminder", "New reminder"],
  openApp: ["actionOpenApp", "Open an app"],
  setting: ["actionSetting", "Change a setting"],
};

/** @type {Record<string, Word>} */
const REQUESTS = {
  reply: ["actionReplyRequest", "Reply that "],
  remind: ["actionRemindRequest", "Remind me about this "],
  summarize: ["actionSummarizeRequest", "Summarize this"],
  explain: ["actionExplainRequest", "Explain this in plain words"],
  translate: ["actionTranslateRequest", "Translate this"],
  send: ["actionSendRequest", "Send this to "],
  text: ["actionTextRequest", "Text "],
  newReminder: ["actionNewReminderRequest", "Remind me to "],
  openApp: ["actionOpenAppRequest", "Open "],
  setting: ["actionSettingRequest", "Turn on "],
};

/** @type {Record<string, Word>} */
const ASK = {
  message: ["askMessage", "Ask about this message"],
  conversation: ["askConversation", "Ask about this conversation"],
  text: ["askText", "Ask about this text"],
  image: ["askPicture", "Ask about this picture"],
  link: ["askLink", "Ask about this link"],
  bookmark: ["askLink", "Ask about this link"],
  person: ["askPerson", "Ask about this person"],
  contact: ["askContact", "Ask about this contact"],
  task: ["askTask", "Ask about this task"],
  app: ["askApp", "Ask about this app"],
  page: ["askPage", "Ask about this page"],
  track: ["askSong", "Ask about this song"],
  album: ["askAlbum", "Ask about this album"],
  photo: ["askPhoto", "Ask about this photo"],
};

/** @type {Record<string, Word>} */
const GROUPS = {
  message: ["groupMessage", "This message"],
  conversation: ["groupConversation", "The conversation"],
  text: ["groupText", "This text"],
  image: ["groupPicture", "This picture"],
  link: ["groupLink", "This link"],
  bookmark: ["groupLink", "This link"],
  person: ["groupPerson", "This person"],
  contact: ["groupContact", "This contact"],
  task: ["groupTask", "This task"],
  app: ["groupApp", "This app"],
  page: ["groupPage", "This page"],
  track: ["groupSong", "This song"],
  album: ["groupAlbum", "This album"],
  photo: ["groupPhoto", "This photo"],
};

/**
 * @param {Record<string, Word>} table
 * @param {string} id
 * @returns {string}
 */
const wordOf = (table, id) => {
  const entry = table[id];
  if (entry === undefined) return id;
  return label("carlos." + entry[0], entry[1]);
};

/** @param {string} id @returns {string} */
export const titleOf = (id) => wordOf(TITLES, id);

/** @param {string} id @returns {string} */
export const requestOf = (id) => wordOf(REQUESTS, id);

/**
 * The field's placeholder for what the card is about, or for asking generally.
 * @param {unknown} pointed
 * @param {readonly Typed[]} chain
 * @returns {string}
 */
export const askPlaceholder = (pointed, chain) => {
  if (pointed === null) return label("carlos.askCarlos", "Ask Carlos");
  const inner = chain[0];
  if (inner === undefined) return label("carlos.askThing", "Ask about this");
  return wordOf(ASK, inner.type) === inner.type ? label("carlos.askThing", "Ask about this") : wordOf(ASK, inner.type);
};

/**
 * A group's title: the level's kind for Carlos's own and the front app's actions, or other apps.
 * @param {ActionGroup} group
 * @param {readonly Typed[]} chain
 * @returns {string}
 */
export const groupTitle = (group, chain) => {
  if (group.key === "apps" || group.level === null) return label("carlos.groupOtherApps", "Other apps");
  const level = chain[group.level];
  if (level === undefined) return label("carlos.groupThing", "This");
  const entry = GROUPS[level.type];
  return entry === undefined ? label("carlos.groupThing", "This") : label("carlos." + entry[0], entry[1]);
};

/** @returns {Template} */
const ownMark = () =>
  html`<span class="qa-own" aria-hidden="true"><svg viewBox="6 76 244 102" width="18">${svg`<path d=${MUSTACHE}></path>`}</svg></span>`;

/**
 * @param {QuickAction} action
 * @param {(id: string) => void} onChoose
 * @returns {Template}
 */
const actionButton = (action, onChoose) =>
  html`<button type="button" class="qa" @click=${() => onChoose(action.id)}>${ownMark()}<span>${action.title}</span></button>`;

/**
 * The two-column grid of quick actions, with More in the last place when there are more.
 * @param {readonly QuickAction[]} actions
 * @param {boolean} more
 * @param {(id: string) => void} onChoose
 * @param {() => void} onMore
 * @returns {Template}
 */
export const actionGrid = (actions, more, onChoose, onMore) => html`<div class="cc-quick">
  ${actions.map((action) => key(action.id, actionButton(action, onChoose)))}
  ${more
    ? key("more", html`<button type="button" class="qa" @click=${() => onMore()}><span class="qa-more" aria-hidden="true"><lc-icon name="os-more"></lc-icon></span><span>${label("carlos.more", "More")}</span></button>`)
    : nothing}
</div>`;

/**
 * The long list: groups by level, each with its actions in the same two-column grid.
 * @param {readonly ActionGroup[]} groups
 * @param {readonly Typed[]} chain
 * @param {(id: string) => void} onChoose
 * @returns {Template}
 */
export const actionGroups = (groups, chain, onChoose) => html`<div class="cc-list">
  ${groups.map((group) => key(group.key + ":" + String(group.level), html`<div class="cc-group">${groupTitle(group, chain)}</div>${actionGrid(group.actions, false, onChoose, () => undefined)}`))}
</div>`;
