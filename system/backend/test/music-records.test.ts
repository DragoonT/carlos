import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cleanFolderName,
  cleanTag,
  foldText,
  groupMusicRecords,
  isDiscFolder,
  type MusicSong,
} from "../src/music-records.ts";

const song = (relative: string, tags: Partial<MusicSong> = {}): MusicSong => ({
  path: "/home/Music/" + relative,
  relative,
  kind: "home",
  size: 100,
  mtime: 1,
  title: "",
  artist: "",
  albumArtist: "",
  album: "",
  year: 0,
  track: 0,
  duration: 0,
  hasImage: false,
  ...tags,
});

const one = (songs: MusicSong[]) => {
  const records = groupMusicRecords(songs);
  assert.equal(records.length, 1, "expected one record");
  const record = records[0];
  assert.ok(record !== undefined);
  return record;
};

describe("music records: the owner's example folders", () => {
  const examples: Array<{ name: string; relative: string; expected: { folder: string; name: string; artist: string; year: number } }> = [
    {
      name: "BOB MARLEY/Bob Marley - 1977 - Exodus",
      relative: "BOB MARLEY/Bob Marley - 1977 - Exodus/01 - Jamming.mp3",
      expected: { folder: "BOB MARLEY/Bob Marley - 1977 - Exodus", name: "Exodus", artist: "Bob Marley", year: 1977 },
    },
    {
      name: "Pink Floyd  [1967-2014]/1973 - Dark Side Of The Moon",
      relative: "Pink Floyd  [1967-2014]/1973 - Dark Side Of The Moon/06 - Us And Them.mp3",
      expected: { folder: "Pink Floyd  [1967-2014]/1973 - Dark Side Of The Moon", name: "Dark Side Of The Moon", artist: "Pink Floyd", year: 1973 },
    },
    {
      name: "DUB SYNDICATE/dub syndicate - Echomania/dub syndicate - Echomania",
      relative: "DUB SYNDICATE/dub syndicate - Echomania/dub syndicate - Echomania/01 - A.mp3",
      expected: { folder: "DUB SYNDICATE/dub syndicate - Echomania/dub syndicate - Echomania", name: "Echomania", artist: "dub syndicate", year: 0 },
    },
    {
      name: "Luiz Gonzaga - Discografia/LUIZ GONZAGA 50 anos de chão CD 1",
      relative: "Luiz Gonzaga - Discografia/LUIZ GONZAGA 50 anos de chão CD 1/03 no meu pé de serra.mp3",
      expected: {
        folder: "Luiz Gonzaga - Discografia/LUIZ GONZAGA 50 anos de chão CD 1",
        name: "50 ANOS DE CHÃO CD 1",
        artist: "Luiz Gonzaga",
        year: 1996,
      },
    },
    {
      name: "V.A. - Samba Raiz - Top 50 Vol. I [MP3@]",
      relative: "V.A. - Samba Raiz - Top 50 Vol. I [MP3@]/20-Beth Carvalho - Vou Festejar (Pseudo Audio).mp3",
      expected: { folder: "V.A. - Samba Raiz - Top 50 Vol. I [MP3@]", name: "Samba Raiz - Top 50 Vol. I", artist: "", year: 0 },
    },
  ];
  for (const example of examples) {
    it("groups " + example.name, () => {
      const tags: Partial<MusicSong> =
        example.name.startsWith("Luiz")
          ? { album: "50 ANOS DE CHÃO CD 1", artist: "Luiz Gonzaga", albumArtist: "Luiz Gonzaga", year: 1996, track: 3, title: "no meu pé de serra" }
          : {};
      const record = one([song(example.relative, tags)]);
      assert.equal(record.folder, example.expected.folder);
      assert.equal(record.name, example.expected.name);
      assert.equal(record.artist, example.expected.artist);
      assert.equal(record.year, example.expected.year);
    });
  }

  it("joins CD1 and CD2 of 1997 - Antologia Acústica into one record", () => {
    const records = groupMusicRecords([
      song("1997 - Antologia Acústica/CD2/02 - Second.mp3", { artist: "Zé Ramalho", albumArtist: "Zé Ramalho", album: "Antologia Acústica", year: 1997, track: 2 }),
      song("1997 - Antologia Acústica/CD1/01 - First.mp3", { artist: "Zé Ramalho", albumArtist: "Zé Ramalho", album: "Antologia Acústica", year: 1997, track: 1 }),
    ]);
    assert.equal(records.length, 1);
    const record = records[0];
    assert.ok(record !== undefined);
    assert.equal(record.folder, "1997 - Antologia Acústica");
    assert.equal(record.name, "Antologia Acústica");
    assert.equal(record.artist, "Zé Ramalho");
    assert.equal(record.year, 1997);
    assert.deepEqual(record.songs.map((entry) => [entry.song.relative, entry.disc, entry.track]), [
      ["1997 - Antologia Acústica/CD1/01 - First.mp3", 1, 1],
      ["1997 - Antologia Acústica/CD2/02 - Second.mp3", 2, 2],
    ]);
  });

  it("keeps a top-level disc folder apart because its parent is the Music root", () => {
    const records = groupMusicRecords([
      song("CD1/01 - First.mp3", { artist: "A Band", albumArtist: "A Band" }),
      song("CD2/01 - Second.mp3", { artist: "B Band", albumArtist: "B Band" }),
    ]);
    assert.deepEqual(records.map((record) => record.folder), ["CD1", "CD2"]);
  });

  it("gives Best Brazilian music many artists and the folder's name", () => {
    const record = one([
      song("Best Brazilian music/a.mp3", { album: "Clube Da Esquina", artist: "Milton Nascimento", albumArtist: "Milton Nascimento" }),
      song("Best Brazilian music/b.mp3", { album: "João voz e violão", artist: "João Gilberto", albumArtist: "João Gilberto" }),
      song("Best Brazilian music/c.mp3", { album: "Acabou Chorare", artist: "Novos Baianos", albumArtist: "Novos Baianos" }),
    ]);
    assert.equal(record.name, "Best Brazilian music");
    assert.equal(record.artist, "");
    assert.equal(record.year, 0);
  });
});

describe("music records: names, artists, years and order", () => {
  it("uses a tag shared by at least 60% in its most common spelling, else the folder's name", () => {
    const voted = one([
      song("Fields/1.mp3", { album: "Fields", albumArtist: "A Band", artist: "A Band", year: 2021 }),
      song("Fields/2.mp3", { album: "Fields", albumArtist: "A Band", artist: "A Band", year: 2021 }),
      song("Fields/3.mp3", { album: "fields", albumArtist: "A Band", artist: "A Band", year: 2021 }),
      song("Fields/4.mp3", { album: "Other", albumArtist: "B Band", artist: "B Band", year: 2020 }),
      song("Fields/5.mp3", { album: "Other", albumArtist: "B Band", artist: "B Band", year: 2020 }),
    ]);
    assert.equal(voted.name, "Fields");
    assert.equal(voted.artist, "A Band");
    assert.equal(voted.year, 2021);

    const split = one([
      song("Fields/1.mp3", { album: "One", albumArtist: "A Band", artist: "A Band" }),
      song("Fields/2.mp3", { album: "Two", albumArtist: "A Band", artist: "A Band" }),
      song("Fields/3.mp3", { album: "One", albumArtist: "B Band", artist: "B Band" }),
      song("Fields/4.mp3", { album: "Two", albumArtist: "B Band", artist: "B Band" }),
    ]);
    assert.equal(split.name, "Fields");
    assert.equal(split.artist, "");
  });

  it("treats V.A., Various Artists and Vários as many artists", () => {
    for (const label of ["V.A.", "Various Artists", "Vários"]) {
      const record = one([song("Mix/01.mp3", { albumArtist: label, artist: "Somebody", album: "Mix" })]);
      assert.equal(record.artist, "", label);
    }
  });

  it("cleans folder names and reads years from them", () => {
    assert.equal(cleanFolderName("Pink Floyd  [1967-2014]"), "Pink Floyd");
    assert.equal(cleanFolderName("1997 - Antologia Acústica"), "Antologia Acústica");
    assert.equal(cleanFolderName("Bob Marley - 1972 - Best Of The Wailers"), "Best Of The Wailers");
    assert.equal(cleanFolderName("some_album_name"), "some album name");
    assert.equal(cleanFolderName("[only brackets]"), "");
    assert.equal(foldText("  Zé  Ramalho!! "), "ze ramalho");
    assert.equal(isDiscFolder("CD 1"), true);
    assert.equal(isDiscFolder("disc-2"), true);
    assert.equal(isDiscFolder("LUIZ GONZAGA 50 anos de chão CD 1"), false);
    const record = one([song("Blundetto - Warm My Soul (2012) [www.zonatorrent.com]/1.mp3", { album: "Warm My Soul" })]);
    assert.equal(record.name, "Warm My Soul");
    assert.equal(record.year, 2012);
    assert.equal(record.artist, "Blundetto");
  });

  it("gives a top-level folder of one artist its spelling across records, aliases included", () => {
    const records = groupMusicRecords([
      song("BOB MARLEY/Bob Marley - 1972 - A/01.mp3", { albumArtist: "BOB MARLEY", artist: "BOB MARLEY" }),
      song("BOB MARLEY/Bob Marley - 1973 - B/01.mp3", { albumArtist: "Bob Marley", artist: "Bob Marley" }),
      song("BOB MARLEY/Bob Marley - 1974 - C/01.mp3", { albumArtist: "Bob Marley & The Wailers", artist: "Bob Marley & The Wailers" }),
    ]);
    assert.deepEqual(records.map((record) => record.artist), ["Bob Marley", "Bob Marley", "Bob Marley"]);
  });

  it("reads tags without the addresses sites and collectors sign them with", () => {
    assert.equal(cleanTag("Zé Ramalho | www.example.net"), "Zé Ramalho");
    assert.equal(cleanTag("Asa Branca -  www.example.com.br"), "Asa Branca");
    assert.equal(cleanTag("Collector: www.example.com  E-mail: a@example.com, b@example.com,"), "");
    assert.equal(cleanTag("www.example.com - Asa Branca"), "Asa Branca");
    assert.equal(cleanTag("AC/DC: Live @ Donington"), "AC/DC: Live @ Donington");
    const record = one([song("Somebody - Songs/01 - First.mp3", { artist: "Collector: www.example.com", title: "First - http://example.com" })]);
    assert.equal(record.artist, "Somebody");
    assert.equal(record.name, "Songs");
    assert.equal(record.songs[0]?.title, "First");
  });

  it("gives an artist one spelling in the whole collection, accents and capitals included", () => {
    const records = groupMusicRecords([
      song("1982 - A/01.mp3", { artist: "Alceu Valença" }),
      song("1994 - B/01.mp3", { artist: "Alceu Valenca" }),
      song("1997 - C/01.mp3", { artist: "Alceu Valença" }),
      song("2001 - D/01.mp3", { artist: "Alçeu Valença" }),
      song("Dezarie/Dezarie - Fya/01.mp3", { artist: "dezarie" }),
      song("Blundetto - Warm My Soul/01.mp3", { artist: "BLUNDETTO" }),
    ]);
    assert.deepEqual(records.map((record) => record.artist), ["Alceu Valença", "Alceu Valença", "Alceu Valença", "Alceu Valença", "Dezarie", "Blundetto"]);
  });

  it("orders by disc, then track number with 0 last, then file name; many artists by file name and track 0", () => {
    const record = one([
      song("Album/03 - c.mp3", { artist: "A Band", albumArtist: "A Band", track: 0 }),
      song("Album/02 - b.mp3", { artist: "A Band", albumArtist: "A Band", track: 2 }),
      song("Album/01 - a.mp3", { artist: "A Band", albumArtist: "A Band", track: 1 }),
      song("Album/10 - j.mp3", { artist: "A Band", albumArtist: "A Band", track: 10 }),
    ]);
    assert.deepEqual(record.songs.map((entry) => entry.song.relative), [
      "Album/01 - a.mp3",
      "Album/02 - b.mp3",
      "Album/10 - j.mp3",
      "Album/03 - c.mp3",
    ]);
    assert.deepEqual(record.songs.map((entry) => entry.track), [1, 2, 3, 4]);

    const many = one([
      song("Mix/10 - ten.mp3", { artist: "One", albumArtist: "One", track: 1 }),
      song("Mix/02 - two.mp3", { artist: "Two", albumArtist: "Two", track: 2 }),
    ]);
    assert.equal(many.artist, "");
    assert.deepEqual(many.songs.map((entry) => entry.song.relative), ["Mix/02 - two.mp3", "Mix/10 - ten.mp3"]);
    assert.deepEqual(many.songs.map((entry) => entry.track), [0, 0]);
  });

  it("falls back to the file name without track number and repeated artist prefix, and keeps each song's artist", () => {
    const record = one([
      song("Gilberto Gil/08 - Gilberto Gil - Doralice - Ao Vivo.mp3", { artist: "Gilberto Gil", albumArtist: "Gilberto Gil" }),
      song("Gilberto Gil/09 - Gilberto Gil - Gilberto Gil - Song.mp3", { artist: "Gilberto Gil", albumArtist: "Gilberto Gil" }),
      song("Gilberto Gil/10 - no tags.mp3", { albumArtist: "Gilberto Gil" }),
    ]);
    assert.deepEqual(record.songs.map((entry) => entry.title), ["Doralice - Ao Vivo", "Song", "no tags"]);
    assert.deepEqual(record.songs.map((entry) => entry.artist), ["Gilberto Gil", "Gilberto Gil", ""]);
    assert.deepEqual(record.songs.map((entry) => entry.track), [1, 2, 3]);
  });
});
