# @carlos/studio

The Studio core, open in carlOS: the timeline, clips and their geometry, animation presets
and keyframes, filters, fonts, scene composition, templates and their fill, the `studio/0.1`
format validator, asset helpers, and an in-page renderer. It is the part of Studio that does
not draw a view or own a controller, shared by carlOS's creator apps (Video, Image, Carousel,
Audio).

It came from light-private's `@lightstart/studio` core on 2026-12-14. The package is AGPL-3.0-or-later, as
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
| `controllers/` | The project editor, its document and its page controllers |
| `social/` | Social's data layer, publishing, messaging and the Instagram mapping, behind the host adapter; its views are not here yet |
| `views/` | The editor's views: the project editor, its panels, the projects and templates pages, the screen recorder and the modals it opens |
| `host/` | The host adapter: `files`, `history`, `dialogs` and the page state over a `FilesBackend`, a `FilesBackend` over the shared `file` model, and a memory backend for tests |
| `snippets/` | The built-in snippets and the user-snippet seam |
| `scripts/tags.js`, `tags.json` | The view tags the app's generation defines, written by the script the source uses |
| `commands.js`, `unit.js`, `library.js`, `seams.js`, `ready.js`, `form-renderers.js` | The editor's commands, unit surface, library view, seams, start gate and form controls |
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
| `configureHost({ social: { providers: { instagram } } })` | `host/index.js`, read by `social/lib/instagram.js` | The optional Instagram controller Social publishes, reads comments and messages through |

A `StudioFs` (in `types.ts`) is the files the core reads and writes. `resourceReverted` in
`timeline/reverted.js` is a light event a host can follow to reload a closed project.

## The editor and its host

`controllers/`, the editor's commands and snippets, and the seams that wire them are here.
They import the host adapter in `host/` instead of Light's admin: `files`, `history`,
`dialogs`, `adminConfig`, `toolConfig`, `configureFiles`, `configureHost`, `ensureSession`
and `loadAdminSession`. `configureHost({ files, root, config, library, social })` fills the
files backend, Studio's root, the page state and, when the app has them, the media library
and Social. A `FilesBackend` has `read`, `readBlob`, `write`, `delete`, `list` and `exists`;
`host/memory.js` supplies one over memory, with a small content-addressed library beside it.

`host/file.js` is the shared `file` model (one row per path, its content a string or Blob, its
`folders` an indexed multi-entry array), which an app keeping files itself re-exports from its
`src/models/file.js`, and `host/model-files.js` is the `FilesBackend` over it; its `prepare` writes
what the folder starts with before the first use.

Social's controllers, its store and its pure helpers are here in `social/`; its views are not
(part two). Posts keep Studio's data layout under the configured root, so the app chooses where
they live. Instagram itself is not ported: `social/lib/instagram.js` reads the controller the
host supplies through `configureHost({ social: { providers: { instagram } } })`, and with no
provider every publishing, comments, messages and insights path answers "not connected".
`social/types.ts` also carries small stand-ins for the Instagram shapes the shared code names,
and `social/lib/instagram-map.js` stays pure so a provider can arrive later.

What does not move here yet: `units/`, Social's views, `extension.js` and `agent-tools.js`.
`uri.js` speaks the app's own paths (`/`, `/project/<slug>`, `/templates`). The library itself
lives outside the package: `library.js` forwards to the small interface `configureHost({ library })`
supplies (including its `generateActions`, when it has them) and answers empty/null without one.
`lib/today.js`, `lib/posts.js` and `lib/social-metrics.js` are here; their `social/types.ts`
is copied for its shapes.

## Tests

The core tests are plain scripts on `@lightstart/test/assert.ts`. They live in `test/`,
one per copied module or area. Run them with `node --test test/*.test.ts` (they are
node-safe and use no browser API) or through `light test`.
