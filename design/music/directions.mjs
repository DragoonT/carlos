// The Music canvas: the phone's music app, drawn again from the collection a person really has: a few
// artists with many records, folders of mixed songs, and many records with no picture. Cobalt, the
// phone's default theme, under everything; the controls are the home's own music line, grown.
import { icon, board as systemBoard } from "../system/board.mjs";
import { statusBar, navbar, pivots, button, field } from "../system/tags.mjs";
import { themeClasses } from "../system/tokens.mjs";
import { records, sleeve } from "./sleeves.mjs";

const W = 390;
const H = 844;

const css = `
${themeClasses()}
:root { --paper: #f3ead8; --press: #2a2320; }
.phone { position: absolute; inset: 0; display: flex; flex-direction: column; overflow: hidden; background: var(--ground); color: var(--text); }
.sleeve { display: block; width: 100%; aspect-ratio: 1; font-family: var(--font); }
.places { flex: none; padding: 4px 16px 0; }
.phone .places lc-segmented.pivots { --lc-segmented-font-size: 38px; --lc-segmented-gap: 20px; }
.clip { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.num { font-feature-settings: "tnum"; }
.body { flex: 1; min-height: 0; overflow: hidden; }

/* The player's controls: the glyphs of the home's music line, larger; play is the one solid block. */
.controls { display: flex; align-items: center; justify-content: space-between; }
.controls span { display: grid; place-items: center; width: 48px; height: 56px; }
.controls .go { width: 76px; height: 76px; background: var(--text); color: var(--ground); }
.controls .off { color: var(--text3); }
.scrub { display: grid; grid-template-columns: 1fr auto; row-gap: 10px; font: 400 14px/1 var(--font); color: var(--text2); }
.scrub .line { grid-column: 1 / -1; position: relative; height: 4px; background: color-mix(in srgb, var(--text) 30%, transparent); }
.scrub .line i { position: absolute; inset: 0 auto 0 0; background: var(--text); }
.scrub .line b { position: absolute; top: -6px; width: 4px; height: 16px; background: var(--text); }

/* The strip: what plays, over the list, above the bar. */
.strip { flex: none; display: flex; align-items: center; gap: 12px; height: 64px; margin-bottom: var(--navbar-clear); padding-right: 8px; background: var(--field); }
.strip .sleeve { width: 64px; flex: none; }
.strip .t { flex: 1; min-width: 0; font: 400 16px/1.25 var(--font); }
.strip .t small { display: block; font: 400 13px/1.3 var(--font); }
.strip span { display: grid; place-items: center; width: 48px; height: 48px; }

/* The crate: an artist's name on the divider, the records standing behind it. */
.crate { padding: 16px 0 0 16px; }
.crate h2 { display: flex; align-items: baseline; gap: 10px; margin: 0; font: 300 28px/1.15 var(--font); letter-spacing: -0.01em; }
.crate h2 small { font: 400 14px/1 var(--font); letter-spacing: 0; color: var(--text2); }
.crate .stand { display: flex; gap: 6px; margin-top: 9px; }
.crate .rec { flex: none; width: 128px; }
.crate.first .rec { width: 184px; }
.now1 { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 20px 16px 6px; }
.song { margin: 0; font: 300 38px/1.08 var(--font); letter-spacing: -0.015em; }
.from { margin-top: 6px; font: 400 17px/1.35 var(--font); color: var(--text2); }
.next { display: flex; align-items: center; gap: 12px; padding: 0 16px; min-height: 48px; margin-bottom: var(--navbar-clear); font: 400 16px/1.3 var(--font); }
.next small { font: inherit; color: var(--text2); }

/* A page inside the app: its name, then what it holds. The bar's Back leaves it. */
.name { margin: 0; padding: 4px 16px 0; font: 300 34px/1.12 var(--font); letter-spacing: -0.01em; }
.under { padding: 4px 16px 0; font: 400 15px/1.4 var(--font); color: var(--text2); }
.top { display: flex; gap: 16px; padding: 14px 16px 12px; }
.top .rec { width: 184px; flex: none; }
.top .side { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
.top .side p { margin: 0; font: 400 16px/1.4 var(--font); color: var(--text2); }
.acts { display: flex; align-items: center; gap: 8px; }
.go { display: grid; place-items: center; flex: none; width: 76px; height: 76px; background: var(--text); color: var(--ground); }
.acts .also { display: grid; place-items: center; width: 56px; height: 56px; }

/* A song's row: its number or its artist, its name, its length. */
.song-row { position: relative; display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 16px; font: 400 17px/1.25 var(--font); }
.song-row .no { width: 24px; flex: none; color: var(--text2); font-size: 15px; }
.song-row .what { flex: 1; min-width: 0; }
.song-row .what small { display: block; font: 400 13px/1.35 var(--font); color: var(--text2); }
.song-row .len { flex: none; font-size: 14px; color: var(--text2); }
/* The playing row stands on the field's darker ground: a fifth of Cobalt's accent leaves its words at 3.8:1. */
.song-row.on { background: var(--field); }
.song-row.on::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 4px; background: var(--accent); }
.song-row.on .no, .song-row.on .len { color: var(--text); }
.song-row.gone { color: var(--text2); }
.tall .song-row { min-height: 60px; }

/* Records in a grid: the sleeves carry their own names; an artist's carry their year. */
.shelf { display: grid; gap: 6px; }
.shelf.three { grid-template-columns: repeat(3, 1fr); margin-top: 14px; }
.shelf.two { grid-template-columns: repeat(2, 1fr); padding: 0 16px; gap: 12px 6px; }
.shelf .yr { margin-top: 6px; font: 400 14px/1.3 var(--font); color: var(--text2); }

/* Songs by name: the letter stands large, and the alphabet runs down the edge under the thumb. */
.find { padding: 12px 16px 4px; }
.find .fieldadd, .find lc-search { display: block; width: 100%; max-width: none; }
.find input { font-size: 16px; }
.letter { margin: 0; padding: 10px 16px 0; font: 300 34px/1.1 var(--font); }
.az { position: absolute; right: 0; top: 176px; bottom: 134px; width: 44px; display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; padding-right: 10px; font: 600 12px/1 var(--font); color: var(--text2); z-index: 3; }
.az b { color: var(--text); }
.withaz { padding-right: 30px; }

/* The words under the song while it opens, or when it cannot be played. */
.go.opening { position: relative; }
.go.opening::before, .go.opening::after { content: ""; position: absolute; left: 14px; bottom: 12px; height: 4px; }
.go.opening::before { width: 48px; background: color-mix(in srgb, var(--ground) 30%, transparent); }
.go.opening::after { width: 22px; background: var(--ground); }
.say { min-height: 28px; font: 400 16px/1.4 var(--font); }
.say.t { color: var(--text2); }
.acts2 { display: flex; gap: 10px; }

/* Up next: a sheet in the theme's second colour. */
.scrim { position: absolute; inset: 0; z-index: 20; background: var(--scrim); }
.sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 22; padding: 10px 0 calc(var(--navbar-clear) + 4px); background: var(--layer); color: var(--layer-text); --text: var(--layer-text); --text2: var(--layer-text2); --accent: var(--layer-text); --field: var(--layer-quiet); box-shadow: var(--shadow4); }
.sheet .grip { width: 36px; height: 4px; margin: 0 auto 12px; background: var(--layer-text2); }
.sheet h2 { margin: 0 16px 8px; font: 300 28px/1.15 var(--font); }

/* While the folder is read, and when it is empty. */
.reading { padding: 14px 16px 0; font: 400 15px/1.4 var(--font); }
.reading .line { height: 4px; margin-top: 8px; background: color-mix(in srgb, var(--text) 30%, transparent); }
.reading .line i { display: block; height: 100%; background: var(--text); }
.bare { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px; padding: 0 16px calc(var(--navbar-clear) + 40px); }
.bare h1 { margin: 0; font: 300 44px/1.05 var(--font); letter-spacing: -0.02em; }
.bare p { margin: 0; font: 400 17px/1.45 var(--font); color: var(--text2); }
.bare .fan { display: flex; gap: 6px; margin: 0 -16px 18px 0; }
.bare .fan i { flex: none; width: 128px; height: 128px; background: var(--field); }
`;
// The pause bars solid, as the play triangle and the skips are.
const pause = (px) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="currentColor" style="display:block"><rect x="5.5" y="4" width="4.5" height="16"/><rect x="14" y="4" width="4.5" height="16"/></svg>`;
const scrub = (at, left, share) => `<div class="scrub num"><div class="line"><i style="width:${share}%"></i><b style="left:${share}%"></b></div><span>${at}</span><span>-${left}</span></div>`;
const controls = () => `<div class="controls"><span class="off" aria-label="Shuffle, off">${icon("shuffle", 24)}</span><span aria-label="Previous">${icon("prev", 30)}</span><span class="go" aria-label="Pause">${pause(36)}</span><span aria-label="Next">${icon("next", 30)}</span><span class="off" aria-label="Repeat, off">${icon("repeat", 24)}</span></div>`;
const strip = (id, song) => `<div class="strip">${sleeve(id)}<div class="t"><div class="clip">${song}</div><small class="clip">${records[id].artist}</small></div><span aria-label="Pause">${pause(26)}</span><span aria-label="Next">${icon("next", 24)}</span></div>`;
const phone = (inner, { theme = "", over = "" } = {}) => `<div class="phone${theme ? " theme-" + theme : ""}">${statusBar()}${inner}${navbar()}${over}</div>`;
const places = (on = 0) => `<div class="places">${pivots(["artists", "records", "songs"], on)}</div>`;
const play = (px) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="currentColor" style="display:block"><path d="M6 3.5v17l14.5-8.5z"/></svg>`;
const count = (n, one) => `${n} ${one}${n === 1 ? "" : "s"}`;

const crate = (name, n, ids, first = false) => `<section class="crate${first ? " first" : ""}"><h2>${name}<small>${count(n, "record")}</small></h2><div class="stand">${ids.map((id) => `<div class="rec">${sleeve(id)}</div>`).join("")}</div></section>`;
const row = (no, title, len, { on = false, sub = "", cls = "" } = {}) => `<div class="song-row${on ? " on" : ""} ${cls}">${no === null ? "" : `<span class="no num">${no}</span>`}<div class="what"><div class="clip">${title}</div>${sub ? `<small class="clip">${sub}</small>` : ""}</div>${len ? `<span class="len num">${len}</span>` : ""}</div>`;

const crates = `${crate("Zé Ramalho", 7, ["lamina", "nordestina", "raul"], true)}
${crate("Alceu Valença", 6, ["cavalo", "lunar", "chuva"])}
${crate("Bob Marley", 12, ["exodus", "kaya", "survival"])}`;
const crateScreen = (theme) => phone(`${places()}<div class="body">${crates}</div>${strip("lamina", "Galope rasante")}`, { theme });

const artistBoard = phone(`<h1 class="name">Bob Marley</h1><div class="under">12 records, 176 songs</div><div class="body"><div class="acts" style="padding:14px 16px 16px"><span class="go" aria-label="Play all">${play(34)}</span><span class="also" aria-label="Shuffle all">${icon("shuffle", 26)}</span></div><div class="shelf two">${["natty", "exodus", "kaya", "survival"].map((id) => `<div>${sleeve(id)}<div class="yr num">${records[id].year}</div></div>`).join("")}</div></div>${strip("lamina", "Galope rasante")}`);

const recordsBoard = phone(`${places(1)}<div class="body"><div class="shelf three">${["lamina", "animals", "sentidos", "belchior", "mixed", "raul", "cavalo", "exodus", "lunar", "fya", "kaya", "meddle", "nordestina", "natty", "relics"].map((id) => `<div>${sleeve(id)}</div>`).join("")}</div></div>${strip("lamina", "Galope rasante")}`);

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => (l === "C" ? `<b>${l}</b>` : `<span>${l}</span>`)).join("");
const songsBoard = phone(`${places(2)}<div class="find">${field({ text: "Find a song, artist or record", touch: true })}</div><div class="body withaz tall"><h2 class="letter">C</h2>${row(null, "Canção agalopada", "4:32", { sub: "Zé Ramalho" })}${row(null, "Cavalo de Pau", "3:58", { sub: "Alceu Valença" })}${row(null, "Cavalos do cão", "3:41", { sub: "Zé Ramalho" })}${row(null, "Como Dois Animais", "4:09", { sub: "Alceu Valença" })}${row(null, "Como nossos pais", "4:41", { sub: "Belchior" })}<h2 class="letter">D</h2>${row(null, "Dia dos adultos", "3:27", { sub: "Zé Ramalho" })}</div><div class="az" aria-hidden="true">${letters}</div>${strip("lamina", "Galope rasante")}`);

const findBoard = phone(`${places(2)}<div class="find">${field({ value: "tropic", text: "Find", touch: true })}</div><div class="body tall"><div class="under" style="padding-bottom:6px">2 songs</div>${row(null, "Tropicana", "3:10", { sub: "Alceu Valença, Cavalo de Pau" })}${row(null, "Morena Tropicana", "3:12", { sub: "Alceu Valença, Best Brazilian music" })}</div>${strip("lamina", "Galope rasante")}`);

const lamina = [["Canção agalopada", "4:32"], ["Filhos de Ícaro", "3:50"], ["A terceira lâmina", "4:19"], ["Um pequeno xote", "3:05"], ["Atrás do balcão", "3:36"], ["Galope rasante", "4:19"], ["Kamikaze", "3:22"], ["Violar", "2:48"], ["Cavalos do cão", "3:41"]];
const recordBoard = phone(`<h1 class="name">A Terceira Lâmina</h1><div class="top"><div class="rec">${sleeve("lamina")}</div><div class="side"><p>Zé Ramalho<br>1981<br>11 songs, 41 min</p><div class="acts"><span class="go" aria-label="Pause">${pause(36)}</span><span class="also" aria-label="Shuffle">${icon("shuffle", 26)}</span></div></div></div><div class="body">${lamina.map(([t, l], i) => row(i + 1, t, l, { on: i === 5 })).join("")}</div>${strip("lamina", "Galope rasante")}`);

const mixBoard = phone(`<h1 class="name">Best Brazilian music</h1><div class="top"><div class="rec">${sleeve("mixed")}</div><div class="side"><p>Many artists<br>142 songs<br>9 h 20 min</p><div class="acts"><span class="go" aria-label="Play">${play(34)}</span><span class="also" aria-label="Shuffle">${icon("shuffle", 26)}</span></div></div></div><div class="body tall">${[["Trem das Onze", "Adoniran Barbosa", "3:01"], ["Anunciação", "Alceu Valença", "4:18"], ["La Belle de Jour", "Alceu Valença", "3:35"], ["Apesar de Você", "Benito Di Paula", "3:46"], ["Você Não Soube Me Amar", "Blitz", "4:22"], ["As Rosas Não Falam", "Cartola", "2:52"], ["Nego Dito", "Branca Di Neve", "3:30"]].map(([t, a, l]) => row(null, t, l, { sub: a })).join("")}</div>${strip("lamina", "Galope rasante")}`);

const nowScreen = ({ id = "lamina", title = "Galope rasante", middle, controlsHtml = controls(), next = "Kamikaze", size = "", theme = "", over = "", from } = {}) =>
  phone(`${sleeve(id)}<div class="now1"><div><h1 class="song" ${size}>${title}</h1><div class="from clip">${from ?? `${records[id].artist}, ${records[id].title}`}</div></div>${middle ?? scrub("1:38", "2:41", 38)}${controlsHtml}</div><div class="next"><span class="clip"><small>Next</small>&ensp;${next}</span></div>`, { theme, over });

const openingControls = controls().replace('<span class="go" aria-label="Pause">', '<span class="go opening" aria-label="Opening">');
const openingBoard = nowScreen({ title: "Kamikaze", next: "Violar", middle: `<div class="say t">Opening the song</div>`, controlsHtml: openingControls });
const failedBoard = nowScreen({ title: "Violar", next: "Cavalos do cão", middle: `<div class="say">This song's file is damaged and cannot be played.</div>`, controlsHtml: `<div class="acts2">${button("Play the next song", { primary: true, touch: true })}${button("Try again", { touch: true })}</div>` });
const longBoard = nowScreen({ id: "belchior", title: "Apenas um rapaz latino&#8209;americano", size: 'style="font-size:30px"', from: "Belchior", next: "Medo de avião", middle: scrub("0:42", "3:35", 16) });

const queueSheet = `<div class="scrim"></div><section class="sheet"><div class="grip"></div><h2>Up next</h2>${[["Galope rasante", "4:19", true], ["Kamikaze", "3:22"], ["Violar", "2:48"], ["Cavalos do cão", "3:41"], ["Ave de prata", "3:55"], ["Dia dos adultos", "3:27"]].map(([t, l, on]) => row(null, t, l, { on })).join("")}</section>`;
const queueBoard = nowScreen({ over: queueSheet });

const readingBoard = phone(`${places()}<div class="reading num">Reading your music, 412 of 1,246 songs<div class="line"><i style="width:33%"></i></div></div><div class="body">${crate("Alceu Valença", 6, ["cavalo", "lunar", "chuva"])}${crate("Belchior", 1, ["belchior"])}${crate("Bob Marley", 12, ["exodus", "kaya", "survival"])}</div><div style="height:var(--navbar-clear);flex:none"></div>`);
const emptyBoard = phone(`<div class="bare"><div class="fan"><i></i><i></i><i></i></div><h1>No music yet</h1><p>Copy songs to the Music folder, from a computer or in Files. They show up here on their own, a record for each folder.</p><div style="margin-top:8px">${button("Open the Music folder", { primary: true, touch: true })}</div></div>`);

export default (tokensCss) => {
  const B = (file, title, body, note) => ({ file, title, w: W, h: H, note, html: systemBoard({ title, tokensCss, body, css }) });
  return {
    title: "carlOS · Music (Compact)",
    bands: [
      { title: "The crate", date: "Dec 22", note: "A record shop's crate: the artist's name is the divider and the records stand behind it. It follows the collection a person really has, a few artists with many records, so 74 folders become some twenty names. Three places: artists, records, songs. A folder is a record: the tags inside it name its songs, never split it.", boards: [
        B("Crate.dc.html", "Artists: their records behind them", crateScreen(""), "The artist last played comes first and larger, the rest by name. A row moves under the finger; the name opens the artist. The strip is what plays: a tap opens it."),
        B("Artist.dc.html", "An artist", artistBoard, "Records by year. Play starts the first record; shuffle mixes all twelve."),
        B("Records.dc.html", "Records: every sleeve, edge to edge", recordsBoard, "By name. The sleeves carry their own names, so nothing is written under them; each has its name for a screen reader."),
        B("Songs.dc.html", "Songs: by name", songsBoard, "A thumb down the alphabet jumps to the letter. The list draws only the rows on the screen, so 1,246 songs scroll like twenty."),
        B("Find.dc.html", "Songs: found", findBoard, "Accents and capitals do not matter: tropic finds Tropicana, lamina finds Lâmina."),
      ] },
      { title: "A record", date: "Dec 22", note: "The sleeve, one big play, the songs. A song tapped plays from there to the end of the record.", boards: [
        B("Record.dc.html", "A record, one of its songs playing", recordBoard, "The song playing is the selected row. The play block shows pause because this record is the one playing."),
        B("Mix.dc.html", "A folder of mixed songs", mixBoard, "A folder with many artists stays one record; each song then says whose it is, and there are no track numbers, which would come from other albums."),
      ] },
      { title: "Now playing", date: "Dec 22", note: "The sleeve from edge to edge, then the home's music line grown to the size of a screen. The cream block is the one solid thing, and it is play. A press always answers: the song opens, or the screen says why not.", boards: [
        B("Now.dc.html", "Now playing", nowScreen(), "The line is dragged to move in the song. A swipe on the sleeve goes to the next or the previous song."),
        B("NowOpening.dc.html", "The song is opening", openingBoard, "Shown at once on the press, and only if the song is not already sounding: the block keeps its place and a line runs inside it, under the bars."),
        B("NowFailed.dc.html", "The song cannot be played", failedBoard, "Says what is wrong and what to do. In a queue it moves on by itself after five seconds."),
        B("NowLong.dc.html", "A long name, and no picture", longBoard, "Past two lines the name steps down to 30 px, then ends in an ellipsis. The sleeve is the one carlOS draws."),
        B("NowQueue.dc.html", "Up next", queueBoard, "A tap on Next raises the queue as a sheet in the theme's second colour. A tap plays that song; a swipe takes it out."),
      ] },
      { title: "First time", date: "Dec 22", note: "Music can be used while it is still reading: what was found is already there and plays.", boards: [
        B("Reading.dc.html", "Reading the folder for the first time", readingBoard, "Only the first time, or after many songs were copied. After that the crate is there as the app opens."),
        B("Empty.dc.html", "No music yet", emptyBoard, "The empty crate, what goes in it, and the folder to put it in."),
      ] },
      { title: "In other themes", date: "Dec 22", note: "Music brings no colours of its own: the ground, the ink and the play block are the theme's. Only the sleeves are colourful.", boards: [
        B("CratePalette.dc.html", "Palette", crateScreen("palette"), ""),
        B("CrateDay.dc.html", "Day", crateScreen("day"), ""),
        B("NowNight.dc.html", "Night", nowScreen({ theme: "night" }), ""),
      ] },
    ],
  };
};
