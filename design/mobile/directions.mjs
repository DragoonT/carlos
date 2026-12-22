// The mobile canvas (Compact, 390 × 844): the same OS as the desktop canvas, from the same kit and
// the same data, laid out for a phone. Each band mirrors one of the desktop's.
import { icon, glyph, board as systemBoard } from "../system/board.mjs";
import { appIcon, tile as drawTile, pivots, commandBar, button as drawButton, field as drawField, toggle, slider, progress, listRow, statusBar, navbar, notification, quickToggle } from "../system/tags.mjs";
import { kitCss } from "../system/kit.mjs";
import { apps, markOn, palette as tilePalette, seeds, themeClasses, themes as themeRoles } from "../system/tokens.mjs";
import { downloads, places, tabs, albums, notifications, store, shelves, storeKinds, projects, today } from "../system/data.mjs";

// Every board is a phone, so the shell's tags draw their compact size; the boards still writing
// kit's classes directly get kit's stylesheet until the next pass converts them.
const board = ({ css = "", ...rest }) => systemBoard({ ...rest, css: `${kitCss}\n${css}` }).replace('<html lang="en">', '<html lang="en" data-size="compact">');

// The shell's tags draw the same tiles the boards were drawn with; the design's own variants (a site
// that lets the picture through, the album beside what plays, a photo's greeting) keep their canvas
// classes until the next pass writes them as the tag's parts. A glyph the shell has no icon for uses
// the nearest one it does.
const brandGlyph = { whatsapp: "app-whatsapp", claude: "app-claude", deepseek: "app-deepseek", chatgpt: "app-chatgpt", store: "app-store", pin: "globe" };
const tile = (opts = {}, extra = []) => {
  const { photo, g, ...rest } = opts;
  if (g) rest.g = brandGlyph[g] ?? g;
  const size = rest.size ?? "s1";
  const html = photo
    ? drawTile(rest).replace("</carlos-tile>", `<div slot="cover" class="photo" style="position:absolute;inset:0;background-image:url(${photo});background-size:cover;background-position:center"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,0.55))"></div></carlos-tile>`)
    : drawTile(rest);
  const cls = ["tile", size, ...(size !== "s1" ? ["wide"] : []), ...extra].join(" ");
  return html.replace(/^<carlos-tile\b[^>]*>/, (tag) => tag.replace(/\sclass="[^"]*"/, "").replace("<carlos-tile", `<carlos-tile class="${cls}"`));
};
const field = (opts = {}) => drawField({ ...opts, ...(typeof opts.value === "string" ? { value: opts.value.replace(/<[^>]*>/g, "") } : {}) });
const button = (text, opts) => drawButton(text, opts);

const W = 390;
const H = 844;
// Fitness's own colour. The tile palette (design/system/tokens.mjs) has no pink, so the app takes Metro's red (#e51400),
// apart from Tasks' and Calendar's crimson (#a20025) and Music's magenta;
// it is a raw app colour, as Security's olive and WhatsApp's green are, and it appears only as the
// app's mark, the recording dot on a live workout, and the current heart zone.
const FIT = "#e51400";
const css = `
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; color: var(--text); padding-bottom: var(--navbar-clear); }
.screen.nobar { padding-bottom: 0; }
.start { flex: 1; overflow: hidden; padding: 6px 16px 0; }
.start .tiles { grid-template-columns: repeat(4, 1fr); grid-auto-rows: 85px; }
.start h2 { margin: 14px 0 8px; font: var(--type-label); }
.start .group { margin: 14px 0 8px; font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--text2); }
.start .turn { padding: 9px 0 0; }
.start .tile.s4 .shade { background: linear-gradient(180deg, rgba(0,0,0,0.48), rgba(0,0,0,0.8)); }
.dockrow { display: flex; align-items: center; gap: 8px; height: 60px; padding: 0 16px 4px; margin-bottom: -12px; flex: none; }
.dockrow .field { flex: 1; background: rgba(16, 18, 24, 0.86); }
.appgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 8px; padding: 0 16px; }
.appgrid .cell { display: flex; flex-direction: column; align-items: center; gap: 6px; font: var(--type-caption); }
.caret { display: inline-block; width: 2px; height: 20px; vertical-align: middle; background: var(--accent); }
.dockrow .allapps { display: grid; place-items: center; width: 48px; height: 48px; flex: none; background: rgba(16, 18, 24, 0.86); color: var(--text); }
.tile .weather { position: absolute; top: 10px; right: 10px; bottom: 6px; z-index: 2; display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; text-align: right; }
.tile .weather .now { display: flex; align-items: center; gap: 6px; }
.tile .weather .big { font-size: 26px; font-weight: 300; line-height: 1.05; }
.head { padding: 4px 16px 0; flex: none; }
.head .pivots { font-size: 34px; margin-top: 2px; }
.crumb { padding: 12px 16px 8px; }
/* A sheet and its scrim stack over the tiles (whose names and live text carry a z-index of their own). */
.scrim { z-index: 21; }
.sheet { z-index: 22; }
.sheet .grip { width: 36px; height: 4px; margin: 10px auto 14px; background: var(--text3); }
/* The address bar reaches down behind the navigation bar: the strip there is its colour. */
.urlbar { display: flex; align-items: center; gap: 4px; margin-bottom: calc(-1 * var(--navbar-clear)); padding: 8px 10px calc(8px + var(--navbar-clear)); background: var(--bar); box-shadow: var(--shadow1); flex: none; }
.urlbar .nb { display: grid; place-items: center; width: 42px; height: 44px; color: var(--text2); }
.count { display: grid; place-items: center; width: 24px; height: 24px; box-shadow: inset 0 0 0 2px var(--text); font: 700 12px/1 var(--font); color: var(--text); }
/* The shell's keyboard: keys across the whole width, the second row in by half a key; it reaches down
   behind the navigation bar, so the strip there is the keyboard's colour. */
.keys { display: grid; grid-template-rows: auto repeat(4, 46px); gap: 7px; height: auto; margin-bottom: calc(-1 * var(--navbar-clear)); padding: 8px 3px calc(8px + var(--navbar-clear)); background: var(--bar); flex: none; }
.keys .kr { display: flex; gap: 4px; }
/* Suggestions above the keys: three words, the likeliest in the middle and a step brighter; a tap
   types it whole with a space after. Empty between words, so nothing flickers. */
.keys .sugg { display: flex; height: 38px; margin: -4px -3px 0; border-bottom: 1px solid var(--surface); }
.keys .sugg span { flex: 1; display: grid; place-items: center; color: var(--text2); font: 400 16px/1 var(--font); }
.keys .sugg span + span { border-left: 1px solid var(--surface); }
.keys .sugg span.best { color: var(--text); font-weight: 600; }
.keys .kr.in { padding: 0 5%; }
.keys .k { display: grid; place-items: center; flex: 1; background: var(--raised); font-size: 20px; }
.keys .k.w { flex: 1.5; font-size: 13px; } .keys .k.sp { flex: 5; font-size: 14px; color: var(--text2); } .keys .k.go { flex: 1.5; background: var(--accent); }
.keys .k svg { width: 20px; height: 20px; }
.keys .k.d { position: relative; }
.keys .k.d sup { position: absolute; top: 3px; right: 4px; font: 400 12px/1 var(--font); color: var(--text2); }
.keys .xk { display: flex; gap: 4px; height: 44px; margin: -4px -3px 0; padding: 0 3px; border-bottom: 1px solid var(--surface); }
.keys .xk span { flex: 1; display: grid; place-items: center; color: var(--text); font: 500 13px/1 var(--font); }
.keys .xk span svg { width: 18px; height: 18px; }
.keys .xk span.once { box-shadow: inset 0 0 0 2px var(--accent); }
.keys .xk span.lock { background: var(--accent); }
.keys .xk span.tg { flex: .8; color: var(--text2); }
.keys .xk span.tg.on { color: var(--accent); }
.keys .sugg .tg { flex: .5; color: var(--text2); }
.term { flex: 1; padding: 6px 12px; background: #0b0e14; color: #d7dae0; font: 400 13px/1.55 ui-monospace, "DejaVu Sans Mono", monospace; overflow: hidden; white-space: pre; }
.term b { color: #6ff0b0; font-weight: 400; }
.term .cur { display: inline-block; width: 8px; height: 15px; vertical-align: -3px; background: #d7dae0; }
.keys .k.held { position: relative; background: var(--accent); }
.keys .accents { position: absolute; left: -6px; bottom: calc(100% + 8px); display: flex; gap: 3px; padding: 4px; background: var(--chrome); box-shadow: var(--shadow3); z-index: 3; }
.keys .accents span { display: grid; place-items: center; width: 38px; height: 46px; font-size: 20px; }
.keys .accents span.on { background: var(--accent); }
/* The key under the finger, shown above it (the thumb hides the key itself): a tile a little wider
   than the key, in the accent, the letter large and light, with the level 3 shadow. */
.keys .k.press { position: relative; background: var(--accent); }
/* Photos (emerald): a grid of square thumbnails by day, two pixels apart, under the day as an
   eyebrow; the viewer is the photo alone on black, its date and camera above, its commands below. */
.pday { margin: 18px 0 8px; padding: 0 var(--margin); }
.pgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
.pgrid span { aspect-ratio: 1; background-size: cover; background-position: center; }
.viewer { position: absolute; inset: 0; background: #000; }
.viewer .ph { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-52%); aspect-ratio: 3 / 4; background-size: cover; background-position: center; }
.viewer .vtop { position: absolute; left: 0; right: 0; top: 0; padding: calc(var(--statusbar) + 10px) var(--margin) 28px; background: linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,0)); color: #fff; }
.viewer .vband { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-around; padding: 10px 0 calc(10px + var(--navbar-clear)); background: rgba(0,0,0,.55); color: #fff; }
.viewer .vband span { display: grid; justify-items: center; gap: 4px; font: var(--type-caption); }
/* Phone (lime): recents, people and the keypad as pivots; a call is the caller, large and light,
   over the whole screen, with square buttons, lime to answer and crimson to end. */
.callrow { display: flex; align-items: center; gap: 14px; height: 64px; padding: 0 var(--margin); }
.callrow .grow { min-width: 0; }
.callrow .who { font: 300 20px/1.2 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.callrow .who.missed { color: var(--crimson); }
.callrow .how { display: flex; align-items: center; gap: 6px; color: var(--text2); font: var(--type-caption); }
.callrow .how svg { width: 14px; height: 14px; }
.callrow .time { font: var(--type-caption); color: var(--text3); flex: none; }
.callrow .dial { display: grid; place-items: center; width: 44px; height: 44px; color: var(--lime); flex: none; }
.letter { display: grid; place-items: center; width: 40px; height: 40px; margin: 14px var(--margin) 6px; background: var(--lime); color: #fff; font: 300 22px/1 var(--font); }
.dialnum { padding: 18px var(--margin) 4px; font: 200 40px/1.1 var(--font); letter-spacing: 1px; text-align: center; min-height: 64px; }
.dialmatch { padding: 0 var(--margin); text-align: center; color: var(--text2); font: var(--type-body); min-height: 24px; }
.dialpad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 12px var(--margin) 0; }
.dialpad span { display: grid; place-items: center; align-content: center; height: 62px; background: var(--raised); font: 300 28px/1 var(--font); }
.dialpad small { display: block; margin-top: 2px; color: var(--text3); font: 600 10px/1 var(--font); letter-spacing: 1.5px; }
.dialgo { display: flex; gap: 4px; padding: 4px var(--margin) 0; }
.dialgo .call { flex: 1; display: grid; place-items: center; height: 58px; background: var(--lime); color: #fff; }
.dialgo .back { display: grid; place-items: center; width: 33%; height: 58px; background: var(--surface); color: var(--text2); }
/* People, calls and messages (Dec 11): the person is records from sources linked into one card;
   every call and conversation carries the mark of the provider it came from. */
.pm { display: inline-grid; place-items: center; width: 18px; height: 18px; flex: none; color: #fff; }
.pm.sms { background: var(--teal); }
.pm.wa { background: #128c4a; }
.pm.tel { background: var(--lime); }
.jumpgrid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; padding: 10px var(--margin); }
.jumpgrid span { display: grid; place-items: center; aspect-ratio: 1; background: var(--raised); color: var(--text3); font: 300 22px/1 var(--font); }
.jumpgrid span.on { background: var(--lime); color: #fff; }
.jumpgrid span.dim { opacity: .4; }
.linked { display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 0 var(--margin); }
.linked .grow { min-width: 0; }
.linked .act { flex: none; font: var(--type-label); color: var(--accent); }
.form { padding: 2px var(--margin) 0; }
.form .fl { margin: 14px 0 6px; font: var(--type-caption); color: var(--text2); }
.form .add { margin-left: auto; font: var(--type-label); color: var(--accent); }
.form .fr { display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 14px; background: var(--raised); margin-bottom: 4px; }
.form .fr .grow { min-width: 0; }
.form .two { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.note2 { margin: 14px var(--margin) 0; padding: 12px 14px; background: var(--raised); color: var(--text2); font: var(--type-caption); }
.histrow { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 var(--margin); }
.histrow .grow { min-width: 0; }
.histrow .ic { display: grid; place-items: center; width: 32px; height: 32px; flex: none; }
.histrow .when { flex: none; font: var(--type-caption); color: var(--text3); }
.personchip { display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 10px 0 4px; background: var(--raised); font: var(--type-body); }
.personchip .avatar { width: 28px; height: 28px; font: 600 13px/1 var(--font); }
.personchip .x { color: var(--text2); margin-left: 4px; }
.pickrow { display: flex; align-items: center; gap: 14px; min-height: 56px; }
.pickrow .grow { min-width: 0; }
.contact .bigname { padding: 6px var(--margin) 0; font: 300 36px/1.1 var(--font); }
.contact .photo { width: 120px; height: 120px; margin: 18px var(--margin) 8px; display: grid; place-items: center; color: #fff; font: 200 56px/1 var(--font); }
.callscreen { position: absolute; inset: 0; display: flex; flex-direction: column; padding: calc(var(--statusbar) + 22px) var(--margin) calc(var(--navbar-clear) + 20px); background: var(--bg); }
.callscreen .state { color: var(--text2); font: var(--type-label); letter-spacing: 1.5px; text-transform: uppercase; }
.callscreen .caller { margin-top: 8px; font: 200 44px/1.05 var(--font); }
.callscreen .line { margin-top: 6px; color: var(--text2); font: var(--type-body); }
.callscreen .photo { width: 168px; height: 168px; margin-top: 28px; display: grid; place-items: center; color: #fff; font: 200 72px/1 var(--font); }
.callbtns { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
.callbtns span { display: grid; place-items: center; gap: 6px; align-content: center; height: 76px; background: var(--raised); color: var(--text); font: var(--type-caption); }
.callbtns span.on { background: var(--accent); color: #fff; }
.callbtns span.off { color: var(--text3); }
.callend { display: flex; gap: 4px; margin-top: 4px; }
.callend span { flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px; height: 64px; color: #fff; font: var(--type-label); }
.callend .answer { background: var(--lime); }
.callend .decline, .callend .end { background: var(--crimson); }
.keys .preview { position: absolute; left: -7px; right: -7px; bottom: calc(100% + 6px); height: 58px; display: grid; place-items: center; background: var(--accent); color: #fff; font: 300 32px/1 var(--font); box-shadow: var(--shadow3); z-index: 3; }
.wk { flex: 1; overflow: hidden; background: #fff; color: #202122; }
.wk .bar { display: flex; align-items: center; gap: 14px; height: 52px; padding: 0 16px; background: #f8f9fa; }
.wk .logo { font: 400 21px Georgia, serif; } .wk .logo small { font-size: 15px; }
.wk .body { padding: 14px 16px; }
.wk h1 { margin: 0 0 6px; font: 400 30px Georgia, serif; }
.wk .tabsw { display: flex; gap: 18px; padding: 8px 0; margin-bottom: 12px; font-size: 13.5px; color: #36c; box-shadow: 0 1px 0 #eaecf0; }
.wk .tabsw b { color: #202122; font-weight: 600; }
.wk p { margin: 0 0 12px; font: 15.5px/1.6 var(--font); } .wk a { color: #36c; }
.wk .box { margin: 4px 0 14px; padding: 12px; background: #f8f9fa; font-size: 13px; line-height: 1.6; }
.wk .box div { display: flex; justify-content: space-between; }
.cards { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 250px; gap: 10px; padding: 0 16px; overflow: hidden; }
.card { display: flex; flex-direction: column; background: var(--raised); }
.card .top { display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 8px 0 10px; font: var(--type-caption); color: var(--text); }
.card .shot { flex: 1; background: #fff center top / cover no-repeat; }
.card.on { box-shadow: inset 0 0 0 3px var(--accent); }
.fav { display: grid; place-items: center; width: 16px; height: 16px; flex: none; font: 700 10px/1 var(--font); }
.ring { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--text); }
.setrow { display: flex; align-items: center; gap: 16px; padding: 12px 16px; }
.setrow .k2 { display: grid; place-items: center; width: 44px; height: 44px; flex: none; color: #fff; }
.pin-screen { padding: 12px 26px 40px; }
.pin-top { margin-top: 24px; }
.pin-time { font-weight: 300; }
.pin-top .eyebrow { margin-top: 22px; color: #fff; opacity: 0.7; }
.pin-dots { display: flex; justify-content: center; gap: 16px; height: 16px; margin: 30px 0 34px; }
.pin-dots .dot { width: 14px; height: 14px; border-radius: 50%; background: #fff; }
.pin-pad { display: grid; grid-template-columns: repeat(3, 84px); justify-content: center; gap: 8px; }
.pin-key { display: grid; place-items: center; width: 84px; height: 84px; background: var(--raised); color: var(--text); font: 300 32px/1 var(--font); }
.pin-key.blank { background: transparent; }
.pin-key svg { width: 28px; height: 28px; }
.pin-wrong { margin-top: 14px; text-align: center; color: var(--danger); }
.pin-cancel { align-self: center; margin-top: 20px; padding: 12px 20px; font: var(--type-label); color: var(--text); }
.pin-lockout .pin-pad { opacity: 0.4; }
.thread { display: flex; align-items: center; gap: 14px; height: 64px; padding: 0 var(--margin); }
.avatar { display: grid; place-items: center; width: 48px; height: 48px; flex: none; color: #fff; font: 600 20px/1 var(--font); }
.thread .msgline { color: var(--text2); font: var(--type-caption); }
.thread .meta { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex: none; }
.thread .time { font: var(--type-caption); color: var(--text3); }
.unread { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 4px; background: var(--teal); color: #fff; font: 600 11px/1 var(--font); }
.msgs { display: flex; flex-direction: column; gap: 6px; padding: 12px var(--margin); overflow: hidden; }
.msg { max-width: 76%; padding: 9px 12px; font: var(--type-body); }
.msg.them { align-self: flex-start; background: var(--raised); }
.msg.me { align-self: flex-end; background: var(--teal); color: #fff; }
.msgtime { font: var(--type-caption); color: var(--text3); padding: 0 2px 2px; }
.compose { display: flex; align-items: center; gap: 8px; padding: 10px 12px; background: var(--bar); flex: none; }
.compose .field { flex: 1; }
.send { display: grid; place-items: center; width: 44px; height: 44px; flex: none; background: var(--teal); color: #fff; }
.banner { position: absolute; left: var(--margin); right: var(--margin); top: var(--statusbar); display: flex; gap: 12px; align-items: flex-start; padding: 14px; background: var(--raised); box-shadow: var(--shadow3); z-index: 25; }
.wifirow { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 var(--margin); }
.wifirow .name { display: flex; flex-direction: column; justify-content: center; flex: 1; min-width: 0; font: var(--type-body); }
.wifirow .caption { margin-top: 1px; }
.wifirow .meta { display: flex; align-items: center; gap: 10px; flex: none; color: var(--text2); }
.wifirow.connected .meta { color: var(--text); }
.wifirow.connected .meta svg:first-child { color: var(--accent); }
/* The lock screen is Start, locked: tiles in Start's places, showing only what anyone may see. */
.locked .tile.glass { background: rgba(10, 12, 20, 0.5); backdrop-filter: blur(10px); }
.locked .tile.s4 .live .big { font-size: 64px; font-weight: 200; letter-spacing: -0.03em; }
.locked .tile .lockmark { position: absolute; top: 10px; left: 10px; z-index: 2; opacity: 0.8; }
.locked .up { display: flex; flex-direction: column; align-items: center; gap: 2px; margin: auto 0 18px; font: var(--type-caption); }
.powerrow { display: flex; align-items: center; gap: 16px; height: 56px; font: var(--type-body); }
.powerrow .caption { margin-top: 1px; }
/* Today: the day at the top of Start, in Tasks' colour; on the lock screen the same tile in glass. */
/* The messages hub: every app that brings messages in one tile, the latest on top, one square per
   app with its count at the foot. */
.hub { position: relative; grid-column: span 2; grid-row: span 2; display: flex; flex-direction: column; padding: 10px; background: var(--teal); color: #fff; }
.hub .from { display: flex; align-items: center; gap: 7px; margin-top: 10px; font: 600 14px/1.2 var(--font); }
.hub .from .ago { font: var(--type-caption); opacity: 0.8; font-weight: 400; }
.hub .hubmsg { align-self: stretch; margin-top: 4px; font: 15px/1.3 var(--font); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.hub .apps { display: flex; gap: 6px; margin-top: auto; }
.appct { display: flex; align-items: center; gap: 6px; height: 28px; padding-right: 8px; background: rgba(0, 0, 0, 0.2); font: 600 13px/1 var(--font); }
.appct .sq { display: grid; place-items: center; width: 28px; height: 28px; }
.hubstrip { grid-column: span 4; display: flex; align-items: center; gap: 6px; padding: 0 10px; background: var(--teal); color: #fff; }
.hubstrip .big { font: 300 26px/1 var(--font); white-space: nowrap; }
.tasks4 { grid-column: span 4; display: flex; flex-direction: column; gap: 3px; padding: 8px 12px 6px; background: var(--crimson); color: #fff; }
.tasks4.glass { background: rgba(10, 12, 20, 0.5); backdrop-filter: blur(10px); justify-content: center; gap: 8px; }
.tasks4 .th { display: flex; align-items: center; gap: 10px; font: var(--type-caption); }
.tasks4 .th .eyebrow { color: #fff; }
.tasks4 .th .when { display: flex; align-items: center; gap: 4px; opacity: 0.9; white-space: nowrap; }
.tasks4 .bar { flex: 1; height: 4px; background: rgba(255, 255, 255, 0.28); }
.tasks4 .bar i { display: block; height: 100%; background: #fff; }
.tasks4.glass .bar i { background: var(--crimson); }
.tasks4 .it { display: flex; align-items: center; gap: 10px; height: 23px; font: 15px/1 var(--font); }
.tasks4 .box { width: 15px; height: 15px; flex: none; box-shadow: inset 0 0 0 1.5px #fff; }
.tasks4 .it .t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tasks4 .it .m { display: flex; align-items: center; gap: 6px; font: var(--type-caption); opacity: 0.9; }
.timetile { position: relative; grid-column: span 2; grid-row: span 2; display: flex; flex-direction: column; justify-content: flex-end; padding: 10px; background: rgba(10, 12, 20, 0.5); backdrop-filter: blur(10px); color: #fff; }
.timetile .clock { font: 200 58px/1 var(--font); letter-spacing: -0.03em; }
.timetile .lockmark { position: absolute; top: 10px; left: 10px; opacity: 0.8; }
.today { position: relative; grid-column: span 4; grid-row: span 2; display: flex; flex-direction: column; padding: 10px 12px 9px; background: var(--crimson); color: #fff; }
.today.glass { background: rgba(10, 12, 20, 0.5); backdrop-filter: blur(10px); }
.today .hd { display: flex; align-items: center; gap: 8px; }
.today .av { width: 28px; height: 28px; flex: none; background: url(../assets/profile.jpg) center / cover; }
.today .hi { font: 400 17px/1.1 var(--font); }
.today .when { display: flex; align-items: center; gap: 6px; margin-left: auto; font: var(--type-caption); opacity: 0.9; }
.today .items { display: flex; flex-direction: column; gap: 2px; margin-top: 9px; }
.today .it { display: flex; align-items: center; gap: 10px; height: 25px; font: 15px/1 var(--font); }
.today .box { width: 16px; height: 16px; flex: none; box-shadow: inset 0 0 0 1.5px #fff; }
.today .it .t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.today .it .m { display: flex; align-items: center; gap: 6px; font: var(--type-caption); opacity: 0.9; }
.pdot { width: 8px; height: 8px; flex: none; box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.5); }
.today .ft { display: flex; align-items: center; gap: 10px; margin-top: auto; font: var(--type-caption); }
.today .bar { flex: 1; height: 4px; background: rgba(255, 255, 255, 0.28); }
.today .bar i { display: block; height: 100%; background: #fff; }
.today.glass .bar i { background: var(--crimson); }
.today .clock { margin-top: 4px; font: 200 72px/1 var(--font); letter-spacing: -0.03em; }
/* Tasks: rows a box wide, the box ticked in Tasks' colour; a duty's time carries the repeat mark. */
.trow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.trow .tb { display: grid; place-items: center; width: 22px; height: 22px; flex: none; box-shadow: inset 0 0 0 2px var(--text2); }
.trow.done .tb { background: var(--crimson); box-shadow: none; color: #fff; }
.trow.done .tt { color: var(--text3); text-decoration: line-through; }
.trow .tt { flex: 1; min-width: 0; font: var(--type-body); }
.trow .tm { display: flex; align-items: center; gap: 6px; flex: none; font: var(--type-caption); color: var(--text2); }
.prow { display: flex; align-items: center; gap: 14px; height: 72px; padding: 0 16px; }
.prow .sq { display: grid; place-items: center; width: 52px; height: 52px; flex: none; color: #fff; font: 300 24px/1 var(--font); }
.phead { display: flex; flex-direction: column; justify-content: flex-end; height: 150px; padding: 0 16px 14px; color: #fff; flex: none; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip2 { display: flex; align-items: center; gap: 6px; height: 30px; padding: 0 10px; background: var(--raised); font: var(--type-caption); color: var(--text); }
.chip2.on { box-shadow: inset 0 0 0 2px var(--crimson); }
.radio { width: 20px; height: 20px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--text2); flex: none; }
.radio.on { box-shadow: inset 0 0 0 6px var(--accent); }
.reminder .acts { display: flex; gap: 8px; margin-top: 10px; }
/* Camera: the picture fills the screen under the status bar; the controls sit on a dark band above the
   navigation bar, the shutter a white ring in the middle, the last photo on the left. */
.cam { position: absolute; inset: 0; background: #000 center / cover no-repeat; }
.cam ~ .status { position: relative; z-index: 2; }
.cam::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 110px; background: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0)); }
.camtop { position: absolute; left: 0; right: 0; top: var(--statusbar); display: flex; justify-content: center; padding-top: 8px; }
.camchip { display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; background: rgba(0, 0, 0, 0.45); color: #fff; font: var(--type-caption); }
.camband { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: space-between; height: calc(124px + var(--navbar-clear)); padding: 0 34px var(--navbar-clear); background: rgba(0, 0, 0, 0.55); }
.shutter { width: 76px; height: 76px; border-radius: 50%; box-shadow: inset 0 0 0 5px #fff; display: grid; place-items: center; }
.shutter i { width: 58px; height: 58px; border-radius: 50%; background: #fff; }
.lastshot { width: 52px; height: 52px; background: #333 center / cover; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.8); }
.camside { width: 52px; height: 52px; display: grid; place-items: center; color: #fff; opacity: 0.35; }
.camtoast { position: absolute; left: 50%; bottom: calc(150px + var(--navbar-clear)); transform: translateX(-50%); padding: 8px 14px; background: rgba(0, 0, 0, 0.7); color: #fff; font: var(--type-caption); white-space: nowrap; }
.storerow { grid-template-columns: repeat(4, 1fr); grid-auto-rows: 85px; }
.hero { position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; height: 136px; padding: 14px 16px; overflow: hidden; color: #fff; }
.hero .art { position: absolute; right: 20px; top: 20px; opacity: 0.92; }
.apphead { display: flex; flex-direction: column; justify-content: flex-end; height: 176px; padding: 0 16px 16px; color: #fff; flex: none; }
.wide .btn { width: 100%; height: 48px; justify-content: center; }
.wide lc-button { width: 100%; height: 48px; }
.fieldadd { width: 100%; }
.fact { display: flex; gap: 14px; align-items: flex-start; padding: 9px 16px; }
.fact svg { margin-top: 2px; color: var(--text2); }
.optrow { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; }
.joinfield { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 16px; background: var(--field); color: var(--text); font: var(--type-body); }
.joinfield .dots { letter-spacing: 0.28em; }
/* Today, three rows tall: the open items, then the day's projects as marks with their open counts, then
   the progress. It holds what the project tiles used to say, so they are gone from Start. */
.today.tall { grid-row: span 2; }
.today .add { display: grid; place-items: center; width: 28px; height: 28px; margin: -4px -4px -4px auto; background: rgba(0, 0, 0, 0.2); color: #fff; }
.today .projs { display: flex; flex-wrap: nowrap; gap: 6px; margin-top: auto; overflow: hidden; }
.today .proj { display: flex; align-items: center; gap: 6px; height: 24px; padding: 0 8px; flex: none; white-space: nowrap; background: rgba(0, 0, 0, 0.2); font: var(--type-caption); }
.today .proj b { font-weight: 600; }
.today.tall .ft { margin-top: 8px; }
.today.tall .items { gap: 2px; margin-top: 6px; }
.today.tall .it { height: 25px; font-size: 15px; }
.do.sheetdo { margin: 0; padding: 0; background: none; }
/* Now playing: the album on the tile's left square, what plays beside it. */
.tile.np .cover { right: auto; width: 50%; }
.tile.np .live { left: calc(50% + 10px) !important; }
.tile.np .name { left: calc(50% + 10px); }
/* Suggested: the assistant's tile, 2×2 in the accent. One offer at a time: what it would do, large and
   light, and where it saw the need, as a caption; a tap opens the plan. It turns to the next offer. */
.tile.ai { display: flex; flex-direction: column; padding: 10px 10px 8px; color: #fff; }
.tile.ai .eyebrow { color: #fff; opacity: 0.85; }
.tile.ai .q { margin-top: 10px; font: 300 22px/1.15 var(--font); }
.tile.ai .why { margin-top: 6px; font: var(--type-caption); opacity: 0.85; }
.tile.ai .name { position: static; margin-top: auto; }
/* The dock row on the tile grid: Phone, the Browser, Messages and Camera, one column each; a missed
   call is a count on Phone, the new messages a count on Messages. Search is the bar's. */
.dock4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--tile-gap); height: 56px; margin: 0 16px -8px; flex: none; }
.dock4 .sq { position: relative; display: grid; place-items: center; color: #fff; }
.dock4 .sq .n { position: absolute; right: 8px; bottom: 5px; font: 300 16px/1 var(--font); }
.dock4 .field { grid-column: span 2; height: 56px; background: var(--field); }
/* A test (Nov 27): the coloured tiles are glass too, less so; the picture over their colour at a third. */
.screen.tint .tile:not(.see)::before, .screen.tint .hub::before, .screen.tint .today::before { content: ""; position: absolute; inset: 0; background: url(../assets/wallpaper-aurora.png) center / 390px 844px fixed; opacity: 0.34; }
.screen.tint .hub > *, .screen.tint .today > *, .screen.tint .tile.ai > * { position: relative; }
.screen.tint .tile.ai > .name { left: 0; bottom: 0; }
/* A test of the picture (Nov 27): the glass tiles show it sharp, with no veil, on a dark ground. */
.screen.crisp .tile.see, .screen.crisp .dock4 .sq.see { background: url(../assets/wallpaper-aurora.png) center / 390px 844px fixed !important; }
.screen.dark { background: #05070d; }
/* All glass: on the dark ground every tile is a window onto the picture, the live ones too; their
   colour stays only in their marks (the hub's squares, the projects', the album). The photo and the
   album are content, so they stay. */
/* On the dark ground the picture in each tile is dimmed, more toward the foot where the names sit,
   and the text carries a soft shadow, so the words read over the aurora's brightest curtains. */
.screen.dark .tile, .screen.dark .hub, .screen.dark .today, .screen.dark .dock4 .sq.see { background: linear-gradient(rgba(2, 4, 10, 0.22), rgba(2, 4, 10, 0.46)), url(../assets/wallpaper-aurora.png) center / 390px 844px fixed !important; }
.screen.dark .start, .screen.dark .dock4 { text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6); }
/* Start, revised Nov 27: a site's tile may let the picture through (its own window of the wallpaper under
   a flat tint), with the site's colour in its mark. */
body.wall { background: linear-gradient(rgba(4, 6, 14, 0.1), rgba(4, 6, 14, 0.3)), url(../assets/wallpaper-aurora.png) center / cover; }
.tile.see, .dock4 .sq.see { background: linear-gradient(rgba(170, 230, 255, 0.13), rgba(170, 230, 255, 0.13)), url(../assets/wallpaper-aurora.png) center / 390px 844px fixed !important; }
/* A tile's count is a number, not the browser's tab counter (which shares the class name). */
.tile > .count { display: block; width: auto; height: auto; box-shadow: none; font: 300 18px/1 var(--font); right: 10px; bottom: 7px; }
/* Made apps: a plan the system shows whole before it makes or sends anything (the Do card under the
   field), the Runs app, the ask sheet, a change's banner, the Workshop's history rows. */
.do { margin: 0 16px; padding: 14px 14px 12px; background: var(--raised); }
.do .t { font: 300 26px/1.15 var(--font); }
.do .c { margin-top: 4px; font: var(--type-caption); color: var(--text2); }
.do .preview { display: flex; align-items: center; gap: 14px; margin-top: 12px; }
.do .facts { display: flex; flex-direction: column; gap: 7px; margin-top: 12px; }
.do .fact2 { display: flex; align-items: center; gap: 10px; font: var(--type-label); }
.do .fact2 svg { color: var(--text2); }
.do .acts { display: flex; gap: 8px; margin-top: 14px; }
.do .acts .btn { height: 44px; padding: 0 20px; }
.do .acts .btn.primary { flex: 1; justify-content: center; }
.runs .big { padding: 12px 16px 0; font: 300 48px/1 var(--font); letter-spacing: -0.02em; }
.runs .sub { padding: 4px 16px 10px; font: var(--type-caption); color: var(--text2); }
.runrow { display: flex; align-items: center; gap: 14px; height: 56px; padding: 0 16px; }
.runrow .day { width: 40px; font: var(--type-label); color: var(--text2); }
.runrow .km { flex: 1; font: var(--type-body); }
.runrow .m { font: var(--type-caption); color: var(--text2); }
.chart { display: flex; align-items: flex-end; gap: 6px; height: 72px; padding: 0 16px; }
.chart i { flex: 1; background: var(--raised); }
.chart i.on { background: var(--cyan); }
.days { display: flex; gap: 6px; padding: 4px 16px 8px; font: var(--type-caption); color: var(--text3); }
.days span { flex: 1; text-align: center; }
.pointed { box-shadow: inset 0 0 0 3px var(--accent); }
.hrow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.hrow .when { margin-left: auto; font: var(--type-caption); color: var(--text3); flex: none; }
.this { display: flex; align-items: center; gap: 8px; margin: 8px 0 14px; font: var(--type-caption); color: var(--text2); }
.this i { width: 12px; height: 12px; flex: none; box-shadow: inset 0 0 0 2px var(--accent); }
/* The mustache lock: the boot splash's cobalt and cream, the clock as a poster, the mustache to slide. */
.mu { background: #2457c5; --text: #f3ead8; --text2: rgba(243, 234, 216, 0.9); --text3: rgba(243, 234, 216, 0.9); color: var(--text); --mu-ground: #2457c5; }
.mu-mark { display: block; fill: currentColor; }
.mu-boot { position: absolute; inset: 0; display: grid; place-items: center; }
.mu-face { flex: 1; display: flex; flex-direction: column; padding: 36px 24px 0; }
.mu-date { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.mu-clock { margin: 16px 0 0 -10px; font: 300 184px/0.84 var(--font); letter-spacing: -0.05em; font-feature-settings: "tnum"; }
.mu-clock span { display: block; }
.mu-glance { display: grid; grid-template-columns: 88px 1fr; gap: 16px 12px; margin: auto 0 36px; align-items: baseline; }
.mu-glance dt { font: 600 11px/1.5 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.mu-glance dd { margin: 0; font: 400 16px/1.4 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mu-glance dd small { font-size: 14px; color: var(--text2); }
/* What is playing, when something is: the song on the line's column, a thin line of how far it is with
   the time left, and the three controls under it, numbers and glyphs in the cream. */
.mu-glance dd.mu-music { min-width: 0; white-space: normal; overflow: visible; }
.mu-song { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mu-secbars { margin-top: 10px; }
.mu-secday { margin-top: 6px; font: 400 13px/1.3 var(--font); color: var(--text2); }
.mu-progress { display: flex; align-items: center; gap: 10px; margin-top: 10px; font: 400 13px/1 var(--font); color: var(--text2); font-feature-settings: "tnum"; }
.mu-progress .line { flex: 1; height: 2px; background: rgba(243, 234, 216, 0.3); }
.mu-progress .line i { display: block; height: 100%; background: var(--text); }
.mu-controls { display: flex; align-items: center; gap: 8px; margin: 6px 0 0 -10px; }
.mu-controls span { display: grid; place-items: center; width: 44px; height: 44px; }
.mu-controls .pp { width: 52px; height: 52px; }
.mu-slide { position: relative; height: 64px; margin: 0 24px 44px; flex: none; }
.mu-handle { position: absolute; left: 0; top: 0; width: 84px; height: 64px; display: flex; align-items: center; }
.mu-hint { position: absolute; left: 84px; right: 56px; top: 0; height: 64px; display: flex; align-items: center; justify-content: center; font: 400 14px/1 var(--font); color: var(--text2); }
.mu-slide.sliding .mu-hint { visibility: hidden; }
.mu-lock { position: absolute; right: 0; top: 6px; width: 52px; height: 52px; display: grid; place-items: center; color: var(--text); }
.mu-lock.ready, .mu-lock.docked { background: var(--text); color: var(--mu-ground); }
.mu-slide.sliding .mu-handle { left: 132px; transform: rotate(-7deg); }
.mu.leaving .mu-face { opacity: 0.6; }
.mu.lifting .mu-face { opacity: 0.3; transform: translateY(-28px); }
.mu-pintop { display: flex; flex-direction: column; align-items: center; gap: 16px; padding-top: 52px; }
.mu-pintime { font: 300 34px/1 var(--font); letter-spacing: -0.02em; }
.mu-dots { display: flex; justify-content: center; gap: 18px; margin: 34px 0 0; }
.mu-dots i { width: 12px; height: 12px; box-shadow: inset 0 0 0 2px var(--text); }
.mu-dots i.on { background: var(--text); }
.mu-pad { display: grid; grid-template-columns: repeat(3, 1fr); margin: auto 24px 0; }
.mu-key { height: 78px; display: grid; place-items: center; font: 300 36px/1 var(--font); }
.mu-key svg { width: 28px; height: 28px; }
.mu-cancel { text-align: center; padding: 18px 0 40px; font: 400 15px/1 var(--font); }
.lookpick { display: flex; gap: 12px; padding: 12px 16px 4px; }
.lookpick .look { flex: 1; display: flex; flex-direction: column; gap: 8px; font: var(--type-label); }
.lookpick .thumb { position: relative; width: 104px; height: 225px; overflow: hidden; }
.lookpick .thumb > .scaled { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform: scale(0.2667); transform-origin: 0 0; }
.lookpick .look.on .thumb::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 3px var(--accent); }
.lookpick .look .check { position: absolute; right: 0; top: 0; z-index: 2; display: grid; place-items: center; width: 24px; height: 24px; background: var(--accent); color: #fff; }
.look-time { position: absolute; inset: 0; background: #000; color: #eef0f4; display: flex; flex-direction: column; align-items: center; padding-top: 220px; gap: 12px; }
.look-time .t { font: 300 120px/1 var(--font); letter-spacing: -0.04em; }

/* The mustache home (Dec 3): the lock's ground and ink on the other side of the lock. A: the lock
   opened, its lines staying as doors and the pinned apps as words; B: poster words; C: the grid
   recoloured. The dock is four glyphs in the ink; the bar is the shell's, as everywhere. */
.mh-face { flex: 1; display: flex; flex-direction: column; min-height: 0; padding: 28px 24px 0; }
.mh-hi { margin: 10px 0 0 -1px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.mh .mu-glance { margin: 26px 0 0; gap: 14px 12px; }
.mh-pages { display: flex; gap: 24px; width: max-content; margin-top: auto; padding-bottom: 6px; }
.mh-pages.second { transform: translateX(-340px); }
.mh-apps { display: grid; grid-template-columns: 150px 150px; gap: 0 16px; width: 316px; flex: none; align-content: start; }
.mh-app { display: flex; align-items: center; gap: 12px; height: 48px; font: 400 16px/1.2 var(--font); white-space: nowrap; overflow: hidden; }
.mh-app .clip { overflow: hidden; text-overflow: ellipsis; }
.mh-app small { font-size: 13px; color: var(--text2); }
.mh-app .sq { display: grid; place-items: center; width: 24px; height: 24px; flex: none; color: #fff; }
.mh-app .sq b { font: 700 13px/1 var(--font); }
.mh-app .g { display: grid; place-items: center; width: 24px; height: 24px; flex: none; }
.mh-app .g b { font: 600 18px/1 var(--font); }
.mh-dock { display: flex; justify-content: space-around; align-items: center; height: 56px; margin: 0 16px -8px; flex: none; }
.mh-dock span { display: flex; align-items: center; gap: 7px; height: 44px; padding: 0 10px; font: 300 17px/1 var(--font); }
/* B: every pinned app a big light word, its live state as a caption; fewer apps, each a poster. */
.mh-poster { display: flex; flex-direction: column; gap: 9px; margin-top: 18px; }
.mh-word span { display: block; font: 300 36px/1.05 var(--font); letter-spacing: -0.02em; }
.mh-word small { display: block; margin-top: 1px; font: 400 13px/1.3 var(--font); color: var(--text2); }
/* C: Start's grid as it is, every surface in the ink at steps of opacity on the ground; photos and
   covers stay (they are content), everything the system draws loses its colour. */
.mh-tiles .tiles, .mh-tiles .tiles * { color: var(--text) !important; }
.mh-tiles .tile, .mh-tiles .hub, .mh-tiles .today, .mh-tiles .tile.ai, .mh-tiles .tile.np { background: rgba(243, 234, 216, 0.16) !important; }
.mh-tiles .tile.see { background: rgba(243, 234, 216, 0.08) !important; }
.mh-tiles .appct { background: rgba(243, 234, 216, 0.1) !important; }
.mh-tiles .appct .sq, .mh-tiles .proj { background: rgba(243, 234, 216, 0.18) !important; }
.mh-tiles .pdot, .mh-tiles .today .bar i, .mh-tiles .today .ft .bar i { background: var(--text) !important; }
.mh-tiles .today .bar, .mh-tiles .today .ft .bar { background: rgba(243, 234, 216, 0.25) !important; }
.mh-tiles .dock4 .sq { color: var(--text) !important; }
.mh-tiles .dock4 .sq.see { background: rgba(243, 234, 216, 0.08) !important; }
/* The unlock mid-way (A): the clock shrinking into the status bar's time, the greeting arriving under it,
   the lines where they were, the apps rising in, the foot's mustache on its way to the bar. */
.mh-clockgo { margin: 8px 0 0 -3px; font: 300 72px/0.9 var(--font); letter-spacing: -0.04em; opacity: 0.55; font-feature-settings: "tnum"; }
.mh-clockgo span { display: inline; }
.mh-clockgo span + span { margin-left: 10px; }
.mh.opening .mh-hi { opacity: 0.45; }
.mh.opening .mh-pages { opacity: 0.4; transform: translateY(14px); }
.mh.opening .mh-dock { opacity: 0.4; }
.mh-foot-go { position: absolute; left: 24px; right: 24px; bottom: 44px; height: 64px; display: flex; align-items: center; opacity: 0.7; }
.mh-foot-go .mu-mark { margin-left: 86px; }
.mh.opening .navbar .nb:nth-child(2) { opacity: 0.35; }

/* Themes and layouts (Dec 3): every theme as a class; a screen inside one reads its roles, the
   Mustache looks included (their own colours give way to the theme's). */
${themeClasses()}
.themed.mu { background: var(--ground); --mu-ground: var(--ground); color: var(--text); }
.themed .tile.ai { color: var(--on-accent); }
.themed .tile.ai .eyebrow, .themed .tile.ai .name { color: var(--on-accent) !important; }
.themed .mu-lock.ready, .themed .mu-lock.docked { background: var(--text); color: var(--ground); }
.themed .tile.see, .themed .dock4 .sq.see { background: color-mix(in srgb, var(--text) 8%, transparent) !important; }
.mh-g { display: grid; place-items: center; width: 24px; height: 24px; flex: none; color: var(--text); }
.mh-g b { font: 600 17px/1 var(--font); }
.lookcards { display: flex; gap: 12px; padding: 12px 16px 4px; }
.lookcards .look { flex: 1; display: flex; flex-direction: column; gap: 8px; font: var(--type-label); }
.lookcards .thumb { position: relative; width: 104px; height: 225px; overflow: hidden; }
.lookcards .thumb > .scaled { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform: scale(0.2667); transform-origin: 0 0; }
.lookcards .look.on .thumb::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 3px var(--accent); }
.lookcards .look .check { position: absolute; right: 0; top: 0; z-index: 2; display: grid; place-items: center; width: 24px; height: 24px; background: var(--accent); color: var(--on-accent); }
.lookcards .soon { display: grid; place-items: center; height: 100%; background: var(--surface); color: var(--text3); font: var(--type-label); }
.swatches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 12px 16px 4px; }
.swatch { display: flex; flex-direction: column; gap: 6px; font: var(--type-caption); color: var(--text2); }
.swatch .sw { position: relative; height: 44px; display: grid; place-items: center; font: 300 22px/1 var(--font); }
.swatch.on .sw::after { content: ""; position: absolute; inset: -3px; box-shadow: 0 0 0 2px var(--accent); }
.seg { display: flex; background: var(--field); }
.seg span { height: 34px; padding: 0 11px; display: grid; place-items: center; font: var(--type-label); color: var(--text2); white-space: nowrap; }
.seg span.on { background: var(--accent); color: var(--on-accent); font-weight: 600; }
.optrow2 { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 16px 4px; padding: 10px 14px; background: var(--raised); }
.optrow2 .caption { color: var(--text2); }
/* The website (trycarlos.dev): its teal and espresso, the live phone, its controls under it. */
.web { position: absolute; inset: 0; background: #0abfbc; color: #29221f; display: grid; grid-template-columns: 420px 1fr; gap: 48px; padding: 48px 64px; }
.web .phonebox { display: flex; flex-direction: column; gap: 14px; }
.web .frame { width: 285px; height: 599px; padding: 6px; border: 1.5px solid #29221f; }
.web .frame .scaledphone { position: relative; width: 270px; height: 584px; overflow: hidden; }
.web .frame .scaledphone > div { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform: scale(0.6923); transform-origin: 0 0; }
.web .live { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; display: flex; align-items: center; gap: 8px; }
.web .live i { width: 8px; height: 8px; background: #fc354c; }
.web .ctl { display: flex; flex-direction: column; gap: 8px; width: 284px; }
.web .ctl .ey { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; }
.web .ctl .sws { display: flex; gap: 6px; flex-wrap: wrap; }
.web .ctl .sws span { width: 28px; height: 28px; display: grid; place-items: center; font: 300 13px/1 var(--font); }
.web .ctl .sws span.on { outline: 2px solid #29221f; outline-offset: 2px; }
.web .ctl .segs { display: flex; border: 1.5px solid #29221f; }
.web .ctl .segs span { flex: 1; height: 34px; display: grid; place-items: center; font: 600 12px/1 var(--font); }
.web .ctl .segs span.on { background: #29221f; color: #0abfbc; }
.web .ctl .segs span.soon { color: rgba(41, 34, 31, 0.45); }
.web .pitch { display: flex; flex-direction: column; justify-content: flex-start; gap: 18px; padding-top: 150px; }
.web .pitch .h1 { margin: 0; font: 300 52px/1.05 var(--font); color: #29221f; }
.web .pitch .h1 b { display: block; font-weight: 700; }
.web .pitch .p { margin: 0; max-width: 460px; font: 400 16px/1.55 var(--font); }

/* Edge to edge (Dec 3): an app runs to the bottom edge; the bar floats over its content, which
   scrolls on behind it; a list ends with the bar's room; fixed controls sit above the bar. The
   buttons read over anything on a soft scrim: the theme's ground over the shell's apps, a neutral
   dark one over a site, whose colours carlOS cannot know. */
.screen.e2e { padding-bottom: 0; }
.e2e .endroom { height: var(--navbar-clear); flex: none; }
.navscrim { position: absolute; left: 0; right: 0; bottom: 0; height: 112px; z-index: 29; pointer-events: none; background: linear-gradient(color-mix(in srgb, var(--ground) 0%, transparent), color-mix(in srgb, var(--ground) 88%, transparent) 70%); }
.e2e .navbar.onsite .nb { color: #fff; }
.e2e .cmdbar.touch.above { margin-bottom: var(--navbar-clear); box-shadow: none; padding-bottom: 6px; height: 70px; }
.hn { flex: 1; overflow: hidden; background: #f6f6ef; color: #000; font: 13px/1.35 Verdana, sans-serif; }
.hn .top { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 6px; background: #ff6600; }
.hn .top b { display: grid; place-items: center; width: 18px; height: 18px; border: 1px solid #fff; color: #fff; font-size: 12px; }
.hn ol { margin: 0; padding: 8px 10px 0 34px; }
.hn li { margin-bottom: 9px; }
.hn li small { display: block; color: #828282; font-size: 11px; }

/* Security (Dec 4): one app for the phone's doors and the servers the person runs. Calm: counts sit
   in the ordinary text steps, the app's olive is its square, and only a server that needs the person
   gets the warning colour, never red. */
.secrow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.secrow .sq { display: grid; place-items: center; width: 40px; height: 40px; flex: none; color: #fff; }
.secrow .grow { min-width: 0; }
.secrow .val { margin-left: auto; flex: none; text-align: right; font: var(--type-caption); color: var(--text2); }
.secrow .val b { display: block; font: 400 15px/1.2 var(--font); color: var(--text); }
.setrow .val { margin-left: auto; flex: none; text-align: right; font: var(--type-caption); color: var(--text2); }
.setrow .val b { display: block; font: 400 15px/1.2 var(--font); color: var(--text); }
.secsec { margin: 16px 16px 4px; }
.approw { display: flex; align-items: center; gap: 14px; height: 64px; padding: 0 16px; }
.approw .sq { display: grid; place-items: center; width: 44px; height: 44px; flex: none; color: #fff; font: 600 17px/1 var(--font); }
.approw .grow { min-width: 0; }
.approw .host { color: var(--text2); font: var(--type-caption); }
.hostrow { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 16px; }
.hostrow .grow { min-width: 0; }
.hostrow .rule { flex: none; width: 74px; text-align: right; font: var(--type-label); color: var(--text2); }
.hostrow .rule.allowed { color: var(--secure); }
.hostrow .rule.redirected { color: var(--warning); }
.hostrow .rule.faked { color: var(--text3); }
.jailrow { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 16px; }
.jailrow .grow { min-width: 0; }
.jailrow .n { flex: none; text-align: right; font: var(--type-caption); color: var(--text2); }
.jailrow .n b { font: 400 15px/1.2 var(--font); color: var(--text); }
.srvrow { display: flex; align-items: center; gap: 14px; min-height: 76px; padding: 0 16px; }
.srvrow .sq { display: grid; place-items: center; width: 44px; height: 44px; flex: none; color: #fff; }
.srvrow .grow { min-width: 0; }
.srvrow .host { color: var(--text3); font: var(--type-caption); }
.srvrow .svc { color: var(--text2); font: var(--type-caption); }
.state { width: 10px; height: 10px; flex: none; background: var(--text); }
.state.need { background: #f0a30a; }
.devrow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.devrow .grow { min-width: 0; }
.devrow .devicon { flex: none; display: grid; place-items: center; color: var(--text2); }
.devrow .act { flex: none; font: var(--type-label); color: var(--text2); }
.bigrow { display: flex; align-items: flex-start; gap: 14px; min-height: 100px; padding: 14px 16px; background: var(--raised); }
.bigrow + .bigrow { margin-top: 4px; }
.bigrow .grow { min-width: 0; }
.bigrow .nm { font: 300 20px/1.2 var(--font); }
.bigrow .radio { margin-top: 2px; }
.pfapps { display: flex; gap: 4px; margin-top: 10px; }
.pfapps span { display: grid; place-items: center; width: 28px; height: 28px; color: #fff; }
/* The Security tile is Suggested's shape in the app's olive, its words white on any theme. */
.tile.sec { display: flex; flex-direction: column; padding: 10px 10px 8px; color: #fff; }
.tile.sec .eyebrow { color: #fff; opacity: 0.85; }
.tile.sec .q { margin-top: 10px; font: 300 22px/1.15 var(--font); }
.tile.sec .why { margin-top: 6px; font: var(--type-caption); opacity: 0.85; }
.tile.sec .name { position: static; margin-top: auto; color: #fff !important; }
.dash { padding: 12px 16px 0; }
.dash-hero { display: flex; align-items: flex-end; gap: 14px; margin-bottom: 14px; }
.dash-fig { font: 300 56px/0.9 var(--font); letter-spacing: -0.02em; }
.dash-hero .caption { padding-bottom: 2px; }
.dash-axis { display: flex; justify-content: space-between; margin-top: 6px; font: var(--type-caption); color: var(--text3); }
.dash-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 18px; }
.dash-cell { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 14px; background: var(--raised); }
.dash-cell .eyebrow { margin: 0; }
.dash-v { margin-top: 3px; font: var(--type-body); }
.dash-h { margin: 20px 0 8px; }
.dash-hb { margin-bottom: 10px; }
.dash-hbl { display: flex; justify-content: space-between; gap: 12px; font: var(--type-caption); color: var(--text2); }
.dash-hbl span:last-child { color: var(--text); }
.dash-track { height: 6px; margin-top: 5px; background: rgba(243, 234, 216, 0.16); }
.dash-track i { display: block; height: 100%; background: var(--text); }
.dash-srv { display: flex; align-items: center; gap: 12px; height: 40px; }
.dash-srvn { display: flex; align-items: center; gap: 8px; width: 118px; flex: none; font: var(--type-caption); }
.dash-srvt { margin-left: auto; font: var(--type-caption); color: var(--text2); white-space: nowrap; }
.web.secweb { grid-template-columns: 300px 420px 1fr; gap: 40px; }
.secweb .phonebox { align-items: center; }
.secweb .pitch { padding-top: 120px; }
.secweb .side { padding-top: 120px; }
.secweb .side .h2 { margin: 0 0 10px; font: 300 34px/1.1 var(--font); }
.secweb .side .p { margin: 0; max-width: 320px; font: 400 15px/1.55 var(--font); }
.secweb .side .facts { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; font: 600 12px/1.2 var(--font); letter-spacing: 0.04em; }
/* Fitness (Dec 12): runs, walks and rides, strength and the day's movement. The app's red is its
   mark, the recording dot on a live workout and the current heart zone; every primary action uses
   the theme's primary like the rest of the system. Numbers that are compared are tabular, and every
   control is 44 px or grows to it. */
.mu-worktime { margin-top: 6px; font: 300 30px/1 var(--font); font-feature-settings: "tnum"; }
.mu-worktime small { display: block; margin-top: 5px; font: 400 13px/1.3 var(--font); color: var(--text2); }
.mu-wbtns { display: flex; gap: 8px; margin-top: 10px; }
.mu-wbtns span { display: flex; align-items: center; justify-content: center; gap: 7px; flex: 1; height: 44px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); font: 400 14px/1 var(--font); }
.fitmark { display: grid; place-items: center; flex: none; background: ${FIT}; color: #fff; }
.fitrow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.fitrow .grow { min-width: 0; }
.fitrow .g { display: grid; place-items: center; width: 32px; height: 32px; flex: none; color: var(--text); }
.fitrow .amt { flex: none; text-align: right; font: var(--type-body); font-feature-settings: "tnum"; }
.fitrow .amt .caption { margin-top: 2px; }
.fitkind { display: flex; align-items: center; justify-content: space-between; gap: 14px; height: 58px; padding: 0 16px; }
.fitkind + .fitkind { box-shadow: inset 0 1px 0 var(--line); }
.fitkind .w { font: 300 34px/1 var(--font); letter-spacing: -0.01em; color: var(--text2); }
.fitkind.on .w { color: var(--text); }
.fitkind .w .sub { display: block; margin-top: 4px; font: var(--type-caption); color: var(--text2); }
.fitkind.wsub { height: auto; min-height: 58px; padding-top: 8px; padding-bottom: 8px; }
.fitkind .cap { font: var(--type-caption); color: var(--text2); }
.fitkind.on .cap { color: var(--text); }
.fitstate { display: flex; align-items: center; gap: 14px; min-height: 54px; padding: 0 16px; }
.fitstate .g { color: var(--text2); }
.fitstate .val { margin-left: auto; text-align: right; font: var(--type-caption); color: var(--text2); }
.fitstate .val b { display: block; font: 400 15px/1.2 var(--font); color: var(--text); }
.fitnum { font-feature-settings: "tnum"; }
.runhero { padding: 2px 16px 0; }
.runhero .t { font: 200 104px/0.86 var(--font); letter-spacing: -0.045em; font-feature-settings: "tnum"; }
.runhero .cap { display: flex; align-items: center; gap: 8px; margin-top: 12px; font: var(--type-caption); color: var(--text2); }
.runhero .cap i { width: 8px; height: 8px; flex: none; border-radius: 50%; background: ${FIT}; }
.runhero .cap.paused i { background: transparent; box-shadow: inset 0 0 0 2px var(--text); }
.runfigs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 16px 16px 0; }
.runfig .v { font: 300 44px/1 var(--font); letter-spacing: -0.02em; font-feature-settings: "tnum"; }
.runfig .k { margin-top: 4px; font: var(--type-caption); color: var(--text2); }
.runkm { padding: 20px 16px 0; }
.runkm .kl { font: 300 28px/1 var(--font); color: var(--text); }
.runkm .ktrack { height: 4px; margin-top: 7px; background: var(--raised); }
.runkm .ktrack i { display: block; height: 100%; background: var(--text); }
.runkm .kc { margin-top: 10px; font: var(--type-caption); color: var(--text2); font-feature-settings: "tnum"; }
.runkm .kc.last { margin-top: 2px; color: var(--text3); }
.zonebars { display: flex; gap: 3px; padding: 18px 16px 0; }
.zonebars i { flex: 1; height: 8px; background: var(--raised); }
.zonebars i.on { background: ${FIT}; }
.zonelegend { display: flex; gap: 3px; padding: 6px 16px 0; font: var(--type-caption); color: var(--text3); }
.zonelegend span { flex: 1; text-align: center; }
.zonelegend span.on { color: var(--text); }
.fitroute { padding: 8px 16px 0; color: var(--text); }
.fitroute svg { display: block; }
.runbtns { display: flex; gap: 8px; padding: 0 16px 12px; }
.runbtns span { display: flex; align-items: center; justify-content: center; gap: 9px; height: 56px; font: 400 16px/1 var(--font); }
.runbtns .pause, .runbtns .resume { flex: 1; background: var(--color-primary); color: var(--color-on-primary); }
.runbtns .lap, .runbtns .end { flex: 1; background: var(--raised); color: var(--text); }
.fitsplit { display: flex; align-items: center; gap: 12px; height: 30px; padding: 0 16px; font: var(--type-body); font-feature-settings: "tnum"; }
.fitsplit .km { width: 54px; color: var(--text2); font: var(--type-caption); }
.fitsplit .fast { font: var(--type-caption); color: var(--text3); }
.fitsplit.head { height: 24px; font: var(--type-caption); color: var(--text3); text-transform: uppercase; letter-spacing: 0.1em; }
.fitset { display: flex; align-items: center; gap: 12px; height: 60px; padding: 0 16px; box-shadow: inset 0 1px 0 var(--line); }
.fitset .n { width: 22px; flex: none; font: var(--type-caption); color: var(--text3); font-feature-settings: "tnum"; }
.fitset .wv { flex: 1; font: var(--type-body); font-feature-settings: "tnum"; }
.fitset.done .wv { color: var(--text2); }
.fitset.planned .n, .fitset.planned .wv { color: var(--text-muted); }
.fitset.next { background: var(--raised); }
.fitset .times { color: var(--text3); }
.stepper { display: flex; align-items: center; flex: none; }
.stepper .sb { display: grid; place-items: center; width: 44px; height: 44px; background: var(--surface); color: var(--text); font: 300 24px/1 var(--font); }
.stepper .sv { display: grid; place-items: center; min-width: 58px; height: 44px; font: 400 16px/1 var(--font); font-feature-settings: "tnum"; }
.stepper.reps .sv { min-width: 40px; }
.fitnext { display: flex; align-items: center; gap: 14px; padding: 12px 16px; }
.fitnext .g { color: var(--text2); }
.fitnext .cap { color: var(--text2); }
.fitrest { padding: 8px 16px 0; }
.fitrest .big { font: 200 120px/0.9 var(--font); letter-spacing: -0.04em; font-feature-settings: "tnum"; }
.fitrest .of { margin-top: 6px; font: var(--type-caption); color: var(--text2); }
.fitrest .nextset { margin-top: 28px; }
.fitrest .nextset .nl { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--text2); }
.fitrest .nextset .nv { margin-top: 8px; font: 300 34px/1.1 var(--font); font-feature-settings: "tnum"; }
.fitrestbtns { display: flex; gap: 8px; padding: 0 16px 12px; }
.fitrestbtns span { flex: 1; display: grid; place-items: center; height: 56px; background: var(--raised); font: 400 16px/1 var(--font); }
.fitzone { display: flex; align-items: center; gap: 12px; height: 30px; padding: 0 16px; }
.fitzone .l { width: 26px; flex: none; font: var(--type-caption); color: var(--text2); }
.fitzone .track { flex: 1; height: 8px; background: var(--raised); }
.fitzone .track i { display: block; height: 100%; background: var(--text); }
.fitzone .t { width: 48px; flex: none; text-align: right; font: var(--type-caption); color: var(--text2); font-feature-settings: "tnum"; }
.fitweek { padding: 6px 16px 8px; font: 300 28px/1.15 var(--font); font-feature-settings: "tnum"; }
.fitweek small { display: block; margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.fithistcount { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; }
.fithistcount .g { display: grid; place-items: center; width: 32px; height: 32px; flex: none; color: var(--text); }
.fithistcount .grow { min-width: 0; }
.fithistcount .amt { margin-left: auto; text-align: right; font: var(--type-caption); color: var(--text); }
.fitrecord { padding: 10px 16px; font: var(--type-caption); color: var(--text2); }
.fitactions { display: flex; gap: 8px; padding: 0 16px 12px; }
.fitactions .b { flex: 1; }
.fitactions .b lc-button { width: 100%; justify-content: center; }
.fitdanger { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 10px 16px; }
.fitdanger .grow { min-width: 0; }
.fitdanger .act { flex: none; min-height: 44px; display: grid; place-items: center; font: var(--type-label); color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
.fitcount { display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 16px; }
.fitcount + .fitcount { box-shadow: inset 0 1px 0 var(--line); }
.fitcount .grow { min-width: 0; }
.fitcount .nm { font: 300 21px/1.2 var(--font); }
.fitcount .tot { color: var(--text2); font: 400 15px/1.2 var(--font); font-feature-settings: "tnum"; }
.fitcount .caption { margin-top: 2px; }
.fitcount .addr { display: flex; gap: 8px; flex: none; }
.fitcount .add { display: flex; align-items: center; justify-content: center; min-width: 52px; height: 44px; padding: 0 12px; background: var(--accent-soft); font: 400 15px/1 var(--font); font-feature-settings: "tnum"; }
.fitaddrow { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 16px; color: var(--text2); }
.fitbanner { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 40px; margin: 2px 16px 0; padding: 0 12px; background: var(--raised); font: var(--type-caption); color: var(--text); }
.fitbanner .undo { font: var(--type-label); text-decoration: underline; text-underline-offset: 3px; }
.mu-glance dd.mu-count { display: flex; align-items: center; justify-content: space-between; gap: 10px; overflow: visible; }
.mu-glance dd.mu-count .mu-count-line { white-space: nowrap; }
.mu-count-add { display: inline-flex; align-items: center; justify-content: center; flex: none; min-width: 52px; height: 44px; padding: 0 12px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); font: 400 15px/1 var(--font); font-feature-settings: "tnum"; }
/* Bluetooth (Dec 13): a device's kind is a plain icon in the text's second step, as the shell's
   Settings rows draw it; a passkey to compare is one large tabular number; the scan's line is quiet. */
.btmark { display: grid; place-items: center; width: 44px; height: 44px; flex: none; color: var(--text2); }
.btpasskey { margin: 14px 0 4px; text-align: center; font: 300 52px/1 var(--font); letter-spacing: 0.14em; font-feature-settings: "tnum"; }
.btlooking { display: flex; align-items: center; gap: 10px; padding: 10px 16px; color: var(--text2); font: var(--type-caption); }
.hsoff { opacity: .45; }
.hsqr { display: block; margin: 16px auto 14px; padding: 12px; background: #fff; width: 208px; height: 208px; box-sizing: border-box; }
.hsjoin { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 0 4px; font: var(--type-caption); color: var(--text); }
.hsjoin b { font: 400 16px/1.25 var(--font); color: var(--text); overflow-wrap: anywhere; }
/* The feed (Dec 13, docs/feed.md): the home's glance grown into a page, in the same grammar: the
   label column says where an item comes from or that it is going on, the line says what it is, and
   its actions are the workout's flat blocks, the one the item asks for filled with the accent.
   Sections are words at the next step down from the page's name, not boxes. */
.fd .mh-face { overflow: hidden; padding-bottom: 8px; }
.fd .mh-hi { margin-top: 8px; }
.fd .mu-glance { margin: 0; gap: 16px 12px; }
.fd .mu-glance dd.fd-item { white-space: normal; overflow: visible; min-width: 0; }
.fd-sec { margin: 24px 0 12px; font: 300 24px/1.1 var(--font); letter-spacing: -0.005em; }
.fd-sec small { margin-left: 8px; font: 400 14px/1 var(--font); color: var(--text2); font-feature-settings: "tnum"; }
.fd-t { white-space: normal; }
.fd-t small { font-size: 14px; color: var(--text2); }
.fd-x { margin-top: 4px; font: 400 15px/1.4 var(--font); color: var(--text2); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.fd-draft { margin-top: 8px; padding: 1px 0 1px 12px; border-left: 2px solid var(--text2); font: 400 15px/1.45 var(--font); }
.fd-acts { display: flex; gap: 8px; margin-top: 10px; }
/* Blocks a step darker than the ground, never lighter: the cream text keeps 6:1 on Cobalt's field
   where a light overlay gave 4.2:1 (light design:check). */
.fd-acts span { display: flex; align-items: center; justify-content: center; gap: 7px; flex: 1; height: 44px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); font: 400 14px/1 var(--font); }
.fd-acts span.p { background: var(--accent); color: var(--on-accent); }
.fd-acts span.q { flex: none; padding: 0 18px; }
.fd-ask { margin-top: 10px; font: 400 15px/1.4 var(--font); }
.fd-play { display: flex; align-items: center; gap: 10px; }
.fd-play .fd-t { flex: 1; min-width: 0; }
.fd-play .pp { display: grid; place-items: center; flex: none; width: 44px; height: 44px; margin: -11px -10px -11px 0; }
.fd-note { margin-top: 18px; font: 400 16px/1.5 var(--font); color: var(--text2); max-width: 32ch; }
.fd-empty { color: var(--text2); }
.fd-lede { margin-top: 8px; font: 400 17px/1.4 var(--font); color: var(--text2); }
.fd-lede b { font-weight: 500; color: var(--text); }
.fd lc-segmented.pivots, [data-size=compact] .fd lc-segmented.pivots { --lc-segmented-font-size: 24px; font-size: 24px; gap: 14px; }
.fd .pivots + .mu-glance, .fd .mh-face > .mu-glance:first-child { margin-top: 20px; }
.fd-why { margin-top: 4px; font: 400 14px/1.4 var(--font); color: var(--text2); }
.fd-end { margin-top: 26px; font: 300 22px/1.2 var(--font); }
/* The calendar (Dec 14, docs/calendar.md): the day in the glance's two columns, the hours on the
   left; free time is named like an event, quietly; now is one cream line across; a clash sits where
   it happens with its fix. Weeks draw each day as a bar of its busy hours instead of a month grid. */
.cal-day { display: grid; grid-template-columns: 56px 1fr; gap: 0 12px; margin-top: 18px; }
.cal-day dt { padding-top: 3px; font: 400 14px/1.3 var(--font); color: var(--text2); font-feature-settings: "tnum"; }
.cal-day dd { margin: 0 0 14px; min-width: 0; }
.cal-ev { padding-left: 12px; border-left: 3px solid var(--text); }
.cal-ev .t { font: 400 17px/1.3 var(--font); }
.cal-ev .s { margin-top: 2px; font: 400 14px/1.35 var(--font); color: var(--text2); }
.cal-free { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-left: 15px; color: var(--text2); font: 400 15px/1.3 var(--font); }
.cal-free .keep { display: inline-flex; align-items: center; height: 44px; padding: 0 14px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); color: var(--text); font: 400 14px/1 var(--font); }
.cal-leave { display: flex; align-items: center; gap: 8px; padding-left: 15px; font: 400 14px/1.3 var(--font); color: var(--text2); }
.cal-now { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; margin: -4px 0 12px; font: 500 13px/1 var(--font); font-feature-settings: "tnum"; }
.cal-now i { flex: 1; height: 2px; background: var(--text); }
.cal-clash { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.cal-clash .cal-ev { border-left-style: dashed; }
.cal-fix { margin-top: 10px; }
.cal-weekdays, .cal-week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.cal-weekdays { margin-top: 18px; font: 600 11px/1.5 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); text-align: center; }
.cal-week { margin-top: 4px; }
.cal-cell { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 6px 0 8px; }
.cal-cell b { display: grid; place-items: center; width: 32px; height: 32px; font: 400 16px/1 var(--font); font-feature-settings: "tnum"; }
.cal-cell.now b { background: var(--accent); color: var(--on-accent); }
.cal-cell.out b { color: var(--text2); }
.cal-bar { display: flex; flex-direction: column; gap: 1px; width: 14px; }
.cal-bar i { display: block; height: 3px; background: color-mix(in srgb, #000 16%, var(--mu-ground)); }
.cal-bar i.on { background: var(--text); }
.cal-legend { margin-top: 16px; font: 400 14px/1.45 var(--font); color: var(--text2); }
.cal-parse { margin-top: 14px; }
.cal-sheet { color: var(--text); }
/* Drafts (Dec 14, docs/feed.md): what Carlos changed is marked in the text, a word he could not know
   is a gap to fill, and Send holds the message five seconds with Undo. */
.fd-draft ins { text-decoration: underline 2px; text-underline-offset: 3px; }
.fd-draft del { opacity: 0.7; }
.fd-heard { margin-top: 10px; font: 400 14px/1.4 var(--font); color: var(--text2); }
.fd-gap { display: inline-block; min-width: 2.6em; padding: 0 6px; border-bottom: 2px solid var(--text); background: color-mix(in srgb, #000 12%, var(--mu-ground)); }
.fd-acts span.off { opacity: 0.6; }
.fd-stack { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
.fd-stack span { display: flex; align-items: center; height: 44px; padding: 0 14px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); font: 400 15px/1 var(--font); }
.fd-stack span.p { background: var(--accent); color: var(--on-accent); }
.fd-sending { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; padding: 0 0 0 14px; height: 44px; background: color-mix(in srgb, #000 12%, var(--mu-ground)); font: 400 15px/1 var(--font); }
.fd-sending b { display: grid; place-items: center; height: 44px; padding: 0 18px; background: var(--accent); color: var(--on-accent); font-weight: 400; }
.fd-drain { height: 2px; margin-top: 4px; background: color-mix(in srgb, #000 16%, var(--mu-ground)); }
.fd-drain i { display: block; width: 62%; height: 100%; background: var(--text); }
.fd-why-list { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
.fd-why-list div { display: flex; gap: 10px; align-items: flex-start; font: 400 14px/1.4 var(--font); color: var(--text2); }
.fd-why-list svg { flex: none; margin-top: 1px; color: var(--text); }
.fd-edit { margin-top: 8px; padding: 10px 12px; background: color-mix(in srgb, #000 14%, var(--mu-ground)); border-bottom: 2px solid var(--text); font: 400 16px/1.45 var(--font); }
.fd-caret { display: inline-block; width: 2px; height: 1.1em; margin-left: 1px; vertical-align: -3px; background: var(--text); }
.fd-listen { position: absolute; left: 0; right: 0; bottom: var(--navbar-clear); padding: 16px 24px 18px; background: color-mix(in srgb, #000 22%, var(--mu-ground)); z-index: 20; }
.fd-listen .heard { margin-top: 6px; font: 300 22px/1.25 var(--font); }
.fd-listen .eyebrow2 { display: flex; align-items: center; gap: 8px; font: 600 11px/1.5 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.fd .field { margin-top: 10px; }
.fd .banner { background: color-mix(in srgb, #000 12%, var(--mu-ground)); }
.fd .banner .fd-acts span { background: color-mix(in srgb, #000 24%, var(--mu-ground)); }
.fd .banner .fd-acts span.p { background: var(--accent); color: var(--on-accent); }

/* Studio, webcam and editor (Dec 13): Studio mixes the screen, the webcam, code and images and
   records the mix; the Webcam is Camera's video mode; the Editor trims, captions and exports the
   take. Record is the only red. The stage comes first and the controls stay within thumb reach. */
.st-title { margin-top: 2px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.st-recbar { display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 16px; background: var(--crimson); color: #fff; flex: none; }
.st-recbar .dot { width: 10px; height: 10px; border-radius: 50%; background: #fff; flex: none; }
.st-recbar .rec { font: 700 13px/1 var(--font); letter-spacing: 0.14em; }
.st-recbar .time { margin-left: auto; font: 400 16px/1 var(--mono); font-feature-settings: "tnum"; }
.st-stage { position: relative; flex: 1; min-height: 0; margin: 8px 16px 0; background: var(--field); overflow: hidden; }
.st-stage::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(var(--text3) 1px, transparent 1px); background-size: 16px 16px; opacity: 0.42; }
.st-demo { position: absolute; inset: 0; display: flex; flex-direction: column; padding: 12px; }
.st-nav { position: relative; z-index: 1; display: flex; align-items: center; gap: 6px; }
.st-brand { display: grid; place-items: center; width: 26px; height: 26px; flex: none; background: var(--accent); color: var(--ground); font: 700 12px/1 var(--mono); }
.st-tab { display: grid; place-items: center; height: 26px; padding: 0 9px; background: color-mix(in srgb, var(--accent) 14%, transparent); box-shadow: inset 0 0 0 1px var(--accent); color: var(--text2); font: 500 12px/1 var(--font); }
.st-tab.on { background: color-mix(in srgb, var(--accent) 28%, transparent); color: var(--text); }
.st-hud { position: relative; z-index: 1; align-self: flex-end; margin-top: 7px; padding: 3px 7px; background: rgba(0, 0, 0, 0.55); color: var(--text); font: 400 12px/1.3 var(--mono); font-feature-settings: "tnum"; }
.st-canvas { position: relative; flex: 1; min-height: 0; margin-top: 8px; }
.st-feed { position: absolute; left: 0; top: 0; max-width: 150px; }
.st-feedh { font: 350 15px/1.25 var(--font); color: var(--text); }
.st-feedc { margin-top: 3px; font: var(--type-caption); color: var(--text2); }
.st-pip { position: absolute; right: 0; top: 34px; width: 100px; height: 72px; background: url(../assets/profile.jpg) center / cover; box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.85), var(--shadow3); }
.st-pip::after { content: ""; position: absolute; left: 7px; bottom: 7px; width: 6px; height: 6px; border-radius: 50%; background: var(--text); }
.st-code { position: absolute; left: 0; right: 0; bottom: 0; padding: 9px 10px 40px; background: rgba(0, 0, 0, 0.72); box-shadow: inset 0 0 0 1px var(--chrome); color: var(--text2); font: 400 12px/1.5 var(--mono); white-space: pre; overflow: hidden; }
.st-code .k { color: var(--accent-text); }
.st-code .p { color: var(--text); }
.st-chip { position: absolute; left: 12px; bottom: 12px; z-index: 2; display: flex; align-items: center; gap: 6px; height: 26px; padding: 0 9px; background: rgba(0, 0, 0, 0.66); color: var(--text); font: var(--type-caption); }
.st-scenes { display: flex; gap: 2px; padding: 8px 16px 0; flex: none; }
.st-scene { flex: 1; display: grid; place-items: center; height: 38px; background: var(--raised); color: var(--text2); font: var(--type-label); }
.st-scene.on { background: var(--surface); color: var(--text); box-shadow: inset 0 0 0 2px var(--accent); font-weight: 600; }
.st-sources { display: flex; gap: 6px; padding: 8px 16px 0; flex: none; }
.st-src { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 5px; height: 44px; background: var(--raised); color: var(--text); font: var(--type-caption); white-space: nowrap; }
.st-src svg { color: var(--text2); }
.st-foot { display: flex; align-items: center; gap: 12px; padding: 10px 16px 2px; flex: none; }
.st-record { display: grid; place-items: center; width: 60px; height: 60px; flex: none; background: var(--crimson); color: #fff; }
.st-record i { width: 12px; height: 12px; border-radius: 50%; background: #fff; }
.st-stop { display: grid; place-items: center; width: 56px; height: 56px; flex: none; background: var(--crimson); color: #fff; }
.st-stop i { width: 20px; height: 20px; background: #fff; }
.st-pause { display: grid; place-items: center; width: 56px; height: 56px; flex: none; background: var(--raised); color: var(--text); }
.st-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.st-meta .caption { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.st-timer { font: 300 30px/1 var(--font); letter-spacing: -0.01em; font-feature-settings: "tnum"; }
.st-mic { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.st-mic .bars { display: flex; align-items: flex-end; gap: 3px; height: 22px; }
.st-mic .bars i { width: 4px; background: var(--chrome); }
.st-mic .bars i.on { background: var(--text); }
.st-mic .lb { font: var(--type-caption); color: var(--text2); white-space: nowrap; }
.wbband { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; height: calc(124px + var(--navbar-clear)); padding: 0 22px var(--navbar-clear); background: rgba(0, 0, 0, 0.55); }
.wbband > :first-child { justify-self: start; }
.wbband > .wbrec, .wbband > .wbstop { justify-self: center; }
.wbband .camside { opacity: 0.9; }
.wbcol { flex-direction: column; gap: 8px; align-items: center; }
.wbright { justify-self: end; display: flex; align-items: center; gap: 6px; }
.wbmode { position: absolute; left: 50%; bottom: calc(124px + var(--navbar-clear) + 12px); transform: translateX(-50%); display: flex; gap: 2px; padding: 3px; background: rgba(0, 0, 0, 0.55); }
.wbmode span { display: grid; place-items: center; height: 34px; padding: 0 20px; color: rgba(255, 255, 255, 0.72); font: var(--type-label); }
.wbmode span.on { background: #fff; color: #000; font-weight: 600; }
.wbrec { width: 72px; height: 72px; border-radius: 50%; box-shadow: inset 0 0 0 4px #fff; display: grid; place-items: center; }
.wbrec i { width: 52px; height: 52px; border-radius: 50%; background: var(--crimson); }
.wbstop { width: 72px; height: 72px; border-radius: 50%; box-shadow: inset 0 0 0 4px #fff; display: grid; place-items: center; }
.wbstop i { width: 26px; height: 26px; background: var(--crimson); }
.wbclip { position: relative; }
.wbclip .pl { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; }
.wbuse { display: flex; flex-direction: column; align-items: center; gap: 3px; }
.wbuseact { display: flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; background: rgba(0, 0, 0, 0.55); color: #fff; font: var(--type-label); }
.wbusehint { padding: 3px 8px; background: rgba(0, 0, 0, 0.45); color: #fff; font: var(--type-caption); }
.wbrecbar { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 12px; background: var(--crimson); color: #fff; font: 600 13px/1 var(--mono); font-feature-settings: "tnum"; }
.wbrecbar i { width: 9px; height: 9px; border-radius: 50%; background: #fff; flex: none; }
.wbtoast { position: absolute; left: 50%; top: calc(var(--statusbar) + 52px); transform: translateX(-50%); padding: 7px 12px; background: rgba(0, 0, 0, 0.72); color: #fff; font: var(--type-caption); white-space: nowrap; }
.ex-preview { position: relative; margin: 8px 16px 0; aspect-ratio: 16 / 9; background: url(../assets/wallpaper-dawn.png) center / cover; box-shadow: var(--shadow2); flex: none; }
.ex-preview::after { content: ""; position: absolute; inset: 0; background: rgba(0, 0, 0, 0.18); }
.ex-playbig { position: absolute; inset: 0; z-index: 1; display: grid; place-items: center; color: #fff; }
.ex-playbig i { display: grid; place-items: center; width: 56px; height: 56px; background: rgba(0, 0, 0, 0.5); }
.ex-transport { display: flex; align-items: center; gap: 10px; padding: 6px 16px 4px; flex: none; }
.ex-tbtn { display: grid; place-items: center; width: 44px; height: 44px; color: var(--text); }
.ex-tplay { display: grid; place-items: center; width: 52px; height: 52px; background: var(--raised); color: var(--text); }
.ex-time { margin-left: auto; font: 400 13px/1 var(--font); color: var(--text2); font-feature-settings: "tnum"; }
.ex-time b { font-weight: 400; color: var(--text); }
.ex-tl { position: relative; margin: 2px 16px 0; flex: none; }
.ex-caps { position: relative; height: 30px; background: var(--raised); }
.ex-cap { position: absolute; top: 4px; height: 22px; display: flex; align-items: center; padding: 0 6px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; background: var(--chrome); color: var(--text); font: 600 12px/1 var(--font); }
.ex-strip { display: flex; gap: 1px; height: 46px; margin-top: 2px; overflow: hidden; }
.ex-strip span { flex: 1; background: url(../assets/wallpaper-dawn.png) center / cover; }
.ex-strip span:nth-child(even) { background-image: url(../assets/page.png); }
.ex-wave { display: flex; align-items: center; gap: 2px; height: 28px; margin-top: 2px; padding: 0 1px; background: var(--raised); overflow: hidden; }
.ex-wave i { flex: 1; min-width: 1px; background: var(--text2); }
.ex-trim { position: absolute; top: 0; bottom: 0; width: 10px; background: var(--text); z-index: 2; }
.ex-trim.is-start { left: 0; }
.ex-trim.is-end { right: 0; }
.ex-trim::before, .ex-trim::after { content: ""; position: absolute; left: 3px; right: 3px; height: 2px; background: var(--ground); }
.ex-trim::before { top: 8px; }
.ex-trim::after { bottom: 8px; }
.ex-playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--accent); z-index: 3; }
.ex-playhead::before { content: ""; position: absolute; left: -4px; top: 0; width: 10px; height: 10px; background: var(--accent); }
.ex-ratios { display: flex; gap: 6px; margin-top: 4px; }
.ex-ratio { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; height: 92px; background: var(--raised); color: var(--text2); font: var(--type-label); }
.ex-ratio.on { color: var(--text); box-shadow: inset 0 0 0 2px var(--accent); }
.ex-ratio i { display: block; background: var(--text3); }
.ex-ratio.on i { background: var(--text); }
.ex-ratio small { font: var(--type-caption); color: var(--text2); }
.r916 { width: 22px; height: 38px; }
.r11 { width: 32px; height: 32px; }
.r169 { width: 46px; height: 26px; }
.ex-size { display: flex; align-items: center; gap: 12px; min-height: 56px; margin-top: 8px; padding: 0 14px; background: var(--raised); }
.ex-size svg { color: var(--text2); }
/* Quick settings, proposals (Dec 14): the panel is glass, what was open blurred under it, and its
   groups are panes on the glass, the glass showing between them. */
.qx { position: absolute; inset: 0; z-index: 40; display: flex; flex-direction: column; padding-bottom: var(--navbar-clear); color: var(--qx-text); --qx-text: #f3ead8; --qx-dim: rgba(243, 234, 216, 0.8); --qx-glass: rgba(14, 20, 44, 0.42); --qx-pane: rgba(42, 35, 32, 0.6); --qx-on: #f3ead8; --qx-on-text: #2a2320; background: var(--qx-glass); backdrop-filter: blur(14px) saturate(1.3); }
.qx.light { --qx-text: #2a2320; --qx-dim: rgba(42, 35, 32, 0.8); --qx-glass: rgba(251, 247, 239, 0.3); --qx-pane: rgba(251, 247, 239, 0.62); --qx-on: #2a2320; --qx-on-text: #fbf7ef; }
.qx .navbar .nb, .qx .status { color: var(--qx-text); }
.qx-in { flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 0 12px; min-height: 0; }
.qx-top { display: flex; align-items: flex-end; justify-content: space-between; padding: 6px 4px 10px; }
.qx-top .mu-date { color: var(--qx-dim); }
.qx-clock { margin: 8px 0 0 -2px; font: 300 56px/0.9 var(--font); letter-spacing: -0.03em; font-feature-settings: "tnum"; }
.qx-acts { display: flex; gap: 8px; }
.qx-act { display: grid; place-items: center; width: 44px; height: 44px; background: var(--qx-pane); }
.qx-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.qx-tile { display: flex; align-items: center; gap: 12px; height: 64px; padding: 0 14px; background: var(--qx-pane); }
.qx-tile.on { background: var(--qx-on); color: var(--qx-on-text); }
.qx-tile svg { flex: none; }
.qx-tile div { min-width: 0; display: flex; flex-direction: column; }
.qx-tile b, .qx-note b { font: 400 15px/1.25 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qx-tile small { font: 400 13px/1.25 var(--font); opacity: 0.72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qx-track { position: relative; height: 52px; background: var(--qx-pane); }
.qx-track i { position: absolute; inset: 0 auto 0 0; background: var(--qx-on); }
.qx-track svg { position: absolute; left: 16px; top: 16px; color: var(--qx-on-text); }
.qx-track span { position: absolute; right: 16px; top: 0; font: 400 14px/52px var(--font); color: var(--qx-dim); }
.qx-row { display: flex; align-items: baseline; justify-content: space-between; padding: 12px 4px 2px; }
.qx-row .mu-date { color: var(--qx-dim); }
.qx-row span:last-child { font: 400 14px/1 var(--font); }
.qx-note { display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: var(--qx-pane); }
.qx-note .sq { display: grid; place-items: center; flex: none; width: 36px; height: 36px; color: #fff; }
.qx-note > div { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.qx-note small { font: 400 14px/1.3 var(--font); color: var(--qx-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qx-note time { align-self: flex-start; font: 400 12px/1.6 var(--font); color: var(--qx-dim); }
/* The lines: the Mustache home's glance as the panel, each group a slab of glass. */
.qx.lines { --qx-glass: rgba(18, 40, 110, 0.36); --qx-pane: rgba(10, 18, 52, 0.34); }
.qx.lines .qx-in { gap: 10px; padding: 0 12px; }
.qx-head { padding: 10px 12px 8px; }
.qx-head .mu-date { color: var(--qx-dim); }
.qx-head .qx-clock { font-size: 64px; }
.qx-head .qx-clock small { margin-left: 10px; font: 400 14px/1 var(--font); letter-spacing: 0; color: var(--qx-dim); }
.qx-slab { padding: 14px 12px; background: var(--qx-pane); }
.qx-dl { display: grid; grid-template-columns: 92px 1fr 14px; gap: 14px 10px; margin: 0; align-items: baseline; }
.qx-dl dt { font: 600 11px/1.5 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--qx-dim); }
.qx-dl dd { margin: 0; font: 400 16px/1.4 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qx-dl dd small { font-size: 14px; color: var(--qx-dim); }
.qx-dl dd.off { color: var(--qx-dim); }
.qx-dl .sw { width: 10px; height: 10px; align-self: center; background: var(--qx-on); }
.qx-dl .sw.off { background: rgba(243, 234, 216, 0.22); }
.qx-dl .thin { position: relative; display: block; height: 4px; margin-top: 8px; background: rgba(243, 234, 216, 0.22); }
.qx-dl .thin i { position: absolute; inset: 0 auto 0 0; background: var(--qx-on); }
.qx-words { display: flex; flex-wrap: wrap; gap: 6px 18px; }
.qx-words span { padding-bottom: 4px; font: 300 22px/1.3 var(--font); color: var(--qx-dim); }
.qx-words span.on { color: var(--qx-text); box-shadow: inset 0 -3px 0 var(--qx-on); }
.qx-foot { display: flex; gap: 22px; padding: 6px 12px 0; font: 400 15px/1 var(--font); }
.qx-foot span { display: flex; align-items: center; gap: 8px; }
/* The first rest: the panel stops under its first pane, its edge over the page with a shadow. */
.qx.half { bottom: auto; padding-bottom: 12px; --qx-glass: rgba(20, 18, 26, 0.7); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35); }
.qx-icons { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.qx-icons span { display: grid; place-items: center; height: 52px; background: var(--qx-pane); }
.qx-icons span.on { background: var(--qx-on); color: var(--qx-on-text); }
.qx-more { padding: 2px 4px 0; font: 400 14px/1.4 var(--font); }
.qx-grip { width: 36px; height: 4px; margin: 4px auto 0; background: var(--qx-dim); }
/* The reworked keyboard (Dec 22): keys edge to edge, a line for the text being typed, a row of
   tools in place of the old strip. It is 44 + 44 + 216 px above the navigation bar in every mode. */
.kb { display: flex; flex-direction: column; background: var(--bar); flex: none; margin-bottom: calc(-1 * var(--navbar-clear)); padding-bottom: var(--navbar-clear); }
.kb-line { display: flex; height: 44px; flex: none; padding: 6px 8px; }
.kb-field { display: flex; align-items: center; gap: 2px; flex: 1 1 0; min-width: 0; padding: 0 10px; background: color-mix(in srgb, var(--text) 12%, transparent); color: var(--text); font: 400 17px/1.4 var(--font); overflow: hidden; }
.kb-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kb-caret { display: inline-block; width: 2px; height: 22px; flex: none; background: var(--accent); }
.kb-chip { display: flex; align-items: center; gap: 6px; flex: none; margin-left: auto; height: 24px; padding: 0 10px; background: var(--bar); color: var(--text); font: 400 13px/1 var(--font); white-space: nowrap; }
.kb-chip svg { width: 14px; height: 14px; }
.kb-bar { display: flex; align-items: stretch; height: 44px; flex: none; background: var(--bar); }
.kb-tool { flex: 1; display: grid; place-items: center; height: 44px; color: var(--text2); }
.kb-tool svg { width: 20px; height: 20px; }
.kb-tool.lit { color: var(--accent); }
.kb-grid { flex: none; display: grid; place-items: center; width: 44px; height: 44px; color: var(--text2); }
.kb-grid svg { width: 20px; height: 20px; }
.kb-word { flex: 1; display: grid; place-items: center; min-width: 0; padding: 0 4px; color: var(--text2); font: 400 16px/1 var(--font); white-space: nowrap; }
.kb-word.best { color: var(--text); font-weight: 600; }
.kb-word.fix { color: var(--accent-text); font-weight: 600; }
.kb-back { flex: none; display: grid; place-items: center; width: 44px; height: 44px; color: var(--text2); }
.kb-back svg { width: 20px; height: 20px; }
.kb-choice { flex: 1; display: grid; place-items: center; min-width: 0; color: var(--text2); font: 400 15px/1 var(--font); white-space: nowrap; }
.kb-choice.on { color: var(--text); font-weight: 600; }
.kb-keys { display: flex; flex-direction: column; height: 216px; flex: none; }
.kb-row { display: flex; height: 54px; flex: none; }
.kb-row.in { padding: 0 5%; }
.kb-key { position: relative; flex: 1; display: grid; place-items: center; min-width: 0; color: var(--text); font: 400 22px/1 var(--font); }
.kb-key.w { flex: 1.5; color: var(--text2); }
.kb-key.w.text { font-size: 15px; }
.kb-key.sp { flex: 5; padding: 0 4px; }
.kb-space { display: grid; place-items: center; width: 100%; height: 40px; background: color-mix(in srgb, var(--text) 12%, transparent); color: var(--text2); font: 400 13px/1 var(--font); }
.kb-key.go { flex: 1.5; background: var(--accent); color: #fff; }
.kb-key svg { width: 22px; height: 22px; }
.kb-key.d .kb-hint { position: absolute; top: 6px; right: 7px; font: 400 12px/1 var(--font); color: var(--text2); }
.kb-key.press .kb-hint { color: inherit; }
.kb-key.press { background: var(--accent); color: var(--ground); }
.kb-preview { position: absolute; left: -7px; right: -7px; bottom: calc(100% + 6px); height: 58px; display: grid; place-items: center; background: var(--accent); color: #fff; font: 300 32px/1 var(--font); box-shadow: var(--shadow3); z-index: 3; }
.kb-panel { display: flex; flex-direction: column; height: 216px; flex: none; padding: 16px; background: var(--bar); }
.kb-proposal { font: 400 15px/1.45 var(--font); color: var(--text); }
.kb-btns { display: flex; gap: 8px; margin-top: auto; }
.kb-btns > * { flex: 1 1 0; min-width: 0; justify-content: center; }
.compose .field .v { display: flex; align-items: center; gap: 2px; min-width: 0; white-space: nowrap; }
.compose .field { min-width: 0; }
.compose .field .v.clip { display: block; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.compose .field.multi { height: auto; min-height: 48px; padding-top: 8px; padding-bottom: 8px; }
.compose .field.multi .v { display: block; white-space: normal; line-height: 1.3; }

`;


// The mustache lock's pieces: the mark (the brand's own geometry), the face and its foot.
const mustache = (w, extra = "") => `<svg class="mu-mark" viewBox="6 76 244 102" width="${w}" ${extra} aria-hidden="true"><path d="M128 114 C136 104 146 101 156 102 C170 104 182 116 195 127 C205 135 217 133 223 124 C229 114 228 99 217 93 C209 89 199 90 192 96 C199 84 214 79 228 83 C242 88 247 106 243 124 C239 146 224 161 200 168 C180 174 160 175 146 172 C138 170 132 165 128 158 Z M 128 114 C 120 104 110 101 100 102 C 86 104 74 116 61 127 C 51 135 39 133 33 124 C 27 114 28 99 39 93 C 47 89 57 90 64 96 C 57 84 42 79 28 83 C 14 88 9 106 13 124 C 17 146 32 161 56 168 C 76 174 96 175 110 172 C 118 170 124 165 128 158 Z"/></svg>`;
const muRows = [["Messages", "Ana, João <small>· 3 new</small>"], ["Next", "Book the flat <small>· 14:00</small>"], ["Weather", "27° clear <small>· Rio</small>"], ["Playing", "Águas de Março <small>· Elis &amp; Tom</small>"]];
const muMusic = (playing = true) => `<div class="mu-song">Águas de Março <small>· Elis &amp; Tom</small></div><div class="mu-progress"><span class="line"><i style="width:38%"></i></span><span>-2:41</span></div><div class="mu-controls"><span aria-label="Previous">${icon("prev", 22)}</span><span class="pp" aria-label="${playing ? "Pause" : "Play"}">${playing ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" style="display:block"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>` : `<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" style="display:block"><path d="M7 5l12 7-12 7z"/></svg>`}</span><span aria-label="Next">${icon("next", 22)}</span></div>`;
const muRowsMusic = (playing = true) => [["Messages", "Ana, João <small>· 3 new</small>"], ["Next", "Book the flat <small>· 14:00</small>"], [playing ? "Playing" : "Paused", muMusic(playing)]];
const muRowsCounts = [["Messages", "3 new"], ["Next", "2 left today"], ["Weather", "27° clear <small>· Rio</small>"]];
const muFoot = (state = "") => `<div class="mu-slide ${state}" role="button" aria-label="Unlock">${state === "docked" ? "" : `<span class="mu-handle">${mustache(76)}</span>`}<span class="mu-hint">${state === "docked" ? "" : "Slide to unlock"}</span><span class="mu-lock ${state === "sliding" ? "ready" : state}">${state === "docked" ? mustache(36) : icon("lock", 24)}</span></div>`;
const muFace = (rows = muRows) => `<div class="mu-face"><div class="mu-date">Wednesday · 2 December</div><div class="mu-clock"><span>14</span><span>32</span></div><dl class="mu-glance">${rows.map(([key, value]) => `<dt>${key}</dt><dd${value.includes("mu-song") ? ' class="mu-music"' : ""}>${value}</dd>`).join("")}</dl></div>`;
const muScreen = ({ rows = muRows, foot = "", cls = "" } = {}) => `<div class="screen nobar mu ${cls}">${statusBar({ time: "" })}${muFace(rows)}${muFoot(foot)}</div>`;

const favicon = (t) => `<span class="fav" style="background:${t.fav[0]};color:${t.fav[2]};${t.fav[3] ?? ""}">${t.fav[1] || icon("github", 11)}</span>`;
const backspaceKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H9l-6 6 6 6h12z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>`;
const shiftKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 4l7 8h-4v7H9v-7H5z"/></svg>`;
const enterKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 6v7H6"/><path d="M10 9l-4 4 4 4"/></svg>`;
const suggestions = (words) => `<div class="sugg">${words.map((w, i) => `<span${i === 1 ? ' class="best"' : ""}>${w}</span>`).join("")}</div>`;
const keyboard = `<div class="keys">${suggestions(["", "", ""])}<div class="kr">${"qwertyuiop".split("").map((c, i) => `<span class="k d">${c}<sup>${(i + 1) % 10}</sup></span>`).join("")}</div><div class="kr in">${"asdfghjkl".split("").map((c) => `<span class="k">${c}</span>`).join("")}</div><div class="kr"><span class="k w">${shiftKey}</span>${"zxcvbnm".split("").map((c) => `<span class="k">${c}</span>`).join("")}<span class="k w">${backspaceKey}</span></div><div class="kr"><span class="k w">&amp;123</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k go">${enterKey}</span></div></div>`;
const wiki = `<div class="wk"><div class="bar">${icon("list", 20)}<span class="logo">W<small>IKIPEDIA</small></span><span style="flex:1"></span>${icon("search", 20)}</div><div class="body"><h1>Linux</h1><div class="tabsw"><b>Article</b><span>Talk</span><span style="margin-left:auto">166 languages</span></div><p><b>Linux</b> is a family of <a>free and open-source</a> <a>Unix-like</a> operating systems based on the <a>Linux kernel</a>, first released on 17 September 1991 by <a>Linus Torvalds</a>.</p><div class="box"><div><span>Developer</span><a>Linus Torvalds</a></div><div><span>Initial release</span><span>17 September 1991</span></div><div><span>Kernel type</span><a>Monolithic</a></div></div><p>Linux is typically <a>packaged</a> as a <a>distribution</a>, which includes the kernel alongside supporting system software.</p></div></div>`;
const urlbar = `<div class="urlbar"><span class="nb">${icon("left", 20)}</span>${field({ icon: "lock", value: "en.wikipedia.org", touch: true, extra: 'style="flex:1;height:44px"', trailing: `<span class="badge">${icon("shield", 12)}12</span>` })}<span class="nb"><span class="count">4</span></span><span class="nb">${icon("more", 20)}</span></div>`;
const backspace = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H9l-6 6 6 6h12z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>`;

// A long press on a letter: its accents in a row above it, the one under the finger lit.
const keyboardPress = keyboard.replace(suggestions(["", "", ""]), suggestions(["dias", "dia", "disse"])).replace('<span class="k">a</span>', '<span class="k press">a<span class="preview">a</span></span>');
const keyboardAccents = keyboard.replace('<span class="k d">e<sup>3</sup></span>', `<span class="k d held">e<sup>3</sup><span class="accents">${["3", "é", "è", "ê", "ë"].map((c, i) => `<span${i === 1 ? ' class="on"' : ""}>${c}</span>`).join("")}</span></span>`);
const keyboardDigit = keyboard.replace('<span class="k d">w<sup>2</sup></span>', `<span class="k d held">w<sup>2</sup><span class="accents"><span class="on">2</span></span></span>`);

// The symbols, two pages (issue #12: there was no = at all). &123 opens the first, as before; its
// third row starts with =\<, which opens the second: every printable ASCII character the first page
// lacks, programming's first (= _ < > [ ] { } | \), then ^ ~ ` and the common signs. ª and º are
// long presses on a and o, with the other accents.
const symKeys = (chars) => chars.split("").map((c) => `<span class="k">${c.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")}</span>`).join("");
const keyboardSymbols = (page, held = "") => {
  const rows = page === 1
    ? ["1234567890", "@#$%&-+()/", "*\"':;!?"]
    : ["=_<>[]{}|\\", "^~`€£¥°§•…", "©®™±×÷¶"];
  const toggle = page === 1 ? "=\\&lt;" : "&amp;123";
  const third = symKeys(rows[2]);
  const keys = `<div class="kr">${symKeys(rows[0])}</div><div class="kr">${symKeys(rows[1])}</div><div class="kr"><span class="k w">${toggle}</span>${third}<span class="k w">${backspaceKey}</span></div><div class="kr"><span class="k w">abc</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k go">${enterKey}</span></div>`;
  const out = `<div class="keys">${suggestions(["", "", ""])}${keys}</div>`;
  return held === "" ? out : out.replace(`<span class="k">${held}</span>`, `<span class="k press">${held}<span class="preview">${held}</span></span>`);
};
const symScreen = (value, kb) => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">Ana</div></div><div class="msgs grow"><div class="msg them">Quanto é 1+1?</div><div class="msgtime" style="align-self:flex-start">14:30</div></div><div class="compose">${field({ icon: "", value: value + '<span class="caret"></span>', touch: true })}<span class="send">${icon("send", 20)}</span></div>${kb}${navbar({ keyboard: true })}</div>`;
const keyboardOrdinal = keyboard.replace('<span class="k d">o<sup>9</sup></span>', `<span class="k d held">o<sup>9</sup><span class="accents">${["9", "ó", "ò", "ô", "õ", "ö", "º"].map((c, i) => `<span${i === 6 ? ' class="on"' : ""}>${c}</span>`).join("")}</span></span>`);

// The extra keys (the rest of a PC keyboard): a row in the suggestion strip's place. Terminal shows
// it always; elsewhere the keycap at the strip's left swaps suggestions and keys. Ctrl and Alt are
// sticky: one tap holds them for the next key (outlined), a second locks them (filled). ⋯ opens a
// page of Home, End, PgUp, PgDn, Ins, Del and F1 to F12 in the letters' place.
const xkRow = ({ toggle = false, ctrl = "", alt = "" } = {}) => `<div class="xk">${toggle ? `<span class="tg on">${icon("keys", 18)}</span>` : ""}<span>Esc</span><span>Tab</span><span class="${ctrl}">Ctrl</span><span class="${alt}">Alt</span><span>${icon("left", 18)}</span><span>${icon("down", 18)}</span><span>${icon("up", 18)}</span><span>${icon("right", 18)}</span><span>${icon("more", 18)}</span></div>`;
const keyboardKeys = (row) => keyboard.replace(suggestions(["", "", ""]), row);
const keyboardSuggestToggle = keyboard.replace(suggestions(["", "", ""]), `<div class="sugg"><span class="tg">${icon("keys", 18)}</span><span>Bom</span><span class="best">Bom dia</span><span>Boa</span></div>`);
const keyboardMore = (row) => `<div class="keys">${row}<div class="kr">${["Home", "End", "PgUp", "PgDn", "Ins", "Del"].map((k) => `<span class="k" style="font-size:14px">${k}</span>`).join("")}</div><div class="kr">${[1, 2, 3, 4, 5, 6].map((n) => `<span class="k" style="font-size:15px">F${n}</span>`).join("")}</div><div class="kr">${[7, 8, 9, 10, 11, 12].map((n) => `<span class="k" style="font-size:15px">F${n}</span>`).join("")}</div><div class="kr"><span class="k w">abc</span><span class="k w">&amp;123</span><span class="k sp">space</span><span class="k go">${enterKey}</span></div></div>`;

// The reworked keyboard (Dec 22): its own icons in the set's style, its parts and the five boards
// that reuse them. The old .keys keyboard above stays for the boards that still draw it.
const kbTranslateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18l4-12 4 12"/><path d="M4.4 14h5.2"/><path d="M15 5h6M18 5v3.5M15.5 9.5l5 4.5M20.5 9.5l-5 4.5M14.5 17h7"/></svg>`;
const kbEmojiIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.8 9.4v.9M15.2 9.4v.9"/><path d="M8 14c1 1.8 2.4 2.6 4 2.6s3-.8 4-2.6"/></svg>`;
const kbCaretIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12M10 6h4M10 18h4"/><path d="M9 12H6l2-2M9 12l-2 2M15 12h3l-2-2M15 12l2 2"/></svg>`;
const kbClipboardIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14v16H5z"/><path d="M9 5V3h6v2M9 7h6"/><path d="M8.5 11h7M8.5 14.5h5"/></svg>`;
const kbLine = (text, { chip = "" } = {}) => `<div class="kb-line"><div class="kb-field"><span class="kb-text">${text}</span><span class="kb-caret"></span>${chip ? `<span class="kb-chip">${chip}</span>` : ""}</div></div>`;
const kbToolDefs = [
  ["translate", kbTranslateIcon, "Translate"],
  ["carlos", icon("navMustache", 20), "Carlos"],
  ["clipboard", kbClipboardIcon, "Clipboard"],
  ["caret", kbCaretIcon, "Move the caret"],
  ["emoji", kbEmojiIcon, "Emoji"],
  ["keys", icon("keys", 20), "Extra keys"],
  ["mic", icon("mic", 20), "Microphone"],
];
const kbTools = ({ lit = [] } = {}) => {
  const on = Array.isArray(lit) ? lit : [lit];
  return `<div class="kb-bar">${kbToolDefs.map(([name, svg, label]) => `<span class="kb-tool${on.includes(name) ? " lit" : ""}" role="button" aria-label="${label}">${svg}</span>`).join("")}</div>`;
};
const kbWords = (words, { mid = "best" } = {}) => `<div class="kb-bar"><span class="kb-grid" role="button" aria-label="Tools">${icon("grid", 20)}</span>${words.map((w, i) => `<span class="kb-word${i === 1 ? ` ${mid}` : ""}">${w}</span>`).join("")}</div>`;
const kbRewrite = ({ on = "Fix" } = {}) => `<div class="kb-bar"><span class="kb-back" role="button" aria-label="Back to the keys">${icon("left", 20)}</span>${["Fix", "Shorter", "Friendlier", "Formal"].map((w) => `<span class="kb-choice${w === on ? " on" : ""}">${w}</span>`).join("")}</div>`;
const kbLetters = ({ press = "" } = {}) => {
  const sign = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const key = (c, hint = "") => `<span class="kb-key${hint ? " d" : ""}${press === c ? " press" : ""}">${c}${hint ? `<span class="kb-hint">${sign(hint)}</span>` : ""}${press === c ? `<span class="kb-preview">${c}</span>` : ""}</span>`;
  const row = (letters, signs) => [...letters].map((c, i) => key(c, signs[i] ?? "")).join("");
  const top = row("qwertyuiop", "1234567890");
  const mid = row("asdfghjkl", "@#$%&-+()");
  const low = row("zxcvbnm", "*\"':;!?");
  return `<div class="kb-keys"><div class="kb-row">${top}</div><div class="kb-row in">${mid}</div><div class="kb-row"><span class="kb-key w">${shiftKey}</span>${low}<span class="kb-key w">${backspaceKey}</span></div><div class="kb-row"><span class="kb-key w text">&amp;123</span><span class="kb-key">,</span><span class="kb-key sp"><span class="kb-space">space</span></span><span class="kb-key">.</span><span class="kb-key go">${enterKey}</span></div></div>`;
};
const kb = ({ line, bar, keys }) => `<div class="kb">${line}${bar}${keys}</div>`;
const kbPanel = ({ proposal, buttons }) => `<div class="kb-panel"><div class="kb-proposal">${proposal}</div><div class="kb-btns">${buttons}</div></div>`;
const appField = (text, { caret = false, multi = false, clip = false } = {}) => `<div class="field touch${multi ? " multi" : ""}"><span class="v${clip ? " clip" : ""}">${text}${caret ? '<span class="caret"></span>' : ""}</span></div>`;
const kbConvo = ({ msgs, field: compose, keyboard: kbHtml }) => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">Ana</div></div><div class="msgs grow">${msgs}</div><div class="compose">${compose}<span class="send">${icon("send", 20)}</span></div>${kbHtml}${navbar({ keyboard: true })}</div>`;

const termScreen = (lines, kb) => `<div class="screen" style="background:#0b0e14">${statusBar()}<div class="term">${lines}</div>${kb}${navbar({ keyboard: true })}</div>`;
const termPing = `<b>alan@carlos</b>:~$ ping trycarlos.dev
PING trycarlos.dev (185.199.108.153): 56 data bytes
64 bytes from 185.199.108.153: seq=0 ttl=57 time=18.4 ms
64 bytes from 185.199.108.153: seq=1 ttl=57 time=17.9 ms
64 bytes from 185.199.108.153: seq=2 ttl=57 time=19.2 ms
`;
const termStopped = termPing + `^C
--- trycarlos.dev ping statistics ---
3 packets transmitted, 3 packets received, 0% packet loss
<b>alan@carlos</b>:~$ <span class="cur"></span>`;

const powerRow = (i, title, text) => `<div class="powerrow">${icon(i, 22)}<div><div>${title}</div>${text ? `<div class="caption">${text}</div>` : ""}</div></div>`;

// The store: web apps from a reviewed catalogue, installed as apps of their own.
const storeTile = (e, extra = {}) => tile({ ...e.t, textStyle: e.t.textStyle ?? (e.t.text ? "font-size:40px" : ""), name: e.name, ...extra });
const storeHead = (on) => `<div class="head"><div class="eyebrow">Store</div>${pivots(["discover", "categories", "installed"], on)}</div>`;
const shelf = (cat) => `<div class="eyebrow" style="margin:16px 0 8px">${shelves.find(([c]) => c === cat)[1]}</div><div class="tiles storerow">${store.filter((e) => e.cat === cat).slice(0, 4).map((e) => storeTile(e)).join("")}</div>`;
const fact = (i, title, text) => `<div class="fact">${glyph(i, 20)}<div><div>${title}</div><div class="caption">${text}</div></div></div>`;
const whatsappPage = `<div class="screen">${statusBar({ style: "background:#128c4a;color:#fff" })}<div class="apphead" style="background:#128c4a">${glyph("whatsapp", 52)}<div style="font:300 34px/1.1 var(--font);margin-top:12px">WhatsApp</div><div class="caption" style="color:rgba(255,255,255,.8)">web.whatsapp.com · Messaging</div></div><div class="wide" style="padding:16px 16px 10px">${button("Install", { primary: true, touch: true })}</div><div class="caption" style="padding:0 16px 6px;font:var(--type-body);color:var(--text2)">Your chats and calls, from the account on your phone: link it once with its QR code.</div>${fact("phone", storeKinds.adapter, "An adapter lays it out for a phone: one pane at a time, a back button. Layout only: it never reads your messages.")}${fact("bell", "Notifications", "New messages on its tile and in quick settings.")}${fact("shield", "Tested", "Redmi Note 9 Pro Max · 21 November · works")}${fact("github", "From", "carlOS/apps, reviewed in the open")}<div style="flex:1"></div>${navbar()}</div>`;
const optRow = (title, text, on) => `<div class="optrow"><div><div>${title}</div><div class="caption">${text}</div></div>${toggle(on)}</div>`;
const installSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="title">Install WhatsApp</div><div class="caption" style="margin:6px 0 14px">It opens as an app of its own, logged in as it is in the browser.</div><div class="tiles" style="grid-template-columns:repeat(4,85px);grid-auto-rows:85px;margin-bottom:6px">${tile({ size: "s2", bg: "#128c4a", g: "whatsapp", name: "WhatsApp" })}</div>${optRow("Pin to Start", "Its tile, live with new messages", true)}${optRow("Notifications", "Banners, and the list in quick settings", true)}${optRow(storeKinds.adapter, "The adapter from carlOS", true)}<div class="row" style="gap:8px;margin:14px 0 18px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Install", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;
const storeMark = (e) => `<span class="kind" style="background:${e.t.bg};color:${e.t.ink ? "#15171c" : "#fff"}">${e.t.g ? glyph(e.t.g, 22) : `<b style="font-size:${e.t.text.length > 2 ? 11 : 20}px">${e.t.text}</b>`}</span>`;
const installedRow = (e, sub) => `<div class="lrow rich">${storeMark(e)}<div class="grow"><div class="clip" style="font:var(--type-body)">${e.name}</div><div class="caption clip">${sub}</div></div></div>`;
const byId = (id) => store.find((e) => e.id === id);

// Today and the projects: what the day holds, at the top of Start and on the lock screen.
const projectOf = (id) => projects.find((p) => p.id === id);
const doneCount = today.filter((t) => t.done).length;
const todayItem = (t) => {
  const p = t.p ? projectOf(t.p) : null;
  const meta = t.time ? (t.go ? `${t.time} · ${t.go}` : t.time) : p ? `<span class="pdot" style="background:${p.color}"></span>${p.name}` : "";
  return `<div class="it"><span class="box"></span><span class="t">${t.title}</span><span class="m">${meta}</span></div>`;
};
const todayFoot = (text) => `<div class="ft"><span class="bar"><i style="width:${Math.round((doneCount / today.length) * 100)}%"></i></span>${text}</div>`;
const todayTile = () => `<div class="today"><div class="hd"><span class="eyebrow" style="color:#fff">Today</span><span class="when">Sun 22 · ${icon("sun", 14)}27°</span></div><div class="items">${today.filter((t) => !t.done).slice(0, 4).map(todayItem).join("")}</div>${todayFoot(`${doneCount} of ${today.length} done`)}</div>`;
const todayLocked = () => `<div class="today glass"><div class="hd">${icon("lock", 16)}<span class="when">Sunday, 22 November · ${icon("sun", 14)}27° Rio</span></div><div class="clock">14:32</div>${todayFoot(`${doneCount} of ${today.length} · next: ${today.find((t) => !t.done).title}`)}</div>`;

// The Tasks app: its places, a task's row, a project's row.
const tasksHead = (on) => `<div class="head"><div class="eyebrow">Tasks</div>${pivots(["projects", "duties"], on)}</div>`;
const taskRow = (t, { showProject = true } = {}) => {
  const p = t.p ? projectOf(t.p) : null;
  const meta = t.time ? `${t.duty ? icon("repeat", 14) : ""}${t.time}` : p && showProject ? `<span class="pdot" style="background:${p.color}"></span>${p.name}` : "";
  return `<div class="trow${t.done ? " done" : ""}"><span class="tb">${t.done ? icon("check", 16) : ""}</span><span class="tt clip">${t.title}</span><span class="tm">${meta}</span></div>`;
};
const projectRow = (p) => `<div class="prow"><span class="sq" style="background:${p.color}">${p.open}</span><div class="grow" style="min-width:0"><div style="font:var(--type-body)">${p.name}</div><div class="caption clip">next: ${p.next}</div></div><span class="caption" style="display:flex;align-items:center;gap:4px">${icon("lock", 13)}${p.lock}</span></div>`;
const carlosTasks = [
  { title: "Lock screen on the phone", done: true },
  { title: "Tasks: the app and Today on Start" },
  { title: "Store: install a web app" },
  { title: "Borderless window, no Esc notice" },
  { title: "Calls: the dialer" },
];
const duties = [
  { title: "Run 5 km", time: "07:00", streak: 12, done: true },
  { title: "Standup", time: "10:00", days: "weekdays", streak: 31, done: true },
  { title: "Inbox to zero", streak: 4 },
  { title: "Read 30 minutes", time: "21:00", streak: 9 },
  { title: "Water the plants", days: "Mon, Thu", streak: 6 },
];
const dutyRow = (d) => `<div class="trow${d.done ? " done" : ""}"><span class="tb">${d.done ? icon("check", 16) : ""}</span><div class="grow" style="min-width:0"><div class="tt clip">${d.title}</div><div class="caption">${d.days ?? "every day"}${d.time ? " · " + d.time : ""} · ${d.streak} days in a row</div></div></div>`;
const reminderBanner = `<div class="banner reminder"><span class="app-icon" style="width:40px;height:40px;background:var(--crimson)">${glyph("tasks", 20)}</span><div class="grow"><div class="eyebrow">Tasks · duty · 21:00</div><div class="title" style="margin-top:2px">Read 30 minutes</div><div class="acts">${button("Done", { primary: true, touch: true })}${button("In 10 min", { touch: true })}</div></div></div>`;

const meTile = () => tile({ size: "s4", photo: "../assets/profile.jpg", name: "Jane" });
const tasksStripLocked = () => `<div class="tasks4 glass"><div class="th"><span class="eyebrow">Today</span><span class="bar"><i style="width:${Math.round((doneCount / today.length) * 100)}%"></i></span>${doneCount} of ${today.length} done</div><div class="it"><span class="t">next: ${today.find((t) => !t.done).title}</span><span class="m"><span class="pdot" style="background:${projectOf("lisbon").color}"></span>Lisbon trip</span></div></div>`;
const timeTile = () => `<div class="timetile"><span class="lockmark">${icon("lock", 16)}</span><div class="clock">14:32</div><div class="caption" style="color:#fff">Sunday, 22 November</div><div class="caption" style="color:rgba(255,255,255,.8);display:flex;align-items:center;gap:6px;margin-top:2px">${icon("sun", 14)}27° · Rio de Janeiro</div></div>`;

// The messages hub: SMS, WhatsApp, Instagram and any other app that brings messages, in one tile.
const hubApps = [["#00807e", "messages", 2], ["#128c4a", "whatsapp", 3], ["#c13584", "instagram", 1]];
const appCounts = () => hubApps.map(([c, g, n]) => `<span class="appct"><span class="sq" style="background:${c}">${glyph(g, 16)}</span>${n}</span>`).join("");
const hubTile = () => `<div class="hub"><span class="eyebrow" style="color:#fff">Messages · 6 new</span><div class="from"><span style="display:grid;place-items:center;width:18px;height:18px;background:#128c4a">${glyph("whatsapp", 12)}</span>Mãe<span class="ago">2 min</span></div><div class="hubmsg">Chegou bem? Me liga quando puder</div><div class="apps">${appCounts()}</div></div>`;
const hubStrip = () => `<div class="hubstrip"><span class="eyebrow" style="color:#fff;margin-right:4px">Messages</span><span class="big">6 new</span><span style="flex:1"></span>${appCounts()}</div>`;

// The Camera app: the viewfinder (a stand-in picture here) and the controls on a dark band.
const viewfinder = ({ shot = false } = {}) => `<div class="screen nobar" style="padding-bottom:0"><div class="cam" style="background-image:url(../assets/wallpaper-dawn.png)"></div>${statusBar({ style: "background:transparent;color:#fff" })}<div class="camtop"><span class="camchip">${icon("camera", 14)}Macro · 5 MP</span></div>${shot ? `<div class="camtoast">Saved to Pictures</div>` : ""}<div class="camband"><span class="lastshot" style="${shot ? "background-image:url(../assets/wallpaper-dawn.png)" : ""}"></span><span class="shutter"><i></i></span><span class="camside">${icon("reload", 24)}</span></div>${navbar()}</div>`;

// Stand-in photos: skies, sea, leaves, a sunset, a night street and a desk lamp, as gradients.
const photoLooks = [
  "linear-gradient(#7aa6d6, #cfe0ef 55%, #6b8f5a 56%, #3f5f36)",
  "linear-gradient(#f4b26b, #e0785a 50%, #2a3550 51%, #1b2236)",
  "radial-gradient(circle at 30% 30%, #9fd18a, #3f7d3a 60%, #1f3d1d)",
  "linear-gradient(#bfe3f5, #5aa9d6 48%, #1d6f9c 49%, #0f4565)",
  "radial-gradient(circle at 70% 25%, #ffd27a 8%, #2b2f45 9%, #141826)",
  "linear-gradient(135deg, #e8d8c4, #b89c7c 60%, #6d5642)",
  "radial-gradient(circle at 40% 60%, #f7e3a1, #c98d3b 45%, #3a2a1c)",
  "linear-gradient(#c9d3dc, #8d9aa6 60%, #4b5561)",
  "url(../assets/wallpaper-dawn.png)",
  "url(../assets/profile.jpg)",
];
const photo = (i) => photoLooks[i % photoLooks.length];
const photosScreen = ({ overlay = "" } = {}) => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Photos</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">photos</div></div><div class="grow" style="overflow:hidden"><div class="eyebrow pday">Today</div><div class="pgrid">${[8, 1, 4, 3, 6].map((i) => `<span style="background-image:${photo(i)}"></span>`).join("")}</div><div class="eyebrow pday">Yesterday</div><div class="pgrid">${[2, 0, 5, 7, 9, 1, 3].map((i) => `<span style="background-image:${photo(i)}"></span>`).join("")}</div><div class="eyebrow pday">Saturday 21 November</div><div class="pgrid">${[4, 6, 0, 2, 8, 5, 7, 1].map((i) => `<span style="background-image:${photo(i)}"></span>`).join("")}</div></div>${overlay}${navbar()}</div>`;
const photoViewer = ({ overlay = "" } = {}) => `<div class="screen nobar" style="padding-bottom:0"><div class="viewer"><div class="ph" style="background-image:${photo(8)}"></div><div class="vtop"><div style="font:300 20px/1.2 var(--font)">Today, 14:32</div><div class="caption" style="color:rgba(255,255,255,.75)">Ultrawide · 8 MP · 3264 × 2448</div></div><div class="vband"><span>${icon("info", 22)}Info</span><span>${icon("trash", 22)}Delete</span></div></div>${statusBar({ style: "position:relative;z-index:2;background:transparent;color:#fff" })}${overlay}${navbar()}</div>`;

// The phone's people and calls: made-up names and 555 numbers, never anyone's real ones.
const people = [
  { name: "Ana Souza", number: "+55 21 5550-0142", kind: "mobile" },
  { name: "Bruno Lima", number: "+55 21 5550-0177", kind: "mobile" },
  { name: "Camila Rocha", number: "+55 11 5550-0123", kind: "mobile" },
  { name: "Dentist", number: "+55 21 5550-0190", kind: "work" },
  { name: "Elena Martins", number: "+55 21 5550-0158", kind: "mobile" },
  { name: "Mãe", number: "+55 21 5550-0101", kind: "home" },
];
const recents = [
  { who: "Ana Souza", how: "in", time: "14:20" },
  { who: "+55 21 5550-0164", how: "missed", time: "12:02", count: 2 },
  { who: "Mãe", how: "out", time: "09:41" },
  { who: "Dentist", how: "in", time: "Yesterday" },
  { who: "Bruno Lima", how: "out", time: "Yesterday" },
  { who: "Camila Rocha", how: "missed", time: "Sun" },
  { who: "Elena Martins", how: "in", time: "Sat" },
];
const howText = { in: "Incoming", out: "Outgoing", missed: "Missed" };
const howIcon = { in: "callin", out: "callout", missed: "callin" };
const phoneHead = (on) => `<div class="head"><div class="eyebrow">Phone</div>${pivots(["recents", "people", "keypad"], on)}</div>`;
const callRow = (r) => `<div class="callrow">${r.who.startsWith("+") ? `<span class="avatar" style="background:var(--surface)">${icon("user", 22)}</span>` : avatar(r.who)}<div class="grow"><div class="who${r.how === "missed" ? " missed" : ""}">${r.who}${r.count ? ` (${r.count})` : ""}</div><div class="how">${icon(howIcon[r.how], 14)}${howText[r.how]} · ${r.who.startsWith("+") ? "Rio de Janeiro" : "mobile"}</div></div><span class="time">${r.time}</span><span class="dial">${icon("phone", 20)}</span></div>`;
const photoFor = (name) => avatar(name).replace('class="avatar"', 'class="photo"');
const callScreen = ({ state, name, line, buttons }) => `<div class="screen nobar" style="padding-bottom:0"><div class="callscreen"><div class="state">${state}</div><div class="caller">${name}</div><div class="line">${line}</div>${photoFor(name)}<div class="grow"></div>${buttons}</div>${statusBar({ style: "position:relative;z-index:2;background:transparent" })}${navbar()}</div>`;

const avatarColours = ["cobalt", "violet", "amber", "crimson", "emerald", "mauve", "orange", "magenta", "steel"];
const avatar = (name) => {
  const n = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return `<span class="avatar" style="background:var(--${avatarColours[n % avatarColours.length]})">${name[0].toUpperCase()}</span>`;
};
const messagesIcon = (px = 32) => `<span class="app-icon" style="width:${px}px;height:${px}px;background:var(--teal)">${glyph("messages", px / 2)}</span>`;
const threads = [
  { name: "Ana", last: "Are we still on for coffee at 4?", time: "14:32", unread: 2 },
  { name: "Bruno", last: "Sent the photos from Saturday", time: "13:10" },
  { name: "Dentist", last: "Reminder: cleaning on Thu 26 Nov at 16:00", time: "Tue" },
  { name: "Camila", last: "I'll bring the limes", time: "Mon" },
  { name: "Elena", last: "The book is yours whenever", time: "Sun" },
  { name: "Tennis group", last: "Court booked for 8 on Saturday", time: "Fri" },
];
const threadRow = (t) => `<div class="thread">${avatar(t.name)}<div class="grow"><div class="clip" style="font:var(--type-body)">${t.name}</div><div class="msgline clip">${t.last}</div></div><div class="meta"><span class="time">${t.time}</span>${t.unread ? `<span class="unread">${t.unread}</span>` : ""}</div></div>`;
const messageBanner = `<div class="banner">${messagesIcon(40)}<div class="grow"><div class="eyebrow">Messages</div><div class="title" style="margin-top:2px">Ana</div><div class="caption clip">Are we still on for coffee at 4?</div></div></div>`;

// People, calls and messages (Dec 11): a person is records from sources linked into one card; every
// call and conversation carries the mark of the provider it came from, and numbers are +55 E.164.
const providerMark = (p) => p === "whatsapp"
  ? `<span class="pm wa" aria-label="WhatsApp">${glyph("whatsapp", 12)}</span>`
  : p === "tel"
    ? `<span class="pm tel" aria-label="Phone">${icon("phone", 12)}</span>`
    : `<span class="pm sms" aria-label="SMS">${glyph("messages", 12)}</span>`;
const personRow = (p, { line = `${p.kind} · ${p.number}`, marks = "", trailing = "" } = {}) => `<div class="thread">${avatar(p.name)}<div class="grow"><div class="row" style="gap:6px"><span class="clip" style="font:300 20px/1.2 var(--font)">${p.name}</span>${marks}</div><div class="msgline clip">${line}</div></div>${trailing}</div>`;
const sourceRow = ({ i, glyph: isGlyph = false, color, title, sub, act = "Unlink" }) => `<div class="linked"><span class="kind" style="width:44px;height:44px;background:${color};display:grid;place-items:center;color:#fff">${isGlyph ? glyph(i, 20) : icon(i, 20)}</span><div class="grow"><div>${title}</div><div class="caption clip">${sub}</div></div><span class="act">${act}</span></div>`;
const historyRow = ({ mark, title, sub, when }) => `<div class="histrow"><span class="ic">${mark}</span><div class="grow"><div class="clip">${title}</div><div class="caption clip">${sub}</div></div><span class="when">${when}</span></div>`;
const groupedRecents = [
  { who: "Ana Souza", how: "out", time: "14:20", count: 3, providers: ["tel", "whatsapp"], line: "mobile" },
  { who: "+55 21 5550-0164", how: "missed", time: "12:02", count: 3, providers: ["tel"], line: "Rio de Janeiro" },
  { who: "Mãe", how: "out", time: "09:41", providers: ["whatsapp"], line: "WhatsApp call" },
  { who: "Dentist", how: "in", time: "Yesterday", providers: ["tel"], line: "work" },
  { who: "Bruno Lima", how: "out", time: "Yesterday", providers: ["tel"], line: "mobile" },
  { who: "Camila Rocha", how: "missed", time: "Sun", providers: ["tel"], line: "mobile" },
];
const providerThreads = [
  { name: "Ana", provider: "sms", last: "Are we still on for coffee at 4?", time: "14:32", unread: 2 },
  { name: "Ana", provider: "whatsapp", last: "Sent the photo from the beach", time: "14:20" },
  { name: "Bruno", provider: "whatsapp", last: "Sent the photos from Saturday", time: "13:10" },
  { name: "Dentist", provider: "sms", last: "Reminder: cleaning on Thu 26 Nov at 16:00", time: "Tue" },
  { name: "Camila", provider: "whatsapp", last: "I'll bring the limes", time: "Mon" },
  { name: "Elena", provider: "sms", last: "The book is yours whenever", time: "Sun" },
];
const personThreadRow = (t) => `<div class="thread">${avatar(t.name)}<div class="grow"><div class="row" style="gap:6px"><span class="clip" style="font:var(--type-body)">${t.name}</span>${providerMark(t.provider)}<span class="caption">${t.provider === "sms" ? "SMS" : "WhatsApp"}</span></div><div class="msgline clip">${t.last}</div></div><div class="meta"><span class="time">${t.time}</span>${t.unread ? `<span class="unread">${t.unread}</span>` : ""}</div></div>`;
const groupedRecentRow = (r) => `<div class="callrow">${r.who.startsWith("+") ? `<span class="avatar" style="background:var(--surface)">${icon("user", 22)}</span>` : avatar(r.who)}<div class="grow"><div class="who${r.how === "missed" ? " missed" : ""}">${r.who}${r.count ? ` (${r.count})` : ""}</div><div class="how">${icon(howIcon[r.how], 14)}${howText[r.how]} · ${r.line}${r.providers.map(providerMark).join("")}</div></div><span class="time">${r.time}</span><span class="dial">${icon("phone", 20)}</span></div>`;
const pickerSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 16px calc(var(--navbar-clear) + 8px)"><div class="grip"></div><div class="title">Choose a person</div><div class="caption" style="margin-top:4px">Files asks for a phone number.</div><div style="margin:12px 0 6px">${field({ text: "Search people", touch: true })}</div><div class="rows">${people.map((p) => `<div class="pickrow">${avatar(p.name)}<div class="grow"><div>${p.name}</div><div class="caption">${p.kind} · ${p.number}</div></div>${icon("chevron", 18)}</div>`).join("")}</div><div class="caption" style="margin-top:10px">Only the person you pick is shared with Files.</div></div>`;
const composeSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 16px calc(var(--navbar-clear) + 10px)"><div class="grip"></div><div class="title">New message</div><div class="eyebrow" style="margin:12px 0 6px">To</div><div class="personchip">${avatar("Ana Souza")}<span>Ana Souza</span><span class="x">${icon("x", 16)}</span></div><div class="caption" style="margin:4px 0 12px">mobile · +55 21 5550-0142</div><div class="eyebrow" style="margin-bottom:6px">Send with</div><div class="seg"><span class="on">SMS</span><span>WhatsApp</span></div><div class="eyebrow" style="margin:14px 0 6px">Message</div><div class="field touch" style="align-items:flex-start;height:auto;min-height:72px;padding:10px 16px"><span class="v">Are we still on for coffee at 4?</span></div><div style="margin-top:14px">${button("Send", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}</div><div class="caption" style="margin-top:8px">Sent as SMS from this phone. WhatsApp sends through WhatsApp Web.</div></div>`;



const filesScreen = ({ sel = -1, overlay = "", touchCmds = true } = {}) => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Files</div>${pivots(["downloads", "documents", "music", "pictures"], 0)}</div><div class="crumb caption">home › downloads · ${downloads.length} items</div><div class="rows grow" style="overflow:hidden">${downloads.slice(0, 8).map((r, i) => listRow({ ...r, rich: true, sel: i === sel })).join("")}</div>${touchCmds ? commandBar(sel >= 0 ? [{ icon: "right", text: "Open" }, { icon: "notes", text: "Rename" }, { icon: "folder", text: "Move" }, { icon: "x", text: "Delete" }, { icon: "more", text: "More" }] : [{ icon: "plus", text: "New folder" }, { icon: "search", text: "Search" }, { icon: "list", text: "Sort" }, { icon: "gridview", text: "Select" }], { touch: true }) : ""}${overlay}${navbar()}</div>`;

const signalGlyph = (value) => {
  const arcs = [
    [value >= 25, "M9 16a5 5 0 0 1 6 0"],
    [value >= 55, "M5.5 12.5a10 10 0 0 1 13 0"],
    [value >= 80, "M2 9a15 15 0 0 1 20 0"],
  ];
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;display:block">${arcs.map(([on, d]) => `<path d="${d}" stroke-opacity="${on ? 1 : 0.25}"/>`).join("")}</svg>`;
};
const checkGlyph = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;display:block"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`;
const tileGlyph = (body) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block">${body}</svg>`;
const mobileTile = tileGlyph('<path d="M5 19v-4M12 19v-8M19 19V5"/>');
const planeTile = tileGlyph('<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2v5l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5z"/>');
const qtile = ({ svg, text, on = false }) => `<div class="qtoggle${on ? " on" : ""}">${svg}<span>${text}</span></div>`;
const wifiRow = ({ name, signal, secure, active = false }) => `<div class="wifirow${active ? " connected" : ""}"><span class="name clip"><span class="clip">${name}</span>${active ? '<span class="caption">Connected</span>' : ""}</span><span class="meta">${active ? checkGlyph : ""}${signalGlyph(signal)}${secure ? icon("lock", 18) : ""}</span></div>`;

// Start, revised Nov 27: Today leads, the person in its header; then the messages hub beside the phone and
// the photos; the projects as counts (their next tasks are in Today); the doors to four sites; the apps
// the person made, with the Workshop beside them. Nothing is said twice: a thing lives in one tile.
const hubNext = () => `<div class="hub"><span class="eyebrow" style="color:#fff">Messages · 6 new</span><div class="from"><span style="display:grid;place-items:center;width:18px;height:18px;background:#00807e">${glyph("messages", 12)}</span>Ana<span class="ago">14:32</span></div><div class="hubmsg">Are we still on for coffee at 4?</div><div class="apps">${appCounts()}</div></div>`;
const hubCount = () => `<div class="hub"><span class="eyebrow" style="color:#fff">Messages</span><div style="margin-top:auto;font:300 34px/1 var(--font)">6 new</div><div class="caption" style="color:#fff;margin:4px 0 8px">Mãe, Ana, Bruno</div><div class="apps">${appCounts()}</div></div>`;
const meLive = (turned = false) => turned
  ? tile({ size: "s4", photo: "../assets/profile.jpg", name: "Jane" })
  : tile({ size: "s4", photo: "../assets/profile.jpg", live: { eyebrow: "Good afternoon", big: "Jane", lines: ["Sunday 22 November", "27° · clear until 19:00"] } });
const projectCount = (p, back = false) => tile({ bg: p.color, live: back ? { eyebrow: "done", big: p.done } : { eyebrow: "open", big: p.open }, name: p.name });
// Apps and sites that only open something let the picture through, their colour in their mark; tiles
// with live state stay solid.
const see = (opts, color = "#fff") => tile({ ...opts, bg: "transparent", glyphColor: color, textStyle: `${opts.textStyle ?? ""};color:${color}` }, ["see"]);
// The apps the person made: Runs, live (the week, or its last run, or still being made).
const runsTile = (state = "live") => state === "making"
  ? tile({ bg: "cyan", live: { eyebrow: "Making", lines: ["1 min left"] }, name: "Runs" })
  : state === "back"
    ? tile({ bg: "cyan", live: { big: "5.2", lines: ["km · Tue"] }, name: "Runs" })
    : tile({ bg: "cyan", live: { big: "12.4", lines: ["km · week"] }, name: "Runs" });
const doors = (opts = {}) => [
  see({ g: "store", name: "Store" }, "#8fd3f5"),
  runsTile(opts.runs),
  see({ text: "Y", textStyle: "font-size:40px", name: "Hacker News" }, "#ff8a3d"),
  see({ g: "github", name: "GitHub" }),
].join("");
// The last row: what is playing, the camera, and an app the system suggests making from what it has
// seen (the Lisbon trip's bills, split between the person and Ana in three apps).
const nowPlaying = (turned = false) => tile({ size: "s2", bg: "magenta", cover: "c11", live: turned ? { big: "2:14", lines: ["of 8:08"] } : { lines: ["Night Lines", "The Static Field"] }, name: "Music" }, ["np"]);
const suggestTile = (turned = false) => `<div class="tile s4 ai" style="background:var(--accent)"><span class="eyebrow">${turned ? "From Today" : "From Messages"}</span><span class="q">${turned ? "Send the receipts to Ana?" : "Make an app for the Lisbon bills?"}</span><span class="why">${turned ? "Three found in Files › Taxes 2026; she asked on Friday." : "You and Ana paid in three places this week."}</span><span class="name">Suggested</span></div>`;
const lastRow = (live = false) => suggestTile(live) + nowPlaying(live) + see({ app: "files", name: "Files" }, "#f6c454") + see({ g: "wrench", name: "Workshop" });
const todayBig = () => `<div class="today tall"><div class="hd"><span class="eyebrow" style="color:#fff">Today</span><span class="add" role="button" aria-label="New task">${icon("plus", 18)}</span></div><div class="items">${today.filter((t) => !t.done).slice(0, 3).map(todayItem).join("")}</div><div class="projs">${projects.filter((p) => p.id !== "taxes").map((p) => `<span class="proj"><span class="pdot" style="background:${p.color}"></span>${p.name}<b>${p.open}</b></span>`).join("")}</div>${todayFoot(`${doneCount} of ${today.length} done`)}</div>`;
// Start: the person beside what waits, the day under them (with its projects), the doors, the made apps.
const startTiles = ({ live = false, runs = "live" } = {}) => `<div class="tiles">${meLive(live)}${live ? hubNext() : hubCount()}${todayBig()}${doors({ runs: live ? "back" : runs })}${lastRow(live)}</div>`;
// The dock: the four things a phone opens all day, on Start's grid. Search is the bar's now.
const dockRow = `<div class="dock4"><span class="sq see" style="color:#8fdc4a" aria-label="Phone, 1 missed call">${glyph("phone", 28)}<span class="n" style="color:#fff">1</span></span><span class="sq see" style="color:#7aa7ff" aria-label="Browser">${glyph("browser", 28)}</span><span class="sq see" style="color:#4fd2c8" aria-label="Messages, 6 new">${glyph("messages", 28)}<span class="n" style="color:#fff">6</span></span><span class="sq see" style="color:#ff9a4d" aria-label="Camera">${glyph("camera", 28)}</span></div>`;
const startScreen = (opts = {}) => `<div class="screen${opts.ground ? ` crisp ${opts.ground}` : ""}${opts.tint ? " tint" : ""}">${statusBar()}<div class="start">${startTiles(opts)}</div>${dockRow}${navbar()}</div>`;

// Made apps: what the field makes of a request, shown whole before anything happens.
const doCard = ({ title, text, facts = [], preview = "", primary, secondary = "Change" }) => `<div class="do"><div class="t">${title}</div><div class="c">${text}</div>${preview}${facts.length ? `<div class="facts">${facts.map(([i, f]) => `<div class="fact2">${icon(i, 16)}<span>${f}</span></div>`).join("")}</div>` : ""}<div class="acts">${button(primary, { primary: true, touch: true })}${button(secondary, { touch: true })}</div></div>`;
const askScreen = (value, body) => `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value, touch: true })}</div>${body}<div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`;
const webRow = (q) => `<div class="eyebrow" style="margin:16px 16px 6px">Search the web</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("search", 20)}</span><div><div>${q}</div><div class="caption">Search the web</div></div></div>`;
const goRow = (name, sub, i = "message") => `<div class="eyebrow" style="margin:16px 16px 6px">Go to</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon(i, 20)}</span><div><div>${name}</div><div class="caption">${sub}</div></div></div>`;
const runsPreview = `<div class="preview"><div class="tiles" style="grid-template-columns:85px;grid-auto-rows:85px">${tile({ bg: "cyan", g: "pin", name: "Runs" })}</div><div class="caption">Its tile on Start, in cyan.<br>Asks for Location when a run starts.<br>Changed any time from inside.</div></div>`;
const makeAsk = askScreen("make an app for my runs: distance, time, a map", `<div class="eyebrow" style="margin:18px 16px 8px">Make</div>${doCard({ title: "Runs, an app of yours", text: "Logs each run with its distance and time and draws it on a map. Made in the Workshop, installed like the store's.", preview: runsPreview, primary: "Make" })}${webRow("make an app for my runs")}`);
const sendAsk = askScreen("send runs to ana", `<div class="eyebrow" style="margin:18px 16px 8px">Send</div>${doCard({ title: "Send Runs to Ana", text: "As an app she installs with a tap: its tile, no store, no account. 212 KB, in Messages.", facts: [["user", "Ana Souza · mobile"], ["shield", "Her phone asks her before Location"], ["reload", "Changes you make later are offered to her"]], primary: "Send" })}${goRow("Ana", "A conversation in Messages")}`);
const suggestSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 16px var(--navbar-clear)"><div class="grip"></div><div class="eyebrow" style="margin-bottom:10px">Suggested</div>${doCard({ title: "Lisbon bills, an app of yours", text: "You and Ana have paid for the trip in three places: the flight by card, the flat by transfer, dinners in WhatsApp. This keeps who paid what and who owes whom, and adds each new bill as it comes.", facts: [["message", "From Messages and WhatsApp with Ana, this week"], ["doc", "Invoice 2026-11.pdf, in Files › Downloads"], ["user", "Sent to Ana once it is made, if you say so"]], primary: "Make", secondary: "Not now" }).replace('class="do"', 'class="do sheetdo"')}<div style="height:12px"></div></div>`;
const runList = [["Tue", "5.2 km", "28 min · 5:23 /km"], ["Sun", "4.1 km", "23 min · 5:36 /km"], ["Fri", "3.1 km", "18 min · 5:48 /km"]];
const runRow = (r) => `<div class="runrow"><span class="day">${r[0]}</span><span class="km">${r[1]}</span><span class="m">${r[2]}</span></div>`;
const runsChart = `<div class="chart">${[0, 5.2, 0, 0, 3.1, 0, 4.1].map((v) => `<i class="${v ? "on" : ""}" style="height:${Math.max(4, Math.round((v / 5.2) * 72))}px"></i>`).join("")}</div><div class="days">${["M", "T", "W", "T", "F", "S", "S"].map((d) => `<span>${d}</span>`).join("")}</div>`;
const runsScreen = ({ chart = false, overlay = "", pointed = false } = {}) => `<div class="screen runs">${statusBar()}<div class="head"><div class="eyebrow">Runs</div>${pivots(["this week", "runs", "map"], 0)}</div><div class="big">12.4 km</div><div class="sub">3 runs · 1 h 9 min · 5:34 /km</div>${chart ? runsChart : ""}<div class="rows grow${pointed ? " pointed" : ""}" style="overflow:hidden">${runList.map(runRow).join("")}</div>${commandBar([{ icon: "play", text: "Start" }, { icon: "message", text: "Ask" }, { icon: "more", text: "More" }], { touch: true })}${overlay}${navbar()}</div>`;
const askSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 16px var(--navbar-clear)"><div class="grip"></div><div class="eyebrow" style="margin-bottom:8px">Ask Runs</div>${field({ icon: "", value: "make this a chart of the week", touch: true })}<div class="this"><i></i>this: the list of runs, tapped behind the sheet</div>${button("Change", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}<div class="eyebrow" style="margin:18px 0 2px">Changes</div><div class="hrow" style="padding:0"><div><div>Made: distance, time, a map</div><div class="caption">From Start's field</div></div><span class="when">14:20</span></div></div>`;
const changedBanner = `<div class="banner reminder"><span class="app-icon" style="width:40px;height:40px;background:var(--cyan)">${glyph("pin", 20)}</span><div class="grow"><div class="eyebrow">Runs changed</div><div class="title" style="margin-top:2px">The week as a chart</div><div class="caption">Under the total; the list kept. The Workshop keeps the version before.</div><div class="acts">${button("Undo", { touch: true })}</div></div></div>`;
const madeApps = [["cyan", "pin", "Runs", "2 changes · today · on Start · sent to Ana"], ["mauve", "list", "Groceries", "1 change · Tuesday · on Start"]];
const workshop = `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Workshop</div>${pivots(["apps", "making", "shared"], 0)}</div><div class="rows grow" style="overflow:hidden;padding-top:8px">${madeApps.map(([c, g, name, sub]) => `<div class="lrow rich"><span class="kind" style="background:var(--${c})">${glyph(g, 22)}</span><div class="grow"><div>${name}</div><div class="caption">${sub}</div></div></div>`).join("")}</div>${commandBar([{ icon: "plus", text: "New app" }], { touch: true })}${navbar()}</div>`;
const workshopApp = `<div class="screen">${statusBar({ style: "background:var(--cyan);color:#fff" })}<div class="phead" style="background:var(--cyan)"><div class="eyebrow" style="color:#fff;opacity:.8">App</div><div style="font:300 34px/1.1 var(--font)">Runs</div><div class="caption" style="color:#fff;opacity:.9">Made today · 212 KB · Location · on Start</div></div><div class="eyebrow" style="margin:16px 16px 2px">Changes</div><div class="hrow"><div><div>The week as a chart</div><div class="caption">Asked inside Runs, pointing at the list</div></div><span class="when">14:41</span></div><div class="hrow"><div><div>Made: distance, time, a map</div><div class="caption">From Start's field</div></div><span class="when">14:20</span></div><div class="eyebrow" style="margin:16px 16px 2px">Shared</div><div class="hrow"><div><div>Ana Souza</div><div class="caption">Installed · gets your changes when she says yes</div></div><span class="when">14:50</span></div><div class="grow"></div>${commandBar([{ icon: "right", text: "Open" }, { icon: "message", text: "Ask" }, { icon: "send", text: "Send" }, { icon: "bag", text: "Store" }], { touch: true })}${navbar()}</div>`;

// The mustache home's pieces: the pinned apps as words (a mark before each, in three styles), the
// lines the lock had, the greeting where the clock was, and the dock as glyphs in the ink.
const mhApps = [
  { name: "Browser", color: "var(--cobalt)", g: "globe" },
  { name: "Files", color: "var(--amber)", g: "folder" },
  { name: "Photos", color: "var(--emerald)", g: "image", live: "2 new" },
  { name: "Settings", color: "var(--steel)", g: "settings" },
  { name: "Hacker News", color: "#ff6600", text: "Y" },
  { name: "GitHub", color: "#24292e", g: "github" },
  { name: "Runs", color: "var(--cyan)", g: "pin", live: "12.4 km" },
  { name: "Store", color: "var(--cyan)", g: "bag" },
  { name: "Workshop", color: "#4b5563", g: "wrench" },
  { name: "Terminal", color: "#0b0e14", g: "terminal", glyphColor: "#6ff0b0" },
];
// An app's colour in a theme: its palette name (var(--cobalt)) through the theme's app palette.
const hexIn = (color, theme) => {
  const name = /^var\(--([a-z]+)\)$/.exec(color)?.[1];
  return name ? (seeds[theme].apps?.[name] ?? tilePalette[name]) : color;
};
const mhMark = (a, style, theme = "cobalt") => style === "plain" ? ""
  : style === "glyph" || markOn(hexIn(a.color, theme), themeRoles[theme].ground) === "ink" ? `<span class="mh-g">${a.text ? `<b>${a.text}</b>` : icon(a.g, 22)}</span>`
  : `<span class="sq" style="background:${a.color}${a.glyphColor ? `;color:${a.glyphColor}` : ""}">${a.text ? `<b>${a.text}</b>` : glyph(a.g, 14)}</span>`;
const mhApps2 = [
  { name: "Calendar", color: "var(--crimson)", g: "calendar" },
  { name: "Camera", color: "var(--orange)", g: "camera" },
  { name: "Fitness", color: FIT, g: "heart", live: "6,240 steps" },
  { name: "Groceries", color: "var(--mauve)", g: "list" },
  { name: "Mail", color: "var(--mauve)", g: "mail", live: "3 new" },
  { name: "Messages", color: "var(--teal)", g: "messages", live: "6 new" },
  { name: "Music", color: "var(--magenta)", g: "music" },
  { name: "Notes", color: "var(--violet)", g: "notes" },
  { name: "Phone", color: "var(--lime)", g: "phone", live: "1 missed" },
  { name: "Tasks", color: "var(--crimson)", g: "tasks", live: "4 left" },
  { name: "WhatsApp", color: "#128c4a", g: "whatsapp", live: "3 new" },
];
const mhAppRow = (a, style, theme) => `<div class="mh-app">${mhMark(a, style, theme)}<span class="clip">${a.name}${a.live ? ` <small>· ${a.live}</small>` : ""}</span></div>`;
const mhLines = [["Messages", "Mãe, Ana, Bruno <small>· 6 new</small>"], ["Next", "Book the flat <small>· 14:00 · 3 of 7 done</small>"], ["Playing", "Águas de Março <small>· Elis &amp; Tom</small>"], ["Weather", "27° clear <small>· Rio</small>"], ["Suggested", "Make an app for the Lisbon bills?"]];
const mhGlanceOf = (lines) => `<dl class="mu-glance">${lines.map(([key, value]) => `<dt>${key}</dt><dd${value.includes("mu-song") ? ' class="mu-music"' : value.includes("mu-count-line") ? ' class="mu-count"' : ""}>${value}</dd>`).join("")}</dl>`;
const mhGlance = mhGlanceOf(mhLines);
// While a song is loaded, its line is the lock's music block: the song, how far it is, the controls.
const mhLinesMusic = (playing = true) => [mhLines[0], mhLines[1], mhLines[4], [playing ? "Playing" : "Paused", muMusic(playing)]];
const mhDock = `<div class="mh-dock"><span aria-label="Phone, 1 missed call">${icon("phone", 26)}1</span><span aria-label="Browser">${icon("globe", 26)}</span><span aria-label="Messages, 6 new">${icon("message", 26)}6</span><span aria-label="Camera">${icon("camera", 26)}</span></div>`;
const mhDate = `<div class="mu-date">Wednesday · 2 December</div>`;
// The apps as blocks of ten, two columns each, side by side: the next block's first column shows at
// the screen's edge, so a swipe is offered without a dot or an arrow being drawn.
const mhBlocks = (style, second = false, theme = "cobalt") => `<div class="mh-pages${second ? " second" : ""}">${[mhApps, mhApps2].map((block) => `<div class="mh-apps">${block.map((a) => mhAppRow(a, style, theme)).join("")}</div>`).join("")}</div>`;
const mhHome = (style = "square", cls = "", second = false, lines = mhLines, theme = "cobalt") => `<div class="screen mu mh ${cls}">${statusBar()}<div class="mh-face">${mhDate}<div class="mh-hi">Good afternoon, Alan</div>${mhGlanceOf(lines)}${mhBlocks(style, second, theme)}</div>${mhDock}${navbar()}</div>`;
const mhWords = [["Messages", "6 new · Mãe, Ana, Bruno"], ["Today", "Book the flat · 14:00 · 3 of 7 done"], ["Music", "Águas de Março · Elis &amp; Tom"], ["Browser", ""], ["Photos", "2 new"], ["Files", ""], ["Runs", "12.4 km this week"], ["Store", ""], ["Workshop", ""]];
const mhPoster = `<div class="screen mu mh">${statusBar()}<div class="mh-face">${mhDate}<div class="mh-poster">${mhWords.map(([word, state]) => `<div class="mh-word"><span>${word}</span>${state ? `<small>${state}</small>` : ""}</div>`).join("")}</div></div>${mhDock}${navbar()}</div>`;
const mhTiles = `<div class="screen mu mh-tiles">${statusBar()}<div class="start">${startTiles()}</div>${dockRow}${navbar()}</div>`;
const mhOpening = `<div class="screen mu mh opening">${statusBar({ time: "" })}<div class="mh-face">${mhDate}<div class="mu-clock mh-clockgo"><span>14</span><span>32</span></div><div class="mh-hi">Good afternoon, Alan</div>${mhGlance}${mhBlocks("square")}</div>${mhDock}<div class="mh-foot-go">${mustache(56)}</div>${navbar()}</div>`;

// Themes and layouts: a screen drawn in a theme (its class on the screen's root), the Settings
// pages as words in it, Metro's Start on the theme's ground, Settings › Look and the website.
const themed = (theme, markup) => markup.replace('class="screen', `class="theme-${theme} themed screen`);
const settingsList = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div>${pivots(["system", "privacy"], 0)}</div><div style="padding-top:10px">${[["cobalt", "wifi", "network", "Home-5G · connected"], ["violet", "gridview", "look", "Mustache · Cobalt"], ["violet", "lock", "lock screen", "what it shows"], ["magenta", "volume", "sound", "speaker · 45%"], ["teal", "download", "updates", "20261122 ready · restart to install"], ["crimson", "settings", "about", "carlOS 20261121 · sealed"]].map(([c, i, t, sub]) => `<div class="setrow"><span class="k2" style="background:var(--${c})">${icon(i, 20)}</span><div><div style="font:300 20px/1.2 var(--font)">${t}</div><div class="caption">${sub}</div></div></div>`).join("")}</div>${navbar()}</div>`;
const metroOnGround = () => `<div class="screen">${statusBar()}<div class="start">${startTiles()}</div>${dockRow}${navbar()}</div>`;
const themeOrder = ["cobalt", "palette", "night", "day", "forest", "crimson", "graphite", "plum"];
const swatches = (on) => `<div class="swatches">${themeOrder.map((id) => `<div class="swatch${id === on ? " on" : ""}"><span class="sw" style="background:${seeds[id].ground};color:${seeds[id].ink}">Aa</span>${seeds[id].name}</div>`).join("")}</div>`;
const lookCard = (name, inner, on) => `<div class="look${on ? " on" : ""}"><div class="thumb">${inner}${on ? `<span class="check">${icon("check", 16)}</span>` : ""}</div>${name}</div>`;
const layoutCards = (theme, on = "mustache") => `<div class="lookcards">${lookCard("Mustache", `<div class="scaled">${themed(theme, mhHome("square", "", false, mhLines, theme))}</div>`, on === "mustache")}${lookCard("Metro", `<div class="scaled">${themed(theme, metroOnGround())}</div>`, on === "metro")}${lookCard("Android", `<div class="soon">Coming</div>`, false)}</div>`;
const seg = (choices, on) => `<div class="seg">${choices.map((c) => `<span${c === on ? ' class="on"' : ""}>${c}</span>`).join("")}</div>`;
const settingsLook = (theme = "cobalt") => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div class="title" style="font:300 34px/1.15 var(--font)">look</div></div><div class="eyebrow" style="margin:12px 16px 0">Layout</div>${layoutCards(theme)}<div class="eyebrow" style="margin:14px 16px 0">Theme</div>${swatches(theme)}<div class="eyebrow" style="margin:14px 16px 8px">Mustache</div><div class="optrow2"><div>Home</div>${seg(["Lines and apps", "Words"], "Lines and apps")}</div><div class="optrow2"><div>App marks</div>${seg(["Colours", "Glyphs", "Names"], "Colours")}</div><div class="optrow2"><div><div>Lock screen and home</div><div class="caption">Mustache's, or any other</div></div>${icon("chevron", 18)}</div>${navbar()}</div>`;
const onboardingLook = (theme = "palette") => `<div class="screen">${statusBar()}<div style="padding:24px 16px 0"><div class="eyebrow">Step 3 of 4</div><div style="font:300 34px/1.15 var(--font);margin-top:6px">Your look</div><div class="caption" style="margin-top:6px">A layout and a theme; both change any time in Settings › Look.</div></div><div class="eyebrow" style="margin:18px 16px 0">Layout</div>${layoutCards(theme)}<div class="eyebrow" style="margin:16px 16px 0">Theme</div>${swatches(theme)}<div style="flex:1"></div><div style="display:flex;justify-content:flex-end;padding:0 16px 18px">${button("Next", { primary: true, touch: true })}</div>${navbar()}</div>`;
const siteControls = `<div class="ctl"><span class="ey">Theme</span><div class="sws">${themeOrder.map((id) => `<span${id === "palette" ? ' class="on"' : ""} style="background:${seeds[id].ground};color:${seeds[id].ink}" title="${seeds[id].name}">Aa</span>`).join("")}</div><span class="ey" style="margin-top:6px">Layout</span><div class="segs"><span class="on">Mustache</span><span>Metro</span><span class="soon">Android · soon</span></div></div>`;
const websiteBoard = `<div class="web"><div class="phonebox"><div class="frame"><div class="scaledphone"><div>${themed("palette", mhHome("square", "", false, mhLines, "palette"))}</div></div></div><div class="live"><i></i>Running in this tab · tap around</div>${siteControls}</div><div class="pitch"><div style="font:600 11px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:#29221f">carlOS · experimental</div><div class="h1">Give your old Android <b>a second life.</b></div><div class="p">carlOS is a web-first mobile operating system, built on Linux. Pick a layout and a theme under the phone: it changes as it runs, in this tab.</div></div></div>`;

// Edge to edge: the shell's apps and a site running to the bottom edge, the bar over them.
const e2e = (markup) => markup.replace('class="theme-', 'class="e2e theme-').replace('<nav class="navbar"', '<div class="navscrim"></div><nav class="navbar"');
const settingsRows = [["cobalt", "wifi", "network", "Home-5G · connected"], ["violet", "gridview", "look", "Mustache · Cobalt"], ["violet", "lock", "lock screen", "what it shows"], ["magenta", "volume", "sound", "speaker · 45%"], ["teal", "shield", "privacy", "12 blocked today"], ["emerald", "lock", "security", "PIN · encrypted"], ["teal", "download", "updates", "20261122 ready"], ["crimson", "settings", "about", "carlOS 20261121"], ["steel", "notes", "fonts and languages", "on demand"], ["night", "terminal", "development", "2 VMs"]];
const settingsScrolled = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div>${pivots(["system", "privacy"], 0)}</div><div style="padding-top:10px;flex:1;overflow:hidden">${settingsRows.map(([c, i, t, sub]) => `<div class="setrow"><span class="k2" style="background:var(--${c})">${icon(i, 20)}</span><div><div style="font:300 20px/1.2 var(--font)">${t}</div><div class="caption">${sub}</div></div></div>`).join("")}<div class="endroom"></div></div>${navbar()}</div>`;
const musicAbove = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Music</div>${pivots(["now playing", "collection"], 0)}</div><div style="padding:14px 16px 0;flex:1" class="col"><div class="cover c11" style="width:358px;height:330px;box-shadow:var(--shadow3)"></div><div style="font:200 40px/1.05 var(--font);margin-top:18px">Night Lines</div><div class="eyebrow" style="margin-top:8px;color:var(--text)">The Static Field <span class="t3">· 2021</span></div><div class="row caption" style="gap:10px;margin-top:18px">2:14<div class="grow">${progress(27).replace("var(--accent)", "var(--magenta)")}</div>8:08</div><div class="row" style="justify-content:space-between;margin-top:14px"><span class="ring" style="opacity:.45">${icon("shuffle", 19)}</span><span class="ring">${icon("prev", 19)}</span><span class="ring" style="width:72px;height:72px;background:var(--magenta);box-shadow:none">${icon("pause", 26)}</span><span class="ring">${icon("next", 19)}</span><span class="ring" style="opacity:.45">${icon("repeat", 19)}</span></div><div class="endroom"></div></div>${navbar()}</div>`;
const filesAbove = () => filesScreen().replace('class="cmdbar touch', 'class="cmdbar touch above');
const hnStories = ["Laravel for COBOL", "How Far Behind Are Open-Weight Models?", "A tiny Linux phone that boots in nine seconds", "The case for boring technology, revisited", "Show HN: A web-first OS for old Android phones", "Why Plymouth themes are a script", "Postmortem: the day our CDN cached the 404", "The quiet return of the PDA", "Ask HN: What do you run on your old phone?", "Writing a compositor in a weekend", "Fonts that look good at 360 pixels", "Selawik and Segoe UI, side by side"];
const hnSite = () => `<div class="screen e2e" style="background:#000">${statusBar({ style: "background:#ff6600;color:#fff" })}<div class="hn"><div class="top"><b>Y</b><strong>Hacker News</strong> new | past | comments | ask | show</div><ol>${hnStories.map((t, i) => `<li>${t}<small>${130 - i * 7} points · ${i + 1} hour${i ? "s" : ""} ago · ${40 + i * 3} comments</small></li>`).join("")}</ol></div><div class="endroom"></div>${navbar().replace('class="navbar"', 'class="navbar onsite"')}</div>`;

// Security (Dec 4): one app for what protects the phone and the servers the person runs. fail2zig
// guards the phone's open doors; carlOS adds outbound rules and the radios' events, and reads the
// person's own servers over SSH. Calm: the counts are ordinary text, the app's olive is its square,
// and only a server that needs the person gets the warning colour. Olive is the Windows Phone
// palette's muted green beside steel and mauve, owned by no other app.
const SEC = "#6d8764";
const secHead = (on) => `<div class="head"><div class="eyebrow">Security</div>${pivots(["overview", "network", "hotspot", "servers", "radios"], on)}</div>`;
const secK2 = (i) => `<span class="k2" style="background:${SEC}">${icon(i, 20)}</span>`;
const secSetRow = (i, title, sub, end = "") => `<div class="setrow">${secK2(i)}<div class="grow"><div style="font:300 20px/1.2 var(--font)">${title}</div><div class="caption">${sub}</div></div>${end}</div>`;
const secSquare = (background, g, text = "", size = 44) => `<span class="sq" style="background:${background}">${text ? `<b>${text}</b>` : glyph(g, Math.round(size * 0.45))}</span>`;
// The tile is Suggested's shape (2×2, the offer large and light): the day's count, then what needs
// the person, if anything.
const secTile = () => `<div class="tile s4 sec" style="background:${SEC}"><span class="eyebrow">Protected</span><span class="q">1,284 requests blocked today</span><span class="why">Office gateway needs you: 41 bans in the last hour.</span><span class="name">Security</span></div>`;
const securityStart = () => `<div class="screen">${statusBar()}<div class="start"><div class="tiles">${meLive()}${hubCount()}${todayBig()}${doors()}${secTile()}${nowPlaying()}${see({ app: "files", name: "Files" }, "#f6c454")}${see({ g: "wrench", name: "Workshop" })}</div></div>${dockRow}${navbar()}</div>`;
// The overview is a dashboard: one figure (what was blocked today) with the day so far by hour,
// the four parts' states, what was blocked most, and each server's last 24 hours on one shared scale
// so a spike reads as one. One baseline under every chart; an empty hour is no bar, not a tick. Marks are square and in the ink; amber is only a state, with its words.
const blockedByHour = [30, 18, 11, 8, 6, 10, 42, 98, 156, 168, 128, 116, 178, 188, 127]; // 00:00 to now (14:32), 1,284
const hourBars = (vals, { slots = 24, h = 64, w = 358, now = vals.length - 1, max = Math.max(...vals), dim = 0.5 } = {}) => {
  const step = w / slots;
  const bars = Array.from({ length: slots }, (_, i) => {
    const x = (i * step).toFixed(1), bw = (step - 2).toFixed(1);
    if (i >= vals.length || !vals[i]) return "";
    const bh = Math.max(2, Math.round((vals[i] / max) * (h - 2)));
    return `<rect x="${x}" y="${h - bh}" width="${bw}" height="${bh}" opacity="${i === now ? 1 : dim}"/>`;
  }).join("");
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="currentColor" style="display:block"><rect x="0" y="${h - 1}" width="${w}" height="1" opacity="0.3"/>${bars}</svg>`;
};
const dayAxis = `<div class="dash-axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`;
const dashState = (label, value, need = false) => `<div class="dash-cell"><span class="state${need ? " need" : ""}"></span><div><div class="eyebrow">${label}</div><div class="dash-v">${value}</div></div></div>`;
const topBlocked = [["ads.tracker.example", 412], ["pixel.metrics.example", 266], ["cdn.adnet.example", 198], ["telemetry.app.example", 141]];
const hbar = ([name, n], max) => `<div class="dash-hb"><div class="dash-hbl"><span class="clip">${name}</span><span>${n}</span></div><div class="dash-track"><i style="width:${Math.round((n / max) * 100)}%"></i></div></div>`;
// Each server's bans over the last 24 hours, by hour, the newest last.
const serverBans = [
  ["Lisbon VPS", [0, 1, 0, 0, 2, 0, 1, 0, 0, 1, 0, 0, 2, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1], "12 bans", false],
  ["Home box", Array(24).fill(0), "No bans", false],
  ["Office gateway", [0, 0, 1, 0, 0, 0, 2, 0, 1, 0, 0, 3, 0, 1, 0, 2, 0, 0, 1, 4, 6, 9, 17, 41], "41 this hour", true],
];
const serverSpark = ([name, vals, total, need]) => `<div class="dash-srv"><div class="dash-srvn"><span class="state${need ? " need" : ""}"></span><span class="clip">${name}</span></div>${hourBars(vals, { w: 150, h: 28, max: 41, dim: 0.85, now: -1 })}<span class="dash-srvt">${total}</span></div>`;
const secOverview = () => `<div class="screen">${statusBar()}${secHead(0)}<div class="dash"><div class="dash-hero"><span class="dash-fig">1,284</span><div class="caption">requests blocked today<br>out of 14,210, from 14 apps</div></div><div role="img" aria-label="Requests blocked by hour today: highest 188 at 13:00, 127 so far this hour">${hourBars(blockedByHour)}</div>${dayAxis}<div class="dash-grid">${dashState("This phone", "Protected")}${dashState("Hotspot", "Off")}${dashState("Servers", "1 needs you", true)}${dashState("Radios", "1 event")}</div><div class="eyebrow dash-h">Blocked most</div>${topBlocked.map((t) => hbar(t, 412)).join("")}<div class="eyebrow dash-h">Servers · last 24 hours</div>${serverBans.map(serverSpark).join("")}</div>${navbar()}</div>`;
const netRows = [
  ["#0050ef", "globe", "", "Browser", "212 requests · 38 blocked", "news.rio.example"],
  ["#1f5c45", "", "R", "The Rio Ledger", "96 requests · 0 blocked", "cdn.rio.example"],
  ["#c13584", "instagram", "", "Instagram", "188 requests · 12 blocked", "cdn.instagram.com"],
  ["#128c4a", "whatsapp", "", "WhatsApp", "74 requests · 0 blocked", "media.whatsapp.net"],
  ["#ff6600", "", "Y", "Hacker News", "41 requests · 3 blocked", "news.ycombinator.com"],
  ["#f0a30a", "folder", "", "Files", "36 requests · 0 blocked", "api.carlos.example"],
  ["#008a00", "image", "", "Photos", "18 requests · 0 blocked", "cdn.photos.example"],
  ["#1ba1e2", "bag", "", "Store", "24 requests · 0 blocked", "store.carlos.example"],
];
const netRow = ([color, g, text, name, counts, host]) => `<div class="approw">${secSquare(color, g, text)}<div class="grow"><div class="clip">${name}</div><div class="caption">${counts}</div></div><span class="host clip" style="max-width:124px;text-align:right">${host}</span></div>`;
const secNetwork = () => `<div class="screen">${statusBar()}${secHead(1)}<div style="padding:6px 16px 2px">${field({ text: "Search apps and hosts", touch: true })}</div><div class="eyebrow secsec">Apps and sites</div><div>${netRows.map(netRow).join("")}</div>${navbar()}</div>`;
const reqHosts = [
  ["news.rio.example", "96 requests · 0 blocked", "Allowed", "allowed"],
  ["ads.tracker.example", "42 requests · 38 blocked", "Blocked", ""],
  ["fonts.type.example", "26 requests · 0 blocked", "Redirected", "redirected"],
  ["pixel.metrics.example", "8 requests · 8 faked", "Faked", "faked"],
];
const reqRow = ([host, counts, rule, cls]) => `<div class="hostrow"><div class="grow"><div class="clip">${host}</div><div class="caption">${counts}</div></div><span class="rule ${cls}">${rule}</span></div>`;
const reqSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="title">ads.tracker.example</div><div class="caption" style="margin:6px 0 12px">42 requests today · blocked for this app</div><div class="seg" style="margin-bottom:4px"><span class="on">this app</span><span>every app</span></div><div class="optrow"><div><div>Allow</div><div class="caption">Let this host through</div></div><span class="radio"></span></div><div class="optrow"><div><div>Block</div><div class="caption">Refuse it; count what it asked</div></div><span class="radio on"></span></div><div class="optrow"><div><div>Redirect to…</div><div class="caption">Send the request somewhere else</div></div><span class="radio"></span></div><div class="joinfield">${icon("globe", 18)}<span class="grow">127.0.0.1</span></div><div class="optrow"><div><div>Fake</div><div class="caption">Answer with an empty response</div></div><span class="radio"></span></div></div>`;
const secRequest = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Security · outbound</div><div style="font:var(--type-headline);letter-spacing:var(--track-headline);margin-top:2px">The Rio Ledger</div></div><div class="eyebrow secsec">Hosts contacted today</div><div>${reqHosts.map(reqRow).join("")}</div>${reqSheet}${navbar()}</div>`;
const secHotspot = () => `<div class="screen">${statusBar()}${secHead(2)}<div style="padding-top:10px">${secSetRow("wifi", "Hotspot", "On · 3 devices", toggle(true))}${secSetRow("keypad", "Name", "What the devices see", `<span class="val"><b>Jane's phone</b></span>`)}${secSetRow("lock", "Password", "Hidden until you show it", `<span class="val" style="display:flex;align-items:center;gap:12px"><b style="display:inline">••••••••</b><span class="t2">Show</span></span>`)}</div><div class="eyebrow secsec">Connected devices</div>${[["Ana's iPhone", "214 MB this session"], ["Pixel 7", "96 MB this session"], ["Kindle", "12 MB this session"]].map(([n, d]) => `<div class="devrow"><div class="grow"><div>${n}</div><div class="caption">${d}</div></div><span class="act">Block</span></div>`).join("")}<div class="eyebrow secsec">Banned on the hotspot</div><div class="secrow"><span class="sq" style="background:${SEC}">${icon("shield", 20)}</span><div class="grow"><div>2 addresses banned</div><div class="caption">Both tried the SSH port over the hotspot</div></div></div>${navbar()}</div>`;
const srvRows = [
  ["Lisbon VPS", "vps.lisbon.example", "fail2zig 0.4.13 · 4 jails · 12 bans", true],
  ["Home box", "home.lan", "fail2zig 0.4.13 · 3 jails · no bans", true],
  ["Office gateway", "gw.office.example", "fail2zig 0.4.13 · 5 jails · 41 bans this hour", false],
];
const srvRow = ([name, host, svc, ok]) => `<div class="srvrow"><span class="sq" style="background:${SEC}">${icon("terminal", 20)}</span><div class="grow"><div>${name}</div><div class="host clip">${host}</div><div class="svc clip">${svc}</div></div><span class="state${ok ? "" : " need"}"></span></div>`;
const secServers = () => `<div class="screen">${statusBar()}${secHead(3)}<div class="eyebrow secsec">Your servers</div><div>${srvRows.map(srvRow).join("")}</div><div class="caption" style="padding:12px 16px">Read over SSH. No password is kept on screen.</div><div class="grow"></div>${commandBar([{ icon: "plus", text: "Add server" }, { icon: "search", text: "Search" }], { touch: true })}${navbar()}</div>`;
const jailRows = [["sshd", "41 bans", "1,208 failures"], ["recidive", "12 bans", "640 failures"], ["postfix", "3 bans", "88 failures"]];
const lastBans = [["198.51.100.23", "sshd · 14:28"], ["203.0.113.88", "recidive · 14:22"], ["192.0.2.44", "sshd · 14:10"]];
const secServer = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Security · server</div><div style="font:var(--type-headline);letter-spacing:var(--track-headline);margin-top:2px">Office gateway</div><div class="caption" style="margin-top:2px">gw.office.example · fail2zig 0.4.13</div></div><div class="dash" style="padding-top:12px"><div class="dash-hero"><span class="dash-fig">41</span><div class="caption">bans this hour<br>88 in the last 24 hours</div></div><div role="img" aria-label="Bans by hour over the last 24 hours, rising to 41 this hour">${hourBars(serverBans[2][1], { max: 41 })}</div><div class="dash-axis"><span>15:00</span><span>21:00</span><span>03:00</span><span>09:00</span><span>now</span></div></div><div class="eyebrow secsec">Jails</div>${jailRows.map(([j, bans, fails]) => `<div class="jailrow"><div class="grow"><div>${j}</div><div class="caption">${fails}</div></div><span class="n"><b>${bans.split(" ")[0]}</b> ${bans.split(" ")[1]}</span></div>`).join("")}<div class="eyebrow secsec">Last bans</div>${lastBans.map(([addr, meta]) => `<div class="hostrow"><div class="grow"><div>${addr}</div><div class="caption">${meta}</div></div><span class="rule">Unban</span></div>`).join("")}<div class="secrow" style="margin-top:10px"><span class="sq" style="background:${SEC}">${icon("check", 20)}</span><div class="grow"><div>Storage healthy</div><div class="caption">checked 2 min ago, over SSH</div></div></div>${navbar()}</div>`;
const secRadios = () => `<div class="screen">${statusBar()}${secHead(4)}<div class="eyebrow secsec">Events</div><div class="col" style="gap:6px;padding:0 16px">${notification({ kind: SEC, i: "bluetooth", title: "An unknown device asked to pair 3 times", sub: "14:02 · Refused; Bluetooth stays hidden for an hour." })}${notification({ kind: SEC, i: "wifi", title: "Another access point is calling itself Home", sub: "11:40 · Kept to the real one; the copy will not be joined." })}${notification({ kind: SEC, i: "phone", title: "The modem fell back to 2G for 4 minutes", sub: "Yesterday · Mobile data paused until 4G came back." })}</div>${navbar()}</div>`;
const profileRows = [
  ["Everyday", "The apps you open all day and Start as it is. Cobalt.", [["#60a917", "phone"], ["#0050ef", "globe"], ["#00aba9", "message"], ["#fa6800", "camera"], ["#f0a30a", "folder"]], false],
  ["Creative", "Camera, Photos, Music, Notes and the Workshop up front, Start laid out for making. Palette.", [["#fa6800", "camera"], ["#008a00", "image"], ["#d80073", "music"], ["#6a00ff", "notes"], ["#4d5b70", "wrench"]], false],
  ["Security", "Mustache with Security's line on the home; outbound requests ask before they leave. Cobalt.", [[SEC, "shield"], ["#0050ef", "globe"], ["#0b0e14", "terminal"], ["#f0a30a", "folder"]], true],
];
const profileRow = ([name, desc, apps, on]) => `<div class="bigrow"><div class="grow"><div class="nm">${name}</div><div class="caption" style="margin-top:2px">${desc}</div><div class="pfapps">${apps.map(([c, i]) => `<span style="background:${c}">${icon(i, 16)}</span>`).join("")}</div></div><span class="radio${on ? " on" : ""}"></span></div>`;
const secProfiles = () => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div style="font:var(--type-headline);letter-spacing:var(--track-headline);margin-top:2px">profile</div></div><div class="caption" style="padding:10px 16px 14px">A profile is a set of apps, a Start, a theme and what asks first. Switching keeps every file.</div><div style="padding:0 16px">${profileRows.map(profileRow).join("")}</div><div style="flex:1"></div>${navbar()}</div>`;
// On the Mustache home, Security is a line like the others; when something needs the person it grows
// into a block, as the music line does, and comes last, nearest the thumb: what needs them, the
// day's counts, and the day so far by hour in the ink.
const muSecBlock = `<div class="mu-song">Office gateway needs you</div><div class="mu-secday">41 bans this hour · 1,284 blocked today</div><div class="mu-secbars">${hourBars(blockedByHour, { w: 230, h: 22 })}</div>`;
// HomeMustache as it is, its lines and its apps, with Security's line added last; every line is a door.
const mhLinesSecurity = [...mhLines, ["Security", muSecBlock]];
const mhHomeSecurity = mhHome("square", "", false, mhLinesSecurity);
const secSiteControls = `<div class="ctl"><span class="ey">Theme</span><div class="sws">${themeOrder.map((id) => `<span${id === "cobalt" ? ' class="on"' : ""} style="background:${seeds[id].ground};color:${seeds[id].ink}" title="${seeds[id].name}">Aa</span>`).join("")}</div><span class="ey" style="margin-top:6px">Layout</span><div class="segs"><span class="on">Mustache</span><span>Metro</span><span class="soon">Android · soon</span></div><span class="ey" style="margin-top:6px">Profile</span><div class="segs"><span>Everyday</span><span>Creative</span><span class="on">Security</span></div></div>`;
const websiteProfilesBoard = `<div class="web secweb"><div class="pitch"><div style="font:600 11px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:#29221f">carlOS · profiles</div><div class="h1">One phone.<b>Three ways to use it.</b></div><div class="p">Everyday, Creative and Security are the same system with different apps, a different Start, a different theme and different defaults. Pick one under the phone: the phone changes as it runs, and every file stays where it was.</div></div><div class="phonebox"><div class="frame"><div class="scaledphone"><div>${themed("cobalt", mhHomeSecurity)}</div></div></div><div class="live"><i></i>Running in this tab · tap around</div>${secSiteControls}</div><div class="side"><div class="eyebrow" style="color:#29221f">Security profile</div><div class="h2">Calm by default.</div><div class="p">The Mustache home, with Security's line among the others; it grows when something needs you. Outbound requests ask before they leave. The theme is Cobalt.</div><div class="facts"><span>LAYOUT · MUSTACHE</span><span>THEME · COBALT</span><span>OUTBOUND · ASK</span><span>FILES · KEPT</span></div></div></div>`;

// Fitness (Dec 12): runs, walks and rides tracked by GPS, strength sets and rests, the day's steps,
// and heart rate from a Bluetooth strap as zones. The system runs a session, so it is on the home and
// the lock with Pause and Lap that act without unlocking; the app keeps the history. Its red is its
// mark, the recording dot on a live workout and the current heart zone. Drawn in Cobalt, the
// Mustache look's theme.
const fitGlyph = (kind, size = 18) => {
  const paths = {
    run: '<circle cx="15.5" cy="4.6" r="2"/><path d="M13.4 8.6l-2.6 4.1 3.1 2 -2.1 5M13.4 8.6l3.1 1.6 2.3 2.6M10.8 12.7l-3.2 1M13.9 14.7l3.4 3"/>',
    walk: '<circle cx="12" cy="4.6" r="2"/><path d="M12 8v6M12 14l-3 6.4M12 14l3 6.4M12 10.4l-3.2 2M12 10.4l3.2 2"/>',
    ride: '<circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17l4.5-7h4l3.5 7M10.5 10H8M12.5 10l-1 5"/>',
    strength: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
    other: '<circle cx="6" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18" cy="12" r="1.3" fill="currentColor"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block">${paths[kind] ?? paths.other}</svg>`;
};
const fitMark = (size = 40) => `<span class="fitmark" style="width:${size}px;height:${size}px">${fitGlyph("run", Math.round(size * 0.5))}</span>`;
// A primary action in the theme's primary, like the rest of the system.
const fitButton = (text, i) => button(text, { icon: i, primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"');
// The shell's touch command bar, as every app's.
const fitBar = (cmds, primary = 0) => commandBar(cmds.map((c, k) => ({ ...c, primary: k === primary })), { touch: true });
const fitHead = (on) => `<div class="head"><div class="eyebrow">Fitness</div>${pivots(["today", "history", "plans"], on)}</div>`;
// The day by hour: steps, 00:00 to now (14:00), summing 6,240.
const fitSteps = [0, 0, 0, 0, 0, 0, 0, 1240, 820, 260, 120, 180, 340, 260, 3020];
const fitSessionsToday = [
  ["walk", "Walk", "08:20", "2.4 km", "31 min"],
  ["strength", "Strength", "12:30", "14 sets", "38 min"],
];
const fitSessionRow = ([k, name, when, amount, dur]) => `<div class="fitrow"><span class="g">${fitGlyph(k, 20)}</span><div class="grow"><div>${name}</div><div class="caption">${when}</div></div><span class="amt">${amount}<div class="caption">${dur}</div></span></div>`;
const fitCountRow = (name, total, adds, amounts) => `<div class="fitcount"><div class="grow"><div class="nm">${name} <span class="tot">· ${total} today</span></div><div class="caption">${adds}</div></div><div class="addr">${amounts.map((a) => `<span class="add">+${a}</span>`).join("")}</div></div>`;
const fitCounts = () => `<div class="eyebrow secsec">Counts</div>${fitCountRow("Push-ups", "40", "20 at 09:10 · 20 at 10:15", ["20", "10"])}${fitCountRow("Pull-ups", "12", "6 at 08:40 · 6 at 12:05", ["6", "5"])}<div class="fitaddrow">${icon("plus", 18)}<span>Add an exercise</span></div><div class="fitbanner"><span>Added 20 push-ups</span><span class="undo">Undo</span></div>`;
const fitnessToday = (overlay = "", counts = "") => `<div class="screen fit">${statusBar()}${fitHead(0)}<div class="dash"><div class="dash-hero"><span class="dash-fig fitnum">6,240</span><div class="caption">of 8,000 · 1,760 to go<br>32 min active</div></div><div role="img" aria-label="Steps by hour today, highest 3,020 so far this hour">${hourBars(fitSteps, { w: 358, h: 54 })}</div>${dayAxis}</div>${counts}<div class="eyebrow secsec">Today's sessions</div>${fitSessionsToday.map(fitSessionRow).join("")}<div class="grow"></div>${fitBar([{ icon: "play", text: "Start" }, { icon: "plus", text: "Add" }, { icon: "more", text: "More" }])}${overlay}${navbar()}</div>`;
const fitnessStart = () => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Fitness · start</div></div><div style="padding-top:6px">${[["run", "Run", "last used", ""], ["walk", "Walk", "", ""], ["ride", "Ride", "", ""], ["strength", "Strength", "", "Legs A · 5 exercises"], ["other", "Other", "", ""]].map(([k, w, cap, sub], i) => `<div class="fitkind${i === 0 ? " on" : ""}${sub ? " wsub" : ""}"><span class="w">${w}${sub ? `<span class="sub">${sub}</span>` : ""}</span><span class="cap">${cap}</span></div>`).join("")}</div><div class="eyebrow secsec">This run needs</div><div class="fitstate"><span class="g">${icon("pin", 20)}</span><div class="grow"><div>GPS</div><div class="caption">Location from this phone</div></div><span class="val"><b>Ready · 4 m</b></span></div><div class="fitstate"><span class="g">${icon("bluetooth", 20)}</span><div class="grow"><div>Heart strap</div><div class="caption">Bluetooth heart rate</div></div><span class="val"><b>Polar H10, 82%</b></span></div><div class="grow"></div><div style="padding:0 16px 14px">${fitButton("Start run", "play")}</div>${navbar()}</div>`;
// The route so far: a thin line, no map tiles.
const fitRoute = (h = 120) => {
  const mid = h * 0.5, foot = h * 0.8;
  return `<div class="fitroute"><svg viewBox="0 0 358 ${h}" width="358" height="${h}" fill="none" aria-label="The route so far"><path d="M28 ${foot} C 64 ${foot - 4}, 58 ${mid - 4}, 104 ${mid - 6} S 156 ${mid + 20}, 196 ${mid - 2} S 268 ${mid - 30}, 328 ${mid - 14}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="28" cy="${foot}" r="3.5" fill="currentColor"/><circle cx="328" cy="${mid - 14}" r="5" fill="currentColor"/></svg></div>`;
};
const fitZoneBar = (now = 3) => `<div class="zonebars">${[1, 2, 3, 4, 5].map((z) => `<i class="${z === now ? "on" : ""}"></i>`).join("")}</div><div class="zonelegend">${[1, 2, 3, 4, 5].map((z) => `<span class="${z === now ? "on" : ""}">Z${z}</span>`).join("")}</div>`;
const fitnessRun = ({ paused = false } = {}) => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Fitness · run</div></div><div class="runhero"><div class="t fitnum">28:41</div><div class="cap${paused ? " paused" : ""}"><i></i>${paused ? "Paused" : "Recording · GPS 4 m"}</div></div><div class="runfigs"><div class="runfig"><div class="v fitnum">5.24</div><div class="k">km</div></div><div class="runfig"><div class="v fitnum">5:28</div><div class="k">/km</div></div><div class="runfig"><div class="v fitnum">152</div><div class="k">bpm · zone 3</div></div></div>${fitZoneBar(3)}<div class="runkm" style="padding-top:36px"><div class="kl">km 6</div><div class="ktrack"><i style="width:24%"></i></div><div class="kc">240 m · 1:20 so far</div><div class="kc last">km 5 in 5:30</div></div><div class="grow"></div><div class="runbtns">${paused ? `<span class="resume">${icon("play", 20)}Resume</span><span class="end">${icon("x", 20)}Hold to end</span>` : `<span class="pause">${icon("pause", 20)}Pause</span><span class="lap">${icon("pin", 20)}Lap</span>`}</div>${navbar()}</div>`;
const fitSplits = [["1", "5:26"], ["2", "5:24", "fastest"], ["3", "5:33"], ["4", "5:28"], ["5", "5:30"], ["0.24", "1:20"]];
const fitZonesTime = [["Z1", "2:10", 130], ["Z2", "8:40", 520], ["Z3", "14:20", 860], ["Z4", "3:31", 211], ["Z5", "0:00", 0]];
const fitnessDone = () => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Fitness · run</div><div style="font:300 32px/1.1 var(--font);margin-top:2px">Wednesday afternoon run</div></div><div class="dash" style="padding-top:6px"><div class="dash-hero" style="margin-bottom:8px"><span class="dash-fig fitnum">5.24</span><div class="caption">km in 28:41 · 5:28 /km · 152 bpm average</div></div></div>${fitRoute(96)}<div class="eyebrow" style="margin:14px 16px 2px">Splits per km</div><div class="fitsplit head"><span class="km">km</span><span>time</span></div>${fitSplits.map(([km, tm, fast]) => `<div class="fitsplit"><span class="km">${km}</span><span class="fitnum">${tm}</span>${fast ? `<span class="fast">${fast}</span>` : ""}</div>`).join("")}<div class="eyebrow" style="margin:14px 16px 2px">Time in zones</div>${fitZonesTime.map(([z, t, s]) => `<div class="fitzone"><span class="l">${z}</span><span class="track"><i style="width:${Math.round((s / 1721) * 100)}%"></i></span><span class="t">${t}</span></div>`).join("")}<div class="grow"></div><div class="fitrecord">In your fitness record · Runs can read it</div>${fitBar([{ icon: "send", text: "Share" }, { icon: "notes", text: "Edit" }, { icon: "more", text: "More" }], -1)}${navbar()}</div>`;
const fitnessStrength = () => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Fitness · strength</div><div style="font:300 36px/1.1 var(--font);margin-top:2px">Squat</div><div class="caption" style="margin-top:2px">Set 4 of 5 · last week 77.5 kg × 5</div></div><div style="padding-top:10px">${[["1", "60 kg × 8"], ["2", "80 kg × 5"], ["3", "80 kg × 5"]].map(([n, wv]) => `<div class="fitset done"><span class="n">${n}</span><span class="wv">${wv}</span>${icon("check", 18)}</div>`).join("")}<div class="fitset next"><span class="n">4</span><div class="stepper"><span class="sb">−</span><span class="sv">80 kg</span><span class="sb">+</span></div><span class="times">×</span><div class="stepper reps"><span class="sb">−</span><span class="sv">5</span><span class="sb">+</span></div></div><div class="fitset planned"><span class="n">5</span><span class="wv">80 kg × 5</span></div></div><div class="fitnext"><span class="g">${fitGlyph("strength", 20)}</span><div class="grow"><div>Next · Bench press</div><div class="cap">3 sets × 8 reps · 60 kg</div></div></div><div class="grow"></div><div style="padding:0 16px 14px">${fitButton("Done set", "check")}</div>${navbar()}</div>`;
const fitnessRest = () => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Fitness · rest</div></div><div class="fitrest"><div class="big fitnum">1:12</div><div class="of">left of 2:00</div><div class="nextset"><div class="nl">Next · Squat, set 4</div><div class="nv">80 kg × 5</div></div></div><div class="grow"></div><div class="fitrestbtns"><span>+30 s</span><span>Skip</span></div>${navbar()}</div>`;
const fitHistoryRows = {
  "This week": [["run", "Run", "Wed 2 Dec", "5.24 km", "28:41"], ["walk", "Walk", "Wed 2 Dec", "2.4 km", "31 min"], ["strength", "Strength", "Wed 2 Dec", "14 sets", "38 min"], ["run", "Run", "Mon 30 Nov", "6.1 km", "33:12"], ["walk", "Walk", "Sat 28 Nov", "3.2 km", "42 min"], ["strength", "Strength", "Thu 26 Nov", "12 sets", "35 min"]],
  "Last week": [["run", "Run", "Sun 23 Nov", "8.0 km", "45:10"], ["ride", "Ride", "Fri 21 Nov", "12.4 km", "34 min"]],
};
const fitHistoryCountRow = () => `<div class="fithistcount"><span class="g">${icon("list", 20)}</span><div class="grow"><div>Counts</div><div class="caption">Wed 2 Dec</div></div><span class="amt">40 push-ups · 12 pull-ups</span></div>`;
const fitnessHistory = () => `<div class="screen fit">${statusBar()}${fitHead(1)}<div class="fitweek">3 h 28 min <small>6 workouts this week</small></div>${Object.entries(fitHistoryRows).map(([week, rows]) => `<div class="eyebrow secsec">${week}</div>${rows.map((r, i) => `${fitSessionRow(r)}${week === "This week" && i === 2 ? fitHistoryCountRow() : ""}`).join("")}`).join("")}${navbar()}</div>`;
const fitDevice = (name, sub, on) => `<div class="devrow"><span class="devicon" aria-hidden="true">${icon("bluetooth", 20)}</span><div class="grow"><div>${name}</div><div class="caption">${sub}</div></div><span class="radio${on ? " on" : ""}"></span></div>`;
const heartSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 12px)"><div class="grip"></div><div class="row" style="gap:12px;align-items:flex-start">${fitMark(36)}<div><div class="title">Fitness wants a heart rate sensor</div><div class="caption" style="margin-top:6px">Choose the device to read your heart rate from. Only the one you pick is shared with Fitness.</div></div></div><div class="eyebrow" style="margin:16px 0 2px">Nearby</div>${fitDevice("Polar H10", "Signal −58 dBm · battery 82%", true)}${fitDevice("Amazfit Bip", "Broadcasting heart rate · signal −72 dBm · battery 64%", false)}${fitDevice("Unknown device", "Signal −86 dBm · no battery reported", false)}<div class="caption" style="margin-top:8px">The strap must be worn and awake; it is read over Bluetooth LE's heart-rate profile.</div><div style="margin-top:14px">${button("Pair", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}</div></div>`;
const accessSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 12px)"><div class="grip"></div><div class="row" style="gap:12px;align-items:flex-start"><span class="k2" style="background:var(--cyan)">${glyph("pin", 20)}</span><div><div class="title">Runs wants to read your workouts</div><div class="caption" style="margin-top:6px">Runs is an app you made in the Workshop. It sees only what you allow here.</div></div></div><div style="margin-top:10px"><div class="optrow"><div><div>Workouts and routes</div><div class="caption">read only</div></div>${toggle(true)}</div><div class="optrow"><div><div>Earlier workouts</div><div class="caption">since March 2024</div></div>${toggle(false)}</div></div><div class="row" style="gap:8px;margin-top:16px">${button("Don't allow", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Allow", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div><div class="caption" style="margin-top:10px">You can change this in Settings › Privacy › Fitness.</div></div>`;
const fitnessSettings = () => `<div class="screen fit">${statusBar()}<div class="head"><div class="eyebrow">Settings · privacy</div><div style="font:300 34px/1.15 var(--font);margin-top:2px">fitness</div></div><div class="caption" style="padding:8px 16px 4px">The fitness record carlOS keeps on this phone, and the apps that may read or write it when you allow.</div><div class="eyebrow secsec">Apps with access</div><div class="setrow"><span class="k2" style="background:${FIT}">${fitGlyph("run", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Fitness</div><div class="caption">Writes workouts, routes, steps and counts</div></div><span class="t3">${icon("chevron", 18)}</span></div><div class="setrow"><span class="k2" style="background:var(--cyan)">${glyph("pin", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Runs</div><div class="caption">Reads workouts and routes</div></div><span class="t3">${icon("chevron", 18)}</span></div><div class="eyebrow secsec">Counting</div><div class="setrow"><div class="grow"><div style="font:300 20px/1.2 var(--font)">Count steps all day</div><div class="caption">From the accelerometer · about 1% a day</div></div>${toggle(true)}</div><div class="eyebrow secsec">The record</div><div class="fitdanger"><div class="grow"><div>Delete the fitness record</div><div class="caption">Removes every workout, route and step count. Apps lose their access.</div></div><span class="act">Delete</span></div>${navbar()}</div>`;
// On the Mustache home, Fitness is a line keyed Moved; during a run it grows last, as music does.
const mhLinesFitness = [mhLines[0], mhLines[1], ["Moved", "6,240 of 8,000 steps <small>· 32 min active</small>"], mhLines[2], mhLines[3], mhLines[4]];
const mhHomeFitness = mhHome("square", "", false, mhLinesFitness);
const muCountLine = `<span class="mu-count-line">6,240 steps <small>· 40 push-ups</small></span><span class="mu-count-add" role="button" aria-label="Add 20 push-ups">+20</span>`;
const mhLinesCount = [mhLines[0], mhLines[1], ["Moved", muCountLine], mhLines[4]];
const mhHomeCount = mhHome("square", "", false, mhLinesCount);
const muWorkout = (split = false) => `<div class="mu-song">Run <small>· 5.24 km</small></div><div class="mu-worktime fitnum">28:41<small>5:28 /km · 152 bpm · zone 3</small></div><div class="mu-wbtns"><span>${icon("pause", 20)}Pause</span><span>${icon("pin", 20)}Lap</span></div>`;
const mhLinesWorkout = [mhLines[0], mhLines[1], mhLines[2], mhLines[4], ["Running", muWorkout()]];
const mhHomeWorkout = mhHome("square", "", false, mhLinesWorkout);
const muRowsWorkout = [["Messages", "Ana, João <small>· 3 new</small>"], ["Next", "Book the flat <small>· 14:00</small>"], ["Running", muWorkout(true)]];
const lockWorkout = muScreen({ rows: muRowsWorkout });

// Bluetooth (Dec 13): the system's radio as the person meets it: the switch and the name others see,
// the paired devices and their sheet, Add a device's scan with the agent's passkey or PIN, and Web
// Bluetooth's picker for an app. Drawn in Cobalt, the Mustache look's theme. A device is marked by
// its kind's nearest icon in the ink (the shell's own marks are not on the canvas); the accent is
// the one action a screen asks for.
const btKindIcon = { headset: "volume", speaker: "volume", keyboard: "keypad", mouse: "square", watch: "clock", heart: "heart", phone: "phone", computer: "square", other: "bluetooth" };
const btIcon = (kind, size = 22) => icon(btKindIcon[kind] ?? "bluetooth", size);
const btMark = (kind) => `<span class="btmark">${btIcon(kind)}</span>`;
const btDeviceRow = (kind, title, sub, end = "") => `<div class="setrow">${btMark(kind)}<div class="grow"><div style="font:300 20px/1.2 var(--font)">${title}</div><div class="caption">${sub}</div></div>${end}</div>`;
const btChevron = `<span class="t3">${icon("chevron", 18)}</span>`;
const btFoundRow = (kind, title, sub) => `<div class="devrow"><span class="devicon">${btIcon(kind, 20)}</span><div class="grow"><div>${title}</div><div class="caption">${sub}</div></div><span class="act">Pair</span></div>`;
const btSettings = (overlay = "") => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div style="font:300 34px/1.15 var(--font);margin-top:2px">bluetooth</div></div><div style="padding-top:8px"><div class="setrow"><span class="k2" style="background:var(--cobalt)">${icon("bluetooth", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Bluetooth</div><div class="caption">On</div></div>${toggle(true)}</div><div class="setrow"><div class="grow"><div style="font:300 20px/1.2 var(--font)">Visible as carlos</div><div class="caption">The name other devices see when they look for this phone.</div></div><span class="field" style="width:112px;flex:none"><span class="v">carlos</span></span></div></div><div class="eyebrow secsec">My devices</div>${btDeviceRow("headset", "Sony WH-1000XM4", "Headset · Connected · Battery 80%", btChevron)}${btDeviceRow("keyboard", "Keychron K2", "Keyboard · Not connected", btChevron)}${btDeviceRow("heart", "Polar H10", "Heart rate sensor · Used by Fitness", btChevron)}<div class="grow"></div><div class="setrow" style="margin-top:4px"><span class="k2" style="background:var(--accent);color:var(--ground)">${icon("plus", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Add a device</div><div class="caption">Look for a headset, a speaker, a keyboard or a watch nearby.</div></div><span class="t2">Look</span></div>${overlay}${navbar()}</div>`;
const btPaired = `${btDeviceRow("headset", "Sony WH-1000XM4", "Headset · Connected · Battery 80%")}${btDeviceRow("keyboard", "Keychron K2", "Keyboard · Not connected")}${btDeviceRow("heart", "Polar H10", "Heart rate sensor · Used by Fitness")}`;
const btFound = [["speaker", "JBL Flip 6", "Speaker · signal −52 dBm"], ["watch", "Galaxy Watch", "Watch · signal −67 dBm"], ["other", "Unnamed device", "Device · ends 2B:7E · signal −80 dBm"]];
const btFoundPin = [["speaker", "JBL Flip 6", "Speaker · signal −52 dBm"], ["other", "Car audio", "Device · signal −61 dBm"], ["other", "Unnamed device", "Device · ends 2B:7E · signal −80 dBm"]];
const btAdd = (found, overlay = "") => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings · bluetooth</div><div style="font:300 32px/1.15 var(--font);margin-top:2px">add a device</div></div><div class="eyebrow secsec">My devices</div>${btPaired}<div class="eyebrow secsec">Nearby</div>${found.map(([kind, name, sub]) => btFoundRow(kind, name, sub)).join("")}<div class="btlooking">${icon("bluetooth", 18)}<span>Looking…</span></div><div class="setrow"><div class="grow"><div style="font:300 20px/1.2 var(--font)">Stop looking</div><div class="caption">Close the list and stop the scan.</div></div><span class="t2">Done</span></div>${overlay}${navbar()}</div>`;
const btPairSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Pair with JBL Flip 6?</div><div class="caption" style="margin-top:6px">Does it show this number?</div><div class="btpasskey">123456</div><div class="caption">Check that the other device shows the same number before you answer.</div><div class="row" style="gap:8px;margin-top:18px">${button("No", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Yes", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;
const btPinSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Pair with Car audio?</div><div class="caption" style="margin:6px 0 12px">Type the PIN the other device shows.</div>${field({ icon: "lock", value: "0000", touch: true })}<div class="caption" style="margin-top:8px">Many cars and headsets use 0000.</div><div class="row" style="gap:8px;margin-top:18px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Pair", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;
const btDeviceSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Sony WH-1000XM4</div><div class="caption" style="margin-top:6px">Headset · Connected · Battery 80%</div><div class="caption" style="margin-top:10px">Sound plays through the headset while it is connected.</div><div class="row" style="gap:8px;margin-top:18px">${button("Forget", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Disconnect", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div><div class="caption" style="margin-top:10px">Forget removes it from this phone; the headset will need to be paired again to connect.</div></div>`;
const btScaleScreen = (overlay = "") => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Kitchen Scale</div><div style="font:300 40px/1.1 var(--font);margin-top:2px">0 g</div></div><div class="caption" style="padding:4px 16px 10px">No scale connected.</div><div style="padding:6px 16px 12px">${button("Connect a scale", { icon: "bluetooth", primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}</div><div class="note2">Kitchen Scale is an app you made in the Workshop. A device is shared with it only when you pick one.</div>${overlay}${navbar()}</div>`;
const btPickerSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="row" style="gap:12px;align-items:flex-start"><span class="btmark" style="background:var(--accent);color:#fff">${icon("wrench", 20)}</span><div><div class="title">Kitchen Scale wants a Bluetooth device</div><div class="caption" style="margin-top:6px">Pick the device the app may use.</div></div></div><div class="eyebrow" style="margin:16px 0 2px">Nearby</div>${fitDevice("Acaia Pearl", "Scale · signal −54 dBm", true)}${fitDevice("Mi Smart Scale 2", "Scale · signal −71 dBm", false)}${fitDevice("Unnamed device", "Device · ends 9C:1E · signal −83 dBm", false)}<div class="caption" style="margin-top:8px">Only the device you pick is shared with Kitchen Scale.</div><div class="row" style="margin-top:14px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;

// The hotspot (Dec 16): Settings › hotspot, sharing the mobile data over Wi-Fi. Name and password
// sit under the switch whether it is on or off; who is connected only while it is on.
const hsQr = () => {
  const n = 25;
  let seed = 7;
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const finder = (x, y) => x < 7 && y < 7;
  const inFinder = (x, y) => finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
  const ring = (x, y) => { const fx = x < 7 ? x : n - 1 - x; const fy = y < 7 ? y : n - 1 - y; return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4); };
  let cells = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const on = inFinder(x, y) ? ring(x, y) : (x === 7 || y === 7 || (x === n - 8 && y < 8) || (y === n - 8 && x < 8)) ? false : next() > 0.52;
    if (on) cells += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
  }
  return `<svg class="hsqr" viewBox="0 0 ${n} ${n}" fill="#111" shape-rendering="crispEdges" aria-label="The code to join Alan's carlOS">${cells}</svg>`;
};
const hsRow = (title, sub, end = "") => `<div class="setrow"><div class="grow"><div style="font:300 20px/1.2 var(--font)">${title}</div><div class="caption">${sub}</div></div>${end}</div>`;
const hsDevices = [["phone", "Ana's iPhone", "214 MB · joined at 14:05"], ["computer", "ThinkPad-X1", "96 MB · joined at 14:21"]];
const hsSettings = ({ on = true, devices = hsDevices, nodata = false, overlay = "" } = {}) => {
  const state = nodata ? "Needs mobile data" : !on ? "Off" : devices.length === 0 ? "On · sharing Claro 4G · nobody yet" : `On · sharing Claro 4G · ${devices.length} devices`;
  const sw = `<div class="setrow"><span class="k2" style="background:var(--cobalt)">${icon("hotspot", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Hotspot</div><div class="caption">${state}</div></div><span class="${nodata ? "hsoff" : ""}">${toggle(on && !nodata)}</span></div>`;
  const name = hsRow("Name", "What other devices see in their Wi-Fi list.", `<span class="field" style="width:132px;flex:none"><span class="v">Alan's carlOS</span></span>`);
  const pass = hsRow("Password", "WPA2 · 8 characters or more", `<span class="val"><b>••••••••••</b></span><span class="t2" style="margin-left:12px">Change</span>`);
  const list = !on || nodata ? "" : devices.length === 0
    ? `<div class="eyebrow secsec">Connected</div><div class="btlooking">${icon("hotspot", 18)}<span>Nobody yet. Another phone can join from the code below.</span></div>`
    : `<div class="eyebrow secsec">Connected</div>${devices.map(([kind, title, sub]) => btDeviceRow(kind, title, sub)).join("")}`;
  const idle = hsRow("Turn off on its own", "After 10 minutes with nobody connected.", toggle(true));
  const below = nodata
    ? `<div class="note2">Mobile data is off, so there is nothing to share yet. Wi-Fi stays as it is until the hotspot starts.</div><div style="padding:14px 16px 0">${button("Turn on mobile data", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}</div>`
    : !on ? `<div class="note2">Shares this phone's mobile data with a laptop or another phone over Wi-Fi. While it is on, this phone leaves Home-5G and uses mobile data itself.</div>` : "";
  const share = on && !nodata ? `<div class="setrow" style="margin-top:4px"><span class="k2" style="background:var(--accent);color:var(--ground)">${icon("qr", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Share the hotspot</div><div class="caption">A code the other phone's camera reads to join.</div></div><span class="t2">Show</span></div>` : "";
  return `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div style="font:300 34px/1.15 var(--font);margin-top:2px">hotspot</div></div><div style="padding-top:8px">${sw}${name}${pass}${idle}</div>${below}${list}<div class="grow"></div>${share}${overlay}${navbar()}</div>`;
};
const hsShareSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Join Alan's carlOS</div><div class="caption" style="margin-top:6px">Point the other phone's camera at the code.</div>${hsQr()}<div class="hsjoin"><span>Name</span><b>Alan's carlOS</b><span>Password</span><b>lisbon-orange-42</b></div><div class="caption" style="margin-top:12px">On a laptop, pick Alan's carlOS in its Wi-Fi list and type the password.</div><div class="row" style="margin-top:16px">${button("Done", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;
const hsPasswordSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Change the password</div><div class="caption" style="margin:6px 0 12px">8 characters or more.</div>${field({ icon: "lock", value: "lisbon-orange-42", touch: true })}<div style="margin-top:10px">${button("Make one up", { icon: "reload", flat: true, touch: true })}</div><div class="caption" style="margin-top:10px">Ana's iPhone and ThinkPad-X1 are disconnected and join again with the new one.</div><div class="row" style="gap:8px;margin-top:18px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Save", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;
const hsQuick = () => qxOver(mhHome("square"), qxPanes().replace(qxTile("wifi", "Wi-Fi", "Home-5G", true), qxTile("wifi", "Wi-Fi", "Off while sharing", false)).replace(qxTile("sun", "Night light", "At 21:00", false), qxTile("hotspot", "Hotspot", "2 devices", true)));

// Studio, webcam and editor (Dec 13): Studio mixes the screen, the webcam, code and images and
// records the mix; the Webcam is Camera's video mode; the Editor trims, captions and exports the
// take. The stage comes first and the controls stay within the thumb's reach; Record is the only red.
const stMic = (live = false) => `<div class="bars">${[7, 12, 19, 15, 10, 17, 8].map((h, i) => `<i class="${live || i < 4 ? "on" : ""}" style="height:${h}px"></i>`).join("")}</div>`;
const studioStage = `<div class="st-stage"><div class="st-demo"><div class="st-nav"><span class="st-brand">css</span><span class="st-tab on">For you</span><span class="st-tab">Following</span><span class="st-tab">Popular</span></div><div class="st-hud">Dead zones: 0 of 272 px</div><div class="st-canvas"><div class="st-feed"><div class="st-feedh">Modern CSS in 2026</div><div class="st-feedc">Grid, container queries and subgrid.</div></div><div class="st-pip"></div><div class="st-code"><span class="p">nav</span> { display: <span class="k">grid</span>; gap: <span class="k">.5rem</span>; }
<span class="p">@container</span> (width &gt; 30rem) {
  .feed { columns: <span class="k">2</span>; }
}
<span class="p">:focus-visible</span> { outline: <span class="k">2px</span> solid; }</div></div></div><span class="st-chip">${icon("camera", 13)}Code + camera</span></div>`;
const studioScenes = `<div class="st-scenes"><span class="st-scene">Full</span><span class="st-scene">PiP</span><span class="st-scene on">Code</span></div>`;
const studioSources = `<div class="st-sources"><span class="st-src">${icon("gridview", 15)}Screen</span><span class="st-src">${icon("camera", 15)}Webcam</span><span class="st-src">${icon("terminal", 15)}Code</span><span class="st-src">${icon("star", 15)}Logo</span></div>`;
const studioRecord = `<div class="st-foot"><span class="st-record" role="button" aria-label="Record"><i></i></span><div class="st-meta"><span class="st-timer">00:00</span><span class="caption">Videos</span></div><div class="st-mic">${stMic(false)}<span class="lb">Mic</span></div></div>`;
const studioRecording = `<div class="st-foot"><span class="st-stop" role="button" aria-label="Stop recording"><i></i></span><span class="st-pause" role="button" aria-label="Pause recording">${icon("pause", 24)}</span><div class="st-meta"><span class="st-timer">04:12</span><span class="caption">Recording to Videos</span></div><div class="st-mic">${stMic(true)}<span class="lb">Mic live</span></div></div>`;
const studioScreen = ({ recording = false } = {}) => `<div class="screen">${statusBar()}${recording ? `<div class="st-recbar"><span class="dot"></span><span class="rec">REC</span><span class="time">04:12</span></div>` : ""}<div class="head"><div class="eyebrow">Studio</div><div class="st-title">studio</div></div>${studioStage}${studioScenes}${studioSources}${recording ? studioRecording : studioRecord}${navbar()}</div>`;

const webcamScreen = ({ recording = false } = {}) => `<div class="screen nobar" style="padding-bottom:0"><div class="cam" style="background-image:url(../assets/wallpaper-dawn.png)"></div>${statusBar({ style: "background:transparent;color:#fff" })}<div class="camtop${recording ? "" : " wbcol"}"${recording ? ' style="padding-top:10px"' : ""}>${recording ? `<div class="wbrecbar"><i></i>REC 00:12</div>` : `<span class="camchip">${icon("camera", 14)}Front camera · 1080p</span><div class="wbuse"><span class="wbuseact">${icon("camera", 14)}Use in Studio</span><span class="wbusehint">Studio can use this camera as a source</span></div>`}</div>${recording ? `<div class="wbtoast">Saved to Videos</div>` : ""}<div class="wbmode"><span>Photo</span><span class="on">Video</span></div><div class="wbband"><span class="lastshot wbclip" style="background-image:url(../assets/wallpaper-dawn.png)"><span class="pl">${icon("play", 18)}</span></span>${recording ? `<span class="wbstop" role="button" aria-label="Stop recording"><i></i></span>` : `<span class="wbrec" role="button" aria-label="Record video"><i></i></span>`}<span class="wbright"><span class="camside" aria-label="Microphone">${icon("mic", 24)}</span><span class="camside" aria-label="Switch camera">${icon("reload", 24)}</span></span></div>${navbar()}</div>`;

const exWave = [5, 9, 14, 8, 18, 11, 6, 15, 20, 10, 7, 13, 19, 9, 6, 12, 16, 8, 14, 20, 11, 7, 15, 9, 18, 6, 12, 17, 10, 8, 14, 19, 7, 11, 16, 9, 13, 6, 10, 15];
const editorPreview = `<div class="ex-preview"><span class="ex-playbig"><i>${icon("play", 28)}</i></span></div>`;
const editorTransport = `<div class="ex-transport"><span class="ex-tbtn" aria-label="Back 10 seconds">${icon("prev", 20)}</span><span class="ex-tplay" aria-label="Play">${icon("play", 24)}</span><span class="ex-tbtn" aria-label="Forward 10 seconds">${icon("next", 20)}</span><span class="ex-time"><b>0:12</b> / 0:53</span></div>`;
const editorTimeline = `<div class="ex-tl"><div class="ex-caps"><span class="ex-cap" style="left:4%;width:23%">The cascade</span><span class="ex-cap" style="left:28%;width:35%">Container queries</span><span class="ex-cap" style="left:64%;width:25%">Subgrid</span></div><div class="ex-strip">${Array.from({ length: 7 }, () => "<span></span>").join("")}</div><div class="ex-wave">${exWave.map((h) => `<i style="height:${h}px"></i>`).join("")}</div><span class="ex-trim is-start"></span><span class="ex-trim is-end"></span><span class="ex-playhead" style="left:23%"></span></div>`;
const editorScreen = (overlay = "") => `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Editor</div><div class="st-title">editor</div></div>${editorPreview}${editorTransport}${editorTimeline}<div class="grow"></div>${commandBar([{ icon: "x", text: "Cut" }, { icon: "notes", text: "Caption" }, { icon: "music", text: "Music" }, { icon: "send", text: "Export", primary: true }], { touch: true })}${overlay}${navbar()}</div>`;
const editorExportSheet = `<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px)"><div class="grip"></div><div class="title">Export</div><div class="caption" style="margin:6px 0 12px">The cut, with captions and music.</div><div class="ex-ratios"><span class="ex-ratio on"><i class="r916"></i>9:16<small>Shorts</small></span><span class="ex-ratio"><i class="r11"></i>1:1<small>Post</small></span><span class="ex-ratio"><i class="r169"></i>16:9<small>Landscape</small></span></div><div class="ex-size"><div class="grow"><div>1080p</div><div class="caption">1080 × 1920 · 0:53</div></div>${icon("chevron", 18)}</div><div class="row" style="gap:8px;margin-top:16px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Export", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>`;

// The feed (Dec 13, docs/feed.md): Today, the work Carlos got ready while the phone charged. Each
// card is a piece of work already prepared (a reply drafted, a clash with its fix, a call with its
// voice message written out, a long chat read for you) that the person finishes in a tap or two;
// nothing leaves the phone or changes until they do. What is going on now (a run, a song) stays in
// the lock's and the home's glance; what was finished is Done. Drawn in Cobalt, the Mustache look.
const fdActs = (acts) => `<div class="fd-acts">${acts.map(([label, kind = "", ic = ""]) => `<span class="${kind}">${ic ? icon(ic, 18) : ""}${label}</span>`).join("")}</div>`;
const fdList = (items) => `<dl class="mu-glance">${items.map(([key, value]) => `<dt>${key}</dt><dd class="fd-item">${value}</dd>`).join("")}</dl>`;
const fdDate = `<div class="mu-date">Thursday · 3 December</div>`;
const fdHead = (lede, on = 0) => `${fdDate}<div class="mh-hi">Good morning, Alan</div><div class="fd-lede">${lede}</div>${pivots(["all", "messages", "calendar", "done"], on, 'style="margin-top:14px"')}`;
const fdAna = (acts = fdActs([["Send", "p", "send"], ["Edit"]])) => `<div class="fd-t">Ana asks if Thursday still works <small>· 22:41</small></div><div class="fd-why">She has been waiting on you since last night.</div><div class="fd-draft">Hi Ana, yes, 09:00 works. I’ll bring the signed contract and both sets of keys.</div>${acts}`;
const fdClash = (acts = fdActs([["Accept", "", "check"], ["Other times"]])) => `<div class="fd-t">The handover clashes with the dentist</div><div class="fd-x">Flat handover 09:00–10:00, Dr. Lima 09:30. Dr. Lima has Friday 09:30 free.</div><div class="fd-draft">Move the dentist to Friday 09:30 and let the clinic know.</div>${acts}`;
const fdBruno = `<div class="fd-t">Bruno called twice <small>· 22:10</small></div><div class="fd-draft">“Call me when you’re up, it’s about the car on Saturday.”</div>${fdActs([["Call back", "", "phone"], ["Message"]])}`;
const fdCondo = `<div class="fd-t">Condomínio <small>· 38 messages</small></div><div class="fd-x">The water is off today from 9 to 12 for the pump. Nothing for you to do.</div>${fdActs([["Got it", "q"]])}`;
const fdDone = (text, when) => `<div class="fd-t">${text} <small>· ${when}</small></div>`;
const fdScreen = (inner, { time = "07:12", keys = false } = {}) => themed("cobalt", `<div class="screen mu mh fd">${statusBar({ time })}<div class="mh-face">${inner}</div>${keys ? `${keyboard}${navbar({ keyboard: true })}` : navbar()}</div>`);
const fdToday = fdScreen(`${fdHead("Carlos got <b>5 things</b> ready while the phone charged.")}${fdList([["Mail", fdAna()], ["Calendar", fdClash()], ["Phone", fdBruno]])}`);
const fdFinish = fdScreen(`${fdHead("<b>4 things</b> left.")}${fdList([
  ["Calendar", `<div class="fd-t">Dentist moved to Friday 09:30</div><div class="fd-x">The clinic was told.</div>${fdActs([["Undo", "q"]])}`],
  ["Mail", fdAna(`<div class="fd-sending"><span>Sending to Ana…</span><b>Undo</b></div><div class="fd-drain"><i></i></div>`)],
])}`);
const fdTask = `<div class="fd-t">Book the flat <small>· 14:00</small></div><div class="fd-x">Due today · 3 of 7 things for the move done.</div>${fdActs([["Mark as done", "q", "check"]])}`;
const fdRest = fdScreen(`${fdList([["Phone", fdBruno], ["Messages", fdCondo], ["Tasks", fdTask]])}<div class="fd-end">That’s everything for now.</div><div class="fd-why" style="margin-top:8px;font-size:15px">Overnight Carlos read 41 mails, 6 chats and 2 calendars on this phone, from 23:40 to 06:10 while it charged. Nothing was sent or changed without you.</div>`);
const fdDoneList = fdScreen(`${fdHead("You’re done for now. Carlos keeps an eye out.", 3)}${fdList([
  ["Mail", fdDone("Replied to Ana", "07:14")],
  ["Calendar", `${fdDone("Dentist moved to Friday 09:30", "07:13")}${fdActs([["Undo", "q"]])}`],
  ["Phone", fdDone("Called Bruno back · 4 min", "07:20")],
  ["Messages", fdDone("Condomínio read", "07:21")],
  ["Tasks", fdDone("Booked the flat", "14:05")],
])}<div class="fd-x" style="margin-top:22px">Done keeps today’s finished work, yours and Carlos’s, with Undo while it can still be undone.</div>`);
const fdNight = themed("cobalt", muScreen({ rows: [["Charging", "92% <small>· full by 02:40</small>"], ["Carlos", "Reading mail <small>· 23 of 41</small>"], ["Alarm", "07:00"]], cls: "fd-night" }).replace(/<div class="mu-clock"><span>14<\/span><span>32<\/span><\/div>/, '<div class="mu-clock"><span>02</span><span>14</span></div>').replace("Wednesday · 2 December", "Thursday · 3 December"));
const fdLock = themed("cobalt", muScreen({ rows: [["Ready", "5 things <small>· mail, calendar, a call, a task</small>"], ["Next", "Flat handover <small>· 09:00</small>"], ["Weather", "24° clear <small>· Rio</small>"]] }).replace(/<div class="mu-clock"><span>14<\/span><span>32<\/span><\/div>/, '<div class="mu-clock"><span>07</span><span>12</span></div>').replace("Wednesday · 2 December", "Thursday · 3 December"));
const fdHomeLines = [["Ready", `<span class="mu-count-line">Carlos got 5 things ready</span><span class="mu-count-add">Open</span>`], ["Next", "Flat handover <small>· 09:00</small>"], ["Weather", "24° clear <small>· Rio</small>"]];
const fdHome = themed("cobalt", mhHome("square", "", false, fdHomeLines).replace("Wednesday · 2 December", "Thursday · 3 December").replace("Good afternoon, Alan", "Good morning, Alan"));

// Quick settings, proposals (Dec 14): the same panel drawn as glass over what was open, three ways.
const qxOver = (screen, overlay) => screen.replace(/<\/div>$/, `${overlay}</div>`);
const qxTile = (i, name, state, on) => `<div class="qx-tile${on ? " on" : ""}">${icon(i, 22)}<div><b>${name}</b><small>${state}</small></div></div>`;
const qxTiles = `<div class="qx-tiles">${qxTile("wifi", "Wi-Fi", "Home-5G", true)}${qxTile("phone", "Mobile data", "Claro · 4G", true)}${qxTile("bluetooth", "Bluetooth", "Buds Pro · 80%", true)}${qxTile("moon", "Do not disturb", "Off", false)}${qxTile("shield", "Blocking", "1,284 today", true)}${qxTile("sun", "Night light", "At 21:00", false)}</div>`;
const qxTrack = (i, pct) => `<div class="qx-track"><i style="width:${pct}%"></i>${icon(i, 20)}<span>${pct}%</span></div>`;
const qxNotes = [
  { c: "var(--teal)", i: "message", t: "Ana", s: "Are we still on for coffee at 4?", at: "14:20" },
  { c: "#128c4a", i: "message", t: "WhatsApp · 3 new", s: "Mãe: Chego às 6, deixa a porta aberta", at: "13:58" },
  { c: "var(--crimson)", i: "tasks", t: "Book the flat at 14:00", s: "Lisbon trip · 3 of 7 done", at: "13:30" },
  { c: "#5b6577", i: "download", t: "System update ready", s: "Restart to install 20261214", at: "09:12" },
];
const qxNote = (n) => `<div class="qx-note"><span class="sq" style="background:${n.c}">${icon(n.i, 18)}</span><div><b>${n.t}</b><small>${n.s}</small></div><time>${n.at}</time></div>`;
const qxPanes = (cls = "") => `<div class="qx ${cls}">${statusBar()}<div class="qx-in"><div class="qx-top"><div><div class="mu-date">Wednesday · 2 December</div><div class="qx-clock">14:32</div></div><div class="qx-acts"><span class="qx-act">${icon("settings", 20)}</span><span class="qx-act">${icon("power", 20)}</span></div></div>${qxTiles}${qxTrack("sun", 70)}${qxTrack("volume", 45)}<div class="qx-row"><span class="mu-date">Notifications</span><span>Clear all</span></div>${qxNotes.slice(0, 3).map(qxNote).join("")}</div>${navbar()}</div>`;
const qxLine = (key, value, on) => `<dt>${key}</dt><dd${on === false ? ' class="off"' : ""}>${value}</dd>${on === undefined ? "<span></span>" : `<span class="sw${on ? "" : " off"}"></span>`}`;
const qxThin = (key, pct) => `<dt>${key}</dt><dd><span class="thin"><i style="width:${pct}%"></i></span></dd><span style="font:400 13px/1 var(--font);color:var(--qx-dim)">${pct}</span>`;
const qxLines = `<div class="qx lines">${statusBar()}<div class="qx-in"><div class="qx-head"><div class="mu-date">Wednesday · 2 December</div><div class="qx-clock">14:32<small>82% · 9 h left</small></div></div><div class="qx-slab"><dl class="qx-dl">${qxLine("Wi-Fi", "Home-5G <small>· strong</small>", true)}${qxLine("Mobile", "Claro <small>· 4G · 2.1 GB this month</small>", true)}${qxLine("Bluetooth", "Buds Pro <small>· 80%</small>", true)}${qxLine("Airplane", "Off", false)}</dl></div><div class="qx-slab"><div class="qx-words"><span class="on">Blocking</span><span>Quiet</span><span>Night light</span><span class="on">Rotation</span><span>Hotspot</span><span>Location</span></div></div><div class="qx-slab"><dl class="qx-dl">${qxThin("Light", 70)}${qxThin("Sound", 45)}</dl></div><div class="qx-slab"><dl class="qx-dl">${qxLine("Ana", "Are we still on for coffee at 4?")}${qxLine("WhatsApp", "Mãe <small>· Chego às 6 · 3 new</small>")}${qxLine("Next", "Book the flat <small>· 14:00</small>")}${qxLine("Update", "Restart to install <small>· 20261214</small>")}</dl></div><div class="qx-foot"><span>${icon("settings", 18)}All settings</span><span>${icon("power", 18)}Power</span><span style="margin-left:auto;color:var(--qx-dim)">Clear</span></div></div>${navbar()}</div>`;
const qxHalf = `<div class="qx half">${statusBar()}<div class="qx-in"><div class="qx-icons">${[["wifi", true], ["phone", true], ["bluetooth", true], ["moon", false], ["shield", true], ["sun", false]].map(([i, on]) => `<span${on ? ' class="on"' : ""}>${icon(i, 22)}</span>`).join("")}</div>${qxTrack("sun", 70)}${qxNotes.slice(0, 2).map(qxNote).join("")}<div class="qx-more">2 more · pull again for everything</div><div class="qx-grip"></div></div></div>`;
// The calendar (Dec 14, docs/calendar.md): free time is the subject, not the gaps between boxes.
// The day lists what happens in the glance's grammar, names each free stretch with Keep it (Carlos
// turns invitations away from it), says when to leave for what is elsewhere, and shows a clash
// where it happens with its fix. Weeks draw every day as a bar of its busy hours, 08 to 20.
const calHead = (on, title = "thursday 3") => `<div class="mu-date">Calendar · December</div><div class="mh-hi">${title}</div>${pivots(["day", "weeks"], on, 'style="margin-top:12px"')}`;
const calEv = (t, sub) => `<div class="cal-ev"><div class="t">${t}</div>${sub ? `<div class="s">${sub}</div>` : ""}</div>`;
const calFree = (text, keep = true) => `<div class="cal-free"><span>${text}</span>${keep ? '<span class="keep">Keep it</span>' : ""}</div>`;
const calRow = (time, body) => `<dt>${time}</dt><dd>${body}</dd>`;
const calClash = `<div class="cal-clash">${calEv("Flat handover", "09:00–10:00 · Rua Farme 12 · Ana")}${calEv("Dr. Lima", "09:30 · dentist")}</div><div class="cal-fix"><div class="fd-why">They overlap from 09:30. Dr. Lima has Friday 09:30 free.</div><div class="fd-draft">Move the dentist to Friday 09:30 and let the clinic know.</div>${fdActs([["Move it", "p", "check"], ["Other times"]])}</div>`;
const calDayRows = (clash = true) => [
  calRow("08:25", `<div class="cal-leave">${icon("pin", 16)}<span>Leave for the handover · 25 min by bus</span></div>`),
  calRow("09:00", clash ? calClash : calEv("Flat handover", "09:00–10:00 · Rua Farme 12 · Ana")),
  calRow("10:00", calFree("Free · 2½ h")),
  `<div class="cal-now"><span>11:20</span><i></i></div>`,
  calRow("12:30", calEv("Lunch with Bruno", "Zazá Bistrô · 1 h")),
  calRow("13:30", calFree("Free · 1½ h", false)),
  calRow("15:00", calEv("Call with the estate agent", "30 min · phone")),
  calRow("15:30", calFree("Free until 19:30")),
  calRow("19:30", calEv("Pilates", "Studio Ipanema · 1 h")),
].join("");
const calScreen = (inner, { time = "11:20", keys = false, overlay = "" } = {}) => themed("cobalt", `<div class="screen mu mh fd">${statusBar({ time })}<div class="mh-face">${inner}</div>${overlay}${keys ? `${keyboard}${navbar({ keyboard: true })}` : navbar()}</div>`);
const calDay = calScreen(`${calHead(0)}<dl class="cal-day">${calDayRows(true)}</dl>`);
// Busy hours 08..20 per day of December's five weeks, Monday first (steps 0..11 are 08..19). The
// weekends and the holidays are open, Tuesday the 8th is full, today is the day view's.
const calSpecial = { 3: [1, 2, 4, 7, 11], 8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 24: [], 25: [], 31: [] };
const calBusy = (d, column) => {
  if (column >= 5) return Array(12).fill(false);
  const taken = calSpecial[d] ?? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((h) => ((d * 7 + h * 3) % 5) === 0);
  return Array.from({ length: 12 }, (_, h) => taken.includes(h));
};
const calWeeksData = [[30, 1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12, 13], [14, 15, 16, 17, 18, 19, 20], [21, 22, 23, 24, 25, 26, 27], [28, 29, 30, 31, 1, 2, 3]];
const calCell = (n, out, today, column) => `<div class="cal-cell${out ? " out" : ""}${today ? " now" : ""}"><b>${n}</b><span class="cal-bar">${calBusy(n, out ? 5 : column).map((on) => `<i${on ? ' class="on"' : ""}></i>`).join("")}</span></div>`;
const calWeeks = calScreen(`${calHead(1, "december")}<div class="cal-weekdays">${["M", "T", "W", "T", "F", "S", "S"].map((d) => `<span>${d}</span>`).join("")}</div>${calWeeksData.map((week, w) => `<div class="cal-week">${week.map((n, column) => calCell(n, (w === 0 && n > 20) || (w === 4 && n < 10), w === 0 && n === 3, column)).join("")}</div>`).join("")}<div class="cal-legend">A filled step is an hour taken, 08 to 20.</div>`);
const calAdd = calScreen(`${calHead(0)}${field({ icon: "", value: "dinner with Ana friday 8 at Zazá", touch: true, extra: 'style="display:flex;margin-top:16px"' })}<dl class="mu-glance cal-parse">${[["Dinner", "<div class=\"fd-t\">Dinner with Ana</div><div class=\"fd-x\">Friday 18 December · 20:00 to 22:00 · Zazá Bistrô · Ana invited</div><div class=\"fd-why\">You’re free then; the next thing is Saturday at 10.</div>" + fdActs([["Add", "p", "plus"], ["Change"]])]].map(([k, v]) => `<dt>${k}</dt><dd class="fd-item">${v}</dd>`).join("")}</dl>`, { keys: true });
const calEventSheet = `<div class="scrim"></div><div class="sheet cal-sheet" style="padding:0 20px calc(var(--navbar-clear) + 14px);background:var(--ground)"><div class="grip"></div><div class="title" style="font:300 26px/1.2 var(--font)">Flat handover</div><div class="caption" style="margin-top:4px;color:var(--text2)">Thursday 3 December · 09:00 to 10:00</div><dl class="mu-glance" style="margin-top:16px;gap:12px 12px">${[["Where", "Rua Farme de Amoedo 12, Ipanema"], ["Leave", "08:25 · 25 min by bus 474"], ["With", "Ana Souza"], ["From", "Ana’s mail of 28 November"]].map(([k, v]) => `<dt>${k}</dt><dd class="fd-item">${v}</dd>`).join("")}</dl>${fdActs([["Directions", "", "pin"], ["Message Ana", "", "message"]])}${fdActs([["Move"], ["Delete"]])}</div>`;
const calEvent = calScreen(`${calHead(0)}<dl class="cal-day">${calDayRows(false)}</dl>`, { overlay: calEventSheet });
const calInvite = fdScreen(`${fdHead("Carlos got <b>3 things</b> ready.")}${fdList([["Messages", `<div class="fd-t">Ana suggests dinner on Friday at 8 <small>· 21:04</small></div><div class="fd-why">You’re free then. Saturday morning is the car with Bruno.</div><div class="fd-draft">Add “Dinner with Ana” on Friday at 20:00 at Zazá Bistrô, and tell her yes.</div>${fdActs([["Yes, add it", "p", "check"], ["Another time"]])}`], ["Calendar", `<div class="fd-t">Next week is full on Tuesday</div><div class="fd-x">Five meetings from 09:00 to 18:00 and no lunch. Wednesday at 13:00 is free.</div>${fdActs([["Keep Tuesday 12:30 free", "q"]])}`]])}`, { time: "07:40" });

// Drafts (Dec 14): Carlos's drafts say what they know. Edit is the draft in place; holding the
// mustache over a card tells Carlos how to change it, and what he changed is marked; a word he
// cannot know is a gap with its choices; a yes-or-no question gets three replies in the person's
// language; Why lists what the draft was built from; Send holds a message five seconds with Undo.
const drAnaHead = `<div class="fd-t">Ana asks if Thursday still works <small>· 22:41</small></div>`;
const drEdit = fdScreen(`${fdHead("<b>5 things</b> are ready.")}${fdList([["Mail", `${drAnaHead}<div class="fd-edit">Hi Ana, yes, 09:00 works. I’ll bring the signed contract and both sets of keys. See you there<span class="fd-caret"></span></div><div class="fd-heard">Carlos wrote it; change anything.</div>${fdActs([["Cancel"], ["Send", "p", "send"]])}`]])}`, { keys: true });
const drSayListen = `<div class="fd-listen"><div class="eyebrow2">${icon("mic", 14)}Listening · changing the reply to Ana</div><div class="heard">“Shorter, and say I’ll bring wine”</div></div>`;
const drSay = fdScreen(`${fdHead("<b>5 things</b> are ready.")}${fdList([["Mail", `${drAnaHead}<div class="fd-draft">Hi Ana, yes, 09:00 works. I’ll bring the signed contract<del> and both sets of keys</del>.<ins> And wine for the new place!</ins></div><div class="fd-heard">Changed as you asked: shorter, and the wine.</div>${fdActs([["Send", "p", "send"], ["Undo change"]])}`]])}`, {}).replace(`${navbar()}</div>`, `${drSayListen}${navbar()}</div>`);
const drGap = fdScreen(`${fdHead("<b>5 things</b> are ready.")}${fdList([["Mail", `${drAnaHead}<div class="fd-draft">Hi Ana, yes, 09:00 works. I’ll bring the signed contract and <span class="fd-gap">?</span> sets of keys.</div><div class="fd-why">Carlos does not know how many sets of keys you have.</div><div class="fd-stack"><span>One set</span><span>Two sets</span><span>Leave the keys out</span></div>${fdActs([["Send", "off", "send"], ["Edit"]])}`]])}`);
const drQuick = fdScreen(`${fdHead("<b>5 things</b> are ready.")}${fdList([["Messages", `<div class="fd-t">Mãe <small>· 07:02</small></div><div class="fd-draft">Almoço domingo à 1? Traz o bolo da Farme.</div><div class="fd-why">In Portuguese, as you write to her.</div><div class="fd-stack"><span class="p">Vou sim, levo o bolo</span><span>Chego lá pelas 2</span><span>Não vou conseguir</span></div>${fdActs([["Write my own", "q"]])}`]])}`);
const drWhy = fdScreen(`${fdHead("<b>5 things</b> are ready.")}${fdList([["Mail", `${drAnaHead}<div class="fd-draft">Hi Ana, yes, 09:00 works. I’ll bring the signed contract and both sets of keys.</div><div class="fd-why-list"><div>${icon("mail", 16)}<span>Ana’s mail at 22:41, asking about Thursday</span></div><div>${icon("calendar", 16)}<span>The handover on Thursday at 09:00, in your calendar</span></div><div>${icon("tasks", 16)}<span>“Sign the contract”, done yesterday in Tasks</span></div><div>${icon("message", 16)}<span>How you write to Ana: short, no greeting line beyond Hi</span></div></div>${fdActs([["Send", "p", "send"], ["Edit"]])}`]])}`);

const kbNewScreen = kbConvo({
  msgs: `<div class="msg them">Oi! Você já saiu de casa?</div><div class="msgtime" style="align-self:flex-start;color:var(--text2)">14:20</div><div class="msg" style="align-self:flex-end;background:var(--chrome)">Ainda não, saio em breve.</div><div class="msgtime" style="align-self:flex-end;color:var(--text2)">14:22</div><div class="msg them">Tudo bem, te espero no café.</div>`,
  field: appField("Chego às 14h. Pode me buscar?", { caret: true }),
  keyboard: kb({ line: kbLine("Chego às 14h. Pode me buscar?"), bar: kbTools(), keys: kbLetters() }),
});
const kbTypingScreen = kbConvo({
  msgs: `<div class="msg them">Bom dia! Vai trabalhar hoje?</div><div class="msgtime" style="align-self:flex-start;color:var(--text2)">08:10</div><div class="msg" style="align-self:flex-end;background:var(--chrome)">Venho sim, às 9h.</div><div class="msgtime" style="align-self:flex-end;color:var(--text2)">08:12</div><div class="msg them">Combinado.</div>`,
  field: appField("Bom di", { caret: true }),
  keyboard: kb({ line: kbLine("Bom di"), bar: kbWords(["dias", "dia", "disse"]), keys: kbLetters({ press: "a" }) }),
});
const kbTranslateScreen = kbConvo({
  msgs: `<div class="msg them">Hi! What time do you land?</div><div class="msgtime" style="align-self:flex-start;color:var(--text2)">14:10</div><div class="msg" style="align-self:flex-end;background:var(--chrome)">Around noon, I think.</div><div class="msgtime" style="align-self:flex-end;color:var(--text2)">14:12</div><div class="msg them">Great, see you soon!</div>`,
  field: appField("Good afternoon. Could you pick me up at 2:00 today?", { multi: true }),
  keyboard: kb({ line: kbLine("…buscar às 14h hoje?", { chip: `Português ${icon("right", 14)} English` }), bar: kbTools({ lit: ["translate"] }), keys: kbLetters() }),
});
const kbFixScreen = kbConvo({
  msgs: `<div class="msg them">Oi, tudo bem? Já está vindo?</div><div class="msgtime" style="align-self:flex-start;color:var(--text2)">14:25</div><div class="msg" style="align-self:flex-end;background:var(--chrome)">Já estou saindo.</div><div class="msgtime" style="align-self:flex-end;color:var(--text2)">14:27</div><div class="msg them">Sem pressa.</div>`,
  field: appField("Vou chegar atrazado", { caret: true }),
  keyboard: kb({ line: kbLine("Vou chegar atrazado"), bar: kbWords(["&quot;atrazado&quot;", "atrasado", "atrasada"], { mid: "fix" }), keys: kbLetters() }),
});
const kbRewriteScreen = kbConvo({
  msgs: `<div class="msg them">Oi! Você já sabe a que horas chega?</div><div class="msgtime" style="align-self:flex-start;color:var(--text2)">14:05</div><div class="msg" style="align-self:flex-end;background:var(--chrome)">Ainda estou vendo.</div><div class="msgtime" style="align-self:flex-end;color:var(--text2)">14:07</div><div class="msg them">Tudo bem.</div>`,
  field: appField("Oi Ana, eu queria saber se voce consegue me buscar as 14h hoje, porque meu carro ta na oficina", { clip: true }),
  keyboard: kb({
    line: kbLine("…as 14h hoje, porque meu carro ta na oficina"),
    bar: kbRewrite({ on: "Fix" }),
    keys: kbPanel({
      proposal: "Oi, Ana. Você consegue me buscar às 14h hoje? Meu carro está na oficina.",
      buttons: `${button("Keep mine", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Use this version", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}`,
    }),
  }),
});

export default (tokensCss) => {
  const B = (file, title, body, note, wall = false) => ({ file, title, w: W, h: H, note, html: board({ title, tokensCss, body, css, bodyClass: wall ? "wall" : "" }) });
  return {
    title: "carlOS · phone (Compact)",
    bands: [
      { title: "The shell", date: "Nov 21, revised Dec 3", note: "The phone's home is Start: over the wallpaper, the person's own tiles in four columns, each in its own solid colour. Today leads, the person in its header; then what waits (the messages hub, the phone, the photos); the projects as counts; the doors to four sites; the apps the person made with the Workshop beside them. The dock row above the bar holds the four things a phone opens all day: Phone, the Browser, Messages, Camera. The bar is Windows Phone's: Back (held, the switcher), the mustache (Start; twice, the switcher), Search, the one field for everything. The status bar holds the time and only what the system can back; quick settings and the notifications pull down from it, the same flyout the desktop's tray opens. Tiles turn over to show new live content, one at a time.", boards: [
        B("Lock.dc.html", "Lock: the person, the time, today, what waits", `<div class="screen nobar locked">${statusBar({ time: "" })}<div class="start" style="flex:1;display:flex;flex-direction:column"><div class="tiles">${meTile()}${timeTile()}${tasksStripLocked()}${hubStrip()}${projects.map((p) => p.lock === "hidden" ? "" : projectCount(p)).join("")}</div><div class="up"><span class="ring" style="width:60px;height:60px">${icon("lock", 24)}</span></div></div></div>`, "Locked, the hub is a strip under today's: how many are new and each app's square with its count, never who or what. With nothing new the strip isn't there. The lock button at the foot opens the PIN at once (no swipe: a tap is the whole gesture); the tiles turn away only once the PIN is right, or at the tap when there is none.", true),
        B("LockPin.dc.html", "Unlock: the PIN", `<div class="screen nobar pin-screen">${statusBar()}<div class="pin-top"><div class="title pin-time">14:32</div><div class="eyebrow">Enter PIN</div></div><div class="pin-dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot"></span></div><div class="pin-pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => `<div class="pin-key">${n}</div>`).join("")}<div class="pin-key blank"></div><div class="pin-key">0</div><div class="pin-key">${backspace}</div></div><div class="pin-cancel">Cancel</div></div>`, "A swipe up asks for the PIN: the keypad has no OK key, so the shell tries when the typing pauses. A wrong PIN shakes the dots, clears them and says so; five wrong ones dim the keypad and count down “Try again in 30 s”. Cancel goes back to the lock face.", true),
        B("Start.dc.html", "Start: the person, what waits, today, the projects, the doors, the made apps", startScreen(), "Start fits the screen and doesn't scroll: seven rows above the dock row. The person's photo greets them, with the date and the weather where they are, beside the messages hub (how many are new, from whom, one square per app with its count; a square opens that app). Under them Today, as tall as the photo, with + to add a task in its corner (the same sheet as the field's Add): the next three things with their projects and times (the dentist with when to leave), the day's projects in one line with their open counts, how many are done. Then the doors: the Store, Runs (an app the person made, live with the week), two sites. Last, the assistant's tile, Suggested: one thing the system offers to do (here, make an app for the Lisbon bills) and where it saw the need; beside it what is playing, Files and the Workshop, where the person's apps are made. Tiles with live state are solid in their colour; tiles that only open something let the wallpaper through, their colour in their mark. Nothing is said twice. The dock row sits on the same grid, the four squares a phone opens all day: Phone (a missed call is its count), the Browser, Messages (how many are new), Camera. Search is the bar's, at the right: it takes an address, an app, a question or a request, and lists every app; a swipe to the left opens all apps. The bar: Back, the mustache (Start), Search. Held, Back opens the switcher; so does the mustache tapped twice, and a swipe up from the bar.", true),
        B("StartTint.dc.html", "Test: the colours glassed too, less", startScreen({ tint: true }), "Start with its coloured tiles turned to glass as well, less than the doors: each keeps its colour, with the picture showing through it at a third, so the aurora runs under the whole grid and the colours still say which tile is which.", true),
        B("StartDark.dc.html", "Test: every tile glass, the ground dark", startScreen({ ground: "dark allglass" }), "Every tile is glass, the live ones too, showing the picture sharp; around the tiles the ground is near black, so the picture is seen only through the tiles (Windows Phone 8.1's transparent tiles). Colour stays only in the marks: the hub's app squares, the projects', the album; the person's photo stays a photo.", true),
        B("SearchApps.dc.html", "Search: tapped, every app under the field", `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value: '<span class="caret"></span>', touch: true })}</div><div class="eyebrow" style="margin:18px 16px 12px">All apps</div><div class="appgrid">${["browser", "files", "messages", "settings", "terminal"].map((a) => `<div class="cell">${appIcon(a, 56)}<span>${apps[a].name}</span></div>`).join("")}</div><div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`, "The dock's search field opens this, the keyboard already up: every app by name under the field, so an app is one tap away and an address is typed straight over it. Typing filters the apps first, then Go to and Search the web as in Search. A swipe to the left on Start opens the same list as a page."),
        B("Power.dc.html", "Power: from quick settings' Power tile", `<div class="screen">${statusBar()}<div class="start">${startTiles()}</div><div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div>${powerRow("lock", "Lock", "")}${powerRow("user", "Sign out", "Back to the login screen, where another session can start")}${powerRow("reload", "Restart", "")}${powerRow("power", "Power off", "")}<div style="height:12px"></div></div>${navbar()}</div>`, "Quick settings' Power tile (and holding the power key) opens this sheet: Lock, Sign out, Restart, Power off. Signing out is here, with the other ways to end something, not on the lock screen."),
        B("Search.dc.html", "Search: typed, with the keyboard up", `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value: 'nix<span style="opacity:.45">os.org</span>', touch: true })}</div><div class="eyebrow" style="margin:18px 16px 6px">Go to</div><div class="lrow rich sel"><span class="kind" style="background:#5277c3">${icon("globe", 20)}</span><div><div>nixos.org</div><div class="caption">Visited 3 days ago</div></div></div><div class="lrow rich"><span class="kind" style="background:#24292f">${icon("github", 20)}</span><div><div>github.com/NixOS/nixpkgs</div><div class="caption">Open in a tab</div></div></div><div class="eyebrow" style="margin:16px 16px 6px">Search the web</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("search", 20)}</span><div><div>nix</div><div class="caption">Search the web</div></div></div><div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`, "The same results as the desktop's search, in the same order: Go to, Search the web, then Files. Go opens the first row."),
        B("QuickSettings.dc.html", "Quick settings and notifications, pulled down", `<div class="screen" style="background:rgba(12,13,22,.94)">${statusBar()}<div style="padding:0 16px"><div class="row" style="justify-content:space-between;align-items:baseline;margin:4px 0 16px"><span class="display" style="font-size:48px">14:32</span><span class="caption">Sat 21 Nov · 82%</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:82px;gap:6px">${quickToggle({ i: "wifi", text: "Home-5G", on: true })}${qtile({ svg: mobileTile, text: "Mobile data", on: true })}${qtile({ svg: planeTile, text: "Airplane mode" })}${quickToggle({ i: "bluetooth", text: "Bluetooth" })}${quickToggle({ i: "moon", text: "Do not disturb" })}${quickToggle({ i: "shield", text: "Blocking", on: true })}${quickToggle({ i: "sun", text: "Night light" })}${quickToggle({ i: "lock", text: "Rotation lock" })}${quickToggle({ i: "power", text: "Power" })}${quickToggle({ i: "settings", text: "All settings" })}</div><div class="col" style="gap:14px;margin:18px 0">${slider(70, "sun")}${slider(45, "volume")}</div><div class="eyebrow" style="margin-bottom:10px">Notifications</div><div class="col" style="gap:6px">${notifications.map((n) => notification(n)).join("")}</div></div>${navbar()}</div>`, "Replaced on Dec 14 by the glass panes (the band Quick settings, redrawn). The desktop's tray flyout at the phone's size: Wi-Fi, mobile data and airplane mode first when the phone has them, then the other toggles, the same sliders, the same notifications.", true),
      ] },
      { title: "Quick settings, redrawn", date: "Dec 14", note: "Chosen: A, the panes (in the shell since Dec 14; B and C stay here as the ways not taken). Three ways to make quick settings feel like Android's but still look like Mustache. In all three the panel is glass: what was open stays under it, blurred and tinted, and the panel's groups are panes on the glass, with the glass showing in the gaps between them. That breaks the rule that the system draws only solid surfaces (Principles 3), so GUIDELINES.md has a narrow exception: quick settings may be glass, and nothing else. On the phone the blur is a backdrop-filter over the live page; if that costs too much on the Redmi, the fallback is a blurred snapshot taken when the pull starts. The panel still uncovers from the top and rests at the same places.", boards: [
        B("QuickPanes.dc.html", "A · Panes: Android's layout, square, in Mustache's type", qxOver(mhHome("square"), qxPanes()), "Android's order: the clock and date on the glass, Settings and Power beside them; six wide tiles in two columns, each showing its state (the network, the device, the count); brightness and volume as thick tracks you drag anywhere; then every notification as its own pane. A tile that is on turns cream. Everything is square, and the panes are the Calm espresso at 60%, so the cobalt home shows through as colour, not as detail."),
        B("QuickLines.dc.html", "B · Lines: the Mustache home's glance, as the panel", qxOver(mhHome("square"), qxLines), "The most Mustache of the three: no tiles. Each group is a slab of cobalt glass holding the glance's lines, with a small-caps key and the words beside it. A line's square on the right shows on or off: tap the line to switch it, hold it to open its page. The other toggles are words, the ones that are on in full ink and underlined. The sliders are thin lines with their numbers, and the notifications are lines too. Denser, quieter, all type."),
        B("QuickFirstPull.dc.html", "C · The first pull, over a white site", `<div class="screen" style="background:#fff">${statusBar({ style: "background:#fff;color:#111" })}${wiki}${urlbar}${navbar()}${qxHalf}</div>`, "Android's two stages on carlOS's existing rests. A short pull stops under the first pane: six icon toggles, brightness, the two newest notifications. The page under it stays sharp below the edge, which casts a shadow. Pulling again opens it fully, as in A. Over a white page the glass is tinted darker so the cream still reads; this board tests the hardest case, which the cobalt home hides."),
        B("QuickPanesPalette.dc.html", "A in Palette: the glass on a light theme", qxOver(themed("palette", mhHome("square", "", false, mhLines, "palette")), qxPanes("light")), "The same panes on a light ground: Calm's warm paper at 62% over the blurred teal, espresso type, and tiles that are on turn espresso. This checks that the glass isn't a dark-theme-only trick."),
      ] },
      { title: "Browser", date: "Nov 21", note: "On a phone the address sits at the bottom, under the thumb, with the blocked count, the tab counter and More. Tabs are a page of cards behind the counter; a site's request and the downloads come up as sheets from the bottom, the desktop's flyouts at this size.", boards: [
        B("Browser.dc.html", "A page; the address at the bottom", `<div class="screen" style="background:#fff">${statusBar({ style: "background:#fff;color:#111" })}${wiki}${urlbar}${navbar()}</div>`, "The page takes everything but the status bar and the address bar. Scrolling down hides the address bar; scrolling up brings it back."),
        B("Tabs.dc.html", "Tabs: a page of cards", `<div class="screen">${statusBar()}<div class="head" style="padding-bottom:14px">${pivots(["tabs", "downloads"], 0)}</div><div class="cards">${tabs.map((t, i) => `<div class="card${i === 0 ? " on" : ""}"><div class="top">${favicon(t)}<span class="clip grow">${t.title}</span>${icon("x", 13)}</div><div class="shot" style="${t.shot ? `background-image:url(${t.shot})` : "background:#f6f6ef"}"></div></div>`).join("")}</div><div style="display:flex;justify-content:center;padding:14px 0 38px">${button("New tab", { icon: "plus", primary: true, touch: true })}</div>${navbar()}</div>`, "The desktop's tab strip as cards: the same tabs in the same order, the active one framed in the accent. Downloads is the next pivot."),
        B("BrowserAsk.dc.html", "A site asks: a sheet from the bottom", `<div class="screen" style="background:#fff">${statusBar({ style: "background:#fff;color:#111" })}${wiki}<div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="row" style="gap:14px;align-items:flex-start"><span class="app-icon" style="width:40px;height:40px;background:var(--warning)">${icon("bell", 20)}</span><div><div class="title">en.wikipedia.org wants to send notifications</div><div class="caption" style="margin-top:6px">Sites get nothing until you allow it. Change it later in Settings, Privacy.</div></div></div><div class="row" style="gap:8px;margin-top:22px">${button("Don't allow", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Allow", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>${navbar()}</div>`, "The desktop's prompt as a sheet: the same words, the same two buttons, side by side and equally large."),
        B("Downloads.dc.html", "Downloads: the next pivot after the tabs", `<div class="screen">${statusBar()}<div class="head" style="padding-bottom:10px">${pivots(["tabs", "downloads"], 1)}</div><div class="col" style="gap:6px;padding:0 16px">${notification({ kind: "violet", i: "archive", title: "nixpkgs-master.zip", sub: "62 of 101 MB · 4 s left" })}<div style="margin:-2px 12px 6px 60px">${progress(62)}</div>${notification({ kind: "cobalt", i: "disk", title: "os-sealed-20261121.qcow2", sub: "604 MB · github.com" })}${notification({ kind: "steel", i: "notes", title: "evil.txt", sub: "Saved as evil.txt; the site asked for ../../evil.txt" })}</div><div style="flex:1"></div>${commandBar([{ icon: "folder", text: "Open folder" }, { icon: "x", text: "Clear" }], { touch: true })}${navbar()}</div>`, "The same rows as the desktop's downloads flyout."),
      ] },
      { title: "Files", date: "Nov 21", note: "Files on a phone: the places as pivots (the desktop's nav pane), the same rows rich, the commands at the bottom. With nothing selected the bar offers New folder, Search, Sort and Select; a selection swaps it for what acts on the file.", boards: [
        B("Files.dc.html", "Files: Downloads", filesScreen(), "The same ten downloads the desktop shows, in the same order."),
        B("FilesSelected.dc.html", "A file selected: the commands change", filesScreen({ sel: 2 }), "Long-press selects; the bar's commands are the desktop's (Open, Rename, Move, Delete), More holds the rest."),
        B("FilesDelete.dc.html", "Delete asks first, at the bottom", filesScreen({ sel: 2, touchCmds: false, overlay: `<div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="title">Delete “os-sealed-20261121.qcow2”?</div><div class="caption" style="margin:8px 0 22px">604 MB. It goes straight away: there is no trash yet.</div><div class="row" style="gap:8px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Delete", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>` }), "The desktop's dialog, full width at the bottom where the thumb is."),
      ] },
      { title: "Music", date: "Nov 21", note: "Music's two places are pivots: now playing, the whole screen for the album playing, and the collection. Magenta, the app's colour, is its accent.", boards: [
        B("Music.dc.html", "Now playing", `<div class="screen">${statusBar()}<div class="head">${`<div class="eyebrow">Music</div>`}${pivots(["now playing", "collection"], 0)}</div><div style="padding:14px 16px 0;flex:1" class="col"><div class="cover c11" style="width:358px;height:358px;box-shadow:var(--shadow3)"></div><div style="font:200 40px/1.05 var(--font);margin-top:22px">Night Lines</div><div class="eyebrow" style="margin-top:8px;color:var(--text)">The Static Field <span class="t3">· 2021</span></div><div class="row caption" style="gap:10px;margin-top:22px">2:14<div class="grow">${progress(27).replace("var(--accent)", "var(--magenta)")}</div>8:08</div><div class="row" style="justify-content:space-between;margin-top:20px"><span class="ring" style="opacity:.45">${icon("shuffle", 19)}</span><span class="ring">${icon("prev", 19)}</span><span class="ring" style="width:72px;height:72px;background:var(--magenta);box-shadow:none">${icon("pause", 26)}</span><span class="ring">${icon("next", 19)}</span><span class="ring" style="opacity:.45">${icon("repeat", 19)}</span></div></div>${navbar()}</div>`, "The desktop's player bar becomes the whole screen; the play button takes the app's colour."),
        B("Collection.dc.html", "The collection", `<div class="screen">${statusBar()}<div class="head">${`<div class="eyebrow">Music</div>`}${pivots(["now playing", "collection"], 1)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 12px;padding:16px;flex:1;overflow:hidden">${albums.slice(0, 6).map(([c, t, a]) => `<div><div class="cover ${c}" style="aspect-ratio:1"></div><div class="label clip" style="margin-top:8px">${t}</div><div class="caption">${a}</div></div>`).join("")}</div><div class="row" style="gap:12px;padding:10px 16px 36px;background:var(--bar)"><div class="cover c11" style="width:48px;height:48px"></div><div class="grow"><div class="label">Night Lines</div><div class="caption">The Static Field</div></div>${icon("pause", 22)}</div>${navbar()}</div>`, "The player shrinks to a strip at the foot while browsing; tapping it goes back to now playing."),
      ] },
      { title: "Settings", date: "Nov 21", note: "Settings' pages are the desktop's nav pane, here a list of words with a line under each; a page opens full screen with the same rows.", boards: [
        B("Settings.dc.html", "Settings: the pages as words", `<div class="screen">${statusBar()}<div class="head">${`<div class="eyebrow">Settings</div>`}${pivots(["system", "privacy"], 0)}</div><div style="padding-top:10px">${[["cobalt", "wifi", "network", "Home-5G · connected"], ["violet", "sun", "display", "brightness, night light, text size"], ["magenta", "volume", "sound", "speaker · 45%"], ["teal", "download", "updates", "20261122 ready · restart to install"], ["steel", "notes", "fonts and languages", "on demand"], ["night", "terminal", "development", "2 VMs"], ["crimson", "settings", "about", "carlOS 20261121 · sealed"]].map(([c, i, t, s]) => `<div class="setrow"><span class="k2" style="background:var(--${c})">${icon(i, 20)}</span><div><div style="font:300 20px/1.2 var(--font)">${t}</div><div class="caption">${s}</div></div></div>`).join("")}</div>${navbar()}</div>`, "The same pages, in the same order, as the desktop's Settings window."),
        B("SettingsPrivacy.dc.html", "Privacy", `<div class="screen">${statusBar()}<div class="head">${`<div class="eyebrow">Settings</div>`}${pivots(["system", "privacy"], 1)}</div><div class="col" style="gap:4px;padding:14px 16px">${[["Block ads and trackers", "80,412 hosts, updated with the system", toggle(true)], ["Blocked today", "Across every tab", '<span class="t2">1,284</span>'], ["Location", "Asks each time", '<span class="t2">Ask</span>'], ["Camera and microphone", "Asks each time", '<span class="t2">Ask</span>'], ["Notifications", "Sites are refused", '<span class="t2">Block</span>'], ["Pop-ups", "Opened as tabs", '<span class="t2">As tabs</span>']].map(([t, s, e]) => `<div class="row" style="gap:14px;padding:14px 16px;background:var(--raised)"><div class="grow"><div>${t}</div><div class="caption">${s}</div></div>${e}</div>`).join("")}</div>${navbar()}</div>`, "The desktop's Privacy page, row for row."),
        B("SettingsWifi.dc.html", "Wi-Fi networks", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div style="font:var(--type-headline);letter-spacing:var(--track-headline);margin-top:2px">network</div></div><div style="padding-top:10px"><div class="setrow"><span class="k2" style="background:var(--cobalt)">${icon("wifi", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Wi-Fi</div><div class="caption">On</div></div>${toggle(true)}</div></div><div class="eyebrow" style="margin:18px var(--margin) 4px">Networks</div><div>${wifiRow({ name: "Home", signal: 92, secure: true, active: true })}${wifiRow({ name: "Office", signal: 74, secure: true })}${wifiRow({ name: "Cafe Wi-Fi", signal: 58, secure: true })}${wifiRow({ name: "Guest", signal: 26, secure: false })}</div><div class="caption" style="margin:14px var(--margin)">A saved open network joins straight away; a secured one asks for its password.</div>${navbar()}</div>`, "The switch first, the connected network with a check, then the networks in reach: 56 px rows with the signal's three arcs and a lock when secured. Names here are made up; a real phone shows the person's own and they are never logged."),
        B("SettingsWifiJoin.dc.html", "Joining a network", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div style="font:var(--type-headline);letter-spacing:var(--track-headline);margin-top:2px">network</div></div><div style="padding-top:10px"><div class="setrow"><span class="k2" style="background:var(--cobalt)">${icon("wifi", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Wi-Fi</div><div class="caption">On</div></div>${toggle(true)}</div></div><div class="eyebrow" style="margin:18px var(--margin) 4px">Networks</div><div>${wifiRow({ name: "Home", signal: 92, secure: true, active: true })}${wifiRow({ name: "Office", signal: 74, secure: true })}${wifiRow({ name: "Cafe Wi-Fi", signal: 58, secure: true })}${wifiRow({ name: "Guest", signal: 26, secure: false })}</div><div class="scrim"></div><div class="sheet" style="bottom:calc(280px + var(--navbar-clear));padding:0 20px 18px"><div class="grip"></div><div class="title">Cafe Wi-Fi</div><div class="caption" style="margin:6px 0 14px">Enter the password to join.</div><div class="joinfield">${icon("lock", 18)}<span class="dots grow">••••••••</span><span class="caption">Show</span></div><div class="row" style="gap:8px;margin-top:18px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Join", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>${keyboard}${navbar({ keyboard: true })}</div>`, "A sheet from the bottom above the keyboard: the network's name, the password (with Show), Cancel and Join. The password goes to nmcli on its stdin, never on a command line."),
      ] },
      { title: "Messages", date: "Nov 22", note: "Messages owns teal. Conversations are one place for now, kept as a pivot so it sits where the other apps' places do; each conversation is a rich row with a square avatar cut from the name, and the unread count is a small square in the app's colour. A conversation is bubbles with square corners: theirs on the raised surface, mine in teal, the time a caption under each group. New message and Search sit in the command bar. Until the phone has contacts, a conversation, its tile on Start and its notification show the number where these boards show a name. A notification arriving is a banner from the top, and the same notification later waits in Quick settings.", boards: [
        B("Messages.dc.html", "Messages: the conversations", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div>${pivots(["conversations"], 0)}</div><div class="rows grow" style="overflow:hidden">${threads.map(threadRow).join("")}</div>${commandBar([{ icon: "plus", text: "New message" }, { icon: "search", text: "Search" }], { touch: true })}${navbar()}</div>`, "One place for now, so the pivot reads “conversations” and the app still names its places the way every app does. Avatars are square tiles cut from the name's letters, not photographs."),
        B("Conversation.dc.html", "A conversation, with the keyboard up", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">Ana</div></div><div class="msgs grow"><div class="msg them">Morning! Are we still on for coffee today?</div><div class="msg them">I can be there a little early.</div><div class="msgtime" style="align-self:flex-start">14:26</div><div class="msg me">Yes — 4 at the usual place?</div><div class="msgtime" style="align-self:flex-end">14:28</div><div class="msg them">Perfect.</div><div class="msg them">Bring the book you mentioned</div><div class="msgtime" style="align-self:flex-start">14:30</div></div><div class="compose">${field({ icon: null, text: "Message", touch: true })}<span class="send">${icon("send", 20)}</span></div>${keyboard}${navbar({ keyboard: true })}</div>`, "The name is the title; Back in the navigation bar returns to the conversations. Bubbles have square corners, and the time is a caption under each group rather than on every bubble. With the keyboard up, Back is a chevron down and closes it."),
        B("NewMessage.dc.html", "New message: to a person", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">New message</div></div><div style="padding:6px var(--margin) 4px">${field({ icon: "user", text: "Name or number", touch: true })}</div><div class="eyebrow" style="margin:16px var(--margin) 4px">Suggestions</div><div class="rows">${["Ana", "Bruno", "Camila", "Elena", "Tennis group"].map((name) => `<div class="thread">${avatar(name)}<div class="grow"><div>${name}</div><div class="msgline">Message</div></div></div>`).join("")}</div><div style="flex:1"></div><div class="compose">${field({ icon: null, text: "Message", touch: true })}<span class="send">${icon("send", 20)}</span></div>${navbar()}</div>`, "A name or a number goes in the To field; the people the person writes to most are the suggestions under it, as the same rich rows. The compose field waits at the bottom, where the keyboard will meet it."),
        B("Typing.dc.html", "Typing: the key under the finger", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">Ana</div></div><div style="flex:1"></div><div class="compose">${field({ icon: "", value: 'Bom di<span class="caret"></span>', touch: true })}<span class="send">${icon("send", 20)}</span></div>${keyboardPress}${navbar({ keyboard: true })}</div>`, "Above the keys, three words for the one being typed (Portuguese and English, and the person's own words as they type them), the likeliest in the middle; a tap types it whole. A pressed letter shows above the finger, larger, in the accent, and types when the finger lifts; sliding to the next key moves it there first. Every touch goes to the nearest key, the margins beside a and l and the gaps between keys included, and a second thumb coming down types the first letter at once."),
        B("Accents.dc.html", "Accents: a long press on a letter", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div><div style="font:300 30px/1.1 var(--font);margin-top:2px">Ana</div></div><div style="flex:1"></div><div class="compose">${field({ icon: "", value: 'At<span class="caret"></span>', touch: true })}<span class="send">${icon("send", 20)}</span></div>${keyboardAccents}${navbar({ keyboard: true })}</div>`, "Held, a letter shows its digit and its accents above it; the digit is first (press and release types it), and sliding picks an accent, here é. A sentence starts with a capital, and two spaces end it with a full stop."),
        B("Digits.dc.html", "The digits on the top row: a long press on w types 2", symScreen("Quanto é 1+1? É ", keyboardDigit), "As on Android, the top row's letters carry the digits 1 to 0 in their corner, and a long press types the digit without going to &123: the digit is first in the row of variants and lit, so press and release is enough. A letter with accents lists the digit first and its accents after it (e: 3 é è ê ë), one slide away."),
        B("Symbols.dc.html", "Symbols: the first page, with =\\< to the rest", symScreen("1+1", keyboardSymbols(1)), "&123 opens the numbers and the signs typed most, as before. The third row's first key, =\\<, opens the second page; it names = because = is what people look for first (issue #12: a friend could not type 1+1=2)."),
        B("SymbolsMore.dc.html", "Symbols: the second page, every other character", symScreen("1+1=", keyboardSymbols(2, "=")), "The second page holds every printable ASCII character the first lacks, so nothing on a PC keyboard's character keys is out of reach: = _ < > [ ] { } | \\ first, the ones code, addresses and the terminal use, then ^ ~ ` and the common signs (€ £ ¥ ° § • …), then © ® ™ ± × ÷ ¶. &123 goes back; abc to the letters. A key types and stays on this page, as on the first."),
        B("SymbolsOrdinal.dc.html", "ª and º: a long press on a and o", symScreen("1", keyboardOrdinal), "The ordinals Portuguese writes after numbers (1º, 1ª) sit at the end of o's and a's accents, so they are where a Portuguese writer already looks, not on a symbols page."),
        B("KeysTerminal.dc.html", "Extra keys in Terminal: Ctrl held for the next key", termScreen(termPing, keyboardKeys(xkRow({ ctrl: "once" }))), "Terminal has no suggestions, so the extra keys take the strip for good: Esc, Tab, Ctrl, Alt, the four arrows and ⋯. Ctrl was tapped once: it is outlined and holds for the next key only, so c now sends Ctrl+C. The arrows repeat while held, like Backspace."),
        B("KeysTerminalSent.dc.html", "Ctrl+C sent: Ctrl lets go", termScreen(termStopped, keyboardKeys(xkRow())), "c sent Ctrl+C and the ping stopped; Ctrl let go by itself. Tapping Ctrl twice locks it (filled) for several keys in a row, a third tap lets it go. Shift works with them: Ctrl, then Shift, then t sends Ctrl+Shift+T."),
        B("KeysMore.dc.html", "⋯: Home, End, the page keys, F1 to F12", termScreen(termPing, keyboardMore(xkRow())), "⋯ opens a page in the letters' place with what a PC keyboard has beyond them: Home, End, Page Up, Page Down, Insert, Delete, and F1 to F12. abc and &123 go back; the extra keys stay above, so Ctrl+End or Alt+F4 is two taps."),
        B("KeysToggle.dc.html", "Anywhere else: the keycap swaps suggestions and keys", symScreen("Bom", keyboardSuggestToggle), "Outside Terminal the strip keeps its suggestions, with a keycap at its left end. Tapping it swaps the strip for the extra keys (the keycap stays, lit, to swap back), and each app remembers which it last showed: a code editor in the Browser keeps its keys, Messages its words."),
        B("Notification.dc.html", "A message arrives over Files", filesScreen({ overlay: messageBanner }), "The banner slides from under the status bar, full width minus the margins, on the raised surface with the level 3 shadow. It leaves on its own after a few seconds; a tap opens the conversation, a swipe up dismisses it."),
        B("QuickSettingsMessages.dc.html", "The same notification, waiting in Quick settings", `<div class="screen" style="background:rgba(12,13,22,.94)">${statusBar()}<div style="padding:0 16px"><div class="row" style="justify-content:space-between;align-items:baseline;margin:4px 0 16px"><span class="display" style="font-size:48px">14:32</span><span class="caption">Sat 22 Nov · 82%</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:82px;gap:6px">${quickToggle({ i: "wifi", text: "Home-5G", on: true })}${qtile({ svg: mobileTile, text: "Mobile data", on: true })}${qtile({ svg: planeTile, text: "Airplane mode" })}${quickToggle({ i: "bluetooth", text: "Bluetooth" })}${quickToggle({ i: "moon", text: "Do not disturb" })}${quickToggle({ i: "shield", text: "Blocking", on: true })}${quickToggle({ i: "sun", text: "Night light" })}${quickToggle({ i: "lock", text: "Rotation lock" })}${quickToggle({ i: "power", text: "Power" })}${quickToggle({ i: "settings", text: "All settings" })}</div><div class="col" style="gap:14px;margin:18px 0">${slider(70, "sun")}${slider(45, "volume")}</div><div class="eyebrow" style="margin-bottom:10px">Notifications</div><div class="col" style="gap:6px">${notification({ kind: "teal", i: "message", title: "Ana", sub: "Are we still on for coffee at 4?" })}${notifications.map((n) => notification(n)).join("")}</div></div>${navbar()}</div>`, "The banner that went away is not lost: the same message waits as a notification row in Quick settings, with the Messages icon on teal, the app's colour.", true),
      ] },
      { title: "Tasks", date: "Nov 22, revised Dec 13", note: "carlOS keeps track of what the person is working on. Tasks (crimson) holds two places, projects and duties; what is due today is not a third place in Tasks but a card in Today (the feed band), finished there with Mark as done. Projects can be anything (carlOS, a trip, the taxes), which can be anything (carlOS, a trip, the taxes), each with its own colour and what the lock screen may show of it (titles, counts or nothing), and duties, the things that come back every day, some at a time that reminds. Start leads with Today: the person, the day and the weather, the next things to do with their boxes, how many are done; then the messages, then the projects as live tiles, then the sites. The lock screen is Start locked: Today becomes the time, the progress and what is next; each project shows what it allows.", boards: [
        B("TasksProjects.dc.html", "Tasks: projects", `<div class="screen">${statusBar()}${tasksHead(0)}<div class="rows grow" style="overflow:hidden;padding-top:6px">${projects.map(projectRow).join("")}</div>${commandBar([{ icon: "plus", text: "New project" }], { touch: true })}${navbar()}</div>`, "Every project, anything at all, in its colour with how many tasks are open and the next one."),
        B("TasksProject.dc.html", "A project", `<div class="screen">${statusBar({ style: "background:#4f46e5;color:#fff" })}<div class="phead" style="background:#4f46e5"><div class="eyebrow" style="color:#fff;opacity:.8">Project</div><div style="font:300 34px/1.1 var(--font)">carlOS</div><div class="caption" style="color:rgba(255,255,255,.85)">4 open · 12 done</div></div><div class="rows grow" style="overflow:hidden;padding-top:6px">${carlosTasks.filter((t) => !t.done).map((t) => taskRow(t)).join("")}<div class="trow"><span class="t2">${icon("check", 18)}</span><span class="tt t2">12 done</span></div><div class="trow" style="margin-top:8px;box-shadow:inset 0 1px 0 var(--line)"><span class="t2">${icon("lock", 18)}</span><span class="tt">On the lock screen</span><span class="tm">Titles ${icon("chevron", 14)}</span></div></div>${commandBar([{ icon: "plus", text: "Add" }, { icon: "settings", text: "Edit" }], { touch: true })}${navbar()}</div>`, "A project's page in its own colour: its open tasks, what is done, and what the lock screen may show of it."),
        B("TasksProjectLock.dc.html", "What the lock screen shows of a project", `<div class="screen">${statusBar({ style: "background:#4f46e5;color:#fff" })}<div class="phead" style="background:#4f46e5"><div class="eyebrow" style="color:#fff;opacity:.8">Project</div><div style="font:300 34px/1.1 var(--font)">carlOS</div><div class="caption" style="color:rgba(255,255,255,.85)">4 open · 12 done</div></div><div style="flex:1"></div><div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="title">On the lock screen</div><div class="caption" style="margin:6px 0 10px">Anyone holding the phone can see the lock screen.</div>${[["Titles", "4 open, and the next task by its name", true], ["Counts", "Only how many are open", false], ["Hidden", "Nothing of this project", false]].map(([t, c, on]) => `<div class="optrow"><div><div>${t}</div><div class="caption">${c}</div></div><span class="radio${on ? " on" : ""}"></span></div>`).join("")}<div style="height:14px"></div></div>${navbar()}</div>`, "Three choices per project: titles, counts, or nothing. Today's tile on the lock screen follows the same rule for the next task."),
        B("TasksDuties.dc.html", "Tasks: duties", `<div class="screen">${statusBar()}${tasksHead(1)}<div class="rows grow" style="overflow:hidden;padding-top:6px">${duties.map(dutyRow).join("")}</div>${commandBar([{ icon: "plus", text: "Add duty" }], { touch: true })}${navbar()}</div>`, "What comes back: every day or on some days, some at a time that reminds. Each morning they start unticked; the run of days in a row is kept."),
        B("AddTask.dc.html", "Adding from search", `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value: 'call the bank tomorrow', touch: true })}</div><div class="eyebrow" style="margin:18px 16px 6px">Add</div><div class="lrow rich sel"><span class="kind" style="background:var(--crimson)">${icon("plus", 20)}</span><div class="grow"><div>Call the bank</div><div class="caption">Tomorrow · a task</div></div></div><div class="chips" style="padding:8px 16px 4px"><span class="chip2 on">Inbox</span>${projects.map((p) => `<span class="chip2"><span class="pdot" style="background:${p.color}"></span>${p.name}</span>`).join("")}</div><div class="eyebrow" style="margin:16px 16px 6px">Search the web</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("search", 20)}</span><div><div>call the bank tomorrow</div><div class="caption">Search the web</div></div></div><div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`, "Anything typed into search can become a task: Add is the first row, with the day read from the words (tomorrow) and the project to put it in, Inbox unless one is picked."),
        B("Reminder.dc.html", "A duty reminds", filesScreen({ overlay: reminderBanner }), "At its time a duty comes down as a banner over whatever is open, with Done and In 10 min; the same reminder waits in quick settings until it's done."),
      ] },
      { title: "Camera", date: "Nov 23", note: "Camera (orange) is the picture and one button. The viewfinder fills the screen under a transparent status bar; the controls sit on a dark band above the navigation bar: the last photo on the left (it opens Pictures), the shutter, a white ring, in the middle, and switching cameras on the right, dimmed while the phone has one that works. A chip at the top names the camera in use. A photo goes to Pictures and says so for a moment; nothing else asks for attention.", boards: [
        B("Camera.dc.html", "Camera: the viewfinder", viewfinder(), "Edge to edge, as the camera sees it; the bars stay transparent over the picture, white, with a soft shade at the top so the status bar reads on a bright scene."),
        B("CameraShot.dc.html", "A photo taken", viewfinder({ shot: true }), "The last photo takes its place on the left and a short note says where it went."),
      ] },
      { title: "Phone", date: "Nov 24", note: "Phone (lime) holds calls and the people they're with: recents, people and the keypad are its pivots, and Messages names the same people. A call takes the whole screen, over any app and over the lock screen (answering doesn't unlock the phone): the caller large and light, square buttons, lime to answer and crimson to end. Missed calls are crimson in recents and wait in the hub.", boards: [
        B("Phone.dc.html", "Phone: recents", `<div class="screen">${statusBar()}${phoneHead(0)}<div class="grow" style="overflow:hidden">${recents.map(callRow).join("")}</div>${navbar()}</div>`, "Calls newest first: who (missed in crimson, with how many), in or out and the line, when; the phone on the right calls back. A tap opens the person."),
        B("PhoneKeypad.dc.html", "Phone: the keypad", `<div class="screen">${statusBar()}${phoneHead(2)}<div class="dialnum">21 5550-01</div><div class="dialmatch">Ana Souza · Mãe · 4 more</div><div class="grow"></div><div class="dialpad">${[["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["*", ""], ["0", "+"], ["#", ""]].map(([d, l]) => `<span>${d}<small>${l || "&nbsp;"}</small></span>`).join("")}</div><div class="dialgo"><span class="call">${icon("phone", 24)}</span><span class="back">${icon("left", 22)}</span></div><div style="height:12px"></div>${navbar()}</div>`, "The number large and light; under it, the people whose numbers or names (by the keys' letters) match. Square keys, a long press on 0 for +. Call is lime and wide."),
        B("PhonePeople.dc.html", "Phone: people", `<div class="screen">${statusBar()}${phoneHead(1)}<div class="grow" style="overflow:hidden">${["A", "B", "C", "D", "E", "M"].map((letter) => `<div class="letter">${letter.toLowerCase()}</div>${people.filter((p) => p.name.startsWith(letter)).map((p) => `<div class="thread">${avatar(p.name)}<div class="grow"><div style="font:300 20px/1.2 var(--font)">${p.name}</div><div class="msgline">${p.kind}</div></div></div>`).join("")}`).join("")}</div>${navbar()}</div>`, "By letter, each letter a lime square as Windows Phone had them: a tap on one shows every letter to jump to. People come from a .vcf file (Google Contacts and Android export one) or are added here."),
        B("Contact.dc.html", "A person", `<div class="screen contact">${statusBar()}<div class="head"><div class="eyebrow">Phone</div></div><div class="bigname">Ana Souza</div>${photoFor("Ana Souza")}<div class="lrow rich"><span class="kind" style="background:var(--lime)">${icon("phone", 20)}</span><div class="grow"><div>Call mobile</div><div class="caption">+55 21 5550-0142</div></div></div><div class="lrow rich"><span class="kind" style="background:var(--teal)">${icon("message", 20)}</span><div class="grow"><div>Text</div><div class="caption">In Messages</div></div></div><div class="eyebrow" style="margin:18px var(--margin) 4px">Recent</div>${callRow(recents[0])}<div class="grow"></div>${navbar()}</div>`, "The name large, the picture as a square, then what can be done: call, text. Recent calls with them below. Edit and Delete are in the commands, as in Files."),
        B("IncomingCall.dc.html", "A call comes in", callScreen({ state: "Incoming call", name: "Ana Souza", line: "mobile · +55 21 5550-0142", buttons: `<div class="callend"><span class="decline">${icon("hangup", 22)}Decline</span><span class="answer">${icon("phone", 22)}Answer</span></div>` }), "Over everything, the lock screen included, while it rings and vibrates. Answer is lime on the right, where the thumb is; Decline crimson. The power key silences it."),
        B("InCall.dc.html", "On a call", callScreen({ state: "04:12", name: "Ana Souza", line: "mobile · +55 21 5550-0142", buttons: `<div class="callbtns"><span class="on">${icon("volume", 22)}Speaker</span><span>${icon("micoff", 22)}Mute</span><span>${icon("keypad", 22)}Keypad</span></div><div class="callend"><span class="end">${icon("hangup", 22)}End call</span></div>` }), "The time on the call where the state was. Speaker, mute and the keypad as square toggles (on in the accent); End is crimson and wide. The screen turns off at the ear."),
      ] },
      { title: "Photos", date: "Nov 24", note: "Photos (emerald) is the camera's other half: every photo in ~/Pictures by day, newest first, as square thumbnails two pixels apart, and one photo at a time on black. The camera's last photo opens the viewer on it; Files' Pictures opens the grid.", boards: [
        B("Photos.dc.html", "Photos: every photo by day", photosScreen(), "Days are eyebrows (Today, Yesterday, then the date), four thumbnails a row, the backend making and keeping them small so the grid scrolls fast. A tap opens the viewer; a long press selects, as in Files."),
        B("PhotoViewer.dc.html", "One photo", photoViewer(), "The photo alone on black, the whole of it; swipe for the next or the previous, pinch to zoom, a tap hides the bars. Above, when and with which camera; below, Info and Delete."),
        B("PhotoDelete.dc.html", "Delete asks first", photoViewer({ overlay: `<div class="scrim"></div><div class="sheet" style="padding:0 20px var(--navbar-clear)"><div class="grip"></div><div class="title">Delete this photo?</div><div class="caption" style="margin:8px 0 22px">It stays in Trash for 30 days, then goes for good.</div><div class="row" style="gap:8px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Delete", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>` }), "As in Files: a sheet from the bottom, Delete beside Cancel. Deleted photos wait in a Trash for 30 days, so a slip can be undone from Files."),
      ] },
      { title: "Studio, webcam and editor", date: "Dec 13", note: "Studio mixes the screen, the webcam, code and images and records the mix. The Webcam app is Camera's video mode; the Editor trims, captions and exports the take. Record is the only red. The phone shows the stage first and keeps the controls within the thumb's reach: the stage is the whole screen, a tap on a source edits it, a long press can remove it later, and the phone records the same mix the desktop does. Drawn in Cobalt, the Mustache look's theme.", boards: [
        B("Studio.dc.html", "Studio: the stage in your pocket", studioScreen(), "The stage is the whole screen: the modern-CSS demo with its dotted grid, the For you / Following / Popular nav in blue debug hit areas, the dead-zone HUD, the code panel and the webcam PiP, named Code + camera. Full, PiP and Code are the scene strip; Screen, Webcam, Code and Logo are the sources as quiet chips. A tap on a source edits it and a long press can remove it later. The phone records the same mix the desktop does, with the timer and Videos beside Record and the mic level at the thumb. Record is the only red."),
        B("StudioRecording.dc.html", "Studio: recording, with the stage live", studioScreen({ recording: true }), "Recording changes only what must: a crimson REC band with 04:12, Stop and Pause, Recording to Videos, and a live mic. The stage keeps running and the Code + camera scene stays selected. No other colour is added."),
        B("Webcam.dc.html", "Webcam: video, not just a photo", webcamScreen(), "The Webcam is Camera's video mode, not another app: the same orange Camera, the picture edge to edge under a transparent status bar, the controls on a dark band above the bar. Photo and Video switch in place with Video selected; the chip names Front camera · 1080p. Record is crimson, the last clip is a square, and the mic and camera switch sit beside it. Use in Studio says the camera can be a Studio source."),
        B("WebcamRecording.dc.html", "Webcam: recording a clip", webcamScreen({ recording: true }), "The same viewfinder in the recording state: REC 00:12 rides at the top, the record control becomes Stop, and the last clip says Saved to Videos."),
        B("Editor.dc.html", "Editor: trim, caption and export on the phone", editorScreen(), "The phone Editor is trim, caption and export, not a full NLE: the preview and its transport, then the horizontal timeline with the video strip, caption blocks from the CSS episode, the audio waveform, trim handles and the accent playhead. Cut, Caption, Music and Export are the commands; Export is primary."),
        B("EditorExport.dc.html", "Export: the system sheet", editorScreen(editorExportSheet), "The system sheet from the bottom: 9:16, 1:1 or 16:9 and 1080p, then Cancel and Export. The same sheet language as the phone's other boards."),
      ] },
      { title: "Store", date: "Nov 22", note: "The store installs web apps: sites and PWAs from a catalogue reviewed in the open (carlOS's apps/), some with an adapter that lays a site out for a phone. An installed app is an app, not a tab: its tile on Start, its row in All apps, its own window and card in the switcher, no address bar, the browser's logins. Installing is where it may notify. Its places are pivots here and the nav pane on the desktop: discover, categories, installed. The browser's More offers Install on a site the catalogue knows or one with a manifest; search finds what isn't installed yet.", boards: [
        B("Store.dc.html", "Store: discover", `<div class="screen">${statusBar()}${storeHead(0)}<div style="padding:10px 16px 0">${field({ text: "Search apps and sites", touch: true })}</div><div class="grow" style="overflow:hidden;padding:14px 16px 0"><div class="hero" style="background:#6965db"><span class="art">${glyph("notes", 64)}</span><span class="eyebrow" style="color:#fff;opacity:.8">This week</span><div style="font:300 28px/1.1 var(--font)">Excalidraw</div><div class="caption" style="color:#fff">Diagrams that look drawn by hand. Works offline.</div></div>${shelf("messaging")}${shelf("ai")}${shelf("read")}</div>${navbar()}</div>`, "The week's pick in its own colour, then the shelves, each a row of the apps' tiles exactly as Start will show them. A tile opens the app's page."),
        B("StoreApp.dc.html", "An app's page", whatsappPage, "The app's colour fills the top and, by the bars' rule, the status bar. Install is the one primary action. The facts say what it is and what it may do: the kind (here an adapter, layout only), notifications, where it was tested and where it comes from."),
        B("StoreInstall.dc.html", "Install: what it gets, then Install", whatsappPage.replace(`<div style="flex:1"></div>${navbar()}</div>`, `<div style="flex:1"></div>${installSheet}${navbar()}</div>`), "The sheet shows the tile it will get and three switches: Start, notifications, the adapter. Nothing else is asked; other permissions (the camera, the microphone) are asked by the app when it needs them, as in the browser."),
        B("StoreInstalled.dc.html", "Installed", `<div class="screen">${statusBar()}${storeHead(2)}<div class="rows grow" style="overflow:hidden;padding-top:8px">${[[byId("whatsapp"), "Phone layout · notifications"], [byId("lichess"), "Phone layout"], [byId("claude"), "Works offline · notifications"], [byId("hn"), "A site"], [byId("lobsters"), "A site"]].map(([e, sub]) => installedRow(e, sub)).join("")}</div>${commandBar([{ icon: "plus", text: "Add a site" }, { icon: "search", text: "Search" }], { touch: true })}${navbar()}</div>`, "What is installed, with what each one got. A long press offers Open, Notifications on or off, and Remove. Add a site installs any address: a PWA brings its own name, icon and colour; any other site gets its letter on the colour of its icon."),
        B("SearchStore.dc.html", "Search finds it in the store", `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value: 'lich', touch: true })}</div><div class="eyebrow" style="margin:18px 16px 6px">From the store</div><div class="lrow rich sel">${storeMark(byId("lichess"))}<div class="grow"><div>Lichess</div><div class="caption">Free chess · Phone layout</div></div>${button("Install", { primary: true })}</div><div class="eyebrow" style="margin:16px 16px 6px">Go to</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("globe", 20)}</span><div><div>lichess.org</div><div class="caption">Open in a tab</div></div></div><div class="eyebrow" style="margin:16px 16px 6px">Search the web</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("search", 20)}</span><div><div>lich</div><div class="caption">Search the web</div></div></div><div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`, "Typing a name the phone doesn't have finds it in the store, above Go to and Search the web; Install opens the same sheet."),
      ] },
      { title: "Made apps", date: "Nov 27", note: "The native AI's first job is not a chat: it cooks apps. An app of yours is a Light app the system writes in the Workshop's VM and installs like the store's: a tile on Start, a card in the switcher, storage of its own. Three verbs. Make: in Start's field, say what you need; the plan is shown whole (the name, what it does, what it uses, its tile) and nothing is made until Make; the tile appears at once and says it is being made. Change: inside an app of yours, Ask in the command bar raises a sheet; say what should change and, with the sheet down to its field, tap anything in the app to mean this; the change lands with Undo, and the Workshop keeps every version. Launch: send it to a person as an app they install with a tap, or put it in the store, which opens a pull request to the catalogue. The system names what it read and claims nothing about where the thinking happens. No sparkle, no face: the assistant is content in the system's own type.", boards: [
        B("MakeAsk.dc.html", "Make: a request in the field, the plan shown whole", makeAsk, "The field reads a request as it reads an address or a task. Make comes first: the app's name, what it does, where it is made, its tile and what it will ask for. Nothing is made until Make; Change opens the plan with its parts editable. Search the web stays under it."),
        B("Suggested.dc.html", "Suggested: an app the system offers to make", startScreen().replace('<nav class="navbar"', suggestSheet + '<nav class="navbar"'), "Suggested, the assistant's tile on Start, opens its offer as a sheet: what the app would do, and what it was seen in, each source named. Make makes it as the field's Make does; Not now turns the tile to the next offer. One offer at a time, never a stack of them; an offer that runs nothing, as this one, still runs nothing until Make.", true),
        B("StartMaking.dc.html", "The tile appears at once, and says so", startScreen({ runs: "making" }), "Back on Start the tile is already there, in its colour, honest about its state: being made, a minute left. A tap opens what exists so far.", true),
        B("Runs.dc.html", "Runs: the app, with Ask in its command bar", runsScreen(), "A made app is an app like the others: the eyebrow, its places as pivots, its colour as its accent, the command bar. Ask is the one command every made app carries."),
        B("RunsAsk.dc.html", "Ask: say what should change, point at this", runsScreen({ pointed: true, overlay: askSheet }), "The sheet rises from the bottom with the field and the app's history under it. With the sheet down, a tap on anything in the app behind means this: here the list of runs, framed in the accent. Change applies it."),
        B("RunsChanged.dc.html", "The change lands, with Undo", runsScreen({ chart: true, overlay: changedBanner }), "The week as a chart under the total, the list kept. The banner says what changed and offers Undo; the Workshop keeps the version before. Nothing asks twice."),
        B("Workshop.dc.html", "Workshop: the apps you made", workshop, "Every app made here, with how many changes, when, and where it is (on Start, sent). Making shows what is being made now; Shared what was sent or put in the store. New app opens the field."),
        B("WorkshopApp.dc.html", "An app's page: its changes, who has it", workshopApp, "The app's colour fills the top, as the store's pages do. Its changes newest first, each with where it was asked; a tap on one goes back to it. Shared lists who has it. Open, Ask, Send and Store are its commands."),
        B("SendApp.dc.html", "Launch: send it to a person", sendAsk, "“send runs to ana” in the field: the plan says what she gets (an app she installs with a tap, no store, no account), what her phone will ask her, and that later changes are offered, never pushed. Send sends it in Messages."),
      ] },
      { title: "Edge to edge", date: "Dec 3", note: "An app runs to the bottom edge, and the navigation bar floats over it, as on Android: there is no strip under the bar to colour, so nothing samples what the app's bottom looks like. Content scrolls on behind the buttons, and a list ends with the bar's room so its last row can come up above them; an app's fixed controls (Files' command bar, Music's player) sit just above the bar. The buttons read over anything: the theme's ink on a soft scrim of the theme's ground over the shell's own apps, white on a neutral dark scrim over a site, whose colours carlOS cannot know. A site is given the same room at the end of its page, so nothing is left under the buttons, except a site's own fixed bar. The status bar keeps the app's top colour, now declared rather than read: a shell app's own token, a site's theme-color, else the theme's bar.", boards: [
        B("EdgeSettings.dc.html", "Settings, its list going on behind the bar", e2e(themed("cobalt", settingsScrolled())), "The rows run to the edge; the last ones pass behind the buttons under the scrim, and the list ends with the bar's room so about can scroll up above them. No band of another colour at the bottom."),
        B("EdgeFiles.dc.html", "Files: the command bar sits above the bar", e2e(themed("cobalt", filesAbove())), "A fixed bottom bar of commands moves up by the bar's room and keeps its own colour; under it the app's ground goes on to the edge behind the buttons."),
        B("EdgeMusic.dc.html", "Music: the player above the bar", e2e(themed("cobalt", musicAbove())), "The controls end above the bar; below them only the app's ground and the scrim, the buttons in the ink."),
        B("EdgeSite.dc.html", "A site, above a dark band", hnSite(), "A site is the one thing that does not run to the edge: its own bottom bar (Instagram's and X's tabs, WhatsApp's message field) would sit under the buttons and lose its taps. Hacker News ends above the navigation bar, whose buttons are white on a black band, as Android draws apps that are not edge to edge. The status bar is the site's own orange, its theme-color."),
      ] },
      { title: "Themes and layouts", date: "Dec 3", note: "Two choices make the whole look, both in Settings › Look and both switchable as it runs. A theme is one system-wide set of colours: a ground, an ink, an accent, light or dark, and optionally the apps' tile colours; every role (bars, panes, surfaces, fields, the three text steps, the accent's companions) is derived from those few by mixing the ink into the ground, and the text dims only as far as 4.5:1 allows. The lock, the home, the bars, the keypad, the boot layer and every app's page take it. Presets: Cobalt (a phone's default), Palette (the website's teal, espresso and frosted red, with the tiles recoloured), Night, Day, Forest, Crimson, Graphite, Plum. A layout is a lock screen and a home that belong together: Mustache (its lock, its home), Metro (Glance and the tiles), Android later; a lock or a home can still be picked apart from the layout. Packages adapt, they no longer bring colours: a look may suggest a theme, never impose one. One contrast rule decides how an app's mark is drawn: a colour too close to the ground to be told apart (ΔE under 30, hue counted) loses its square, its glyph drawn in the ink.", boards: [
        B("ThemeMustachePalette.dc.html", "Mustache in Palette: the home", themed("palette", mhHome("square", "", false, mhLines, "palette")), "The website's colours as a theme: teal ground, espresso ink and accent. The apps' squares take the theme's app palette (Files frosted red, Music and Settings deep teal); the Browser and the Store, teal on teal, lose their squares by the contrast rule and show their glyphs in espresso."),
        B("ThemeMustachePaletteLock.dc.html", "Mustache in Palette: the lock", themed("palette", muScreen()), "The same lock, no colour of its own: the clock and the lines in espresso on teal, the lock filled in the ink as the mustache reaches it."),
        B("ThemeSettingsPalette.dc.html", "Settings in Palette", themed("palette", settingsList()), "Every app's page takes the theme's ground and accent: Settings on teal, its rows a shade darker, its words espresso; each page's own icon squares keep the app palette."),
        B("ThemeMustacheDay.dc.html", "Mustache in Day: the home", themed("day", mhHome("square", "", false, mhLines, "day")), "A light theme: the hand-tuned Day roles, ink on pale grey; every square keeps its colour, since each stands clear of the ground."),
        B("ThemeSettingsCobalt.dc.html", "Settings in Cobalt", themed("cobalt", settingsList()), "Cobalt reaches the apps too: the pages on cobalt, the rows a step lighter, cream words; the cream accent marks the one thing that matters on a page."),
        B("ThemeMetroCobalt.dc.html", "Metro in Cobalt: the tiles on the theme's ground", themed("cobalt", metroOnGround()), "Metro is the tiles' layout: live tiles in the app palette, the doors and the dock a faint step of the ink over the ground instead of glass over a picture (Metro's background can still be a picture, its own setting)."),
        B("ThemeMetroPalette.dc.html", "Metro in Palette", themed("palette", metroOnGround()), "The tiles recoloured by the theme's app palette, as the website's look did: teal, deep teal, frosted red and espresso on teal."),
        B("ThemeMetroNight.dc.html", "Metro in Night", themed("night", metroOnGround()), "Night is the shell as it was: the tiles in their own colours on near black."),
        B("SettingsLook.dc.html", "Settings › Look: the layout, the theme, the layout's own settings", themed("cobalt", settingsLook("cobalt")), "One page for the whole look. Layout: each layout as a preview of its home, the chosen one framed in the accent; Android listed as coming. Theme: the presets as swatches of their ground and ink. Then the chosen layout's own settings (Mustache: its home's layout and how it marks the apps; Metro: the tiles' style and the background picture), and a way into picking a lock or a home apart from the layout. Lock screen keeps what the lock may show."),
        B("OnboardingLook.dc.html", "The first run: a layout and a theme", themed("palette", onboardingLook("palette")), "The onboarding's look step asks the same two things, with the same previews, so the first choice and the later one are the same screen."),
        { file: "WebsiteControls.dc.html", title: "The website: the phone and its controls", w: 1100, h: 900, note: "trycarlos.dev keeps its teal and espresso, and its live phone opens in the Palette theme with the Mustache layout, so the phone is part of the page. Under it, two controls in the site's own language (square, espresso on teal, the eyebrows in capitals): Theme, the presets as swatches, and Layout, Mustache · Metro · Android (soon). They change the running phone as it runs, in the tab, without reloading it; nothing is saved.", html: board({ title: "The website: the phone and its controls", tokensCss, body: websiteBoard, css }) },
      ] },
      { title: "Security", date: "Dec 4", note: "Security is one app for what protects the phone and the servers the person runs. On the phone, fail2zig, an open-source intrusion-prevention daemon, bans addresses that attack the phone's open doors, SSH and the hotspot; carlOS adds what fail2zig does not do: every outbound request apps and sites make, by app, with Allow, Block, Redirect or Fake (answer with an empty or made-up response), and what the radios report (an unknown Bluetooth device pairing, a Wi-Fi network imitating a saved one, the modem falling back to 2G). Servers are the person's own machines running fail2zig, read over SSH; carlOS shows their bans and jails and never needs a password on screen. Calm security: counts are said quietly, and nothing is red unless something needs the person. Drawn in Cobalt, the Mustache look's theme; on the Mustache home Security is a line among the others.", boards: [
        B("StartSecurityTile.dc.html", "Start: the Security tile among the usual tiles", themed("cobalt", securityStart()), "Security takes Suggested's place and shape on Start, 2×2 in the app's olive: what it did today, large and light, and under it the one thing that needs the person, if any; a tap opens the app.", true),
        B("Security.dc.html", "Security: the overview, a dashboard", themed("cobalt", secOverview()), "One figure leads, what was blocked today, over the day so far by hour (the current hour full, the hours to come a line). Then the four parts' states, the hosts blocked most, and each server's last 24 hours on one shared scale, so the office gateway's spike reads at once. Every part opens its pivot."),
        B("SecurityNetwork.dc.html", "Security: network, every app and site", themed("cobalt", secNetwork()), "The network pivot lists what has made requests today, each app or site in its own colour, with the count, what was blocked and the last host it reached. The field searches the apps and the hosts."),
        B("SecurityRequest.dc.html", "One app's hosts, and a host's rule", themed("cobalt", secRequest()), "Each host under the app, with its count and its current rule. The sheet changes one host: Allow, Block, Redirect to an address or Fake an empty answer, for this app only or for every app."),
        B("SecurityHotspot.dc.html", "Security: the hotspot", themed("cobalt", secHotspot()), "The hotspot's name and hidden password sit first, then who is connected and what each has used, with Block beside each device. fail2zig's bans for the hotspot are counted under them."),
        B("SecurityServers.dc.html", "Security: the servers", themed("cobalt", secServers()), "Every server the person runs, read over SSH: its host, fail2zig's version, its jails and bans, and a small square that says whether it is fine or needs the person. Add server is the command."),
        B("SecurityServer.dc.html", "One server: jails, last bans, health", themed("cobalt", secServer()), "The jails count their bans and failures, the last bans can be undone one at a time, and the health line says it was checked a moment ago over SSH."),
        B("SecurityRadios.dc.html", "Security: the radios", themed("cobalt", secRadios()), "The radios' events as notification rows: what happened and what carlOS did about it, quiet until something needs the person."),
        B("Profiles.dc.html", "Settings › Profile: a set of apps, a Start, a theme", themed("cobalt", secProfiles()), "Everyday, Creative and Security are three ways to use the same system; a profile is a set of apps, a Start, a theme and defaults, and switching keeps every file."),
        { file: "WebsiteProfiles.dc.html", title: "The website: a third control, Profile", w: 1100, h: 900, note: "The website's controls gain Profile beside Theme and Layout, in the same site language: Everyday · Creative · Security. The phone in the middle runs the Security profile's Start, with its theme, its apps and its outbound default; the page keeps the site's teal and espresso.", html: board({ title: "The website: a third control, Profile", tokensCss, body: websiteProfilesBoard, css }) },
      ] },
      { title: "The mustache home", date: "Dec 3", note: "Mustache on both sides of the lock: the home in the lock's ground, ink and type, following the look's preset (Night and Graphite make it dark), so the splash, the lock and the home read as one thing. Chosen: the lock opened. The lock's lines stay where they were and become doors, the greeting takes the clock's place, and under them the apps as words in blocks of ten, two columns each, side by side: the next block's first column shows at the screen's edge, a swipe brings it in and a swipe back returns; the first block is the person's own order, the next ones hold every other app by name, so this home has no All apps page apart from itself. The dock is four glyphs in the ink; the bar is the shell's. Three ways an app may show itself, to choose from: a square in its colour with its glyph (the system's icon), its glyph in the ink, the word alone. Two directions drawn and not taken stay at the end: poster words, and the grid recoloured. The classic Start stays as the home called Tiles; homes are chosen in Settings like lock screens and will be packages like them.", boards: [
        B("HomeMustache.dc.html", "The lock, opened: the lines as doors, the apps as words", mhHome("square"), "The date's eyebrow and the lines sit exactly where the lock had them; the clock has shrunk into the status bar's time and the greeting stands in its place at Headline. Every line is a door: Messages opens the hub, Next opens Tasks, Playing opens Music (its controls stay, as on the lock), Suggested opens the plan. Under them the first block of apps, each with a 24 px square in its colour and its white glyph, the icon rule, the one place colour appears; a live app says its state after its name. At the right edge the next block begins: a column of marks cut by the screen, the only hint that there is more. The dock is the four glyphs in the ink, no squares. Note the Browser's cobalt square on the cobalt ground: the mark vanishes and only the glyph is left, which argues for the glyph-in-ink variant."),
        B("HomeMustacheNext.dc.html", "Swiped: the next block of apps", mhHome("square", "", true), "The finger led the blocks left: the second block sits where the first was, the rest of the apps by name, each with its state; the first block waits off the left edge and a swipe back returns it. Nothing peeks at the right: there is no third block, and the edge says so honestly. The lines above do not move; they are the home's live part, the blocks are its doors."),
        B("HomeMustacheMusic.dc.html", "Playing: the song, how far it is, and its controls", mhHome("square", "", false, mhLinesMusic(true)), "While a song is loaded, playing or paused, its line grows into the lock's music block and comes last, under the other lines, nearest the apps and the thumb, in the same type: the song and the artist (a tap opens Music), a thin line of how far it is with the time left counting down, and previous, play or pause, next under it. The weather gives way so the apps keep their place; it comes back when nothing is loaded. On the lock the same block acts without unlocking; here it is simply the music, one tap from the home."),
        B("HomeMustacheSecurity.dc.html", "Security: its line, grown while something needs the person", mhHomeSecurity, "Security is a line like Messages and Next: on a calm day one line, the requests blocked today. While something needs the person it grows into a block and comes last, nearest the thumb, as music does: what needs them, the day's counts, and the day so far by hour as bars in the ink, the current hour full; a tap opens Security's dashboard. Everything else is HomeMustache as it is."),
        B("HomeMustacheGlyphs.dc.html", "Marks: the glyph in the ink", mhHome("glyph"), "The same home with each app's stroked glyph in the ink before its name, no colour square. Nothing on the screen but the ground and the ink, as on the lock, and the Browser's mark no longer vanishes; an app is told by its shape and its name. Sites with a letter for a mark (Hacker News) show the letter in the ink. The next block peeks as a column of glyphs."),
        B("HomeMustachePlain.dc.html", "Marks: the word alone", mhHome("plain"), "The same home with no marks at all: the names in the ink, two columns, the lines above them. The purest reading of the lock's rule that the words are the track, and the easiest to scan as a list; apps lose the identity the rest of the system gives them (their colour, their glyph), two columns of plain words can read as a settings page, and the next block peeks as the first letters of names, the weakest of the three hints."),
        B("HomeMustacheOpen.dc.html", "The unlock mid-way: nothing replaced", mhOpening, "The slide let go: the lock's face is becoming the home. The clock shrinks and joins into the status bar's time, the greeting fades in under the date, the lines do not move at all, the app blocks rise in from below in a cascade, and the foot's mustache glides from the slide to the middle of the bar, where it stays as Start's button: the mark that began on the splash ends on the bar. 350 ms, ease-in-out; with reduced motion the two cross-fade."),
        B("HomeMustacheWords.dc.html", "Not taken: poster words", mhPoster, "No lines: each pinned app is a word at the clock's weight, its live state as a caption, the way the lock's clock stacks. Bolder and quieter at once, but it carries fewer apps than the blocks and says less about each, and the words compete with the clock when the lock is this look too."),
        B("HomeMustacheTiles.dc.html", "Not taken: tiles recoloured", mhTiles, "Start's grid, untouched, on the look's ground: every tile in the ink at a sixth of its opacity, doors and the dock at a twelfth, the counts and marks in the ink; the photo and the album cover stay, since they are content. It keeps every live tile as it is and costs a stylesheet. But it keeps the mosaic too: the boxes Mustache does away with, now all one colour, and the apps lose their colours with nothing in return."),
      ] },
      { title: "The mustache lock", date: "Dec 2", note: "One of the lock screens, chosen in Settings. The boot splash's cobalt and cream carry on into the lock, so starting the phone, waiting on it and opening it read as one movement. The clock is the poster here, stacked, over three times Display; under it what waits, in labelled lines like the site's; at the foot, the mustache to slide into the lock. Square and solid like the rest: no track is drawn, the words are the track.", boards: [
        B("LockMustacheBoot.dc.html", "The boot splash, and the lock's first frame", `<div class="screen nobar mu"><div class="mu-boot">${mustache(130)}</div></div>`, "Plymouth draws the mustache centred on cobalt (#2457c5), a third of the width. The lock draws exactly this frame first, and sway's background is the same cobalt, so the handover from boot to the session has no cut. Then the mustache glides down to its place at the foot (350 ms, ease-in-out, on a slight curve, shrinking to 76 px) while the date, the clock and the lines come in from 24 px below, 20 ms apart."),
        B("LockMustache.dc.html", "Locked: the time, what waits, the mustache to slide", muScreen(), "The date as an eyebrow over the hours and the minutes, stacked, Light, 184 px; what waits sits low, by the hand, one labelled line each: messages (who, or how many), the next task, the weather, what's playing. A line is there only when it has something to say; the battery joins only when low or charging. The status bar leaves the time out, as on every lock. Cream is 5.4:1 on this cobalt; the labels are 90% cream, 4.7:1."),
        B("LockMustacheSlide.dc.html", "Sliding: the mustache follows the finger to the lock", muScreen({ foot: "sliding", cls: "leaving" }), "The finger leads: the words go as it lands, and the mustache moves with it along the foot, tilting into the slide. Near the lock, the lock turns solid, cream with the cobalt glyph, and pulls the mustache in over the last 24 px; let go before it and a spring brings the mustache home. The face dims as it goes. A tap on the mustache or Enter does what the slide does, for anyone who can't drag; to a screen reader the foot is one button, Unlock."),
        B("LockMustacheOpen.dc.html", "Open: the mustache in the lock, the face lifting away", muScreen({ foot: "docked", cls: "lifting" }), "In the lock, the mustache takes the glyph's place. With no PIN the cobalt lifts away upward at the finger's speed (smooth) and Start is underneath, as it was all along; with a PIN, the PIN comes first."),
        B("LockMustachePin.dc.html", "With a PIN: the mustache waits at the top", `<div class="screen nobar mu">${statusBar({ time: "" })}<div class="mu-pintop">${mustache(64)}<div class="mu-pintime">14:32</div><div class="mu-date">Enter PIN</div></div><div class="mu-dots"><i class="on"></i><i class="on"></i><i></i><i></i></div><div class="mu-pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => `<div class="mu-key">${n}</div>`).join("")}<div class="mu-key"></div><div class="mu-key">0</div><div class="mu-key">${backspace}</div></div><div class="mu-cancel">Cancel</div></div>`, "The mustache rises from the lock to the top of the keypad and waits there over the time. The digits are numbers alone, Light, no keys drawn; each one typed fills a square. A wrong PIN shakes the mustache and clears the squares; five wrong dim the keypad for 30 s, as on the other lock. Cancel goes back to the face."),
        B("LockMustachePrivate.dc.html", "What it may show: counts only", muScreen({ rows: muRowsCounts }), "Each line follows Settings: messages show who or only how many, the next task its title or only how many are left, music its title or nothing. Counts only is the default for messages; names are a choice."),
        B("LockMustacheMusic.dc.html", "Playing: the song, how far it is, and its controls", muScreen({ rows: muRowsMusic(true) }), "While something plays (or sits paused), its line grows into a block on the same column: the song and the artist, a thin line of how far it is with the time left (it counts down as it plays), and previous, play or pause, next, in the cream, each a 44 px target (play a little larger). The controls act at once, with the phone still locked: playing needs no PIN. Weather gives way to keep the foot where it is. Paused, the label says Paused and the middle control is play. With Settings' What's playing off, none of this shows.", true),
        B("SettingsLock.dc.html", "Settings: the lock screen's look, and what it shows", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Settings</div><div class="title" style="font:300 34px/1.15 var(--font)">lock screen</div></div><div class="eyebrow" style="margin:14px 16px 0">Look</div><div class="lookpick">${[["Mustache", `<div class="scaled">${muScreen()}</div>`, true], ["Glance", `<div class="scaled" style="background:linear-gradient(rgba(4, 6, 14, 0.1), rgba(4, 6, 14, 0.3)), url(../assets/wallpaper-aurora.png) center / cover"><div class="screen nobar locked">${statusBar({ time: "" })}<div class="start" style="flex:1;display:flex;flex-direction:column"><div class="tiles">${meTile()}${timeTile()}${tasksStripLocked()}${hubStrip()}</div></div></div></div>`, false], ["Time", `<div class="scaled"><div class="look-time"><div class="t">14:32</div><div class="mu-date" style="color:#9ca3af">Wednesday · 2 December</div></div></div>`, false]].map(([name, preview, on]) => `<div class="look${on ? " on" : ""}"><div class="thumb">${preview}${on ? `<span class="check">${icon("check", 16)}</span>` : ""}</div>${name}</div>`).join("")}</div><div class="eyebrow" style="margin:20px 16px 8px">On the lock screen</div><div class="col" style="gap:4px">${[["Messages", "Who wrote, or only how many", '<span class="t2">How many</span>'], ["Next task", "Its title, or only how many are left", '<span class="t2">Title</span>'], ["Weather", "Here and now", toggle(true)], ["What's playing", "The song and the artist", toggle(true)]].map(([t, sub, end]) => `<div class="row" style="gap:14px;padding:14px 16px;background:var(--raised)"><div class="grow"><div>${t}</div><div class="caption">${sub}</div></div>${end}</div>`).join("")}</div></div>`, "Lock screens are looks over one lock: the same PIN, the same waking, the same lines of what waits, each drawing them its own way. Mustache, the splash's; Glance, Start locked over the wallpaper; Time, the clock alone on black, kind to the battery. Under them, what any of them may show."),
      ] },
      { title: "People, calls and messages", date: "Dec 11", note: "People is an app of its own, and Phone and Messages name people through it. A person is no longer a row: it is records from sources (this phone, a .vcf import, a CardDAV account, an app like WhatsApp) linked into one card, with handles in E.164 and a Me card for the owner. Phone keeps lime and Messages teal; People takes the system accent for its own marks, and every provider keeps a colour of its own: calls lime, SMS teal, WhatsApp green. A conversation belongs to one provider, so a person with both shows two conversations and a history that mixes them. The picker, composer and dialer confirm are the shell's sheets, the same over any app.", boards: [
        B("People.dc.html", "People: the hub, Me first, then everyone under their letter", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">People</div>${pivots(["all", "favourites", "recent"], 0)}</div><div class="rows" style="padding-top:2px"><div class="thread"><span class="avatar" style="background:var(--lime)">J</span><div class="grow"><div class="row" style="gap:6px"><span style="font:300 20px/1.2 var(--font)">Jane</span><span class="caption">Me</span></div><div class="msgline">+55 21 5550-0100</div></div>${icon("star", 18)}</div><div class="letter">a</div>${personRow(people[0], { line: "WhatsApp", marks: providerMark("whatsapp") })}<div class="letter">b</div>${personRow(people[1])}<div class="letter">c</div>${personRow(people[2])}<div class="letter">d</div>${personRow(people[3])}</div>${navbar()}</div>`, "The Me card leads, then every person under a lime letter: the jump list's letters in the list itself (the next board is the whole list). A row's second line is the number, or WhatsApp when that is where the person writes; the pivots are all, favourites and recent."),
        B("PeopleJump.dc.html", "People: the jump list, every letter", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">People</div><div style="font:300 34px/1.15 var(--font)">jump list</div></div><div class="jumpgrid">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l) => `<span class="${"ABCDEJM".includes(l) ? "on" : "dim"}">${l}</span>`).join("")}</div><div class="caption" style="padding:10px var(--margin)">A, B, C, D, E, J and M have people; the other letters are dimmed, so a tap never lands on an empty letter.</div>${navbar()}</div>`, "The jump list as Windows Phone had it: a square per letter, the ones with people lime and the empty ones dimmed. A tap goes to that letter in the list; it is the quick way through a long address book."),
        B("Person.dc.html", "A person: every handle, and the history across providers", `<div class="screen contact">${statusBar()}<div class="head"><div class="eyebrow">People</div></div><div class="bigname">Ana Souza</div>${photoFor("Ana Souza").replace('style="', 'style="width:96px;height:96px;margin:10px var(--margin) 6px;font:200 44px/1 var(--font);')}<div class="lrow rich"><span class="kind" style="background:var(--lime)">${icon("phone", 20)}</span><div class="grow"><div>Call mobile</div><div class="caption">+55 21 5550-0142</div></div></div><div class="lrow rich"><span class="kind" style="background:var(--teal)">${icon("message", 20)}</span><div class="grow"><div>Text</div><div class="caption">SMS · in Messages</div></div></div><div class="lrow rich"><span class="kind" style="background:#128c4a">${glyph("whatsapp", 20)}</span><div class="grow"><div>WhatsApp</div><div class="caption">+55 21 5550-0142</div></div></div><div class="lrow rich"><span class="kind" style="background:var(--mauve)">${icon("mail", 20)}</span><div class="grow"><div>Mail</div><div class="caption">ana.souza@gmail.com</div></div></div><div class="eyebrow" style="margin:14px var(--margin) 2px">History</div>${historyRow({ mark: providerMark("tel"), title: "Missed call", sub: "mobile · Today", when: "12:02" })}${historyRow({ mark: providerMark("sms"), title: "Message · SMS", sub: "Are we still on for coffee at 4?", when: "14:26" })}${historyRow({ mark: providerMark("whatsapp"), title: "Message · WhatsApp", sub: "Sent the photo from the beach", when: "Yesterday" })}${commandBar([{ icon: "notes", text: "Edit" }, { icon: "star", text: "Favourite" }, { icon: "send", text: "Share" }, { icon: "more", text: "More" }], { touch: true })}${navbar()}</div>`, "One card for every way to reach Ana: call mobile, text, WhatsApp and mail, each with its handle. The history mixes calls and messages from every provider, each row marked with where it came from; Edit, Favourite, Share (a vCard) and More are the commands."),
        B("PersonSources.dc.html", "A person's linked records, and how to unlink one", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">People</div><div style="font:300 30px/1.1 var(--font)">Ana Souza</div><div class="caption" style="margin-top:4px">Linked records</div></div>${sourceRow({ i: "phone", color: "var(--lime)", title: "This phone", sub: "mobile · +55 21 5550-0142" })}${sourceRow({ i: "cloud", color: "var(--cobalt)", title: "Google", sub: "CardDAV · ana.souza@gmail.com" })}${sourceRow({ i: "download", color: "var(--violet)", title: "Contacts.vcf", sub: "vCard import · 12 Feb 2026" })}${sourceRow({ i: "whatsapp", glyph: true, color: "#128c4a", title: "WhatsApp", sub: "WhatsApp Web · +55 21 5550-0142" })}<div class="linked"><span class="kind" style="width:44px;height:44px;background:var(--raised);display:grid;place-items:center;color:var(--accent)">${icon("plus", 20)}</span><div class="grow"><div>Link another person</div><div class="caption">Join a record from another source</div></div></div><div class="note2">Unlinking keeps each source's record exactly as it came; it only stops this card being made of it.</div>${navbar()}</div>`, "The records this person is made of, each with its source and its Unlink. This phone's record is the one People writes; Google comes over CardDAV, the .vcf was imported once, and WhatsApp's record comes from its adapter. Link another person joins a record by hand; a later sync never undoes an unlink."),
        B("PersonEdit.dc.html", "Editing a person", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">People</div><div style="font:300 30px/1.1 var(--font)">Edit person</div></div><div class="form"><div class="fl">Name</div><div class="two">${field({ icon: null, value: "Ana", touch: true })}${field({ icon: null, value: "Souza", touch: true })}</div><div class="row" style="justify-content:space-between;align-items:center"><span class="fl">Numbers</span><span class="add">Add number</span></div><div class="fr"><span class="caption" style="width:52px">mobile</span><div class="grow">+55 21 5550-0142</div></div><div class="fr"><span class="caption" style="width:52px">home</span><div class="grow">+55 21 5550-0101</div></div><div class="fr"><span class="caption" style="width:52px">work</span><div class="grow">+55 21 5550-0190</div></div><div class="fl">Email</div>${field({ icon: "mail", value: "ana.souza@gmail.com", touch: true })}<div class="fl">Birthday</div>${field({ icon: "calendar", value: "14 March 1990", touch: true })}<div class="fl">Notes</div><div class="fr" style="min-height:70px;align-items:flex-start;padding-top:12px">Prefers WhatsApp; allergic to shellfish.</div></div>${commandBar([{ icon: "check", text: "Save" }, { icon: "x", text: "Cancel" }], { touch: true })}${navbar()}</div>`, "The person's own record, editable: first and last name, each number with its label (mobile, home, work) and Add number, the email, the birthday and the notes. Save is the command bar's first command; changes go into this phone's source, never into another source's record."),
        B("PeopleAccounts.dc.html", "People's accounts, imports and exports", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">People</div><div style="font:300 30px/1.1 var(--font)">accounts</div></div><div class="caption" style="padding:8px var(--margin) 4px">Where your people come from. A source keeps its own records; a person links them.</div><div class="eyebrow" style="margin:12px var(--margin) 2px">Accounts</div><div class="setrow"><span class="k2" style="background:var(--cobalt)">${icon("cloud", 20)}</span><div class="grow"><div style="font:300 20px/1.2 var(--font)">Google</div><div class="caption">CardDAV · 214 people · synced 14:20</div></div><span class="t2">Sync</span></div><div class="setrow"><span class="k2" style="background:var(--accent)">${icon("plus", 20)}</span><div class="grow"><div>Add account</div><div class="caption">CardDAV, or an app that provides contacts</div></div></div><div class="eyebrow" style="margin:16px var(--margin) 2px">Files</div><div class="setrow"><span class="k2" style="background:var(--violet)">${icon("download", 20)}</span><div class="grow"><div>Import a .vcf</div><div class="caption">From Google Contacts, or an old phone's export</div></div></div><div class="setrow"><span class="k2" style="background:var(--mauve)">${icon("send", 20)}</span><div class="grow"><div>Export all</div><div class="caption">Every person here, as one .vcf</div></div></div><div class="note2">The SIM's contacts can't be read: ModemManager has no phonebook. Export them from the old phone as a .vcf and import it here.</div>${navbar()}</div>`, "People's settings: the CardDAV account and when it last synced, Add account, Import a .vcf and Export all. The line at the foot is honest about the SIM: its phonebook is out of reach, so an old phone's contacts come in as a vCard."),
        B("PhoneRecents.dc.html", "Phone: recents grouped by person, with the provider", `<div class="screen">${statusBar()}${phoneHead(0)}<div class="grow" style="overflow:hidden">${groupedRecents.map(groupedRecentRow).join("")}</div><div class="caption" style="padding:0 var(--margin)">Calls from Phone and WhatsApp, one row per person; missed calls are crimson.</div>${navbar()}</div>`, "Recents are grouped by person, not by number: the count says how many calls, the small marks say which providers (calls in lime, WhatsApp in green), and a missed call is crimson. The phone on the right calls the person back; a tap opens their card."),
        B("PhoneKeypadMatch.dc.html", "Phone: the keypad finds people as you type", `<div class="screen">${statusBar()}${phoneHead(2)}<div class="dialnum">21 5550-01</div><div class="eyebrow" style="margin:2px var(--margin) 4px">Matching people</div><div class="rows">${[people[0], people[5]].map((p) => `<div class="thread">${avatar(p.name)}<div class="grow"><div style="font:300 20px/1.2 var(--font)">${p.name}</div><div class="msgline">${p.kind} · ${p.number}</div></div><span style="display:grid;place-items:center;width:44px;height:44px;color:var(--lime)">${icon("phone", 20)}</span></div>`).join("")}</div><div class="grow"></div><div class="dialpad">${[["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["*", ""], ["0", "+"], ["#", ""]].map(([d, l]) => `<span>${d}<small>${l || "&nbsp;"}</small></span>`).join("")}</div><div class="dialgo"><span class="call">${icon("phone", 24)}</span><span class="back">${icon("left", 22)}</span></div><div style="height:12px"></div>${navbar()}</div>`, "The digits typed so far, and above the keys the people whose numbers or names match them (the keys' letters count too). The number is +55 E.164 underneath; the matches are people, so a tap opens the card rather than dialling a stranger."),
        B("MessagesProviders.dc.html", "Messages: SMS and WhatsApp in one list, each marked", `<div class="screen">${statusBar()}<div class="head"><div class="eyebrow">Messages</div>${pivots(["conversations"], 0)}</div><div class="rows grow" style="overflow:hidden">${providerThreads.map(personThreadRow).join("")}</div>${commandBar([{ icon: "plus", text: "New message" }, { icon: "search", text: "Search" }], { touch: true })}${navbar()}</div>`, "One list over every provider: each conversation is marked SMS (teal) or WhatsApp (green), and a person with both shows two conversations, one per provider. The same people come from People, so the name is the person, not the number."),
        B("PickPerson.dc.html", "The people picker, a system sheet over Files", filesScreen({ overlay: pickerSheet, touchCmds: false }), "An app with no contact permission opens the system's picker: a sheet over the dimmed app with a search field and the people. Only the person picked is shared with the asking app, here Files, and only the field it asked for (a phone number); nothing else leaves People."),
        B("ComposeSheet.dc.html", "The system composer, from another app", filesScreen({ overlay: composeSheet, touchCmds: false }), "messages.compose from an app opens the shell's composer as a sheet: To is a person chip, the provider is a choice (SMS or WhatsApp) when both can reach them, the text is there, and Send is the person's, never the app's. SMS sends from this phone; WhatsApp goes through its adapter."),
        B("DialConfirm.dc.html", "A site's tel: link asks before it calls", `<div class="screen" style="background:#fff">${statusBar({ style: "background:#fff;color:#111" })}${wiki}<div class="scrim"></div><div class="sheet" style="padding:0 20px calc(var(--navbar-clear) + 12px)"><div class="grip"></div><div class="title">Call +55 21 5550-0142?</div><div class="caption" style="margin:6px 0 16px">Ana Souza · mobile. The site asks Phone to place the call.</div><div class="row" style="gap:8px">${button("Cancel", { touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}${button("Call", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="flex:1;justify-content:center"')}</div></div>${navbar()}</div>`, "A tel: link from a site opens the shell's dialer confirm, a small sheet naming the number and, when the number is known, the person. Cancel is the same size as Call, because a link must never place a call on its own."),
      ] },
      { title: "Fitness", date: "Dec 12", note: "Fitness is one app for movement: runs, walks and rides tracked with the phone's GPS, strength sessions of exercises, sets and rests, the day's steps and active minutes from the accelerometer, and heart rate from a Bluetooth LE strap or watch, shown as zones. Fitness keeps its own data, and the system runs a session: it keeps the phone awake with the screen off, records the route, and shows the session on the lock and the home with Pause and Lap that act without unlocking. It also keeps an optional shared fitness record that other apps may read or write only when the person allows, in Settings › Privacy › Fitness. Drawn in Cobalt, the Mustache look's theme; on the Mustache home Fitness is a line keyed Moved among the others and an app among the names. Its red marks the app and a live recording, and the current heart zone; the tile palette has no pink.", boards: [
        B("HomeMustacheFitness.dc.html", "HomeMustache, with Fitness's line among the others", mhHomeFitness, "Fitness is a line like Messages and Next, its key Moved: today's steps, the active minutes and the goal in one line. Every line is a door, so this one opens Fitness. Everything else is HomeMustache as it is, with Fitness now among the apps' names."),
        B("HomeMustacheWorkout.dc.html", "Running: the line grows last, Weather gives way", mhHomeWorkout, "While a run is on, Moved gives its place to Running, which grows into a block and comes last, nearest the thumb, as music does: the run and the distance, the time, the pace and the heart in its zone, then Pause and Lap, each a 44 px target. Weather gives way so the lines keep their place and the apps do not move. Tapping the block opens Fitness."),
        B("LockMustacheWorkout.dc.html", "Locked, mid-run: Pause and Lap without unlocking", lockWorkout, "The same block on the lock's column, with the same 44 px Pause and Lap acting while the phone stays locked. At each km split the screen wakes for a moment and says the split, then sleeps again."),
        B("Fitness.dc.html", "Fitness: today", themed("cobalt", fitnessToday()), "The day leads with the steps against the goal, large and light, then the active minutes; the day so far by hour as bars, the current hour full. Today's sessions follow as rows, each kind told by its glyph. The command bar is start, add and more, with start in the theme's primary; there is no search, because nothing here needs one."),
        B("FitnessStart.dc.html", "Start: what to start, and what it needs", themed("cobalt", fitnessStart()), "Run sits first because it was last used, then Walk, Ride, Strength and Other. The chosen word is full ink and the others are muted; Strength names the routine it starts. Under them what the session needs: GPS ready at 4 m, the Polar H10 at 82%. Start run never waits for either: without a fix the GPS row says Finding you and the route begins when it does; without the strap the run goes on without heart rate. Start run is the one primary action, in the theme's primary."),
        B("FitnessRun.dc.html", "A run in progress, full screen", themed("cobalt", fitnessRun()), "The time leads, light and tabular, with distance, pace and heart under it. A red dot beside Recording · GPS 4 m is the only red besides the current heart zone. There is no route here: the current kilometre, km 6, is a label and a thin line 24% full, 240 m and 1:20 so far, with the last split, km 5 in 5:30, under it. Pause is the primary action in the theme's primary, and Lap sits beside it, 44 px each."),
        B("FitnessRunPaused.dc.html", "The same run, paused", themed("cobalt", fitnessRun({ paused: true })), "The time stops and blinks while paused; the figures stay as they were. The recording dot becomes a hollow ink ring and the line says Paused. Resume is the primary action, in the theme's primary; Hold to end needs a one-second hold so a pocket or a stray tap never ends a run. Auto-pause when the person stops is a setting."),
        B("FitnessRunDone.dc.html", "The run's summary: splits and zones", themed("cobalt", fitnessDone()), "The run is already saved when it ends, so nothing is pending and there is no primary button. The heading names it Wednesday afternoon run, which can be edited; the 5.24 hero carries km in 28:41, 5:28 /km and 152 bpm average. The route stays, the splits are tabular with fastest a quiet caption right after the time it marks, and time in each zone is a bar. One line says it is in the fitness record and that Runs can read it. The command bar is share (GPX), edit and more; Delete lives in More, behind a confirm."),
        B("FitnessStrength.dc.html", "A strength session: the set, and the next", themed("cobalt", fitnessStrength()), "Squat's sets as rows: the done ones ticked, the current set with steppers for weight and reps, and the planned set 5 in the muted ink so done, current and planned read apart. The numbers are tabular and the inputs at 16 px. The caption names the set and last week's 77.5 kg × 5. The next exercise is named under them. Done set is the one primary action, in the theme's primary, and it starts the rest timer at once."),
        B("FitnessRest.dc.html", "Resting between sets", themed("cobalt", fitnessRest()), "The countdown leads, 1:12 left of 2:00, and needs no progress bar under it. Next · Squat, set 4 is an eyebrow-like caption with 80 kg × 5 large and light under it, so the next set is present without competing with the countdown. +30 s adds time; Skip goes to the set. The phone vibrates at 0:00, and the same countdown shows on the lock, so the phone can stay in a pocket."),
        B("FitnessHistory.dc.html", "History: this week, then sessions by week", themed("cobalt", fitnessHistory()), "This week leads with time, 3 h 28 min, and 6 workouts this week; distance is no longer mixed into it. Every session follows by week, each kind told by its glyph in the ink rather than by colour: kind, when, distance or volume, duration. A Counts row under Wednesday's sessions carries the day's 40 push-ups and 12 pull-ups."),
        B("FitnessHeartPair.dc.html", "The system's Bluetooth picker: a heart-rate sensor", themed("cobalt", fitnessToday(heartSheet)), "Fitness asks the system for a heart-rate sensor; the system, not the app, lists what is nearby. The Polar H10, an Amazfit Bip broadcasting heart rate, and one unknown device, with signal and battery. Only the device picked is shared with Fitness."),
        B("FitnessAccessAsk.dc.html", "Runs asks for the shared record", themed("cobalt", runsScreen({ overlay: accessSheet })), "The Workshop-made app Runs asks to read your workouts; the caption says it is an app made in the Workshop and sees only what you allow here. Two switches choose it: workouts and routes, read only, is on, and earlier workouts since March 2024 is off. Daily steps are not asked. Allow and Don't allow are the same size; the choice can be changed in Settings › Privacy › Fitness."),
        B("SettingsFitness.dc.html", "Settings › Privacy › Fitness", themed("cobalt", fitnessSettings()), "The shared record's apps, each with its mark and what it reads or writes. A row opens that app's own page, so there is a chevron and no switch. Count steps all day keeps its switch and loses its coloured square, with what it costs (about 1% of battery a day); Delete the record is as it was, removing every workout, route and step count."),
        B("FitnessCounts.dc.html", "Fitness: the day's counts, and one just added", themed("cobalt", fitnessToday("", fitCounts())), "Counts are exercises done any time, outside a workout: the day's total is the sum of what was logged. They sit under the steps and before today's sessions, each with the adds that made it as a caption and two 44 px buttons for the amounts most used. Nothing is planned or pre-filled, so a day with none shows no section, no zero and no streak. The banner says what the tap added, with Undo for a few seconds; holding a + button types another amount."),
        B("HomeMustacheCount.dc.html", "HomeMustache, with a count that adds from the line", themed("cobalt", mhHomeCount), "Fitness may set only one live line, so the Moved line carries both: 6,240 steps · 40 push-ups, with the compact 44 px +20 at its end and the accessible name Add 20 push-ups. It is the app's live line, drawn by Mustache as one of its lines with one action: tapping +20 adds without opening Fitness and the line updates in place. A day with no push-ups shows the steps alone."),
        B("SearchCount.dc.html", "Search: 20 push-ups, added from the first suggestion", themed("cobalt", `<div class="screen">${statusBar()}<div style="padding:4px 16px">${field({ value: '20 push-ups', touch: true })}</div><div class="eyebrow" style="margin:18px 16px 6px">Add</div><div class="lrow rich sel">${fitMark(40)}<div class="grow"><div>Add 20 push-ups</div><div class="caption">Fitness</div></div></div><div class="eyebrow" style="margin:16px 16px 6px">Search the web</div><div class="lrow rich"><span class="kind" style="background:var(--raised)">${icon("search", 20)}</span><div><div>20 push-ups</div><div class="caption">Search the web</div></div></div><div style="flex:1"></div>${keyboard}${navbar({ keyboard: true })}</div>`), "Typing an amount and an exercise in Start's search puts Fitness's Add first, with the app's mark, the same way a typed line becomes a task: 20 push-ups is read as the amount and the exercise, and Fitness takes it as a count. The keyboard stays up for another."),
      ] },
      { title: "Bluetooth", date: "Dec 13", note: "Bluetooth as the person meets it: one switch in Settings and Quick settings, the name other devices see, the paired devices with connect, disconnect and forget, and Add a device, which scans while it is open and pairs what it finds. BlueZ asks an agent for a passkey to compare or a PIN to type, so the question comes up in carlOS's own sheet over the scan; a device picked by an app through Web Bluetooth opens the same kind of picker, the system listing what is nearby and sharing only the one device picked. A device is marked by its kind's nearest icon in the ink, battery only when BlueZ reports it, and the accent is the one action a screen asks for. Drawn in Cobalt, the Mustache look's theme.", boards: [
        B("SettingsBluetooth.dc.html", "Settings › Bluetooth: the switch, the name, My devices", themed("cobalt", btSettings()), "The switch first, then the name other devices see (Visible as carlos, editable). My devices lists the paired ones, each with its kind's icon and whether it is connected, the battery when BlueZ knows it; the Polar H10 says it is used by Fitness. A row opens that device's sheet. Add a device is the one action, and it starts the scan."),
        B("BluetoothAdd.dc.html", "Add a device: the scan finds what is nearby", themed("cobalt", btAdd(btFound)), "The paired devices stay above as they were, and Nearby fills in as the scan finds each device: its name and its kind, the signal while scanning, and Pair at its end. A device with no name yet is Unnamed device with the last characters of its address, so two are told apart. The quiet Looking… line says the scan is still going, and Stop looking closes the list and the scan."),
        B("BluetoothPair.dc.html", "Pairing: the passkey to compare", themed("cobalt", btAdd(btFound, btPairSheet)), "BlueZ asks the agent to confirm a passkey, and carlOS's sheet comes up over Add a device: the device's name, the number large enough to read across a table, and the question Does it show this number. No and Yes are the same size, because a pairing that was not asked for must be as easy to refuse as to accept; both answer the agent."),
        B("BluetoothPin.dc.html", "Pairing an older device: the PIN to type", themed("cobalt", btAdd(btFoundPin, btPinSheet)), "Some cars and headsets show a PIN to type instead of a number to confirm. The same sheet asks for it: a field large enough to read, and the plain hint that many use 0000. Cancel answers no; Pair answers the agent only when something is typed."),
        B("BluetoothDevice.dc.html", "One device: connect, disconnect, forget", themed("cobalt", btSettings(btDeviceSheet)), "Tapping Sony WH-1000XM4 in My devices opens its sheet: its name, its kind, that it is connected and its battery. Disconnect is the primary action; Forget says what it does, that the headset will need to be paired again to connect, so it is never a surprise."),
        B("BluetoothAppPicker.dc.html", "An app asks through Web Bluetooth: the system's picker", themed("cobalt", btScaleScreen(btPickerSheet)), "Kitchen Scale, an app made in the Workshop, asks for a Bluetooth device. The system, not the app, raises the picker over it and lists what is nearby, with the signal; tapping one answers Chromium with that device, and Cancel (or closing the sheet) rejects the request. Only the device picked is shared with the app, and only the app's use it declares."),
      ] },
      { title: "Hotspot", date: "Dec 16", note: "The hotspot shares the phone's mobile data with a laptop or another phone over Wi-Fi. It is its own page in Settings beside network and bluetooth, opened from the list, from a line in network's Mobile group, and by holding its tile in Quick settings. The switch first, then the name and the password, which stay there whether it is on or off so they can be set before it starts. While it is on, who is connected and how much each has used since it joined, and the one action is Share the hotspot: a code the other phone's camera reads. It turns itself off after 10 minutes with nobody connected, to save the battery. The hotspot uses the phone's Wi-Fi interface itself, so starting it leaves the network the phone was on and says so first (the WCN399x could keep both on one channel through a second interface; that is for later). Security's hotspot pivot stays the security view of the same thing (bans, Block). Drawn in Cobalt, the Mustache look's theme.", boards: [
        B("SettingsHotspot.dc.html", "Settings › Hotspot: on, two devices", themed("cobalt", hsSettings()), "On, sharing Claro 4G with two devices: each with its kind's icon, what it has used since it joined and when. The name is a field to edit in place; the password stays hidden, and Change opens its sheet. Turn off on its own sits with the name and password, on by default. Share the hotspot is the page's one action, at the bottom under the thumb."),
        B("SettingsHotspotOff.dc.html", "Settings › Hotspot: off", themed("cobalt", hsSettings({ on: false })), "Off, the name and password can still be set. One note says what the hotspot does and what starting it costs: the phone leaves Home-5G and uses mobile data itself. No device list and no Share while there is nothing to join."),
        B("SettingsHotspotEmpty.dc.html", "Settings › Hotspot: on, nobody yet", themed("cobalt", hsSettings({ devices: [] })), "On with nobody connected: the Connected list says so in one quiet line and points at the code below, rather than showing an empty heading. The 10 minutes count from here."),
        B("SettingsHotspotNoData.dc.html", "Settings › Hotspot: mobile data is off", themed("cobalt", hsSettings({ on: false, nodata: true })), "With mobile data off there is nothing to share: the switch is dimmed, its caption says why, and the page's one action is Turn on mobile data, which starts mobile data and leaves the hotspot for the person to start. With no SIM the note says to put one in, and the button is not there."),
        B("HotspotShare.dc.html", "Share the hotspot: the code", themed("cobalt", hsSettings({ overlay: hsShareSheet })), "Share the hotspot opens a sheet with a Wi-Fi code (WIFI:T:WPA;S:…;P:…;;) that any phone's camera reads to join. The name and password are written under it for a laptop, the only place the password is shown in full: the person opened it to give it away. Done closes it."),
        B("HotspotPassword.dc.html", "Changing the password", themed("cobalt", hsSettings({ overlay: hsPasswordSheet })), "Change opens a sheet with the password in a field, 8 characters or more as WPA2 asks, and Make one up, which writes three words and a number that are easy to read out. It says which devices will be disconnected; Save restarts the hotspot with the new one."),
        B("QuickPanesHotspot.dc.html", "Quick settings: the Hotspot tile, on", hsQuick(), "Hotspot is a tile in Quick settings when the phone has a modem: on, it says how many devices are connected; tapping it starts or stops the hotspot, holding it opens Settings › hotspot. Wi-Fi's tile says it is off while sharing, so the change is never a surprise."),
      ] },
      { title: "The feed: Today", date: "Dec 13, revised", note: "Today is not a list of what happened: it is the work Carlos got ready while the phone charged overnight, and the person starts the day by finishing it (docs/feed.md). Each card is one piece of prepared work: what happened in a line, why it is on top, what Carlos prepared (a reply drafted, a clash with its fix, a voice message written out, a long chat read), and the one or two taps that finish it. Nothing is sent or changed until the person taps; what cannot be undone asks once more in the card, and what was done keeps Undo. No prompt and nothing to set up. What is going on now (a run, a song) stays in the lock's and the home's glance, not here. Drawn in Cobalt, the Mustache look, in the glance's grammar.", boards: [
        B("Today.dc.html", "Morning: what Carlos got ready", fdToday, "The greeting says how much is ready and when it was done; the pivots filter it (all, messages, calendar) and keep what was finished (done). Ana's question is on top because she has been waiting since last night, which the card says in one line, with the reply drafted under it and Send filled, the one action the page asks for. The clash between the handover and the dentist comes with its fix already found, Accept to apply it."),
        B("TodayFinish.dc.html", "Finishing: one tap, and a way back", fdFinish, "Accept moved the dentist and told the clinic; the card shrinks to what was done, with Undo, and the count above drops to 4. Send holds the mail five seconds with Undo, the line under it running out, then sends: one tap to act and still a way back, in place of a second tap. A call cannot be held back, so Call back keeps its question."),
        B("TodayRest.dc.html", "The rest of the morning, and the end of the list", fdRest, "Bruno's two calls come with his voice message written out, so Call back is a decision, not a chore. The building's 38 messages are read and summed up in one line that says there is nothing to do, with Got it. What is due today in Tasks is a card here too, finished with Mark as done: Tasks has no today of its own. The list ends by saying so, and with what Carlos read overnight and when: on this phone, on the charger, nothing sent or changed without the person."),
        B("TodayDone.dc.html", "Done: the morning finished", fdDoneList, "When every card is finished the greeting says so and Done holds today's finished work, the person's and Carlos's, newest first, each with Undo while the tool still allows it. This is the feed's empty state: not a blank page, but the work that was done."),
        B("TodayNight.dc.html", "Overnight: the lock while Carlos works", fdNight, "Carlos works while the phone is on the charger, the screen off and the person asleep, on the phone's own model or the paired AI host. The lock says so quietly in one line, how far it got, beside the charge and the alarm; nothing lights up and nothing makes a sound."),
        B("TodayLock.dc.html", "Morning: the lock says what is ready", fdLock, "In the morning the lock's first line is what is ready, as a count and its kinds, never names or text behind the lock. The first unlock of the morning opens Today, not the home."),
        B("TodayHome.dc.html", "The home: what is ready, one tap away", fdHome, "Later in the day the home's glance keeps the line while anything is ready, with Open at its end; it goes when the list is finished. The run and the song keep their lines here when they are going."),
      ] },
      { title: "Calendar", date: "Dec 14", note: "The calendar's subject is the person's time, not a grid of boxes (docs/calendar.md). The day is drawn in the glance's grammar, hours on the left, and free time is named like an event, quietly, with Keep it, which has Carlos turn invitations away from it. Something elsewhere says when to leave. A clash is shown where it happens with Carlos's fix, the same card Today shows. Weeks replace the month grid: each day is a bar of its busy hours, so a free afternoon shows across five weeks at once. Adding is one sentence, read back before it is added. Drawn in Cobalt, the Mustache look.", boards: [
        B("CalendarDay.dc.html", "The day: what happens, what is free, when to leave", calDay, "The hours on the left, each thing in a line with its place and length. The handover is elsewhere, so the day says when to leave and how long the bus takes. It clashes with the dentist from 09:30: both stand side by side, dashed, with the fix found (Move it) under them. Free stretches are named, Free · 2½ h, with Keep it; now is a cream line across the day."),
        B("CalendarWeeks.dc.html", "Weeks: every day as its busy hours", calWeeks, "No month of empty squares: each day is a bar of twelve steps, 08 to 20, filled where something is. A free afternoon or a full Tuesday reads across five weeks at a glance, and the day opens on a tap. Today is the one filled number."),
        B("CalendarAdd.dc.html", "Adding: one sentence, read back", calAdd, "The person types or says what it is, dinner with Ana friday 8 at Zazá, and the calendar reads it back as it will be added: the day, the time with an end it guessed, the place it found and Ana invited, and whether they are free. Add, or Change to fix a part."),
        B("CalendarEvent.dc.html", "One event: where, when to leave, with whom, from where", calEvent, "The event's sheet keeps the glance's grammar: where, when to leave and by what, who it is with, and where it came from (Ana's mail), so the person knows why it is there. Directions and Message Ana are what one does next; Move and Delete below."),
        B("TodayInvite.dc.html", "Today: an invitation and a full day, prepared", calInvite, "The calendar feeds Today. Ana's dinner suggestion comes with the person's evening already checked and the event and the reply ready in one tap; a Tuesday with five meetings and no lunch comes with the half hour to keep."),
      ] },
      { title: "Drafts", date: "Dec 14", note: "Carlos's drafts say what they know and what they do not (docs/feed.md, Drafts). Edit puts the draft in the card with the keyboard. Holding the mustache over a card tells Carlos how to change it, by voice, and what he changed is marked in the text, words added underlined and words taken out faded. A word he cannot know is a gap with its choices, and Send waits for it. A question that wants yes or no gets three replies in the person's language. Why lists what the draft was built from. Send holds a message or a mail five seconds with Undo, in place of a second tap (TodayFinish); a call keeps its second tap.", boards: [
        B("DraftEdit.dc.html", "Edit: the draft in place", drEdit, "Edit turns the quoted draft into the field itself, the caret at its end and the keyboard up; the card says Carlos wrote it and that anything may change. Send sends what is there."),
        B("DraftSay.dc.html", "Hold the mustache: say how to change it", drSay, "Holding the mustache while a card is in view asks Carlos about that card. The person says shorter, and say I'll bring wine; the draft changes in place, the wine underlined and the keys faded out, with a line saying what was done. Undo change gives the earlier draft back."),
        B("DraftGap.dc.html", "A gap Carlos could not fill", drGap, "Carlos does not guess what only the person knows: the number of sets of keys is a gap in the draft, the card says why, and the choices are under it. Send waits, faded, until the gap is filled."),
        B("DraftQuick.dc.html", "Yes or no: three replies, in her language", drQuick, "Mãe asks about Sunday lunch in Portuguese, and the replies are in Portuguese, as the person writes to her: yes, late, or no. One tap sends it, with the same five seconds of Undo; Write my own opens the field."),
        B("DraftWhy.dc.html", "Why this draft", drWhy, "Tapping the draft opens what it was built from: Ana's mail, the handover in the calendar, the contract marked done yesterday in Tasks, and how the person writes to Ana. Nothing else was read for it."),
      ] },
      { title: "The keyboard, reworked", date: "Dec 22", note: "The keyboard after Gboard's ideas, in carlOS's own shapes: keys edge to edge so each is as large as the screen allows, a line in the keyboard for the text being typed, a row of tools, translation, a spelling fix while typing and Carlos to correct or reword the whole text. In the shell today: all of it but three of the tools; the clipboard, the caret and the microphone are drawn ahead of it.", boards: [
        B("KeyboardNew.dc.html", "The keyboard: keys edge to edge, the line being typed, the tools", kbNewScreen, "No gaps and no tiles: every key is its whole cell, 39 × 54 px where it was 35 × 46, and a touch still goes to the nearest key. Only the line's field, the space bar and Enter have a shape; the first two are the ink at 12 %, so they show on the bar in every theme. Above the keys, the line shows what is being typed in a field of the keyboard's own, always in the same place and size, whatever the app's own field looks like or wherever it sits; a password shows as dots, and when the text is longer than the line its end stays in view. Between them, the tools: translate, Carlos (fix and rewrite), the clipboard, the caret, emoji, the extra keys and the microphone. The keyboard is 304 px tall and never changes height. Every letter carries its second option in its corner, the sign at the same place on the &123 page: the digits on the top row, @ # $ % & - + ( ) on the middle one, * ” ’ : ; ! ? on the bottom one. Holding the key offers it first, before the letter’s accents."),
        B("KeyboardTyping.dc.html", "Typing: the word's suggestions take the tools' place", kbTypingScreen, "While a word is being typed its three suggestions take the tools' place, the likeliest in the middle; the square at the left brings the tools back, and they return by themselves when the word ends. A pressed key fills its cell with the accent and shows above the finger."),
        B("KeyboardTranslate.dc.html", "Translate: written in one language, sent in another", kbTranslateScreen, "With translate on, the line keeps what the person writes and the app's field gets the translation, replaced whole as it changes. The chip names the two languages, the phone's own and English or Portuguese to start: a tap swaps them. The translation is asked for after a rest in the typing and written in place of the one before; the chip is quieter while it is on its way. Tapping the lit tool ends it and leaves the field as it is. Nothing is translated in a password field."),
        B("KeyboardFix.dc.html", "A spelling fix, offered where the suggestions are", kbFixScreen, "A word that is in no list but one letter from a word that is gets its fix in the middle, in the accent: the space types it, and a Backspace right after puts back what was typed. The left word keeps it as written, and teaches it."),
        B("KeyboardRewrite.dc.html", "Carlos: the whole text, corrected and reworded", kbRewriteScreen, "Carlos reads the whole text of the field and offers it corrected, in the keys' place, so the keyboard keeps its height. Fix corrects spelling, accents and grammar and changes nothing else; Shorter, Friendlier and Formal reword it. Use this version replaces the field's text and brings the keys back; Keep mine leaves it. It is asked for, never automatic, and never offered in a password field. A rewrite that changes nothing says so and offers nothing to take; the text goes to the model chosen in Settings › AI only on that tap."),
      ] },
    ],
  };
};
