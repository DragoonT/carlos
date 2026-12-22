# Streaming

Streaming plays films from open providers. Its first provider is the Internet Archive's
public-domain films: browse shelves, search titles, directors, cast and years, open a film's
details, and stream its MP4 parts over plain HTTPS (archive.org supports range requests, so seeking
works without torrents).

The app is a `light` bundle served at its own origin, `http://streaming.apps.localhost:8471/`, so
its IndexedDB store and saved settings are its own. It needs no carlOS permission: network access
is not a permission in the carlOS table (`uses` is empty).

## Providers

All catalogue-specific code lives behind one interface in `src/providers/types.ts`:

```ts
type Playback = "files" | "embed";

interface Provider {
  readonly id: string;
  readonly name: string;
  readonly homepage: string;
  readonly playback: Playback;
  load?(): Promise<void>;
  shelves(locale?: string): Shelf[];
  browse(shelfId: string, page?: number): Promise<FilmPage>;
  search(query: string, page?: number): Promise<FilmPage>;
  film(id: string): Promise<FilmDetails>;
}
```

`playback` says how a provider plays: `"files"` means the provider supplies its own part URLs and
download is allowed; `"embed"` means it plays in its own player and offers no download. The Archive
is `"files"`.

A `Film` listing carries `providerId`, title, year, poster, genres, directors, cast, `publicDomain`
and minutes. `FilmPart` carries `providerId`, URL, label and duration. `FilmDetails` adds runtime,
plain-text description and the playable parts in order. `FilmPage` holds the films, page number,
total and whether another page exists.

To add a provider:

1. Write `src/providers/<id>.ts` exporting a `Provider` (pure parsing and validation kept apart
   from fetching where possible, as `archive.ts` does).
2. Add it to the `providers` list in `src/providers/index.ts`.
3. Add fixture tests under `test/` with `fetch` stubbed; tests never use the network.

The registry (`src/providers/index.ts`) keeps the plugged-in providers, remembers which are enabled
(all by default, saved in localStorage under `streaming.providers.v1`; the old
`streaming.sources.v1` key is still read when the new one is absent), groups the enabled providers'
shelves with `shelvesByProvider()`, and searches every enabled provider with `searchAll()`, merging
and de-duplicating the results.

## Where the Archive's data comes from

The Archive provider reads a ranked catalogue file, version 1, generated weekly by the generator in
`tools/` (owned separately). It is served from:

`https://raw.githubusercontent.com/trycarlos/carlos/main/apps/streaming/catalogue/archive.json`

The catalogue's shape:

```json
{
  "version": 1,
  "generated": "<ISO date>",
  "provider": "archive",
  "shelves": [
    { "id": "top", "title": { "en": "The best", "pt": "Os melhores" }, "films": ["<film id>"] }
  ],
  "films": [
    {
      "id": "Q1066714",
      "title": "His Girl Friday",
      "year": 1940,
      "minutes": 92,
      "genres": ["comedy"],
      "directors": ["Howard Hawks"],
      "cast": ["Cary Grant", "Rosalind Russell"],
      "poster": "https://commons.wikimedia.org/wiki/Special:FilePath/...?width=480",
      "description": "plain text",
      "publicDomain": true,
      "archive": "his_girl_friday",
      "parts": [{ "url": "https://archive.org/download/his_girl_friday/x.mp4", "label": "", "seconds": 5523 }],
      "score": 0.873,
      "signals": { "sitelinks": 42, "downloads": 1483174, "rating": 4.6, "reviews": 31, "awards": 0 }
    }
  ]
}
```

`id` is a Wikidata id or `ia:<identifier>`; `year` and `minutes` may be null, as may `poster`,
`publicDomain` and a part's `seconds`. Shelf ids are `top`, `noir`, `comedy`, `horror`,
`science-fiction`, `western`, `drama`, `adventure`, `crime`, `romance`, `war`, `musical`,
`animation`, `documentary`, `silent` and `shorts`; some may be missing.

The provider validates the file (version 1 and every field's type) and refuses a bad file, keeping
the last good copy in use. Every part URL must start with `https://archive.org/download/`; any
other URL is dropped so a bad catalogue cannot point the player elsewhere. `shelves(locale)` returns
the catalogue's shelves in `en` or `pt`; `browse()` pages through a shelf; `search()` matches title,
directors, cast and year, accent-insensitively and case-insensitively, ranked by match quality and
then by score, with no network; `film()` reads from the catalogue with no metadata call. The
catalogue URL is the `CATALOGUE_URL` constant and a provider factory lets tests replace it.

## Offline loading and refresh

The last good catalogue is kept in the `catalogue` Light model (IndexedDB store `catalogue`),
keyed by provider id. On load the provider reads the stored copy first, so the shelves, search
and film pages open instantly and work offline. It fetches the catalogue when there is no stored
copy, and otherwise refreshes in the background only when the stored copy is older than a day. A
failed request or an invalid file leaves the last good copy in place. The model is only a cache:
a full or blocked store loses the copy, never playback.

## Saved progress

`src/store/progress.ts` saves each film's position in the `watched` Light model, keyed
`providerId:filmId`. The continue-watching list is the started,
unfinished films (within the last ten seconds of the end counts as finished), most recent first,
read from the `updated` index.

## Limits

- Streaming needs an internet connection for the film itself and uses mobile data; the catalogue
  and search work offline, but films are not downloaded for offline playback.
- Posters and video files do not send CORS headers, which is fine for `<img>` and `<video>`
  elements (the app never reads them through `fetch`/canvas). Video requests follow a redirect to
  an archive.org storage node. carlOS adds no Content-Security-Policy to a Light app's own origin,
  so these requests are not blocked.
- Only parts the catalogue lists are offered; films with no valid part have no playable parts.
- Catalogue metadata can be incomplete (missing year or runtime), and descriptions are plain text.
- Embed providers play in their own player and are not downloadable; they will be added as
  providers alongside the Archive.

## The Archive's terms

Streaming only reads the Internet Archive's public catalogue and its public-domain films. Use is
subject to the Internet Archive's Terms of Use: <https://archive.org/about/terms.php>.
