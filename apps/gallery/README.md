# Gallery

Gallery is carlOS's pictures as a Light app of its own: the grid by day with its thumbnails, the
empty state when there are none, and a viewer that opens a photo, swipes to its neighbours, shows
its Info and deletes it. It replaces, in a later step, the Gallery drawn inside the shell's page.

On carlOS API level 6 it is also a view over the media library: the search field asks
`library.search` over titles, tags and transcripts, the grid shows the library's images and the
videos in `~/Videos` (with their duration and a poster from `library.thumbs`). The grid reads every
image and video, a kind at a time in pages of 200, so music does not push them out. The viewer edits
an item's title and tags through `library.update`, found by its hash. A file's one item is asked by
its path under the home with `library.get`, not found in the list. A level 5 carlOS keeps today's
app, with no search, tags or videos. Tapping a video asks carlOS's native player straight from the grid and stays there while it
plays; when the native player is missing the viewer opens at that video, showing its cover with
a play button, its date line, its duration and the Info and Delete commands. Play asks the
native player again, and when it is missing the cover is replaced by a plain `<video>` with the
browser's own controls.

It asks carlOS for `photos:read` and `photos:write`, and, as a system app, `library:all`.
`photos.scan` indexes Pictures into the `photo` model, `photos.thumbs` answers up to 60 names per
call, `photos.view` gives a photo at screen size, and `photos.delete` removes it from Pictures and
the rows. `library.list`, `library.get`, `library.search`, `library.thumbs`, `library.update` and
`library.scan` are the library's. The rows themselves come over the host API's channel as Light's
own stores (`@carlos/host/stores`), so `liveRows` and the `photo` model work exactly as they do in
the shell.

## Routes

The route is the state. `/` is the grid; `/photo/:name` is the viewer on that photo, with the grid
kept under it so the scroll is still there. A tap on a cell navigates to the photo's route, closing
goes back to `/`, and the Camera opens `/photo/<encoded file name>` after a shot. Swiping to the
next or previous photo navigates to its route.

## Sleeping

The grid's scroll position and the open sheet are props bound to the `resume` adapter, so an app
carlOS puts to sleep comes back with its grid where it was and its sheet still open. The photo is
in the route, which the shell keeps with the window. `setResumeKey(info.window)` runs before the
controllers bind, and a window that is not a resume (`info.resumed` is false) clears its stale keys.

**A tab has no photo rows.** The host API's stand-in serves no `photos.*` and no store frames, so
the app keeps its rows in the generated worker's memory stores. At level 6 the stand-in answers
`library.*`, so the tab shows its demo items and the search field; the sleep check sets
`window.__carlosDev`, and `src/seed.js` then answers a few demo rows too.

## Structure

| Path | What |
|---|---|
| `src/app.js` | The web host, the theme, the root view, the dev stand-in, and the resume key |
| `src/connect.js` | The shell's stores in carlOS, the worker's memory stores in a tab |
| `src/controllers/photos.js` | The rows (`liveRows`), the thumbnails and views, the calls |
| `src/controllers/photos-state.js` | The scroll and the sheet, bound to `resume` |
| `src/views/photos-grid.js` | The heading, the days, the cells and the empty state |
| `src/views/photos-viewer.js` | The photo on black, a video's cover and play button (with the browser's `<video>` fallback), its band, its sheet, swipe and zoom |
| `src/lib/photos.js` | The days, the labels, the route mapping, the library items as grid entries, the durations, the thumbnail batches, the poster map and a Pictures file's path |
| `src/locales/en.js`, `src/locales/pt.js` | The app's words, English and Portuguese |
| `check/sleep.json` | Scrolls the grid, opens a photo, for `light carlos:check --sleep` |
| `test/photos.test.js` | The days, the route mapping and the batches |
| `test/empty.browser.test.js` | The app in a tab, with no items in the library |
| `test/library.browser.test.js` | The search, a tag edited, a video's poster fallback, cover, play button, native player posting and `<video>` fallback, over the stand-in's library |
| `app.json` | The catalogue record: kind `light`, `system`, `uses: ["photos:read", "photos:write", "library:all"]`, `api: 8`, `version: 1.4.3` |
| `@carlos/build` | `light build` writes `bundle/` and `files.json` |

## Build

The app links a Light checkout (see `package.json`), so install once with `pnpm install`, then:

```sh
pnpm exec light build
```

`pnpm exec light build` builds through [`@carlos/build`](../../packages/carlos-build/README.md): it replaces
`bundle/` with the build's files and writes `bundle/files.json`, the version from `app.json` and
every file with its size and SHA-256, sorted by path. It touches only this folder. Raise `version`
in `app.json` on every change before rebuilding.
