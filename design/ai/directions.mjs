// The AI canvas: Carlos, the assistant asked by holding the mustache. Drawn in carlOS's Mustache look
// (the Cobalt theme): the home's ground and cream ink under everything. Carlos himself is the mustache,
// lifted off the bar, and one card in the system's second colour: beside the thing it was carried to,
// or over the bar when nothing was pointed at. Only the lock answers in its own lines. The Mustache
// home, lock and PIN of the mobile canvas sit underneath as whole boards.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss, toggle } from "../system/kit.mjs";
import { statusBar, navbar, appIcon } from "../system/tags.mjs";
import { themeClasses } from "../system/tokens.mjs";

const W = 390;
const H = 844;

const css = `
.phone { position: absolute; inset: 0; overflow: hidden; background: var(--ground); color: var(--text); }
/* The real screen underneath: the mobile canvas's own board, whole, at this phone's size. */
.bg { position: absolute; inset: 0; }
.bg iframe { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; border: 0; pointer-events: none; }

/* The hold: a 3 px line in the ink along the top edge of the bar, grown out from the mustache. */
.holdline { position: absolute; left: 50%; bottom: 54px; transform: translateX(-50%); width: 156px; height: 3px; background: var(--text); z-index: 25; }
.finger { position: absolute; border-radius: 50%; background: color-mix(in srgb, var(--text) 20%, transparent); box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 30%, transparent); z-index: 26; }

/* The microphone's dot, in the status bar's right group before the signal. */
.micdot { position: absolute; top: 19px; right: 145px; z-index: 24; width: 7px; height: 7px; border-radius: 50%; background: var(--text); }

/* The full screen in the home's lines (the voice's setup): the home's ground and ink above the bar, the status bar and the bar left alone. */
.cface { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 20; display: flex; flex-direction: column; overflow: hidden; padding: 26px 24px 8px; background: var(--ground); color: var(--text); }
.cf-in { display: flex; flex-direction: column; min-height: 0; }
.cf-hi { margin: 10px 0 0 -1px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }

/* The lines: the home's two columns, a small uppercase label left, the text right. */
.cf-lines { display: grid; grid-template-columns: 88px 1fr; gap: 14px 12px; margin: 26px 0 0; align-items: baseline; }
.cf-lines dt { line-height: 1.5; }
.cf-lines dd { margin: 0; min-width: 0; font: 400 16px/1.4 var(--font); overflow-wrap: anywhere; }
.cf-lines dd.pending { color: var(--text2); }
.cf-thumb { display: inline-block; width: 28px; height: 28px; margin-left: 10px; vertical-align: middle; background: url(../assets/wallpaper-dawn.png) center / cover; }
.cf-note { margin: 18px 0 0; font: var(--type-caption); color: var(--text2); }

/* The voice while listening: short vertical ticks in the ink, heights varying. */
.cf-level { display: flex; align-items: center; gap: 3px; height: 48px; margin: 24px 0 0; }
.cf-level i { width: 4px; flex: none; background: var(--text); }

/* The actions at the foot, by the thumb: words in the ink; Send the one solid block. */
.cf-acts { display: flex; align-items: center; justify-content: flex-end; gap: 20px; margin-top: auto; padding: 0 0 6px; }
.cf-act { display: flex; align-items: center; min-height: 44px; padding: 0 10px; border: 0; background: none; color: var(--text); font: 400 17px/1 var(--font); }
.cf-act.commit { height: 48px; padding: 0 22px; background: var(--text); color: var(--ground); font-weight: 600; }
.cf-act.dim { opacity: 0.4; }

/* Behind the lock: Carlos's lines in the lock's own grammar, then the PIN's own. */
.locknote { position: absolute; left: 24px; right: 24px; top: 424px; z-index: 6; }
.pinmu { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--ground); color: var(--text); }
.mu-pintop { display: flex; flex-direction: column; align-items: center; gap: 16px; padding-top: 52px; }
.mu-pintime { font: 300 34px/1 var(--font); letter-spacing: -0.02em; }
.mu-pintop .mu-date { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.pin-carlos { margin: 22px 24px 0; }
.pin-carlos .cf-lines { margin: 0; grid-template-columns: 76px 1fr; gap: 8px 12px; }
.pin-carlos .caption { margin-top: 6px; }
.mu-dots { display: flex; justify-content: center; gap: 18px; margin: 26px 0 0; }
.mu-dots i { width: 12px; height: 12px; box-shadow: inset 0 0 0 2px var(--text); }
.mu-dots i.on { background: var(--text); }
.mu-pad { display: grid; grid-template-columns: repeat(3, 1fr); margin: auto 24px 0; }
.mu-key { height: 78px; display: grid; place-items: center; font: 300 36px/1 var(--font); }
.mu-key svg { width: 28px; height: 28px; }
.mu-cancel { text-align: center; padding: 18px 0 40px; font: 400 15px/1 var(--font); }

/* Native screens: Settings › AI and its models, themed in Cobalt like every screen. */
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; padding-bottom: var(--navbar-clear); }
.head { padding: 4px 16px 0; flex: none; }
.headtitle { margin-top: 2px; font: 300 34px/1.15 var(--font); letter-spacing: -0.01em; }
.setrow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.setrow .k2 { display: grid; place-items: center; width: 40px; height: 40px; flex: none; color: var(--text); }
.setrow .grow { min-width: 0; }
.setrow .nm { font: 300 20px/1.2 var(--font); }
.val { display: flex; align-items: center; gap: 6px; margin-left: auto; flex: none; font: var(--type-caption); color: var(--text2); white-space: nowrap; }
.val b { font: 400 15px/1.2 var(--font); color: var(--text); }
.sect { margin: 18px 16px 4px; }
.reach { display: flex; align-items: center; gap: 6px; color: var(--text); }
.dot { width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--text); }

.mrow { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 0 16px; }
.mrow .grow { min-width: 0; }
.mrow .nm { font: var(--type-body); }
.mrow .meta { margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.radio { width: 20px; height: 20px; flex: none; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--text2); }
.radio.on { box-shadow: inset 0 0 0 6px var(--text); }
.toggle.on { background: var(--text); }
.toggle.on::after { background: var(--ground); }

/* Settings › AI as built: plain rows without the icon squares, a back chevron and the page line. */
.topline { display: flex; align-items: center; gap: 14px; padding-top: 4px; }
.pagecap { margin: 8px 0 10px; font: 400 15px/1.4 var(--font); color: var(--text2); }
.arow { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 16px; }
.arow .grow { min-width: 0; }
.arow .nm, .ablock .nm { font: 300 20px/1.2 var(--font); }
.ablock { padding: 12px 16px; }
.ablock .caption { margin-top: 2px; }
.dimrow { opacity: 0.4; }
.segchoice { display: flex; margin: 10px 0 2px; }
.segchoice span { display: flex; align-items: center; min-height: 40px; padding: 0 18px; background: var(--field); color: var(--text2); font: 400 15px/1 var(--font); }
.segchoice span.on { background: var(--text); color: var(--ground); font-weight: 600; }
.actword { font: 400 15px/1 var(--font); color: var(--text); margin-left: 14px; }
.footnote { margin: 18px 16px 0; font: 400 15px/1.45 var(--font); color: var(--text2); }
.hear { font: 400 15px/1 var(--font); color: var(--text); }

/* A sheet over a page (pairing): the layer's colour, its grip and the words at the foot. */
.scrim { z-index: 40; }
.psheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 41; padding: 0 24px calc(18px + var(--navbar-clear)); background: var(--layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.psheet .grip { width: 36px; height: 4px; margin: 10px auto 16px; background: var(--layer-text2); }
.psheet .ptitle { font: 300 30px/1.1 var(--font); letter-spacing: -0.01em; }
.psheet .pnote { margin: 12px 0 0; font: 400 16px/1.45 var(--font); color: var(--layer-text); }
.psheet .pcap { margin: 10px 0 0; font: var(--type-caption); color: var(--layer-text2); }
.psheet .plabel { margin: 16px 0 6px; font: var(--type-caption); color: var(--layer-text2); }
.psheet .pcode { margin: 16px 0 0; padding: 16px 0; background: var(--layer-quiet); text-align: center; font: 300 52px/1 var(--mono); letter-spacing: 0.12em; color: var(--layer-text); }
.psheet .pfield { display: flex; align-items: center; height: 48px; padding: 0 14px; background: var(--layer-quiet); color: var(--layer-text); font: 400 15px/1 var(--mono); white-space: nowrap; overflow: hidden; }
.psheet .pactions { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 18px; }
.psheet .pwords { display: flex; flex-direction: column; align-items: flex-start; margin-top: 10px; }
.psheet .pact { display: flex; align-items: center; min-height: 44px; padding: 0 10px; border: 0; background: none; color: var(--layer-text); font: 400 17px/1 var(--font); }
.psheet .pact.commit { height: 48px; padding: 0 22px; background: var(--layer-primary); color: var(--on-layer-primary); font-weight: 600; }

/* The scanner: a viewfinder's corners over a laptop screen showing the host's terminal and code. */
.scanner { position: relative; display: grid; place-items: center; height: 214px; margin: 16px 0 0; background: var(--night); overflow: hidden; }
.laptop { width: 236px; }
.lap-screen { padding: 10px 14px 8px; background: var(--night); box-shadow: inset 0 0 0 2px var(--steel); }
.lap-bar { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--text2); }
.qrimg { display: grid; gap: 0; width: 116px; aspect-ratio: 1; margin: 8px auto; }
.qrimg i { background: transparent; }
.qrimg i.on { background: var(--text); }
.lap-code { font: 400 10px/1.4 var(--mono); color: var(--text2); text-align: center; }
.lap-base { height: 7px; margin: 0 -16px; background: var(--steel); }
.vcorner { position: absolute; width: 28px; height: 28px; border: 0 solid var(--layer-text); }
.vcorner.tl { left: 16px; top: 16px; border-left-width: 3px; border-top-width: 3px; }
.vcorner.tr { right: 16px; top: 16px; border-right-width: 3px; border-top-width: 3px; }
.vcorner.bl { left: 16px; bottom: 16px; border-left-width: 3px; border-bottom-width: 3px; }
.vcorner.br { right: 16px; bottom: 16px; border-right-width: 3px; border-bottom-width: 3px; }

/* The computer's side: a terminal window, dark and monospaced. */
.termwin { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--night); color: var(--text); }
.tbar { display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 14px; background: var(--steel); color: var(--text); flex: none; }
.tbar .tdot { width: 11px; height: 11px; border-radius: 50%; background: var(--text2); }
.tbar .ttitle { margin-left: 8px; font: var(--type-label); }
.tterm { margin: 0; padding: 10px 16px; flex: 1; overflow: hidden; white-space: pre; font: 400 10px/1 var(--mono); color: var(--text); }

/* The voice while he speaks: the listening ticks, smaller, under the headline. */
.cf-level.small { height: 26px; margin: 14px 0 0; gap: 3px; }
.cf-level.small i { width: 3px; }

/* The system keyboard, as the mobile canvas draws it. It reaches behind the navigation bar. */
.keys { position: absolute; left: 0; right: 0; bottom: 0; z-index: 21; display: grid; grid-template-rows: auto repeat(4, 46px); gap: 7px; padding: 8px 3px calc(8px + var(--navbar-clear)); background: var(--bar); }
.keys .kr { display: flex; gap: 4px; }
.keys .sugg { display: flex; height: 38px; margin: -4px -3px 0; border-bottom: 1px solid var(--surface); }
.keys .sugg span { flex: 1; display: grid; place-items: center; color: var(--text2); font: 400 16px/1 var(--font); }
.keys .sugg span + span { border-left: 1px solid var(--surface); }
.keys .sugg span.best { color: var(--text); font-weight: 600; }
.keys .kr.in { padding: 0 5%; }
.keys .k { display: grid; place-items: center; flex: 1; background: var(--surface); font-size: 20px; }
.keys .k.w { flex: 1.5; font-size: 13px; }
.keys .k.sp { flex: 5; font-size: 14px; color: var(--text); }
.keys .k.go { flex: 1.5; background: var(--accent); color: var(--ground); }
.keys .k svg { width: 20px; height: 20px; }

/* Off: the one word to tap in the line over the bar. */
.offword { font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }

/* The thing under the mustache: a ring in Carlos's two colours, so it reads on a dark app and on a white page. */
.aim { position: absolute; z-index: 19; box-shadow: 0 0 0 2px var(--ground), 0 0 0 4px var(--text); pointer-events: none; }
/* Over a light page the finger and the microphone's dot are drawn dark, as the status bar's own ink is there. */
.onlight .finger { background: color-mix(in srgb, var(--night) 18%, transparent); box-shadow: 0 0 0 1px color-mix(in srgb, var(--night) 35%, transparent); }
.onlight .micdot { background: var(--night); }

/* The mustache carried bare: the mark in the ink with an edge in Carlos's blue and a shadow, a little larger than in the bar. */
.sticker { position: absolute; z-index: 36; color: var(--text); filter: drop-shadow(0 6px 8px color-mix(in srgb, var(--night) 55%, transparent)); }
.sticker .mu-mark { overflow: visible; }
/* Where it was: the bar's own colour over the bar's mark, and the mark's outline in its place. The theme class brings the colours of the screen underneath. */
.muhole { position: absolute; left: 50%; bottom: 6px; z-index: 31; display: grid; place-items: center; width: 72px; height: 48px; margin-left: -36px; }
.muhole.bar { background: var(--bar); }
.muhole .mu-mark { opacity: 0.55; }
/* The card by the thing: the system's second colour, the one every sheet and menu takes, so it never melts into the theme's ground. Small, floating over the app; the mustache sits on its edge. Inside it the roles are the layer's own. */
.ccard { --ground: var(--layer); --text: var(--layer-text); --text2: var(--layer-text2); --field: var(--layer-quiet); position: absolute; z-index: 35; padding: 20px 16px 12px; background: var(--layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.ccard.over { padding: 14px 16px 20px; }
.cc-said { font: 400 15px/1.35 var(--font); color: var(--text2); }
.cc-hi { margin: 8px 0 0 -1px; font: 300 26px/1.15 var(--font); letter-spacing: -0.01em; }
.cc-line { margin: 6px 0 0; font: 400 16px/1.4 var(--font); }
.cc-line.dim { color: var(--text2); }
.cc-acts { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin: 8px -6px 0 0; }
/* Speaking: the voice's ticks at the foot of the card, left of its words. */
.cc-acts .cf-level { margin: 0 auto 0 0; }
/* Asking in the card. Quick actions in the home's grammar: an app's mark and a word, in two columns. */
.cc-quick { display: grid; grid-template-columns: 1fr 1fr; gap: 0 12px; }
.qa { display: flex; align-items: center; gap: 10px; min-height: 44px; min-width: 0; padding: 0; border: 0; background: none; color: var(--text); font: 400 15px/1.2 var(--font); text-align: left; }
.qa carlos-app-mark { flex: none; }
/* Carlos's own actions carry his mark: the mustache in the ground's colour on the ink. */
.qa-own { display: grid; place-items: center; width: 24px; height: 24px; flex: none; background: var(--text); color: var(--ground); }
.qa-more { display: grid; place-items: center; width: 24px; height: 24px; flex: none; }
/* The field and the microphone: tap to type, hold to speak. */
.cc-ask { display: flex; gap: 8px; margin-top: 10px; }
.ccard > .cc-ask:first-child { margin-top: 0; }
.cc-field { flex: 1; min-width: 0; height: 48px; padding: 0 14px; border: 0; background: var(--field); color: var(--text); font: 400 16px/1 var(--font); outline: none; }
.cc-field:focus-visible { box-shadow: inset 0 0 0 2px var(--text); }
.cc-field::placeholder { color: var(--text2); }
.cc-mic { display: grid; place-items: center; width: 48px; height: 48px; flex: none; padding: 0; border: 0; background: var(--field); color: var(--text); }
.cc-mic.on { background: var(--text); color: var(--ground); }
.cc-hear { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; height: 48px; padding: 0 14px; background: var(--field); color: var(--text2); font: 400 15px/1 var(--font); }
.cc-hear .cf-level { margin: 0; flex: none; }
/* One more thing an action needs: choices as blocks. */
.cc-choices { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.cc-choice { min-height: 44px; padding: 0 14px; border: 0; background: var(--field); color: var(--text); font: 400 15px/1 var(--font); }
/* More: the card stretched down to the bar, every action grouped by where it acts; the list scrolls under the field and fades at its foot. */
.ccard.tall { display: flex; flex-direction: column; }
.cc-list { flex: 1; min-height: 0; overflow: hidden; mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent); }
.cc-group { padding: 12px 0 2px; font: 400 15px/1.2 var(--font); color: var(--text2); }
.cc-list > .cc-group:first-child { padding-top: 0; }
`;

const board = (title, tokensCss, body) =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${themeClasses()}\n${css}` }).replace('<html lang="en">', '<html lang="en" data-size="compact">');

// The real screen underneath, from the mobile canvas.
const bg = (file) => `<div class="bg"><iframe src="../mobile/${file}.dc.html" scrolling="no" tabindex="-1"></iframe></div>`;
const homeBg = () => bg("HomeMustache");
const lockBg = () => bg("LockMustache");
const appBg = () => bg("Conversation");
const photosBg = () => bg("Photos");
const pageBg = () => bg("Browser");
const passwordBg = () => bg("HotspotPassword");

const micDot = `<span class="micdot"></span>`;
const fingerAt = (style) => `<span class="finger" style="${style}"></span>`;
const thumb = `<span class="cf-thumb"></span>`;

const mustache = (w, hollow = false) => {
  const style = hollow === "sticker"
    ? "display:block;fill:currentColor;stroke:var(--ground);stroke-width:12;paint-order:stroke fill;stroke-linejoin:round"
    : hollow
      ? "display:block;fill:none;stroke:currentColor;stroke-width:10"
      : "display:block;fill:currentColor";
  return `<svg class="mu-mark" viewBox="6 76 244 102" width="${w}" aria-hidden="true" style="${style}"><path d="M128 114 C136 104 146 101 156 102 C170 104 182 116 195 127 C205 135 217 133 223 124 C229 114 228 99 217 93 C209 89 199 90 192 96 C199 84 214 79 228 83 C242 88 247 106 243 124 C239 146 224 161 200 168 C180 174 160 175 146 172 C138 170 132 165 128 158 Z M 128 114 C 120 104 110 101 100 102 C 86 104 74 116 61 127 C 51 135 39 133 33 124 C 27 114 28 99 39 93 C 47 89 57 90 64 96 C 57 84 42 79 28 83 C 14 88 9 106 13 124 C 17 146 32 161 56 168 C 76 174 96 175 110 172 C 118 170 124 165 128 158 Z"/></svg>`;
};
const aimAt = (style) => `<span class="aim" style="${style}"></span>`;
const stickerAt = (style, w = 48) => `<span class="sticker" style="${style}">${mustache(w, "sticker")}</span>`;
const holeIn = (theme, bar = false) => `<span class="muhole theme-${theme}${bar ? " bar" : ""}">${mustache(26, true)}</span>`;
const card = ({ style, cls = "", said = "", title = "", lines = [], foot = "" }) => `<div class="ccard${cls ? ` ${cls}` : ""}" style="${style}">${said ? `<div class="cc-said">${said}</div>` : ""}${title ? `<div class="cc-hi">${title}</div>` : ""}${lines.map(([text, dim]) => `<div class="cc-line${dim ? " dim" : ""}">${text}</div>`).join("")}${foot}</div>`;
const cardActions = (items, { speaking = false } = {}) => `<div class="cc-acts">${speaking ? smallLevel(12) : ""}${items.map(([label, opt = {}]) => `<button type="button" class="cf-act${opt.commit ? " commit" : ""}">${label}</button>`).join("")}</div>`;
// The card over the bar, on the mustache: a request asked with nothing pointed at.
const barCard = (opts) => card({ cls: "over", style: "left:16px;right:16px;bottom:100px", ...opts });
const overBar = (cardHtml) => `<div class="phone">${homeBg()}${holeIn("cobalt")}${cardHtml}${stickerAt("left:176px;top:736px", 38)}</div>`;
const ownMark = `<span class="qa-own">${mustache(18)}</span>`;
const quickMark = (app) => (app === "carlos" ? ownMark : app === "more" ? `<span class="qa-more">${icon("more", 20)}</span>` : appIcon(app, 24));
// Quick actions: [app, label] pairs; the mark says which app does it, "carlos" is his own, "more" opens the rest.
const quick = (items) => `<div class="cc-quick">${items.map(([app, label]) => `<button type="button" class="qa">${quickMark(app)}<span>${label}</span></button>`).join("")}</div>`;
const groups = (items) => `<div class="cc-list">${items.map(([label, actions]) => `<div class="cc-group">${label}</div>${quick(actions)}`).join("")}</div>`;
// The field and the microphone; with a value the microphone is Send; `hearing` is the microphone held; `noMic` is a phone that cannot hear, with Send in the microphone's place.
const ask = (placeholder, { value = "", hearing = false, noMic = false } = {}) => (hearing
  ? `<div class="cc-ask"><div class="cc-hear">${smallLevel(14)}<span>Let go to send</span></div><button type="button" class="cc-mic on" aria-label="Speaking">${icon("mic", 22)}</button></div>`
  : `<div class="cc-ask"><input class="cc-field" type="text" placeholder="${placeholder}"${value ? ` value="${value}"` : ""}><button type="button" class="cc-mic${value ? " on" : ""}" aria-label="${value || noMic ? "Send" : "Hold to speak"}">${icon(value || noMic ? "send" : "mic", 22)}</button></div>`);
const choices = (items) => `<div class="cc-choices">${items.map((label) => `<button type="button" class="cc-choice">${label}</button>`).join("")}</div>`;
// What can be done anywhere: the six on the card when nothing was pointed at.
const homeQuick = quick([["messages", "Text someone"], ["tasks", "New reminder"], ["music", "Play music"], ["photos", "Find a photo"], ["settings", "Change a setting"], ["more", "More"]]);

const level = () => `<div class="cf-level">${[10, 20, 30, 44, 32, 20, 38, 48, 36, 22, 30, 42, 26, 14, 34, 46, 28, 16, 24, 36, 22, 12].map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;
const smallLevel = (n = 18) => `<div class="cf-level small">${[6, 12, 18, 24, 16, 10, 20, 26, 18, 12, 16, 22, 14, 8, 18, 24, 12, 10].slice(0, n).map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;

// A line in the home's grammar: the label in the eyebrow, the text in the ink; `pending` dims it.
const cfLine = ([k, v, opt = {}]) => `<dt class="eyebrow">${k}</dt><dd${opt.pending ? ' class="pending"' : ""}>${v}${opt.thumb ? thumb : ""}</dd>`;
const cfLines = (rows) => `<dl class="cf-lines">${rows.map(cfLine).join("")}</dl>`;
const note = (text) => `<div class="cf-note">${text}</div>`;

const actions = (items) => `<div class="cf-acts">${items.map(([label, opt = {}]) => `<button type="button" class="cf-act${opt.commit ? " commit" : ""}${opt.dim ? " dim" : ""}">${label}</button>`).join("")}</div>`;

// The full screen in the home's lines, kept for the voice's setup alone. The status bar and the bar are the screen's own.
const face = ({ title, body = "", foot = "", cls = "" }) =>
  `<div class="cface${cls ? ` ${cls}` : ""}"><div class="cf-in"><div class="eyebrow">Carlos</div><div class="cf-hi">${title}</div>${body}</div>${foot}</div>`;

// Asking.
const holdBoard = `${homeBg()}<div class="holdline"></div>${fingerAt("left:calc(50% - 40px);bottom:18px;width:44px;height:44px")}`;

// Doing.
const heardBoard = overBar(barCard({ said: "“set an alarm for seven tomorrow”", title: "Setting the alarm", lines: [["7:00 · tomorrow", true]] }));
const doneBoard = overBar(barCard({ said: "“set an alarm for seven tomorrow”", title: "Alarm set for 7:00 tomorrow", foot: cardActions([["Undo"]]) }));
const confirmBoard = overBar(barCard({ said: "“text Ana I'm running late”", title: "Text Ana?", lines: [["I'm running late"], ["Nothing is sent until you tap Send.", true]], foot: cardActions([["Change"], ["Send", { commit: true }]]) }));
const stepsBoard = overBar(barCard({ said: "“send Ana the photo from Sunday's run”", title: "Send Ana the photo?", lines: [[`Found the photo · Sunday 09:12${thumb}`], ["Opened the conversation with Ana"], ["Send it with “from Sunday” · waiting for you", true]], foot: cardActions([["Cancel"], ["Send", { commit: true }]]) }));
const sentBoard = overBar(barCard({ title: "Message sent to Ana", lines: [["I'm running late"]] }));

// Where it answered.
const fromMacBoard = overBar(barCard({ said: "“where can I eat vegetarian near here tonight”", title: "Casa do Feijão, 6 min away", lines: [["Vegetarian · open until 23:00"], ["Answered by Claude on Studio, your Mac", true]] }));
const cantHereBoard = overBar(barCard({ said: "“book a table at the Italian place for two”", title: "I can't do that on the phone", lines: [["The site's booking needs a browser it doesn't have."]], foot: cardActions([["Ask on your Mac"]]) }));
const nothingBoard = overBar(barCard({ said: "“book a table at the Italian place for two”", title: "Studio isn't reachable", lines: [["The phone can't book a table by itself, and your Mac isn't answering.", true]] }));

// Behind the lock.
const lockAlarmBoard = `${lockBg()}<div class="locknote"><div class="cf-hi" style="font-size:24px">Timer for 10 minutes</div>${cfLines([["Started", "without unlocking"], ["Timer", "9:58 left"]])}</div>`;
const lockOtherVoiceBoard = `${lockBg()}<div class="locknote"><div class="cf-hi" style="font-size:24px">Unlock to ask</div>${cfLines([["Voice", "not yours"]])}</div>`;

const backspace = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H9l-6 6 6 6h12z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>`;

// A QR code for the boards: a plausible pattern with the three finder squares, as a grid of
// modules (the scanner) or as block characters (the host's terminal).
const qrMatrix = () => {
  const n = 21;
  const g = Array.from({ length: n }, () => new Array(n).fill(false));
  const finder = (ox, oy) => {
    for (let y = 0; y < 7; y += 1) for (let x = 0; x < 7; x += 1) {
      const edge = x === 0 || x === 6 || y === 0 || y === 6;
      const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      g[oy + y][ox + x] = edge || core;
    }
  };
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
  for (let i = 8; i < n - 8; i += 1) { g[6][i] = i % 2 === 0; g[i][6] = i % 2 === 0; }
  let seed = 730025;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) {
    const nearFinder = (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    if (!g[y][x] && !nearFinder) g[y][x] = rnd() > 0.5;
  }
  return g;
};
const qrGrid = () => {
  const g = qrMatrix();
  return `<div class="qrimg" style="grid-template-columns:repeat(${g.length},1fr)">${g.flat().map((on) => `<i class="${on ? "on" : ""}"></i>`).join("")}</div>`;
};
const qrBlocks = () => qrMatrix().map((row) => row.map((on) => (on ? "██" : "  ")).join("")).join("\n");

// The system keyboard, as the mobile canvas draws it.
const keyboard = `<div class="keys"><div class="sugg"><span></span><span></span><span></span></div><div class="kr">${"qwertyuiop".split("").map((c) => `<span class="k">${c}</span>`).join("")}</div><div class="kr in">${"asdfghjkl".split("").map((c) => `<span class="k">${c}</span>`).join("")}</div><div class="kr">${"zxcvbnm".split("").map((c, i) => (i === 0 ? `<span class="k w">${icon("chevron", 18)}</span>` : "") + `<span class="k">${c}</span>`).join("")}<span class="k w">${backspace}</span></div><div class="kr"><span class="k w">&amp;123</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k go">${icon("right", 18)}</span></div></div>`;
const lockPinBoard = `<div class="phone"><div class="pinmu">${statusBar({ time: "" })}<div class="mu-pintop">${mustache(64)}<div class="mu-pintime">14:32</div><div class="mu-date">Enter PIN</div></div><div class="pin-carlos">${cfLines([["Text Ana", "I'm running late"]])}<div class="caption">Unlock to send.</div></div><div class="mu-dots"><i class="on"></i><i class="on"></i><i></i><i></i></div><div class="mu-pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => `<div class="mu-key">${n}</div>`).join("")}<div class="mu-key"></div><div class="mu-key">0</div><div class="mu-key">${backspace}</div></div><div class="mu-cancel">Cancel</div></div></div>`;

// Settings › AI, as built: plain rows, the back chevron, the page's one line; paired or not.
const settingRow = (name, sub, end = "") => `<div class="arow"><div class="grow"><div class="nm">${name}</div>${sub ? `<div class="caption">${sub}</div>` : ""}</div>${end}</div>`;
const segChoice = (value) => `<div class="segchoice">${[["claude", "Claude"], ["opencode", "DeepSeek"]].map(([v, label]) => `<span class="${v === value ? "on" : ""}">${label}</span>`).join("")}</div>`;
const answersBlock = (paired) => `<div class="ablock${paired ? "" : " dimrow"}"><div class="nm">Answers with</div><div class="caption">${paired ? "Through your computer." : "Pair a computer first."}</div>${segChoice("claude")}</div>`;
const computerRow = `<div class="arow"><div class="grow"><div class="nm">Your computer</div><div class="caption">The computer that answers Carlos.</div></div><span class="val"><b>alanleal-730QDA</b><span class="actword">Forget</span></span></div>`;
const pairRow = `<div class="arow"><div class="grow"><div class="nm">Pair a computer</div><div class="caption">Use your own computer for the answers.</div></div><span class="val">${icon("chevron", 18)}</span></div>`;
const settingsHeader = `<div class="head"><div class="topline">${icon("left", 18)}<span class="eyebrow">Settings</span></div><div class="headtitle">ai</div><div class="pagecap">Carlos, the computer that answers, and what may run behind the lock.</div></div>`;
const settingsContent = (paired) => `${statusBar()}${settingsHeader}<div>${settingRow("Carlos", "Hold the mustache to ask.", `<span class="val">${toggle(true)}</span>`)}${answersBlock(paired)}${paired ? computerRow : pairRow}${settingRow("Carlos speaks", "Says his answers aloud, in his own voice.", `<span class="val">${toggle(true)}</span>`)}${settingRow("Voice", "", `<span class="val"><b>Brazilian English</b>${icon("chevron", 18)}</span>`)}${settingRow("Language", "What Carlos listens for.", `<span class="val"><b>English</b></span>`)}${settingRow("Behind the lock", "What Carlos may do without unlocking.", `<span class="val"><b>Alarms, timers and music</b></span>`)}</div><p class="footnote">Answers leave the phone only to your own computer, and only when you ask.</p><div class="grow"></div>${navbar()}`;
const settingsBoard = `<div class="phone"><div class="screen">${settingsContent(true)}</div></div>`;
const settingsNotPairedBoard = `<div class="phone"><div class="screen">${settingsContent(false)}</div></div>`;

// The voice: three, one group in the ink, each heard with the word Hear it.
const voiceRow = (name, meta, on) => `<div class="mrow"><div class="grow"><div class="nm">${name}</div><div class="meta">${meta}</div></div><span class="val" style="margin-left:auto"><span class="hear">Hear it</span></span><span class="radio${on ? " on" : ""}"></span></div>`;
const voiceBoard = `<div class="phone"><div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings · AI</div><div class="headtitle">Voice</div></div><div style="padding-top:10px">${voiceRow("Brazilian English", "Carlos's own: a Brazilian speaking English", true)}${voiceRow("Plain English", "An American voice", false)}${voiceRow("Silent", "Carlos answers on screen only", false)}</div><p class="footnote">Made on the phone. Nothing leaves it to speak.</p><div class="grow"></div>${navbar()}</div></div>`;

// Pairing: the sheet over the page, on the host's side the terminal.
const overSettings = (paired, sheet) => `<div class="phone"><div class="screen">${settingsContent(paired)}</div><div class="scrim"></div>${sheet}</div>`;
const scanView = `<div class="scanner"><div class="laptop"><div class="lap-screen"><div class="lap-bar">carlos-ai-host</div>${qrGrid()}<div class="lap-code">$ carlos-ai-host --lan --pair</div></div><div class="lap-base"></div></div><span class="vcorner tl"></span><span class="vcorner tr"></span><span class="vcorner bl"></span><span class="vcorner br"></span></div>`;
const pword = (text) => `<button type="button" class="pact">${text}</button>`;
const pcommit = (text) => `<button type="button" class="pact commit">${text}</button>`;
const pairScanBoard = overSettings(false, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div>${scanView}<p class="pnote">Run carlos-ai-host --lan --pair on your computer</p><div class="pwords">${pword("Paste the link instead")}${pword("Use an address and a code")}</div><div class="pactions">${pword("Cancel")}</div></div>`);
const pairFoundBoard = overSettings(false, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div>${scanView}<p class="pnote">Pairing with alanleal-730QDA…</p><div class="pactions">${pword("Cancel")}</div></div>`);
const pairPasteBoard = overSettings(false, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div><div class="plabel">The link your computer printed</div><div class="pfield">carlos-pair:1?a=http%3A%2F%2F192.168.15.57%3A8765&amp;k=dQBvQX8F…</div><p class="pcap">The carlos-pair:1 link carlos-ai-host --lan --pair prints, below its code.</p><div class="pactions">${pword("Cancel")}${pcommit("Pair")}</div></div>`);
const pairCodeBoard = overSettings(false, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div><p class="pnote">Type this code on your computer</p><div class="pcode">408 025</div><p class="pcap">Waiting for your computer…</p><div class="pactions">${pword("Cancel")}</div></div>`);
const pairDoneBoard = overSettings(true, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div><p class="pnote">Paired with alanleal-730QDA</p><div class="pactions">${pcommit("Done")}</div></div>`);
const pairRefusedBoard = overSettings(false, `<div class="psheet"><div class="grip"></div><div class="ptitle">Pair a computer</div><p class="pnote">The computer refused the pairing.</p><div class="pactions">${pword("Done")}${pcommit("Try again")}</div></div>`);
const hostTerminalBoard = `<div class="termwin"><div class="tbar"><span class="tdot"></span><span class="tdot"></span><span class="tdot"></span><span class="ttitle">carlos-ai-host — node main.ts --lan --pair</span></div><pre class="tterm">$ node main.ts --lan --pair
carlos-ai-host · pairing

On this computer:
  http://192.168.15.57:8765
  http://100.86.12.4:8765

Scan the code on your phone:

${qrBlocks()}

Or paste this link on the phone:
  carlos-pair:1?a=http%3A%2F%2F192.168.15.57%3A8765&amp;k=dQBvQX8Fhdv2…

Scan it in Settings › AI › Pair a computer.

Paired with User.</pre></div>`;

// Behind the lock keeps its icon square row.
const settingsRow = (i, color, name, sub, end = "") => `<div class="setrow"><span class="k2" style="background:var(--${color})">${icon(i, 20)}</span><div class="grow"><div class="nm">${name}</div><div class="caption">${sub}</div></div>${end}</div>`;
const chev = `<span class="val">${icon("chevron", 18)}</span>`;

const modelRow = ({ name, meta, end }) => `<div class="mrow"><div class="grow"><div class="nm">${name}</div><div class="meta">${meta}</div></div>${end}</div>`;
const modelsBoard = `<div class="phone"><div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings · AI</div><div class="headtitle">Models</div></div><div class="sect eyebrow">Answers</div>${modelRow({ name: "Qwen 0.6B", meta: "0.5 GB · Português, English · on this phone", end: `<span class="radio"></span>` })}${modelRow({ name: "Gemma 1B", meta: "0.7 GB · Português, English · on this phone · Download", end: `<span class="radio"></span>` })}${modelRow({ name: "Claude", meta: "on Studio, your Mac", end: `<span class="radio on"></span>` })}${modelRow({ name: "DeepSeek", meta: "on Studio, your Mac", end: `<span class="radio"></span>` })}<div class="sect eyebrow">Listening</div>${modelRow({ name: "Whisper base", meta: "150 MB · Português, English", end: `<span class="radio on"></span>` })}${modelRow({ name: "Whisper small", meta: "490 MB · Português, English · slower, fewer mistakes", end: `<span class="radio"></span>` })}<div class="caption" style="padding:16px 16px 0">A model loads when you ask and unloads after; one runs at a time.</div><div class="grow"></div>${navbar()}</div></div>`;

const behindLockBoard = `<div class="phone"><div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings · AI</div><div class="headtitle">Behind the lock</div></div><div style="padding-top:10px">${modelRow({ name: "Off", meta: "Carlos waits for the PIN", end: `<span class="radio"></span>` })}${modelRow({ name: "Alarms, timers and music", meta: "What anyone holding the phone could do", end: `<span class="radio"></span>` })}${modelRow({ name: "Only for my voice", meta: "The same, for your voice alone", end: `<span class="radio on"></span>` })}</div><div style="padding-top:6px">${settingsRow("mic", "teal", "Your voice", "Set up · 3 phrases · on this phone only", chev)}</div><div class="caption" style="padding:14px 16px 0">Your voice is a convenience, not a lock. A recording can pass it, so nothing personal is ever said or done before the PIN.</div><div class="grow"></div>${navbar()}</div></div>`;

const voiceSetupBoard = `${homeBg()}${face({ title: "Say it three times", body: `${cfLines([["Phrase", "“Hey Carlos, it's me”"], ["Take 1", "done"], ["Take 2", "done"], ["Take 3", "listening"]])}${level()}${note("Kept on this phone only. Delete it in Settings › AI.")}`, foot: actions([["Start over"], ["Done", { commit: true, dim: true }]]) })}`;

// The voice while speaking: the held microphone's ticks, smaller, at the foot of the card.
const speakingBoard = overBar(barCard({ said: "“set an alarm for seven tomorrow”", title: "Alarm set for 7:00 tomorrow", foot: cardActions([["Stop"], ["Undo"]], { speaking: true }) }));
const speakingConfirmBoard = overBar(barCard({ said: "“text Ana I'm on my way”", title: "Text Ana Souza?", lines: [["I'm on my way"]], foot: cardActions([["Change"], ["Send", { commit: true }]], { speaking: true }) }));

// Typing, when there is no microphone or no speech model: the card opens with the keyboard up, Send where the microphone would be.
const typingBoard = `<div class="phone">${homeBg()}${keyboard}${navbar({ keyboard: true })}${holeIn("cobalt", true)}${card({ cls: "over", style: "left:16px;right:16px;bottom:324px", foot: `${homeQuick}${ask("Ask Carlos", { noMic: true })}` })}${stickerAt("left:176px;top:512px", 38)}</div>`;

// Off, the default until he is turned on: the hold shows one line over the bar and nothing else.
const offBoard = `<div class="phone">${homeBg()}<div class="holdline"></div>${card({ style: "left:16px;right:16px;bottom:72px;padding-top:12px", lines: [[`Carlos is off. Turn him on in <span class="offword">Settings</span> › AI.`]] })}${fingerAt("left:calc(50% - 40px);bottom:18px;width:44px;height:44px")}</div>`;

// The mustache alone.
const floatLiftBoard = `<div class="phone">${appBg()}${micDot}${holeIn("night", true)}${stickerAt("left:171px;top:740px")}${fingerAt("left:173px;top:792px;width:44px;height:44px;z-index:33")}</div>`;
const floatCarryBoard = `<div class="phone">${appBg()}${micDot}${aimAt("left:16px;top:362px;width:226px;height:40px")}${holeIn("night", true)}${stickerAt("left:105px;top:372px")}${fingerAt("left:107px;top:424px;width:44px;height:44px")}</div>`;
const floatWholeBoard = `<div class="phone">${appBg()}${micDot}${aimAt("left:6px;top:100px;width:378px;height:330px")}${holeIn("night", true)}${stickerAt("left:266px;top:326px")}${fingerAt("left:268px;top:378px;width:44px;height:44px")}</div>`;
const floatCarryPageBoard = `<div class="phone onlight">${pageBg()}${micDot}${aimAt("left:12px;top:198px;width:366px;height:74px")}${holeIn("night", true)}${stickerAt("left:171px;top:225px")}${fingerAt("left:173px;top:277px;width:44px;height:44px")}</div>`;

// The card by the thing.
const msgAim = aimAt("left:16px;top:362px;width:226px;height:40px");
const msgSeam = stickerAt("left:31px;top:402px", 38);
const msgQuick = quick([["messages", "Reply"], ["tasks", "Remind me"], ["messages", "Summarize chat"], ["notes", "Save as a note"], ["calendar", "Add to calendar"], ["more", "More"]]);
const floatHeardBoard = `<div class="phone">${appBg()}${aimAt("left:16px;top:362px;width:226px;height:40px")}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:300px", said: "“remind me of this before I leave”", title: "Making a reminder", lines: [["Bring the book for Ana · today 15:30", true]] })}${stickerAt("left:31px;top:402px", 38)}</div>`;
const floatDoneBoard = `<div class="phone">${appBg()}${aimAt("left:16px;top:362px;width:226px;height:40px")}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:300px", said: "“remind me of this before I leave”", title: "I'll remind you at 15:30", lines: [["Bring the book for Ana"]], foot: cardActions([["Undo"]]) })}${stickerAt("left:31px;top:402px", 38)}</div>`;
const floatAskBoard = `<div class="phone">${appBg()}${msgAim}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:358px", foot: `${msgQuick}${ask("Ask about this message")}` })}${msgSeam}</div>`;
const floatMoreBoard = `<div class="phone">${appBg()}${msgAim}${holeIn("night", true)}${card({ cls: "tall", style: "left:16px;top:414px;width:358px;height:356px", foot: `${groups([["This message", [["messages", "Reply"], ["messages", "Forward"], ["messages", "Copy the text"], ["carlos", "Translate"]]], ["The conversation", [["messages", "Summarize chat"], ["messages", "Mute Ana"]]], ["Other apps", [["tasks", "Remind me"], ["notes", "Save as a note"], ["calendar", "Add to calendar"], ["files", "Save as a file"]]]])}${ask("Ask, or type to find")}` })}${msgSeam}</div>`;
const floatFindBoard = `<div class="phone">${appBg()}${msgAim}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:358px", foot: `${quick([["notes", "Save as a note"], ["files", "Save as a file"]])}${ask("Ask about this message", { value: "save" })}` })}${msgSeam}</div>`;
const floatPhotoBoard = `<div class="phone">${photosBg()}${aimAt("left:4px;top:142px;width:88px;height:88px")}${holeIn("night")}${card({ style: "left:8px;top:246px;width:300px", said: "“send this to Ana”", title: "Send to Ana?", lines: [["Nothing is sent until you tap Send.", true]], foot: cardActions([["Cancel"], ["Send", { commit: true }]]) })}${stickerAt("left:23px;top:234px", 38)}</div>`;
const floatAnswerBoard = `<div class="phone onlight">${pageBg()}${aimAt("left:12px;top:198px;width:366px;height:74px")}${holeIn("night", true)}${card({ style: "left:16px;top:284px;width:340px", said: "“what is this, in plain words?”", lines: [["Linux is the shared core of many free operating systems. Each one adds its own apps around it."], ["Answered by Claude on Studio, your Mac", true]] })}${stickerAt("left:31px;top:272px", 38)}</div>`;
const floatCantBoard = `<div class="phone">${passwordBg()}${card({ style: "left:46px;top:614px;width:260px;padding-top:12px", lines: [["I never read a password."]] })}</div>`;

// Asking in the card.
const floatTypeBoard = `<div class="phone">${appBg()}${msgAim}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:358px", foot: ask("Ask about this message", { value: "reply that I'll bring it tomorrow" }) })}${msgSeam}</div>`;
const floatVoiceBoard = `<div class="phone">${appBg()}${micDot}${msgAim}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:358px", foot: `${msgQuick}${ask("", { hearing: true })}` })}${msgSeam}<span class="onlight">${fingerAt("left:312px;top:578px;width:44px;height:44px;z-index:37")}</span></div>`;
const floatWhenBoard = `<div class="phone">${appBg()}${msgAim}${holeIn("night", true)}${card({ style: "left:16px;top:414px;width:358px", said: "Remind me", title: "When?", foot: `${choices(["In an hour", "This evening", "Tomorrow"])}${ask("Or say when")}` })}${msgSeam}</div>`;
const floatPhotoAskBoard = `<div class="phone">${photosBg()}${aimAt("left:4px;top:142px;width:88px;height:88px")}${holeIn("night")}${card({ style: "left:8px;top:246px;width:358px", foot: `${quick([["messages", "Send to…"], ["settings", "Set as wallpaper"], ["photos", "Edit"], ["files", "Save a copy"], ["notes", "Add to a note"], ["more", "More"]])}${ask("Ask about this photo")}` })}${stickerAt("left:23px;top:234px", 38)}</div>`;
const floatPageAskBoard = `<div class="phone onlight">${pageBg()}${aimAt("left:12px;top:198px;width:366px;height:74px")}${holeIn("night", true)}${card({ style: "left:16px;top:284px;width:358px", foot: `${quick([["carlos", "Explain"], ["carlos", "Translate"], ["tasks", "Read later"], ["messages", "Send to…"], ["notes", "Save as a note"], ["more", "More"]])}${ask("Ask about this paragraph")}` })}${stickerAt("left:31px;top:272px", 38)}</div>`;
const floatHomeAskBoard = `<div class="phone">${homeBg()}${holeIn("cobalt")}${card({ cls: "over", style: "left:16px;right:16px;bottom:100px", foot: `${homeQuick}${ask("Ask Carlos")}` })}${stickerAt("left:176px;top:736px", 38)}</div>`;

export default (tokensCss) => {
  const B = (file, title, body, note, size) => ({ file, title, w: size?.w ?? W, h: size?.h ?? H, note, html: board(title, tokensCss, body) });
  return {
    title: "carlOS · Carlos, the assistant",
    bands: [
      { title: "Asking", date: "Dec 10", note: "Carlos is asked, never listening. The mustache keeps its tap (Start) and its double tap (the switcher); a hold past 450 ms gives the short vibration, puts the microphone's dot in the status bar and lifts the mustache off the bar. Recording starts at the hold, so a tap never touches the microphone, and there is no wake word: a model listening on the CPU keeps the phone out of suspend. Nothing rises at the hold and nothing is covered: the mustache floats above the finger, a little larger, and moves with the voice. Letting go is the end of speech, so nothing has to guess when a sentence ended; letting go where it lifted asks with nothing pointed at. Carried, it points (the next band). Put back in the bar, it cancels, and the screen is as it was.", boards: [
        B("Hold.dc.html", "Hold: the finger on the mustache, the hold filling", holdBoard, "The finger lands on the mustache and stays; a 3 px line in the ink grows from it along the top edge of the bar, two thirds grown. Nothing else moves until the hold is full: a short tap is still Start, two taps still the switcher. The moment it fills, the phone vibrates briefly and the mustache lifts off the bar."),
        B("FloatLift.dc.html", "Lift: the mustache off the bar, nothing else", floatLiftBoard, "The hold is full. The mustache has left the bar and grown a little; it floats above the finger and listens. Nothing rises and nothing is covered: the conversation is as it was, with the microphone's dot in the status bar and the mark's outline in the bar. Letting go here asks without pointing."),
      ] },
      { title: "Carrying", date: "Dec 22", note: "Once the mustache has lifted, moving it is aiming. It is the mark alone in the ink, with an edge in Carlos's blue and a shadow so it reads over a dark app, a white page and the home; there is no square under it. The bar stays the app's own and keeps the mark's outline. Carried, the mustache is on the thing itself and the thing takes the ring, in Carlos's two colours, with a tick of the phone each time the thing changes. There is no strip and no name, because the ring says which. A thing is what the app says it is: a message, a photo, a contact. Where the app says nothing, it is the nearest paragraph, picture, link or row; in the space between things it is the whole they belong to, a conversation or a page. Letting go gives Carlos the words and that one thing, never the rest of the screen. Back over the bar the mustache drops into its outline and letting go cancels with nothing more to show. Over a password or a private tab it dims and takes no ring.", boards: [
        B("FloatCarry.dc.html", "Carry: the mustache on a message", floatCarryBoard, "The mustache is on the last message and the message has the ring. That is the whole of it: no strip, no label. The person may be speaking already."),
        B("FloatWhole.dc.html", "Carry: between messages, the whole conversation", floatWholeBoard, "Between the messages the ring grows to what they belong to: the conversation. This is where “summarize this conversation” is asked. A message dropped on still carries its conversation with it, so the words can pick either."),
        B("FloatCarryPage.dc.html", "Carry: on a paragraph of a web page", floatCarryPageBoard, "On white the blue edge and the shadow carry the mark, and the ring shows its blue line. The bar under a page is the Browser's own."),
      ] },
      { title: "Asking in the card", date: "Dec 22", note: "Let go without a word and the card is a place to ask. On top, up to six quick actions in the home's own grammar, an app's mark and a word in two columns: first what the app offers for the thing itself, then what it offers for the whole the thing belongs to, then what other apps can do with a thing of its kind. The mark says which app will do it; Carlos's own carry his mark; More stretches the card down to the bar with every action, grouped by where it acts. They are the tools the apps declare, so an app adds its own by declaring them, and tapping one is the same as saying it. Under them, a field and a microphone. Tap the field to type: the actions narrow to the ones that match what is typed, and are gone when none does, which leaves room for the keyboard; the microphone becomes Send. Hold the microphone to speak and let go to send, as the mustache itself works; sliding off it cancels. When an action needs one more thing, the card asks for it, with choices as blocks and the same field. Held and let go on the bar with nothing pointed at, the same card opens over the bar with what can be done anywhere.", boards: [
        B("FloatAsk.dc.html", "Ask about a message: quick actions, a field, a microphone", floatAskBoard, "Dropped on a message without a word. Reply is the app's own for the message; Summarize chat is the app's for the conversation it is in; Remind me, Save as a note and Add to calendar are other apps taking the message, each with its own mark. The card floats over whatever is under it, the app's keyboard included, until its own field is tapped."),
        B("FloatMore.dc.html", "More: every action, grouped by where it acts", floatMoreBoard, "More was tapped. The card stretches down to the bar and lists every action in three groups, the order the six were chosen from: for the thing, for the whole it belongs to, and from other apps; Carlos's own sit where they act. The list scrolls under the field, which stays at the foot, and fades where it goes on. Back folds it to the six. Where there is no room under the thing, the card opens over it instead."),
        B("FloatFind.dc.html", "Typing narrows the actions", floatFindBoard, "Typing narrows the actions to the ones that match, from the whole list and not only the six, so the field is also the way to find one: “save” leaves the two that save. Tapping one runs it; Send asks Carlos the words as they are."),
        B("FloatType.dc.html", "Typing: the actions fold away", floatTypeBoard, "The field was tapped and a sentence typed. No action matches it, so there are none and the card clears the keyboard; the microphone has become Send, the one solid block. Clearing the field brings the microphone and the six back."),
        B("FloatVoice.dc.html", "Speaking: the microphone held", floatVoiceBoard, "The microphone is held: the field shows the voice's ticks and says what letting go does, and the microphone's dot is in the status bar. Nothing else moves, so the finger stays where it is. Sliding off the microphone cancels; letting go sends what was said."),
        B("FloatWhen.dc.html", "One more thing: when?", floatWhenBoard, "Remind me was tapped, and a reminder needs a time. The card says what was chosen, asks, and offers the likely answers as blocks; the field and the microphone take any other."),
        B("FloatPhotoAsk.dc.html", "Ask about a photo: other actions", floatPhotoAskBoard, "The same card on a photo: the actions change with the kind of thing. Edit is Photos' own; Send to, Set as wallpaper, Save a copy and Add to a note belong to other apps."),
        B("FloatPageAsk.dc.html", "Ask about a paragraph: Carlos's own first", floatPageAskBoard, "A web page declares no tools, so Carlos's own come first, with his mark: Explain and Translate. The rest are the apps that take a piece of text."),
         B("FloatHomeAsk.dc.html", "Nothing pointed at: the card over the bar", floatHomeAskBoard, "Held and let go on the bar in silence. The card opens over the bar with what can be done anywhere and the same field and microphone; inside an app, that app's own actions come first. When the phone cannot hear, the same card opens with the keyboard up (the last band)."),
      ] },
      { title: "The card by the thing", date: "Dec 22", note: "Letting go leaves the mustache on the thing and opens a card beside it, where the eye already is. The mustache sits on the seam between the thing and the card, so nothing else has to say what the card is about: there is no About line. The card is small and floats over the app, which stays in view around it. It takes the system's second colour, as every sheet and menu does, so it stands off whatever is under it and blue never sits on blue. It has no labels: the words heard, in their quotation marks, then what Carlos is doing or did as the headline, one line of detail, and the actions as words, with the one solid block for what cannot be undone. The same card serves a request asked without carrying: it opens over the bar, on the mustache, as the Doing band draws it. While Carlos works and after he answers, the field stays out of the way: holding the mustache again says more about the same thing. A tap outside closes the card and the mustache goes back into the bar.", boards: [
        B("FloatHeard.dc.html", "Heard: the card opens under the message", floatHeardBoard, "The person said it while carrying and let go. The mustache stayed with the message and the card opened under it: the words heard, what Carlos is doing, and the reminder still dim because it is not made yet."),
        B("FloatDone.dc.html", "Done: the reminder made, with Undo", floatDoneBoard, "The same card a moment later: the headline is what happened and Undo is a word at its foot. The card stays until a tap outside it or a few seconds pass; then the mustache goes home."),
        B("FloatPhoto.dc.html", "A photo to Ana: the card asks before sending", floatPhotoBoard, "The photo has the ring, so the card does not repeat it with a thumbnail. Send is the one solid block; nothing is sent until it is tapped."),
        B("FloatAnswer.dc.html", "A paragraph: the answer beside it", floatAnswerBoard, "An answer in sentences takes the card's body instead of a headline, and its last line says who answered. The page stays readable around the card."),
        B("FloatCant.dc.html", "Can't land: one line, then home", floatCantBoard, "Let go over a password and the mustache goes straight back to the bar; a one-line card by the field says why and leaves by itself."),
      ] },
      { title: "Doing", date: "Dec 22", note: "A request asked with nothing pointed at gets the same card, over the bar and on the mustache; Carlos has no other face. It shows what was heard before it shows what happened: the words as heard, then the action as the headline. A command the phone can do itself finishes at once and offers Undo where it can. Anything that cannot be undone waits for a tap: the card states the action and its content, and Send is the one solid block on it, the ink with the card's colour as its text. Undo, Change, Cancel and Ask on your Mac are words. A request that takes several steps shows each one as a line, a done step in the ink and the pending one dimmer, then the same Send at the end. Sending a message cannot be undone, so the sent state offers no Undo. Whatever was in front stays in view around the card; a tap outside closes it.", boards: [
        B("Heard.dc.html", "Heard: the words as heard, and Carlos working", heardBoard, "The card repeats the request in the person's own words, so a misheard name is caught before it acts, and the headline says what it is doing. The decoded line is already there, dim because the alarm is not set yet; the model is choosing the tool. The phone's own loop runs it and checks its risk, so what Carlos may do does not change with the model."),
        B("Done.dc.html", "Done: the alarm set, with Undo", doneBoard, "An alarm is undone as easily as set, so it finishes at once and offers Undo. The headline says the alarm as Tasks and the clock show it, so the card and the apps agree. Undo removes it again; the action is in History either way. The card leaves by itself after a few seconds and the mustache goes home."),
        B("Confirm.dc.html", "Confirm: a message waits for the tap", confirmBoard, "Sending cannot be undone, so the phone stops here: the headline names the recipient, the line under it is the exact words, and a dimmer line says nothing is sent yet. Send is the one solid block, at the thumb; Change goes back to the words. The risk rule is the phone's, from the tool, never the model's judgement."),
        B("Steps.dc.html", "Steps: a request that takes several calls", stepsBoard, "“Send Ana the photo from Sunday's run” needs several calls: find the photo, open the conversation, then send. Each step is a line as it lands, a done step in the ink, the pending send dimmer. Nothing was pointed at, so the card shows the photo it found as a small square. The last step still waits for Send, because the send itself cannot be undone."),
        B("Sent.dc.html", "Sent: the message is away", sentBoard, "After Send the card says what happened and to whom, with the words that went. There is no Undo: a sent message cannot be taken back, and the card does not pretend otherwise."),
      ] },
      { title: "Where it answered", date: "Dec 22", note: "An answer may come from the phone or from the person's own computer. When it came from the AI host, the card says so in its last line, so the person knows what left the phone: only to their own Mac, never to a service of ours. When the phone cannot do the thing, the card says so plainly and offers the Mac when it is reachable; when nothing is reachable it says that, and offers nothing to tap.", boards: [
        B("FromMac.dc.html", "From the Mac: an answer, and who gave it", fromMacBoard, "The request needed a large model or a web page the phone cannot open, so it went to Claude on the person's Mac over their own login. The answer is the headline and the line under it; the last line, dimmer, says who answered: Answered by Claude on Studio, your Mac. It is a statement, not a badge, and it is there every time the host answered."),
        B("CantHere.dc.html", "Can't here: offer the Mac", cantHereBoard, "The phone has no tool for booking a table on a site. The card says so plainly and offers the one thing that can: Ask on your Mac, a word at the thumb, because the host is reachable. A tap sends the same request there; the answer will carry the host's line."),
        B("NothingReachable.dc.html", "Nothing reachable: say so, offer nothing", nothingBoard, "With the Mac unreachable there is no second place to run the request, so the card says Studio isn't reachable and stops. The Mac's state is a line, not a button: nothing here can be tapped to make it work, so nothing invites a tap."),
      ] },
      { title: "Behind the lock", date: "Dec 10", note: "On the Mustache lock Carlos is asked with the lock's own mustache at the foot, the slide-to-unlock handle. Held still for 450 ms it asks Carlos without unlocking; moved before that it slides to unlock as it does today. Once Carlos listens, a move cancels the request and never unlocks, so a request is not lost by a gesture meant for the door. Behind the lock Carlos does nothing a stranger holding the phone could not already do: alarms, timers and music, done without unlocking, and the lock says it was. Anything personal waits for the PIN, reading included: a message, a call, the next appointment. Voice match is optional and only a convenience: with it on, only the person's voice is answered and anyone else gets Unlock to ask; with it off, the same harmless request would be done. It is never what protects the data, since a recording or a cloned voice passes it. The rule is the phone's, from the tool's risk, so it holds whatever model answered.", boards: [
        B("LockAlarm.dc.html", "Locked: a timer, done without unlocking", lockAlarmBoard, "A timer reads nothing personal, so Carlos starts it over the lock screen and the lock's lines say what happened: Timer for 10 minutes, started without unlocking, and the timer's own line, TIMER 9:58 left. The mustache is back at its foot, exactly where it waits to unlock; nothing here needs the PIN."),
        B("LockOtherVoice.dc.html", "Locked: someone else's voice, told to unlock", lockOtherVoiceBoard, "Someone who is not the person held the lock's mustache and asked for an alarm at five in the morning. The lock's lines say why nothing happened: Unlock to ask, and VOICE not yours. The mustache is back at its foot, still waiting to slide. Voice match is on, so this is what anyone else gets; it is a convenience, and with it off the same request would set the alarm, because an alarm is harmless and reads nothing personal."),
        B("LockPin.dc.html", "Locked: a message meets the PIN", lockPinBoard, "A message is personal, so the phone asks for the PIN first. The Mustache PIN keeps its mustache at the top, the time, ENTER PIN, the square dots and the keypad. Above the dots, one line keeps the words heard, TEXT ANA I'm running late, and the caption says why it is waiting: Unlock to send. The send still shows its confirm after the PIN, so unlocking is not the same as sending."),
      ] },
      { title: "Settings › AI", date: "Dec 10", note: "One page for the whole of it, in Cobalt like every screen: a switch that turns Carlos off so a phone without it pays nothing; which of the two the computer runs, Claude or DeepSeek; the paired computer and the word to forget it; whether Carlos speaks, and in which voice; the language; and what may run behind the lock. The head is Settings' own: the back chevron and the eyebrow, then AI in the light face, with the page's one line under it. Before a computer is paired the page says so: Your computer becomes Pair a computer, and Answers with is dimmed until there is one. The voice is chosen from three and made on the phone; the models are packages like homes and keyboards, each with its size and languages; the host runs Claude or DeepSeek on the person's own login, and the keys never live on the phone.", boards: [
        B("SettingsAI.dc.html", "Settings › AI: the page", settingsBoard, "The order is the order of the questions: is Carlos on, who answers, which computer, whether he speaks, in which voice, in which language, and what may it do locked. Carlos speaks is a switch with its caption; Voice shows the chosen voice and opens the three, each of which can be heard. Answers with is the one two-way choice, Claude or DeepSeek, because the computer runs one at a time. Your computer shows the paired name, alanleal-730QDA, and the word Forget. The foot carries the rule: the answers leave the phone only to the person's own computer, and only when asked."),
        B("SettingsAINotPaired.dc.html", "Settings › AI: before a computer is paired", settingsNotPairedBoard, "Before a computer is paired the page says what is missing: Your computer is replaced by Pair a computer with a chevron, which opens the pairing sheet; Answers with is dimmed and its caption says Pair a computer first, so the choice is visible but not yet live. Everything else, the switch, the voice and the lock, is there already."),
        B("Voice.dc.html", "Settings › AI: the voice", voiceBoard, "The voice is one radio group in the ink: Brazilian English, Carlos's own, a Brazilian speaking English and selected here; Plain English, an American voice; and Silent, which answers on screen only. Each row offers Hear it, so a voice is chosen by ear, not by name. The caption carries the promise: the voice is made on the phone and nothing leaves it to speak."),
        B("BehindLock.dc.html", "Settings › AI: behind the lock", behindLockBoard, "The choice behind the lock is one radio group in the ink: Off, which waits for the PIN; Alarms, timers and music, what anyone holding the phone could do; and the same for the person's voice alone, selected here. Your voice is a line below, saying it is set up with three phrases, on this phone only. The caption carries the rule: voice is a convenience, not a lock, because a recording can pass it, so nothing personal is said or done before the PIN."),
        B("VoiceSetup.dc.html", "Settings › AI: the voice, three phrases", voiceSetupBoard, "The voice is recorded once, as three short phrases, on a screen of its own in the home's lines: the phrase to say, each take a line, the first two done and the third listening with the ticks. Done is the ink block, dimmed until the third take ends; Start over is a word. The caption says where it lives: on this phone only, deletable in Settings › AI."),
        B("Models.dc.html", "Settings › AI: the models", modelsBoard, "What answers today is the computer: Claude or DeepSeek, chosen once, running on the person's own login. The models on the phone, Qwen 0.6B and Gemma 1B, are listed but come later; listening is its own choice, Whisper base against Whisper small. The radios are in the ink. The foot says the rule: a model loads when asked and unloads after, one at a time."),
      ] },
      { title: "Pairing", date: "Dec 12", note: "Pairing is the one exchange that has to happen before anything else: the phone and the person's own computer, once, over the home network. Settings › AI › Pair a computer opens a sheet over the page; the sheet's first face is the camera looking at the code the host prints, with two ways to avoid the camera: paste the link the host printed, or use its address and the six-digit code. The code is shown large so it is easy to read across to the computer, and the host asks for it before it trusts the phone. When it matches, both sides keep each other's key and either can forget the other. After that every request is encrypted and authenticated, and the answers go only to the person's own computer.", boards: [
        B("PairScan.dc.html", "Pair: the camera, looking at the code", pairScanBoard, "The sheet scrims the page and rises from the bottom in the layer's colour, not the page's. Its first face is the camera: a viewfinder with its four corners over a laptop's screen, which shows the host's terminal and a QR code. The hint is the command to run, in the same plain line the host prints, because the person reads it on the computer. The two word actions under it are the ways out of the camera: paste the link the host printed, or use the address and the code. Cancel is at the foot."),
        B("PairFound.dc.html", "Pair: the code read, pairing", pairFoundBoard, "The code was read. The sheet names the computer it is pairing with, so a code read from the wrong screen is caught before the code is confirmed. Nothing else is asked on the phone; the person types the six digits on the computer, and the sheet waits."),
        B("PairPaste.dc.html", "Pair: the link pasted", pairPasteBoard, "For a computer the camera cannot see, the link the host printed goes in a field, and Pair sends it. The link begins carlos-pair:1 and carries the address and the host's key; the caption says where the host prints it. Pair is the one solid block; Cancel is a word."),
        B("PairCode.dc.html", "Pair: the six-digit code", pairCodeBoard, "The fallback when there is no camera and no link to paste: the person types the host's address, and the host gives a six-digit code, shown large and split in two so it can be read across to the computer. Type this code on your computer says what to do; Waiting for your computer… says the phone is listening. Cancel ends it."),
        B("PairDone.dc.html", "Pair: done", pairDoneBoard, "When the code matches, the sheet says who the phone is now paired with and offers Done. The page behind already shows Your computer with that name and the word Forget, so the result is on the page as well as in the sheet."),
        B("PairRefused.dc.html", "Pair: refused", pairRefusedBoard, "A code that does not match, or a host that will not pair, ends it: The computer refused the pairing, in plain words, with Try again to start over and Done to leave it. Nothing is kept from a pairing that did not finish."),
        B("HostTerminal.dc.html", "The computer's side: the host's terminal", hostTerminalBoard, "The computer's side, as the person sees it: a terminal window, dark and monospaced, running node main.ts --lan --pair. It prints the addresses the computer answers on, the QR code in block characters with its three finder squares, and the carlos-pair link to paste if the camera cannot be used. The line points back to Settings › AI › Pair a computer, and at the end the host says Paired with User. so the person knows the other end finished too.", { w: 640, h: 460 }),
      ] },
      { title: "Speaking", date: "Dec 22", note: "Carlos says his answers aloud now, and the card shows that he is speaking, because a voice with nothing on screen is hard to stop. The voice's ticks, the same row the held microphone draws, sit small at the foot of the card beside its words and move while he speaks; the card does not change otherwise, so the answer stays on screen as it did. Speaking ends when he has said the whole answer, on Stop, when the card is closed by a tap outside it, or when the mustache is held again for the next question; any of these silences him at once. The confirm card can be spoken too, so the person hears what will be sent before tapping Send.", boards: [
        B("Speaking.dc.html", "Speaking: the Done card, aloud", speakingBoard, "The Done card, the alarm set, while Carlos says it aloud. At its foot the voice's ticks are drawn small, left of the words, so the person sees him speaking without the card changing shape. Stop is a word beside Undo. A tap outside the card closes it and stops the voice; holding the mustache again does the same and starts the next question."),
        B("SpeakingConfirm.dc.html", "Speaking: the confirm, read aloud", speakingConfirmBoard, "The confirm card can be read aloud too: Text Ana Souza? and the exact words, while the small ticks say he is speaking them. Change and the solid Send stay where they were; the voice never sends anything by itself. It stops when he has said it, on closing the card, or when the mustache is held again."),
      ] },
      { title: "Typing and off", date: "Dec 22", note: "Two states the card otherwise hides. Typing is what Carlos shows when there is no microphone or no speech model: the hold opens the same card with the keyboard already up, the field takes the words and Send stands where the microphone would be, so a request is still possible where the voice is not. Off is the default until the person turns Carlos on: the hold lifts nothing and shows one line over the bar saying he is off and where to turn him on, with the word Settings to tap. Nothing else runs, and the phone pays nothing.", boards: [
        B("Typing.dc.html", "Typing: the card with the keyboard up", typingBoard, "Where the phone has no microphone, or no speech model loaded, the hold opens the card with the keyboard up: the system keyboard as the rest of the phone draws it, with its suggestions row and its Go key in the accent. The six actions and the field are the same; Send is where the microphone would be. The card sits on the keyboard with the mustache on the seam between them, and the request goes to Carlos exactly as a spoken one would."),
        B("Off.dc.html", "Off: the hold says he is off", offBoard, "Until the person turns him on, Carlos is off, and holding the mustache does nothing but show one line over the bar for a moment, in the card's colour: Carlos is off. Turn him on in Settings › AI. Settings is the one word to tap; the mustache stays in the bar and there is no card to ask in, no microphone and no model, so the hold costs the phone nothing."),
      ] },
    ],
  };
};
