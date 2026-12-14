# Audio

Records and cuts sound: a voice-over, an episode, a music bed. A project is a folder in
`Music/Projects/<slug>/`, a `studio/0.1` project with `kind: "audio"`, so it is a file the person
owns. It reads and writes that folder through carlOS's `files.*` with `files:music`, and otherwise
runs on an in-memory backend seeded with a demo take whose sound is synthesised in the page.

- **The sound** is a waveform drawn from the decoded file, with play/pause and a playhead. The
  transcript sits under it; a word seeks, a selection and Delete make a cut, and an Undo restores
  the cuts before it.
- **Fillers** (`um`, `uh`, `é`, `tipo`, `né`) are underlined, and "Remove N fillers" cuts them in
  one go.
- **The chain** is a high-pass at 80 Hz, a gentle noise gate and a gain. Export renders it with the
  cuts through an OfflineAudioContext to `renders/<date>.wav`; "Send to Video" writes the
  same render and answers its path, which Video reads from the library.
- **The library** is `media.pick` for importing and `library.transcribe` for a sound with no
  transcript, with the `library.transcribe` event's progress under the waveform.

The project format is in [`@carlos/studio/format/audio.js`](../../packages/carlos-studio/format/audio.js)
and its fields in the format's `SPEC.md`.

Run it with `pnpm install`, then `npx light serve` here and open `/project/demo`.
