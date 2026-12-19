# Undo

A design, not built yet. carlOS offers one Undo for everything that changes the person's data:
what an app does, what Carlos does for them, what the person does themselves. It shows in one
place, the alert bar at the bottom (`system/shell/src/controllers/alerts.js`), says what was done
("12 tasks archived · Undo"), and works the same in every app.

There are two kinds, because there are two kinds of actions:

- **Held**: what cannot be taken back once it has happened (a message sent, a mail, a payment
  started). carlOS waits before it happens, and Undo means it never happens.
- **Reversible**: what changes data carlOS keeps (rows of the person's models, files in the
  home). It happens at once, carlOS keeps what it replaced, and Undo puts that back.

Calls, payments and whatever cannot be held or reversed stay as they are: a second tap to confirm
(`docs/ai.md`, a tool's risk).

## The person's setting

Settings › Undo window: Off, 5 seconds (the default, as `docs/feed.md` holds a send), 10 seconds,
30 seconds. The window is the person's, not the app's: no app chooses how long the person waits.

- A held action waits the window, the bar showing what is coming and a line running out.
- A reversible action's bar stays the window, then goes; its Undo stays in the list below while it
  is still safe.
- Off: held actions go at once, and no bar shows. Reversible actions still keep what they replaced
  (it costs nothing the person sees), so the list can undo them.

## Held

The app asks carlOS to hold, and does the action only when carlOS says go:

```js
const answer = await carlos.undo.hold("Message to Bruno");
if (answer === "go") await send(message);
```

- `undo.hold({ label })` answers `"go"` when the window ends, or `"undone"` when the person taps
  Undo. With the window Off it answers `"go"` at once.
- One hold per app at a time in the bar; a second hold from the same app sends the first one on
  (`"go"`) as Gmail sends the previous message when you send another.
- When the person closes the app, carlOS answers its holds `"go"` and gives the frame two seconds
  to act before it closes it. An app that is killed or crashes loses its held action: what must
  not be lost is held by carlOS itself. Messages and mail sent by Carlos are held by the host,
  which outlives any app (`docs/feed.md`, "Finishing a card").

## Reversible

### Data that never changes in place

carlOS's data is already kept the way Clojure keeps its values. Each model is a log in
`db/<model>.jsonl` (Light's `@lightstart/light/model/jsonl`): a write appends the whole new row,
a later line replaces an earlier one, and a removal appends `{"id":…,"$removed":true}`. A row is
never edited in place, so its old value exists at the moment it is replaced, and undoing a write
is one more write: the old value appended again. History only grows.

The log alone is not enough to undo from: compaction rewrites a file with its rows alone once
stale lines outnumber them, and the IndexedDB and SQL adapters keep no log at all. So a step
keeps the values it replaced itself, the same way on every adapter.

### A step

What an app does between `undo.begin` and `undo.end` is one step, with one label and one Undo:

```js
await carlos.undo.step("12 tasks archived", async () => {
  for (const task of chosen) await tasks.update(task.id, { archived: true });
});
```

`carlos.undo.step` in `@carlos/host` calls `undo.begin({ label })`, runs the function, and calls
`undo.end()`, also when the function throws. While a step is open, the host records every write
the app makes through it:

| The write | What the step keeps | Undo |
|---|---|---|
| A row added (`stores.request`) | that it did not exist | removes it |
| A row changed | the row as it was | writes it back |
| A row removed | the row as it was | adds it back |
| `files.write` over a file | the old file, set aside | puts it back |
| `files.write` of a new file, `files.copy`, `files.createFolder` | that nothing was there | sets the new one aside |
| `files.remove` | the file or folder, set aside | puts it back |
| `files.rename`, `files.move` | the old path | moves it back |
| `tasks.contribute`, `library.update` | the set or the record as it was | writes it back |

Setting aside is a rename into `~/.local/share/carlos/undo/<step>/`, on the same filesystem as the
home, so a deleted video costs no copy and no time. When a step is dropped, what it set aside is
deleted then; a removed file is really gone only when its step's Undo is.

A method that can be neither recorded nor held (`messages.send` from an app, `calls.*`,
`bluetooth.*`) is refused inside a step: "cannot be undone; hold it instead". An app cannot
put a step's Undo on something carlOS cannot take back. The host API's table names each
method's undo (`recorded`, `none` for reads, `refused`), and `docs/api/reference.md` shows it.

### Undoing

Undo restores the step's writes newest first, each as a new write, so it is itself a change that
other apps hear (`stores.event`, `files` changes) and that the app sees like any other.

It checks first that nothing changed since: a row is put back only if it is still what the step
wrote, a file only if it is still the one the step left (its size and change time). What changed
since is left alone, and the bar says so: "Undone, except 2 tasks changed since". Undo never
overwrites newer work, the person's or another app's.

Undo is the bar's button, the list's, `undo.undo({ step })` for an app's own Undo button or its
Ctrl+Z, and Super+Z on a desktop for the bar's newest step. The app hears `undo.undone`
(`{ step, kept }`, `kept` being what changed since and stayed).

### How long a step can be undone

A step stays undoable for a day, and at most 50 steps and 2 GiB set aside; past that the oldest
steps are dropped first. The list (Settings › Recent changes, and Today's Done in
`docs/feed.md`) shows the steps of the day, newest first, each with Undo while it still can.

## Carlos gets it for nothing

Every tool call Carlos makes that changes something runs inside a step labelled with what it did
("Dentist moved to Friday 09:30"). The feed's `done.undo` (`docs/feed.md`) becomes the step,
`{ step, until }`, rather than a second tool that does the reverse, which every tool would have to
provide.

It changes what needs a tap. A tool whose writes are all recorded is undone at once, which
`docs/ai.md` already counts as risk none: Carlos can act and show Undo instead of asking. Confirm
is left for what is truly final. An app's WebMCP tools (`docs/webmcp.md`) get the same, since
their writes go through the host like the app's own.

## The carlOS API

Level 6 is not released, so the methods go into it:

| Method | Arguments | Answers |
|---|---|---|
| `undo.hold` | `{ label }`: 1 to 120 characters | `"go"` or `"undone"` |
| `undo.begin` | `{ label }`: 1 to 120 characters | `{ step }`; refused while the app has a step open |
| `undo.end` | none | `true`: the step is closed and shows in the bar; a step with no writes is dropped |
| `undo.undo` | `{ step }`: one of the app's own steps | `{ undone, kept }` |

- Event: `undo.undone`, `{ step, kept }`.
- Permission: none. An app holds and records only its own actions and undoes only its own steps;
  the person can undo any step from the bar and the list.
- Kinds: every app kind except a lock screen, a home and a keyboard.
- Steps are attributed by the calling app: another app's writes during an open step are not part
  of it.

An app whose data lives in its own storage (its IndexedDB, its own server) gets no recording for
it; it can hold. A later level may add `undo.offer({ label })` for an app that reverses its own
data: carlOS shows the bar and answers `"undone"` when the person taps Undo, and the app does the
reverse. Not in level 6.

## In Light

The recording belongs to Light's model layer, so every Light app gets undo for its own models, in
or out of carlOS:

- `store.record(fn)` runs `fn` and answers the changes it made, each `{ model, id, before, after }`
  (`before` and `after` a row or `null`), whatever the adapter.
- `store.restore(changes)` writes the befores back newest first, skipping each row whose current
  value is no longer its `after`, and answers what it skipped.

The host's step is one `record` per app plus the files it set aside.

## Order of work

1. Light: `store.record` and `store.restore`, with tests on the JSONL, IndexedDB and SQL adapters.
2. The host: steps and holds, the files set aside, the method table's undo column and the refusal,
   the bar and Super+Z, the Undo window setting. `docs/api` regenerated.
3. carlOS's own apps: Files and Gallery delete and move, Tasks archive and complete, a message's send
   held.
4. Carlos: each changing tool call in a step, the feed's Done with Undo, and tools whose writes are
   recorded moved from confirm to none.
5. The list of the day's steps (Settings › Recent changes).

## Open questions

- Whether Off should also hide the bar for reversible steps (as written) or still show it with
  Undo, since nothing waits.
- The limits: a day, 50 steps, 2 GiB.
- Whether Gallery's delete, which uses the freedesktop Trash today (`system/backend/src/photos.ts`), keeps the
  Trash once undo exists, or a removed photo's step becomes its trash.
