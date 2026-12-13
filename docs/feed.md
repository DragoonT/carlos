# The feed: what happened, what is happening, what is next

**Status: design, 2026-12-13.** Nothing of it is built. This is the model, the API, where the feed
is shown, and the order of the work. The phone's screens are drawn: `design/mobile`, the band "The
feed" (Feed, FeedConfirm, FeedReply, FeedEarlier, FeedEmpty, LockFeed, HomeFeed, FeedBanner); the
desktop's panel is not yet.

## Contents

- [Why](#why)
- [What exists](#what-exists)
- [The model: an item is a span of time](#the-model-an-item-is-a-span-of-time)
- [Who writes to it](#who-writes-to-it)
- [Acting from the feed](#acting-from-the-feed)
- [Notifications are the feed's interruptions](#notifications-are-the-feeds-interruptions)
- [Three views: the lock, the home, the feed](#three-views-the-lock-the-home-the-feed)
- [The carlOS API](#the-carlos-api)
- [Privacy and permissions](#privacy-and-permissions)
- [The screens](#the-screens)
- [The order of the work](#the-order-of-the-work)
- [Decided](#decided)
- [Still open](#still-open)

## Why

Much of what carlOS does is activity: a message arrives, a call is missed, a run is recorded, a
song plays, Carlos drafts a reply. Today each lives in its own app, and the lock and the home each
draw their own handful of lines about some of it. The feed is one place for all of it, where the
person sees what happened, what is going on, and what is coming, and acts on it (reply, call back,
approve a draft) without going into the app. It is also where Carlos shows its work: everything it
did or wants to do is an item there, so nothing it does is out of sight.

## What exists

The lock and the home already draw a small feed, through six separate channels:

| Channel | What it carries | Where |
|---|---|---|
| `lock.lines` / `home.lines` | unread messages (count or names), the next task, the weather, what is playing, the battery | `shell/app/src/lib/lock-lines.js` |
| `lock.music` / `home.music` | the song and its controls | `lib/lock-music.js` |
| `lock.workout` / `home.workout` | the running workout's title, figures and controls | `controllers/host-api.js` |
| `lock.live` / `home.live` | each app's one live line (`live.set`) and its action | `controllers/host-api.js` |
| `lock.glance` | the clock's glance | `lib/lock-glance.js` |
| notifications | an app's or a site's notification, shown and gone | `controllers/notifications.js` |

Each has its own method, mirror, privacy rule and drawing code in each face. Apps also already
offer actions as WebMCP tools that the backend can list and call (`docs/webmcp.md`), and Carlos is
designed to act only through such tools, with what cannot be undone waiting for a tap
(`docs/ai.md`, "Asking Carlos").

## The model: an item is a span of time

An item is one row the backend keeps (a model in `packages/carlos-models`, like `day` and the
messages):

```ts
interface FeedItem {
  id: string;
  source: string;          // the app that owns it ("messages", "fitness", "carlos", a Store app's id)
  kind: string;            // the source's own word: "message", "call.missed", "workout", "draft"
  start: number;           // ms; in the future for something coming
  end: number | null;      // null while it is still going
  title: string;           // "Ana Souza", "Morning run", "Reply to Ana drafted"
  text: string;            // one or two lines
  people: string[];        // person ids, for grouping and for the lock's privacy
  thread: string;          // items of one conversation or one subject fold into one card
  figures: { label: string; value: string }[];   // a workout's distance and pace, a call's length
  actions: { id: string; label: string; tool?: string; risk: "safe" | "confirm" }[];
  open: string;            // the route in its app, for when the person does want the app
  by: "person" | "app" | "carlos";               // who did it
  needs: boolean;          // waits for the person: a draft to approve, a missed call, an unanswered message
  state: "new" | "seen" | "done" | "dismissed";
}
```

Where now falls in the span says what the item is, with no separate kinds to keep in step:

- **Upcoming**: it starts later. The next task, an alarm, a calendar event, a delivery due today.
- **Ongoing**: it started and has not ended. A workout, a call, music playing, a timer, an app's
  live line, Carlos working on something. It stays visible and changes in place: the workout's
  figures, the song, the call's length.
- **Done**: it ended. A message, a missed call, a finished run, a draft Carlos left.

An ongoing item becomes a record by ending, not by being replaced: the finished run is the same
item as the running one, with its last figures. The weather is not an activity and stays a glance
beside the feed, not an item.

Items are kept 30 days (a done item the person marked done, 7), and go into the export with the
models, as the fitness data does.

## Who writes to it

- **The system**: calls (missed, and the one going on), messages (by conversation), the running
  and the finished workout, the day's activity once it ends, music, updates waiting, Bluetooth
  devices asking to pair.
- **Apps**, through the host API (`feed.*`, below): an app posts, updates and ends its own items
  and no one else's. `live.set` becomes an ongoing item of the app, so the live line and the feed
  are one thing.
- **Carlos**: each request the person made and what came of it, and each thing it did or proposes.
  "Drafted a reply to Ana's email" is a done item with `needs: true`, the draft in its text, and
  Send, Edit and Discard as its actions. An action Carlos took on its own (a reminder set, a song
  queued) is an item with `by: "carlos"`, undoable from the item where the tool allows it.

## Acting from the feed

An item's actions run without opening the app:

- An action naming a `tool` calls that tool of the source app through the backend, the way Carlos
  does (`docs/webmcp.md`): Reply calls Messages' send tool with what the person typed in the card.
  The app's frame is started hidden if it is not running, and its window never opens.
- An action without a tool is sent to the app as an event (`feed.action`), as `live.action` is
  today, for an app that handles it itself.
- `risk: "confirm"` actions (send, call, delete, pay) take a second tap in the card, whoever wrote
  the item; the phone decides the risk from the tool, never the model, as for Carlos.
- Tapping the item itself opens `open` in its app.

## Notifications are the feed's interruptions

A notification is no longer a thing of its own: it is an item that also asks to interrupt (a
sound, a banner, the lock lighting up). Every notification is a feed item; some feed items
notify. The notification history is the feed, and dismissing a banner leaves the item there,
seen. Sites' notifications from the Browser become items of the Browser with the site as their
title.

## Three views: the lock, the home, the feed

One feed, three windows onto it, each a filter and an order:

| | Shows | Order |
|---|---|---|
| **Lock** | ongoing items, then what needs the person, then the next upcoming one; within the lock's privacy choices ("2 messages", or names, never the text unless allowed) | as listed, a few lines |
| **Home** | the same with more room, the actions usable (the home is past the PIN) | as listed |
| **The feed** | everything, with history | Needs you · Now · Next · Earlier |

- **Needs you**: items with `needs`, newest first; Carlos may rank them (an important email with
  its reply drafted on top). Without a model, time order.
- **Now**: ongoing items.
- **Next**: upcoming items for today and tomorrow.
- **Earlier**: done items, folded by `thread` (ten messages from Ana are one card) and by day.

On the phone the feed is one swipe from the home (left of it, as Windows Phone's "Me" hub sat
beside Start); on the desktop, a panel from the taskbar. The lock and the home faces stay apps
(`kind: "lockscreen"`, `"home"`): they draw the slice the system gives them.

## The carlOS API

A new level (6). For apps declaring the `feed` use (install kind, granted at install like
`notifications`):

| Method | Answer |
|---|---|
| `feed.post(item)` | `{ id }`: the item, its `source` set to the app; a `thread` and an `id` of the app's own make it an update |
| `feed.update({ id, ...fields })` | `{ ok }`: only the app's own items |
| `feed.end({ id, end? })` | `{ ok }`: an ongoing item ends now (or at `end`) |
| `feed.remove({ id })` | `{ ok }` |
| `feed.mine()` | the app's own items |

Event: `feed.action` (`{ id, action, input? }`) for an action without a tool. An app never reads
other apps' items.

For the lock and the home, one mirrored value replaces four: `lock.feed` / `home.feed` (the slice
above, already filtered by the lock's privacy), and `lock.feed.action` / `home.feed.action` to run
an item's action (the lock only the actions safe behind it: music, a timer, the workout's
controls). Released levels never change, so `lock.lines`, `lock.music`, `lock.workout` and
`lock.live` (and the home's) stay for faces declaring level 5 or older, computed from the feed;
the Mustache lock and home move to `lock.feed` when they are updated.

## Privacy and permissions

- Only the system and Carlos read the whole feed. An app reads its own items; a face gets its
  filtered slice.
- Behind the lock, the lock's privacy choices apply to every item as they apply to messages today:
  the source and a count, or names, and the text only where the person allowed it.
- Carlos's reading of the feed follows its rules (`docs/ai.md`): behind the lock, nothing personal.
- Items stay on the phone; the export carries them.

## The screens

To draw first (`design/mobile`, `design/desktop`):

- **Feed**: the four sections, a message card with an inline reply, a missed call with Call back,
  a running workout, Carlos's draft with Send / Edit / Discard, a folded thread.
- **Feed, empty** and **Feed, first day** (what will appear here).
- **Lock** and **Home** (Mustache) drawing the slice: an ongoing workout and a song together, then
  two messages under each privacy choice.
- **A notification** as a banner that becomes a feed card.
- **Desktop**: the feed panel from the taskbar.

## The order of the work

1. The screens, then this document corrected by them.
2. The model and the backend store (`feed` model, 30-day pruning, the export), with the system's
   sources: calls, messages, the workout, music. No new API yet.
3. The feed view in the shell, reading the store; actions opening the app.
4. Actions through tools, with the confirm rule.
5. Notifications as items.
6. Level 6: `feed.*` for apps, `live.set` as an ongoing item, `lock.feed` / `home.feed`, and the
   Mustache faces on them.
7. Carlos's items: requests, actions, drafts.

## Decided

- An item is a span of time; upcoming, ongoing and done follow from it.
- One feed; the lock, the home and the feed are views of it.
- Notifications are items that interrupt, not a second list.
- Actions run through the apps' tools without opening them; what cannot be undone takes a tap.
- Apps write only their own items and never read others'.

## Still open

- Email: carlOS has no mail app yet; it would be a source like Messages.
- How long a done item stays when it still `needs` the person (a missed call from a week ago).
- Ranking "Needs you" with the on-device model, and how to explain why an item is on top.
- Whether the lock's privacy choices grow per source ("show the text of messages from people I
  saved") or stay global.
