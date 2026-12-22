# Coach

Speaking practice: drills, a take recorded and reviewed with its waveform and
transcript, scripts, and progress. It draws Delivery from
[`@carlos/studio`](../../packages/carlos-studio) over carlOS's host in
[`src/lib/seams.js`](src/lib/seams.js).

- **Places**: Home (`/`, today's drill, the last take, recent takes and
  progress), a drill (`/drill/:id`), a take's review (`/take/:id`, its
  waveform, transcript with fillers marked, and metrics), scripts
  (`/scripts`, `/script/:id`, `/script/new`) and progress (`/progress`). A nav
  pane on the desktop, three pivots at the bottom of the phone. A mic check
  sits at `/lab`.
- **Records**: takes and scripts are JSON under `Documents/Coach/takes/` and
  `Documents/Coach/scripts/`, when carlOS grants `files:documents`. Each
  take's sound is written under `Music/Coach/takes/` with `files:music`,
  because `Documents` is not one of the media library's roots and the library
  only sees `Pictures`, `Videos` and `Music`. Otherwise, in a tab or when a
  permission is refused, both folders live in the `file` Light model in this
  origin's IndexedDB and a demo is seeded: two takes with synthetic
  transcripts and sound, and a script.
- **The transcript** is the library's: once the sound is written, the take is
  queued with `library.transcribe`, its progress arrives on the
  `library.transcribe` event, and the words are read back when the job is
  done. The metrics (words per minute, fillers, pauses) and the script check
  are computed in the page from the transcript's word times. The word read
  uses `library.transcript`, which carlOS gates at `library:all` (an
  install-time capability for system apps): if the phone refuses it, the take
  keeps its sound and says the transcript is not available. In a tab the demo
  times a recorded take's words from its drill, so the review works without a
  speech engine.
- **The critique** is the measured one: the numbers and what they say. A
  model-written critique is not wired in this package and says so in a plain
  line; Carlos can provide one later through WebMCP.
- **The lab** records and shows the level. Studio's in-page speech model is
  not part of this package; carlOS transcribes through its library service.

It is a Light app: `pnpm install`, then `npx light serve` here, or
`pnpm exec light build`. Its record names the shell's `os-mic` icon, the teal
`#0e7c66` (unused by the other apps), and its uses (`files:documents`,
`files:music`, `library:read`, `library:write`, `microphone`).
