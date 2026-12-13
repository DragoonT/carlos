// The AI canvas: Carlos, the assistant asked by holding the mustache. Drawn in carlOS's Mustache look
// (the Cobalt theme): the home's ground and cream ink, the date's eyebrow, a light headline, lines in
// the two-column grammar. Carlos is a face of its own that rises from the bar over whatever is in
// front, not a dark sheet. The Mustache home, lock and PIN of the mobile canvas sit underneath as
// whole boards.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss, toggle } from "../system/kit.mjs";
import { statusBar, navbar } from "../system/tags.mjs";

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

/* Carlos's face: the home's ground and ink above the bar, the status bar and the bar left alone. */
.cface { position: absolute; left: 0; right: 0; top: var(--statusbar); bottom: var(--navbar-clear); z-index: 20; display: flex; flex-direction: column; overflow: hidden; padding: 26px 24px 8px; background: var(--ground); color: var(--text); }
.cface.half { top: 300px; }
.cface.leaving { top: 380px; padding-top: 20px; }
/* Partly risen, the face floats over the home: its top edge carries the sheet's shadow. */
.cface.half, .cface.leaving { box-shadow: var(--shadow4); }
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

/* Typing: the face above the keyboard, a field in it, Send the solid block. */
.cface.typing { bottom: 320px; }
.cf-input { display: block; width: 100%; margin: 24px 0 0; height: 48px; padding: 0 16px; border: 0; background: var(--field); color: var(--text); font: 400 18px/1 var(--font); outline: none; }
.cf-input::placeholder { color: var(--text2); }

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

/* Off: a small line over the bar on the hold, and nothing else. */
.offnote { position: absolute; left: 24px; right: 24px; bottom: 64px; z-index: 25; padding: 10px 14px; background: var(--surface); color: var(--text); font: var(--type-body); box-shadow: var(--shadow1); }
.offword { font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
`;

const board = (title, tokensCss, body) =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${css}` }).replace('<html lang="en">', '<html lang="en" data-size="compact">');

// The real screen underneath, from the mobile canvas.
const bg = (file) => `<div class="bg"><iframe src="../mobile/${file}.dc.html" scrolling="no" tabindex="-1"></iframe></div>`;
const homeBg = () => bg("HomeMustache");
const lockBg = () => bg("LockMustache");
const appBg = () => bg("Conversation");

const micDot = `<span class="micdot"></span>`;
const fingerAt = (style) => `<span class="finger" style="${style}"></span>`;
const thumb = `<span class="cf-thumb"></span>`;

const level = () => `<div class="cf-level">${[10, 20, 30, 44, 32, 20, 38, 48, 36, 22, 30, 42, 26, 14, 34, 46, 28, 16, 24, 36, 22, 12].map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;

// A line in the home's grammar: the label in the eyebrow, the text in the ink; `pending` dims it.
const cfLine = ([k, v, opt = {}]) => `<dt class="eyebrow">${k}</dt><dd${opt.pending ? ' class="pending"' : ""}>${v}${opt.thumb ? thumb : ""}</dd>`;
const cfLines = (rows) => `<dl class="cf-lines">${rows.map(cfLine).join("")}</dl>`;
const note = (text) => `<div class="cf-note">${text}</div>`;

const actions = (items) => `<div class="cf-acts">${items.map(([label, opt = {}]) => `<button type="button" class="cf-act${opt.commit ? " commit" : ""}${opt.dim ? " dim" : ""}">${label}</button>`).join("")}</div>`;

// Carlos's face over whatever is in front. The status bar and the bar are the screen's own.
const face = ({ title, body = "", foot = "", cls = "" }) =>
  `<div class="cface${cls ? ` ${cls}` : ""}"><div class="cf-in"><div class="eyebrow">Carlos</div><div class="cf-hi">${title}</div>${body}</div>${foot}</div>`;

// Asking.
const holdBoard = `${homeBg()}<div class="holdline"></div>${fingerAt("left:calc(50% - 40px);bottom:18px;width:44px;height:44px")}`;
const listeningBoard = `${homeBg()}${micDot}${face({ title: "Listening", body: `${level()}${cfLines([["Let go", "to send"], ["Slide away", "to cancel"]])}` })}${fingerAt("left:calc(50% - 40px);bottom:18px;width:44px;height:44px")}`;
const cancelBoard = `${homeBg()}${face({ title: "Cancelled", cls: "leaving", body: cfLines([["Nothing", "was sent"]]) })}${fingerAt("left:316px;top:336px;width:44px;height:44px")}`;
const overAppBoard = `${appBg()}${face({ title: "Listening", cls: "half", body: level() })}`;

// Doing.
const heardBoard = `${homeBg()}${face({ title: "Setting the alarm", body: cfLines([["You said", "“set an alarm for seven tomorrow”"], ["Alarm", "7:00 · tomorrow", { pending: true }]]) })}`;
const doneBoard = `${homeBg()}${face({ title: "Alarm set for 7:00 tomorrow", body: cfLines([["You said", "“set an alarm for seven tomorrow”"], ["Alarm", "7:00 · tomorrow"]]), foot: actions([["Undo"]]) })}`;
const confirmBoard = `${homeBg()}${face({ title: "Text Ana?", body: `${cfLines([["You said", "“text Ana I'm running late”"], ["To", "Ana"], ["Message", "I'm running late"]])}${note("Nothing is sent until you tap Send.")}`, foot: actions([["Change"], ["Send", { commit: true }]]) })}`;
const stepsBoard = `${homeBg()}${face({ title: "Send Ana the photo", body: cfLines([["You said", "“send Ana the photo from Sunday's run”"], ["Found", "the photo · Sunday 09:12", { thumb: true }], ["To", "Ana"], ["Message", "“from Sunday”"], ["Send", "waiting for you", { pending: true }]]), foot: actions([["Cancel"], ["Send", { commit: true }]]) })}`;
const sentBoard = `${homeBg()}${face({ title: "Message sent to Ana", body: cfLines([["To", "Ana"], ["Message", "I'm running late"]]) })}`;

// Where it answered.
const fromMacBoard = `${homeBg()}${face({ title: "Casa do Feijão, two streets away", body: cfLines([["You asked", "“where can I eat vegetarian near here tonight”"], ["Found", "Vegetarian · open until 23:00 · 6 min walk"], ["Answered by", "Claude on Studio, your Mac"]]) })}`;
const cantHereBoard = `${homeBg()}${face({ title: "I can't do that on the phone", body: cfLines([["You said", "“book a table at the Italian place for two”"], ["On the phone", "The site's booking needs a browser it doesn't have."]]), foot: actions([["Ask on your Mac"]]) })}`;
const nothingBoard = `${homeBg()}${face({ title: "Studio isn't reachable", body: cfLines([["You said", "“book a table at the Italian place for two”"], ["Your Mac", "Studio · not reachable"]]) })}`;

// Behind the lock.
const lockAlarmBoard = `${lockBg()}<div class="locknote"><div class="cf-hi" style="font-size:24px">Timer for 10 minutes</div>${cfLines([["Started", "without unlocking"], ["Timer", "9:58 left"]])}</div>`;
const lockOtherVoiceBoard = `${lockBg()}<div class="locknote"><div class="cf-hi" style="font-size:24px">Unlock to ask</div>${cfLines([["Voice", "not yours"]])}</div>`;

const mustache = (w) => `<svg class="mu-mark" viewBox="6 76 244 102" width="${w}" aria-hidden="true" style="display:block;fill:currentColor"><path d="M128 114 C136 104 146 101 156 102 C170 104 182 116 195 127 C205 135 217 133 223 124 C229 114 228 99 217 93 C209 89 199 90 192 96 C199 84 214 79 228 83 C242 88 247 106 243 124 C239 146 224 161 200 168 C180 174 160 175 146 172 C138 170 132 165 128 158 Z M 128 114 C 120 104 110 101 100 102 C 86 104 74 116 61 127 C 51 135 39 133 33 124 C 27 114 28 99 39 93 C 47 89 57 90 64 96 C 57 84 42 79 28 83 C 14 88 9 106 13 124 C 17 146 32 161 56 168 C 76 174 96 175 110 172 C 118 170 124 165 128 158 Z"/></svg>`;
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

// The voice while speaking: the listening ticks, smaller, under the headline.
const smallLevel = () => `<div class="cf-level small">${[6, 12, 18, 24, 16, 10, 20, 26, 18, 12, 16, 22, 14, 8, 18, 24, 12, 10].map((h) => `<i style="height:${h}px"></i>`).join("")}</div>`;
const speakingBoard = `${homeBg()}${face({ title: "Alarm set for 7:00 tomorrow", body: `${smallLevel()}${cfLines([["You said", "“set an alarm for seven tomorrow”"], ["Alarm", "7:00 · tomorrow"]])}`, foot: actions([["Stop"], ["Undo"]]) })}`;
const speakingConfirmBoard = `${homeBg()}${face({ title: "Text Ana Souza?", body: `${smallLevel()}${cfLines([["You said", "“text Ana I'm on my way”"], ["To", "Ana Souza"], ["Message", "I'm on my way"]])}`, foot: actions([["Change"], ["Send", { commit: true }]]) })}`;

// Typing, when there is no microphone or no speech model: the face above the keyboard.
const typingBoard = `<div class="phone">${homeBg()}<div class="cface typing"><div class="cf-in"><div class="eyebrow">Carlos</div><div class="cf-hi">Ask Carlos</div><input class="cf-input" type="text" placeholder="Type a request"></div><div class="cf-acts"><button type="button" class="cf-act commit">Send</button></div></div>${keyboard}${navbar({ keyboard: true })}</div>`;

// Off, the default until he is turned on: the hold shows one line over the bar and nothing else.
const offBoard = `<div class="phone">${homeBg()}<div class="holdline"></div><div class="offnote">Carlos is off. Turn him on in <span class="offword">Settings</span> › AI.</div>${fingerAt("left:calc(50% - 40px);bottom:18px;width:44px;height:44px")}${navbar()}</div>`;


export default (tokensCss) => {
  const B = (file, title, body, note, size) => ({ file, title, w: size?.w ?? W, h: size?.h ?? H, note, html: board(title, tokensCss, body) });
  return {
    title: "carlOS · Carlos, the assistant",
    bands: [
      { title: "Asking", date: "Dec 10", note: "Carlos is asked, never listening. The mustache keeps its tap (Start) and its double tap (the switcher); a hold past 450 ms gives the short vibration, puts the microphone's dot in the status bar and raises Carlos's face from the bar. Recording starts at the hold, so a tap never touches the microphone, and there is no wake word: a model listening on the CPU keeps the phone out of suspend. The face is the Mustache home's ground and ink, not a dark sheet: the eyebrow, the light headline, the lines in two columns, the actions at the foot by the thumb. It rises over whatever is in front, the home or an app, and covers the screen above the bar. Letting go is the end of speech, so nothing has to guess when a sentence ended. The words heard come next, before anything happens.", boards: [
        B("Hold.dc.html", "Hold: the finger on the mustache, the hold filling", holdBoard, "The finger lands on the mustache and stays; a 3 px line in the ink grows from it along the top edge of the bar, two thirds grown. Nothing else moves until the hold is full: a short tap is still Start, two taps still the switcher. The moment it fills, the phone vibrates briefly and the face begins to rise."),
        B("Listening.dc.html", "Listening: Carlos's face up over the home", listeningBoard, "The face has risen from the bar and covers the screen above it; the status bar and the bar are the screen's own. The microphone's dot is in the status bar. Under the headline the voice is a row of short ticks in the ink, so the person can see the phone hears them. The hint says both ways out in the home's two columns: LET GO to send, SLIDE AWAY to cancel. Nothing is transcribed until the finger lifts."),
        B("Cancel.dc.html", "Cancel: the finger slid off, the face going away", cancelBoard, "The finger moved off the mustache and let go, so the request is dropped: the face says Cancelled and slides back down into the bar, half gone. The finger is up and away, clear of the words. The words are discarded with it, not kept in History."),
        B("OverApp.dc.html", "Over an app: the face halfway risen", overAppBoard, "Carlos is not only for the home. Held over a conversation, the face comes up from the bar over the app, the same ground and ink, and the app shows above it until the face is full. The app underneath keeps running; the face covers only what it covers."),
      ] },
      { title: "Doing", date: "Dec 10", note: "The face shows what was heard before it shows what happened: the words as heard, then the action, all in the home's lines. A command the phone can do itself finishes at once and offers Undo where it can. Anything that cannot be undone waits for a tap: the face states the action and its content, and Send is the one solid block on the screen, the ink with the ground's colour as its text. Undo, Change, Cancel and Ask on your Mac are words. A request that takes several steps shows each one as a line, a done step in the ink and the pending one dimmer, then the same Send at the end. Sending a message cannot be undone, so the sent state offers no Undo.", boards: [
        B("Heard.dc.html", "Heard: the words as heard, and Carlos working", heardBoard, "The face repeats the request in the person's own words, so a misheard name is caught before it acts, and the headline says what it is doing. The decoded line is already there; the model is choosing the tool. The phone's own loop runs it and checks its risk, so what Carlos may do does not change with the model."),
        B("Done.dc.html", "Done: the alarm set, with Undo", doneBoard, "An alarm is undone as easily as set, so it finishes at once and offers Undo. The lines say the request and the alarm itself, as Tasks and the clock show it, so the face and the apps agree. Undo removes it again; the action is in History either way."),
        B("Confirm.dc.html", "Confirm: a message waits for the tap", confirmBoard, "Sending cannot be undone, so the phone stops here: the recipient, the exact words, and a line saying nothing is sent yet. Send is the one solid block, at the thumb; Change goes back to the words. The risk rule is the phone's, from the tool, never the model's judgement."),
        B("Steps.dc.html", "Steps: a request that takes several calls", stepsBoard, "“Send Ana the photo from Sunday's run” needs several calls: find the photo, open the conversation, then send. Each step is a line as it lands, a done step in the ink and the photo's small square where it was found, the pending send dimmer. The last step still waits for Send, because the send itself cannot be undone."),
        B("Sent.dc.html", "Sent: the message is away", sentBoard, "After Send the face says what happened and to whom, with the words that went. There is no Undo: a sent message cannot be taken back, and the face does not pretend otherwise."),
      ] },
      { title: "Where it answered", date: "Dec 10", note: "An answer may come from the phone or from the person's own computer. When it came from the AI host, the face says so in a line of its own, so the person knows what left the phone: only to their own Mac, never to a service of ours. When the phone cannot do the thing, the face says so plainly and offers the Mac when it is reachable; when nothing is reachable it says that, and offers nothing to tap.", boards: [
        B("FromMac.dc.html", "From the Mac: an answer, and who gave it", fromMacBoard, "The request needed a large model or a web page the phone cannot open, so it went to Claude on the person's Mac over their own login. The answer is the headline and the found line; the line under it says who answered: Answered by Claude on Studio, your Mac. It is a statement, not a badge, and it is there every time the host answered."),
        B("CantHere.dc.html", "Can't here: offer the Mac", cantHereBoard, "The phone has no tool for booking a table on a site. The face says so in the person's words and offers the one thing that can: Ask on your Mac, a word at the thumb, because the host is reachable. A tap sends the same request there; the answer will carry the host's line."),
        B("NothingReachable.dc.html", "Nothing reachable: say so, offer nothing", nothingBoard, "With the Mac unreachable there is no second place to run the request, so the face says Studio isn't reachable and stops. The Mac's state is a line, not a button: nothing here can be tapped to make it work, so nothing invites a tap."),
      ] },
      { title: "Behind the lock", date: "Dec 10", note: "On the Mustache lock Carlos is asked with the lock's own mustache at the foot, the slide-to-unlock handle. Held still for 450 ms it asks Carlos without unlocking; moved before that it slides to unlock as it does today. Once Carlos listens, a move cancels the request and never unlocks, so a request is not lost by a gesture meant for the door. Behind the lock Carlos does nothing a stranger holding the phone could not already do: alarms, timers and music, done without unlocking, and the face says it was. Anything personal waits for the PIN, reading included: a message, a call, the next appointment. Voice match is optional and only a convenience: with it on, only the person's voice is answered and anyone else gets Unlock to ask; with it off, the same harmless request would be done. It is never what protects the data, since a recording or a cloned voice passes it. The rule is the phone's, from the tool's risk, so it holds whatever model answered.", boards: [
        B("LockAlarm.dc.html", "Locked: a timer, done without unlocking", lockAlarmBoard, "A timer reads nothing personal, so Carlos starts it over the lock screen and the lock's lines say what happened: Timer for 10 minutes, started without unlocking, and the timer's own line, TIMER 9:58 left. The mustache is back at its foot, exactly where it waits to unlock; nothing here needs the PIN."),
        B("LockOtherVoice.dc.html", "Locked: someone else's voice, told to unlock", lockOtherVoiceBoard, "Someone who is not the person held the lock's mustache and asked for an alarm at five in the morning. The lock's lines say why nothing happened: Unlock to ask, and VOICE not yours. The mustache is back at its foot, still waiting to slide. Voice match is on, so this is what anyone else gets; it is a convenience, and with it off the same request would set the alarm, because an alarm is harmless and reads nothing personal."),
        B("LockPin.dc.html", "Locked: a message meets the PIN", lockPinBoard, "A message is personal, so the phone asks for the PIN first. The Mustache PIN keeps its mustache at the top, the time, ENTER PIN, the square dots and the keypad. Above the dots, one line keeps the words heard, TEXT ANA I'm running late, and the caption says why it is waiting: Unlock to send. The send still shows its confirm after the PIN, so unlocking is not the same as sending."),
      ] },
      { title: "Settings › AI", date: "Dec 10", note: "One page for the whole of it, in Cobalt like every screen: a switch that turns Carlos off so a phone without it pays nothing; which of the two the computer runs, Claude or DeepSeek; the paired computer and the word to forget it; whether Carlos speaks, and in which voice; the language; and what may run behind the lock. The head is Settings' own: the back chevron and the eyebrow, then AI in the light face, with the page's one line under it. Before a computer is paired the page says so: Your computer becomes Pair a computer, and Answers with is dimmed until there is one. The voice is chosen from three and made on the phone; the models are packages like homes and keyboards, each with its size and languages; the host runs Claude or DeepSeek on the person's own login, and the keys never live on the phone.", boards: [
        B("SettingsAI.dc.html", "Settings › AI: the page", settingsBoard, "The order is the order of the questions: is Carlos on, who answers, which computer, whether he speaks, in which voice, in which language, and what may it do locked. Carlos speaks is a switch with its caption; Voice shows the chosen voice and opens the three, each of which can be heard. Answers with is the one two-way choice, Claude or DeepSeek, because the computer runs one at a time. Your computer shows the paired name, alanleal-730QDA, and the word Forget. The foot carries the rule: the answers leave the phone only to the person's own computer, and only when asked."),
        B("SettingsAINotPaired.dc.html", "Settings › AI: before a computer is paired", settingsNotPairedBoard, "Before a computer is paired the page says what is missing: Your computer is replaced by Pair a computer with a chevron, which opens the pairing sheet; Answers with is dimmed and its caption says Pair a computer first, so the choice is visible but not yet live. Everything else, the switch, the voice and the lock, is there already."),
        B("Voice.dc.html", "Settings › AI: the voice", voiceBoard, "The voice is one radio group in the ink: Brazilian English, Carlos's own, a Brazilian speaking English and selected here; Plain English, an American voice; and Silent, which answers on screen only. Each row offers Hear it, so a voice is chosen by ear, not by name. The caption carries the promise: the voice is made on the phone and nothing leaves it to speak."),
        B("BehindLock.dc.html", "Settings › AI: behind the lock", behindLockBoard, "The choice behind the lock is one radio group in the ink: Off, which waits for the PIN; Alarms, timers and music, what anyone holding the phone could do; and the same for the person's voice alone, selected here. Your voice is a line below, saying it is set up with three phrases, on this phone only. The caption carries the rule: voice is a convenience, not a lock, because a recording can pass it, so nothing personal is said or done before the PIN."),
        B("VoiceSetup.dc.html", "Settings › AI: the voice, three phrases", voiceSetupBoard, "The voice is recorded once, as three short phrases, in Carlos's own face: the phrase to say, each take a line, the first two done and the third listening with the ticks. Done is the ink block, dimmed until the third take ends; Start over is a word. The caption says where it lives: on this phone only, deletable in Settings › AI."),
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
      { title: "Speaking", date: "Dec 12", note: "Carlos says his answers aloud now, and the face shows that he is speaking, because a voice with nothing on screen is hard to stop. The voice's ticks, the same row Listening draws, sit small under the headline in the ink and move while he speaks; the face does not change otherwise, so the answer stays on screen as it did. Speaking ends when he has said the whole answer, on Stop, when the face is dismissed by a tap outside it, or when the mustache is held again for the next question; any of these silences him at once. The confirm face can be spoken too, so the person hears what will be sent before tapping Send.", boards: [
        B("Speaking.dc.html", "Speaking: the Done face, aloud", speakingBoard, "The Done face, the alarm set, while Carlos says it aloud. Under the headline the voice's ticks are drawn small, the same row as Listening's but smaller, so the person sees him speaking without the face turning back into the listening one. At the foot Stop is a word beside Undo. A tap outside the face dismisses it and stops the voice; holding the mustache again does the same and starts the next question."),
        B("SpeakingConfirm.dc.html", "Speaking: the confirm, read aloud", speakingConfirmBoard, "The confirm face can be read aloud too: Text Ana Souza?, the recipient and the exact words, while the small ticks say he is speaking them. Change and the solid Send stay where they were; the voice never sends anything by itself. It stops when he has said it, on dismissing the face, or when the mustache is held again."),
      ] },
      { title: "Typing and off", date: "Dec 12", note: "Two states the face otherwise hides. Typing is what Carlos shows when there is no microphone or no speech model: the same face, Ask Carlos, with a text field and the keyboard up, so a request is still possible where the voice is not. Off is the default until the person turns Carlos on: the hold does nothing but show a small line over the bar saying he is off and where to turn him on, and offers the word Settings. Nothing else runs, and the phone pays nothing.", boards: [
        B("Typing.dc.html", "Typing: Ask Carlos, with the keyboard up", typingBoard, "Where the phone has no microphone, or no speech model loaded, the face is still Ask Carlos: a text field for the request and the keyboard up, the system keyboard as the rest of the phone draws it, with its suggestions row and its Go key in the accent. Send is the one solid block, at the thumb; the request goes to Carlos exactly as a spoken one would."),
        B("Off.dc.html", "Off: the hold says he is off", offBoard, "Until the person turns him on, Carlos is off, and holding the mustache does nothing but show a small line over the bar for a moment: Carlos is off. Turn him on in Settings › AI. Settings is the one word to tap; there is no face, no microphone and no model, so the hold costs the phone nothing."),
      ] },
    ],
  };
};
