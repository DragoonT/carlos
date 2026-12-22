/**
 * @file The fixture the browser tests and the screenshots draw: about twelve artists and forty
 * records, some with generated cover data URLs and the rest drawing the sleeve carlOS makes. Names
 * are the ones the design boards use; the extra records fill the crate counts and scroll.
 */
import album from "../src/models/album.js";
import track from "../src/models/track.js";

/** @typedef {{ id: string, album: string, title: string, artist: string, track: number, duration: number }} FixtureTrack */
/** @typedef {{ id: string, name: string, artist: string, year: number, system: boolean, tracks: FixtureTrack[] }} FixtureAlbum */

/**
 * @param {string} title
 * @returns {{ title: string, duration: number }}
 */
const parse = (title) => {
  const match = /^(.*?)\s+(\d+):(\d+)$/.exec(title);
  if (match === null) return { title, duration: 180 };
  return { title: match[1] ?? title, duration: Number(match[2]) * 60 + Number(match[3]) };
};

/**
 * @param {string} albumId
 * @param {string} artist
 * @param {string[]} rows
 * @param {number} [start]
 * @returns {FixtureTrack[]}
 */
const tracksOf = (albumId, artist, rows, start = 1) =>
  rows.map((row, index) => {
    const parsed = parse(row);
    return { id: `${albumId}-t${start + index}`, album: albumId, title: parsed.title, artist, track: start + index, duration: parsed.duration };
  });

/**
 * @param {string} albumId
 * @param {string} artist
 * @param {number} count
 * @param {number} [start]
 * @returns {FixtureTrack[]}
 */
const filler = (albumId, artist, count, start = 1) =>
  Array.from({ length: count }, (_, index) => ({
    id: `${albumId}-f${start + index}`,
    album: albumId,
    title: `Track ${start + index}`,
    artist,
    track: start + index,
    duration: 185 + ((index * 17) % 70),
  }));

/**
 * @param {string} id
 * @param {string} name
 * @param {string} artist
 * @param {number} year
 * @param {FixtureTrack[]} tracks
 * @returns {FixtureAlbum}
 */
const make = (id, name, artist, year, tracks) => ({ id, name, artist, year, system: false, tracks });

const laminaRows = [
  "Canção agalopada 4:32",
  "Filhos de Ícaro 3:50",
  "A terceira lâmina 4:19",
  "Um pequeno xote 3:05",
  "Atrás do balcão 3:36",
  "Galope rasante 4:19",
  "Kamikaze 3:22",
  "Violar 2:48",
  "Cavalos do cão 3:41",
  "Ave de prata 3:55",
  "Dia dos adultos 3:27",
];

const mixTracks = [
  { id: "mixed-t1", album: "mixed", title: "Trem das Onze", artist: "Adoniran Barbosa", track: 1, duration: 181 },
  { id: "mixed-t2", album: "mixed", title: "Anunciação", artist: "Alceu Valença", track: 2, duration: 258 },
  { id: "mixed-t3", album: "mixed", title: "La Belle de Jour", artist: "Alceu Valença", track: 3, duration: 215 },
  { id: "mixed-t4", album: "mixed", title: "Apesar de Você", artist: "Benito Di Paula", track: 4, duration: 226 },
  { id: "mixed-t5", album: "mixed", title: "Você Não Soube Me Amar", artist: "Blitz", track: 5, duration: 262 },
  { id: "mixed-t6", album: "mixed", title: "As Rosas Não Falam", artist: "Cartola", track: 6, duration: 172 },
  { id: "mixed-t7", album: "mixed", title: "Nego Dito", artist: "Branca Di Neve", track: 7, duration: 210 },
  { id: "mixed-t8", album: "mixed", title: "Morena Tropicana", artist: "Alceu Valença", track: 8, duration: 232 },
  ...Array.from({ length: 134 }, (_, index) => ({
    id: `mixed-f${index + 1}`,
    album: "mixed",
    title: `Track ${index + 9}`,
    artist: "Alceu Valença",
    track: index + 9,
    duration: 232,
  })),
];

const bobCounts = [9, 10, 10, 10, 17, 18, 17, 17, 17, 18, 18, 17];

/** @type {FixtureAlbum[]} */
export const FIXTURE = [
  make("lamina", "A Terceira Lâmina", "Zé Ramalho", 1981, tracksOf("lamina", "Zé Ramalho", laminaRows)),
  make("nordestina", "Nação Nordestina", "Zé Ramalho", 2000, tracksOf("nordestina", "Zé Ramalho", ["Nordestina 4:10", "Asa branca 3:04", "Súplica cearense 3:12", "Vozes da seca 3:40"])),
  make("raul", "Canta Raul Seixas", "Zé Ramalho", 2001, tracksOf("raul", "Zé Ramalho", ["Canta Raul 3:05", "Sociedade alternativa 3:42", "Metamorfose ambulante 3:36"])),
  make("sentidos", "Ao Vivo em Todos os Sentidos", "Zé Ramalho", 2003, tracksOf("sentidos", "Zé Ramalho", ["Todos os sentidos 4:02", "Chão de giz 3:22"])),
  make("ze5", "Vozes do Sertão", "Zé Ramalho", 2005, tracksOf("ze5", "Zé Ramalho", ["Vozes 3:10"])),
  make("ze6", "Velho Chico", "Zé Ramalho", 2010, tracksOf("ze6", "Zé Ramalho", ["Velho Chico 3:20"])),
  make("ze7", "Zabumba", "Zé Ramalho", 2015, tracksOf("ze7", "Zé Ramalho", ["Zabumba 3:30"])),
  make("cavalo", "Cavalo de Pau", "Alceu Valença", 1982, [
    { id: "cavalo-t1", album: "cavalo", title: "Cavalo de Pau", artist: "Alceu Valença", track: 1, duration: 198 },
    { id: "cavalo-t2", album: "cavalo", title: "Como Dois Animais", artist: "Alceu Valença", track: 2, duration: 249 },
    { id: "cavalo-t3", album: "cavalo", title: "Tropicana", artist: "Alceu Valença", track: 3, duration: 190 },
    { id: "cavalo-t4", album: "cavalo", title: "Morena", artist: "Alceu Valença", track: 4, duration: 192 },
    ...filler("cavalo", "Alceu Valença", 4, 5),
  ]),
  make("chuva", "Sol e Chuva", "Alceu Valença", 1997, tracksOf("chuva", "Alceu Valença", ["Sol e Chuva 3:55", "Alegria 3:12"])),
  make("lunar", "Forró Lunar", "Alceu Valença", 2001, tracksOf("lunar", "Alceu Valença", ["Forró Lunar 3:48", "Lua 3:30"])),
  make("alceu4", "Coração Bobo", "Alceu Valença", 1985, tracksOf("alceu4", "Alceu Valença", ["Coração bobo 3:40"])),
  make("alceu5", "Um Pouco de Sol", "Alceu Valença", 1990, tracksOf("alceu5", "Alceu Valença", ["Um pouco de sol 3:50"])),
  make("alceu6", "Vem Viver", "Alceu Valença", 2005, tracksOf("alceu6", "Alceu Valença", ["Vem viver 3:28"])),
  make("natty", "Natty Dread", "Bob Marley", 1974, filler("natty", "Bob Marley", bobCounts[0] ?? 9, 1)),
  make("exodus", "Exodus", "Bob Marley", 1977, filler("exodus", "Bob Marley", bobCounts[1] ?? 10, 1)),
  make("kaya", "Kaya", "Bob Marley", 1978, filler("kaya", "Bob Marley", bobCounts[2] ?? 10, 1)),
  make("survival", "Survival", "Bob Marley", 1979, filler("survival", "Bob Marley", bobCounts[3] ?? 10, 1)),
  make("bob5", "Trench Town", "Bob Marley", 1980, filler("bob5", "Bob Marley", bobCounts[4] ?? 17, 1)),
  make("bob6", "Tuff Gong", "Bob Marley", 1983, filler("bob6", "Bob Marley", bobCounts[5] ?? 18, 1)),
  make("bob7", "Time Will Tell", "Bob Marley", 1986, filler("bob7", "Bob Marley", bobCounts[6] ?? 17, 1)),
  make("bob8", "Talking Blues", "Bob Marley", 1989, filler("bob8", "Bob Marley", bobCounts[7] ?? 17, 1)),
  make("bob9", "Tribute", "Bob Marley", 1992, filler("bob9", "Bob Marley", bobCounts[8] ?? 17, 1)),
  make("bob10", "Trod On", "Bob Marley", 1995, filler("bob10", "Bob Marley", bobCounts[9] ?? 18, 1)),
  make("bob11", "Tuff", "Bob Marley", 1998, filler("bob11", "Bob Marley", bobCounts[10] ?? 18, 1)),
  make("bob12", "Trench", "Bob Marley", 2001, filler("bob12", "Bob Marley", bobCounts[11] ?? 17, 1)),
  make("meddle", "Meddle", "Pink Floyd", 1971, filler("meddle", "Pink Floyd", 6, 1)),
  make("relics", "Relics", "Pink Floyd", 1971, filler("relics", "Pink Floyd", 11, 1)),
  make("wish", "Wish You Were Here", "Pink Floyd", 1975, filler("wish", "Pink Floyd", 5, 1)),
  make("animals", "Animals", "Pink Floyd", 1977, filler("animals", "Pink Floyd", 5, 1)),
  make("belchior", "Belchior", "Belchior", 0, [
    { id: "belchior-t1", album: "belchior", title: "Apenas um rapaz latino‑americano", artist: "Belchior", track: 1, duration: 257 },
    { id: "belchior-t2", album: "belchior", title: "Medo de avião", artist: "Belchior", track: 2, duration: 255 },
    { id: "belchior-t3", album: "belchior", title: "Como nossos pais", artist: "Belchior", track: 3, duration: 281 },
    ...filler("belchior", "Belchior", 11, 4),
  ]),
  make("fya", "Fya", "Dezarie", 2001, filler("fya", "Dezarie", 14, 1)),
  make("mixed", "Best Brazilian music", "", 0, mixTracks),
  make("cartola1", "Samba do Cartola", "Cartola", 1976, tracksOf("cartola1", "Cartola", ["As Rosas Não Falam 2:52", "O Mundo É um Moinho 3:20", "Alvorada 2:40"])),
  make("cartola2", "Saudades do Samba", "Cartola", 1979, tracksOf("cartola2", "Cartola", ["Saudades 3:05"])),
  make("adoniran", "Samba do Arnesto", "Adoniran Barbosa", 1975, tracksOf("adoniran", "Adoniran Barbosa", ["Samba do Arnesto 3:12", "Trem das Onze 3:01"])),
  make("blitz", "Sábado à Noite", "Blitz", 1982, tracksOf("blitz", "Blitz", ["Sábado à Noite 3:20", "Você Não Soube Me Amar 4:22"])),
  make("elis1", "Só Tinha de Ser com Você", "Elis Regina", 1973, filler("elis1", "Elis Regina", 6, 1)),
  make("elis2", "Transversal do Tempo", "Elis Regina", 1978, filler("elis2", "Elis Regina", 5, 1)),
  make("chico1", "Construção", "Chico Buarque", 1971, filler("chico1", "Chico Buarque", 6, 1)),
  make("chico2", "Meus Caros Amigos", "Chico Buarque", 1976, filler("chico2", "Chico Buarque", 5, 1)),
];

/** @type {Array<{ id: string, name: string, artist: string, year: number, system: boolean }>} */
export const ALBUM_ROWS = FIXTURE.map(({ tracks: _tracks, ...row }) => row);

/** @type {FixtureTrack[]} */
export const TRACK_ROWS = FIXTURE.flatMap((entry) => entry.tracks);

/**
 * Covers generated for a few records as SVG data URLs; the rest draw the sleeve carlOS makes.
 * @param {string} fill
 * @param {string} ink
 * @param {string[]} lines
 * @returns {string}
 */
const coverData = (fill, ink, lines) => {
  const text = lines.map((line, index) => `<text x="18" y="${String(240 + index * 42)}" font-family="sans-serif" font-size="42" font-weight="700" fill="${ink}">${line}</text>`).join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${fill}"/>${text}</svg>`)}`;
};

/** @type {Record<string, string>} */
export const COVERS = {
  exodus: coverData("#f0a30a", "#2a2320", ["Exodus"]),
  kaya: coverData("#008a00", "#f3ead8", ["Kaya"]),
  survival: coverData("#2a2320", "#f3ead8", ["Survival"]),
  animals: coverData("#4d5b70", "#f3ead8", ["Animals"]),
  meddle: coverData("#00aba9", "#2a2320", ["Meddle"]),
  wish: coverData("#f3ead8", "#2a2320", ["Wish You", "Were Here"]),
  fya: coverData("#a20025", "#f3ead8", ["Fya"]),
  sentidos: coverData("#f3ead8", "#2a2320", ["Sentidos"]),
};

/** @param {string[]} [ids] */
export async function seedRecords(ids) {
  const chosen = ids === undefined ? FIXTURE : FIXTURE.filter((entry) => ids.includes(entry.id));
  const albums = chosen.map(({ tracks: _tracks, ...row }) => row);
  const tracks = chosen.flatMap((entry) => entry.tracks);
  await album.addMany(albums);
  await track.addMany(tracks);
}

/** Fill the stores with the whole fixture. */
export async function seedFixture() {
  await seedRecords();
}
