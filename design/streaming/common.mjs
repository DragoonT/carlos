// What every board of the streaming canvas shares: the board itself (a phone, Compact, or a desktop,
// Expanded), the films (public-domain films from the Internet Archive with their posters from
// Wikimedia Commons, found through Wikidata's Internet Archive ID; Blender's open movies on YouTube),
// the providers, and the small pieces each concept draws with.
import { icon, board as systemBoard } from "../system/board.mjs";
import { kitCss } from "../system/kit.mjs";
import { statusBar, navbar, toggle, commandBar } from "../system/tags.mjs";
import { themeClasses } from "../system/tokens.mjs";

export { icon, statusBar, navbar, toggle, commandBar };

export const W = 390;
export const H = 844;
export const DW = 1920;
export const DH = 1200;

// A poster from Wikimedia Commons at a width, by its file name (already URL-encoded).
const commons = (file, w = 480) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${w}`;
// A video's frame from YouTube.
const yt = (id, q = "maxresdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;

// Every film a board shows. `poster` is portrait art, `still` landscape; `tint` is a dark colour
// taken from the poster, for a header that takes the film's colour.
export const films = {
  friday: { title: "His Girl Friday", year: 1940, len: "1 h 32 min", min: 92, by: "Howard Hawks", with: "Cary Grant, Rosalind Russell", genre: "Comedy", p: "archive", poster: commons("His%20Girl%20Friday%20%281940%20poster%29.jpg"), tint: "#0f2c3f",
    about: "An editor finds out his ex-wife, his best reporter, is about to remarry, and talks her into one last story: a condemned man the city wants hanged before the election." },
  detour: { title: "Detour", year: 1945, len: "1 h 8 min", min: 68, by: "Edgar G. Ulmer", with: "Tom Neal, Ann Savage", genre: "Film noir", p: "archive", poster: commons("Detour%20%28poster%29.jpg"), still: commons("Tom%20Neal-Edmund%20MacDonald%20in%20Detour.jpg", 1280), tint: "#3a2a1d",
    about: "A nightclub pianist hitchhikes from New York to Los Angeles. One stranger's car, one stranger's death, and then a passenger who knows too much." },
  night: { title: "Night of the Living Dead", year: 1968, len: "1 h 36 min", min: 96, by: "George A. Romero", with: "Duane Jones, Judith O'Dea", genre: "Horror", p: "archive", poster: commons("Night%20Of%20The%20Living%20Dead%20%281968%29%20-%20Poster.jpg"), still: commons("Judith%20O%27Dea%20clutching%20grave%20in%20Night%20of%20the%20Living%20Dead%20bw.jpg", 1280), tint: "#3b2622",
    about: "Strangers barricade a Pennsylvania farmhouse against the dead, and against each other." },
  caligari: { title: "The Cabinet of Dr. Caligari", year: 1920, len: "1 h 16 min", min: 76, by: "Robert Wiene", with: "Werner Krauss, Conrad Veidt", genre: "Silent", p: "archive", poster: commons("CABINETOFDRCALIGARI-poster.jpg"), still: commons("Publicity%20still%20for%20The%20Cabinet%20of%20Dr.%20Caligari%20%281920%29%2002.jpg", 1280), tint: "#4a2a17",
    about: "A fairground showman and his sleepwalker come to a crooked little town, and the murders start the night they arrive." },
  general: { title: "The General", year: 1926, len: "1 h 18 min", min: 78, by: "Buster Keaton, Clyde Bruckman", with: "Buster Keaton, Marion Mack", genre: "Silent", p: "archive", poster: commons("The%20General%20%281926%29%20-%20Movie%20Poster%202.png"), still: commons("The%20General%201926%20720p.webm", 1280), tint: "#1f3a44",
    about: "Spies steal a Confederate engineer's locomotive, with the woman he loves aboard, and he chases it alone across the lines." },
  moon: { title: "A Trip to the Moon", year: 1902, len: "13 min", min: 13, by: "Georges Méliès", genre: "Silent", p: "archive", poster: commons("Voyage%20dans%20la%20Lune%20affiche.jpg") },
  doe: { title: "Meet John Doe", year: 1941, len: "2 h 2 min", min: 122, by: "Frank Capra", genre: "Drama", p: "archive", poster: commons("Poster%20-%20Meet%20John%20Doe%2001.jpg") },
  hitch: { title: "The Hitch-Hiker", year: 1953, len: "1 h 11 min", min: 71, by: "Ida Lupino", genre: "Film noir", p: "archive", poster: commons("The%20Hitch-Hiker%20%281953%20poster%29.jpeg") },
  zombie: { title: "White Zombie", year: 1932, len: "1 h 7 min", min: 67, by: "Victor Halperin", genre: "Horror", p: "archive", poster: commons("Poster%20-%20White%20Zombie%2001%20Crisco%20restoration.jpg") },
  godfrey: { title: "My Man Godfrey", year: 1936, len: "1 h 34 min", min: 94, by: "Gregory La Cava", genre: "Comedy", p: "archive", poster: commons("My%20Man%20Godfrey%20%281936%20poster%20-%20Style%20C%29.jpg") },
  lost: { title: "The Lost World", year: 1925, len: "1 h 33 min", min: 93, by: "Harry O. Hoyt", genre: "Adventure", p: "archive", poster: commons("The%20Lost%20World%20%281925%29%20-%20film%20poster.jpg") },
  stranger: { title: "The Stranger", year: 1946, len: "1 h 35 min", min: 95, by: "Orson Welles", genre: "Film noir", p: "archive", poster: commons("The%20Stranger%20%281946%20film%20poster%29.jpg") },
  star: { title: "A Star Is Born", year: 1937, len: "1 h 51 min", min: 111, by: "William A. Wellman", genre: "Drama", p: "archive", poster: commons("A%20Star%20Is%20Born%20%281937%20film%20poster%29.jpg") },
  cops: { title: "Cops", year: 1922, len: "18 min", min: 18, by: "Buster Keaton, Edward F. Cline", genre: "Silent", p: "archive", poster: commons("Cops%201922%20poster.jpg") },
  jekyll: { title: "Dr. Jekyll and Mr. Hyde", year: 1920, len: "1 h 19 min", min: 79, by: "John S. Robertson", genre: "Horror", p: "archive", poster: commons("Dr%20Jekyll%20and%20Mr%20Hyde%201920%20poster.jpg") },
  bucket: { title: "A Bucket of Blood", year: 1959, len: "1 h 6 min", min: 66, by: "Roger Corman", genre: "Horror", p: "archive", poster: commons("A%20Bucket%20of%20Blood%20%281959%20film%20poster%29.png") },
  potemkin: { title: "Battleship Potemkin", year: 1925, len: "1 h 15 min", min: 75, by: "Sergei Eisenstein", genre: "Silent", p: "archive", poster: commons("Vintage%20Potemkin.jpg") },
  zorro: { title: "The Mark of Zorro", year: 1920, len: "1 h 30 min", min: 90, by: "Fred Niblo", genre: "Adventure", p: "archive", poster: commons("FairbanksMarkofZorro.jpg") },
  haunted: { title: "House on Haunted Hill", year: 1959, len: "1 h 15 min", min: 75, by: "William Castle", genre: "Horror", p: "archive", poster: commons("House%20on%20Haunted%20Hill.jpg") },
  cure: { title: "The Cure", year: 1917, len: "24 min", min: 24, by: "Charlie Chaplin", genre: "Silent", p: "archive", poster: commons("Cure%201917%20Poster.jpg") },
  robin: { title: "Robin Hood", year: 1922, len: "2 h 23 min", min: 143, by: "Allan Dwan", genre: "Adventure", p: "archive", poster: commons("Douglas%20Fairbanks%20Robin%20Hood%201922%20film%20poster.jpg") },
  sita: { title: "Sita Sings the Blues", year: 2008, len: "1 h 22 min", min: 82, by: "Nina Paley", genre: "Animation", p: "archive", poster: commons("Sita%20STB%20Poster%20Agni%20A2.png") },
  // Blender's open movies, on YouTube (CC BY).
  sprite: { title: "Sprite Fright", year: 2021, len: "10 min", min: 10, by: "Matthew Luhn", genre: "Animation", p: "youtube", ch: "Blender Studio", still: yt("_cMxraX_5RE"), tint: "#1d2a4a",
    about: "A group of teenagers camps in a Scottish forest, and the woods' small mushroom-folk take the litter very personally." },
  agent: { title: "Agent 327: Operation Barbershop", year: 2017, len: "4 min", min: 4, by: "Colin Levy, Hjalti Hjálmarsson", genre: "Animation", p: "youtube", ch: "Blender Studio", still: yt("mN0zPOpADL4"), tint: "#3a2414",
    about: "Agent 327 goes undercover in a barbershop in Amsterdam and finds the barber knows more than how to cut hair." },
  bunny: { title: "Big Buck Bunny", year: 2008, len: "10 min", min: 10, by: "Sacha Goedegebure", genre: "Animation", p: "youtube", ch: "Blender", still: yt("aqz-KE-bpKQ") },
  sintel: { title: "Sintel", year: 2010, len: "15 min", min: 15, by: "Colin Levy", genre: "Animation", p: "youtube", ch: "Blender", still: yt("eRsGyueVLvQ", "hqdefault") },
  steel: { title: "Tears of Steel", year: 2012, len: "12 min", min: 12, by: "Ian Hubert", genre: "Science fiction", p: "youtube", ch: "Blender", still: yt("R6MlUcmOul8"), tint: "#1d2a33",
    about: "In a future Amsterdam, a band of scientists tries to save the world from robots by replaying the moment one of them broke a heart." },
  cosmos: { title: "Cosmos Laundromat", year: 2015, len: "12 min", min: 12, by: "Mathieu Auvray", genre: "Animation", p: "youtube", ch: "Blender", still: yt("Y-rmzh0PI3c") },
  dream: { title: "Elephants Dream", year: 2006, len: "11 min", min: 11, by: "Bassam Kurdali", genre: "Animation", p: "youtube", ch: "Blender", still: yt("TLkA0RELQ1g") },
};

// Where films come from. Each is a plug-in behind one interface; the colour and the short name are
// the provider tile's, drawn as words (never a brand's logo).
export const providers = {
  archive: { name: "Internet Archive", short: "Archive", bg: "#f2f0ea", ink: "#121212", offers: "Public-domain films, from 1902 to the 1960s", on: true },
  youtube: { name: "YouTube", short: "YouTube", bg: "#e62117", ink: "#ffffff", offers: "Open movies, and the channels you follow", on: true },
  peertube: { name: "PeerTube", short: "PeerTube", bg: "#f1680d", ink: "#1a1208", offers: "Videos from the instances you add", on: false },
  blender: { name: "Blender Studio", short: "Blender", bg: "#1b2a3a", ink: "#f5a623", offers: "Every open movie, in full quality", on: true },
  nasa: { name: "NASA", short: "NASA", bg: "#0b3d91", ink: "#ffffff", offers: "Launches, missions and the archive, public domain", on: false },
  commons: { name: "Wikimedia Commons", short: "Commons", bg: "#2a6f97", ink: "#ffffff", offers: "Free video: history, nature, science", on: false },
};
export const f = (k) => films[k];
export const pname = (k) => providers[k].name;
/** Where a film is from, said in words: the provider, and the channel when it has one. */
export const from = (k) => { const x = films[k]; return x.ch ? `${x.ch} on ${pname(x.p)}` : pname(x.p); };

// The pieces of art: a poster (portrait) or a still (landscape) filling its box.
export const poster = (k, cls = "", style = "") => `<img class="art ${cls}" src="${films[k].poster}" alt="${films[k].title}" style="${style}">`;
export const still = (k, cls = "", style = "") => `<img class="art ${cls}" src="${films[k].still}" alt="${films[k].title}" style="${style}">`;
/** A provider's tile: its colour and its name. */
export const ptile = (k, { size = 76, cls = "", label = true } = {}) => { const p = providers[k]; return `<div class="ptile ${cls}" style="width:${size}px;height:${size}px;background:${p.bg};color:${p.ink}"><span>${p.short}</span>${label ? "" : ""}</div>`; };

const extra = {
  playFill: '<path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" stroke="none"/>',
  pauseFill: '<rect x="6" y="5" width="4.5" height="14" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4.5" height="14" fill="currentColor" stroke="none"/>',
  film: '<rect x="3" y="4" width="18" height="16"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
  tv: '<rect x="3" y="5" width="18" height="12"/><path d="M8 21h8M12 17v4"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  back10: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
};
/** An icon: the system's set first, then the few this canvas adds on the same grid. */
export const ic = (name, size = 18) => extra[name]
  ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block">${extra[name]}</svg>`
  : icon(name, size);

/** A progress line: how far into a film. */
export const prog = (pct, cls = "") => `<div class="prog ${cls}"><i style="width:${pct}%"></i></div>`;

const base = `
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; color: var(--text); background: var(--ground); overflow: hidden; }
.art { display: block; width: 100%; height: 100%; object-fit: cover; }
.ptile { display: grid; place-items: end start; padding: 8px; flex: none; font: 600 13px/1.1 var(--font); }
.prog { height: 3px; background: color-mix(in srgb, currentColor 22%, transparent); }
.prog i { display: block; height: 100%; background: var(--prog, var(--accent)); }
.scroller { display: flex; gap: 10px; overflow: hidden; }
.scroller > * { flex: none; }
.dur { position: absolute; right: 8px; bottom: 8px; padding: 3px 6px; background: rgba(0,0,0,0.72); color: #fff; font: 600 12px/1 var(--font); font-variant-numeric: tabular-nums; }
.navbar { --navbar-scrim: transparent; }
`;

/** The board builder: `B(tokensCss)` answers `(file, title, body, note, { w, h, css, desktop, theme })`. */
export const B = (tokensCss) => (file, title, body, note, { w, h, css = "", desktop = false, theme = "" } = {}) => ({
  file, title, w: w ?? (desktop ? DW : W), h: h ?? (desktop ? DH : H), note,
  html: systemBoard({ title, tokensCss: `${tokensCss}\n${theme ? themeClasses() : ""}`, body: theme ? body.replace('class="screen', `class="theme-${theme} themed screen`) : body, css: `${kitCss}\n${base}\n${css}` })
    .replace('<html lang="en">', desktop ? '<html lang="en" data-size="expanded">' : '<html lang="en" data-size="compact">'),
});

export const screen = (inner, cls = "", style = "") => `<div class="screen ${cls}" style="${style}">${inner}</div>`;

/** The desktop's resume bar along the bottom, after the music reference: what was playing, and back into it. */
export const resumeBar = (k, at, pct, cls = "") => { const x = films[k]; return `<div class="resume ${cls}">${x.poster ? poster(k, "rthumb") : still(k, "rthumb")}<div class="rtxt"><div class="rt">${x.title}</div><div class="caption">${from(k)}</div></div><div class="rmid"><div class="rbtns">${ic("back10", 22)}<span class="rplay">${ic("playFill", 22)}</span>${ic("next", 22)}</div><div class="rline"><span>${at}</span>${prog(pct)}<span>${x.len}</span></div></div><div class="rend">${ic("volume", 20)}${ic("tv", 20)}</div></div>`; };
export const resumeCss = `
.resume { position: absolute; left: 0; right: 0; bottom: 0; height: 88px; display: flex; align-items: center; gap: 16px; padding: 0 28px; background: var(--rbg, #05070b); color: var(--rink, #f2f3f5); z-index: 5; }
.resume .rthumb { width: 56px; height: 56px; flex: none; }
.resume .rtxt { width: 320px; }
.resume .rt { font: 600 16px/1.3 var(--font); }
.resume .caption { color: color-mix(in srgb, currentColor 86%, var(--rbg, #05070b)); }
.resume .rmid { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.resume .rbtns { display: flex; align-items: center; gap: 28px; }
.resume .rplay { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: currentColor; }
.resume .rplay svg { color: var(--rbg, #05070b); }
.resume .rline { display: flex; align-items: center; gap: 12px; width: 640px; font: 12px/1 var(--font); font-variant-numeric: tabular-nums; }
.resume .rline .prog { flex: 1; height: 4px; }
.resume .rend { width: 320px; display: flex; justify-content: flex-end; gap: 22px; opacity: 0.85; }
`;

// The phone's keyboard, as the phone canvas draws it.
const backspaceKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H9l-6 6 6 6h12z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>`;
const shiftKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 4l7 8h-4v7H9v-7H5z"/></svg>`;
const enterKey = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 6v7H6"/><path d="M10 9l-4 4 4 4"/></svg>`;
export const keyboard = (sugg = ["", "", ""]) => `<div class="keys"><div class="sugg">${sugg.map((w) => `<span>${w}</span>`).join("")}</div><div class="kr">${"qwertyuiop".split("").map((c) => `<span class="k">${c}</span>`).join("")}</div><div class="kr in">${"asdfghjkl".split("").map((c) => `<span class="k">${c}</span>`).join("")}</div><div class="kr"><span class="k w">${shiftKey}</span>${"zxcvbnm".split("").map((c) => `<span class="k">${c}</span>`).join("")}<span class="k w">${backspaceKey}</span></div><div class="kr"><span class="k w">&amp;123</span><span class="k">,</span><span class="k sp">space</span><span class="k">.</span><span class="k go">${enterKey}</span></div></div>`;
export const keysCss = `
.keys { position: absolute; left: 0; right: 0; bottom: 0; z-index: 20; display: grid; grid-template-rows: auto repeat(4, 46px); gap: 7px; padding: 8px 3px calc(8px + var(--navbar-clear)); background: var(--kb, #1b1e26); color: var(--kink, #eef0f4); }
.keys .kr { display: flex; gap: 4px; }
.keys .sugg { display: flex; height: 38px; margin: -4px -3px 0; }
.keys .sugg span { flex: 1; display: grid; place-items: center; font: 400 16px/1 var(--font); opacity: 0.8; }
.keys .kr.in { padding: 0 5%; }
.keys .k { display: grid; place-items: center; flex: 1; background: var(--kk, #2c3039); font: 20px/1 var(--font); }
.keys .k.w { flex: 1.5; font-size: 13px; } .keys .k.sp { flex: 5; font-size: 14px; opacity: 0.85; } .keys .k.go { flex: 1.5; background: var(--kgo, #2d7dff); color: var(--kgoink, #fff); }
.keys .k svg { width: 20px; height: 20px; }
`;

/** The player, landscape on a phone (844 × 390) or a desktop: the film's frame, its controls, and
 *  what a concept changes: the accent, the face of the title, the corner chrome and what comes next. */
export const player = (k, { at, pct, left, accent = "#fff", title = "600 17px/1.2", next = "", parts = "", desktop = false, cls = "" } = {}) => {
  const x = films[k];
  return `<div class="player ${desktop ? "dsk" : ""} ${cls}" style="--pa:${accent}">${x.still ? still(k) : poster(k)}
<div class="ptop"><span class="pib" aria-label="Back">${ic("left", desktop ? 26 : 22)}</span><div><div class="pt" style="font:${title} var(--font)">${x.title}</div><div class="pf">${from(k)}${x.year ? `, ${x.year}` : ""}</div></div><span class="sp"></span><span class="pib" aria-label="Cast to a screen">${ic("tv", desktop ? 24 : 20)}</span><span class="pib" aria-label="Captions">${ic("message", desktop ? 24 : 20)}</span></div>
<div class="pmid"><span class="pib">${ic("back10", desktop ? 34 : 28)}</span><span class="pbig">${ic("pauseFill", desktop ? 36 : 30)}</span><span class="pib" style="transform:scaleX(-1)">${ic("back10", desktop ? 34 : 28)}</span></div>
${next}${parts}
<div class="pbot"><span class="tm">${at}</span><div class="pbar"><i style="width:${pct}%"></i><b style="left:${pct}%"></b></div><span class="tm">${left}</span></div></div>`;
};
export const playerCss = `
.player { position: absolute; inset: 0; background: #000; color: #fff; overflow: hidden; }
.player > .art { position: absolute; inset: 0; object-fit: cover; }
.player::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.7) 0, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.8) 100%); }
.player > div, .player > .nextup { z-index: 2; }
.player .ptop { position: absolute; left: 12px; right: 12px; top: 10px; display: flex; align-items: center; gap: 6px; }
.player .ptop .sp { flex: 1; }
.player .pib { display: grid; place-items: center; width: 44px; height: 44px; }
.player .pf { font: 13px/1.3 var(--font); opacity: 0.85; }
.player .pmid { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); display: flex; justify-content: center; align-items: center; gap: 56px; }
.player .pbig { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: rgba(0,0,0,0.45); }
.player .pbot { position: absolute; left: 24px; right: 24px; bottom: 18px; display: flex; align-items: center; gap: 14px; font: 600 13px/1 var(--font); font-variant-numeric: tabular-nums; }
.player .pbar { position: relative; flex: 1; height: 4px; background: rgba(255,255,255,0.3); }
.player .pbar i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--pa); }
.player .pbar b { position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--pa); }
.player .nextup { position: absolute; right: 24px; bottom: 52px; display: flex; gap: 10px; align-items: center; padding: 8px; background: rgba(10,12,18,0.82); }
.player .nextup .th { width: 96px; height: 54px; flex: none; }
.player .nextup .caption { color: rgba(255,255,255,0.8); }
.player .nextup .nm { font: 600 14px/1.25 var(--font); }
.player.dsk .ptop { left: 32px; right: 32px; top: 28px; gap: 12px; }
.player.dsk .pf { font-size: 15px; }
.player.dsk .pmid { gap: 90px; }
.player.dsk .pbig { width: 96px; height: 96px; }
.player.dsk .pbot { left: 48px; right: 48px; bottom: 44px; font-size: 15px; gap: 20px; }
.player.dsk .pbar { height: 6px; }
.player.dsk .pbar b { width: 18px; height: 18px; margin: -9px 0 0 -9px; }
.player.dsk .nextup { right: 48px; bottom: 96px; padding: 12px; gap: 14px; }
.player.dsk .nextup .th { width: 176px; height: 99px; }
.player.dsk .nextup .nm { font-size: 17px; }
`;
/** What comes next, over the player's corner. */
export const nextUp = (k, lead = "Next") => `<div class="nextup"><div class="th">${films[k].still ? still(k) : poster(k, "", "object-position:50% 25%")}</div><div><div class="caption">${lead}</div><div class="nm">${films[k].title}</div><div class="caption">${films[k].len}</div></div></div>`;
export const PW = 844;
export const PH = 390;
