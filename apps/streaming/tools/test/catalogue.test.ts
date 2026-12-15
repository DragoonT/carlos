import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  WEIGHTS,
  bayesianRating,
  choosePlayableItem,
  classifyFilm,
  cleanArchiveTitle,
  computeScores,
  cutDescription,
  groupFilms,
  computePreScores,
  isCompilation,
  isEpisodeTitle,
  isNotFilmTitle,
  isShort,
  isTrailer,
  looksLikeFileName,
  mapGenre,
  mapGenres,
  normalize,
  normalizeTitle,
  parseSeconds,
  pickPlayableParts,
  pickWikidataLabel,
  stripHtml,
} from "../build-catalogue.ts";

const readFixture = (name: string): unknown =>
  JSON.parse(readFileSync(new URL("./fixtures/" + name, import.meta.url), "utf8"));

test("picks the best MP4 tier and orders its parts", () => {
  const metadata = readFixture("metadata-parts.json");
  const parts = pickPlayableParts(metadata, "fixture-film");
  assert.equal(parts.length, 2);
  assert.deepEqual(parts.map((part) => part.label), ["Part 1", "Part 2"]);
  assert.deepEqual(parts.map((part) => part.seconds), [1800, 1800]);
  assert.equal(parts[0].url, "https://archive.org/download/fixture-film/film_part1.mp4");
  assert.equal(parts[1].url, "https://archive.org/download/fixture-film/film_part2.mp4");
});

test("falls back to MPEG4, then any mp4, and returns nothing without mp4", () => {
  const mpeg = pickPlayableParts(
    {
      files: [
        { name: "a.mp4", format: "MPEG4", length: "100" },
        { name: "b.mp4", format: "512Kb MPEG4", length: "100" },
        { name: "c.ogv", format: "Ogg Video", length: "100" },
      ],
    },
    "item",
  );
  assert.equal(mpeg.length, 1);
  assert.equal(mpeg[0].url, "https://archive.org/download/item/a.mp4");
  assert.equal(mpeg[0].seconds, 100);

  const anyMp4 = pickPlayableParts(
    { files: [{ name: "movie name.mp4", format: "Unknown", length: "1:02" }] },
    "item",
  );
  assert.equal(anyMp4.length, 1);
  assert.equal(anyMp4[0].url, "https://archive.org/download/item/movie%20name.mp4");
  assert.equal(anyMp4[0].seconds, 62);

  assert.deepEqual(pickPlayableParts({ files: [{ name: "x.avi", format: "h.264" }] }, "item"), []);
  assert.equal(parseSeconds("1848"), 1848);
  assert.equal(parseSeconds("74:43"), 4483);
  assert.equal(parseSeconds("bogus"), null);
});

test("groups duplicate Archive items and chooses the h264 item with most downloads", () => {
  const items = readFixture("archive-items.json") as Array<{
    identifier: string;
    title: string;
    year: number | null;
    downloads: number;
    avg_rating: number | null;
    num_reviews: number;
    collection: string[];
    formats: string[] | null;
  }>;
  const iaToFilm = new Map([
    ["film_ipod", "Q100"],
    ["fixture_film_avi", "Q100"],
    ["Fixture_Film_HQ", "Q100"],
  ]);
  const result = groupFilms(new Set(["Q100", "Q200"]), iaToFilm, items, 50000);
  const q100 = result.groups.find((group) => group.id === "Q100");
  assert.ok(q100);
  assert.equal(q100.items.length, 3);
  const chosen = choosePlayableItem(q100.items);
  assert.ok(chosen);
  assert.equal(chosen.identifier, "fixture_film_avi");
  const q200 = result.groups.find((group) => group.id === "Q200");
  assert.ok(q200);
  assert.equal(q200.items.length, 0);
  assert.ok(result.groups.some((group) => group.id === "ia:unmatched_high" && group.q === null));
  assert.ok(!result.groups.some((group) => group.id === "ia:unmatched_low"));
  assert.equal(result.unmatchedKept, 1);
  assert.equal(result.unmatchedDropped, 1);
});

test("normalises and weights scores, with bonuses and penalties", () => {
  assert.deepEqual(normalize([0, 5, 10]), [0, 0.5, 1]);
  assert.deepEqual(normalize([2, 2]), [1, 1]);
  assert.ok(Math.abs(bayesianRating(4, 20) - (4 * 20 + 3 * 10) / 30) < 1e-9);

  const high = {
    id: "a",
    title: "Clean Film",
    poster: "https://commons.example/poster.jpg",
    sitelinks: 10,
    downloads: 1000,
    rating: 4,
    reviews: 20,
    awards: 0,
    nominations: 0,
    hasReviewScore: false,
  };
  const low = {
    id: "b",
    title: "Other Film",
    poster: "https://commons.example/other.jpg",
    sitelinks: 0,
    downloads: 0,
    rating: null,
    reviews: 0,
    awards: 0,
    nominations: 0,
    hasReviewScore: false,
  };
  const scores = computeScores([high, low], WEIGHTS);
  assert.ok(scores[0] > scores[1]);
  assert.ok(scores[0] <= 1 && scores[0] >= 0);
  assert.ok(Math.abs(scores[0] - (WEIGHTS.sitelinks + WEIGHTS.downloads + WEIGHTS.rating)) < 1e-9);

  const onlySitelinks = computeScores([high, low], {
    sitelinks: 1,
    downloads: 0,
    rating: 0,
    awards: 0,
    nominations: 0,
    review: 0,
    filenamePenalty: 0,
    noPosterPenalty: 0,
  });
  assert.deepEqual(onlySitelinks, [1, 0]);

  const noPoster = computeScores([high, { ...high, id: "c", poster: null }], WEIGHTS);
  assert.ok(Math.abs(noPoster[0] - noPoster[1] - WEIGHTS.noPosterPenalty) < 1e-9);
  const fileName = computeScores(
    [high, { ...high, id: "d", title: "Double.Indemnity.1944.720p.BrRip.x265.mkv" }],
    WEIGHTS,
  );
  assert.ok(Math.abs(fileName[0] - fileName[1] - WEIGHTS.filenamePenalty) < 1e-9);

  const best = computeScores(
    [{ ...high, awards: 2, nominations: 3, hasReviewScore: true }],
    WEIGHTS,
  );
  assert.ok(Math.abs(best[0] - 1) < 1e-9);
  assert.deepEqual(computeScores([], WEIGHTS), []);
});

test("maps Wikidata genre labels onto the shelf ids", () => {
  assert.equal(mapGenre("film noir"), "noir");
  assert.equal(mapGenre("screwball comedy"), "comedy");
  assert.equal(mapGenre("romantic comedy"), "comedy");
  assert.equal(mapGenre("comedy film"), "comedy");
  assert.equal(mapGenre("science fiction film"), "science-fiction");
  assert.equal(mapGenre("animated film"), "animation");
  assert.equal(mapGenre("not a genre"), null);
  assert.deepEqual(
    mapGenres(["film noir", "screwball comedy", "romantic comedy", "science fiction film", "animated film", "unknown"]),
    ["noir", "comedy", "science-fiction", "animation"],
  );
});

test("classifies trailers, episodes, compilations and shorts", () => {
  assert.equal(isTrailer("The Film Trailer", []), true);
  assert.equal(isTrailer("The Film", ["movie_trailers"]), true);
  assert.equal(isTrailer("The Film", ["feature_films"]), false);
  assert.equal(isEpisodeTitle("Show S01E02"), true);
  assert.equal(isEpisodeTitle("Show Episode 2"), false);
  assert.equal(isEpisodeTitle("Plain title", true), true);
  assert.equal(isCompilation("Charlie Chaplin Film Fest"), true);
  assert.equal(isCompilation("Buster Keaton Collection"), true);
  assert.equal(isCompilation("Normal Film"), false);
  assert.equal(isNotFilmTitle("Spider-Man: The Animated Series (Complete 1994 Series)"), true);
  assert.equal(isNotFilmTitle("Three Stooges Episodes"), true);
  assert.equal(isNotFilmTitle("Show Season 2"), true);
  assert.equal(isNotFilmTitle("Show S01E02"), true);
  assert.equal(isNotFilmTitle("The General"), false);
  assert.equal(isShort(39.9), true);
  assert.equal(isShort(40), false);
  assert.equal(isShort(null), false);

  assert.equal(classifyFilm({ title: "Movie Trailer", minutes: 90 }).drop, "trailer");
  assert.equal(classifyFilm({ title: "Show S01E02", minutes: 30 }).drop, "episode");
  assert.equal(classifyFilm({ title: "Some Film Collection", minutes: 90 }).drop, "compilation");
  assert.equal(
    classifyFilm({ title: "Three Stooges Episodes", minutes: 90 }).drop,
    "notFilm",
  );
  assert.equal(
    classifyFilm({ title: "Fine Film", isNotFilmInstance: true, minutes: 90 }).drop,
    "notFilm",
  );
  const shortFilm = classifyFilm({ title: "Funny Cat", minutes: 12 });
  assert.equal(shortFilm.drop, null);
  assert.equal(shortFilm.short, true);
  const feature = classifyFilm({ title: "Funny Film", minutes: 95 });
  assert.equal(feature.drop, null);
  assert.equal(feature.short, false);
});

test("cleans file names into titles and strips descriptions", () => {
  assert.equal(
    cleanArchiveTitle("Double.Indemnity.1944.720p.BrRip.x265.HEVCBay.com.mkv"),
    "Double Indemnity",
  );
  assert.equal(cleanArchiveTitle("The_House_On_Haunted_Hill"), "The House On Haunted Hill");
  assert.equal(cleanArchiveTitle("His Girl Friday"), "His Girl Friday");
  assert.equal(cleanArchiveTitle("Sabrina (1954)"), "Sabrina");
  assert.equal(
    cleanArchiveTitle("Sunset Boulevard (restored) (1950, BW cinematography benchmark, imdb score: 8 4)"),
    "Sunset Boulevard",
  );
  assert.equal(cleanArchiveTitle("The Ten Commandments /"), "The Ten Commandments");
  assert.equal(cleanArchiveTitle('"The Flapper" (1920) starring Olive Thomas'), "The Flapper");
  assert.equal(cleanArchiveTitle("Dr. Strangelove"), "Dr. Strangelove");
  assert.equal(looksLikeFileName("Double.Indemnity.1944.720p.BrRip.x265.mkv"), true);
  assert.equal(looksLikeFileName("His Girl Friday"), false);
  assert.equal(stripHtml("<p>Hello &amp; <b>world</b></p>"), "Hello & world");
  const cut = cutDescription("First sentence. Second sentence. " + "x".repeat(700), 399);
  assert.equal(cut, "First sentence. Second sentence.");
  assert.ok(cut.length < 400);
});

test("normalises titles and picks Wikidata labels in order", () => {
  assert.equal(normalizeTitle("The General"), "general");
  assert.equal(normalizeTitle("A Star Is Born"), "star is born");
  assert.equal(normalizeTitle("Amélie"), "amelie");
  assert.equal(normalizeTitle("20,000 Leagues Under the Sea"), "20000 leagues under the sea");
  assert.equal(normalizeTitle("Steamboat Bill, Jr."), "steamboat bill jr");
  assert.equal(
    pickWikidataLabel([
      { lang: "mul", value: "Dr. Strangelove" },
      { lang: "en", value: "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb" },
    ]),
    "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",
  );
  assert.equal(pickWikidataLabel([{ lang: "en-gb", value: "Colour" }, { lang: "mul", value: "Color" }]), "Colour");
  assert.equal(pickWikidataLabel([{ lang: "mul", value: "Dr. Strangelove" }]), "Dr. Strangelove");
  assert.equal(
    pickWikidataLabel(
      [
        { lang: "pt", value: "Crepúsculo dos Deuses" },
        { lang: "sh", value: "Sunset Boulevard" },
      ],
      "Sunset Boulevard",
    ),
    "Sunset Boulevard",
  );

  const preScores = computePreScores([
    { id: "a", title: "High", sitelinks: 40, downloads: 100000, rating: 4.5, reviews: 20 },
    { id: "b", title: "Low", sitelinks: 0, downloads: 0, rating: null, reviews: 0 },
  ]);
  assert.ok(preScores[0] > preScores[1]);
  assert.ok(preScores[0] <= 1 && preScores[0] >= 0);
});
