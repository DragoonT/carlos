// The Studio canvas: carlOS's creator apps (Video, Image, Carousel, Audio, Posts, Deals, Coach) built
// in, and two ways the homes can gather them, drawn side by side to choose from: a Studio folder
// that opens to its apps, or a Studio section the apps are listed under. Each is drawn in the
// Mustache home (the lines and the apps as words in blocks of ten, design/mobile, Dec 2) and in the
// Tiles home's All apps, in the Cobalt theme. The Mustache home's pieces are copied from
// design/mobile/directions.mjs (mhHome and its CSS), trimmed to what these boards need.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss } from "../system/kit.mjs";
import { statusBar, navbar } from "../system/tags.mjs";

const W = 390;
const H = 844;

// Glyphs the shared set does not have; they move into system/icons.mjs if the folder is built.
const local = {
  film: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  deal: '<path d="M3 11l4-4 4 2 3-2 7 5-4 4"/><path d="M7 15l3 3M10 13l3.5 3.5M13 11.5l3 3"/>',
  speak: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8 21h8"/>',
};
const ic = (name, px = 20) =>
  local[name] === undefined
    ? icon(name, px)
    : `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block" aria-hidden="true">${local[name]}</svg>`;

// The seven creator apps, in Studio's own order: the four editors on Studio's core, then the three
// that plan, sell and practise around them. Colours and glyphs are each app's record's.
const studio = [
  { name: "Video", color: "#a20025", g: "film", live: "rendering 62%" },
  { name: "Image", color: "#6a00ff", g: "image" },
  { name: "Carousel", color: "#5b4ee8", g: "layers" },
  { name: "Audio", color: "#a0522d", g: "mic" },
  { name: "Posts", color: "#f472d0", g: "send", live: "2 scheduled" },
  { name: "Deals", color: "#b07d2b", g: "deal" },
  { name: "Coach", color: "#0e7c66", g: "speak" },
];
// The folder's mark: the first four apps' colours as a 2×2 square, the size of an app's mark.
const folderMark = (px = 24) => `<span class="fold" style="width:${px}px;height:${px}px">${studio.slice(0, 4).map((a) => `<i style="background:${a.color}"></i>`).join("")}</span>`;
const studioEntry = { name: "Studio", folder: true, live: "Video 62%" };

const first = [
  { name: "Browser", color: "#2457c5", g: "globe" },
  { name: "Files", color: "#f0a30a", g: "folder" },
  { name: "Photos", color: "#008a00", g: "image", live: "2 new" },
  { name: "Settings", color: "#647687", g: "settings" },
  { name: "Hacker News", color: "#ff6600", text: "Y", glyphColor: "#000" },
  { name: "GitHub", color: "#24292e", g: "github" },
  { name: "Store", color: "#1ba1e2", g: "bag" },
  { name: "Workshop", color: "#4b5563", g: "wrench" },
  { name: "Terminal", color: "#0b0e14", g: "terminal", glyphColor: "#6ff0b0" },
];
const rest = [
  { name: "Calendar", color: "#a20025", g: "calendar" },
  { name: "Camera", color: "#fa6800", g: "camera" },
  { name: "Mail", color: "#76608a", g: "mail", live: "3 new" },
  { name: "Messages", color: "#00aba9", g: "message", live: "6 new" },
  { name: "Music", color: "#d80073", g: "music" },
  { name: "Notes", color: "#aa00ff", g: "notes" },
  { name: "Phone", color: "#60a917", g: "phone", live: "1 missed" },
  { name: "Tasks", color: "#a20025", g: "tasks", live: "4 left" },
];

const mark = (a) => (a.folder ? folderMark() : `<span class="sq" style="background:${a.color}${a.glyphColor ? `;color:${a.glyphColor}` : ""}">${a.text ? `<b>${a.text}</b>` : ic(a.g, 14)}</span>`);
const appRow = (a) => `<div class="mh-app${a.folder ? " folder" : ""}">${mark(a)}<span class="clip">${a.name}${a.live ? ` <small>· ${a.live}</small>` : ""}</span></div>`;
const block = (apps, head = "") => `<div class="mh-apps${head ? " headed" : ""}">${head ? `<div class="mh-head">${head}</div>` : ""}${apps.map(appRow).join("")}</div>`;

const lines = [["Messages", "Mãe, Ana, Bruno <small>· 6 new</small>"], ["Next", "Book the flat <small>· 14:00 · 3 of 7 done</small>"], ["Weather", "27° clear <small>· Rio</small>"]];
const glance = `<dl class="mu-glance">${lines.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
const dock = `<div class="mh-dock"><span>${icon("phone", 26)}1</span><span>${icon("globe", 26)}</span><span>${icon("message", 26)}6</span><span>${icon("camera", 26)}</span></div>`;
const home = (blocks, { offset = 0, face = "" } = {}) =>
  `<div class="screen mu mh">${statusBar()}<div class="mh-face"><div class="mu-date">Wednesday · 16 December</div><div class="mh-hi">Good evening, Alan</div>${glance}${face}<div class="mh-pages" style="transform:translateX(${offset}px)">${blocks.join("")}</div></div>${dock}${navbar()}</div>`;

// A: the folder. Studio is one word among the person's apps; its mark is the four editors' colours.
const folderHome = home([block([...first.slice(0, 6), studioEntry, ...first.slice(6)]), block(rest)]);
const folderOpen = home([`<div class="mh-apps headed open"><div class="mh-head">${icon("left", 16)}Studio <small>· 7 apps</small></div>${studio.map(appRow).join("")}<div class="mh-app pin">${icon("pin", 18)}<span class="clip">Pin Studio to the first block</span></div></div>`]);

// B: the section. Studio's apps are a block of their own, headed Studio, after the person's own.
const sectionHome = home([block(first), block(studio, "Studio"), block(rest)]);
const sectionNext = home([block(first), block(studio, "Studio"), block(rest)], { offset: -340 });

// The Tiles home's All apps: rows by letter, and Studio as a row that opens (A) or a heading (B).
const row = (a, sub = "") => `<div class="arow">${a.folder ? folderMark(40) : `<span class="asq" style="background:${a.color}${a.glyphColor ? `;color:${a.glyphColor}` : ""}">${a.text ? `<b>${a.text}</b>` : ic(a.g, 22)}</span>`}<div class="grow"><div class="an">${a.name}</div>${sub ? `<div class="as">${sub}</div>` : ""}</div>${a.folder ? icon("chevron", 18) : ""}</div>`;
const letters = (apps) => {
  let last = "";
  return apps.map((a) => {
    const l = a.name[0].toUpperCase();
    const head = l === last ? "" : `<div class="letter">${l}</div>`;
    last = l;
    return head + row(a, a.sub ?? "");
  }).join("");
};
const everyApp = [...first, ...rest].sort((x, y) => x.name.localeCompare(y.name));
const allApps = (body, scrolled = 0) => `<div class="screen mu">${statusBar()}<div class="ahead"><div class="eyebrow">All apps</div></div><div class="alist"><div style="transform:translateY(${-scrolled}px)">${body}</div></div>${navbar()}</div>`;
const folderAll = allApps(letters([...everyApp, { ...studioEntry, sub: "7 apps · Video rendering 62%" }].sort((x, y) => x.name.localeCompare(y.name))), 620);
const folderAllOpen = `<div class="screen mu">${statusBar()}<div class="ahead"><div class="row back">${icon("left", 18)}<span class="eyebrow">All apps</span></div><div class="atitle">Studio</div><div class="acap">Make, plan and publish: carlOS's creator apps, sharing one core and one library.</div></div><div class="alist">${studio.map((a) => row(a, a.live ?? "")).join("")}</div><div class="acts"><span class="act">${icon("pin", 18)}Pin to Start</span></div>${navbar()}</div>`;
const sectionAll = allApps(`<div class="section">Studio</div>${studio.map((a) => row(a, a.live ?? "")).join("")}${letters(everyApp)}`);

const css = `
.mu { background: #2457c5; --text: #f3ead8; --text2: rgba(243, 234, 216, 0.9); color: var(--text); }
.screen.mu { position: absolute; inset: 0; display: flex; flex-direction: column; overflow: hidden; padding-bottom: 60px; }
.mu-date { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.mh-face { flex: 1; display: flex; flex-direction: column; min-height: 0; padding: 28px 24px 0; overflow: hidden; }
.mh-hi { margin: 10px 0 0 -1px; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.mu-glance { display: grid; grid-template-columns: 88px 1fr; gap: 14px 12px; margin: 26px 0 0; align-items: baseline; }
.mu-glance dt { font: 600 11px/1.5 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.mu-glance dd { margin: 0; font: 400 16px/1.4 var(--font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mu-glance dd small { font-size: 14px; color: var(--text2); }
.mh-pages { display: flex; gap: 24px; width: max-content; margin-top: auto; padding-bottom: 6px; align-items: flex-end; }
.mh-apps { display: grid; grid-template-columns: 150px 150px; gap: 0 16px; width: 316px; flex: none; align-content: start; }
.mh-apps.open { grid-template-columns: 316px; }
.mh-head { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; height: 30px; font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
.mh-head small { font-size: 11px; letter-spacing: 0.08em; }
.mh-apps.open .mh-head { color: var(--text); }
.mh-app { display: flex; align-items: center; gap: 12px; height: 48px; font: 400 16px/1.2 var(--font); white-space: nowrap; overflow: hidden; }
.mh-apps.open .mh-app { height: 46px; font-size: 18px; }
.mh-app .clip { overflow: hidden; text-overflow: ellipsis; }
.mh-app small { font-size: 13px; color: var(--text2); }
.mh-app .sq { display: grid; place-items: center; width: 24px; height: 24px; flex: none; color: #fff; }
.mh-app .sq b { font: 700 13px/1 var(--font); }
.mh-app.folder { font-weight: 500; }
.mh-app.pin { color: var(--text2); font-size: 15px; height: 44px; }
.fold { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; flex: none; }
.fold i { display: block; }
.mh-dock { display: flex; justify-content: space-around; align-items: center; height: 56px; margin: 0 16px -8px; flex: none; }
.mh-dock span { display: flex; align-items: center; gap: 7px; height: 44px; padding: 0 10px; font: 300 17px/1 var(--font); }
.ahead { padding: 18px 20px 6px; }
.ahead .back { display: flex; align-items: center; gap: 8px; }
.atitle { margin-top: 10px; font: 300 40px/1.05 var(--font); letter-spacing: -0.01em; }
.acap { margin-top: 8px; font: 400 15px/1.4 var(--font); color: var(--text2); }
.alist { flex: 1; overflow: hidden; padding: 4px 20px 0; }
.letter { margin: 14px 0 4px; font: 300 28px/1 var(--font); color: var(--text2); }
.section { margin: 10px 0 4px; font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text); padding-bottom: 8px; border-bottom: 1px solid rgba(243, 234, 216, 0.3); }
.arow { display: flex; align-items: center; gap: 14px; min-height: 56px; }
.asq { display: grid; place-items: center; width: 40px; height: 40px; flex: none; color: #fff; }
.asq b { font: 700 20px/1 var(--font); }
.an { font: 400 19px/1.2 var(--font); }
.as { font: 400 13px/1.3 var(--font); color: var(--text2); }
.grow { flex: 1; min-width: 0; }
.acts { display: flex; justify-content: flex-end; padding: 8px 20px 12px; }
.act { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 14px; background: var(--text); color: #2457c5; font: 600 15px/1 var(--font); }
.eyebrow { font: 600 11px/1 var(--font); letter-spacing: 0.14em; text-transform: uppercase; color: var(--text2); }
`;

const board = (title, tokensCss, body) =>
  systemBoard({ title, tokensCss, body, css: `${kitCss}\n${css}` }).replace('<html lang="en">', '<html lang="en" data-size="compact">');

export default (tokensCss) => {
  const B = (file, title, body, note) => ({ file, title, w: W, h: H, note, html: board(title, tokensCss, body) });
  return {
    title: "carlOS · Studio, the creator apps built in",
    bands: [
      {
        title: "A · Studio as a folder (chosen)", date: "Dec 16",
        note: "Chosen, and built as folders in general (docs/creator-apps.md): an app's record names its folder and the homes draw any folder this way. Video, Image, Carousel, Audio, Posts, Deals and Coach come with carlOS, each still its own app (its window, its tools, Carlos's context, \"open Video\"), and the homes gather them under one name, Studio, the way a phone's folder does. Studio is one word among the person's apps; its mark is the four editors' colours in a 2×2 square the size of an app's mark, so it reads as a group without a new kind of icon. What an app inside says (Video rendering, Posts scheduled) rises to the folder's word, so nothing live is hidden by the grouping. Opening it puts its seven apps where the blocks were; Back returns. Fewer words on the home, one more tap to an app.",
        boards: [
          B("FolderHome.dc.html", "Mustache home: Studio among the apps", folderHome, "Studio sits in the person's first block like any app they put there, its mark the four editors' colours. Its state is what its apps say: Video is rendering, so Studio says Video rendering 62%. The person may move Studio, or any app out of it, like any word."),
          B("FolderOpen.dc.html", "Mustache home: Studio opened", folderOpen, "Tapping Studio puts its seven apps where the blocks were, one column wide so each says its state in full, under an eyebrow that names the folder and goes back. The lines above do not move. At the end, Pin Studio to the first block when it is not there yet; any app in it can be held and put among the person's own."),
          B("FolderAllApps.dc.html", "Tiles home, All apps: Studio as one row", folderAll, "In All apps, Studio is one row under S with the folder's mark, how many apps it holds and what they say; the chevron says it opens. The seven apps do not also appear under their letters, so the list stays as long as it was."),
          B("FolderAllAppsOpen.dc.html", "Tiles home, All apps › Studio", folderAllOpen, "Studio's page: its name, a line on what it is, its apps in Studio's order with their states, and Pin to Start, which pins the group as a tile that opens this page (any one app can still be pinned alone)."),
        ],
      },
      {
        title: "B · Studio as a section (not taken)", date: "Dec 16",
        note: "The same seven apps, nothing to open: the homes list them under a Studio heading. In the Mustache home Studio is a block of its own, headed, after the person's own block; in All apps it is a section above the letters. Every app is one tap away, but the lists grow by seven words, and the heading is a label, not a thing the person can move, pin or put in their first block.",
        boards: [
          B("SectionHome.dc.html", "Mustache home: the person's block, Studio's at the edge", sectionHome, "The first block is the person's own, as today. At the right edge the next block begins, and it is Studio's: its heading and its first marks cut by the screen."),
          B("SectionHomeNext.dc.html", "Mustache home: swiped to Studio's block", sectionNext, "Swiped, Studio's block holds its seven apps under the heading, each with its state, three places left empty so the block keeps its size; the rest of the apps follow in the next block."),
          B("SectionAllApps.dc.html", "Tiles home, All apps: a Studio section", sectionAll, "All apps opens on the Studio section, its seven apps in Studio's order, then every other app by letter. The section is a heading: it cannot be pinned or moved, only its apps can."),
        ],
      },
    ],
  };
};
