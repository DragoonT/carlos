# @carlos/studio

The Studio core, open in carlOS: the timeline, clips and their geometry, animation presets
and keyframes, filters, fonts, scene composition, templates and their fill, the `studio/0.1`
format validator, asset helpers, and an in-page renderer. It is the part of Studio that does
not draw a view or own a controller, shared by carlOS's creator apps (Video, Image, Carousel,
Audio).

It came from light-private's `@lightstart/studio` core on 2026-12-14. The package is MIT, as
its `package.json` says; the vendored modules keep their own licences.

The modules are JavaScript with JSDoc types, as `@lightstart/components` is. Shared shapes
live in `types.ts`.

## What is here

| Folder | What it holds |
|---|---|
| `animations/` | In/out/ambient presets, keyframe sampling and overrides |
| `clips/` | Clip geometry, captions, text fitting, and a renderer per clip type |
| `compose/` | Helpers that build a timeline from layers, keyframes and springs |
| `filters/` | The filter registry and its CSS filter strings |
| `fonts/` | Google Fonts metadata and the loader |
| `format/` | The `studio/0.1` validator core and its `SPEC.md` |
| `render/` | Frame, scene, audio and MP4 rendering in the page |
| `timeline/` | Project files, edits, geometry, grouping, migration and undo snapshots |
| `assets/` | Render rows and asset-usage scanning over the project files |
| `data/` | Template and kind data used by the timeline tests and the views |
| `templates/` | Template documents, their fill, defaults and thumbnails |
| `lib/` | The core's pure helpers |
| `vendor/` | Runtime re-exports of the media and ffmpeg modules |
| `challenges/` | The challenges data |
| `types.ts` | The shared shapes, incl. `StudioFs`, `StudioRoots`, `UndoTransaction` and `StudioDocument` |
| `signals.js` | The core's observable state and render events |
| `uri.js` | Studio addresses to the host app's paths, and `file:///<path>` addresses to paths under the root |

## Host-free seams

The core never reads a global. Everything a host owns is injected:

| Seam | Where | What it stands for |
|---|---|---|
| `configurePaths({ media, library, social, snippets })` | `lib/paths.js` | The workspace root names |
| `configureRender({ brandKit })` | `render/seams.js` | The active brand kit a render resolves tokens against |
| `configureAssetUsage({ libraryHashFromUri })` | `assets/usage.js` | The library hash a uri names |
| `listRenderRows({ fs, open })` | `assets/media.js` | Opening a project from a media row |
| `deleteProject({ slug, fs, closeTabs })` | `timeline/ops.js` | Closing the tabs a deleted project had open |
| `docSnapshotTx({ ..., doc })` | `timeline/snapshot-tx.js` | Handing an undo snapshot back to the open document |

A `StudioFs` (in `types.ts`) is the files the core reads and writes. `resourceReverted` in
`timeline/reverted.js` is a light event a host can follow to reload a closed project.

## What did not move yet

The host layer — `uri.js`'s admin routes beyond the file addresses, `library.js`,
`commands.js`, `seams.js`, `extension.js`, `scripts/tags.js`, `tags.json`, `agent-tools.js`,
`ready.js`, `unit.js`, the controllers, the views, the units and Social — stays out of this
package. So do `lib/today.js`, `lib/posts.js` and `lib/social-metrics.js`, which import
`../social/types.ts`. A host adapter brings them later.

## Tests

The core tests are plain scripts on `@lightstart/test/assert.ts`. They live in `test/`,
one per copied module or area. Run them with `node --test test/*.test.ts` (they are
node-safe and use no browser API) or through `light test`.
