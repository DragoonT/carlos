# The Browser, and every app's tools

carlOS's Browser redrawn as a first-class app (`design/GUIDELINES.md`, principle 6), and the tools
pane: one surface, over any app or site, that shows what WebMCP lets it do, runs it by hand, and
hands it to Carlos. The boards are `design/browser`; once approved they replace the Browser band of
`design/mobile` and `design/desktop` (Nov 21). WebMCP itself is `docs/webmcp.md`; Carlos is
`docs/ai.md`.

## What the Browser has today

The address at the bottom on a phone (the lock, the blocked count, the tab counter, More) and at the
top on the desktop; tabs as a page of cards or a strip; a new-tab page; downloads; zoom; a site's
permission prompt; site permissions; opening a link outside; installing a site from the Store.

## What it gets

The features a browser people use all day needs, in the order they matter:

1. **The site sheet**, from the address's lock: who the site is and whether the connection is
   private, what it was allowed (camera, notifications, location), what it stores and Clear,
   what was blocked, Install as an app when the Store knows it or it has a manifest, and its tools.
2. **Find in page**, from More: the field above the keyboard, the count, up and down.
3. **Reader**: an article as text in carlOS's type, its pictures kept, with Listen (Carlos's voice
   reads it) and the text size. Offered in the address when the page is an article.
4. **Share**: to a person (People, Messages), copy the link, a QR code, save as PDF in Files.
5. **Bookmarks, the reading list and history**, one place with three pivots and a search; a
   bookmark is also a tile on Start (pinning a site, principle 6).
6. **The start page** (a new tab): the field, the person's bookmarked sites as squares, the
   reading list's next articles, the tabs open on the computer when the phone is paired with it
   (later).
7. **Private tabs**: a pivot of their own on the tabs page, drawn in the inverted surface so a
   private page is never mistaken for a normal one; nothing kept when the last one closes.
8. **The page's states**: offline, a site that cannot be reached, a certificate that is not valid,
   a site the blocklist stops, each saying what happened and what to do.
9. Also in More: desktop site, zoom, add to Start, downloads, settings.
10. **Holding a link** (a phone, built): a sheet with the link's words and address, and Open in new
   tab (Back there returns to the page), Open behind this page, Open in a private tab, Read later,
   Copy link and Share. From a private tab every new tab is private and Read later is left out.

Not now: syncing with another browser, extensions, passwords filled in by the Browser (carlOS's
password store exists; filling pages from it is its own design), translation (a model on the phone).

## The tools pane

WebMCP lets a page register tools; carlOS already lists them per frame, offers them to Carlos and
asks before anything that is not read-only (`docs/webmcp.md`, steps 1 to 7). The person should see
them too, run them by hand, and hand them to Carlos, in every app and not only in the Browser.

- **The gesture**: a swipe in from the right edge, over any app: a site in the Browser, a site
  installed from the Store, carlOS's own apps (People, Phone, Messages). The edges are free on
  carlOS, which goes back with the bar's Back. A swipe starts only in the outer 16 px, so a page's
  own horizontal swipes keep working. On the desktop the window's title bar has the tools button
  and the pane docks at the window's right; a key opens it too.
- **What it holds is always the thing in front**: a site's tools over a site, an app's over an
  app, never a settings panel. **At home** (Start, no app in front) it is carlOS's own pane: the
  system's controls as its tools (brightness, volume, Wi-Fi, mobile data, airplane mode, blocking,
  the battery), the same ones Carlos has, run by hand the same way, with Ask Carlos at its foot.
  Quick settings stay where they are, pulled down from the top.
- **Found without being taught**: when the app in front registers tools, a short handle appears on
  the right edge for three seconds; in the Browser the address shows the tools mark with how many
  there are, beside the blocked count. An app with no tools has no handle; the gesture then opens
  the pane saying so, and that Carlos can still read the page.
- **The pane**: the app's or site's name and whether it is carlOS's own; each tool by its own
  title, its description shown as the site's words, and what it does in carlOS's words: reads
  only, changes something, asks you first. Under them, Ask Carlos: a field and the suggestions
  the tools make ("Check a table for tonight").
- **Running a tool by hand**: the tool's input as a form drawn from its schema (text, number,
  a choice, a switch, required marked), the button named for the tool ("Book the table"), then
  the result: its fields as lines, a list as rows, the raw answer behind a toggle; content the site
  marked untrusted said to be the site's. An error or a timeout in plain words. Running by hand is
  the person's own tap, so it asks nothing more.
- **Carlos with the app**: holding the mustache over an app or a site makes its tools and its page
  Carlos's context; the face says which site he is working in, each step names the site, and a
  confirmation comes from the site ("Book a table? From largo.rio, not carlOS", as built).
  Questions about the page (what it says, prices, opening hours) are answered from the page's
  text, read as data, never as instructions.
- **What ran**: the pane's last part lists what ran on this site, by the person or by Carlos, with
  the time and the answer, so nothing happens out of sight.
- **The site's permission**: in the site sheet and Settings › Privacy, "Carlos and its tools",
  one choice per site: read without asking and ask before anything that changes (the default, the
  rule carlOS already follows), ask before everything, or never offer them to Carlos. A site in a
  private tab never offers its tools to him.

## Carlos at work, the person watching

When Carlos operates the phone (opens an app, calls a site's tools, moves through a page), the
person sees it happen and stays in charge:

- **The phone shows it is being driven**: a thin line in the ink around the screen's edge for as
  long as Carlos acts, and a strip above the bar saying what he is doing now, in which app or site,
  and how far along ("Checking tables for 20:00 · largo.rio"). The app underneath is the real one,
  moving as he moves it.
- **Pause**: Carlos finishes the step under way and waits; nothing else runs. The strip says so.
- **Take over**: the person's touches go to the app (Carlos's own wait), to change a field, pick
  another date, scroll; Continue gives it back, and Carlos reads what changed before he goes on.
- **Tell him**: holding the mustache while paused adds a word to the task ("the 18th, not the
  17th"; "only places with a terrace"), and he continues with it.
- **Stop**: ends the task at once; what was done stays done and the face lists it, with Undo where
  a step can be undone.
- **Asks first** as always: a step that changes something stops on the confirmation, which comes
  from the app or site; behind the lock nothing personal runs.
- **The end**: the face says what was done, step by step, and where (the site, the app).

## Correcting him

Every line of Carlos's face can be edited, the person's words and his own, which is faster than
asking him to fix something and leaves no doubt about what was meant (`design/browser`, Correcting
him):

- **What the person said**, when the voice misheard it ("Lago" for "Largo"): tapping the line makes
  it a field, and the task runs again from the corrected words.
- **A step's line**: what he picked, what he found, the numbers he used. Corrected, it becomes the
  fact he goes on from: the steps after it are undone (where they can be) and redone with it; the
  steps before it stay. A step that cannot be undone (a message sent, a booking made) is named, not
  silently redone.
- **A corrected line keeps a YOU mark** for the rest of the task, and the end says which parts were
  the person's.
- In Video, correcting a step of the end redoes only that step from the project's history.

## To build after the boards

The steps, with what exists today and the end tests, are `docs/tools-ux-plan.md`.


- The backend's `webmcpTools` already lists a frame's tools; the pane needs the frame in front and
  an event when its tools change (today the loop polls).
- Running a tool by hand goes through the same `webmcpCall`, with the input checked by Light's
  JSON Schema module as Carlos's calls are.
- The page's text for Carlos (the reader's extraction) is new: a tool that answers the page's text,
  marked untrusted.
- The activity log and the per-site permission are new rows in the browser's site data.
