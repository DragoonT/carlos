# Posts

Plans and publishes: ideas and hooks, the calendar, a post and its variants,
series that recur, and results. It draws Social's views and the Series,
Planning and Insights units from
[`@carlos/studio`](../../packages/carlos-studio), wired to carlOS's host in
[`src/lib/seams.js`](src/lib/seams.js).

- **Places**: Calendar (`/social/calendar`), Posts (`/social`), Ideas
  (`/planning`), Series (`/series`), Results (`/insights/results`) and Accounts
  (`/social/accounts`), with a post's editor at `/social/post/:id`. A nav pane
  on the desktop, pivots at the bottom of the phone.
- **Records**: posts, accounts, experiments, series, ideas, strategy docs and
  reviews are markdown records. When carlOS grants `files:documents`, they live
  in the person's `Documents/Posts` folder: posts at
  `Documents/Posts/posts/<slug>.md`, accounts at `Documents/Posts/accounts/`,
  and the rest under its `Media` folder (`Media/_social`). Otherwise, in a tab
  or when the permission is refused, they live in the `file` Light model in the
  app's own IndexedDB under this origin, so they persist across reloads but are
  not files the person owns.
- **Media**: picked with `media.pick` (the system sheet) and read from the
  library's URLs (`library.list`). Video's, Image's and Carousel's renders are
  library items, so they can be chosen for a post's slides or cover.
- **Instagram** publishes through the person's own Cloudflare worker, set with
  its URL and device key in Accounts ([`docs/instagram.md`](../../docs/instagram.md)).
  Until it is set, the account is "not connected" and publishing, comments and
  insights say so with a plain line. The provider comes from
  [`@carlos/instagram`](../../packages/carlos-instagram).
- **Demo**: in the local model, an empty workspace is seeded with a week
  of three posts (one from a Carousel render), an idea, a series and a result
  row, so the pages have something to draw in a tab. The `Documents/Posts`
  workspace is the person's own and is not seeded.

Run it with `pnpm install`, then `npx light serve` here. It is in the catalogue:
`app.json` records its icon (`send`, the shell's `os-send` glyph), its pink
(`#f472d0`, unused by the other creator apps) and its uses (`library:read`,
`media`, `files:documents`).
