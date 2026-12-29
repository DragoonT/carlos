// The homes canvas: arranging the phone's two homes (docs/homes.md). One arrangement, the person's
// apps in pages and the dock, is drawn by both looks: Metro as tiles, Mustache as words. The boards
// draw Metro on its picture and Mustache on Cobalt, at the design baseline (390 × 844), on the grid
// of design/grid/GRID.md (four columns, rows of half a tile). The Mustache home's pieces are copied
// from design/mobile/directions.mjs, trimmed to what these boards need.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss } from "../system/kit.mjs";
import { statusBar, navbar } from "../system/tags.mjs";

const W = 390;
const H = 844;

// The apps, each with its record's colour and glyph.
const A = {
  browser: { name: "Browser", color: "#0050ef", g: "globe" },
  files: { name: "Files", color: "#f0a30a", g: "folder", ink: true },
  gallery: { name: "Gallery", color: "#008a00", g: "image" },
  music: { name: "Music", color: "#d80073", g: "music" },
  people: { name: "People", color: "#6a00ff", g: "user" },
  settings: { name: "Settings", color: "#4b5563", g: "settings" },
  store: { name: "App Store", color: "#14779f", g: "bag" },
  tasks: { name: "Tasks", color: "#a20025", g: "check", live: "4 left", n: 4 },
  notes: { name: "Notes", color: "#7a3fd0", g: "notes" },
  camera: { name: "Camera", color: "#b84a00", g: "camera" },
  terminal: { name: "Terminal", color: "#0b0e14", g: "terminal" },
  whatsapp: { name: "WhatsApp", color: "#0f7a42", g: "message", live: "3 new", n: 3 },
  github: { name: "GitHub", color: "#24292e", g: "github" },
  hn: { name: "Hacker News", color: "#b84700", text: "Y" },
  calendar: { name: "Calendar", color: "#a20025", g: "calendar" },
  mail: { name: "Mail", color: "#6b5a7a", g: "mail", live: "2 new", n: 2 },
  games: { name: "Games", color: "#c41200", g: "heart" },
  streaming: { name: "Streaming", color: "#6a00ff", g: "play" },
  fitness: { name: "Fitness", color: "#c41200", g: "heart" },
};

// A tile `c` columns wide and `k` steps tall. `on` is what it says, drawn over the glyph.
const T = (app, { c = 1, k = 2, on = "", cls = "", inner = "", name = true } = {}) => {
  const a = A[app];
  const glyph = a.text ? `<b>${a.text}</b>` : icon(a.g, c > 1 && k > 2 ? 52 : 34);
  return `<div class="t ${cls}${a.ink ? " ink" : ""}" style="grid-column:span ${c};grid-row:span ${k};background:${a.color}">${on || `<span class="gl${c > 1 ? " side" : ""}">${glyph}</span>`}${name ? `<span class="nm">${a.name}</span>` : ""}${a.n && !on ? `<span class="ct">${a.n}</span>` : ""}${inner}</div>`;
};
const folder = `<div class="t" style="grid-column:span 1;grid-row:span 2;background:#3b4252"><span class="gl"><span class="fold">${["#a20025", "#6a00ff", "#5b4ee8", "#a0522d"].map((x) => `<i style="background:${x}"></i>`).join("")}</span></span><span class="nm">Studio</span></div>`;
const live = (big, line) => `<span class="lv"><span class="big">${big}</span><span class="ln">${line}</span></span>`;

// The live tiles, as Start draws them today.
const me = `<div class="t photo" style="grid-column:span 2;grid-row:span 4"><span class="shade"></span><span class="lv low"><span class="ln">Good afternoon</span><span class="huge">Jane</span><span class="ln">Monday 28 December · 27°</span></span></div>`;
const messages = `<div class="t" style="grid-column:span 2;grid-row:span 4;background:#007c7a"><span class="hd">Messages</span><span class="lv low"><span class="huge">6 new</span><span class="ln">Mãe, Ana, Bruno</span></span></div>`;
const task = (text, when) => `<div class="it"><i></i><span>${text}</span><small>${when}</small></div>`;
const today = (k = 4) => `<div class="t" style="grid-column:span 4;grid-row:span ${k};background:#a20025"><span class="hd">Today</span><div class="its">${task("Book the flat", "14:00")}${k > 3 ? task("Dentist", "16:00") : ""}${k > 3 ? task("Read 30 minutes", "21:00") : ""}</div><div class="done"><span><i></i></span>3 of 7 done</div></div>`;
const player = `<div class="t strip" style="grid-column:span 4;grid-row:span 1;background:#d80073"><span class="cv"></span><b>Night Lines</b><span class="ln">The Static Field</span><span class="ctl">${icon("prev", 18)}${icon("pause", 18)}${icon("next", 18)}</span></div>`;
const grid = (tiles, rows = 14) => `<div class="g" style="grid-template-rows:repeat(${rows},39.5px)">${tiles.join("")}</div>`;
const dock = `<div class="g dock">${[["phone", 1], ["globe", 0], ["message", 6], ["camera", 0]].map(([g, n]) => `<div class="d">${icon(g, 26)}${n ? `<span class="ct">${n}</span>` : ""}</div>`).join("")}</div>`;
// Where the person is: a square for each page, the one shown filled, and the list for All apps.
const marks = (n, on) => `<div class="marks" aria-label="Page ${on + 1} of ${n}">${Array.from({ length: n }, (_, i) => `<i${i === on ? ' class="on"' : ""}></i>`).join("")}${icon("list", 14)}</div>`;
const metro = (body) => `<div class="screen metro">${statusBar()}${body}${navbar()}</div>`;

const doors = [T("store"), T("games"), T("tasks"), T("gallery")];
const pageOne = [me, messages, today(), player, ...doors];
const pageTwo = [
  T("fitness", { c: 2, on: live("6,240", "steps · 71% of your day") }),
  T("calendar", { c: 2, on: live("Dentist", "16:00 · leave 15:20") }),
  T("whatsapp"), T("mail"), folder, T("notes"),
  T("streaming", { c: 2, k: 4 }), T("github"), T("hn"), T("terminal"), T("people"),
  T("browser"), T("files"), T("music"), T("settings"),
];

const second = metro(`<div class="pg">${grid(pageTwo, 10)}</div>${marks(2, 1)}${dock}`);

// Metro catching up with Mustache: the running workout takes the player's place and grows, the
// song keeps one strip, an app's live line is a strip of its own with its one action.
const workout = `<div class="t run" style="grid-column:span 4;grid-row:span 3;background:#c41200"><span class="hd">Running</span><span class="fig">5.42 km</span><span class="ln">31:08 · 5:44 a km · 152 bpm</span><span class="act2"><b>${icon("pause", 20)}Pause</b><b>${icon("clock", 20)}Lap</b></span></div>`;
const delivery = `<div class="t strip" style="grid-column:span 4;grid-row:span 1;background:#3b4252"><span class="ic">${icon("bag", 18)}</span><b>Order arriving</b><span class="ln">two stops away</span></div>`;
const caught = metro(`<div class="pg">${grid([me, messages, workout, today(3), player, delivery, T("tasks"), T("whatsapp"), T("mail"), T("gallery")], 14)}</div>${marks(2, 0)}${dock}`);

// Arranging: the page steps back to 84 %, so the next page shows at the edge and the commands have
// room under it. The held tile keeps its size and carries what can be done to it.
const cmds = `<div class="cmds"><span class="cm">${icon("plus", 20)}Add</span><span class="cm on">${icon("check", 20)}Done</span></div>`;
const handles = `<span class="rm">${icon("x", 20)}</span><span class="sz"><i>${icon("right", 20)}</i></span>`;
const stepped = (now, next, over = "") => metro(`<div class="stage"><div class="pg">${grid(now)}</div><div class="pg next">${grid(next, 10)}</div>${over}${dock}</div>${cmds}`);
const held = stepped([me, messages, today(), player, T("store"), T("games"), T("tasks", { cls: "sel", inner: handles }), T("gallery"), T("camera", { c: 2 }), T("files"), T("settings")], pageTwo);
const hole = `<div class="t hole" style="grid-column:span 1;grid-row:span 2"></div>`;
const moving = stepped([me, messages, today(), player, T("store"), T("games"), T("gallery"), T("files"), T("camera", { c: 2 }), T("settings")],
  [hole, ...pageTwo.slice(0, 2), ...pageTwo.slice(2)], `<div class="lifted">${T("tasks")}</div><span class="finger"></span>`);

// Adding: one sheet for both homes, the live tiles first, then every app that is not on the home.
const liveRow = (g, name, sub, on = false) => `<div class="lr"><span class="k" style="background:#3b4252">${icon(g, 20)}</span><div><div>${name}</div><small>${sub}</small></div>${on ? '<span class="have">On Start</span>' : `<span class="plus">${icon("plus", 20)}</span>`}</div>`;
const appLine = (id) => `<div class="lr"><span class="k" style="background:${A[id].color}">${A[id].text ? `<b>${A[id].text}</b>` : icon(A[id].g, 20)}</span><div><div>${A[id].name}</div></div><span class="plus">${icon("plus", 20)}</span></div>`;
const adding = metro(`<div class="pg">${grid(pageOne)}</div>${dock}<div class="veil"></div><div class="sh"><div class="grip"></div><h2>Add to Start</h2><div class="fd2">${icon("search", 18)}Find an app or a tile</div><h3>Live tiles</h3>${liveRow("sun", "Weather", "Now, and the next hours")}${liveRow("heart", "Fitness", "Today's steps, or the workout running")}${liveRow("check", "Today", "Your next tasks", true)}<h3>Apps</h3>${["mail", "notes", "people", "terminal"].map(appLine).join("")}</div>`);

// Mustache. The words, two columns; arranging puts the person's order and the rest on one screen.
const mark = (a) => a.color === "#0050ef" ? `<span class="mg">${icon(a.g, 22)}</span>` : `<span class="sq" style="background:${a.color}">${a.text ? `<b>${a.text}</b>` : icon(a.g, 15)}</span>`;
const word = (id, end = "", cls = "") => `<div class="mh-app ${cls}">${mark(A[id])}<span class="clip">${A[id].name}</span>${end}</div>`;
const less = `<span class="end">${icon("x", 18)}</span>`;
const more = `<span class="end">${icon("plus", 18)}</span>`;
const mine = ["browser", "files", "gallery", "music", "people", "settings", "store", "tasks", "notes"];
const others = ["calendar", "camera", "games", "github", "hn", "mail", "streaming", "terminal", "whatsapp"];
const mdock = (end = "") => `<div class="mh-dock">${["phone", "globe", "message", "camera"].map((g) => `<span>${icon(g, 26)}</span>`).join("")}${end}</div>`;
const mustache = `<div class="screen mu">${statusBar()}<div class="mh-face"><div class="mh-top"><div class="mh-hi">Your apps</div><span class="cm on">${icon("check", 20)}Done</span></div><p class="say">Hold a word and move it. What is up here comes first on the home; the rest follow by name.</p>
<div class="mh-apps">${mine.map((id) => id === "tasks" ? `<div class="mh-app gone"></div>` : word(id, less)).join("")}<div class="mh-app open">Room for one more</div></div>
<div class="mh-lift">${word("tasks")}</div>
<h3 class="rest">The rest, by name</h3><div class="mh-apps">${others.slice(0, 8).map((id) => word(id, more)).join("")}</div></div>${mdock()}${navbar()}</div>`;

const css = `
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; overflow: hidden; padding-bottom: 62px; }
.metro { background: url(../assets/wallpaper-aurora.png) center / cover; color: #fff; --text: #fff; }
.pg { flex: 1; padding: 6px 16px 0; min-height: 0; }
.g { display: grid; grid-template-columns: repeat(4, 85px); grid-auto-rows: 39.5px; grid-auto-flow: dense; gap: 6px; }
.t { position: relative; overflow: hidden; color: #fff; }
.t.ink { color: #15171c; }
.t .gl { position: absolute; inset: 0 0 12px; display: grid; place-items: center; }
.t .gl b { font: 600 38px/1 var(--font); }
.t .nm { position: absolute; left: 8px; bottom: 6px; font: 400 13px/1.2 var(--font); }
.t .ct, .d .ct { position: absolute; right: 8px; top: 7px; font: 400 16px/1 var(--font); color: #fff; }
.t .lv { position: absolute; left: 10px; right: 8px; top: 10px; display: flex; flex-direction: column; gap: 3px; }
.t .lv.low { top: auto; bottom: 10px; }
.t .big { font: 300 26px/1.05 var(--font); }
.t .huge { font: 300 42px/1.05 var(--font); letter-spacing: -0.02em; }
.t .ln { font: 400 13px/1.25 var(--font); white-space: nowrap; }
.t .hd { position: absolute; left: 12px; top: 10px; font: 600 14px/1.2 var(--font); }
.t.photo { background: url(../assets/profile.jpg) center / cover; }
.t .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.78)); }
.its { position: absolute; left: 12px; right: 12px; top: 38px; }
.it { display: flex; align-items: center; gap: 10px; height: 30px; font: 400 15px/1 var(--font); }
.it i { width: 16px; height: 16px; box-shadow: inset 0 0 0 1.5px #fff; }
.it span { flex: 1; }
.it small { font-size: 13px; }
.done { position: absolute; left: 12px; right: 12px; bottom: 11px; display: flex; align-items: center; gap: 10px; font: 400 13px/1 var(--font); }
.done span { flex: 1; height: 4px; background: rgba(255,255,255,0.28); }
.done i { display: block; width: 43%; height: 100%; background: #fff; }
.strip { display: flex; align-items: center; gap: 10px; }
.strip b { font: 600 14px/1 var(--font); white-space: nowrap; }
.strip .cv { width: 39.5px; height: 39.5px; background: #f0a30a; }
.strip .ic { display: grid; place-items: center; width: 39.5px; }
.strip .ctl { display: flex; gap: 20px; margin-left: auto; padding-right: 14px; }
.run .fig { position: absolute; left: 12px; top: 32px; font: 300 42px/1.05 var(--font); letter-spacing: -0.02em; }
.run > .ln { position: absolute; left: 12px; bottom: 12px; }
.run .act2 { position: absolute; right: 12px; top: 14px; display: grid; gap: 8px; }
.run .act2 b { display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 14px; background: rgba(0,0,0,0.28); font: 600 14px/1 var(--font); }
.fold { display: grid; grid-template-columns: 17px 17px; gap: 3px; }
.fold i { height: 17px; }
.marks { display: flex; justify-content: center; align-items: center; gap: 10px; height: 20px; flex: none; }
.marks i { width: 7px; height: 7px; box-shadow: inset 0 0 0 1.5px #fff; }
.marks i.on { background: #fff; }
.dock { margin: 0 16px; padding-bottom: 6px; }
.d { position: relative; display: grid; place-items: center; background: rgba(10, 24, 34, 0.72); height: 46px; }
.stage { position: relative; flex: 1; transform: scale(0.84); transform-origin: 38% 14px; }
.stage .pg { position: absolute; left: 0; top: 0; width: 390px; padding-top: 6px; }
.stage .next { left: 374px; }
.stage .dock { position: absolute; left: 0; top: 622px; }
.sel { overflow: visible; box-shadow: 0 0 0 3px #fff; z-index: 3; }
.rm, .sz { position: absolute; display: grid; place-items: center; width: 40px; height: 40px; background: #fff; color: #15171c; }
.rm { right: -14px; top: -14px; }
.sz { right: -14px; bottom: -14px; }
.sz i { transform: rotate(45deg); }
.hole { box-shadow: inset 0 0 0 2px rgba(255,255,255,0.75); }
.lifted { position: absolute; left: 318px; top: 60px; width: 85px; height: 85px; display: grid; grid-template-rows: 39.5px 39.5px; gap: 6px; transform: scale(1.12); box-shadow: 0 14px 34px rgba(0,0,0,0.5); z-index: 5; }
.finger { position: absolute; left: 352px; top: 104px; width: 52px; height: 52px; border-radius: 50%; background: rgba(255,255,255,0.35); box-shadow: inset 0 0 0 2px #fff; z-index: 6; }
.cmds { position: absolute; left: 16px; right: 16px; bottom: 74px; display: flex; justify-content: space-between; }
.cm { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; background: rgba(10, 24, 34, 0.82); font: 600 15px/1 var(--font); }
.cm.on { background: #fff; color: #15171c; }
.veil { position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
.sh { position: absolute; left: 0; right: 0; bottom: 0; padding: 0 16px 68px; background: #14161c; color: #fff; }
.sh .grip { width: 36px; height: 4px; margin: 10px auto 12px; background: #9aa0aa; }
.sh h2 { margin: 0 0 12px; font: 300 28px/1.1 var(--font); }
.sh h3 { margin: 16px 0 2px; font: 600 14px/1.3 var(--font); color: #c8cdd6; }
.fd2 { display: flex; align-items: center; gap: 10px; height: 46px; padding: 0 14px; background: #262a33; font: 400 16px/1 var(--font); color: #c8cdd6; }
.lr { display: flex; align-items: center; gap: 14px; height: 54px; font: 400 16px/1.25 var(--font); }
.lr small { font-size: 13px; color: #c8cdd6; }
.lr .k { display: grid; place-items: center; width: 38px; height: 38px; }
.lr .k b { font: 700 18px/1 var(--font); }
.lr .plus, .lr .have { margin-left: auto; }
.lr .plus { display: grid; place-items: center; width: 44px; height: 44px; }
.lr .have { font: 400 13px/1 var(--font); color: #c8cdd6; }
.mu { background: #2457c5; --text: #f3ead8; --text2: #e2dccf; color: var(--text); }
.mh-face { position: relative; flex: 1; min-height: 0; padding: 20px 24px 0; }
.mh-top { display: flex; align-items: center; justify-content: space-between; }
.mh-hi { font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.mu .cm.on { background: var(--text); color: #17398a; }
.say { margin: 10px 0 14px; font: 400 15px/1.4 var(--font); color: var(--text2); }
.mh-apps { display: grid; grid-template-columns: 163px 163px; gap: 0 16px; }
.mh-app { display: flex; align-items: center; gap: 12px; height: 46px; font: 400 16px/1.2 var(--font); white-space: nowrap; }
.mh-app .sq, .mh-app .mg { display: grid; place-items: center; width: 24px; height: 24px; flex: none; color: #fff; }
.mh-app .mg { color: var(--text); }
.mh-app .sq b { font: 700 13px/1 var(--font); }
.mh-app .end { display: grid; place-items: center; width: 44px; height: 44px; margin: 0 -10px 0 auto; }
.mh-app.open { justify-content: center; height: 38px; margin: 4px 0; box-shadow: inset 0 0 0 1px rgba(243,234,216,0.55); font-size: 14px; color: var(--text2); }
.mh-lift { position: absolute; left: 118px; top: 262px; padding: 0 16px; background: var(--text); box-shadow: 0 14px 30px rgba(0,0,0,0.35); z-index: 2; }
.mh-lift .mh-app { color: #17398a; font-weight: 600; }
.rest { margin: 16px 0 4px; font: 300 22px/1.2 var(--font); }
.mh-dock { display: flex; justify-content: space-around; align-items: center; height: 56px; margin: 0 16px 4px; flex: none; }
`;

const board = (title, tokensCss, body) =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${css}` }).replace('<html lang="en">', '<html lang="en" data-size="compact">');

export default (tokensCss) => {
  const B = (file, title, body, note) => ({ file, title, w: W, h: H, note, html: board(title, tokensCss, body) });
  return {
    title: "carlOS · the homes, arranged",
    bands: [
      {
        title: "Metro: pages, and what it was missing", date: "Dec 28",
        note: "Proposed. Start keeps its rule that a page fits the screen and does not scroll, and stops dropping what does not fit: it goes on the next page. A swipe moves between pages; All apps stays after the last one. A person who never changes anything sees the Start they have today.",
        boards: [
          B("MetroPageTwo.dc.html", "The second page", second, "What used to be left out has a place. Any app may be small, wide or large; a wide one shows what it has to say (Fitness, Calendar), a small one its count. The squares above the dock are the pages and the list is All apps; a tap on one goes there. The dock stays put while the pages move. The mustache goes to the first page."),
          B("MetroCaughtUp.dc.html", "The first page while running", caught, "What Mustache already shows and Metro does not: the running workout with Pause and Lap, an app's own live line, and the count on every app rather than on Phone and Messages only. The same values feed both homes; each draws them its own way."),
        ],
      },
      {
        title: "Metro: arranging", date: "Dec 28",
        note: "Proposed. Hold any tile. The page steps back, so the next one shows at the edge and Add and Done have room. Nothing shakes: the design is calm at rest, and the held tile alone is marked. Back, the mustache or Done ends it. Every change is kept as it is made, and Undo is offered after a removal.",
        boards: [
          B("MetroHeld.dc.html", "A tile held and let go", held, "The held tile gets a white edge and two handles: the cross takes it off Start (the app stays installed), the corner goes through the sizes that tile can have. A tap on another tile marks that one instead. A screen reader gets the same as named actions: remove, change size, move earlier, move later."),
          B("MetroMoving.dc.html", "Held and moved to the next page", moving, "The tile follows the finger and the others close up behind it at once, so what is seen is what will be kept. Resting at the edge brings the next page in. Dropping it past the last page makes a new one; a page left empty goes away."),
          B("HomeAdd.dc.html", "Add", adding, "One sheet, carlOS's own, for every home. Live tiles first, then the apps that are not on Start, by name. A tap adds at the end of the page being looked at and the sheet stays open for the next. Holding an app in All apps offers Pin to Start too."),
        ],
      },
      {
        title: "Mustache: arranging", date: "Dec 28",
        note: "Proposed. The same arrangement in Mustache's words. Arranging puts the person's order and the rest on one screen, so nothing is dragged across a page's edge.",
        boards: [
          B("MustacheArrange.dc.html", "A word held: the apps, in order", mustache, "Holding a word on the home opens this with that word already lifted. The cross sends an app back among the rest, the plus brings one up, and the dock's four can be swapped the same way. An app put first here is first in Metro too."),
        ],
      },
    ],
  };
};
