# The calendar: the person's time

**Status: design, 2026-12-14.** Nothing of it is built. The phone's screens are drawn:
`design/mobile`, the band "Calendar" (CalendarDay, CalendarWeeks, CalendarAdd, CalendarEvent,
TodayInvite). carlOS has no calendar today; this is the app, its data and how it feeds Today
(`docs/feed.md`).

## The idea

A calendar's subject is the person's time, not a grid of boxes. Free time is named like an event,
and the person can keep it. Something elsewhere says when to leave. A clash shows where it happens,
with the fix already found. And because Today reads the calendar, an invitation arrives already
checked against the evening it asks for.

## The screens

- **Day**, the first pivot. The glance's two columns, hours on the left:
  - each event is a line with its place and length;
  - a free stretch is a quiet line ("Free · 2½ h") with **Keep it**, which has Carlos decline or
    move invitations into it;
  - an event somewhere else gets a line before it: "Leave 08:25 · 25 min by bus";
  - now is one cream line across the day;
  - a clash puts the two events side by side, dashed, with Carlos's fix under them (Move it /
    Other times): the same card Today shows.
- **Weeks**, the second pivot, in place of a month grid: five weeks, each day a bar of twelve steps
  (08 to 20) filled where something is, so a free afternoon or a full Tuesday reads across the month.
  A day opens on a tap.
- **Adding** is one sentence, typed or said ("dinner with Ana friday 8 at Zazá"). The calendar
  reads it back as it will be added: day, time with a guessed end, the place it found, who is
  invited, and whether the person is free. Add, or Change one part.
- **An event's sheet**: where, when to leave and by what, with whom, and where it came from (a
  mail, a message, the person), then Directions and Message, Move and Delete.

## The data

- A `event` model in `packages/carlos-models`: title, start, end, all-day, place (text and, when
  known, coordinates), people (person ids), source (`"calendar"`, a CalDAV account, a message or
  mail it came from), notes, and `keep` for a free stretch the person kept.
- Accounts: CalDAV, as People uses CardDAV (`system/backend/src/carddav*.ts`), so a Google, iCloud or
  Nextcloud calendar syncs both ways. A local calendar needs no account.
- Leave times need a route: the phone's location (`location.ts`) and a transit or driving
  estimate. Until carlOS has one, the line says only the place.

## With Today

- A clash with its fix, an invitation found in a message or mail with the evening checked, and a
  day too full ("Five meetings and no lunch; keep 12:30 free?") are Today cards.
- Kept free time is a rule Carlos follows when he prepares a reply to an invitation: he proposes
  another time instead.

## The order of the work

1. The `event` model, a local calendar, and the Day pivot with add-by-sentence.
2. Weeks.
3. Clashes in the Day and as Today cards; Keep it.
4. CalDAV accounts.
5. Invitations found in messages and mail, prepared in Today.
6. Leave times, once carlOS has a route estimate.

## Decided

- Free time is named and can be kept; the calendar is about the person's time.
- Weeks of busy-hour bars replace the month grid.
- Adding is a sentence read back before it is added.
- A clash and its fix look the same in the calendar and in Today.

## Still open

- Where the route estimates come from without a cloud service the person did not choose.
- Whether Keep it declines invitations by itself or only prepares the decline in Today (the second
  fits "nothing changes until the person taps").
