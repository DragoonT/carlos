/**
 * @file The rules that turn the tagged songs under Music into records: a folder is a record (a
 * disc folder joining its album folder), its title and artist come from the tags a clear majority
 * of its songs share, else from the folder's name, and an artist's folder lends one spelling to
 * all its records. Pure functions over the tagged songs, used by the music service and tested on
 * its own.
 */

export interface MusicSong {
  path: string;
  relative: string;
  kind: string;
  size: number;
  mtime: number;
  title: string;
  artist: string;
  albumArtist: string;
  album: string;
  year: number;
  track: number;
  duration: number;
  hasImage: boolean;
}

export interface RecordedSong {
  song: MusicSong;
  title: string;
  artist: string;
  /** The 1-based place in the record for a record with an artist, 0 when it has many artists. */
  track: number;
  disc: number;
}

export interface MusicRecord {
  key: string;
  kind: string;
  /** The record's folder relative to its root ("" for the root itself). */
  folder: string;
  name: string;
  artist: string;
  year: number;
  songs: RecordedSong[];
}

const ACCENTS: Record<string, string> = {
  á: "a", à: "a", â: "a", ã: "a", ä: "a", å: "a", ā: "a", ă: "a", ą: "a",
  é: "e", è: "e", ê: "e", ë: "e", ē: "e", ĕ: "e", ė: "e", ę: "e", ě: "e",
  í: "i", ì: "i", î: "i", ï: "i", ĩ: "i", ī: "i", ĭ: "i", į: "i", ı: "i",
  ó: "o", ò: "o", ô: "o", õ: "o", ö: "o", ø: "o", ō: "o", ŏ: "o", ő: "o",
  ú: "u", ù: "u", û: "u", ü: "u", ũ: "u", ū: "u", ŭ: "u", ů: "u", ű: "u", ų: "u",
  ç: "c", ć: "c", ĉ: "c", ċ: "c", č: "c",
  ñ: "n", ń: "n", ņ: "n", ň: "n",
  ý: "y", ÿ: "y", ŷ: "y",
  š: "s", ś: "s", ŝ: "s", ş: "s", ß: "ss",
  ž: "z", ź: "z", ż: "z",
  ł: "l", ľ: "l", ĺ: "l", ļ: "l",
  ř: "r", ŕ: "r", ŗ: "r",
  ď: "d", đ: "d", ğ: "g", ĥ: "h", ĵ: "j", ţ: "t",
  "–": " ", "—": " ", "‘": " ", "’": " ", "“": " ", "”": " ", "…": " ", "•": " ",
};

/** Lower-case, accents removed, punctuation as single spaces. */
export const foldText = (value: string): string => {
  const lower = value.toLowerCase();
  let out = "";
  for (let i = 0; i < lower.length; i += 1) {
    const char = lower.charAt(i);
    const mapped = ACCENTS[char] ?? char;
    if (mapped.length > 1) {
      out += mapped;
      continue;
    }
    const code = mapped.charCodeAt(0);
    if ((code >= 48 && code <= 57) || (code >= 97 && code <= 122) || code >= 128) out += mapped;
    else out += " ";
  }
  return out.replace(/\s+/g, " ").trim();
};

const compactFold = (value: string): string => foldText(value).replace(/ /g, "");

/** Whether a spelling is written all in capitals (letters only, as "BLUNDETTO" or "V.A."). */
export const isAllCaps = (value: string): boolean => {
  let letters = "";
  for (let i = 0; i < value.length; i += 1) {
    const char = value.charAt(i);
    if (/[A-Za-zÀ-ÿ]/.test(char)) letters += char;
  }
  return letters.length > 0 && letters === letters.toUpperCase() && letters !== letters.toLowerCase();
};

const trimSeparators = (value: string): string => value.replace(/^[\s\-–—|:;,()\[\]]+/, "").replace(/[\s\-–—|:;,(\[]+$/, "");

/**
 * A tag without the web and mail addresses sites and collectors sign it with. What stands before
 * the address is the tag's own text, unless it only introduces it ("Collector: www…"), when
 * nothing of the tag is about the song.
 */
export const cleanTag = (value: string): string => {
  const text = value.trim();
  const address = /(?:https?:\/\/|www\.)[^\s]+|[^\s]+@[^\s]+\.[^\s]+/i.exec(text);
  if (address === null) return text;
  const before = text.slice(0, address.index).trim();
  if (before.endsWith(":")) return "";
  const kept = trimSeparators(before);
  if (kept.length > 0) return kept;
  return cleanTag(trimSeparators(text.slice(address.index + address[0].length)));
};

/** Names that mean many artists, never one record artist. */
export const isManyArtists = (value: string): boolean => {
  const compact = compactFold(value);
  return compact === "va" || compact === "various" || compact === "variousartists" || compact === "variousartist" || compact === "varios";
};

/** Whether a folder's name is a disc folder such as CD1, Disc 2 or disco-3. */
export const isDiscFolder = (name: string): boolean => /^(cd|disc|disk|disco)\s*[-_.]?\s*\d{1,2}$/i.test(name.trim());

const lastSegment = (path: string): string => {
  const at = path.lastIndexOf("/");
  return at >= 0 ? path.slice(at + 1) : path;
};

const basenameWithoutExt = (relative: string): string => {
  const name = lastSegment(relative);
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(0, dot) : name;
};

/** A folder's name cleaned for a record: [..] parts gone, a year prefix or Artist - YYYY - gone. */
export const cleanFolderName = (name: string): string => {
  let text = name.replace(/\[[^\]]*\]/g, " ").replace(/_/g, " ").replace(/\s+/g, " ").trim();
  const artistYear = /^(.+?)\s+-\s+(?:19|20)\d{2}\s+-\s+(.+)$/.exec(text);
  if (artistYear !== null) {
    text = artistYear[2] ?? text;
  } else {
    const leadingYear = /^(?:19|20)\d{2}\s*-\s*(.+)$/.exec(text);
    if (leadingYear !== null) text = leadingYear[1] ?? text;
  }
  return text.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
};

/** A 19xx/20xx at the start of a folder's name or between dashes or in parentheses. */
export const yearFromFolderName = (name: string): number => {
  const start = /^(19|20)\d{2}/.exec(name.trim());
  if (start !== null) return Number(start[0]);
  const paren = /\(((?:19|20)\d{2})\)/.exec(name);
  if (paren !== null && paren[1] !== undefined) return Number(paren[1]);
  const dash = /[-–—]\s*((?:19|20)\d{2})\s*[-–—]/.exec(name);
  if (dash !== null && dash[1] !== undefined) return Number(dash[1]);
  return 0;
};

export const naturalCompare = (a: string, b: string): number => {
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const ac = a.charCodeAt(i);
    const bc = b.charCodeAt(j);
    const ad = ac >= 48 && ac <= 57;
    const bd = bc >= 48 && bc <= 57;
    if (ad && bd) {
      let ai = i;
      let bj = j;
      while (ai < a.length && (a.charCodeAt(ai) >= 48 && a.charCodeAt(ai) <= 57)) ai += 1;
      while (bj < b.length && (b.charCodeAt(bj) >= 48 && b.charCodeAt(bj) <= 57)) bj += 1;
      const an = a.slice(i, ai).replace(/^0+/, "");
      const bn = b.slice(j, bj).replace(/^0+/, "");
      if (an.length !== bn.length) return an.length - bn.length;
      if (an !== bn) return an < bn ? -1 : 1;
      i = ai;
      j = bj;
      continue;
    }
    const al = a.charAt(i).toLowerCase();
    const bl = b.charAt(j).toLowerCase();
    if (al !== bl) return al < bl ? -1 : 1;
    i += 1;
    j += 1;
  }
  if (i < a.length) return 1;
  if (j < b.length) return -1;
  return a < b ? -1 : a > b ? 1 : 0;
};

const stripLeadingTrackNumber = (name: string): string => name.replace(/^\s*\d{1,3}(?:\s*[-–—.)]\s*|\s+)/, "");

const stripArtistPrefix = (name: string, artists: string[]): string => {
  let text = name;
  let changed = true;
  while (changed) {
    changed = false;
    const lower = text.toLowerCase();
    for (const artist of artists) {
      const trimmed = artist.trim();
      if (trimmed.length === 0) continue;
      const prefix = trimmed.toLowerCase() + " - ";
      if (lower.startsWith(prefix)) {
        text = text.slice(prefix.length).trimStart();
        changed = true;
        break;
      }
    }
  }
  return text;
};

const resolveTitle = (song: MusicSong, recordArtist: string): string => {
  const tagged = song.title.trim();
  if (tagged.length > 0) return tagged;
  const fallback = basenameWithoutExt(song.relative);
  let text = fallback;
  const artists: string[] = [];
  if (song.artist.trim().length > 0) artists.push(song.artist);
  if (song.albumArtist.trim().length > 0) artists.push(song.albumArtist);
  if (recordArtist.trim().length > 0) artists.push(recordArtist);
  for (let i = 0; i < 3; i += 1) {
    const next = stripArtistPrefix(stripLeadingTrackNumber(text), artists).trim();
    if (next === text) break;
    text = next;
  }
  return text.length > 0 ? text : fallback;
};

const splitAlias = (artist: string): { base: string; aliased: boolean } => {
  const patterns = [
    /^(.*?)\s*&\s*the\s+.+$/i,
    /^(.*?)\s+and\s+the\s+.+$/i,
    /^(.*?)\s+feat(?:uring)?\.?\s+.+$/i,
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(artist.trim());
    if (match !== null && match[1] !== undefined && match[1].trim().length > 0) {
      return { base: match[1].trim(), aliased: true };
    }
  }
  return { base: artist.trim(), aliased: false };
};

interface SpellingVote {
  count: number;
  first: number;
}

type SpellingCounts = Map<string, Map<string, SpellingVote>>;

const voteFor = (counts: SpellingCounts, folded: string, spelling: string, order: number): void => {
  let spellings = counts.get(folded);
  if (spellings === undefined) {
    spellings = new Map();
    counts.set(folded, spellings);
  }
  const existing = spellings.get(spelling);
  if (existing === undefined) spellings.set(spelling, { count: 1, first: order });
  else existing.count += 1;
};

/** The spelling with the most votes; an all-capitals spelling loses when a mixed-case one occurs. */
const pickSpelling = (spellings: Map<string, SpellingVote>): string => {
  let hasOther = false;
  for (const spelling of spellings.keys()) {
    if (!isAllCaps(spelling)) hasOther = true;
  }
  let best = "";
  let bestCount = -1;
  let bestFirst = Number.MAX_SAFE_INTEGER;
  for (const [spelling, vote] of spellings) {
    if (hasOther && isAllCaps(spelling)) continue;
    if (vote.count > bestCount || (vote.count === bestCount && vote.first < bestFirst)) {
      best = spelling;
      bestCount = vote.count;
      bestFirst = vote.first;
    }
  }
  if (best.length > 0) return best;
  for (const spelling of spellings.keys()) return spelling;
  return "";
};

interface TopVote {
  folded: string;
  count: number;
  spellings: Map<string, SpellingVote>;
}

const topVote = (counts: SpellingCounts): TopVote | null => {
  let best: TopVote | null = null;
  let bestFirst = Number.MAX_SAFE_INTEGER;
  for (const [folded, spellings] of counts) {
    let count = 0;
    let first = Number.MAX_SAFE_INTEGER;
    for (const vote of spellings.values()) {
      count += vote.count;
      if (vote.first < first) first = vote.first;
    }
    if (best === null || count > best.count || (count === best.count && first < bestFirst)) {
      best = { folded, count, spellings };
      bestFirst = first;
    }
  }
  return best;
};

const folderAndDisc = (relative: string): { folder: string; disc: number } => {
  const path = relative.split("\\").join("/");
  const at = path.lastIndexOf("/");
  if (at < 0) return { folder: "", disc: 0 };
  let parts = path.slice(0, at).split("/");
  let disc = 0;
  while (parts.length >= 2) {
    const last = parts[parts.length - 1] ?? "";
    if (!isDiscFolder(last)) break;
    const digits = last.replace(/[^0-9]/g, "");
    const parsed = Number(digits);
    if (parsed > 0) disc = parsed;
    parts = parts.slice(0, parts.length - 1);
  }
  return { folder: parts.join("/"), disc };
};

const topFolderOf = (folder: string): string => {
  if (folder.length === 0) return "";
  const at = folder.indexOf("/");
  return at >= 0 ? folder.slice(0, at) : folder;
};

/** The folder's own spelling of an artist the tags write all in small letters or all in capitals, or "" when it has none. */
const spellingInFolder = (folder: string, artist: string): string => {
  const at = folder.toLowerCase().indexOf(artist.toLowerCase());
  if (at < 0) return "";
  const written = folder.slice(at, at + artist.length);
  return written === written.toLowerCase() || isAllCaps(written) ? "" : written;
};

/** A name from a folder without the "Artist - " or "V.A. - " it starts with. */
const withoutArtist = (name: string, artist: string): string => {
  const dash = name.indexOf(" - ");
  if (dash <= 0) return name;
  const before = name.slice(0, dash);
  const rest = name.slice(dash + 3).trim();
  if (rest.length === 0) return name;
  return isManyArtists(before) || (artist.length > 0 && foldText(before) === foldText(artist)) ? rest : name;
};

/** Turn tagged songs into records by folder, following the owner's grouping rules. */
export const groupMusicRecords = (tagged: MusicSong[], rootName = "Music"): MusicRecord[] => {
  const songs = tagged.map((song): MusicSong => ({
    ...song,
    title: cleanTag(song.title),
    artist: cleanTag(song.artist),
    albumArtist: cleanTag(song.albumArtist),
    album: cleanTag(song.album),
  }));
  const groups = new Map<string, { kind: string; folder: string; songs: Array<{ song: MusicSong; disc: number }> }>();
  for (const song of songs) {
    const where = folderAndDisc(song.relative);
    const key = song.kind + "\u0000" + where.folder;
    let group = groups.get(key);
    if (group === undefined) {
      group = { kind: song.kind, folder: where.folder, songs: [] };
      groups.set(key, group);
    }
    group.songs.push({ song, disc: where.disc });
  }

  const records: Array<MusicRecord & { rawFolderName: string; allSongs: Array<{ song: MusicSong; disc: number }> }> = [];

  for (const [key, group] of groups) {
    const rawFolderName = group.folder.length === 0 ? rootName : lastSegment(group.folder);
    const ordered = group.songs.slice().sort((a, b) => naturalCompare(a.song.relative, b.song.relative));
    const total = ordered.length;

    const albumVotes: SpellingCounts = new Map();
    const artistVotes: SpellingCounts = new Map();
    const yearVotes = new Map<number, number>();
    let artistVoted = 0;
    let yearVoted = 0;
    for (let i = 0; i < ordered.length; i += 1) {
      const song = ordered[i]?.song;
      if (song === undefined) continue;
      const album = song.album.trim();
      if (album.length > 0) voteFor(albumVotes, foldText(album), album, i);
      const artist = song.albumArtist.trim() || song.artist.trim();
      if (artist.length > 0) {
        artistVoted += 1;
        voteFor(artistVotes, foldText(artist), artist, i);
      }
      if (song.year > 0) {
        yearVoted += 1;
        yearVotes.set(song.year, (yearVotes.get(song.year) ?? 0) + 1);
      }
    }

    let name = "";
    const albumTop = topVote(albumVotes);
    if (albumTop !== null && albumTop.count * 5 >= total * 3) {
      name = pickSpelling(albumTop.spellings);
    }
    const nameTagged = name.length > 0;
    if (!nameTagged) {
      const cleaned = cleanFolderName(rawFolderName);
      name = cleaned.length > 0 ? cleaned : rawFolderName;
    }

    let year: number;
    let bestYear = 0;
    let bestYearCount = 0;
    for (const [candidate, count] of yearVotes) {
      if (count > bestYearCount) {
        bestYear = candidate;
        bestYearCount = count;
      }
    }
    // A year the person wrote in the folder's name is the record's; the tags often carry a reissue's.
    year = yearFromFolderName(rawFolderName);
    if (year === 0 && yearVoted > 0 && bestYearCount * 5 >= yearVoted * 3) year = bestYear;

    let artist = "";
    const artistTop = topVote(artistVotes);
    if (artistVoted === 0) {
      const dash = rawFolderName.indexOf(" - ");
      if (dash > 0) {
        const before = rawFolderName.slice(0, dash).trim();
        if (/^(19|20)\d{2}$/.test(before)) {
          // A year prefix is not an artist; fall through to the top-level folder's name.
        } else if (isManyArtists(before)) {
          artist = "";
        } else {
          artist = before;
        }
      }
      if (artist.length === 0 && !(dash > 0 && isManyArtists(rawFolderName.slice(0, dash).trim()))) {
        const slash = group.folder.indexOf("/");
        if (slash > 0) {
          const topName = group.folder.slice(0, slash);
          const cleanedTop = cleanFolderName(topName);
          const candidate = cleanedTop.length > 0 ? cleanedTop : topName;
          if (!isManyArtists(candidate)) artist = candidate;
        }
      }
    } else if (artistTop !== null && artistTop.count * 5 >= artistVoted * 3) {
      if (!isManyArtists(artistTop.folded)) artist = pickSpelling(artistTop.spellings);
    }
    if (artist.length > 0 && (artist === artist.toLowerCase() || isAllCaps(artist))) {
      const written = spellingInFolder(group.folder, artist);
      if (written.length > 0) artist = written;
    }
    if (!nameTagged) name = withoutArtist(name, artist);

    records.push({
      key,
      kind: group.kind,
      folder: group.folder,
      name,
      artist,
      year,
      songs: [],
      rawFolderName,
      allSongs: ordered,
    });
  }

  // A top-level folder holding several records of one artist lends all of them its spelling.
  const byTop = new Map<string, Array<MusicRecord & { rawFolderName: string; allSongs: Array<{ song: MusicSong; disc: number }> }>>();
  for (const record of records) {
    const top = topFolderOf(record.folder);
    if (top.length === 0) continue;
    const key = record.kind + "\u0000" + top;
    const list = byTop.get(key);
    if (list === undefined) byTop.set(key, [record]);
    else list.push(record);
  }
  for (const [key, list] of byTop) {
    if (list.length < 2) continue;
    const top = key.slice(key.indexOf("\u0000") + 1);
    const topFold = foldText(top);
    const artistFolds = new Set<string>();
    for (const record of list) {
      if (record.artist.trim().length > 0) artistFolds.add(foldText(record.artist));
    }
    const identityCounts = new Map<string, number>();
    const identities = new Map<(typeof list)[number], string>();
    let nonEmpty = 0;
    for (const record of list) {
      if (record.artist.trim().length === 0) continue;
      nonEmpty += 1;
      const split = splitAlias(record.artist);
      let identity = foldText(split.base);
      if (split.aliased) {
        if (!(artistFolds.has(identity) || topFold.includes(identity))) identity = foldText(record.artist);
      }
      identities.set(record, identity);
      identityCounts.set(identity, (identityCounts.get(identity) ?? 0) + 1);
    }
    let winning = "";
    let winningCount = 0;
    for (const [identity, count] of identityCounts) {
      if (count > winningCount) {
        winning = identity;
        winningCount = count;
      }
    }
    if (winning.length === 0 || winningCount * 2 <= nonEmpty) continue;
    const spellings = new Map<string, SpellingVote>();
    let order = 0;
    for (const record of list) {
      if (identities.get(record) !== winning) continue;
      const split = splitAlias(record.artist);
      const spelling = split.base.length > 0 ? split.base : record.artist.trim();
      const existing = spellings.get(spelling);
      if (existing === undefined) spellings.set(spelling, { count: 1, first: order });
      else existing.count += 1;
      order += 1;
    }
    const chosen = pickSpelling(spellings);
    if (chosen.length === 0) continue;
    for (const record of list) record.artist = chosen;
  }

  // One artist has one spelling in the whole collection: the one most of the records use.
  const artistSpellings: SpellingCounts = new Map();
  for (let i = 0; i < records.length; i += 1) {
    const record = records[i];
    if (record === undefined || record.artist.length === 0) continue;
    voteFor(artistSpellings, foldText(record.artist), record.artist, i);
  }
  for (const record of records) {
    const spellings = artistSpellings.get(foldText(record.artist));
    if (spellings !== undefined && spellings.size > 1) record.artist = pickSpelling(spellings);
  }

  const result: MusicRecord[] = [];
  for (const record of records) {
    const hasArtist = record.artist.trim().length > 0;
    const ordered = record.allSongs.slice().sort((a, b) => {
      if (a.disc !== b.disc) return a.disc - b.disc;
      if (hasArtist) {
        const at = a.song.track > 0 ? a.song.track : Number.MAX_SAFE_INTEGER;
        const bt = b.song.track > 0 ? b.song.track : Number.MAX_SAFE_INTEGER;
        if (at !== bt) return at - bt;
      }
      const af = lastSegment(a.song.relative);
      const bf = lastSegment(b.song.relative);
      const byName = naturalCompare(af, bf);
      if (byName !== 0) return byName;
      return naturalCompare(a.song.relative, b.song.relative);
    });
    const recorded: RecordedSong[] = [];
    for (let i = 0; i < ordered.length; i += 1) {
      const item = ordered[i];
      if (item === undefined) continue;
      recorded.push({
        song: item.song,
        title: resolveTitle(item.song, record.artist),
        artist: item.song.artist.trim(),
        track: hasArtist ? i + 1 : 0,
        disc: item.disc,
      });
    }
    result.push({
      key: record.key,
      kind: record.kind,
      folder: record.folder,
      name: record.name,
      artist: record.artist,
      year: record.year,
      songs: recorded,
    });
  }
  result.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "home" ? -1 : 1;
    const byName = a.name.localeCompare(b.name);
    if (byName !== 0) return byName;
    const byArtist = a.artist.localeCompare(b.artist);
    if (byArtist !== 0) return byArtist;
    return a.folder.localeCompare(b.folder);
  });
  return result;
};
