// Concept E, Mustache: Streaming in the grammar of the Mustache home, on the theme's cobalt and
// cream. What waits is said in a few lines (continue, tonight, new); the films are words in blocks,
// each with its poster as the small square an app has on the home. The quietest of the concepts: it
// reads like the phone itself, and the posters stay small until a film is opened.
import { screen, statusBar, navbar, toggle, poster, still, ic, f, from, providers, resumeBar, resumeCss, keyboard, keysCss, player, playerCss, nextUp, PW, PH } from "./common.mjs";

const css = `
.mu { padding-bottom: var(--navbar-clear); --kb: color-mix(in srgb, var(--ground) 80%, #000); --kk: color-mix(in srgb, var(--ground) 82%, var(--text)); --kink: var(--text); --kgo: var(--text); --kgoink: var(--ground); }
.mu .date { padding: 18px 24px 0; }
.mu .hi { padding: 6px 24px 0; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; }
.mu .lines { display: grid; grid-template-columns: 100px 1fr; row-gap: 16px; padding: 22px 24px 0; align-items: baseline; }
.mu .lines .eyebrow { color: var(--text2); }
.mu .lines .v { font: 16px/1.3 var(--font); }
.mu .lines .v span { color: var(--text2); font-size: 14px; }
.mu .blocks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; padding: 30px 24px 0; }
.mu .blk .eyebrow { margin-bottom: 8px; color: var(--text2); }
.mu .w { display: flex; align-items: center; gap: 12px; height: 46px; font: 16px/1.2 var(--font); }
.mu .w .sq { width: 24px; height: 34px; flex: none; }
.mu .w .sq.pv { display: grid; place-items: center; font: 600 12px/1 var(--font); }
.mu .w .sub { margin-left: auto; color: var(--text2); font-size: 14px; }
.mu .bar { height: 3px; margin-top: 4px; background: color-mix(in srgb, var(--text) 25%, transparent); }
.mu .bar i { display: block; height: 100%; background: var(--text); }
/* A film's page */
.mu .ftop { display: flex; align-items: center; height: 48px; padding: 0 8px; flex: none; }
.mu .ib { display: grid; place-items: center; width: 44px; height: 44px; }
.mu .frame { display: flex; gap: 18px; padding: 8px 24px 0; }
.mu .frame .ph { width: 136px; height: 202px; flex: none; padding: 6px; background: var(--text); }
.mu .frame .ph.wide { width: 100%; height: 194px; }
.mu .frame .ttl { font: 300 34px/1.05 var(--font); letter-spacing: -0.01em; }
.mu .frame .from { margin-top: 8px; font: 14px/1.3 var(--font); color: var(--text2); }
.mu .flines { display: grid; grid-template-columns: 100px 1fr; row-gap: 12px; padding: 22px 24px 0; align-items: baseline; }
.mu .flines .v { font: 16px/1.3 var(--font); }
.mu .flines .eyebrow { color: var(--text2); }
.mu .slide { display: flex; align-items: center; gap: 14px; height: 60px; margin: 24px 24px 0; padding: 0 20px; background: var(--text); color: var(--ground); font: 600 17px/1 var(--font); }
.mu .slide svg { color: var(--ground) !important; }
.mu .slide span { margin-left: auto; font-weight: 400; font-size: 15px; }
.mu .twin { display: flex; gap: 8px; margin: 8px 24px 0; }
.mu .twin span { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; height: 48px; background: color-mix(in srgb, var(--text) 12%, transparent); font: 15px/1 var(--font); }
.mu p { margin: 18px 24px 0; font: 15px/1.5 var(--font); }
.mu .quiet { margin: 14px 24px 0; font: 14px/1.45 var(--font); color: var(--text2); }
/* Search */
.mu .q { display: flex; align-items: center; gap: 10px; margin: 18px 24px 0; padding-bottom: 8px; box-shadow: inset 0 -2px 0 var(--text); font: 300 34px/1.1 var(--font); }
.mu .q .caret { width: 2px; height: 34px; background: var(--text); }
.mu .q svg { margin-left: auto; }
.mu .hits { padding: 20px 24px 0; }
/* Providers */
.mu .pr { display: flex; align-items: center; gap: 14px; min-height: 70px; }
.mu .pr .sq { display: grid; place-items: center; width: 40px; height: 40px; flex: none; font: 600 14px/1 var(--font); }
.mu .pr .nm { font: 18px/1.25 var(--font); }
.mu .pr .caption { color: var(--text2); margin-top: 2px; }
${keysCss}
${playerCss}
/* Desktop */
.mud { display: flex; flex-direction: row; gap: 80px; padding: 70px 80px 88px; }
.mud .left { width: 640px; flex: none; }
.mud .date { font: var(--type-eyebrow); letter-spacing: var(--track-eyebrow); text-transform: uppercase; color: var(--text2); }
.mud .hi { margin-top: 10px; font: 300 64px/1.05 var(--font); letter-spacing: -0.02em; }
.mud .lines { display: grid; grid-template-columns: 130px 1fr; row-gap: 20px; margin-top: 40px; align-items: baseline; }
.mud .lines .eyebrow { color: var(--text2); }
.mud .lines .v { font: 20px/1.3 var(--font); }
.mud .lines .v span { color: var(--text2); font-size: 16px; }
.mud .big { display: flex; gap: 28px; margin-top: 48px; }
.mud .big .ph { width: 220px; height: 330px; padding: 8px; background: var(--text); flex: none; }
.mud .big .ttl { font: 300 44px/1.05 var(--font); }
.mud .big .from { margin-top: 8px; font: 16px/1.4 var(--font); color: var(--text2); }
.mud .big p { font: 16px/1.5 var(--font); margin: 16px 0 0; }
.mud .slide { display: inline-flex; align-items: center; gap: 14px; height: 56px; margin-top: 22px; padding: 0 24px; background: var(--text); color: var(--ground); font: 600 17px/1 var(--font); }
.mud .slide svg { color: var(--ground) !important; }
.mud .ghost { display: inline-flex; align-items: center; gap: 12px; height: 56px; margin: 22px 0 0 8px; padding: 0 22px; background: color-mix(in srgb, var(--text) 12%, transparent); font: 17px/1 var(--font); }
.mud .blocks { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px 36px; align-content: start; padding-top: 6px; }
.mud .blk .eyebrow { margin-bottom: 10px; color: var(--text2); }
.mud .w { display: flex; align-items: center; gap: 14px; height: 56px; font: 18px/1.2 var(--font); }
.mud .w .sq { width: 30px; height: 44px; flex: none; }
.mud .w .sq.pv { display: grid; place-items: center; font: 600 12px/1 var(--font); }
/* Desktop: a film */
.mud .fbig { display: flex; gap: 56px; }
.mud .fbig .ph { width: 400px; height: 600px; padding: 10px; background: var(--text); flex: none; }
.mud .fbig .ttl { font: 300 72px/1.02 var(--font); letter-spacing: -0.02em; }
.mud .fbig .flines { display: grid; grid-template-columns: 150px 1fr; row-gap: 16px; margin-top: 34px; align-items: baseline; }
.mud .fbig .flines .eyebrow { color: var(--text2); }
.mud .fbig .flines .v { font: 20px/1.3 var(--font); }
.mud .fbig p { max-width: 640px; margin: 30px 0 0; font: 18px/1.55 var(--font); }
.mud .fbig .quiet { margin-top: 12px; font: 14px/1.4 var(--font); color: var(--text2); }
.mud .side { width: 380px; flex: none; }
${resumeCss}
.mud .resume { --rbg: var(--text); --rink: var(--ground); }
.mud .resume .caption { color: var(--ground); }
`;

const w = (k, sub = "") => `<div class="w"><div class="sq">${f(k).poster ? poster(k) : still(k)}</div><span class="clip">${f(k).title}</span>${sub ? `<span class="sub">${sub}</span>` : ""}</div>`;
const pw = (k) => { const p = providers[k]; return `<div class="w"><div class="sq pv" style="background:${p.bg};color:${p.ink}">${p.short[0]}</div><span>${p.name}</span></div>`; };

const home = screen(`${statusBar()}<div class="date eyebrow">Tuesday · 15 December</div><div class="hi">Tonight, Detour</div>
<div class="lines"><span class="eyebrow">Continue</span><div class="v">Detour <span>· 45 min left</span><div class="bar"><i style="width:33%"></i></div></div>
<span class="eyebrow">New</span><div class="v">Sprite Fright <span>· Blender Studio</span></div>
<span class="eyebrow">Picked</span><div class="v">His Girl Friday <span>· 1940</span></div></div>
<div class="blocks"><div class="blk"><div class="eyebrow">Noir</div>${["hitch", "stranger", "zombie", "night"].map((k) => w(k)).join("")}</div>
<div class="blk"><div class="eyebrow">Silent</div>${["general", "caligari", "cops", "moon"].map((k) => w(k)).join("")}</div></div>
${navbar()}`, "mu");

const block = screen(`${statusBar()}<div class="ftop"><span class="ib" aria-label="Back">${ic("left", 22)}</span></div>
<div class="date eyebrow" style="padding-top:0">Internet Archive · 1,660 films</div><div class="hi">Noir</div>
<div class="hits">${[["detour", "1945"], ["hitch", "1953"], ["stranger", "1946"], ["night", "1968"], ["zombie", "1932"], ["haunted", "1959"], ["bucket", "1959"], ["doe", "1941"], ["godfrey", "1936"], ["jekyll", "1920"], ["star", "1937"]].map(([k, y]) => w(k, y)).join("")}</div>
${navbar()}`, "mu");

const search = screen(`${statusBar()}<div class="date eyebrow">Search every provider</div>
<div class="q">keaton<span class="caret"></span>${ic("x", 22)}</div>
<div class="hits"><div class="eyebrow" style="color:var(--text2);margin-bottom:6px">Internet Archive</div>${w("general", "1926")}${w("cops", "1922")}
<div class="eyebrow" style="color:var(--text2);margin:14px 0 6px">YouTube</div><div class="w"><div class="sq pv" style="background:${providers.youtube.bg};color:#fff">Y</div><span>Nothing for keaton</span></div></div>
${keyboard(["keaton", "keatons", "Buster Keaton"])}${navbar({ keyboard: true })}`, "mu");

const film = screen(`${statusBar()}<div class="ftop"><span class="ib" aria-label="Back">${ic("left", 22)}</span></div>
<div class="frame"><div class="ph">${poster("friday")}</div><div><div class="ttl">His Girl Friday</div><div class="from">Internet Archive<br>public domain</div></div></div>
<div class="flines"><span class="eyebrow">Directed</span><div class="v">Howard Hawks</div><span class="eyebrow">With</span><div class="v">Cary Grant, Rosalind Russell</div><span class="eyebrow">Length</span><div class="v">1 h 32 min · 1940</div></div>
<div class="slide">${ic("playFill", 20)}Play<span>from the start</span></div>
<p>${f("friday").about}</p>
${navbar()}`, "mu");

const filmYt = screen(`${statusBar()}<div class="ftop"><span class="ib" aria-label="Back">${ic("left", 22)}</span></div>
<div class="frame" style="flex-direction:column;gap:14px"><div class="ph wide">${still("agent")}</div><div><div class="ttl">Agent 327: Operation Barbershop</div><div class="from">Blender Studio on YouTube · CC BY</div></div></div>
<div class="flines"><span class="eyebrow">Length</span><div class="v">4 min · 2017</div><span class="eyebrow">Plays in</span><div class="v">YouTube's player</div></div>
<div class="slide">${ic("playFill", 20)}Play<span>4 min</span></div>
<div class="twin"><span>${ic("heart", 18)}Follow Blender Studio</span></div>
<div class="quiet">${f("agent").about}</div>
${navbar()}`, "mu");

const how = { archive: "Plays its own files · download", youtube: "YouTube's player · no download", blender: "Its own files, up to 4K", peertube: "Needs an instance's address", nasa: "Public domain", commons: "Free licences, with credits" };
const prow = (k) => { const p = providers[k]; return `<div class="pr"><div class="sq" style="background:${p.bg};color:${p.ink}">${p.short[0]}</div><div class="grow"><div class="nm">${p.name}</div><div class="caption">${how[k]}</div></div>${toggle(p.on)}</div>`; };
const provs = screen(`${statusBar()}<div class="ftop"><span class="ib" aria-label="Back">${ic("left", 22)}</span></div>
<div class="date eyebrow" style="padding-top:0">Where films come from</div><div class="hi">Providers</div>
<div class="hits" style="padding-top:12px">${Object.keys(providers).map(prow).join("")}<div class="w" style="margin-top:6px"><div class="sq pv" style="background:var(--text);color:var(--ground)">+</div><span>Add a PeerTube instance</span></div></div>
${navbar()}`, "mu");

const offline = screen(`${statusBar({ wifi: false, signal: 0 })}<div class="date eyebrow">Tuesday · 15 December</div><div class="hi">Offline, two films here</div>
<div class="lines"><span class="eyebrow">Network</span><div class="v">None <span>· films stream, so the shelves wait</span></div>
<span class="eyebrow">Downloaded</span><div class="v">Detour, His Girl Friday <span>· 1.4 GB</span></div></div>
<div class="blocks"><div class="blk"><div class="eyebrow">On this phone</div>${w("detour")}${w("friday")}</div>
<div class="blk" style="opacity:.5"><div class="eyebrow">Noir</div>${["hitch", "stranger", "zombie"].map((k) => w(k)).join("")}</div></div>
<div class="slide" style="margin-top:28px">${ic("reload", 20)}Try again</div>
${navbar()}`, "mu");

const play = `<div class="screen">${player("caligari", { at: "31:05", pct: 41, left: "−44:55", accent: "#f3ead8", title: "300 22px/1.1", next: nextUp("general", "Next in silent") })}</div>`;

const desk = `<div class="screen mud"><div class="left"><div class="date">Tuesday · 15 December</div><div class="hi">Good evening, Alan</div>
<div class="lines"><span class="eyebrow">Continue</span><div class="v">Detour <span>· 45 min left</span></div><span class="eyebrow">New</span><div class="v">Sprite Fright <span>· Blender Studio on YouTube</span></div><span class="eyebrow">Providers</span><div class="v">Internet Archive, YouTube, Blender Studio</div></div>
<div class="big"><div class="ph">${poster("friday")}</div><div><div class="ttl">His Girl Friday</div><div class="from">Howard Hawks, 1940 · 1 h 32 min<br>Internet Archive, public domain</div><p>${f("friday").about}</p><span class="slide">${ic("playFill", 20)}Play</span></div></div></div>
<div class="blocks"><div class="blk"><div class="eyebrow">Noir</div>${["detour", "hitch", "stranger", "zombie", "night"].map((k) => w(k)).join("")}</div>
<div class="blk"><div class="eyebrow">Silent</div>${["general", "caligari", "cops", "moon", "potemkin"].map((k) => w(k)).join("")}</div>
<div class="blk"><div class="eyebrow">Open movies</div>${["sprite", "agent", "steel", "cosmos", "bunny"].map((k) => w(k)).join("")}</div>
<div class="blk"><div class="eyebrow">Comedy</div>${["friday", "godfrey", "doe", "cure"].map((k) => w(k)).join("")}</div>
<div class="blk"><div class="eyebrow">Providers</div>${["archive", "youtube", "blender"].map(pw).join("")}</div></div>
${resumeBar("detour", "22:40", 33)}</div>`;

const deskFilm = `<div class="screen mud"><div class="fbig"><div class="ph">${poster("night")}</div><div>
<div class="date">Internet Archive · public domain</div><div class="ttl" style="margin-top:10px">Night of the Living Dead</div>
<div class="flines"><span class="eyebrow">Directed</span><div class="v">George A. Romero</div><span class="eyebrow">With</span><div class="v">Duane Jones, Judith O'Dea</div><span class="eyebrow">Length</span><div class="v">1 h 36 min · 1968</div><span class="eyebrow">Stopped at</span><div class="v">38:12 · 58 min left</div></div>
<span class="slide">${ic("playFill", 20)}Resume</span><span class="ghost">${ic("download", 20)}Download</span>
<p>${f("night").about} Made in Pittsburgh for a little over $100,000, it lost its copyright on its first day in cinemas: the distributor left the notice off the prints.</p>
<div class="quiet">Description from the Internet Archive; credits from Wikidata.</div></div></div>
<div class="side"><div class="date">More horror</div><div style="height:12px"></div>${["zombie", "haunted", "bucket", "jekyll", "caligari"].map((k) => w(k)).join("")}</div>
${resumeBar("night", "38:12", 40)}</div>`;

const deskPlay = `<div class="screen">${player("detour", { at: "22:40", pct: 33, left: "−45:20", accent: "#f3ead8", title: "300 30px/1.1", desktop: true, next: nextUp("hitch", "Next in noir") })}</div>`;

export default (B) => ({
  title: "Mustache",
  date: "Dec 15",
  note: "Streaming in the Mustache home's grammar, on the theme's cobalt and cream: a greeting, what waits in a few lines, and films as words in blocks with their posters as the small squares. It is the calmest and the most carlOS; it is also the one that shows the least art, which suits someone who knows what they want to watch and less someone browsing. It follows the theme: on Forest or Plum it takes those colours.",
  boards: [
    B("MustacheHome.dc.html", "Home: tonight, the lines, films as words", home, "The headline names one film, the next one to watch. The lines are the home's own: continue, new, picked. The blocks are shelves as the home's blocks of apps, each film a word with its poster as the square.", { css, theme: "cobalt" }),
    B("MustacheBlock.dc.html", "A block opened: Noir", block, "A block's name opens it: every film in it as a word, the year at the end of the line. The count above is the provider's.", { css, theme: "cobalt" }),
    B("MustacheSearch.dc.html", "Search: one line, every provider", search, "The query is set in the headline's light face on a cream rule, not in a field. Results group by provider; a provider with nothing says so in one line rather than vanishing.", { css, theme: "cobalt" }),
    B("MustacheFilm.dc.html", "A film from the Archive: His Girl Friday", film, "The poster in a cream frame, the lines (directed, with, length), and Play as the lock's cream bar. Nothing else on the page.", { css, theme: "cobalt" }),
    B("MustacheFilmYouTube.dc.html", "A film from YouTube: Agent 327", filmYt, "A YouTube film leads with its frame; the lines say it plays in YouTube's player. Follow adds the channel's new films to the home's New line.", { css, theme: "cobalt" }),
    B("MustachePlayer.dc.html", "The player, on its side", play, "The same player as every concept, its line and knob in the theme's cream. Next is the next film in the same block.", { css, theme: "cobalt", w: PW, h: PH }),
    B("MustacheProviders.dc.html", "Providers: a list of words and switches", provs, "Each provider in one line: its letter in its colour, its name, how it plays, a switch. Adding a PeerTube instance is the last word.", { css, theme: "cobalt" }),
    B("MustacheOffline.dc.html", "Offline: the headline says what is left", offline, "Offline, the headline says how many films are on the phone; the lines say why the shelves wait. Downloads lead; the other blocks are dimmed until the network is back.", { css, theme: "cobalt" }),
    B("MustacheDesktop.dc.html", "Desktop: the lines and every block", desk, "On a desktop the blocks take the width: every shelf at once, providers as one more block. The resume bar is cream on cobalt, as the lock's slide is.", { css, theme: "cobalt", desktop: true }),
    B("MustacheDesktopFilm.dc.html", "Desktop: a film, Night of the Living Dead", deskFilm, "The poster at 400 px in its cream frame, the title at 72 px, the lines, Resume as the cream bar and Download beside it; more of the same block down the right.", { css, theme: "cobalt", desktop: true }),
    B("MustacheDesktopPlayer.dc.html", "Desktop: the player", deskPlay, "Full screen, the still from Commons; the line and knob in cream.", { css, theme: "cobalt", desktop: true }),
  ],
});
