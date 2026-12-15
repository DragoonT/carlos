// Concept C, Metro: Streaming drawn the way carlOS draws its own apps. Pivots across the top in big
// light words, tiles for the providers and for what you were watching, posters in a grid with the
// name under each, and a command bar on a film. Nothing new to learn after Files or the Store.
import { screen, statusBar, navbar, toggle, poster, still, ic, prog, f, from, providers, resumeBar, resumeCss, keyboard, keysCss, player, playerCss, nextUp, PW, PH } from "./common.mjs";
import { pivots, commandBar, field } from "../system/tags.mjs";

// Streaming's colour on Start: indigo, free in the palette (Video has crimson, Games red, Music magenta).
const INDIGO = "#6a00ff";

const css = `
.mt { --accent: ${INDIGO}; padding-bottom: var(--navbar-clear); }
.mt .head { padding: 4px 16px 0; flex: none; }
.mt .head .pivots { --lc-segmented-font-size: 34px; margin-top: 2px; }
.mt .hl { font: var(--type-headline); letter-spacing: var(--track-headline); margin-top: 2px; }
.mt .tiles { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 84px; gap: 6px; padding: 14px 16px 0; }
.mt .t { position: relative; overflow: hidden; color: #fff; }
.mt .t .nm { position: absolute; left: 8px; bottom: 6px; right: 8px; z-index: 2; font: 13px/1.2 var(--font); }
.mt .t.w2 { grid-column: span 2; } .mt .t.h2 { grid-row: span 2; }
.mt .t .art { position: absolute; inset: 0; }
.mt .t.cont::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.75)); }
.mt .t .live { position: absolute; z-index: 2; left: 8px; right: 8px; bottom: 26px; font: 300 22px/1.1 var(--font); }
.mt .t .prog { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 4px; --prog: #fff; }
.mt .sec { display: flex; align-items: baseline; justify-content: space-between; margin: 22px 16px 10px; font: var(--type-title); }
.mt .sec .caption { color: var(--text2); }
.mt .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px 8px; padding: 0 16px; }
.mt .grid .ph { height: 160px; }
.mt .grid .nm { margin-top: 6px; font: var(--type-label); }
.mt .grid .caption { margin-top: 1px; }
/* A film's page */
.mt .fhead { display: flex; gap: 14px; padding: 14px 16px 0; }
.mt .fhead .ph { width: 132px; height: 196px; flex: none; }
.mt .fhead .ph.wide { width: 176px; height: 99px; }
.mt .fhead .ttl { font: var(--type-headline); letter-spacing: var(--track-headline); margin-bottom: 10px; }
.mt .kv { font: var(--type-body); }
.mt .kv div { margin-bottom: 6px; }
.mt .kv span { display: block; font: var(--type-caption); color: var(--text2); }
.mt .at { margin: 16px 16px 0; }
.mt .at .line { display: flex; justify-content: space-between; margin-bottom: 8px; font: var(--type-caption); color: var(--text2); font-variant-numeric: tabular-nums; }
.mt .at .prog { height: 4px; }
.mt p { margin: 14px 16px 0; font: var(--type-body); }
.mt .notice { display: flex; gap: 12px; margin: 16px 16px 0; padding: 12px; background: var(--surface); font: var(--type-caption); color: var(--text2); }
.mt .notice svg { flex: none; color: var(--text); }
.mt carlos-command-bar { position: absolute; left: 0; right: 0; bottom: var(--navbar-clear); }
/* Search */
.mt .sfield { padding: 8px 16px 0; flex: none; }
.mt .chips { display: flex; gap: 6px; padding: 12px 16px 0; }
.mt .chip { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; background: var(--surface); font: var(--type-label); }
.mt .chip.on { background: var(--accent); color: #fff; }
.mt .chip i { width: 10px; height: 10px; }
.mt .res { display: flex; align-items: center; gap: 14px; height: 76px; padding: 0 16px; }
.mt .res .ph { width: 44px; height: 64px; flex: none; }
.mt .res .ph.wide { width: 80px; height: 45px; }
.mt .res .nm { font: 300 20px/1.2 var(--font); }
/* Providers */
.mt .lead { padding: 8px 16px 6px; font: var(--type-body); color: var(--text2); }
.mt .pr { display: flex; align-items: center; gap: 14px; min-height: 76px; padding: 8px 16px; }
.mt .pr .sq { display: grid; place-items: end start; width: 52px; height: 52px; padding: 5px; flex: none; font: 600 12px/1 var(--font); }
.mt .pr .nm { font: 400 17px/1.25 var(--font); }
.mt .pr .caption { margin-top: 2px; }
.mt .pr .how { margin-top: 3px; font: var(--type-caption); color: var(--text2); }
.mt .add { display: flex; align-items: center; gap: 14px; height: 64px; margin-top: 4px; padding: 0 16px; }
.mt .add .sq { display: grid; place-items: center; width: 52px; height: 52px; background: var(--raised); }
/* Offline */
.mt .off { margin: 16px 16px 0; padding: 14px 16px; background: var(--surface); }
.mt .off .t1 { display: flex; align-items: center; gap: 10px; font: var(--type-title); }
.mt .off .caption { margin: 6px 0 12px; }
.mt .retry { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px; background: var(--accent); color: #fff; font: 600 14px/1 var(--font); }
.mt .retry svg { color: #fff !important; }
.mt .t.down { outline: 3px solid var(--text); outline-offset: -3px; }
${keysCss}
${playerCss}
/* Desktop */
.mtd { display: flex; flex-direction: row; --accent: ${INDIGO}; padding-bottom: 88px; }
.mtd .pane { width: 300px; flex: none; padding: 30px 0; background: var(--bar); }
.mtd .pane .eyebrow { padding: 0 28px; }
.mtd .pane .place { display: flex; align-items: center; gap: 14px; height: 46px; padding: 0 28px; font: 15px/1 var(--font); }
.mtd .pane .place.on { background: var(--accent-soft); box-shadow: inset 4px 0 0 var(--accent); }
.mtd .pane .place i { width: 14px; height: 14px; flex: none; }
.mtd .pane .grp { margin-top: 26px; margin-bottom: 8px; }
.mtd .main { flex: 1; min-width: 0; padding: 26px 40px 0; overflow: hidden; }
.mtd .hl { font: 300 56px/1.05 var(--font); letter-spacing: -0.01em; }
.mtd .tiles { display: grid; grid-template-columns: repeat(10, 130px); grid-auto-rows: 130px; gap: 6px; margin-top: 22px; }
.mtd .t { position: relative; overflow: hidden; color: #fff; }
.mtd .t .nm { position: absolute; left: 10px; bottom: 8px; right: 10px; z-index: 2; font: 14px/1.2 var(--font); }
.mtd .t.w2 { grid-column: span 2; } .mtd .t.w3 { grid-column: span 3; } .mtd .t.h2 { grid-row: span 2; }
.mtd .t .art { position: absolute; inset: 0; }
.mtd .t.cont::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78)); }
.mtd .t .live { position: absolute; z-index: 2; left: 10px; right: 10px; bottom: 32px; font: 300 30px/1.1 var(--font); }
.mtd .t .prog { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 4px; --prog: #fff; }
.mtd .sec { margin: 28px 0 12px; font: var(--type-title); }
.mtd .grid { display: flex; gap: 14px; }
.mtd .grid > div { width: 168px; }
.mtd .grid .ph { height: 248px; }
.mtd .grid .nm { margin-top: 8px; font: var(--type-label); }
/* Desktop: a film */
.mtd .crumb { font: var(--type-caption); color: var(--text2); }
.mtd .fwrap { display: flex; gap: 40px; margin-top: 22px; }
.mtd .fwrap .ph { width: 320px; height: 474px; flex: none; }
.mtd .fwrap .ttl { font: 300 56px/1.05 var(--font); letter-spacing: -0.01em; }
.mtd .cmds { display: flex; gap: 4px; margin-top: 22px; }
.mtd .cmd { display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 16px; background: var(--surface); font: var(--type-label); }
.mtd .cmd.primary { background: var(--accent); color: #fff; }
.mtd .cmd.primary svg { color: #fff !important; }
.mtd .facts { display: grid; grid-template-columns: repeat(4, auto); justify-content: start; gap: 4px 48px; margin-top: 26px; font: 16px/1.35 var(--font); }
.mtd .facts span { display: block; font: var(--type-caption); color: var(--text2); }
.mtd .at { margin-top: 24px; max-width: 640px; }
.mtd .at .line { display: flex; justify-content: space-between; margin-bottom: 8px; font: var(--type-caption); color: var(--text2); }
.mtd .at .prog { height: 4px; }
.mtd p { max-width: 680px; margin: 22px 0 0; font: 16px/1.55 var(--font); }
.mtd .src { margin-top: 10px; font: var(--type-caption); color: var(--text2); }
${resumeCss}
.mtd .resume { --rbg: var(--bar); --rink: var(--text); }
`;

const ptileM = (k, cls = "") => { const p = providers[k]; return `<div class="t ${cls}" style="background:${p.bg};color:${p.ink}"><span class="nm" style="font-weight:600">${p.short}</span></div>`; };
const contTile = (k, pct, left, cls = "t w2 h2 cont") => `<div class="${cls}">${f(k).poster ? poster(k, "", "object-position:50% 20%") : still(k)}<div class="live">${f(k).title}</div><span class="nm">${left}</span>${prog(pct)}</div>`;
const gp = (k, sub = false) => `<div><div class="ph">${poster(k)}</div><div class="nm clip">${f(k).title}</div>${sub ? `<div class="caption">${f(k).year} · ${f(k).len}</div>` : ""}</div>`;

const home = screen(`${statusBar()}<div class="head"><div class="eyebrow">Streaming</div>${pivots(["for you", "films", "shorts", "providers"], 0)}</div>
<div class="tiles">${contTile("detour", 33, "45 min left")}${ptileM("archive")}${ptileM("youtube")}${ptileM("blender")}<div class="t" style="background:${INDIGO}"><span class="nm">${ic("plus", 22)}</span></div>
<div class="t w2 cont">${still("sprite")}<span class="nm">Sprite Fright · 4 min left</span>${prog(60)}</div><div class="t w2">${still("steel")}<span class="nm">New · Tears of Steel</span></div></div>
<div class="sec">film noir</div><div class="grid">${["hitch", "stranger", "zombie"].map((k) => gp(k)).join("")}</div>
${navbar()}`, "mt");

const films_ = screen(`${statusBar()}<div class="head"><div class="eyebrow">Streaming</div>${pivots(["films", "shorts", "providers", "for you"], 0)}</div>
<div class="chips"><span class="chip on">All</span><span class="chip">Noir</span><span class="chip">Silent</span><span class="chip">Horror</span><span class="chip">Comedy</span></div>
<div class="sec">most watched on the Archive <span class="caption">30,716</span></div>
<div class="grid">${["friday", "night", "caligari", "detour", "general", "doe", "haunted", "godfrey", "stranger"].map((k) => gp(k, true)).join("")}</div>
${navbar()}`, "mt");

const search = screen(`${statusBar()}<div class="sfield">${field({ value: "zombie", touch: true })}</div>
<div class="chips"><span class="chip on">Everywhere</span><span class="chip"><i style="background:${providers.archive.bg}"></i>Archive</span><span class="chip"><i style="background:${providers.youtube.bg}"></i>YouTube</span></div>
<div class="sec">films <span class="caption">3</span></div>
<div class="res"><div class="ph">${poster("zombie")}</div><div class="grow"><div class="nm">White Zombie</div><div class="caption">1932 · Internet Archive</div></div></div>
<div class="res"><div class="ph">${poster("night")}</div><div class="grow"><div class="nm">Night of the Living Dead</div><div class="caption">1968 · Internet Archive</div></div></div>
<div class="res"><div class="ph wide">${still("sprite")}</div><div class="grow"><div class="nm">Sprite Fright</div><div class="caption">2021 · Blender Studio on YouTube</div></div></div>
${keyboard(["zombie", "zombies", "zombi"])}${navbar({ keyboard: true })}`, "mt");

const film = screen(`${statusBar()}<div class="head"><div class="eyebrow">Streaming · Internet Archive</div></div>
<div class="fhead"><div class="ph">${poster("detour")}</div><div class="grow"><div class="ttl">Detour</div><div class="kv"><div>1945<span>Year</span></div><div>1 h 8 min<span>Length</span></div><div>Edgar G. Ulmer<span>Directed by</span></div></div></div></div>
<div class="at"><div class="line"><span>Stopped at 22:40</span><span>45 min left</span></div>${prog(33)}</div>
<p>${f("detour").about}</p>
<p class="t2" style="margin-top:8px">With Tom Neal, Ann Savage · Public domain</p>
${commandBar([{ icon: "play", text: "Resume", primary: true }, { icon: "reload", text: "Restart" }, { icon: "download", text: "Download" }, { icon: "send", text: "Share" }], { touch: true })}
${navbar()}`, "mt");

const filmYt = screen(`${statusBar()}<div class="head"><div class="eyebrow">Streaming · YouTube</div></div>
<div class="fhead" style="flex-direction:column"><div class="ph wide" style="width:100%;height:200px">${still("sprite")}</div><div><div class="ttl" style="margin:4px 0 6px">Sprite Fright</div><div class="caption">Blender Studio · 2021 · 10 min · CC BY</div></div></div>
<p>${f("sprite").about}</p>
<div class="notice">${ic("info", 18)}<div>Plays in YouTube's own player, as YouTube's terms ask. It can't be downloaded here; Blender Studio offers the full-quality file, one switch away in Providers.</div></div>
${commandBar([{ icon: "play", text: "Play", primary: true }, { icon: "heart", text: "Follow" }, { icon: "globe", text: "On YouTube" }, { icon: "send", text: "Share" }], { touch: true })}
${navbar()}`, "mt");

const how = {
  archive: "Plays the Archive's own files. Download allowed.",
  youtube: "Plays in YouTube's player, as its terms ask. No download.",
  blender: "Plays Blender Studio's files, up to 4K.",
  peertube: "Add an instance's address to turn it on.",
  nasa: "NASA+ and the image and video library.",
  commons: "Videos under free licences, with their credits.",
};
const prow = (k) => { const p = providers[k]; return `<div class="pr"><div class="sq" style="background:${p.bg};color:${p.ink}">${p.short}</div><div class="grow"><div class="nm">${p.name}</div><div class="caption">${p.offers}</div><div class="how">${how[k]}</div></div>${toggle(p.on)}</div>`; };
const provs = screen(`${statusBar()}<div class="head"><div class="eyebrow">Streaming</div>${pivots(["providers", "for you", "films", "shorts"], 0)}</div>
<div class="lead">Where Streaming finds films. Home and search show only the ones that are on.</div>
${Object.keys(providers).map(prow).join("")}
<div class="add"><div class="sq">${ic("plus", 22)}</div><div><div>Add a provider</div><div class="caption">A PeerTube instance, or a provider from the Store</div></div></div>
${navbar()}`, "mt");

const offline = screen(`${statusBar({ wifi: false, signal: 0 })}<div class="head"><div class="eyebrow">Streaming</div>${pivots(["for you", "films", "shorts", "providers"], 0)}</div>
<div class="off"><div class="t1">${ic("wifi", 20)}No connection</div><div class="caption">Films stream from the providers, so they need the network. What you downloaded plays here.</div><span class="retry">${ic("reload", 16)}Try again</span></div>
<div class="sec">downloaded <span class="caption">2 films · 1.4 GB</span></div>
<div class="tiles" style="padding-top:0">${contTile("detour", 33, "45 min left", "t w2 h2 cont down")}${contTile("friday", 0, "1 h 32 min", "t w2 h2 cont down")}</div>
<div class="sec">waiting for the network</div><div class="grid" style="opacity:.45">${["hitch", "stranger", "zombie"].map((k) => gp(k)).join("")}</div>
${navbar()}`, "mt");

const play = `<div class="screen">${player("sprite", { at: "4:12", pct: 42, left: "−5:48", accent: INDIGO, title: "300 22px/1.1", next: nextUp("agent", "Next, from Blender Studio") })}</div>`;

const place = (text, on, color) => `<div class="place${on ? " on" : ""}">${color ? `<i style="background:${color}"></i>` : ""}${text}</div>`;
const pane = (on = "for you") => `<div class="pane"><div class="eyebrow">Streaming</div><div style="height:12px"></div>
${["for you", "films", "shorts", "live", "search"].map((p) => place(p, p === on)).join("")}
<div class="eyebrow grp">Providers</div>${["archive", "youtube", "blender", "peertube"].map((k) => place(providers[k].name, false, providers[k].bg)).join("")}${place("add a provider")}</div>`;

const desk = `<div class="screen mtd">${pane()}
<div class="main"><div class="hl">for you</div>
<div class="tiles">${contTile("detour", 33, "Detour · 45 min left", "t w3 h2 cont")}<div class="t w3 h2 cont">${still("sprite")}<div class="live">Sprite Fright</div><span class="nm">4 min left</span>${prog(60)}</div>${ptileM("archive", "")}${ptileM("youtube", "")}${ptileM("blender", "")}${ptileM("peertube", "")}<div class="t w2">${still("steel")}<span class="nm">New · Tears of Steel</span></div><div class="t w2">${still("cosmos")}<span class="nm">New · Cosmos Laundromat</span></div></div>
<div class="sec">film noir</div><div class="grid">${["detour", "hitch", "stranger", "night", "zombie", "haunted", "bucket", "jekyll"].map((k) => gp(k)).join("")}</div>
<div class="sec">before sound</div><div class="grid">${["caligari", "general", "moon", "cops", "potemkin", "cure", "zorro", "robin"].map((k) => gp(k)).join("")}</div>
</div>${resumeBar("detour", "22:40", 33)}</div>`;

const deskFilm = `<div class="screen mtd">${pane("films")}
<div class="main"><div class="crumb">films › silent</div>
<div class="fwrap"><div class="ph">${poster("general")}</div><div class="grow"><div class="ttl">The General</div>
<div class="cmds"><span class="cmd primary">${ic("play", 18)}Resume</span><span class="cmd">${ic("reload", 18)}Restart</span><span class="cmd">${ic("download", 18)}Download</span><span class="cmd">${ic("send", 18)}Share</span></div>
<div class="facts"><div><span>Year</span>1926</div><div><span>Length</span>1 h 18 min</div><div><span>Directed by</span>Buster Keaton, Clyde Bruckman</div><div><span>From</span>Internet Archive</div></div>
<div class="at"><div class="line"><span>Stopped at 1:04:10</span><span>14 min left</span></div>${prog(82)}</div>
<p>${f("general").about} Keaton did his own stunts, on a real locomotive, and wrecked a real one on a burning bridge for the film's most expensive shot.</p>
<div class="src">Description from the Internet Archive; credits from Wikidata. Public domain.</div></div></div>
<div class="sec">more before sound</div><div class="grid">${["cops", "caligari", "moon", "potemkin", "cure", "zorro"].map((k) => gp(k)).join("")}</div>
</div>${resumeBar("general", "1:04:10", 82)}</div>`;

const deskPlay = `<div class="screen">${player("night", { at: "38:12", pct: 40, left: "−57:48", accent: INDIGO, title: "300 30px/1.1", desktop: true, next: nextUp("zombie", "Next in horror") })}</div>`;

export default (B) => ({
  title: "Metro",
  date: "Dec 15",
  note: "Streaming as carlOS's own apps are: pivots in big light words, tiles, a command bar. Providers are tiles beside what you were watching, so adding YouTube or PeerTube is adding a tile. Indigo is its colour on Start, free in the palette. The most coherent with the system and the least like a TV; the art is a tile's worth.",
  boards: [
    B("MetroHome.dc.html", "Home: for you, as tiles and a grid", home, "The first tile is the film you were watching, 2×2 with where you stopped; the providers are 1×1 in their colours with Add after them; new films from the channels you follow are wide tiles. Shelves are grids of three posters with the name under each.", { css }),
    B("MetroFilms.dc.html", "Films: every film, by genre", films_, "The films pivot is the whole catalogue of the providers that are on, most watched first; the chips narrow it to a genre. The count is the provider's, honest about how much there is.", { css }),
    B("MetroSearch.dc.html", "Search: every provider at once", search, "One field searches every provider that is on; the chips narrow it to one. A result says where it is from. With one provider on, the chips are gone.", { css }),
    B("MetroFilm.dc.html", "A film from the Archive: Detour, part watched", film, "The poster, three facts, where you stopped, the description, then the command bar: Resume, Restart, Download, Share. Download keeps a copy in Files › Videos, for the Archive, which allows it.", { css }),
    B("MetroFilmYouTube.dc.html", "A film from YouTube: Sprite Fright", filmYt, "A YouTube film has a frame, not a poster, so it leads the page. It plays in YouTube's player; the notice says why there is no Download and where the file can be had. Follow adds the channel's new films to for you.", { css }),
    B("MetroPlayer.dc.html", "The player, on its side", play, "Landscape, the frame edge to edge; the controls show on a tap and go after three seconds. Ten seconds back and on beside Pause; cast to a screen and captions at the top. Near the end, the next film from the same channel or shelf.", { css, w: PW, h: PH }),
    B("MetroProviders.dc.html", "Providers: what each offers and how it plays", provs, "A provider is a plug-in: it lists shelves, searches, gives a film's details and says how it plays. Each row says what it offers and how it plays, because they differ: the Archive's films can be downloaded, YouTube's play only in YouTube's player.", { css }),
    B("MetroOffline.dc.html", "Offline: what was downloaded still plays", offline, "Without the network the downloads lead, outlined; the shelves wait, dimmed, and come back by themselves when the network does.", { css }),
    B("MetroDesktop.dc.html", "Desktop: the nav pane and the tiles", desk, "The nav pane holds the places and, under Providers, each provider in its colour, then Add a provider. The tiles take the width; the shelves are rows of posters. The bar along the bottom resumes the last film.", { css, desktop: true }),
    B("MetroDesktopFilm.dc.html", "Desktop: a film, The General", deskFilm, "The poster large on the left, the commands as a row of flat labelled buttons under the title, as on every desktop page; the facts in four columns, then more from the same shelf.", { css, desktop: true }),
    B("MetroDesktopPlayer.dc.html", "Desktop: the player", deskPlay, "The same player at full screen; the frame is a still from the film (Wikimedia Commons).", { css, desktop: true }),
  ],
});
