# Deals

Brand partnerships: a deal's stages, its brief, and the media kit as a page to
send. It draws CRM's deals and media kit from
[`@carlos/studio`](../../packages/carlos-studio) over carlOS's host in
[`src/lib/seams.js`](src/lib/seams.js).

- **Places**: Deals (`/deals`, the board by stage on a desktop and a list
  grouped by stage on a phone), a deal (`/deal/:id`), and the media kit
  (`/media-kit`). A nav pane on the desktop, two pivots at the bottom of the
  phone.
- **Records**: deals are markdown records at `Documents/Deals/deals/<slug>.md`
  and the media kit is `Documents/Deals/branding/media-kit.md`, when carlOS
  grants `files:documents`. Otherwise, in a tab or when the permission is
  refused, they live in the `file` Light model in this origin's IndexedDB, and
  a demo is seeded: two deals at different stages and a media kit.
- **People**: a deal's contact is a person from People. The picker needs no
  permission (`people.pick`); reading rows is `people:read` and saving is
  `people:write`. A deal keeps the person's id and name. Picking asks People;
  saving writes the card into Deals' own source (`app:deals`). The shell's
  picker does not hand back an id today, so Deals derives a stable one from the
  name and keeps the name beside it. CRM's contacts page is not ported, and its
  CSV import is left out: People's API has no method for an app to hand it a
  `.vcf` or CSV yet.
- **The media kit**: a page with the creator, the headline numbers, rates and
  past collaborations. The numbers come from Posts' records in
  `Documents/Posts/posts` when they are readable (reach, engagement, the best
  post); otherwise from fields the person fills. Export PDF opens the browser's
  print sheet, which saves it as a PDF or an image. A published link is not part
  of the kit yet.
- **Next steps**: a deal's `next` is `{ date, text }`, the shape Tasks will read
  when its API arrives.

It is a Light app: `pnpm install`, then `npx light serve` here, or
`pnpm exec light build`. Its record names the shell's `os-doc` icon, the
brass `#b07d2b` (unused by the other apps), and its uses (`files:documents`,
`people:read`, `people:write`, `library:read`).
