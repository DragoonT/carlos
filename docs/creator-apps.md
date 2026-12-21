# The creator apps: Studio, its neighbours, and a media library for everything

**Status: proposed (2026-12-13); the library's storage and the split by medium decided.** How the
Studio built in light-private (`@lightstart/studio`, its
six units, `@lightstart/library` and the tools beside them) becomes several carlOS apps and a few
system services, open source in this repository. Nothing here is built yet; nothing is redrawn
until this map is agreed.

## Built

- **2026-12-13/14, step 1 of the plan, most of it**: the library service (`system/backend/src/library.ts`,
  93144173), the carlOS API's level 6, not yet released (`media.pick`, `library.*`, picked items
  served on the app's own origin, 444719f8), and the picker sheet (ddf3e6f8). Not yet: Gallery and
  Music reading the library, Files calling `noteChanged` when it moves a file, videos' and sounds'
  durations and posters, Discover (the importers).
- **2026-12-14, the rest of step 1**: videos' and sounds' durations and sizes (`gst-discoverer`),
  videos' posters, `library.thumbs` and `library.get({ path })`, Files telling the library what it
  changes (efd50048, 8552c44a), Gallery 1.3.0 searching, tagging and showing videos through the
  library (052355d0).
- **2026-12-14, step 2**: Studio's core, controllers and views in `packages/carlos-studio`
  (7a81e00f, 1e451150, 1d7e1f8d), behind a host adapter ported from Light's admin, so nothing
  imports it; reading and writing files scoped by folder (`files.read`, `files.write`,
  `files:videos`, `files:music`, efd50048); `apps/video` 0.1.0 on them (1d7e1f8d). Not yet:
  mediabunny and ffmpeg still load from esm.sh at run time (to vendor), the transport row
  overflows at 390 px, the catalogue's signature is to be renewed on the Mac, Studio's
  `controllers/studioDoc.js` keeps a camelCase file name its views import.
- **2026-12-14, step 3**: Image (369fd519) and Carousel (4afeab97) on the shared core; projects at
  `Videos/Projects/<slug>` and `Pictures/Projects/<slug>` (5d4ef30f); the package's hooks: projects
  by kind, templates by what they make, export answering its path, the carousel's slides in the
  format, a carousel template's cards made as Image projects (55ed973f). Not yet: Carousel's crop
  frame drawn over the whole media with the rest dimmed.
- **2026-12-14, step 4, capture**: screenshots and screen recording as a service with its API,
  the recording sign and Quick settings' Stop (7b97f3ea). Not yet: `grim` and `wf-recorder` in
  the phone's and the desktop's packages (`distribution/apk/carlos-phone`, `carlos-desktop`), the
  packaging session's to add.
- **2026-12-14, step 4**: transcription with Parakeet or Whisper through whisper.cpp
  (b2f25478) and Settings › Speech downloading its model, its hash checked (92289984); Video's
  Record screen on capture (051a5765); Audio 0.1.0 and `kind: audio` in the format (b5235081).
  Not yet: `parakeet-cli`'s timestamped output read from a real run on the phone (the parser
  follows its documented format), and the `whisper.cpp` package in the images.
- **The client relayed 7 of the API's 19 events** (`@carlos/host`), so `on()` never heard
  `workout.control`, `live.action`, `heart.rate`, `app.paused` and the rest in carlOS: fixed with
  a test holding the list to `docs/api/current.json` (3ec897de), Fitness and the games rebuilt
  (0eefeaae).
- **The apps' colours**: Video takes Tasks' crimson and Image Notes' violet; Fitness red, Carousel
  indigo, Audio sienna and Posts pink are their own. The palette has no free named colour left;
  which app gives way is still open.
- **2026-12-14, steps 5 to 7**: Posts 0.1.0 with Social, Series, Planning and Insights (35211cfe),
  records in `Documents/Posts` (`files:documents`, 9877d7df); Deals 0.1.0 from CRM, its contacts
  in People (bb772657); `tasks.contribute`, apps' tasks in Tasks and Today (db8f6172); Coach
  0.1.0 from Delivery (13553af5), transcripts readable with `library:read`. Not yet:
  `people.pick` answers no person's id and level 4 is frozen, so Deals keeps a contact by name
  (a picker answering ids belongs to the next level); Instagram as Posts' provider (OAuth and
  tokens need the backend); a model's critique in Coach (Carlos, later).
- **2026-12-14, step 8**: the creator apps' actions as WebMCP tools for Carlos (9918c852); the
  importers as a backend module, tested, not yet wired into the services (a8f41e3b), because
  `system/backend/contract.ts` carried another session's uncommitted work; Generate's background removal
  (MODNet, Apache-2.0, never the non-commercial RMBG) and erasing (LaMa) in Image, local. Not
  yet: the importers' wiring, the picker's Discover tab over them, their hosts in
  `docs/privacy.md` once they can reach the network; mediabunny (esm.sh), ffmpeg.wasm and ONNX
  Runtime's WASM (jsDelivr) vendored into the apps instead of fetched at run time (named in
  `docs/privacy.md` meanwhile).
- **2026-12-14, step 2's AAC path**: Studio's Opus output becomes AAC through the backend rather
  than ffmpeg.wasm: `system/backend/src/transcode.ts` re-encodes the sound with GStreamer (or ffmpeg) and
  copies the video, the carlOS API's level 6 serves it as `media.transcode`, and Video's seams ask
  for it; ffmpeg.wasm stays only as the fallback in a tab.
- **2026-12-14, the rest of step 8**: the importers wired (e1b6ac1c) and Discover in the picker
  (576569dc); AAC transcoding in the backend, `media.transcode`, replacing ffmpeg.wasm for Video
  (a2f3732d); ONNX Runtime's WASM shipped once with carlOS under `/.carlos/runtime/` (026cd8ad);
  Instagram for Posts through the person's own Cloudflare worker (`packages/carlos-instagram`,
  `docs/instagram.md`, 24b20ff9), to be deployed by its owner with `scripts/instagram-worker`;
  `carlos` 0.6.0-r1 depends on wf-recorder, gst-libav, gst-plugins-bad, ffmpeg, whisper.cpp and
  yt-dlp (87cdabdc). Not yet: an app cannot keep a secret in carlOS's password store (Posts keeps
  the worker's device key in its own storage), the importers' keys are entered by hand in the
  password store, and everything here is untested on the phone.
- **The Video spike** (`apps/video`, 995b8102), below, is now the app.

## What exists

The Studio is a tool of Light's admin (`@lightstart/admin`): it runs only under `light serve`, at
`/admin/studio`, inside one app's folder. About 61,600 lines, in three layers:

- **A portable core** (about 16,000 lines): the timeline and its edits (`timeline/`), clips and a
  renderer per clip type (`clips/`), animations and keyframes, filters, fonts, templates and their
  fill (`templates/`, `data/`), the `studio/0.1` project format and its validator (`format/`), and
  rendering to MP4 in the page with WebCodecs, WebGL2 and Web Audio (`render/`). It reads no global:
  the host hands it its files (`StudioFs`), its paths, its brand kit, its library and its dialogs
  through `configure*` functions, all called from one file, `seams.js`.
- **The editor's controllers and views** (about 14,000 lines): the project editor (canvas, layers,
  inspector, timeline, captions, filters, fonts, the insert browser, a screen recorder), Today,
  Projects, Templates, Brand and Positioning, all `lc-*` components in the admin's shell.
- **Social and six units** (about 23,000 lines), merged into the same extension: Social (accounts,
  posts, calendar, comments, messages, experiments, publishing through `@lightstart/instagram`),
  Series (recurring posts), Planning (ideas, hooks, strategy), Insights (results, goals, weekly
  reviews), CRM (contacts, deals, a media kit), To-do (tasks derived from the rest) and Delivery
  (speaking drills: a recorder, takes, scripts, critique). Each unit already sits behind its own
  address scheme (`series://`, `crm://`, …) and imports only a few of Studio's helpers.

Beside it: `@lightstart/library`, a content-addressed media store (`<hash>.<ext>` with a
`<hash>.md` sidecar, a poster, a transcript), importers (Pexels, Jamendo, Freesound, Giphy, Tenor,
a URL, yt-dlp) on a server, and transcription with `@lightstart/stt`; `@lightstart/generate`
(background removal and inpainting in workers, image, video and speech through `@lightstart/ai`);
`@lightstart/editor` (a text and code editor component, no host); `notes`, `tasks` and `inbox`;
and twelve agent tools (`studio_create_project`, `studio_render`, …).

Everything keys off one folder: posts and accounts at its top, projects, renders, templates and the
library under `media/`, the units' records beside them (`contacts/`, `deals/`, `ideas/`, `series/`,
…). A project is a folder: `project.json`, `timeline.json` (or `scene.json`), `assets/`, `renders/`.

## What carlOS already has

Files (a system app with `files:all`), Gallery (`photo` rows over `~/Pictures`), Music (`track` and
`album` rows), Camera, People (persons made of records from sources), Messages (conversations from
providers), Tasks (projects and duties, in the shell), Notes (`apps/notes`), the Workshop, Carlos
(`docs/ai.md`), apps' actions as WebMCP tools (`docs/webmcp.md`), and the carlOS API's levels.

Four of the units duplicate something carlOS has, and should join it rather than sit beside it:
To-do is Tasks, CRM's contacts are People, Social's messages are Messages, the agent tools are
WebMCP.

## The split

### System services (the backend, the carlOS API, the system's sheets)

1. **The media library.** One library for the whole phone, built on `@lightstart/library`'s store:
   - **decided**: files stay where the person keeps them, identified by their hash; the library
     never copies them into a store of its own (Studio's `_library` folder is imported once);
   - every image, video and sound the person keeps (`~/Pictures`, `~/Videos`, `~/Music`, and what
     apps import) gets a content hash as its identity, and a sidecar keyed by it in carlOS's state:
     title, tags, notes, the poster, the transcript, where it came from (lineage), which projects
     use it;
   - a project, a post or a note names an asset by its hash, so a file can move or be renamed
     without breaking what uses it;
   - search over titles, tags and transcripts;
   - Gallery and Music become views over it; Files shows a file's library facts beside it.
   - **The picker** is the reusable widget asked for: `media.pick({ kinds, multiple })`, a system
     sheet over any app (recent, by kind, search, Discover for stock), answering only what the
     person picked, with no permission, as `people.pick` does for people. A system app can embed
     the same browser as a component (`<carlos-media-browser>` in `@carlos/ui`).
   - Rows for apps that read the library as a whole (`asset`), behind an asked permission.
2. **Importers.** Pexels, Jamendo, Freesound, Giphy, Tenor, a URL and yt-dlp move from the admin's
   tool server into the backend; their keys in carlOS's password store (`docs/passwords.md`). What
   they bring lands in the library and in the kind's folder.
3. **Transcription.** `@lightstart/stt` on the phone where it is fast enough, or on the person's
   own computer as Carlos's heavier work does (`docs/ai.md`); a transcript is a library sidecar.
   Video, Audio, the library's search and Coach use it.
4. **Capture.** Screen and window recording and screenshots (`TODO.md`, thread 2) as a system
   service, so Video's "Record screen" and its camera source use it instead of the page's
   `getDisplayMedia`, which a frame in carlOS cannot reach today.
5. **Transcoding.** The AAC path the page lacks (`render/aac-transcode.js`) through the backend's
   GStreamer or ffmpeg.

### Apps (`apps/<id>`, Light apps, open source)

Built in since 2026-12-16: the Studio seven are system apps (`SYSTEM_APPS` in
`scripts/host-api-reference`), shipped with the phone and updated with carlOS, as Lightcode is
since it moved from the Store, so the catalogue and Store do not list them, and Carlos trusts them
as carlOS's own. The homes gather them in the **Studio folder** (`design/studio`, A): one word
on the Mustache home whose mark is the editors' colours and whose line is what one of them says,
opening in place of the blocks; one row in the Tiles home's All apps opening Studio's page, and one
door on Start. Folders are general: an app's record names one (`"folder": "studio"`, checked
against the catalogue's `folders` in `docs/api/current.json`), `system/shell/src/lib/folders.js` gives its order and the
dictionary its name and caption, and the homes' feed (`home.apps`) carries a folder as one entry
holding its apps. A folder is drawn only with two of its apps installed. Search still finds each
app by name. Not built yet: folders the person makes, and pinning a folder by hand.

| App | From | What it is | Uses |
|---|---|---|---|
| **Video** | Studio's project editor for `kind: video`, its timeline, Challenges | Makes a video: the timeline, the canvas, captions, filters, renders to MP4. A project is a folder in `~/Videos/Projects/<slug>/`, in the `studio/0.1` format, so it is a file the person owns. The CSS series' run of show (beats, 9:16, editing by transcript) arrives as an episode template and an editing mode here. Desktop first; the phone opens, trims and renders. | the library and its picker, capture, transcription, transcoding |
| **Image** | the project editor for `kind: image` | Makes one image: a photo retouched and cropped, or a designed card (text, shapes, the brand), on one canvas, exported as an image. Projects in `~/Pictures/Projects/<slug>/`. | the library and its picker |
| **Carousel** | the project editor's carousel mode (`kind: carousel`, `pages.json`), the carousel templates | Arranges a carousel without editing what is in it: slides in order, each a photo, a video or a designed card; the cover; each slide's crop to the carousel's shape (1:1 or 4:5) and its alt text; the caption. A slide points at a library asset or at an Image or Video project, so editing the photo in Image or the clip in Video changes the carousel; Carousel only frames them. A template (Top-N listicle, Polaroid places) makes the carousel and its designed cards as Image projects in one go. Exports a numbered set for Posts. Projects in `~/Pictures/Carousels/<slug>/`. | the library and its picker, Image and Video projects |
| **Audio** | the timeline's audio clips, Delivery's recorder and waveform | Records and cuts sound: a voice-over, an episode, a music bed; edited by its transcript, levels and noise reduction, exported as audio or handed to Video. New: the core has audio clips but no audio project kind (`kind: audio` is added to the format). Projects in `~/Music/Projects/<slug>/`. | capture (the microphone), transcription, the library |
| **Posts** | Social, Series, Planning, Insights | Plans and publishes: ideas and hooks, the calendar, a post and its variants, series that recur, publishing to the accounts, comments, results, goals and the weekly review. Instagram is its first account provider. | Studio's renders, the library, People |
| **Deals** | CRM's deals and media kit | Brand partnerships: a deal's stages, its brief, the media kit as a page to send. Its contacts are People: CRM's contact records become a People source (`app:deals`). | People's picker and rows, Posts' insights |
| **Coach** | Delivery | Speaking practice: drills, a take recorded and reviewed with its waveform and transcript, scripts, progress. | transcription, the microphone |

**One core, four apps.** Video, Image, Carousel and Audio share Studio's core as one package in this
repository (`packages/carlos-studio`: the format, the timeline, clips, animations, filters, fonts,
templates, the renderer), so a fix lands in all four. Templates are shared too:
each app shows the templates of its kind.

**The brand is a carlOS theme.** The brand kit is not a file of Studio's: the person's brand
colours (ground, ink, accent) and faces (heading, body) are a theme in carlOS's theme system
(the themes of Settings › Look), so a brand can also be the phone's look, and
the theme in use is the brand a new project starts from. Templates read the selected theme's
tokens (Studio's `configureRender({ brandKit })` is given the theme), so switching the theme
recolours a draft's designed cards; a finished render keeps the colours it was made with. What a
theme does not hold (the logo, the handle, the voice) sits beside it in the theme's folder. Posts
reads the same. A project opens in the app of its kind; Video can place an
Image project or an Audio project inside a video as a clip, as the core's `scene` clip already
nests a project.

Into what carlOS has:

- **To-do into Tasks.** Its rows (a deal's next step, a post due, a series' edition to approve, the
  week's review) become tasks the apps contribute to Tasks through the carlOS API (a new
  `tasks.contribute`), so one Today holds them.
- **Social's messages into Messages.** Instagram's direct messages become a messages provider,
  as WhatsApp is (`docs/people-calls-messages.md`); comments stay in Posts.
- **The agent tools into WebMCP.** Each app registers its own (`studio_create_project` becomes
  Studio's "Make a project", `studio_render` its "Render"), as People, Phone and Messages already
  do; Carlos calls them.
- **Generate into the library and Carlos.** Removing a background or inpainting is an action on an
  asset in the library (local workers); generating an image, a video or speech goes through Carlos
  to the providers, keys on the person's computer.
- **`@lightstart/editor` into Notes.** carlOS's Notes takes the editor component (Markdown, wiki
  links, backlinks); `notes`, `tasks` and `inbox` are folded into Notes and Tasks, not shipped
  beside them.
- **`@lightstart/camera`** stays a component; carlOS's Camera and Studio's camera source use the
  system's camera service it already has.

## What replaces the admin host

Each app provides, through its own seams file as `seams.js` does today:

- **Files**: a `StudioFs` over the carlOS API's `files.*`, scoped to the app's own folder
  (`~/Videos/Projects` for Video, `~/Pictures/Projects` for Image, `~/Music/Projects` for Audio)
  by an asked permission per folder (`files:videos` and `files:music` are new, as `files:pictures`
  exists), and the app's own storage for its records (posts, accounts, deals).
- **Undo**: `history.snapshot` kept in the app (snapshots in the project folder or the app's
  storage).
- **Dialogs, routes, the shell**: the app's own Light router and `lc-*` dialogs; the admin's
  sidebar, palette and header become the app's nav pane and command bar, in carlOS's theme.
- **The tool server**: the backend services above.
- **`devOnly`**: gone; these are installed apps.

## The spike (2026-12-13)

Studio's project editor runs as a carlOS app in `apps/video` (a spike: its record is
`app.spike.json`, so it is not in the catalogue), in carlOS's dark theme: the project list, the
canvas, the insert browser, the inspector, the transport and the timeline, with no console error.
It took about 470 lines: `@lightstart/admin`'s own `files`, `history` and `dialogs` modules reused
over an in-memory files backend (`configureFiles`), `adminConfig` and `toolConfig("studio").root`
filled by hand, then Studio's `connectStudio()` unchanged.

What it showed a real port needs:

- **A host adapter.** More than twenty of Studio's controllers and views import `@lightstart/admin`
  directly (`files`, `history`, `dialogs`, `toolConfig`, `adminConfig`), not only `seams.js`; the
  core package takes one module of its own that those imports point at, which carlOS fills.
- **A files backend over the carlOS API** with persistence and change events; the API has no
  `files.read`/`files.write` of a file's contents yet, so this is new API (`files:videos` scoped).
- **Dialogs**: `confirm` and `prompt` wait on a renderer the admin shell draws; carlOS draws them
  with its own sheets.
- **Addresses**: `uri.js` hardcodes `/studio/...` routes; they become the app's own.
- **The phone**: the 300 px insert browser and the 340 px inspector overflow 390 px; the editor
  needs a phone layout (both panels as sheets, the timeline below the canvas).
- **Fonts**: the views fall back to a serif in a tab; the app takes carlOS's faces.
- **Stubs to replace**: making a project from a template (`configureTemplateStudio`) and screen
  recording (`configureCapture`) answer "not available" in Studio's own seams.

## Moving them into the open

- The packages are AGPL-3.0-or-later (`studio/package.json`). Before they are published: the templates' default
  photos (`templates/defaults/*.jpg`) and thumbnails need their licences checked and written beside
  them, as `design/assets/CREDITS.md` does; the vendored modules keep their own licences
  (mediabunny, lottie-web, ffmpeg.wasm), named in each app.
- Fonts come from Google Fonts over the network today; carlOS would ship the families the
  templates use and load the rest on demand, said in Privacy.
- The packages move with their tests (101 files for Studio); each app keeps light's gates
  (`light test`, `light typecheck`, `light check`) and carlOS's (`light carlos:check --sizes --sleep`).
- An old workspace folder (a `social/` like `alantriesagain`'s) is imported once: projects into
  the folder of their kind, the library into the system library by hash, posts and accounts into Posts,
  deals and contacts into Deals and People.

## The plan

Each step ends tested and tried on the desktop VM; the phone where only the phone can tell.

1. **The library service and the picker**: the store over the person's folders, sidecars, search,
   `media.pick` and the sheet, the `asset` rows, Gallery and Music reading it. *Verified*: unit tests
   on the store and its moves, the picker in a browser test, Gallery unchanged for the person.
2. **The core and Video**: Studio's core as `packages/carlos-studio`, the project editor as
   `apps/video` on its seams file, projects in `~/Videos/Projects`, render in the page, AAC through
   the backend. *Verified*: Studio's own tests moved, a template filled and rendered to MP4 on the
   desktop, a project made on the phone.
3. **Image**, then **Carousel**, on the same core.
4. **Capture and transcription** as services; Video's Record screen and transcript editing on
   them; then **Audio**.
5. **Posts** with Instagram as its provider; Instagram's messages in Messages; Studio's render to a
   post.
6. **Deals**, its contacts as a People source; **To-do's rows into Tasks** (`tasks.contribute`).
7. **Coach**.
8. **Importers and Generate** in the backend and through Carlos; the agent tools as WebMCP in each
   app.

The design boards follow the plan: the library's picker and Video's editor first, drawn on what
these apps already do, in carlOS's theme.

## Still open

- **Names**: Video, Image, Carousel, Audio, Posts, Deals and Coach are working names.
- **The phone**: which of Studio's editing fits a phone (trim, captions, a template's fill) and
  which stays on the desktop.
- **A level for the API**: `media.pick`, the `asset` rows, `files:videos` and `tasks.contribute`
  belong to the next carlOS API level.
