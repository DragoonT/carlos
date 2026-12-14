# The feed: Today, the work Carlos got ready

**Status: design, 2026-12-13, revised the same day.** Nothing of it is built. The phone's screens are
drawn: `design/mobile`, the band "The feed: Today" (Today, TodayFinish, TodayRest, TodayDone,
TodayNight, TodayLock, TodayHome), and Tasks without its today pivot; the desktop's are not yet.

## Contents

- [The idea](#the-idea)
- [What it is not](#what-it-is-not)
- [A card is prepared work](#a-card-is-prepared-work)
- [When and where Carlos works](#when-and-where-carlos-works)
- [Finishing a card](#finishing-a-card)
- [Drafts](#drafts)
- [The page](#the-page)
- [The lock and the home](#the-lock-and-the-home)
- [Where the work comes from](#where-the-work-comes-from)
- [The carlOS API](#the-carlos-api)
- [Privacy](#privacy)
- [The order of the work](#the-order-of-the-work)
- [Decided](#decided)
- [Still open](#still-open)

## The idea

Most of a morning on a phone is digging through what came in overnight. Today turns it around:
while the phone charges, Carlos goes through the mail, the messages, the calls and the calendars,
and prepares the work: replies drafted, clashes spotted with their fix, voice messages written out,
long chats read and summed up, the things that matter pulled to the top. In the morning the person
opens Today, checks what Carlos did, and finishes each piece in a tap or two: Send, Accept, Call
back, Got it. They start the day by finishing work, not by finding it.

No prompt and nothing to set up. It is quiet (nothing lights up or rings for it) and it never acts
alone: nothing is sent, accepted, moved or deleted until the person taps.

The idea comes from Microsoft's Today (Nicolas Bustamante, announced at Ignite, 2026-11-19): "not
a chat box, a feed", a background agent that prepares the work while you sleep.

## What it is not

- **Not an activity log.** A run in progress, a song, a call going on are not work to finish: they
  stay in the lock's and the home's glance, where they already live. What happened and was
  finished is in Done, not mixed with what waits.
- **Not the notifications.** A notification still comes down when something needs the person now
  (a call, a message from someone close). Today is what Carlos made of everything, later and all
  at once.
- **Not a chat with Carlos.** Asking Carlos (holding the mustache, `docs/ai.md`) stays as it is;
  Today is what he does without being asked.

## A card is prepared work

Each card answers four things, in this order:

1. **What happened**, in one line, with who and when: "Ana asks if Thursday still works · 22:41".
2. **Why it is here**, when it is on top for a reason: "She has been waiting on you since last
   night."
3. **What Carlos prepared**, quoted under the line: the reply drafted, the fix for the clash
   ("Move the dentist to Friday 09:30 and let the clinic know"), the voice message written out,
   the summary of 38 messages ("Nothing for you to do").
4. **The taps that finish it**: one filled (the one the card asks for), one or two plain (Edit,
   Other times, Message). Tapping the line itself opens the thing in its app.

```ts
interface TodayCard {
  id: string;
  source: string;          // "mail", "messages", "phone", "calendar", "tasks", or an app's id
  label: string;           // the glance's left column: "Mail", "Calendar"
  title: string;           // what happened
  at: number;
  why: string;             // "" when it is simply in order
  prepared: string;        // the draft, the fix, the transcript, the summary
  actions: { id: string; label: string; tool: string; args: unknown; risk: "safe" | "confirm"; main: boolean }[];
  open: string;            // the route in its app
  state: "ready" | "done" | "dismissed";
  done?: { label: string; at: number; undo?: { tool: string; args: unknown; until: number } };
}
```

## When and where Carlos works

- **On the charger, with the screen off**, and Wi-Fi when the paired AI host does it. That is the
  time a phone can spend minutes of model work without costing the person their battery or their
  attention; it is also when the most has piled up. The lock says so in one quiet line ("Carlos ·
  Reading mail · 23 of 41"), nothing more.
- **On the phone's own model, or the paired AI host** (`docs/ai.md`, "Where the model runs"), never
  a cloud the person did not choose.
- During the day, the same work runs for what comes in, less often, and only while charging or
  when the person opens Today; the list then grows in place.
- It only prepares. Drafting, finding a free slot, transcribing and summing up are reads; every
  action that changes something is a tool call waiting for the person's tap.

## Finishing a card

- The filled action runs the source app's tool (`docs/webmcp.md`), in the background: the app's
  window never opens.
- Sending a message or a mail is held five seconds with Undo, the line under it running out, then
  goes: one tap to act and still a way back (TodayFinish). An action that cannot be held back or
  undone (calling, paying, deleting) asks once more in the card ("Call Bruno now?" · Cancel · Call).
  The phone takes the risk from the tool, never from the model.
- A finished card shrinks to what was done ("Dentist moved to Friday 09:30 · The clinic was told")
  with Undo while the tool allows it, then moves to Done. The greeting's count drops.
- Edit opens the draft in the card with the keyboard; Other times opens the app's own choice.

## Drafts

Carlos's drafts say what they know and what they do not (`design/mobile`, the band "Drafts"):

- **Edit** turns the quoted draft into the field itself, with the keyboard; "Carlos wrote it;
  change anything."
- **Hold the mustache** while a card is in view to tell Carlos how to change it ("shorter, and say
  I'll bring wine"). The draft changes in place, words added underlined and words taken out faded,
  with a line saying what was done and Undo change.
- **A gap** where Carlos cannot know something only the person knows (how many sets of keys): the
  draft shows a blank, the card says why, the choices sit under it, and Send waits for it.
- **Quick replies** for a question that wants yes or no: three replies, in the language the person
  uses with that person (Portuguese with Mãe), one tap to send with the same five seconds of Undo,
  and Write my own.
- **Why** lists what the draft was built from: the message, the calendar, Tasks, how the person
  writes to that person. Nothing else was read for it.
- Drafts are in the person's voice: Carlos reads how they write to each person (length, greeting,
  language) from their own sent messages, on the phone.

## The page

- One swipe to the left of the home. The first unlock of the morning opens it.
- **The greeting** says how much is ready and when it was prepared: "Good morning, Alan · Carlos
  got 4 things ready while the phone charged."
- **Pivots**: all · messages · calendar · done. All is ordered by what matters (Carlos's ranking,
  its reason in the card's second line); without a model, by time.
- **The end of the list** says so, and what Carlos read and when ("Overnight Carlos read 41 mails,
  6 chats and 2 calendars on this phone, from 23:40 to 06:10 while it charged. Nothing was sent or
  changed without you.").
- **Done** is the empty state: when every card is finished, the greeting says so and Done keeps
  the day's finished work, the person's and Carlos's, with Undo where it still can.

## The lock and the home

- **The lock**: at night, the quiet line while Carlos works; in the morning, "Ready · 4 things ·
  mail, calendar, a call", kinds and a count, never names or text behind the lock. The run and the
  song keep their lines when they are going.
- **The home**: a "Ready" line while anything is ready, with Open at its end; it goes when the
  list is finished.
- Released levels never change: the Mustache lock and home get the Ready line through a new
  mirrored value (`lock.ready` / `home.ready`) at the next level; the faces declaring level 5 keep
  what they draw today.

## Where the work comes from

The system's sources first, read by Carlos through the backend: mail (once carlOS has it), messages
(SMS, RCS and the providers), calls and voicemail, the calendars, and Tasks, whose today is a card
here rather than a pivot of its own. Each source offers its
tools (send, accept, move, call, mark read) through WebMCP or the backend, and Carlos's cards are
built from those tools, so a card can only do what an app already allows.

## The carlOS API

A new level (6), for apps declaring the `today` use:

- An app's **tools** are what Carlos can prepare with: an app that registers WebMCP tools with
  descriptions and a risk is one Carlos can draft for.
- `today.post(card)` lets an app put its own prepared work in Today (a delivery to confirm, a bill
  to approve), with actions that are its own tools. An app sees and changes only its own cards.
- `today.done` (event) tells an app its card was finished or dismissed.
- An app never reads Today or another app's cards.

## Privacy

- Carlos reads only on the phone or the person's own AI host; what he read is listed at the end of
  the page.
- Behind the lock: counts and kinds only. Carlos's rule from `docs/ai.md` holds: nothing personal
  is read out or shown before the PIN.
- The person can take a source out of Today in Settings, and see each card's why.
- Cards are kept 7 days after they are done or dismissed, and go into the export.

## The order of the work

1. These screens, and this document corrected by them; the desktop's.
2. Messages and calls as the first sources: a missed call with its voicemail written out, a
   conversation waiting with a reply drafted (the on-device model), Send through Messages' tool.
3. The page, the lock's and the home's Ready line, Done and Undo.
4. The calendar's clashes and their fix; long group chats summed up.
5. The night run on the charger, on the phone and on the AI host.
6. Level 6: `today.post` for apps, `lock.ready` / `home.ready` for faces.
7. Mail, when carlOS has it.

## Decided

- Today is prepared work, not an activity log and not the notifications.
- Carlos works in the background, on the charger, on the phone or the person's AI host; he only
  prepares, and nothing changes until the person taps.
- A card says what happened, why it is on top, what was prepared, and the taps that finish it.
- Sending is held five seconds with Undo instead of a second tap; what cannot be held back or
  undone (a call, a payment) asks once more in the card; what was done keeps Undo.
- A draft leaves a gap rather than guess, marks what Carlos changed, and says what it was built
  from.
- What is going on now stays in the lock's and the home's glance.
- One Today, by removing rather than adding: the page is Today; Tasks loses its "today" pivot
  (what is due today is a card here, finished with Mark as done; Tasks keeps projects and duties);
  Start's Today tile is the door to this page. The code drops Tasks' pivot in the same change that
  ships the page, so nothing disappears before its replacement exists.

## Still open

- How Carlos ranks, and how the "why" line stays honest.
- How much work the phone's own model can do in a night on the SM7125, and what goes to the AI
  host.
- Mail: carlOS has no mail app yet.
