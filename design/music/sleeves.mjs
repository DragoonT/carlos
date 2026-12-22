import { palette } from "../system/tokens.mjs";

// Record sleeves, drawn: flat fields, one shape and the title set large, after the sleeves Cesar
// Villela drew for Elenco in Rio in the 1960s. They stand in for the pictures inside the person's
// files, and `plain` is what carlOS draws for a record that has none. Only the theme's colours.
// A sleeve keeps its own paper and ink, whatever colours the screen around it.
// (Palette recolours the apps' tiles; a record's picture is never recoloured.)
const V = (name) => (name === "text" ? "var(--paper)" : name === "layer" ? "var(--press)" : palette[name]);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const words = (lines, { x = 20, y = 270, size = 40, fill = V("text"), weight = 700, gap = 0.94, anchor = "start" } = {}) =>
  lines.map((line, i) => `<text x="${x}" y="${y - (lines.length - 1 - i) * size * gap}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}" letter-spacing="${-size * 0.025}">${esc(line)}</text>`).join("");
const field = (fill) => `<rect width="300" height="300" fill="${fill}"/>`;
const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

export const records = {
  lamina: { title: "A Terceira Lâmina", artist: "Zé Ramalho", year: 1981, songs: 11, field: "layer", ink: "text", art: () =>
    field(V("layer")) + `<path d="M58 0h44v130l-44 34zM128 0h44v150l-44 34z" fill="${V("text")}"/><path d="M198 0h44v300l-44 34z" fill="${V("amber")}"/>` + words(["A Terceira", "Lâmina"], { size: 37, y: 272 }) },
  raul: { title: "Canta Raul Seixas", artist: "Zé Ramalho", year: 2001, songs: 11, field: "crimson", ink: "text", art: () =>
    field(V("crimson")) + dot(150, 118, 84, V("text")) + bar(0, 108, 300, 20, V("crimson")) + words(["Canta Raul"], { size: 48, y: 276 }) },
  nordestina: { title: "Nação Nordestina", artist: "Zé Ramalho", year: 2000, songs: 20, field: "amber", ink: "layer", art: () =>
    field(V("amber")) + `<path d="M0 0h300L150 150z" fill="${V("layer")}"/><path d="M75 0h150L150 75z" fill="${V("text")}"/>` + words(["Nação", "Nordestina"], { size: 45, y: 276, fill: V("layer") }) },
  sentidos: { title: "Ao Vivo em Todos os Sentidos", artist: "Zé Ramalho", year: 2003, songs: 20, field: "text", ink: "layer", art: () =>
    field(V("text")) + [0, 1, 2, 3].map((i) => dot(52 + i * 65, 74, 24, i === 2 ? V("crimson") : V("layer"))).join("") + words(["Todos os", "Sentidos"], { size: 52, y: 270, fill: V("layer") }) },
  cavalo: { title: "Cavalo de Pau", artist: "Alceu Valença", year: 1982, songs: 8, field: "orange", ink: "layer", art: () =>
    field(V("orange")) + `<path d="M150 190V20a86 86 0 0 1 86 86v84z" fill="${V("layer")}"/>` + bar(126, 20, 24, 170, V("text")) + words(["Cavalo", "de Pau"], { size: 50, y: 278, fill: V("layer") }) },
  lunar: { title: "Forró Lunar", artist: "Alceu Valença", year: 2001, songs: 10, field: "night", ink: "text", art: () =>
    field(V("night")) + dot(204, 84, 68, V("text")) + dot(176, 70, 58, V("night")) + words(["Forró", "Lunar"], { size: 60, y: 274 }) },
  chuva: { title: "Sol e Chuva", artist: "Alceu Valença", year: 1997, songs: 14, field: "cyan", ink: "layer", art: () =>
    field(V("cyan")) + dot(72, 72, 46, V("amber")) + [0, 1, 2, 3, 4].map((i) => bar(150 + i * 30, 26 + (i % 2) * 24, 8, 130, V("layer"))).join("") + words(["Sol e Chuva"], { size: 48, y: 272, fill: V("layer") }) },
  exodus: { title: "Exodus", artist: "Bob Marley", year: 1977, songs: 10, field: "amber", ink: "layer", art: () =>
    field(V("amber")) + bar(0, 0, 300, 62, V("emerald")) + bar(0, 238, 300, 62, V("crimson")) + words(["Exodus"], { size: 86, y: 180, x: 14, fill: V("layer") }) },
  kaya: { title: "Kaya", artist: "Bob Marley", year: 1978, songs: 10, field: "emerald", ink: "text", art: () =>
    field(V("emerald")) + dot(150, 300, 158, V("amber")) + dot(150, 300, 100, V("crimson")) + words(["Kaya"], { size: 96, y: 98, x: 16 }) },
  survival: { title: "Survival", artist: "Bob Marley", year: 1979, songs: 10, field: "layer", ink: "text", art: () =>
    field(V("layer")) + ["emerald", "amber", "crimson", "text"].map((c, i) => bar(20 + i * 66, 20, 60, 176, V(c))).join("") + words(["Survival"], { size: 66, y: 268, x: 17 }) },
  natty: { title: "Natty Dread", artist: "Bob Marley", year: 1974, songs: 9, field: "crimson", ink: "text", art: () =>
    field(V("crimson")) + [0, 1, 2, 3, 4, 5].map((i) => bar(0, 20 + i * 24, 300 - i * 42, 10, V("text"))).join("") + words(["Natty", "Dread"], { size: 60, y: 276 }) },
  meddle: { title: "Meddle", artist: "Pink Floyd", year: 1971, songs: 6, field: "teal", ink: "layer", art: () =>
    field(V("teal")) + [110, 82, 54, 26].map((r, i) => dot(210, 104, r, i % 2 ? V("teal") : V("layer"))).join("") + words(["Meddle"], { size: 74, y: 274, x: 16, fill: V("layer") }) },
  animals: { title: "Animals", artist: "Pink Floyd", year: 1977, songs: 5, field: "steel", ink: "text", art: () =>
    field(V("steel")) + [0, 1, 2, 3].map((i) => bar(36 + i * 62, 30 + (i === 1 || i === 2 ? 34 : 0), 28, 150, V("text"))).join("") + bar(0, 156, 300, 26, V("magenta")) + words(["Animals"], { size: 68, y: 270, x: 16 }) },
  wish: { title: "Wish You Were Here", artist: "Pink Floyd", year: 1975, songs: 5, field: "text", ink: "layer", art: () =>
    field(V("text")) + bar(20, 20, 124, 168, V("orange")) + bar(156, 20, 124, 168, V("layer")) + words(["Wish You", "Were Here"], { size: 46, y: 278, fill: V("layer") }) },
  relics: { title: "Relics", artist: "Pink Floyd", year: 1971, songs: 11, field: "magenta", ink: "text", art: () =>
    field(V("magenta")) + `<path d="M0 190L75 60l75 130zM150 190L225 60l75 130z" fill="${V("text")}"/>` + words(["Relics"], { size: 82, y: 272, x: 16 }) },
  fya: { title: "Fya", artist: "Dezarie", year: 2001, songs: 14, field: "crimson", ink: "text", art: () =>
    field(V("crimson")) + `<path d="M200 18c46 43 63 72 63 98a63 63 0 0 1-126 0c0-26 17-55 63-98z" fill="${V("amber")}"/>` + words(["Fya"], { size: 104, y: 278, x: 14 }) },
};

// A record with no picture: its name as large as it fits, and one dot, on the artist's colour.
export const plain = { title: "Best Brazilian music", artist: "Many artists", year: 0, songs: 142, field: "ground", ink: "text", art: () =>
  field(V("magenta")) + words(["Best", "Brazilian", "music"], { size: 61, y: 270, x: 18 }) + dot(256, 48, 24, V("text")) };
records.mixed = plain;
records.belchior = { title: "Belchior", artist: "Belchior", year: 0, songs: 14, field: "mauve", ink: "text", art: () =>
  field(V("teal")) + words(["Belchior"], { size: 66, y: 268, x: 17, fill: V("layer") }) + dot(256, 48, 24, V("layer")) };

/** A sleeve as a picture filling its box, named for a screen reader. */
export const sleeve = (id, extra = "") => {
  const r = records[id];
  return `<svg class="sleeve" viewBox="0 0 300 300" role="img" aria-label="${esc(r.title)}, ${esc(r.artist)}" ${extra}>${r.art()}</svg>`;
};
