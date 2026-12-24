// The Browser canvas: carlOS's Browser redrawn (docs/browser.md), the tools pane every app and site
// opens from the right edge, Carlos working in a site, and the person watching him work. Drawn in
// carlOS's Mustache look (the Cobalt theme) like the AI canvas: the ground and the cream ink, the
// light headlines, the lines in two columns. Websites keep their own colours inside the page.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss } from "../system/kit.mjs";
import { statusBar, navbar } from "../system/tags.mjs";

const W = 390;
const H = 844;
const DW = 1440;
const DH = 900;

// Icons the shared set does not have yet; they move into system/icons.mjs when the Browser is built.
const local = {
  share: '<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  history: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  privacy: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-2.8 3.6M6.6 6.6C4 8.4 2.5 12 2.5 12S6 19 12 19c1.9 0 3.6-.7 5-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  find: '<circle cx="10" cy="10" r="6"/><path d="M20 20l-5.5-5.5M8 10h4"/>',
  reader: '<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h5z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/>',
  pdf: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 14h1.5a1.5 1.5 0 0 0 0-3H9v6M14 11v6M14 11h2.5M14 14h2"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L2.6 15.4a1.6 1.6 0 0 1 2.4-2l3 2.6"/>',
  stop: '<rect x="6" y="6" width="12" height="12"/>',
  offline: '<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4.4-2.6M19 13a10 10 0 0 0-2.4-1.7M2 9.5a15 15 0 0 1 4.3-2.8M22 9.5A15 15 0 0 0 11 5.1"/><circle cx="12" cy="20" r="0.8" fill="currentColor"/>',
  warn: '<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  min: '<path d="M5 12h14"/>',
  zoom: '<circle cx="10" cy="10" r="6"/><path d="M20 20l-5.5-5.5M10 7.5v5M7.5 10h5"/>',
  max: '<rect x="5" y="5" width="14" height="14"/>',
};
const ic = (name, px = 20) =>
  local[name] === undefined
    ? icon(name, px)
    : `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${local[name]}</svg>`;

const css = `
.phone { position: absolute; inset: 0; overflow: hidden; background: var(--ground); color: var(--text); }
.bg { position: absolute; inset: 0; }
.bg iframe { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; border: 0; pointer-events: none; }
.status { position: relative; z-index: 12; }
.status.white { background: #fff; color: #111; }

/* A website: its own colours, between the status bar and the address. */
.web { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: calc(var(--navbar-clear) + 60px); overflow: hidden; background: #fff; color: #1c1a17; font: 400 15px/1.45 "Noto Sans", sans-serif; }
.web.full { bottom: var(--navbar-clear); }

/* Bistrô do Largo, the site the boards use: an olive band, cream type, a booking form. */
.lg-top { display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 18px; background: #2f3b22; color: #f1ead9; }
.lg-logo { font: 600 17px/1 Georgia, serif; letter-spacing: 0.02em; }
.lg-top .sp { flex: 1; }
.lg-hero { padding: 22px 18px 20px; background: #3e4d2c; color: #f1ead9; }
.lg-hero h1 { margin: 0; font: 400 30px/1.1 Georgia, serif; }
.lg-hero p { margin: 8px 0 0; font-size: 14px; color: #d9d2bf; }
.lg-form { padding: 16px 18px 6px; }
.lg-form h2 { margin: 0 0 10px; font: 600 16px/1.2 "Noto Sans", sans-serif; }
.lg-fields { display: grid; grid-template-columns: 1.3fr 1fr 0.8fr; gap: 8px; }
.lg-f { padding: 7px 10px 8px; background: #f1ede3; font-size: 15px; }
.lg-f small { display: block; font-size: 12px; color: #5e5849; }
.lg-f.act { box-shadow: 0 0 0 3px var(--ground); }
.lg-go { margin-top: 10px; padding: 12px; background: #2f3b22; color: #f1ead9; text-align: center; font-weight: 600; }
.lg-times { display: flex; gap: 8px; margin-top: 10px; }
.lg-times span { flex: 1; padding: 9px 0; text-align: center; background: #e5ead9; color: #2f3b22; font-weight: 600; }
.lg-times span.on { background: #2f3b22; color: #f1ead9; }
.lg-menu { padding: 14px 18px; }
.lg-menu h2 { margin: 0 0 6px; font: 600 16px/1.2 "Noto Sans", sans-serif; }
.lg-dish { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid #ebe6d9; }
.lg-dish b { font-weight: 500; }
.lg-dish i { font-style: normal; color: #6b6556; font-variant-numeric: tabular-nums; }

/* An article, for the site without tools and the reader. */
.ar { padding: 0 18px; }
.ar-top { display: flex; align-items: center; height: 50px; gap: 12px; margin: 0 -18px; padding: 0 18px; background: #f6f6f6; font: 500 17px/1 Georgia, serif; }
.ar h1 { margin: 16px 0 6px; font: 400 27px/1.15 Georgia, serif; }
.ar .by { font-size: 13px; color: #666; }
.ar p { margin: 12px 0 0; }
.ar .pic { height: 150px; margin: 14px -18px 0; background: url(../assets/wallpaper-dawn.png) center / cover; }

/* The address, at the bottom on a phone, in the ground's own colour. */
.addr { position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; align-items: center; gap: 2px; padding: 8px 6px calc(8px + var(--navbar-clear)); background: var(--bar); box-shadow: var(--shadow1); }
.addr .nb { display: grid; place-items: center; width: 44px; height: 44px; flex: none; color: var(--text); }
.addr .fld { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; height: 44px; padding: 0 4px 0 12px; background: var(--field); }
.addr .host { flex: 1; min-width: 0; font: 400 16px/1 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.addr .mark { display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 8px; font: 600 13px/1 var(--font); color: var(--text); }
.addr .mark.tools { background: var(--text); color: var(--ground); }
.addr .count { display: grid; place-items: center; width: 22px; height: 22px; box-shadow: inset 0 0 0 2px var(--text); font: 600 12px/1 var(--font); }
.addr.private { background: var(--text); color: var(--ground); }
.addr.private .fld { background: #e4dac6; }
.addr.private .nb, .addr.private .host, .addr.private .mark { color: var(--ground); }
.addr.private .count { box-shadow: inset 0 0 0 2px var(--ground); }

/* The edge's handle: a short line in the ground's colour on the right edge, while the app offers tools. */
.handle { position: absolute; right: 3px; top: 360px; z-index: 11; width: 5px; height: 72px; background: var(--ground); box-shadow: 0 0 0 2px #fff; }
.handle.pulled { right: 0; width: 22px; }
.finger { position: absolute; z-index: 40; border-radius: 50%; background: rgba(36, 87, 197, 0.22); box-shadow: 0 0 0 1px rgba(36, 87, 197, 0.45); }
.trail { position: absolute; z-index: 39; height: 3px; background: linear-gradient(90deg, rgba(36, 87, 197, 0), rgba(36, 87, 197, 0.6)); }

/* A sheet from the bottom: the phone's flyout, in the layer's colour. */
.scrim { position: absolute; inset: 0; z-index: 20; background: rgba(8, 12, 24, 0.45); }
.sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 21; padding: 0 0 calc(10px + var(--navbar-clear)); background: var(--layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.sheet .grip { width: 36px; height: 4px; margin: 10px auto 12px; background: var(--layer-text2); }
.sheet .shead { padding: 0 20px 6px; }
.sheet .stitle { font: 300 28px/1.1 var(--font); letter-spacing: -0.01em; }
.sheet .scap { margin-top: 4px; font: 400 14px/1.4 var(--font); color: var(--layer-text2); }
.cmds { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px 0; padding: 8px 8px 4px; }
.cmd { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 10px 0; font: 400 13px/1.2 var(--font); text-align: center; }
.cmd .ci { display: grid; place-items: center; width: 48px; height: 48px; background: var(--layer-quiet); }
.srow { display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 8px 20px; }
.srow .k2 { display: grid; place-items: center; width: 28px; flex: none; color: var(--layer-text); }
.srow .nm { font: 400 17px/1.25 var(--font); }
.srow .sub { margin-top: 2px; font: 400 13px/1.35 var(--font); color: var(--layer-text2); }
.srow .act { margin-left: auto; flex: none; font: 600 15px/1 var(--font); color: var(--layer-text); }
.srow + .srow { box-shadow: 0 -1px 0 var(--layer-quiet); }

/* The tools pane: from the right edge, in the layer's colour, over a strip of the app it belongs to. */
.tpane { position: absolute; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 22; width: 344px; display: flex; flex-direction: column; background: var(--layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.tpane.docked { top: 0; bottom: 0; width: 400px; }
.pin { flex: 1; min-height: 0; overflow: hidden; padding: 18px 20px 0; }
.peye { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.ptitle { margin-top: 4px; font: 300 30px/1.1 var(--font); letter-spacing: -0.01em; }
.pcap { margin-top: 6px; font: 400 14px/1.4 var(--font); color: var(--layer-text2); }
.tool { display: flex; gap: 12px; padding: 14px 0; box-shadow: 0 -1px 0 var(--layer-quiet); }
.pcap + .tool { margin-top: 16px; }
.tool .grow { min-width: 0; }
.tool .tn { font: 300 21px/1.2 var(--font); }
.tool .td { margin-top: 4px; font: 400 14px/1.4 var(--font); color: var(--layer-text2); }
.tool .tw { margin-top: 6px; font: 600 12px/1.2 var(--font); letter-spacing: 0.04em; }
.tool .tw.asks { color: #f0b860; }
.tool .chev { align-self: center; color: var(--layer-text2); }
.psect { margin: 18px 0 6px; font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.ran { display: grid; grid-template-columns: 44px 1fr; gap: 2px 10px; padding: 5px 0; font: 400 14px/1.35 var(--font); }
.ran .when { color: var(--layer-text2); font-variant-numeric: tabular-nums; }
.ran .what b { font-weight: 600; }
.ran .res { grid-column: 2; color: var(--layer-text2); }
.pask { flex: none; padding: 12px 20px 16px; background: var(--layer-quiet); }
.pask .sugg { display: flex; flex-direction: column; gap: 2px; margin-bottom: 10px; }
.pask .sugg span { display: flex; align-items: center; min-height: 36px; font: 400 15px/1.3 var(--font); }
.pask .askf { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 14px; background: var(--layer); color: var(--layer-text2); font: 400 16px/1 var(--font); }
.pask .askf svg { color: var(--layer-text); }

/* A tool run by hand: the form drawn from its schema, then the answer. */
.back { display: flex; align-items: center; gap: 6px; font: 400 15px/1 var(--font); color: var(--layer-text2); }
.quote { margin-top: 10px; padding-left: 12px; box-shadow: inset 2px 0 0 var(--layer-text2); font: 400 15px/1.4 var(--font); color: var(--layer-text2); }
.ff { margin-top: 16px; }
.ff .fl { display: flex; justify-content: space-between; font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.ff .fv { display: flex; align-items: center; height: 48px; margin-top: 6px; padding: 0 14px; background: var(--layer-quiet); font: 400 17px/1 var(--font); }
.ff .fv.choice { justify-content: space-between; }
.ff .stepper { display: flex; align-items: center; gap: 0; margin-top: 6px; }
.ff .stepper span { display: grid; place-items: center; width: 56px; height: 48px; background: var(--layer-quiet); font: 400 20px/1 var(--font); }
.ff .stepper b { display: grid; place-items: center; width: 64px; height: 48px; font: 400 20px/1 var(--font); }
.ff .hint { margin-top: 6px; font: 400 13px/1.35 var(--font); color: var(--layer-text2); }
.pfoot { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 16px; padding: 14px 20px 18px; }
.pfoot .pfnote { margin-right: auto; font: 400 13px/1.35 var(--font); color: var(--layer-text2); max-width: 150px; }
.word { display: flex; align-items: center; min-height: 44px; padding: 0 6px; font: 400 16px/1 var(--font); color: var(--layer-text); }
.solid { display: flex; align-items: center; height: 48px; padding: 0 20px; background: var(--layer-primary); color: var(--on-layer-primary); font: 600 16px/1 var(--font); white-space: nowrap; }
.result { margin-top: 14px; }
.rrow { display: grid; grid-template-columns: 70px 1fr; gap: 10px; padding: 11px 0; box-shadow: 0 -1px 0 var(--layer-quiet); font: 400 17px/1.3 var(--font); }
.rrow .k { color: var(--layer-text2); font-variant-numeric: tabular-nums; }
.raw { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; padding: 12px 0; box-shadow: 0 -1px 0 var(--layer-quiet); font: 400 15px/1 var(--font); color: var(--layer-text2); }
.rawtext { margin: 4px 0 0; padding: 12px; background: var(--layer-quiet); font: 400 12px/1.5 var(--mono); color: var(--layer-text); white-space: pre; overflow: hidden; }
.errbox { margin-top: 18px; font: 300 24px/1.2 var(--font); }

/* Carlos's face over the page (the AI canvas's face, the site named in its eyebrow). */
.cface { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 30; display: flex; flex-direction: column; padding: 26px 24px 8px; background: var(--ground); color: var(--text); }
.cface.half { top: 330px; box-shadow: var(--shadow4); }
.cf-hi { margin: 10px 0 0 -1px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.cf-lines { display: grid; grid-template-columns: 108px 1fr; gap: 14px 12px; margin: 24px 0 0; align-items: baseline; }
.cf-lines dd { margin: 0; min-width: 0; font: 400 16px/1.4 var(--font); }
.cf-lines dd.pending { color: var(--text2); }
.cf-lines dd.edit { margin: -10px 0; padding: 9px 12px; background: var(--field); box-shadow: inset 0 -2px 0 var(--text); }
.cf-lines dd.redo { color: var(--text2); }
.caret { display: inline-block; width: 2px; height: 19px; margin-left: 1px; vertical-align: -4px; background: var(--text); }
.mine { display: inline-block; margin-left: 8px; padding: 2px 6px; vertical-align: 1px; background: var(--text); color: var(--ground); font: 600 11px/1.2 var(--font); letter-spacing: 0.06em; text-transform: uppercase; }
.redoword { display: block; margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.cface.typing { bottom: 292px; }
.cface.typing .cf-acts { padding-bottom: 10px; }
.cf-note { margin: 18px 0 0; font: var(--type-caption); color: var(--text2); }
.cf-level { display: flex; align-items: center; gap: 3px; height: 44px; margin: 20px 0 0; }
.cf-level i { width: 4px; flex: none; background: var(--text); }
.cf-try { display: flex; flex-direction: column; margin-top: 8px; }
.cf-try span { display: flex; align-items: center; min-height: 40px; font: 400 17px/1.3 var(--font); }
.cf-acts { display: flex; align-items: center; justify-content: flex-end; gap: 20px; margin-top: auto; padding: 0 0 6px; }
.cf-act { display: flex; align-items: center; min-height: 44px; padding: 0 10px; font: 400 17px/1 var(--font); color: var(--text); }
.cf-act.commit { height: 48px; padding: 0 22px; background: var(--text); color: var(--ground); font-weight: 600; }

/* Carlos at work: the screen's edge in the ground's colour, and the strip above the bar. */
.driven { position: absolute; inset: 0; z-index: 25; pointer-events: none; box-shadow: inset 0 0 0 4px var(--ground); }
.driven.paused { box-shadow: inset 0 0 0 4px var(--text3); }
.strip { position: absolute; left: 0; right: 0; bottom: 0; z-index: 24; padding: 12px 16px calc(10px + var(--navbar-clear)); background: var(--ground); color: var(--text); box-shadow: var(--shadow1); }
.strip .now { margin-top: 4px; font: 300 22px/1.2 var(--font); }
.strip .sub { margin-top: 3px; font: var(--type-caption); color: var(--text2); }
.strip .acts { display: flex; align-items: center; gap: 4px; margin: 10px -8px 0; }
.strip .acts span { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; font: 400 16px/1 var(--font); }
.strip .acts span.commit { margin-left: auto; height: 44px; padding: 0 18px; background: var(--text); color: var(--ground); font-weight: 600; }
.strip .acts span.end { margin-left: auto; }
.cursor { position: absolute; z-index: 23; display: flex; align-items: center; gap: 6px; padding: 4px 8px; background: var(--ground); color: var(--text); font: 600 12px/1 var(--font); }

/* Find in page: the field above the keyboard, the count and the arrows. */
.findbar { position: absolute; left: 0; right: 0; bottom: 292px; z-index: 12; display: flex; align-items: center; gap: 4px; padding: 8px 6px; background: var(--bar); }
.findbar .fld { display: flex; align-items: center; gap: 8px; flex: 1; height: 44px; padding: 0 12px; background: var(--field); font: 400 16px/1 var(--font); }
.findbar .n { margin-left: auto; font: 400 14px/1 var(--font); color: var(--text2); font-variant-numeric: tabular-nums; }
.findbar .nb { display: grid; place-items: center; width: 44px; height: 44px; }
mark { background: #f6d46b; color: inherit; }
mark.cur { background: #f09a2b; }
.kb { position: absolute; left: 0; right: 0; bottom: 0; z-index: 12; height: 292px; padding: 10px 4px calc(8px + var(--navbar-clear)); background: var(--bar); display: grid; grid-template-rows: repeat(4, 1fr); gap: 7px; }
.kb .kr { display: flex; gap: 4px; }
.kb .kr.in { padding: 0 5%; }
.kb .k { flex: 1; display: grid; place-items: center; background: var(--surface); font: 400 19px/1 var(--font); }
.kb .k.w { flex: 1.5; font-size: 13px; }
.kb .k.sp { flex: 5; font-size: 14px; }

/* Reader: carlOS's type on the ground, the article's own words. */
.reader { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: calc(var(--navbar-clear) + 60px); overflow: hidden; padding: 18px 24px; background: var(--ground); color: var(--text); }
.reader h1 { margin: 6px 0 8px; font: 300 32px/1.12 var(--font); letter-spacing: -0.01em; }
.reader .by { font: var(--type-caption); color: var(--text2); }
.reader p { margin: 14px 0 0; font: 400 18px/1.55 var(--font); }
.reader .pic { height: 150px; margin: 16px -24px 0; background: url(../assets/wallpaper-dawn.png) center / cover; }
.listen { position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; align-items: center; gap: 12px; padding: 10px 16px calc(10px + var(--navbar-clear)); background: var(--bar); box-shadow: var(--shadow1); }
.listen .grow { font: 400 15px/1.3 var(--font); }
.listen .sz { font: 400 15px/1 var(--font); padding: 0 6px; }
.listen .play { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; background: var(--text); color: var(--ground); font: 600 15px/1 var(--font); }

/* Native pages of the Browser: the start page, the tabs, the library, in the ground. */
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; padding-bottom: var(--navbar-clear); }
.pivots { display: flex; gap: 22px; padding: 6px 16px 0; white-space: nowrap; font: 300 40px/1.15 var(--font); letter-spacing: -0.02em; color: var(--text3); }
.pivots .on { color: var(--text); }
.bigfield { display: flex; align-items: center; gap: 10px; height: 52px; margin: 18px 16px 0; padding: 0 14px; background: var(--field); color: var(--text2); font: 400 17px/1 var(--font); }
.sect { margin: 22px 16px 8px; }
.squares { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 8px; padding: 0 16px; }
.sq { display: flex; flex-direction: column; align-items: center; gap: 8px; font: 400 13px/1.2 var(--font); text-align: center; }
.sq .m { display: grid; place-items: center; width: 64px; height: 64px; font: 600 24px/1 Georgia, serif; color: #fff; }
.lrow { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 6px 16px; }
.lrow .fav { display: grid; place-items: center; width: 32px; height: 32px; flex: none; font: 600 15px/1 Georgia, serif; color: #fff; }
.lrow .nm { font: 400 17px/1.25 var(--font); }
.lrow .sub { margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.lrow .end { margin-left: auto; flex: none; font: var(--type-caption); color: var(--text2); font-variant-numeric: tabular-nums; }
.lrow .tmark { display: flex; align-items: center; gap: 4px; margin-left: auto; flex: none; font: 600 12px/1 var(--font); }
.dayhead { margin: 16px 16px 2px; }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 14px 16px 0; }
.card { display: flex; flex-direction: column; min-width: 0; overflow: hidden; height: 236px; background: var(--surface); }
.card.on { box-shadow: 0 0 0 3px var(--text); }
.card .top { display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 8px; font: 400 13px/1 var(--font); }
.card .top .fav { width: 18px; height: 18px; font-size: 12px; display: grid; place-items: center; color: #fff; flex: none; }
.card .shot { flex: 1; margin: 0 3px 3px; overflow: hidden; background: #fff; color: #1c1a17; font: 400 15px/1.45 "Noto Sans", sans-serif; }
.card .tline { display: flex; align-items: center; gap: 4px; padding: 0 8px 8px; font: 600 12px/1 var(--font); color: var(--text); }
.newtab { display: flex; align-items: center; gap: 8px; align-self: center; height: 48px; margin-top: auto; padding: 0 22px; background: var(--text); color: var(--ground); font: 600 16px/1 var(--font); }
.private-ground { background: var(--text); color: var(--ground); }
.private-ground .pivots span { color: #6f695f; }
.private-ground .pivots span.on { color: var(--ground); }
.private-ground .eyebrow, .private-ground .caption { color: #5f5a52; }
.private-ground .newtab { background: var(--ground); color: var(--text); }

/* A page that could not load: carlOS's words on the ground. */
.state { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: calc(var(--navbar-clear) + 60px); padding: 70px 24px 0; background: var(--ground); color: var(--text); }
.state h1 { margin: 16px 0 0; font: 300 32px/1.12 var(--font); letter-spacing: -0.01em; }
.state p { margin: 14px 0 0; font: 400 17px/1.5 var(--font); color: var(--text2); }
.state .acts { display: flex; gap: 18px; align-items: center; margin-top: 26px; }
.state .acts .solid { background: var(--text); color: var(--ground); }
.state .acts .word { color: var(--text); }

/* The desktop: a window maximised, tabs in its title bar, the address under them. */
.desk { position: absolute; inset: 0; background: var(--ground); }
.dtitle { display: flex; align-items: flex-end; height: 44px; padding: 0 0 0 10px; background: var(--bar); }
.dtab { display: flex; align-items: center; gap: 10px; width: 232px; height: 36px; padding: 0 12px; font: 400 13px/1 var(--font); color: var(--text); }
.dtab.on { background: var(--field); color: var(--text); box-shadow: inset 0 3px 0 var(--text); }
.dtab .fav { display: grid; place-items: center; width: 18px; height: 18px; color: #fff; font: 600 12px/1 Georgia, serif; flex: none; }
.dtab .wr { margin-left: auto; display: flex; color: var(--text); }
.dcap { display: flex; margin-left: auto; align-self: stretch; }
.dcap span { display: grid; place-items: center; width: 46px; }
.daddr { display: flex; align-items: center; gap: 6px; height: 48px; padding: 0 10px; background: var(--field); }
.daddr .nb { display: grid; place-items: center; width: 36px; height: 36px; }
.daddr .fld { display: flex; align-items: center; gap: 8px; flex: 1; height: 34px; padding: 0 4px 0 12px; background: var(--ground); font: 400 14px/1 var(--font); }
.daddr .mark { display: flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; font: 600 12px/1 var(--font); }
.daddr .mark.tools { background: var(--text); color: var(--ground); }
.dbody { position: absolute; left: 0; right: 0; top: 92px; bottom: 48px; }
.dweb { position: absolute; left: 0; top: 0; bottom: 0; right: 400px; overflow: hidden; background: #fff; color: #1c1a17; font: 400 16px/1.5 "Noto Sans", sans-serif; }
.dweb.wide { right: 0; }
.dweb .lg-hero { padding: 48px 80px 40px; }
.dweb .lg-hero h1 { font-size: 48px; }
.dweb .lg-form, .dweb .lg-menu { padding-left: 80px; padding-right: 80px; }
.dweb .lg-top { padding: 0 80px; height: 64px; }
.dbar { position: absolute; left: 0; right: 0; bottom: 0; height: 48px; display: flex; align-items: center; gap: 4px; padding: 0 12px; background: var(--bar); }
.dbar .ti { display: grid; place-items: center; width: 44px; height: 40px; }
.dbar .ti.on { box-shadow: inset 0 -3px 0 var(--text); }
.dbar .clock { margin-left: auto; text-align: right; font: 400 12px/1.3 var(--font); }
.dstrip { position: absolute; left: 0; right: 0; bottom: 0; z-index: 24; display: flex; align-items: center; gap: 16px; height: 64px; padding: 0 20px; background: var(--ground); color: var(--text); box-shadow: var(--shadow1); }
.dstrip .now { font: 300 20px/1.2 var(--font); }
.dstrip span.w { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 10px; font: 400 15px/1 var(--font); }
.dstrip span.commit { background: var(--text); color: var(--ground); font-weight: 600; padding: 0 18px; }
`;

const board = (title, tokensCss, body, size = "compact") =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${css}` }).replace('<html lang="en">', `<html lang="en" data-size="${size}">`);

// The sites and the pages.
const LARGO = "largo.rio";
const largoPage = ({ act = "", times = false } = {}) => `<div class="lg-top"><span class="lg-logo">Bistrô do Largo</span><span class="sp"></span>${icon("search", 20)}${icon("list", 20)}</div>
<div class="lg-hero"><h1>Dinner in Santa Teresa</h1><p>Tuesday to Sunday, 19:00 to 23:30 · Largo dos Guimarães, 12</p></div>
<div class="lg-form"><h2>Book a table</h2><div class="lg-fields"><div class="lg-f${act === "date" ? " act" : ""}"><small>Date</small>Tomorrow</div><div class="lg-f${act === "time" ? " act" : ""}"><small>Time</small>20:00</div><div class="lg-f${act === "people" ? " act" : ""}"><small>People</small>2</div></div>${times ? `<div class="lg-times"><span>19:30</span><span class="on">20:00</span><span>21:15</span></div>` : `<div class="lg-go">See free tables</div>`}</div>
<div class="lg-menu"><h2>Today's menu</h2><div class="lg-dish"><b>Moqueca de banana-da-terra</b><i>R$ 68</i></div><div class="lg-dish"><b>Risoto de palmito</b><i>R$ 72</i></div><div class="lg-dish"><b>Picanha na brasa</b><i>R$ 94</i></div><div class="lg-dish"><b>Pudim de tapioca</b><i>R$ 28</i></div></div>`;
const largoWeb = (opt) => `<div class="web">${largoPage(opt)}</div>`;

const article = `<div class="ar"><div class="ar-top"><span>The Rio Review</span><span style="flex:1"></span>${icon("search", 18)}</div><h1>The trams of Santa Teresa are running again</h1><div class="by">By Marina Duarte · 16 December 2026 · 6 min read</div><div class="pic"></div><p>The yellow bonde climbed the hill from Carioca again this morning, its first full day of service since the line closed for repairs in March. By nine, the queue at the station ran down the stairs.</p><p>For the people who live along the line, the tram is less a sight than a way home.</p></div>`;
const articleWeb = `<div class="web">${article}</div>`;

// The address: back, the field (the lock, the host, the tools mark, the blocked count), the tabs, More.
const addr = ({ host = LARGO, tools = 3, blocked = 9, tabs = 4, reader = false, priv = false } = {}) =>
  `<div class="addr${priv ? " private" : ""}"><span class="nb">${icon("left", 20)}</span><div class="fld">${icon("lock", 16)}<span class="host">${host}</span>${reader ? `<span class="mark" aria-label="Reader">${ic("reader", 18)}</span>` : ""}${tools > 0 ? `<span class="mark tools" aria-label="${tools} tools">${icon("wrench", 14)}${tools}</span>` : ""}${blocked > 0 ? `<span class="mark" aria-label="${blocked} blocked">${icon("shield", 14)}${blocked}</span>` : ""}</div><span class="nb"><span class="count">${tabs}</span></span><span class="nb">${icon("more", 20)}</span></div>`;

const sbWhite = statusBar({ style: "background:#fff;color:#111" }).replace('class="status"', 'class="status white"');
const sb = statusBar();
const nav = navbar();
const fingerAt = (style) => `<span class="finger" style="${style}"></span>`;

// The tools a site or an app offers, as the pane lists them: its own title, its own words, what it does.
const LARGO_TOOLS = [
  { t: "Check availability", d: "Which times have a free table, for a date and a party size.", w: "Reads only" },
  { t: "Today's menu", d: "The dishes served today, with prices.", w: "Reads only" },
  { t: "Book a table", d: "Reserve a table and send the confirmation by SMS.", w: "Changes something · asks you first", asks: true },
];
const toolRows = (tools) => tools.map((x) => `<div class="tool"><div class="grow"><div class="tn">${x.t}</div><div class="td">“${x.d}”</div><div class="tw${x.asks ? " asks" : ""}">${x.w}</div></div><span class="chev">${icon("chevron", 18)}</span></div>`).join("");
const askBox = (suggestions, who) => `<div class="pask"><div class="sugg">${suggestions.map((s) => `<span>${s}</span>`).join("")}</div><div class="askf">${icon("navMustache", 22)}<span>Ask Carlos about ${who}</span></div></div>`;
const pane = (inner, { desk = false, foot = "" } = {}) => `<div class="tpane${desk ? " docked" : ""}"><div class="pin">${inner}</div>${foot}</div>`;
const largoPaneInner = (recent = true) => `<div class="peye">Tools</div><div class="ptitle">largo.rio</div><div class="pcap">A website, not carlOS · 3 tools</div>${toolRows(LARGO_TOOLS)}${recent ? `<div class="psect">What ran here</div><div class="ran"><span class="when">19:58</span><span class="what"><b>You</b> · Today's menu</span><span class="res">4 dishes</span></div>` : ""}`;
const largoPane = (opt) => pane(largoPaneInner(), { ...opt, foot: askBox(["Check a table for 2 tonight", "What's vegetarian today?"], LARGO) });

// A form drawn from a tool's input schema.
const field = (label, value, { req = true, choice = false, hint = "" } = {}) => `<div class="ff"><div class="fl"><span>${label}</span><span>${req ? "Required" : "Optional"}</span></div><div class="fv${choice ? " choice" : ""}">${value}${choice ? icon("down", 18) : ""}</div>${hint ? `<div class="hint">${hint}</div>` : ""}</div>`;
const stepper = (label, n) => `<div class="ff"><div class="fl"><span>${label}</span><span>Required</span></div><div class="stepper"><span>−</span><b>${n}</b><span>+</span></div></div>`;
const backTo = (what) => `<div class="back">${icon("left", 16)}${what}</div>`;

// Carlos's face, the site in its eyebrow.
const level = () => `<div class="cf-level">${[10, 20, 30, 44, 32, 20, 38, 44, 36, 22, 30, 42, 26, 14, 34, 44, 28, 16, 24, 36, 22, 12].map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;
// A line of the face: `pending` dims it, `edit` makes it a field with the caret, `redo` marks a step
// that will be redone after an edit above it, `yours` marks a line the person corrected.
const cfLines = (rows) => `<dl class="cf-lines">${rows.map(([k, v, o = {}]) => {
  const cls = [o.pending ? "pending" : "", o.edit ? "edit" : "", o.redo ? "redo" : ""].filter(Boolean).join(" ");
  const tail = o.edit ? '<span class="caret"></span>' : o.yours ? '<span class="mine">you</span>' : o.redo ? '<span class="redoword">redone after your change</span>' : "";
  return `<dt class="eyebrow">${k}</dt><dd${cls ? ` class="${cls}"` : ""}>${v}${tail}</dd>`;
}).join("")}</dl>`;
const acts = (items) => `<div class="cf-acts">${items.map(([l, o = {}]) => `<span class="cf-act${o.commit ? " commit" : ""}">${l}</span>`).join("")}</div>`;
const face = ({ where = "", title, body = "", foot = "", cls = "" }) => `<div class="cface${cls ? ` ${cls}` : ""}"><div><div class="eyebrow">Carlos${where ? ` · ${where}` : ""}</div><div class="cf-hi">${title}</div>${body}</div>${foot}</div>`;

// Carlos at work: what he is doing now, where, and the person's words.
const strip = ({ now, sub, actions }) => `<div class="strip"><div class="eyebrow">Carlos · ${LARGO}</div><div class="now">${now}</div><div class="sub">${sub}</div><div class="acts">${actions}</div></div>`;
const sAct = (i, text, cls = "") => `<span class="${cls}">${i ? ic(i, 18) : ""}${text}</span>`;

// ---- The boards ----------------------------------------------------------------------------------

const pageBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}<span class="handle"></span>${nav}</div>`;
const articleBoard = `<div class="phone">${sbWhite}${articleWeb}${addr({ host: "riorevista.com.br", tools: 0, blocked: 23, reader: true })}${nav}</div>`;

const moreBoard = `<div class="phone">${sbWhite}${largoWeb()}<div class="scrim"></div><div class="sheet"><div class="grip"></div><div class="shead"><div class="stitle">largo.rio</div><div class="scap">Bistrô do Largo · Dinner in Santa Teresa</div></div><div class="cmds">${[
  ["plus", "New tab"], ["privacy", "Private tab"], ["find", "Find in page"], ["share", "Share"],
  ["bookmark", "Bookmark"], ["reader", "Read later"], ["wrench", "Tools"], ["pin", "Add to Start"],
  ["desktop", "Desktop site"], ["pdf", "Save as PDF"], ["download", "Downloads"], ["history", "History"],
].map(([i, t]) => `<div class="cmd"><span class="ci">${ic(i, 22)}</span>${t}</div>`).join("")}</div><div class="srow"><span class="k2">${icon("apps", 20)}</span><div class="grow"><div class="nm">Install as an app</div><div class="sub">largo.rio has its own app manifest</div></div></div><div class="srow"><span class="k2">${ic("zoom", 20)}</span><div class="grow"><div class="nm">Zoom</div></div><span class="act">− 100% +</span></div></div>${nav}</div>`;

const keyboard = `<div class="kb">${["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r, i) => `<div class="kr${i === 1 ? " in" : ""}">${i === 2 ? `<span class="k w">shift</span>` : ""}${[...r].map((k) => `<span class="k">${k}</span>`).join("")}${i === 2 ? `<span class="k w">del</span>` : ""}</div>`).join("")}<div class="kr"><span class="k w">?123</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k w">${icon("search", 18)}</span></div></div>`;
const findBoard = `<div class="phone">${sbWhite}<div class="web full" style="bottom:352px">${largoPage().replace("Moqueca de banana-da-terra", "<mark>Moq</mark>ueca de banana-da-terra")}</div><div class="findbar"><div class="fld">${ic("find", 18)}<span>moq</span><span class="n">1 of 1</span></div><span class="nb">${icon("down", 20)}</span><span class="nb" style="transform:rotate(180deg)">${icon("down", 20)}</span><span class="nb">${icon("x", 20)}</span></div>${keyboard}${navbar({ keyboard: true })}</div>`;

const readerBoard = `<div class="phone">${sb}<div class="reader"><div class="eyebrow">riorevista.com.br · Reader</div><h1>The trams of Santa Teresa are running again</h1><div class="by">Marina Duarte · 6 min read</div><div class="pic"></div><p>The yellow bonde climbed the hill from Carioca again this morning, its first full day of service since the line closed for repairs in March.</p></div><div class="listen"><span class="sz">A−</span><span class="sz">A+</span><span class="grow"></span><span class="play">${icon("play", 16)}Listen</span><span class="nb" style="display:grid;place-items:center;width:44px;height:44px">${icon("x", 20)}</span></div>${nav}</div>`;

const shareBoard = `<div class="phone">${sbWhite}${articleWeb}<div class="scrim"></div><div class="sheet"><div class="grip"></div><div class="shead"><div class="stitle">Share</div><div class="scap">The trams of Santa Teresa are running again</div></div><div class="squares" style="margin-top:14px">${[["Ana", "#a20025"], ["Mãe", "#008a00"], ["Bruno", "#f0a30a;color:#1c1a17"], ["Carla", "#6a00ff"]].map(([n, c]) => `<div class="sq"><span class="m" style="width:56px;height:56px;font:600 20px/1 var(--font);background:${c}">${n[0]}</span>${n}</div>`).join("")}</div><div class="cmds" style="margin-top:6px">${[["globe", "Copy link"], ["qr", "QR code"], ["pdf", "Save as PDF"], ["message", "Messages"]].map(([i, t]) => `<div class="cmd"><span class="ci">${ic(i, 22)}</span>${t}</div>`).join("")}</div></div>${nav}</div>`;

const linkBoard = `<div class="phone">${sbWhite}${articleWeb.replace("the tram is less a sight than a way home", `<span style="text-decoration:underline">the tram</span> is less a sight than a way home`)}<div class="scrim"></div><div class="sheet"><div class="grip"></div><div class="shead"><div class="stitle">The tram's new timetable</div><div class="scap">riorevista.com.br/bonde/horarios</div></div>${[
  ["plus", "Open in new tab"], ["square", "Open behind this page"], ["privacy", "Open in a private tab"], ["reader", "Read later"], ["globe", "Copy link"], ["share", "Share"],
].map(([i, n]) => `<div class="srow"><span class="k2">${ic(i, 20)}</span><div class="grow"><div class="nm">${n}</div></div></div>`).join("")}</div>${nav}</div>`;

const startBoard = `<div class="phone"><div class="screen">${sb}<div class="pivots"><span class="on">new tab</span></div><div class="bigfield">${icon("search", 20)}Search or type an address</div><div class="eyebrow sect">Your sites</div><div class="squares">${[["W", "#636466", "Wikipedia"], ["L", "#2f3b22", "Largo"], ["G", "#24292f", "GitHub"], ["Y", "#ff6600;color:#1c1a17", "Hacker News"], ["R", "#a20025", "Rio Review"], ["M", "#1d9bf0", "Mastodon"], ["P", "#0050ef", "Proton"], ["+", "var(--surface)", "Add"]].map(([l, c, n]) => `<div class="sq"><span class="m" style="background:${c}">${l}</span>${n}</div>`).join("")}</div><div class="eyebrow sect">Read later</div><div class="lrow"><span class="fav" style="background:#a20025">R</span><div class="grow"><div class="nm clip">The trams of Santa Teresa are running again</div><div class="sub">riorevista.com.br · 6 min</div></div></div><div class="lrow"><span class="fav" style="background:#24292f">G</span><div class="grow"><div class="nm clip">WebMCP: the explainer</div><div class="sub">github.com · 14 min</div></div></div></div>${nav}</div>`;

const shot = (inner, scale = 0.42) => `<div style="width:${Math.round(100 / scale)}%;transform:scale(${scale});transform-origin:0 0">${inner}</div>`;
const tabsBoard = `<div class="phone"><div class="screen">${sb}<div class="pivots"><span class="on">tabs</span><span>private</span><span>downloads</span></div><div class="cards">${[
  { f: "L", c: "#2f3b22", t: "Bistrô do Largo", s: shot(largoPage()), tools: 3, on: true },
  { f: "R", c: "#a20025", t: "The trams of Santa…", s: shot(article) },
  { f: "G", c: "#24292f", t: "trycarlos/carlos", s: "" },
  { f: "P", c: "#6a00ff", t: "People", s: "", tools: 2 },
].map((x) => `<div class="card${x.on ? " on" : ""}"><div class="top"><span class="fav" style="background:${x.c}">${x.f}</span><span class="clip grow">${x.t}</span>${icon("x", 13)}</div><div class="shot">${x.s}</div>${x.tools ? `<div class="tline">${icon("wrench", 12)}${x.tools} tools</div>` : ""}</div>`).join("")}</div><span class="newtab">${icon("plus", 18)}New tab</span></div>${nav}</div>`;

const privateBoard = `<div class="phone private-ground"><div class="screen">${statusBar({ style: "color:var(--ground)" })}<div class="pivots"><span>tabs</span><span class="on">private</span><span>downloads</span></div><div style="padding:24px 16px 0"><div style="font:300 26px/1.2 var(--font)">Nothing from these tabs is kept.</div><p class="caption" style="margin-top:10px;font-size:15px;line-height:1.45">History, cookies and what you type go when the last private tab closes. Downloads stay in Files. Carlos does not see private tabs, and their sites' tools are not offered to him.</p></div><span class="newtab">${ic("privacy", 18)}New private tab</span></div>${nav}</div>`;

const libraryBoard = `<div class="phone"><div class="screen">${sb}<div class="pivots"><span class="on">history</span><span>bookmarks</span><span>read later</span></div><div class="bigfield" style="margin-top:14px">${icon("search", 20)}Search history</div><div class="eyebrow dayhead">Today</div>${[
  ["L", "#2f3b22", "Bistrô do Largo — Book a table", "largo.rio", "19:58", 3],
  ["R", "#a20025", "The trams of Santa Teresa are running again", "riorevista.com.br", "19:40"],
  ["G", "#24292f", "trycarlos/carlos: carlOS, a phone OS", "github.com", "18:12"],
].map(([f, c, n, s, t, tools]) => `<div class="lrow"><span class="fav" style="background:${c}">${f}</span><div class="grow"><div class="nm clip">${n}</div><div class="sub">${s}${tools ? ` · ${tools} tools` : ""}</div></div><span class="end">${t}</span></div>`).join("")}<div class="eyebrow dayhead">Yesterday</div>${[["W", "#636466", "Linux — Wikipedia", "en.wikipedia.org", "22:31"], ["Y", "#ff6600;color:#1c1a17", "Hacker News", "news.ycombinator.com", "21:05"]].map(([f, c, n, s, t]) => `<div class="lrow"><span class="fav" style="background:${c}">${f}</span><div class="grow"><div class="nm clip">${n}</div><div class="sub">${s}</div></div><span class="end">${t}</span></div>`).join("")}<div class="caption" style="margin:14px 16px 0">Clear history, by the hour or all of it</div></div>${nav}</div>`;

const siteBoard = `<div class="phone">${sbWhite}${largoWeb()}<div class="scrim"></div><div class="sheet"><div class="grip"></div><div class="shead"><div class="stitle">largo.rio</div><div class="scap row" style="gap:6px">${icon("lock", 13)}A private connection, certified by Let's Encrypt</div></div>${[
  ["wrench", "3 tools", "Two read, one books a table and asks you first", "Show"],
  ["navMustache", "Carlos and this site", "Reads without asking, asks before it changes anything", ""],
  ["globe", "Location", "Allowed while the site is open", "Change"],
  ["shield", "9 blocked", "Trackers and ads, from 3 companies", ""],
  ["disk", "2.1 MB stored", "Cookies and the site's data", "Clear"],
  ["apps", "Install as an app", "Its own window, on Start, without the address", ""],
].map(([i, n, s, a]) => `<div class="srow"><span class="k2">${icon(i, i === "navMustache" ? 24 : 20)}</span><div class="grow"><div class="nm">${n}</div><div class="sub">${s}</div></div>${a ? `<span class="act">${a}</span>` : ""}</div>`).join("")}</div>${nav}</div>`;

const offlineBoard = `<div class="phone">${sb}<div class="state">${ic("offline", 40)}<h1>You're offline</h1><p>largo.rio needs the internet. Wi-Fi is off and mobile data has no signal here.</p><div class="acts"><span class="solid">Try again</span><span class="word">Wi-Fi settings</span></div><p style="margin-top:34px">The page you saved, Today's menu, opens without the internet.</p></div>${addr({ tools: 0, blocked: 0 })}${nav}</div>`;
const certBoard = `<div class="phone">${sb}<div class="state">${ic("warn", 40)}<h1>This isn't the real largo.rio</h1><p>The site's certificate was made for another name, so someone between you and it could read what you send. Nothing was sent.</p><div class="acts"><span class="solid">Go back</span><span class="word">Details</span></div></div>${addr({ tools: 0, blocked: 0 })}${nav}</div>`;

// The tools pane.
const swipeBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}<span class="handle pulled"></span><span class="trail" style="right:0;top:395px;width:120px"></span>${fingerAt("right:96px;top:374px;width:46px;height:46px")}${nav}</div>`;
const paneBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}<div class="scrim" style="z-index:21"></div>${largoPane()}${nav}</div>`;
const runBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}<div class="scrim" style="z-index:21"></div>${pane(`${backTo("largo.rio")}<div class="ptitle" style="margin-top:14px">Check availability</div><div class="quote">Which times have a free table, for a date and a party size.</div>${field("Date", "Tomorrow, 17 Dec", { choice: true })}${field("Time", "20:00", { hint: "From 19:00 to 23:30" })}${stepper("People", 2)}`, { foot: `<div class="pfoot"><span class="pfnote">Reads only. Runs on largo.rio.</span><span class="solid">Check</span></div>` })}${nav}</div>`;
const resultBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}<div class="scrim" style="z-index:21"></div>${pane(`${backTo("largo.rio")}<div class="ptitle" style="margin-top:14px">3 free tables</div><div class="pcap">Check availability · tomorrow, 2 people · answered in 0.4 s</div><div class="result">${[["19:30", "Inside, by the window"], ["20:00", "Terrace"], ["21:15", "Inside · 2 left"]].map(([k, v]) => `<div class="rrow"><span class="k">${k}</span><span>${v}</span></div>`).join("")}</div><div class="raw"><span>The site's raw answer</span>${icon("down", 16)}</div>`, { foot: `<div class="pfoot"><span class="word">Ask Carlos</span><span class="solid">Book 20:00</span></div>` })}${nav}</div>`;
const rawBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}<div class="scrim" style="z-index:21"></div>${pane(`${backTo("largo.rio")}<div class="ptitle" style="margin-top:14px">3 free tables</div><div class="pcap">Check availability · tomorrow, 2 people</div><div class="raw" style="color:var(--layer-text)"><span>The site's raw answer</span><span style="transform:rotate(180deg);display:flex">${icon("down", 16)}</span></div><pre class="rawtext">{
  "date": "2026-12-17",
  "party": 2,
  "free": [
    { "time": "19:30",
      "area": "Inside, by the window" },
    { "time": "20:00",
      "area": "Terrace" },
    { "time": "21:15",
      "area": "Inside", "left": 2 }
  ]
}</pre>`, { foot: `<div class="pfoot"><span class="word">Copy</span><span class="solid">Book 20:00</span></div>` })}${nav}</div>`;
const bookBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}<div class="scrim" style="z-index:21"></div>${pane(`${backTo("largo.rio")}<div class="ptitle" style="margin-top:14px">Book a table</div><div class="quote">Reserve a table and send the confirmation by SMS.</div>${field("Date", "Tomorrow, 17 Dec", { choice: true })}${field("Time", "20:00 · Terrace", { choice: true })}${field("Name", "Alan Carlos", { hint: "From your card in People" })}${field("Phone", "+55 21 99876-5432")}`, { foot: `<div class="pfoot"><span class="pfnote">Your name and number go to largo.rio.</span><span class="solid">Book the table</span></div>` })}${nav}</div>`;
const errorBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}<div class="scrim" style="z-index:21"></div>${pane(`${backTo("largo.rio")}<div class="ptitle" style="margin-top:14px">Check availability</div><div class="errbox">largo.rio didn't answer in 10 seconds.</div><div class="pcap" style="margin-top:10px">Nothing was booked. The site may be busy; the page itself still works.</div>`, { foot: `<div class="pfoot"><span class="word">Close</span><span class="solid">Try again</span></div>` })}${nav}</div>`;
const appPaneBoard = `<div class="phone"><div class="bg"><iframe src="../mobile/People.dc.html" scrolling="no" tabindex="-1"></iframe></div><div class="scrim" style="z-index:21"></div>${pane(`<div class="peye">Tools</div><div class="ptitle">People</div><div class="pcap">carlOS's own app · 2 tools</div>${toolRows([
  { t: "Find a person", d: "Search the person's contacts by name, phone number or email address.", w: "Reads only" },
  { t: "Add a person", d: "Create a contact with a name and, optionally, a phone number and an email address.", w: "Changes something" },
])}`, { foot: askBox(["Who has a birthday this week?", "Add Rita from the café, 21 98811-2040"], "People") })}</div>`;
const noneBoard = `<div class="phone">${sbWhite}${articleWeb}${addr({ host: "riorevista.com.br", tools: 0, blocked: 23, reader: true })}<div class="scrim" style="z-index:21"></div>${pane(`<div class="peye">Tools</div><div class="ptitle">riorevista.com.br</div><div class="pcap">A website, not carlOS</div><div style="margin-top:28px;font:300 24px/1.25 var(--font)">This site offers no tools.</div><div class="pcap" style="margin-top:10px;font-size:15px">Carlos can still read the page and answer about it, and Reader shows it as text.</div>`, { foot: askBox(["Summarise this article", "When do the trams run?"], "this page") })}${nav}</div>`;

// Carlos with the site.
const askSiteBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}${face({ where: LARGO, title: "Listening", cls: "half", body: `${level()}${cfLines([["This page", "Bistrô do Largo, booking and today's menu"], ["Its tools", "check availability, today's menu, book a table"]])}` })}${nav}</div>`;
const answerBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}${face({ where: LARGO, title: "Two vegetarian mains today", body: `${cfLines([["You asked", "“is there anything vegetarian today?”"], ["Found", "Moqueca de banana-da-terra, R$ 68<br>Risoto de palmito, R$ 72"], ["From", "Today's menu, in largo.rio's own words"]])}<div class="cf-note">The site's words are read as data; nothing on the page can tell Carlos what to do.</div>`, foot: acts([["Book a table"]]) })}${nav}</div>`;
const stepsBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}${face({ where: LARGO, title: "A table for 2 tomorrow", body: cfLines([["You said", "“book us a table at Largo tomorrow around eight”"], ["Checked", "19:30, 20:00 on the terrace, 21:15"], ["Picked", "20:00, terrace"], ["Book", "waiting for you", { pending: true }]]), foot: acts([["Cancel"]]) })}${nav}</div>`;
const confirmBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}${face({ where: LARGO, title: "Book a table?", body: `${cfLines([["From", "largo.rio, not carlOS"], ["When", "Tomorrow, 17 Dec · 20:00"], ["Where", "Terrace · 2 people"], ["Name", "Alan Carlos"], ["Phone", "+55 21 99876-5432"]])}<div class="cf-note">Your name and number go to largo.rio when you tap Allow.</div>`, foot: acts([["Change"], ["Allow", { commit: true }]]) })}${nav}</div>`;

// Carlos at work, the person watching.
const drivingBoard = `<div class="phone">${sbWhite}<div class="web" style="bottom:calc(var(--navbar-clear) + 128px)">${largoPage({ act: "time" })}</div><span class="cursor" style="left:168px;top:240px">${icon("navMustache", 16)}Carlos</span><div class="driven"></div>${strip({ now: "Setting the time to 20:00", sub: "Step 2 · picked tomorrow, 2 people", actions: `${sAct("pause", "Pause")}${sAct("hand", "Take over")}${sAct("stop", "Stop", "end")}` })}${nav}</div>`;
const pausedBoard = `<div class="phone">${sbWhite}<div class="web" style="bottom:calc(var(--navbar-clear) + 128px)">${largoPage({ times: true })}</div><div class="driven paused"></div>${strip({ now: "Paused", sub: "After step 3 · 3 free tables found. Hold the mustache to tell him something.", actions: `${sAct("hand", "Take over")}${sAct("stop", "Stop")}${sAct("", "Continue", "commit")}` })}${nav}</div>`;
const takeoverBoard = `<div class="phone">${sbWhite}<div class="web" style="bottom:calc(var(--navbar-clear) + 128px)">${largoPage({ times: true }).replace('<span class="on">20:00</span><span>21:15</span>', '<span>20:00</span><span class="on">21:15</span>')}</div>${fingerAt("left:276px;top:386px;width:46px;height:46px")}<div class="driven paused"></div>${strip({ now: "You have the page", sub: "Carlos waits. Continue, and he reads what you changed.", actions: `${sAct("stop", "Stop")}${sAct("", "Continue", "commit")}` })}${nav}</div>`;
const tellBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}<div class="driven paused"></div>${face({ where: `paused in ${LARGO}`, title: "Listening", cls: "half", body: `${level()}${cfLines([["The task", "a table for 2 tomorrow around 20:00"], ["Adding", "“only the terrace, we're bringing the dog”", { pending: true }]])}` })}${nav}</div>`;
const doneBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}${face({ where: LARGO, title: "Booked: tomorrow, 21:15, terrace", body: cfLines([["Checked", "3 free tables"], ["You changed", "the time to 21:15"], ["You added", "only the terrace"], ["Booked", "table for 2 · LG-4471"], ["Sent by", "largo.rio, an SMS to your number"]]), foot: acts([["Open the booking"]]) })}${nav}</div>`;
const stoppedBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}${face({ where: LARGO, title: "Stopped", body: `${cfLines([["Done", "checked tomorrow: 3 free tables"], ["Not done", "nothing was booked"]])}<div class="cf-note">The page stays where Carlos left it.</div>`, foot: acts([["Start again"]]) })}${nav}</div>`;

// Correcting him: any line of the face is editable; he goes on from the corrected line.
const editHeardBoard = `<div class="phone">${sbWhite}${largoWeb()}${face({ where: LARGO, title: "No place called Lago nearby", cls: "typing", body: `${cfLines([["You said", "“book us a table at Largo tomorrow around eight”", { edit: true }], ["Looked for", "“Lago” in your places and nearby", { redo: true }]])}` , foot: acts([["Cancel"], ["Run it again", { commit: true }]]) })}${keyboard}${navbar({ keyboard: true })}</div>`;
const editStepBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${face({ where: LARGO, title: "A table for 2 tomorrow", cls: "typing", body: cfLines([["You said", "“book us a table at Largo tomorrow around eight”"], ["Checked", "19:30, 20:00 on the terrace, 21:15"], ["Picked", "21:15, inside", { edit: true }], ["Book", "waiting for you", { redo: true }]]), foot: acts([["Cancel"], ["Go on from here", { commit: true }]]) })}${keyboard}${navbar({ keyboard: true })}</div>`;
const correctedBoard = `<div class="phone">${sbWhite}${largoWeb({ times: true })}${addr()}${face({ where: LARGO, title: "Book a table?", body: `${cfLines([["From", "largo.rio, not carlOS"], ["When", "Tomorrow, 17 Dec · 21:15", { yours: true }], ["Where", "Inside · 2 people", { yours: true }], ["Name", "Alan Carlos"], ["Phone", "+55 21 99876-5432"]])}<div class="cf-note">You picked 21:15 inside; Carlos checked it was still free and redid the booking with it.</div>`, foot: acts([["Change"], ["Allow", { commit: true }]]) })}${nav}</div>`;
const editFactBoard = `<div class="phone">${sbWhite}${largoWeb()}${addr()}${face({ where: LARGO, title: "Two vegetarian mains today", cls: "typing", body: cfLines([["You asked", "“is there anything vegetarian today?”"], ["Found", "Moqueca de banana-da-terra, R$ 68<br>Risoto de palmito", { edit: true }], ["Then", "a table for two, if you want one", { redo: true }]]), foot: acts([["Cancel"], ["Go on from here", { commit: true }]]) })}${keyboard}${navbar({ keyboard: true })}</div>`;

// The site's permission and its history.
const settingsPage = (title, cap, body) => `<div class="phone"><div class="screen">${sb}<div style="padding:4px 16px 0"><div class="row" style="gap:10px">${icon("left", 20)}<span class="eyebrow">largo.rio</span></div><div style="margin-top:8px;font:300 34px/1.15 var(--font);letter-spacing:-0.01em">${title}</div><div class="caption" style="margin:8px 0 6px;font-size:15px;line-height:1.4">${cap}</div></div>${body}</div>${nav}</div>`;
const radio = (on, nm, sub) => `<div class="lrow"><span style="width:20px;height:20px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 ${on ? 6 : 2}px var(--text)"></span><div class="grow"><div class="nm">${nm}</div><div class="sub">${sub}</div></div></div>`;
const carlosSiteBoard = settingsPage("Carlos and its tools", "What Carlos may do with largo.rio's tools. Running one yourself is always yours.", `${radio(true, "Read without asking", "Check availability and the menu run; booking asks you first")}${radio(false, "Ask before everything", "Each tool waits for your tap, reading included")}${radio(false, "Never offer them to Carlos", "He can still read the page; the tools stay yours")}<div class="eyebrow sect">Private tabs</div><div class="caption" style="margin:0 16px;font-size:15px;line-height:1.45">A site in a private tab never offers its tools to Carlos.</div>`);
const activityBoard = settingsPage("What ran here", "Every tool run on largo.rio, by you or by Carlos, kept for 30 days.", `<div class="eyebrow dayhead">Today</div>${[
  ["20:04", "Carlos", "Book a table", "booked tomorrow 21:15 · LG-4471"],
  ["20:02", "Carlos", "Check availability", "3 free tables"],
  ["19:58", "You", "Today's menu", "4 dishes"],
].map(([t, who, what, res]) => `<div class="lrow"><div class="grow"><div class="nm">${what}</div><div class="sub">${who} · ${res}</div></div><span class="end">${t}</span></div>`).join("")}<div class="caption" style="margin:16px 16px 0">Clear what ran here</div>`);

// The desktop.
const dtabs = `<div class="dtitle">${[
  ["L", "#2f3b22", "Bistrô do Largo", true, 3],
  ["R", "#a20025", "The trams of Santa Teresa…"],
  ["G", "#24292f", "trycarlos/carlos"],
].map(([f, c, t, on, tools]) => `<div class="dtab${on ? " on" : ""}"><span class="fav" style="background:${c}">${f}</span><span class="clip">${t}</span>${tools ? `<span class="wr">${icon("wrench", 13)}</span>` : ""}${icon("x", 12)}</div>`).join("")}<div class="dtab" style="width:auto">${icon("plus", 16)}</div><div class="dcap"><span>${ic("min", 14)}</span><span>${ic("max", 14)}</span><span>${icon("x", 14)}</span></div></div>`;
const daddr = `<div class="daddr"><span class="nb">${icon("left", 18)}</span><span class="nb">${icon("right", 18)}</span><span class="nb">${icon("reload", 18)}</span><div class="fld">${icon("lock", 14)}<span class="grow">largo.rio</span><span class="mark tools">${icon("wrench", 13)}3 tools</span><span class="mark">${icon("shield", 13)}9</span></div><span class="nb">${icon("download", 18)}</span><span class="nb">${icon("more", 18)}</span></div>`;
const dtaskbar = `<div class="dbar"><span class="ti">${icon("navMustache", 26)}</span><span class="ti on">${icon("globe", 22)}</span><span class="ti">${icon("folder", 22)}</span><span class="ti">${icon("music", 22)}</span><span class="ti">${icon("settings", 22)}</span><span class="clock">20:02<br>16/12/2026</span></div>`;
const desktopPaneBoard = `<div class="desk">${dtabs}${daddr}<div class="dbody"><div class="dweb">${largoPage({ times: true })}</div>${pane(largoPaneInner(), { desk: true, foot: askBox(["Check a table for 2 tonight", "What's vegetarian today?"], LARGO) })}</div>${dtaskbar}</div>`;
const desktopDrivingBoard = `<div class="desk">${dtabs}${daddr}<div class="dbody"><div class="dweb wide" style="bottom:64px">${largoPage({ act: "time" })}</div><span class="cursor" style="left:330px;top:250px">${icon("navMustache", 16)}Carlos</span><div class="driven"></div><div class="dstrip"><div class="grow"><div class="eyebrow">Carlos · largo.rio</div><div class="now">Setting the time to 20:00 · step 2</div></div><span class="w">${ic("pause", 16)}Pause</span><span class="w">${ic("hand", 16)}Take over</span><span class="w">${ic("stop", 16)}Stop</span></div></div>${dtaskbar}</div>`;

export default (tokensCss) => {
  const B = (file, title, body, note, size) => ({ file, title, w: size?.w ?? W, h: size?.h ?? H, note, html: board(title, tokensCss, body, size ? "expanded" : "compact") });
  const D = { w: DW, h: DH };
  return {
    title: "carlOS · the Browser, and every app's tools",
    bands: [
      { title: "The page", date: "Dec 16", note: "The Browser redrawn in the look the phone wears (Cobalt here), the page taking everything but the status bar and the address. The address stays at the bottom under the thumb, in the ground's colour: Back, the field, the tab counter, More. The field holds what the site is: the lock, the host, and two marks, the site's tools (the wrench and how many, the one solid mark, since it is something to use) and what was blocked (the shield and the count, quiet). An article adds Reader. More is a sheet of twelve commands in four columns, then Install as an app when the site can be one, and the zoom. Find in page, Reader with Listen, and Share are the features a browser used all day needs and the old one lacked.", boards: [
        B("Page.dc.html", "A site with tools: the wrench in the address, the handle on the edge", pageBoard, "largo.rio registered three WebMCP tools as it loaded, so the address shows the wrench with 3, solid in the ink, and the right edge shows the handle for three seconds: a short bar in the ground's colour, the hint that a swipe in from that edge opens the tools. The wrench opens the same pane. A site with none shows neither."),
        B("Article.dc.html", "A site without tools: Reader instead", articleBoard, "An article with no tools: the address has no wrench and no handle, only Reader (the open book) and the 23 things blocked. Reader appears when the page is an article."),
        B("More.dc.html", "More: twelve commands, install, zoom", moreBoard, "More is a sheet in the layer's colour, the site's name and title at its head. Four columns of commands, each a square and a word: New tab, Private tab, Find in page, Share; Bookmark, Read later, Tools, Add to Start; Desktop site, Save as PDF, Downloads, History. Under them Install as an app, offered because largo.rio has a manifest (the Store's own sites are offered from the Store), and the zoom as a row of its own."),
        B("Find.dc.html", "Find in page", findBoard, "Find in page sits on the keyboard: the field with what is typed, the count (1 of 1), next and previous, and close. Matches are marked in the page in yellow, the current one in orange, and the page scrolls to it."),
        B("Reader.dc.html", "Reader, with Listen", readerBoard, "Reader is the article in carlOS's type on the ground: the site and Reader in the eyebrow, the headline in the light face, the author and the reading time, the pictures kept, the body at 18 px. At the foot, the text size and Listen, which has Carlos's voice read it aloud (the voice chosen in Settings › AI). The page's ads and boxes are gone."),
        B("Share.dc.html", "Share", shareBoard, "Share sends the page to a person first: the four people messaged most, in their avatar colours, then Copy link, a QR code to show another phone, Save as PDF (to Files › Documents) and Messages. The sheet names what is shared."),
        B("Link.dc.html", "Holding a link", linkBoard, "Holding a link in a page opens a sheet with the link's words and its address, so the person sees where it goes before going. Open in new tab shows the new tab at once, beside the one it came from, and Back there returns to the page; Open behind this page keeps reading and only the tab counter moves. From a private tab every new tab is private, and Read later is not offered. Share is the same sheet a page has, without Save as PDF."),
      ] },
      { title: "Tabs, the start page, the library", date: "Dec 16", note: "A new tab is the start page: the field, the person's sites as squares (the same pins Start can hold), and what was saved to read later. The tabs page keeps its cards and gains two pivots, private and downloads; a tab whose site has tools says how many, so the person knows where Carlos could help. Private tabs are drawn inverted, the ink as the ground, so a private page is never mistaken for a normal one. Bookmarks, read later and history are one place with three pivots and one search.", boards: [
        B("Start.dc.html", "A new tab: the field, your sites, read later", startBoard, "The start page is a place, not a grid of ads: the field (search or an address), the person's own sites as squares in the site's colour with its letter (Add makes one from the page open), and Read later, the next two articles saved with their reading times."),
        B("Tabs.dc.html", "Tabs: cards, private, downloads", tabsBoard, "The tabs keep their cards, two columns of live pictures with the title and close. A card whose site has tools says so under its picture (3 tools), so the person can see where Carlos can work. People's card is carlOS's app open in a tab. New tab is the one solid block."),
        B("Private.dc.html", "Private tabs, drawn inverted", privateBoard, "The private pivot inverts the ground: cream with cobalt words, and the address bar of a private tab inverts the same way, so the person always knows. The page says plainly what is not kept, what is (downloads), and that Carlos neither sees private tabs nor is offered their sites' tools."),
        B("Library.dc.html", "History, bookmarks, read later", libraryBoard, "One place for what was kept: history, bookmarks and read later as pivots, the one open first as Metro scrolls it, and one search over all three. History groups by day, each row the site's mark, the page's title, the host and the time; a site that has tools says how many. Clear history is at the foot, by the hour or all."),
      ] },
      { title: "The site", date: "Dec 16", note: "The lock opens the site sheet: who the site is and whether the connection is private, then a row for each thing the site holds or was given, each with its one action. The tools come first because they are what the person can do with the site; Carlos's permission for this site follows. A page that cannot load says what happened and what to do, in carlOS's words on the ground, never the engine's error codes.", boards: [
        B("Site.dc.html", "The site sheet, from the lock", siteBoard, "The site's name, the connection in a line (private, the certificate's issuer). Rows: 3 tools (Show opens the pane), Carlos and this site (how he may use them), Location (allowed while open, Change), 9 blocked (from 3 companies), 2.1 MB stored (Clear), Install as an app. Nothing here is a toggle that does not say what it changes."),
        B("CarlosSite.dc.html", "Carlos and this site's tools", carlosSiteBoard, "One choice per site, as a radio group: read without asking (the default, the rule carlOS already follows: a read-only tool runs, anything that changes asks), ask before everything, or never offer this site's tools to Carlos. Running a tool by hand is always the person's own. Private tabs never offer tools to Carlos."),
        B("Ran.dc.html", "What ran here", activityBoard, "Every tool run on the site, by the person or by Carlos, with the time and what it answered, kept 30 days and cleared from here. Nothing Carlos does in a site happens out of sight."),
        B("Offline.dc.html", "Offline", offlineBoard, "Offline says why in the phone's own terms (Wi-Fi is off, no signal), offers Try again and the Wi-Fi settings, and points to a page saved for reading offline."),
        B("Certificate.dc.html", "A certificate that is wrong", certBoard, "A certificate made for another name: the page says what it means for the person (someone could read what you send) and that nothing was sent, with Go back as the solid block and Details as a word. There is no Proceed button on the first screen."),
      ] },
      { title: "The tools pane", date: "Dec 16", note: "One surface for every app's and site's tools, opened by a swipe in from the right edge over any app: a site in the Browser, a site installed from the Store, carlOS's own apps. carlOS goes back with the bar's Back, so the edges are free; the swipe starts in the outer 16 px only, so a page's carousels keep their swipes. The pane comes from that edge in the layer's colour, over a strip of the app it belongs to. It names the app or site and says whether it is carlOS's own; each tool is listed by its own title, its description in quotes as the site's words, and what it does in carlOS's words (reads only; changes something; asks you first, in amber). A tool runs by hand from a form drawn from its schema, its button named for the tool, and the answer comes back as lines, with the raw answer behind a toggle. At the pane's foot, Ask Carlos: two suggestions made from the tools, and the field.", boards: [
        B("Swipe.dc.html", "The swipe in from the right edge", swipeBoard, "The handle grows under the finger as it moves in from the edge, and the pane follows the finger (the finger leads, Principles). Released past a third of the way, it opens; before, it goes back."),
        B("Pane.dc.html", "The pane: largo.rio's tools", paneBoard, "largo.rio, a website and not carlOS, three tools. Check availability and Today's menu read only; Book a table changes something and asks first, in amber. What ran here lists the last run. At the foot, Ask Carlos: Check a table for 2 tonight, What's vegetarian today?, and the field, which raises Carlos's face with this site as his context."),
        B("Run.dc.html", "Running a tool by hand: the form", runBoard, "Check availability's input, drawn from its JSON Schema: a date as a choice, the time as a field with the site's own hint, the party as a stepper; each says whether it is required. The button is named for the tool (Check), and the line beside it says it reads only and runs on largo.rio. The page stays visible to the left."),
        B("Result.dc.html", "The answer", resultBoard, "The answer as lines: three free tables, each a time and where. The tool's own name, what was asked and how long it took sit under the headline. The site's raw answer is a row that opens. Book 20:00 is the next tool, filled from this answer; Ask Carlos takes the answer to him."),
        B("Raw.dc.html", "The site's raw answer", rawBoard, "Opened, the raw answer is the site's JSON, monospaced, with Copy. For a person who wants to see exactly what the site said, and for whoever builds the site."),
        B("Book.dc.html", "A tool that changes something, run by hand", bookBoard, "Book a table changes something, so the form says what leaves the phone: the name comes from the person's card in People, the number too, and the line by the button says both go to largo.rio. Tapping Book the table is the person's own decision, so nothing asks again."),
        B("Error.dc.html", "A tool that did not answer", errorBoard, "A timeout in plain words, what it means (nothing was booked, the page still works), Try again as the solid block and Close."),
        B("AppPane.dc.html", "Over carlOS's own app: People", appPaneBoard, "The same swipe over People opens People's tools: carlOS's own app, two tools, the descriptions in quotes as the app's words. Add a person changes something but does not ask first, being carlOS's own app; Carlos's rule is the same as for sites, read from the app's record."),
        B("NoTools.dc.html", "A site with no tools", noneBoard, "Over a site that offers none, the pane says so and what is left: Carlos can still read the page, and Reader shows it as text. Ask Carlos stays, with suggestions made from the page (Summarise this article)."),
      ] },
      { title: "Carlos with the site", date: "Dec 16", note: "Holding the mustache over a page makes the page and its tools Carlos's context: his eyebrow names the site, and the face shows what he sees there before he is asked. He answers questions about the page from its text, read as the site's words and never as instructions; he works through the site's tools in steps, each a line; and anything that changes something stops on the site's own confirmation, which says it comes from largo.rio and not carlOS, and what leaves the phone.", boards: [
        B("AskSite.dc.html", "Hold the mustache over a site", askSiteBoard, "Half risen over the page, Listening with the voice's ticks, and two lines of context: what this page is, and its tools. The eyebrow says Carlos · largo.rio."),
        B("AnswerPage.dc.html", "An answer from the page", answerBoard, "A question about the page answered from it: the two vegetarian mains with their prices, and where the answer came from (today's menu, the site's own words). The note says what the safety rule is: the page's words are data. Book a table is offered as the next step, a word, not a block."),
        B("Steps.dc.html", "Working through the site's tools", stepsBoard, "Carlos's steps, as in the AI canvas: what was said, what he checked (three times), what he picked and why, and the booking waiting for the person."),
        B("ConfirmSite.dc.html", "The site's confirmation", confirmBoard, "The confirmation as built in the shell: the tool's own title as the question, From largo.rio, not carlOS, and every field that will be sent. The note names what leaves the phone. Allow is the solid block; Change goes back to Carlos."),
      ] },
      { title: "Carlos at work, you watching", date: "Dec 16", note: "When Carlos operates the phone, the person sees it happen and stays in charge. The screen's edge turns the ground's colour for as long as he acts, and the address gives way to a strip that says what he is doing now, where, and which step. Where he acts in the page, a small Carlos tag marks the field. Pause lets the step under way finish and holds; Take over gives the page to the person's fingers while he waits, and Continue gives it back, Carlos reading what changed; holding the mustache while paused tells him something to add to the task; Stop ends it at once, and the face says what was done and what was not. The edge dims while paused, so the state reads from across a table.", boards: [
        B("Driving.dc.html", "Carlos working: the edge, the strip, the tag", drivingBoard, "Step 2: Setting the time to 20:00, the field marked on the page with the Carlos tag. The strip: Carlos · largo.rio, what he is doing, the steps so far; Pause, Take over and Stop, all words, Stop at the end."),
        B("Paused.dc.html", "Paused", pausedBoard, "Paused after step 3, with what it found. The edge dims to the third ink. The strip says how to tell him something (hold the mustache) and offers Take over, Stop and Continue, the solid block."),
        B("TakeOver.dc.html", "You have the page", takeoverBoard, "Take over: the person taps 21:15 instead. The strip says Carlos waits and that he will read what changed. Continue is the solid block."),
        B("TellHim.dc.html", "Telling him something while paused", tellBoard, "Holding the mustache while paused raises the face half way, over the paused page: the task as it stands, and what is being added, as it is heard."),
        B("WorkDone.dc.html", "Done: what happened, and who did what", doneBoard, "The end says what was done and by whom: what he checked, what the person changed (the time), what the person added (only the terrace), the booking with its code, and that the site sent an SMS."),
        B("Stopped.dc.html", "Stopped", stoppedBoard, "Stop ends at once: what was done (checked) and what was not (nothing booked), the page left where he was, and Start again."),
      ] },
      { title: "Correcting him", date: "Dec 16", note: "Every line of the face can be edited, the person's words and Carlos's own: tapping a line makes it a field with the keyboard up, and what depends on it is marked to be redone. What the person said is fixed in place when the voice misheard it, and the task runs again from it. A step's line (what he picked, what he found, the numbers he used) is corrected the same way, and he goes on from there: the steps after it are undone and redone with the corrected line, the steps before it stay. A corrected line keeps a small YOU mark for the rest of the task, so the end says which parts were the person's. It is faster than asking him to fix something, and it leaves no doubt about what was meant.", boards: [
        B("EditHeard.dc.html", "What you said, misheard: fix it in place", editHeardBoard, "The voice heard “Lago”; the person taps You said, the line becomes a field with the keyboard up, and they type Largo. The line under it will be redone. Run it again is the solid block; Cancel leaves the task as it was."),
        B("EditStep.dc.html", "A step he took: change it, he goes on from there", editStepBoard, "He picked 20:00 on the terrace; the person taps Picked and writes 21:15, inside. Book, after it, is marked to be redone; what he checked before stays. Go on from here is the solid block."),
        B("Corrected.dc.html", "Going on with your correction", correctedBoard, "The booking redone from the corrected line: the time and the place carry the YOU mark, and the note says what he did with the change (checked it was still free). The site's own confirmation follows as always."),
        B("EditFact.dc.html", "A fact he got wrong", editFactBoard, "An answer about the page can be corrected too: the person removes the risoto's price he misread, and what he would do next is marked to be redone from the corrected fact."),
      ] },
      { title: "On the desktop", date: "Dec 16", note: "At the desktop's size the tools pane docks at the window's right instead of covering the page, opened from the wrench in the address or the title bar's tab mark, and stays while the person works in the page. Carlos at work keeps the edge and the strip along the window's foot.", boards: [
        B("DesktopPane.dc.html", "The pane docked in the window", desktopPaneBoard, "The tab strip marks the tab whose site has tools with the wrench; the address says 3 tools in the solid mark. The pane is the phone's, docked: the same tools, what ran, and Ask Carlos at its foot. The page narrows beside it.", D),
        B("DesktopDriving.dc.html", "Carlos at work on the desktop", desktopDrivingBoard, "The window's edge in the ground's colour, the Carlos tag on the field he is setting, and the strip along the window's foot with Pause, Take over and Stop.", D),
      ] },
    ],
  };
};
