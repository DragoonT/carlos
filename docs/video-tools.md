# Video's editing tools, on a phone and with Carlos

Video (`apps/video`, Studio's editor in carlOS, `docs/creator-apps.md`) designed for a phone, and
its edits offered as WebMCP tools (`docs/webmcp.md`), so the person can run them from the tools
pane (`docs/browser.md`) and Carlos can edit a video while the person watches. The boards are
`design/video-editor`; the desktop editor stays as the desktop canvas draws it (Studio and editor,
Dec 13; Video and the media library, Dec 14), and these boards follow its story and its grammar:
the transcript is the cut and the captions, the timeline is chunky beats.

## Today

Video registers five tools (`apps/video/src/lib/tools.js`): `list_projects`, `describe_project`,
`make_project`, `render`, `render_status`. They manage projects; none edits one. At 390 px the
editor's transport row overflows (`docs/creator-apps.md`, step 2).

## Video on a phone

- **The projects**: a list, newest first, each with its poster, length and format; New from a
  template or blank; Record screen.
- **The editor**: the stage at the top in the project's frame (9:16 here), the transport under it
  (play, the time, undo and redo), then three pivots: **words** (the transcript in beats, where
  deleting words cuts them and the same text is the captions), **timeline** (the beats as chunky
  clips, the captions as pills, the music bed), **layers** (each layer and its inspector). A
  selection swaps the bar at the bottom for what acts on it: Cut, Split, Trim, Move, and More.
- **Export**: a sheet with the frames (9:16, 1:1, 16:9), the quality and where it goes (Videos, or
  Posts as a draft).

## The tools

Every edit is an entry in the project's history, so every edit can be undone; edits change only
the project, never a file outside it until Export. So the edits are `readOnly: false,
consequential: false`, and, Video being carlOS's own app (a system app since 0.3.7, shipped with
the phone), they run without asking (the rule in `docs/webmcp.md`). What leaves the phone or
deletes asks first.

| Group | Tool | Input | What it does |
|---|---|---|---|
| Read | `list_projects` | | The projects, newest first (today's) |
| Read | `describe_project` | slug | Its layers, beats, length and frame (today's, with the beats) |
| Read | `read_transcript` | slug | The words with their times, by beat |
| Read | `find_moments` | slug, words | Where something is said: each match's time and beat |
| Read | `list_changes` | slug | The project's history: each change, who made it, undoable or not |
| Edit | `cut_words` | slug, from, to (word indexes) | Cut the words and their video; the captions follow |
| Edit | `cut_range` | slug, start, end | Cut a span of time |
| Edit | `remove_fillers` | slug, words? | Cut "um", "uh", "tipo", "né"… (the list is the person's language's) |
| Edit | `tighten_pauses` | slug, longer_than, keep | Shorten every pause longer than a length to a kept length |
| Edit | `split_at` | slug, time | Split the clip under the time |
| Edit | `trim_clip` | slug, clip, start?, end? | Move a clip's in or out point |
| Edit | `move_clip` | slug, clip, to | Move a clip in time or to another layer |
| Edit | `add_media` | slug, item, at, layer? | Place an item from the library (`library.*`) |
| Edit | `add_music` | slug, item, under_voice_db? | A music bed, ducked under the voice |
| Edit | `set_volume` | slug, layer, db | A layer's volume |
| Edit | `add_text` | slug, text, at, length | A title or a caption of its own |
| Edit | `style_captions` | slug, style | The captions' look: one of the project's styles |
| Edit | `reframe` | slug, format | 9:16, 1:1 or 16:9, the stage's layers moved to fit |
| History | `undo`, `redo` | slug | One step |
| History | `undo_changes` | slug, since | Every change since a point (Carlos's whole task, for one) |
| Finish | `render`, `render_status` | slug, format? | Export to Videos (today's) |
| Finish | `send_to_posts` | slug | A draft in Posts; nothing is published (Posts publishes, and asks) |
| Finish | `delete_project` | slug | Consequential: asks first |

Every answer says what changed in the person's terms: the length before and after, the words
cut, the clips moved, so the pane and Carlos can show it.

## Carlos edits

- Holding the mustache over Video gives Carlos the open project: its length, its beats, its words.
  Suggestions come from it ("Cut the ums", "Under 45 seconds", "Music quieter under my voice").
- He edits through the tools, with the person watching (`docs/browser.md`, "Carlos at work"): the
  edge, the strip saying what he is doing and where in the video, the span he is changing marked
  on the timeline and in the words. Pause stops after the step under way; Play while paused
  previews the cut as it stands; Take over gives the editor to the person; Stop ends.
- At the end, the face lists what changed, the length before and after, and offers **Undo all**
  (`undo_changes` since the task began) beside **Keep**. Nothing he did is out of the history.
- Export and sending to Posts are his to do only when asked; deleting asks first, always.

## To build after the boards

The steps, with what exists today and the end tests, are `docs/tools-ux-plan.md`.


- The edit tools over Studio's core (`packages/carlos-studio`): its timeline, its transcript and
  its history already exist; each tool is a function over them with a Node test.
- The phone layout of the editor (the creator-apps session's app; coordinate before building).
- `find_moments` and `remove_fillers` read the transcript Settings › Speech's model made.
