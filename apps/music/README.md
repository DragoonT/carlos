# Music

Music is carlOS's music as a Light app of its own: the crate of artists with their records, every
record as a grid, every song by letter with a field that finds them, and now playing as a remote for
the system's player. It is drawn in `design/music`; one set of views serves every width.

It asks carlOS for `music:read` and `media`, at API level 10. The `album` and `track` rows come over
the host API's channel as Light's own stores (`@carlos/host/stores`). `music.scan` brings them in
step with the folder, `music.covers` answers up to 60 records' covers per call, and the player is the
shell's: `media.play`, `media.queue`, `media.toggle`, `media.next`, `media.previous`, `media.seek`,
`media.shuffle` and `media.repeat`. Three mirrored values say what happens:

| Value | What |
|---|---|
| `media.now` | The song, its record, its place in the queue and the position as of `at`; the app advances the shown time by its own clock |
| `media.status` | `opening`, `playing`, `paused` or `failed`, for which song, and the problem (`missing`, `damaged`, `slow`) |
| `music.reading` | How many songs of how many are read while the folder is read for the first time, else null |

**A folder is a record.** The backend decides what a record is, its name, artist and year
(`system/backend/src/music-records.ts`); the app only draws the rows it gets. A record with an empty
artist is one of many artists, and shows each song's own.

**A press answers at once.** The song pressed shows as opening before the player has answered, and a
song that cannot play says why, with the next song and another try as the two ways on.

**The rows show before the scan answers.** The app draws what the stores hold and never waits for
`music.scan`; "No music yet" shows only once a scan has answered and there is nothing.

**Playback is not the app's to keep.** Songs play on with the app closed or asleep; a woken app
learns what plays from `media.now`.

## Routes

`/` is the collection (artists, records or songs), `/artist/:key` an artist's records, `/album/:id` a
record's songs, `/now` now playing. The queue is a sheet over now playing.

## Sleeping

The collection's place and scroll are props bound to the `resume` adapter, so an app carlOS puts to
sleep comes back where it was; the route carries the rest. `setResumeKey(info.window)` runs before the
controllers bind, and a window that is not a resume clears its stale keys.

## Icons

The build packs an icon only when a template writes its name as a literal (`name="shuffle"`). A name
worked out at run time draws nothing, which is how the play button once vanished: the player's glyphs
are drawn in `src/lib/glyphs.js`, and `test/icons.test.js` keeps every other name literal.

## Structure

| Path | What |
|---|---|
| `src/controllers/music.js` | The rows, the covers, the mirrored values, the queue and the player's calls |
| `src/controllers/music-state.js` | The collection's place and scroll, bound to `resume` |
| `src/lib/music.js` | Pure: the crate, the orders, the letters, the rows in sight, the drawn sleeve, time text |
| `src/lib/format.js` | Counts and lines in the person's language |
| `src/views/music-collection.js` | The three places, the reading line and the empty crate |
| `src/views/music-crate.js`, `music-artist.js`, `music-record.js`, `music-songs.js` | Each place and page |
| `src/views/music-now.js`, `music-queue.js`, `music-strip.js` | Now playing, up next, and the line at the foot |
| `src/views/music-sleeve.js` | A record's cover, or the sleeve drawn for one without |
| `test/shots.mjs` | A picture of every state from the built bundle, named after the design's boards |

In a browser tab the host API's stand-in has no music, so the app shows "No music yet";
`window.__carlosDev` (the sleep check and `test/shots.mjs`) fills it with demo rows.
