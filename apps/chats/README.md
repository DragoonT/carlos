# Chats

A simple WhatsApp app for carlOS: the chats, a conversation, text and photos. WhatsApp Web runs out
of sight and does the signing in, the encryption and the network; [wa-js](https://github.com/wppconnect-team/wa-js)
reads it from inside its page; this app draws from a store of its own.

**In progress.** The store, the sync, the wa-js engine and its guard, the list of chats and a
conversation are written and tested. `pnpm dev` runs them on invented people (`src/lib/demo-engine.js`).
The hidden WhatsApp Web that carries the engine inside carlOS is not built, so the app does not reach
a real account yet; nor are photos in the views, the Portuguese words, or the app's record (`app.json`).

## The pieces

| File | What it does |
|---|---|
| `src/models/` | `chat`, `contact` and `message`, Light models on IndexedDB |
| `src/controllers/sync.js` | Keeps the store true to WhatsApp: reconciles when it connects, then writes each event into its row |
| `src/controllers/chats.js` | The live rows the views draw |
| `src/lib/engine.js` | The one door to WhatsApp, as types; the tests have an engine in memory |
| `src/views/` | The list and a conversation, drawn with Light's `lc-conversation-row`, `lc-message-list`, `lc-message` and `lc-composer` |
| `src/lib/rows.js` | What to write when a row is told again |
| `src/engine/page.js` | The wa-js engine, which runs in WhatsApp Web's page |
| `src/engine/guard.js` | The budgets every call to WhatsApp passes |

## What the engine learned from a real account (2026-12-21, wa-js 4.8.6)

- wa-js sends analytics to Google and asks three outside servers for link previews by default.
  `WPP_CONFIG` turns both off, and must be on the page before wa-js is evaluated.
- `chat.list()` asks the server about every group first: 38 s for 98 chats. With
  `ignoreGroupMetadata` it takes 2 ms.
- A chat's last message loads some time after the chats do. Until then `last` is left out, so it
  never replaces the line the app holds, and the app fills the ones it lacks after connecting.
- A page of messages may hold only a group's notices, which the app does not draw. That is not the
  end of the chat, so the engine goes on from its oldest.
- An old message may have no ack, or say it is still pending. Only a message written in this app
  (`own`) is ever called failed or sent again.
- Someone outside the address book has a formatted number and no name.

## The guard

Every call goes through `src/engine/guard.js`, inside WhatsApp Web's page; `page.js` exports only the
guarded engine, and no other file may name wa-js (`test/guard.test.js` checks it).

| Call | At most |
|---|---|
| Send | 3 in 3 s, 15 a minute, 120 an hour, to 5 chats a minute |
| Open a chat, load older messages | 8 in 5 s, 40 a minute |
| Fill a chat's last line, in the background | 1 in 2 s, 20 a minute, for the 20 newest chats |
| Photo preview | 4 in 5 s, 30 a minute, 300 an hour |
| The list of chats | 2 in 5 s, 10 a minute |
| Names of people | 10 in 5 s, 40 a minute |

- A read over its budget waits; past 60 waiting it is refused. The same read asked twice at once is
  one call.
- A send over its budget is refused and shows as failed. It is never queued, so a mistake cannot
  keep sending. One message id is sent once.
- Sends are counted in the page's storage, so a restart does not refill that budget. Reads are
  counted in memory, so reloading WhatsApp Web's page does.
- The numbers are our own caution. WhatsApp publishes no limits for this, so they lower the risk
  and do not remove it.

## Limits and risks

- WhatsApp's terms forbid unofficial clients, and accounts have been banned for automation. The app
  sends only what the person writes, one message at a time.
- It keeps a second copy of the chats on the device. Unlinking the account erases it.
- A message deleted "for me" on another device is not reported and stays here.
- WhatsApp Web may change and break wa-js.
