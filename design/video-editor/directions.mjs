// The Video editor canvas (docs/video-tools.md): Video on a phone, its edits as WebMCP tools in the
// tools pane, and Carlos editing a video while the person watches. Drawn in the Night look, the
// neutral dark a video is judged on, as the desktop canvas draws the editor; the episode is the
// desktop canvas's own ("Dead zones between nav links"), so the two read as one app.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss } from "../system/kit.mjs";
import { statusBar, navbar } from "../system/tags.mjs";

const W = 390;
const H = 844;
const DW = 1440;
const DH = 900;

// Icons the shared set does not have yet; they move into system/icons.mjs when Video is built.
const local = {
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1L20 20M8.1 15.9L20 4"/>',
  split: '<path d="M12 3v18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
  trim: '<path d="M7 4v16M17 4v16M7 12h10"/>',
  move: '<path d="M5 12h14M15 8l4 4-4 4M9 8l-4 4 4 4"/>',
  captions: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L2.6 15.4a1.6 1.6 0 0 1 2.4-2l3 2.6"/>',
  stop: '<rect x="6" y="6" width="12" height="12"/>',
  frames: '<rect x="3" y="6" width="7" height="12"/><rect x="12" y="8" width="9" height="9"/>',
  find: '<circle cx="10" cy="10" r="6"/><path d="M20 20l-5.5-5.5"/>',
  min: '<path d="M5 12h14"/>',
};
const ic = (name, px = 20) =>
  local[name] === undefined
    ? icon(name, px)
    : `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${local[name]}</svg>`;

const FACE = "../demo-person/candidates/8.jpg";
const BACKDROP = "../assets/wallpapers/fluted-glass.jpg";
const MUSIC = "../assets/covers/night-lines.jpg";

const css = `
.phone { position: absolute; inset: 0; overflow: hidden; background: var(--ground); color: var(--text); }
.status { position: relative; z-index: 12; }

/* The head: back, the project, Export. */
.vhead { display: flex; align-items: center; gap: 10px; padding: 2px 12px 0 8px; }
.vhead .nb { display: grid; place-items: center; width: 40px; height: 44px; flex: none; }
.vhead .pname { font: 400 17px/1.2 var(--font); }
.vhead .sub { margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.export { display: flex; align-items: center; gap: 6px; height: 40px; margin-left: auto; padding: 0 14px; background: color-mix(in srgb, var(--accent) 78%, #000); color: #fff; font: 600 15px/1 var(--font); flex: none; }

/* The stage: the episode in its 9:16 frame, the produced video drawn small. */
.stagewrap { display: flex; justify-content: center; padding: 8px 0 0; }
.stage { position: relative; width: 176px; height: 312px; overflow: hidden; background: url(${BACKDROP}) center / cover; }
.stage .win { position: absolute; left: 12px; right: 12px; top: 18px; height: 150px; background: #fbfbfc; }
.stage .win .dots { display: flex; gap: 3px; padding: 5px 6px; }
.stage .win .dots i { width: 4px; height: 4px; border-radius: 50%; background: #e0605a; }
.stage .win .dots i + i { background: #e7b84a; } .stage .win .dots i + i + i { background: #5bbf6a; }
.stage .navs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin: 26px 8px 0; padding: 4px; background: repeating-linear-gradient(45deg, #f0a30a 0 3px, #f7c35a 3px 6px); }
.stage .navs span { padding: 5px 0; background: #fff; text-align: center; font: 600 8px/1 "Noto Sans", sans-serif; color: #1c1a17; }
.stage .cap { position: absolute; left: 12px; right: 52px; top: 142px; padding: 4px 6px; background: rgba(20, 20, 24, 0.82); color: #fff; font: 600 8px/1.3 "Noto Sans", sans-serif; text-align: center; }
.stage .cam { position: absolute; right: 10px; top: 122px; width: 52px; height: 52px; border-radius: 12px; background: url(${FACE}) center 30% / cover; box-shadow: 0 0 0 2px #fff; }
.stage .code { position: absolute; left: 12px; right: 12px; bottom: 16px; height: 110px; padding: 8px; background: #16181f; font: 400 7px/1.6 var(--mono); color: #c7cbd6; }
.stage .code b { color: #f78c6c; font-weight: 400; } .stage .code u { color: #82aaff; text-decoration: none; }

/* The transport under the stage. */
.transport { display: flex; align-items: center; gap: 6px; padding: 6px 12px 0; }
.transport .nb { display: grid; place-items: center; width: 44px; height: 44px; }
.transport .play { display: grid; place-items: center; width: 44px; height: 44px; background: var(--text); color: var(--ground); }
.transport .time { font: 400 15px/1 var(--font); font-variant-numeric: tabular-nums; }
.transport .sp { flex: 1; }

/* The pivots, smaller than a page's: the editor's three views. */
.vpiv { display: flex; gap: 18px; padding: 6px 16px 0; font: 300 28px/1.15 var(--font); letter-spacing: -0.01em; color: var(--text3); white-space: nowrap; }
.vpiv .on { color: var(--text); }

/* Words: the transcript in beats; deleting words cuts them; the same text is the captions. */
.words { padding: 6px 16px 0; overflow: hidden; }
.beat { display: flex; gap: 8px; align-items: baseline; margin-top: 12px; }
.beat .h { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--text2); }
.beat .t { font: var(--type-caption); color: var(--text2); font-variant-numeric: tabular-nums; }
.wp { margin: 4px 0 0; font: 400 17px/1.45 var(--font); }
.filler { text-decoration: underline dotted var(--text2); text-underline-offset: 4px; }
.cut { color: var(--text2); text-decoration: line-through; }
.sel { background: color-mix(in srgb, var(--accent) 45%, transparent); }
.atplay { box-shadow: inset 0 -2px 0 var(--accent); }
.carlosmark { background: color-mix(in srgb, #f0a30a 35%, transparent); }

/* The timeline: chunky beats, the captions as pills, the music bed. */
.tl { position: relative; margin: 12px 0 0; padding: 0 0 0 16px; overflow: hidden; }
.ruler { display: flex; gap: 0; height: 18px; font: 400 11px/18px var(--font); color: var(--text2); font-variant-numeric: tabular-nums; }
.ruler span { width: 90px; flex: none; }
.tlin .ruler { width: 1200px; }
.track { display: flex; gap: 3px; height: 56px; margin-top: 6px; }
.tclip { position: relative; flex: none; display: flex; flex-direction: column; justify-content: space-between; padding: 6px 8px; background: var(--surface); font: 600 11px/1 var(--font); letter-spacing: 0.06em; text-transform: uppercase; overflow: hidden; }
.tclip .wave { display: flex; align-items: flex-end; gap: 2px; height: 18px; }
.tclip .wave i { width: 3px; background: var(--text2); opacity: 0.7; }
.tclip.on { box-shadow: inset 0 0 0 3px var(--text); }
.tclip.carlos { box-shadow: inset 0 0 0 3px #f0a30a; }
.tclip .gone { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, rgba(240, 163, 10, 0.55) 0 4px, rgba(240, 163, 10, 0.15) 4px 8px); }
.handle { position: absolute; top: 0; bottom: 0; width: 8px; background: var(--text); }
.pills { display: flex; gap: 4px; margin-top: 6px; }
.pills span { flex: none; padding: 8px 10px; background: #3b2a5c; font: 400 12px/1 var(--font); white-space: nowrap; }
.bed { display: flex; align-items: center; gap: 8px; height: 34px; margin-top: 6px; padding: 0 8px; background: #123b3a; font: 400 12px/1 var(--font); white-space: nowrap; }
.bed .wv { display: flex; align-items: center; gap: 2px; }
.bed .wv i { width: 2px; background: #5fd0c8; }
.bed.ducked .wv i { opacity: 0.8; }
.bed.carlos { box-shadow: inset 0 0 0 3px #f0a30a; }
.tlin { position: relative; width: 1200px; }
.tl.compact { margin-top: 6px; }
.tl.compact .track { height: 44px; }
.tagin { display: inline-flex; align-items: center; gap: 4px; margin: 0 4px; padding: 3px 6px; vertical-align: 2px; background: #f0a30a; color: #1c1a17; font: 600 12px/1 var(--font); }
.cface.low { top: 414px; padding-top: 20px; box-shadow: var(--shadow4); }
.cface.low .cf-hi { margin-top: 6px; }
.cface.low .cf-lines { margin-top: 16px; gap: 10px 12px; }
.playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--text); }
.playhead::before { content: ""; position: absolute; left: -5px; top: 0; width: 12px; height: 12px; border-radius: 50%; background: var(--text); }

/* Layers: each layer and, under the selected one, its inspector. */
.lyr { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 16px; }
.lyr .sw { width: 6px; height: 28px; flex: none; }
.lyr .nm { font: 400 17px/1.2 var(--font); }
.lyr .meta { margin-left: auto; font: var(--type-caption); color: var(--text2); }
.lyr.on { background: var(--surface); }
.insp { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding: 8px 16px 12px; background: var(--surface); }
.insp span { padding: 8px; background: var(--field); font: 400 14px/1 var(--font); }
.insp span small { color: var(--text2); margin-right: 6px; }

/* The command bar above the phone's bar: circles and words, as Files' is. */
.cmdbar { position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; justify-content: space-around; padding: 8px 4px calc(6px + var(--navbar-clear)); background: var(--bar); box-shadow: var(--shadow1); }
.cmdbar span { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 72px; font: 400 12px/1.2 var(--font); }
.cmdbar span i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--text); font-style: normal; }

/* The projects. */
.pivots { display: flex; gap: 22px; padding: 6px 16px 0; white-space: nowrap; font: 300 40px/1.15 var(--font); letter-spacing: -0.02em; color: var(--text3); }
.pivots .on { color: var(--text); }
.prow { display: flex; gap: 14px; padding: 10px 16px; }
.prow .post { width: 64px; height: 112px; flex: none; background-size: cover; background-position: center; }
.prow .nm { font: 400 19px/1.25 var(--font); }
.prow .sub { margin-top: 4px; font: var(--type-caption); color: var(--text2); }
.prow .chips { display: flex; gap: 6px; margin-top: 10px; font: 400 13px/1 var(--font); color: var(--text2); }
.newbtn { position: absolute; left: 50%; bottom: calc(var(--navbar-clear) + 18px); transform: translateX(-50%); display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 22px; background: color-mix(in srgb, var(--accent) 78%, #000); color: #fff; font: 600 16px/1 var(--font); }

/* A sheet from the bottom. */
.scrim { position: absolute; inset: 0; z-index: 20; background: rgba(0, 0, 0, 0.5); }
.sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 21; padding: 0 20px calc(16px + var(--navbar-clear)); background: var(--surface); box-shadow: var(--shadow4); }
.sheet .grip { width: 36px; height: 4px; margin: 10px auto 14px; background: var(--text3); }
.sheet .stitle { font: 300 28px/1.1 var(--font); }
.frames { display: flex; gap: 12px; align-items: flex-end; margin-top: 16px; }
.frame { display: flex; flex-direction: column; align-items: center; gap: 8px; font: 400 14px/1.2 var(--font); }
.frame i { display: block; background: url(${BACKDROP}) center / cover; }
.frame.on i { box-shadow: 0 0 0 3px var(--text); }
.srow { display: flex; align-items: center; gap: 12px; min-height: 54px; margin-top: 6px; }
.srow .nm { font: 400 17px/1.2 var(--font); }
.srow .sub { margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.srow .val { margin-left: auto; font: 400 15px/1 var(--font); color: var(--text2); }
.sheetgo { display: flex; justify-content: flex-end; margin-top: 14px; }
.solidblue { display: flex; align-items: center; height: 48px; padding: 0 22px; background: color-mix(in srgb, var(--accent) 78%, #000); color: #fff; font: 600 16px/1 var(--font); }

/* The tools pane (docs/browser.md): from the right edge, in the layer's colour. */
.tpane { position: absolute; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 22; width: 344px; display: flex; flex-direction: column; background: var(--layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.tpane.docked { top: 40px; bottom: 48px; width: 400px; }
.pin { flex: 1; min-height: 0; overflow: hidden; padding: 18px 20px 0; }
.peye { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.ptitle { margin-top: 4px; font: 300 30px/1.1 var(--font); letter-spacing: -0.01em; }
.pcap { margin-top: 6px; font: 400 14px/1.4 var(--font); color: var(--layer-text2); }
.grp { margin: 16px 0 4px; font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.tool { display: flex; align-items: center; gap: 12px; min-height: 46px; box-shadow: 0 -1px 0 var(--layer-quiet); }
.tool .tn { font: 400 17px/1.2 var(--font); }
.tool .tw { margin-left: auto; font: 400 12px/1.2 var(--font); color: var(--layer-text2); text-align: right; }
.tool .tw.asks { color: #f0b860; font-weight: 600; }
.pask { flex: none; padding: 12px 20px 16px; background: var(--layer-quiet); }
.pask .sugg span { display: flex; align-items: center; min-height: 36px; font: 400 15px/1.3 var(--font); }
.pask .askf { display: flex; align-items: center; gap: 10px; height: 48px; margin-top: 8px; padding: 0 14px; background: var(--layer); color: var(--layer-text2); font: 400 16px/1 var(--font); }
.pask .askf svg { color: var(--layer-text); }
.back { display: flex; align-items: center; gap: 6px; font: 400 15px/1 var(--font); color: var(--layer-text2); }
.quote { margin-top: 10px; padding-left: 12px; box-shadow: inset 2px 0 0 var(--layer-text2); font: 400 15px/1.4 var(--font); color: var(--layer-text2); }
.ff { margin-top: 16px; }
.ff .fl { display: flex; justify-content: space-between; font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--layer-text2); }
.ff .fv { display: flex; align-items: center; justify-content: space-between; height: 48px; margin-top: 6px; padding: 0 14px; background: var(--layer-quiet); font: 400 17px/1 var(--font); }
.ff .hint { margin-top: 6px; font: 400 13px/1.35 var(--font); color: var(--layer-text2); }
.pfoot { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 16px; padding: 14px 20px 18px; }
.pfoot .pfnote { margin-right: auto; max-width: 150px; font: 400 13px/1.35 var(--font); color: var(--layer-text2); }
.word { display: flex; align-items: center; min-height: 44px; padding: 0 6px; font: 400 16px/1 var(--font); color: var(--layer-text); }
.solid { display: flex; align-items: center; height: 48px; padding: 0 20px; background: var(--layer-primary); color: var(--on-layer-primary); font: 600 16px/1 var(--font); white-space: nowrap; }
.big { margin-top: 16px; font: 300 26px/1.2 var(--font); }
.rrow { display: grid; grid-template-columns: 58px 1fr; gap: 10px; padding: 10px 0; box-shadow: 0 -1px 0 var(--layer-quiet); font: 400 16px/1.35 var(--font); }
.rrow .k { color: var(--layer-text2); font-variant-numeric: tabular-nums; }
.rrow .who { color: var(--layer-text2); font-size: 13px; }
.rrow s { color: var(--layer-text2); }

/* Carlos's face (the AI canvas's), the app named in its eyebrow. */
.cface { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 30; display: flex; flex-direction: column; padding: 26px 24px 8px; background: var(--ground); color: var(--text); }
.cface.half { top: 380px; box-shadow: var(--shadow4); }
.cf-hi { margin: 10px 0 0 -1px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.cf-lines { display: grid; grid-template-columns: 108px 1fr; gap: 14px 12px; margin: 22px 0 0; align-items: baseline; }
.cf-lines dd { margin: 0; min-width: 0; font: 400 16px/1.4 var(--font); }
.cf-lines dd.pending { color: var(--text2); }
.cf-lines dd.edit { margin: -10px 0; padding: 9px 12px; background: var(--field); box-shadow: inset 0 -2px 0 var(--text); }
.cf-lines dd.redo { color: var(--text2); }
.caret { display: inline-block; width: 2px; height: 19px; margin-left: 1px; vertical-align: -4px; background: var(--text); }
.mine { display: inline-block; margin-left: 8px; padding: 2px 6px; vertical-align: 1px; background: var(--text); color: var(--ground); font: 600 11px/1.2 var(--font); letter-spacing: 0.06em; text-transform: uppercase; }
.redoword { display: block; margin-top: 2px; font: var(--type-caption); color: var(--text2); }
.cface.typing { bottom: 292px; }
.kb { position: absolute; left: 0; right: 0; bottom: 0; z-index: 29; height: 292px; padding: 10px 4px calc(8px + var(--navbar-clear)); background: var(--bar); display: grid; grid-template-rows: repeat(4, 1fr); gap: 7px; }
.kb .kr { display: flex; gap: 4px; }
.kb .kr.in { padding: 0 5%; }
.kb .k { flex: 1; display: grid; place-items: center; background: var(--surface); font: 400 19px/1 var(--font); }
.kb .k.w { flex: 1.5; font-size: 13px; }
.kb .k.sp { flex: 5; font-size: 14px; }
.cf-note { margin: 18px 0 0; font: var(--type-caption); color: var(--text2); }
.cf-level { display: flex; align-items: center; gap: 3px; height: 40px; margin: 18px 0 0; }
.cf-level i { width: 4px; flex: none; background: var(--text); }
.cf-acts { display: flex; align-items: center; justify-content: flex-end; gap: 20px; margin-top: auto; padding: 0 0 6px; }
.cf-act { display: flex; align-items: center; min-height: 44px; padding: 0 10px; font: 400 17px/1 var(--font); color: var(--text); }
.cf-act.commit { height: 48px; padding: 0 22px; background: var(--text); color: var(--ground); font-weight: 600; }

/* Carlos at work: the edge in amber (Night's ground would not show), the strip, the tag. */
.driven { position: absolute; inset: 0; z-index: 25; pointer-events: none; box-shadow: inset 0 0 0 4px #f0a30a; }
.driven.paused { box-shadow: inset 0 0 0 4px var(--text3); }
.strip { position: absolute; left: 0; right: 0; bottom: 0; z-index: 24; padding: 12px 16px calc(10px + var(--navbar-clear)); background: var(--surface); color: var(--text); box-shadow: var(--shadow1); }
.strip .now { margin-top: 4px; font: 300 22px/1.2 var(--font); }
.strip .sub { margin-top: 3px; font: var(--type-caption); color: var(--text2); }
.strip .acts { display: flex; align-items: center; gap: 4px; margin: 10px -8px 0; }
.strip .acts span { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; font: 400 16px/1 var(--font); }
.strip .acts span.commit { margin-left: auto; height: 44px; padding: 0 18px; background: var(--text); color: var(--ground); font-weight: 600; }
.strip .acts span.end { margin-left: auto; }
.tag { position: absolute; z-index: 23; display: flex; align-items: center; gap: 6px; padding: 4px 8px; background: #f0a30a; color: #1c1a17; font: 600 12px/1 var(--font); }

/* The desktop: the editor in a window, the pane docked at its right. */
.desk { position: absolute; inset: 0; background: var(--ground); }
.dtitle { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 0 0 14px; background: var(--bar); font: 400 14px/1 var(--font); }
.dtitle .appm { display: grid; place-items: center; width: 20px; height: 20px; background: var(--crimson); }
.dcap { display: flex; margin-left: auto; align-self: stretch; }
.dcap span { display: grid; place-items: center; width: 46px; }
.dhead { display: flex; align-items: center; gap: 14px; height: 58px; margin-right: 400px; padding: 0 20px; }
.dbody { position: absolute; left: 0; top: 98px; bottom: 48px; right: 400px; }
.dwords { position: absolute; left: 0; top: 0; bottom: 230px; width: 460px; padding: 6px 24px; overflow: hidden; }
.dstage { position: absolute; left: 460px; right: 0; top: 0; bottom: 230px; display: grid; place-items: center; background: #07080c; }
.dstage .stage { width: 190px; height: 338px; }
.dtl { position: absolute; left: 0; right: 0; bottom: 0; height: 230px; padding: 6px 0 0; background: var(--bar); }
.dtl .tl { margin: 0; }
.dbar { position: absolute; left: 0; right: 0; bottom: 0; height: 48px; display: flex; align-items: center; gap: 4px; padding: 0 12px; background: var(--bar); }
.dbar .ti { display: grid; place-items: center; width: 44px; height: 40px; }
.dbar .ti.on { box-shadow: inset 0 -3px 0 var(--text); }
.dbar .clock { margin-left: auto; text-align: right; font: 400 12px/1.3 var(--font); }
`;

const board = (title, tokensCss, body, size = "compact") =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${css}` }).replace('<html lang="en">', `<html lang="en" data-size="${size}">`);

const sb = statusBar();
const nav = navbar();

// The episode.
const stage = (cap = "the markup is plain: a list with one link per item") => `<div class="stage"><div class="win"><div class="dots"><i></i><i></i><i></i></div><div class="navs"><span>For you</span><span>Following</span><span>Popular</span><span>Saved</span></div></div><div class="cap">${cap}</div><div class="cam"></div><div class="code">&lt;<b>nav</b>&gt;<br>&nbsp;&lt;<b>ul</b>&gt;<br>&nbsp;&nbsp;&lt;<b>li</b>&gt;&lt;<b>a</b>&gt;For you&lt;/<b>a</b>&gt;<br>&nbsp;&nbsp;&lt;<b>li</b>&gt;&lt;<b>a</b>&gt;Following&lt;/<b>a</b>&gt;<br><u>a</u> + <u>a</u>::before { inset-block: 0 }</div></div>`;
const head = (sub = "0:48 · 9:16 · saved just now") => `<div class="vhead"><span class="nb">${icon("left", 20)}</span><div class="grow"><div class="pname clip">Dead zones between nav links</div><div class="sub">${sub}</div></div><span class="export">${icon("download", 16)}Export</span></div>`;
const transport = (time = "0:12 / 0:48", { playing = false } = {}) => `<div class="transport"><span class="play">${playing ? ic("pause", 18) : icon("play", 18)}</span><span class="time">${time}</span><span class="sp"></span><span class="nb">${ic("undo", 20)}</span><span class="nb">${ic("redo", 20)}</span></div>`;
const vpiv = (on) => `<div class="vpiv">${["words", "timeline", "layers"].map((p) => `<span class="${p === on ? "on" : ""}">${p}</span>`).join("")}</div>`;
const editorTop = (opt = {}) => `${sb}${head(opt.sub)}<div class="stagewrap">${stage(opt.cap)}</div>${transport(opt.time, opt)}`;

const BEATS = [
  { h: "Hook", t: "0:00–0:04", p: "I can’t believe CSS can do this." },
  { h: "Result", t: "0:04–0:11", p: "Here’s the finished nav. Every link sits in its own box, and the gaps between them are dead." },
  { h: "HTML", t: "0:11–0:19", p: `<span class="filler">um,</span> <span class="filler">so</span> the <span class="atplay">markup</span> is plain: a list with one link per item.` },
  { h: "CSS", t: "0:19–0:41", p: `We add a pseudo-element to every link after the first. inset-block: 0 makes it full height…` },
];
const words = (beats = BEATS) => `<div class="words">${beats.map((b) => `<div class="beat"><span class="h">${b.h}</span><span class="t">${b.t}</span></div><p class="wp">${b.p}</p>`).join("")}</div>`;

const wave = (n, seed = 3) => Array.from({ length: n }, (_, i) => `<i style="height:${4 + ((i * 7 + seed * 5) % 13)}px"></i>`).join("");
const clip = (label, w, color, { on = false, carlos = false, gone = "" } = {}) => `<div class="tclip${on ? " on" : ""}${carlos ? " carlos" : ""}" style="width:${w}px;background:${color}"><span>${label}</span>${gone}<span class="wave">${wave(Math.floor(w / 6), w)}</span></div>`;
// The timeline at 22.5 px a second, scrolled to where the work is; `mark` hatches what Carlos is changing.
const PX = 22.5;
const timeline = ({ sel = "", mark = "", carlos = false, ducked = false, playhead = 150, scroll = 0, tag = null, pills = true } = {}) => {
  const m = carlos ? "fillers" : mark;
  const bars = Array.from({ length: 170 }, (_, i) => {
    const speaking = Math.floor(i / 9) % 4 !== 3;
    const h = ducked ? (speaking ? 3 + (i % 4) : 9 + ((i * 5) % 9)) : 6 + ((i * 5) % 14);
    return `<i style="height:${h}px"></i>`;
  }).join("");
  return `<div class="tl${pills ? "" : " compact"}"><div class="tlin" style="transform:translateX(-${scroll}px)"><div class="ruler">${Array.from({ length: 12 }, (_, i) => `<span>0:${String(i * 4).padStart(2, "0")}</span>`).join("")}</div><div class="track">${clip("Hook", 87, "#7a4a12")}${clip("Result", 154, "#6a5114", { on: sel === "result" })}${clip("HTML", 177, "#2a4f6e", { carlos: m === "fillers", gone: m === "fillers" ? `<span class="gone" style="left:0;width:25px"></span>` : "" })}${clip("CSS", 492, "#3a3f8a", { carlos: m === "pauses", gone: m === "pauses" ? `<span class="gone" style="left:0;width:18px"></span>` : "" })}${clip("Result", 154, "#5a3d6e")}</div>${sel === "result" ? `<span class="handle" style="left:90px;top:24px;height:56px"></span><span class="handle" style="left:${90 + 154 - 8}px;top:24px;height:56px"></span>` : ""}${pills ? "" : "<!--"}<div class="pills"><span>I can’t believe CSS can do this</span><span>Here’s the finished nav</span><span>Every link sits in its own box</span><span>the markup is plain</span><span>We add a pseudo-element to every link</span><span>inset-block: 0 makes it full height</span><span>Dead zones: zero of 272 pixels</span></div>${pills ? "" : "-->"}<div class="bed${ducked ? " ducked" : ""}${m === "music" ? " carlos" : ""}">${icon("music", 14)}Night Lines · CC BY 4.0${ducked ? " · −12 dB under your voice" : ""}<span class="wv">${bars}</span></div>${tag === null ? "" : `<span class="tag" style="left:${tag[0]}px;top:${tag[1]}px">${icon("navMustache", 14)}Carlos</span>`}<span class="playhead" style="left:${playhead}px"></span></div></div>`;
};

const cmdbar = (items) => `<div class="cmdbar">${items.map(([i, t]) => `<span><i>${ic(i, 18)}</i>${t}</span>`).join("")}</div>`;

// The tools pane, grouped as docs/video-tools.md lists them.
const VIDEO_TOOLS = [
  ["Read", [["Read the transcript", "Reads only"], ["Find a moment", "Reads only"], ["What changed", "Reads only"]]],
  ["Edit", [["Remove filler words", "Can be undone"], ["Tighten pauses", "Can be undone"], ["Cut words or a span", "Can be undone"], ["Split, trim, move", "Can be undone"], ["Music under the voice", "Can be undone"], ["Captions' style", "Can be undone"], ["Reframe", "Can be undone"]]],
  ["Finish", [["Export to Videos", "Writes a file"], ["Send to Posts as a draft", "Nothing is published"], ["Delete the project", "Asks you first", true]]],
];
const toolGroups = (groups) => groups.map(([g, items]) => `<div class="grp">${g}</div>${items.map(([t, w, asks]) => `<div class="tool"><span class="tn">${t}</span><span class="tw${asks ? " asks" : ""}">${w}</span></div>`).join("")}`).join("");
const askBox = (suggestions, who) => `<div class="pask"><div class="sugg">${suggestions.map((s) => `<span>${s}</span>`).join("")}</div><div class="askf">${icon("navMustache", 22)}<span>Ask Carlos about ${who}</span></div></div>`;
const tpane = (inner, { docked = false, foot = "" } = {}) => `<div class="tpane${docked ? " docked" : ""}"><div class="pin">${inner}</div>${foot}</div>`;
const videoPaneInner = `<div class="peye">Tools</div><div class="ptitle">Video</div><div class="pcap">carlOS's own app · this project, 0:48 · every edit can be undone</div>${toolGroups(VIDEO_TOOLS)}`;
const videoAsk = askBox(["Cut the ums and tighten the pauses", "Make it under 45 seconds"], "this video");

// Carlos.
const level = () => `<div class="cf-level">${[10, 20, 30, 40, 32, 20, 38, 40, 36, 22, 30, 40, 26, 14, 34, 40, 28, 16, 24, 36, 22, 12].map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;
// A line of the face: `pending` dims it, `edit` makes it a field with the caret (Correcting him,
// design/browser), `redo` marks a step redone after an edit, `yours` a line the person corrected.
const cfLines = (rows) => `<dl class="cf-lines">${rows.map(([k, v, o = {}]) => {
  const cls = [o.pending ? "pending" : "", o.edit ? "edit" : "", o.redo ? "redo" : ""].filter(Boolean).join(" ");
  const tail = o.edit ? '<span class="caret"></span>' : o.yours ? '<span class="mine">you</span>' : o.redo ? '<span class="redoword">redone after your change</span>' : "";
  return `<dt class="eyebrow">${k}</dt><dd${cls ? ` class="${cls}"` : ""}>${v}${tail}</dd>`;
}).join("")}</dl>`;
const keyboard = `<div class="kb">${["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r, i) => `<div class="kr${i === 1 ? " in" : ""}">${i === 2 ? '<span class="k w">shift</span>' : ""}${[...r].map((k) => `<span class="k">${k}</span>`).join("")}${i === 2 ? '<span class="k w">del</span>' : ""}</div>`).join("")}<div class="kr"><span class="k w">?123</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k w">done</span></div></div>`;
const acts = (items) => `<div class="cf-acts">${items.map(([l, o = {}]) => `<span class="cf-act${o.commit ? " commit" : ""}">${l}</span>`).join("")}</div>`;
const face = ({ title, body = "", foot = "", cls = "" }) => `<div class="cface${cls ? ` ${cls}` : ""}"><div><div class="eyebrow">Carlos · Video</div><div class="cf-hi">${title}</div>${body}</div>${foot}</div>`;
const strip = ({ now, sub, actions }) => `<div class="strip"><div class="eyebrow">Carlos · Video · Dead zones between nav links</div><div class="now">${now}</div><div class="sub">${sub}</div><div class="acts">${actions}</div></div>`;
const sAct = (i, text, cls = "") => `<span class="${cls}">${i ? ic(i, 18) : ""}${text}</span>`;

// ---- The boards ----------------------------------------------------------------------------------

const projectsBoard = `<div class="phone">${sb}<div class="pivots"><span class="on">projects</span><span>templates</span></div>${[
  ["Dead zones between nav links", "0:48 · 9:16 · edited 14:20", BACKDROP, ["5 beats", "captions", "music"]],
  ["Container queries in 60 s", "0:57 · 9:16 · yesterday", "../assets/wallpapers/aurora-hills.jpg", ["6 beats", "captions"]],
  ["Studio tour", "2:14 · 16:9 · 12 Dec", "../assets/wallpapers/dunes-mist.jpg", ["exported"]],
].map(([n, s, img, chips]) => `<div class="prow"><span class="post" style="background-image:url(${img})"></span><div class="grow"><div class="nm">${n}</div><div class="sub">${s}</div><div class="chips">${chips.join(" · ")}</div></div></div>`).join("")}<span class="newbtn">${icon("plus", 18)}New video</span>${nav}</div>`;

const wordsBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}${nav}</div>`;
const wordsSelBoard = `<div class="phone">${editorTop({ time: "0:11 / 0:48" })}${vpiv("words")}${words(BEATS.map((b) => (b.h === "HTML" ? { ...b, p: `<span class="sel"><span class="filler">um,</span> <span class="filler">so</span></span> the markup is plain: a list with one link per item.` } : b)))}${cmdbar([["scissors", "Cut"], ["captions", "Caption"], ["find", "Find"], ["more", "More"]])}${nav}</div>`;
const timelineBoard = `<div class="phone">${editorTop({ time: "0:06 / 0:48" })}${vpiv("timeline")}${timeline({ sel: "result", playhead: 150 })}${cmdbar([["split", "Split"], ["trim", "Trim"], ["move", "Move"], ["trash", "Delete"]])}${nav}</div>`;
const layersBoard = `<div class="phone">${editorTop()}${vpiv("layers")}<div style="margin-top:8px">${[
  ["Screen · Hook", "#7a4a12", "0:00–0:30"], ["Browser window", "#1f6f6c", "whole"], ["Captions", "#3b2a5c", "from the words"],
].map(([n, c, m]) => `<div class="lyr"><span class="sw" style="background:${c}"></span><span class="nm">${n}</span><span class="meta">${m}</span></div>`).join("")}<div class="lyr on"><span class="sw" style="background:#8a2f5c"></span><span class="nm">Camera · front</span><span class="meta">round square</span></div><div class="insp"><span><small>x</small>214</span><span><small>y</small>612</span><span><small>w</small>268</span><span><small>h</small>268</span></div><div class="lyr"><span class="sw" style="background:#123b3a"></span><span class="nm">Night Lines</span><span class="meta">−12 dB under voice</span></div></div>${nav}</div>`;
const exportBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}<div class="scrim"></div><div class="sheet"><div class="grip"></div><div class="stitle">Export</div><div class="frames">${[["9:16", 54, 96, true], ["1:1", 76, 76], ["16:9", 112, 63]].map(([n, w, h, on]) => `<div class="frame${on ? " on" : ""}"><i style="width:${w}px;height:${h}px"></i>${n}</div>`).join("")}</div><div class="srow"><div class="grow"><div class="nm">Quality</div><div class="sub">1080 × 1920 · about 38 MB</div></div><span class="val">High</span></div><div class="srow"><div class="grow"><div class="nm">Where</div><div class="sub">Videos, and a draft in Posts</div></div><span class="val">Change</span></div><div class="sheetgo"><span class="solidblue">Export 9:16</span></div></div>${nav}</div>`;

// The tools pane.
const paneBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}<div class="scrim" style="z-index:21"></div>${tpane(videoPaneInner, { foot: videoAsk })}${nav}</div>`;
const runBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}<div class="scrim" style="z-index:21"></div>${tpane(`<div class="back">${icon("left", 16)}Video</div><div class="ptitle" style="margin-top:14px">Tighten pauses</div><div class="quote">Shorten every pause longer than a length to a kept length.</div><div class="ff"><div class="fl"><span>Pauses longer than</span><span>Required</span></div><div class="fv">0.6 s</div><div class="hint">This video has 3 of them, 2.9 s in all</div></div><div class="ff"><div class="fl"><span>Keep</span><span>Required</span></div><div class="fv">0.25 s</div></div><div class="ff"><div class="fl"><span>Where</span><span>Optional</span></div><div class="fv">The whole video${icon("down", 18)}</div></div>`, { foot: `<div class="pfoot"><span class="pfnote">Changes this project. Undo puts it back.</span><span class="solid">Tighten</span></div>` })}${nav}</div>`;
const doneBoard = `<div class="phone">${editorTop({ sub: "0:46 · 9:16 · saved just now", time: "0:00 / 0:46" })}${vpiv("timeline")}${timeline({ playhead: 16 })}<div class="scrim" style="z-index:21"></div>${tpane(`<div class="back">${icon("left", 16)}Video</div><div class="ptitle" style="margin-top:14px">3 pauses tightened</div><div class="pcap">0:48 → 0:46 · 1.9 s shorter</div><div style="margin-top:14px">${[["0:10", "after “…between them are dead.”", "0.9 s → 0.25 s"], ["0:19", "before “We add a pseudo-element”", "0.8 s → 0.25 s"], ["0:40", "before “Dead zones: zero…”", "1.2 s → 0.25 s"]].map(([k, v, d]) => `<div class="rrow"><span class="k">${k}</span><span>${v}<br><span class="who">${d}</span></span></div>`).join("")}</div>`, { foot: `<div class="pfoot"><span class="word">Undo</span><span class="solid">Play from 0:08</span></div>` })}${nav}</div>`;
const findBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}<div class="scrim" style="z-index:21"></div>${tpane(`<div class="back">${icon("left", 16)}Video</div><div class="ptitle" style="margin-top:14px">Find a moment</div><div class="ff"><div class="fl"><span>Words</span><span>Required</span></div><div class="fv">pseudo-element</div></div><div class="big">2 moments</div>${[["0:19", "CSS", "We add a <b>pseudo-element</b> to every link after the first."], ["0:46", "Result", "Same markup, same gap, one <b>pseudo-element</b>."]].map(([k, b, t]) => `<div class="rrow"><span class="k">${k}</span><span>${t}<br><span class="who">${b}</span></span></div>`).join("")}`, { foot: `<div class="pfoot"><span class="word">Close</span><span class="solid">Go to 0:19</span></div>` })}${nav}</div>`;
const changesBoard = `<div class="phone">${editorTop({ sub: "0:45 · 9:16 · saved just now", time: "0:00 / 0:45" })}${vpiv("words")}${words()}<div class="scrim" style="z-index:21"></div>${tpane(`<div class="back">${icon("left", 16)}Video</div><div class="ptitle" style="margin-top:14px">What changed</div><div class="pcap">This project's history, newest first. Each step undoes alone.</div><div style="margin-top:14px">${[
  ["14:32", "Music under the voice", "Carlos · Night Lines −12 dB while you speak"],
  ["14:31", "Trimmed Result's end", "You · 0:46 → 0:45"],
  ["14:31", "Tightened 3 pauses", "Carlos · 0:47 → 0:46"],
  ["14:30", "Removed 2 filler words", "Carlos · 0:48 → 0:47"],
].map(([k, v, w]) => `<div class="rrow"><span class="k">${k}</span><span>${v}<br><span class="who">${w}</span></span></div>`).join("")}</div>`, { foot: `<div class="pfoot"><span class="word">Undo Carlos's 3</span><span class="solid">Close</span></div>` })}${nav}</div>`;

// Carlos edits.
const askBoard = `<div class="phone">${editorTop()}${vpiv("words")}${words()}${face({ title: "Listening", cls: "half", body: `${level()}${cfLines([["This video", "Dead zones between nav links · 0:48 · 5 beats"], ["It has", "2 filler words, 3 long pauses, music at full volume"]])}` })}${nav}</div>`;
const editing = (sub, time, cap) => editorTop({ sub: `${sub} · 9:16 · Carlos is editing`, time, cap });
const workActs = `${sAct("pause", "Pause")}${sAct("hand", "Take over")}${sAct("stop", "Stop", "end")}`;
const fillersBoard = `<div class="phone">${editing("0:48", "0:11 / 0:48", "um, so the markup is plain: a list with one link per item")}${vpiv("words")}${words(BEATS.slice(2).map((b) => (b.h === "HTML" ? { ...b, p: `<span class="carlosmark">um, so</span><span class="tagin">${icon("navMustache", 12)}Carlos</span> the markup is plain: a list with one link per item.` } : b)))}<div class="driven"></div>${strip({ now: "Removing “um” and “so” at 0:11", sub: "Step 1 of 3 · then the pauses, then the music", actions: workActs })}${nav}</div>`;
const workingBoard = `<div class="phone">${editing("0:47", "0:19 / 0:47", "We add a pseudo-element to every link")}${vpiv("timeline")}${timeline({ mark: "pauses", scroll: 300, playhead: 427, tag: [396, -2] })}<div class="driven"></div>${strip({ now: "Tightening the pause at 0:19", sub: "Step 2 of 3 · 0.8 s → 0.25 s · two more pauses, then the music", actions: workActs })}${nav}</div>`;
const musicBoard = `<div class="phone">${editing("0:45", "0:41 / 0:45", "Dead zones: zero of 272 pixels")}${vpiv("timeline")}${timeline({ mark: "music", ducked: true, scroll: 620, playhead: 922, tag: [870, 54], pills: false })}<div class="driven"></div>${strip({ now: "Music under your voice", sub: "Step 3 of 3 · −12 dB while you speak, up between sentences", actions: workActs })}${nav}</div>`;
const pausedBoard = `<div class="phone">${editorTop({ sub: "0:46 · 9:16 · Carlos paused", time: "0:11 / 0:46", playing: true, cap: "the markup is plain: a list with one link per item" })}${vpiv("words")}${words(BEATS.slice(2).map((b) => (b.h === "HTML" ? { ...b, p: `<span class="cut">um, so</span> the markup is plain: a list with one link per item.` } : b)))}<div class="driven paused"></div>${strip({ now: "Paused: you're watching the cut", sub: "After step 2 · 0:48 → 0:46. Hold the mustache to tell him something.", actions: `${sAct("hand", "Take over")}${sAct("stop", "Stop")}${sAct("", "Continue", "commit")}` })}${nav}</div>`;
const takeoverBoard = `<div class="phone">${editorTop({ sub: "0:46 · 9:16 · Carlos waits", time: "0:06 / 0:46" })}${vpiv("timeline")}<div style="position:relative">${timeline({ sel: "result", playhead: 150 })}<span class="finger" style="position:absolute;left:228px;top:40px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.2);box-shadow:0 0 0 1px rgba(255,255,255,0.5)"></span></div><div class="driven paused"></div>${strip({ now: "You have the editor", sub: "Trimming Result's end. Continue, and Carlos reads what you changed.", actions: `${sAct("stop", "Stop")}${sAct("", "Continue", "commit")}` })}${nav}</div>`;
const editDoneBoard = `<div class="phone">${editorTop({ sub: "0:45 · 9:16 · saved just now", time: "0:00 / 0:45", cap: "I can’t believe CSS can do this." })}${vpiv("words")}${words(BEATS.map((b) => (b.h === "HTML" ? { ...b, p: `<span class="cut">um, so</span> the markup is plain: a list with one link per item.` } : b)))}${face({ title: "0:48 → 0:45", cls: "low", body: cfLines([["Removed", "“um”, “so” at 0:11"], ["Tightened", "3 pauses, 2.9 s → 0.75 s"], ["You trimmed", "Result's end, 0.6 s"], ["Music", "−12 dB while you speak"]]), foot: acts([["Undo all"], ["Keep", { commit: true }]]) })}${nav}</div>`;
const undoneBoard = `<div class="phone">${editorTop()}${face({ title: "Back to 0:48", body: `${cfLines([["Undone", "Carlos's 3 changes"], ["Kept", "your trim of Result, and your cut at 0:39"]])}<div class="cf-note">Undo all takes back only what Carlos did in this task. Redo brings it back.</div>`, foot: acts([["Redo"]]) })}${nav}</div>`;
const deleteBoard = `<div class="phone">${sb}<div class="pivots"><span class="on">projects</span><span>templates</span></div>${face({ title: "Delete “Studio tour”?", body: `${cfLines([["You said", "“delete the old studio tour”"], ["Project", "Studio tour · 2:14 · 16:9"], ["Kept", "its export in Videos, 12 Dec"]])}<div class="cf-note">Deleting can't be undone. The exported video stays in Videos.</div>`, foot: acts([["Cancel"], ["Delete", { commit: true }]]) })}${nav}</div>`;

const correctBoard = `<div class="phone">${editorTop({ sub: "0:45 · 9:16 · saved just now", time: "0:00 / 0:45" })}${face({ title: "0:48 → 0:45", cls: "typing", body: cfLines([["Removed", "“um”, “so” at 0:11"], ["Tightened", "3 pauses, each to 0.4 s", { edit: true }], ["You trimmed", "Result's end, 0.6 s"], ["Music", "−12 dB while you speak"]]), foot: acts([["Cancel"], ["Redo this step", { commit: true }]]) })}${keyboard}${navbar({ keyboard: true })}</div>`;

// The desktop.
const dtaskbar = `<div class="dbar"><span class="ti">${icon("navMustache", 26)}</span><span class="ti">${icon("globe", 22)}</span><span class="ti on">${icon("play", 20)}</span><span class="ti">${icon("folder", 22)}</span><span class="clock">14:31<br>16/12/2026</span></div>`;
const desktopBoard = (carlos) => `<div class="desk"><div class="dtitle"><span class="appm">${icon("play", 12)}</span>Video<div class="dcap"><span>${ic("min", 14)}</span><span>${icon("x", 14)}</span></div></div><div class="dhead"><div class="grow"><div style="font:300 22px/1.2 var(--font)">Dead zones between nav links</div><div class="caption">${carlos ? "0:45 · 9:16 · Carlos is editing" : "0:48 · 9:16 · saved just now"}</div></div><span class="export">${icon("download", 16)}Export</span></div><div class="dbody"><div class="dwords">${words(BEATS.map((b) => (b.h === "HTML" ? { ...b, p: `<span class="${carlos ? "carlosmark" : "cut"}">um, so</span> the markup is plain: a list with one link per item.` } : b)))}</div><div class="dstage">${stage()}</div><div class="dtl">${timeline({ carlos, playhead: 365 })}</div>${carlos ? `<div class="driven"></div>` : ""}</div>${tpane(carlos ? `<div class="peye">Carlos is working</div><div class="ptitle">Step 2 of 3</div><div class="pcap">Tightening pauses longer than 0.6 s</div><div style="margin-top:14px">${[["Done", "Removed “um”, “so” at 0:11"], ["Now", "Pause at 0:19, 0.8 s → 0.25 s"], ["Next", "Music under the voice"]].map(([k, v]) => `<div class="rrow"><span class="k">${k}</span><span>${v}</span></div>`).join("")}</div>` : videoPaneInner, { docked: true, foot: carlos ? `<div class="pfoot"><span class="word">${ic("pause", 16)}&nbsp;Pause</span><span class="word">${ic("hand", 16)}&nbsp;Take over</span><span class="solid">Stop</span></div>` : videoAsk })}${dtaskbar}</div>`;

export default (tokensCss) => {
  const B = (file, title, body, note, size) => ({ file, title, w: size?.w ?? W, h: size?.h ?? H, note, html: board(title, tokensCss, body, size ? "expanded" : "compact") });
  const D = { w: DW, h: DH };
  return {
    title: "carlOS · Video, its tools, and Carlos editing",
    bands: [
      { title: "Video on a phone", date: "Dec 16", note: "The desktop's editor at 390 px: the stage in the project's frame at the top, the transport under it (play, the time, undo and redo, so an edit is never one tap from lost), then three pivots for the three ways to edit: words, where the transcript is the cut and the captions; timeline, the beats as chunky clips with the captions as pills and the music bed; layers, each layer with its inspector. Export is the one blue block in the head. A selection swaps in the command bar above the phone's bar with what acts on it. Night, as the desktop draws it: a video is judged on a neutral dark.", boards: [
        B("Projects.dc.html", "The projects", projectsBoard, "Projects and templates as pivots; each project its poster in its frame, its name, length, format and when it was edited, and what it holds. New video is the blue block; Record screen and templates are under it."),
        B("Words.dc.html", "Editing the words", wordsBoard, "The transcript in beats, each with its times. Filler words are underlined dotted, so they can be seen before anyone removes them; the word under the playhead is underlined in blue."),
        B("WordsSelected.dc.html", "Words selected: cut them", wordsSelBoard, "Selecting “um, so” swaps in the command bar: Cut (the words and their video), Caption (how these words show), Find, More. A cut word stays in the text struck through, so it can be brought back."),
        B("Timeline.dc.html", "The timeline: a clip selected", timelineBoard, "The beats as chunky clips in their colours, each with its sound; the captions as pills under them, the music bed last. Result is selected: its two handles trim it, and the bar offers Split, Trim, Move and Delete."),
        B("Layers.dc.html", "Layers, with the inspector", layersBoard, "Each layer with its colour and what it covers; the selected one opens its inspector in place (position and size here). The music's line says it is ducked under the voice."),
        B("Export.dc.html", "Export", exportBoard, "Export as a sheet: the three frames drawn at their shapes, the chosen one framed; the quality with its size; where it goes (Videos, and a draft in Posts, which publishes nothing). The button says the frame."),
      ] },
      { title: "Its tools", date: "Dec 16", note: "Video's edits as WebMCP tools (docs/video-tools.md), in the tools pane every app opens from the right edge (design/browser). Grouped by what they do: Read, Edit, Finish. Every edit changes only this project and is a step in its history, so the pane says Can be undone, and as carlOS's own app it runs without asking; only Delete asks first. A tool run by hand answers in the person's terms (the length before and after, where each change was) with Undo beside it, and What changed lists every step, by the person or by Carlos.", boards: [
        B("Pane.dc.html", "Video's tools", paneBoard, "Video, carlOS's own app, this project, and the promise that every edit can be undone. Three groups: Read (the transcript, find a moment, what changed), Edit (seven), Finish (export, send to Posts as a draft, delete, which asks first, in amber). Ask Carlos at the foot with two suggestions made from this video."),
        B("Run.dc.html", "Tighten pauses, by hand", runBoard, "The tool's form from its schema: pauses longer than (with a hint from this video: 3 of them, 2.9 s), how much to keep, and where (the whole video, or a beat). The line by Tighten says it changes this project and Undo puts it back."),
        B("Tightened.dc.html", "Its answer, with Undo", doneBoard, "The answer: 3 pauses tightened, 0:48 → 0:46, each with its time, the words it sits between, and the pause before and after. Undo is a word beside it; Play from 0:08 lets the person hear the first one at once."),
        B("Find.dc.html", "Find a moment", findBoard, "Find a moment by its words: two matches, each with its time, its beat and its sentence, the words found in bold. Go to 0:19 moves the playhead there."),
        B("Changes.dc.html", "What changed", changesBoard, "The project's history, newest first: each step, when, who made it and what it did. Each undoes alone; Undo Carlos's 3 takes back only what Carlos did in his last task."),
      ] },
      { title: "Carlos edits", date: "Dec 16", note: "Holding the mustache over Video gives Carlos the open project: its length, its beats, what could be tightened. He edits through the tools while the person watches, as in the Browser canvas: the screen's edge in amber (Night's ground would not show), the strip saying what he is doing and where in the video, and the span he is changing marked in amber on the timeline and in the words, with his tag. Pause lets the person play the cut as it stands; Take over gives them the editor; at the end the face lists every change, who made it and the length before and after, with Undo all beside Keep. Deleting a project is the one thing that asks.", boards: [
        B("Ask.dc.html", "1 · Hold the mustache over a video", askBoard, "Half risen over the editor, listening, with what Carlos sees: the project, its length and beats, and what it has that he could change (two filler words, three long pauses, music at full volume). The video stays in view above."),
        B("Fillers.dc.html", "2 · Step 1: the filler words, in the words", fillersBoard, "Step 1 of 3 in the words view, where the change is: “um, so” marked in amber with his tag, the caption on the video showing the same words. The edge is amber; the strip says what comes next."),
        B("Working.dc.html", "3 · Step 2: a pause, on the timeline", workingBoard, "Step 2 moves to the timeline, scrolled to 0:19: the pause at the start of CSS hatched in amber, the clip framed, his tag above it, the playhead on it. The video is already 0:47."),
        B("Paused.dc.html", "4 · Paused: play the cut", pausedBoard, "Paused after step 2, the video already 0:46. The person plays the cut as it stands, the removed words struck in the transcript. The edge dims; Continue is the solid block."),
        B("TakeOver.dc.html", "5 · You have the editor", takeoverBoard, "Take over: the person drags Result's end handle. The strip says Carlos waits and will read the change, so the end of the task names it."),
        B("Music.dc.html", "6 · Step 3: the music under the voice", musicBoard, "After Continue, step 3 on the timeline at 0:41: the music bed framed in amber, its wave lowered where the person speaks and back up between sentences. The person's own trim is named at the end, read when they gave the editor back."),
        B("EditDone.dc.html", "7 · Done: 0:48 → 0:45", editDoneBoard, "The end, low on the screen so the video stays in view: the result in the person's terms, the length before and after, each change on its line with the person's own trim among them. Undo all takes back Carlos's steps of this task only; Keep is the solid block."),
        B("Correct.dc.html", "Correcting one step", correctBoard, "Any line of the end can be edited (Correcting him, design/browser): the person changes Tightened to keep 0.4 s, and Redo this step redoes only that step from the history; the other changes stay as they are, and the line keeps a YOU mark."),
        B("Undone.dc.html", "Undo all", undoneBoard, "After Undo all: back to 0:48, Carlos's three changes undone, the person's own trim and cut kept. Redo brings them back."),
        B("Delete.dc.html", "The one thing that asks: delete", deleteBoard, "Deleting a project can't be undone, so it is the one tool that asks, in Carlos's confirmation: the project, what is kept (its export in Videos), and Delete as the solid block."),
      ] },
      { title: "On the desktop", date: "Dec 16", note: "The desktop's editor (desktop canvas, Studio and editor) with the tools pane docked at its right. While Carlos works, the pane becomes his steps: what is done, what he is doing now, what is next, with Pause, Take over and Stop at its foot, so the person can watch the words, the stage and the timeline change beside it.", boards: [
        B("Desktop.dc.html", "The pane docked in the editor", desktopBoard(false), "The words at the left, the stage in the middle, the timeline under both, the tools pane docked at the right with Ask Carlos at its foot.", D),
        B("DesktopWorking.dc.html", "Carlos editing on the desktop", desktopBoard(true), "The pane is Carlos's steps while he works; the words he is cutting are marked in amber, the spans hatched on the timeline, the window's edge amber.", D),
      ] },
    ],
  };
};
