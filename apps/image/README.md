# Image

Studio's project editor for single images as a carlOS app: one canvas for a retouched photo or a
designed card, exported as PNG or JPEG. It draws the editor views from
[`@carlos/studio`](../../packages/carlos-studio) and wires them to carlOS's host in
[`src/lib/seams.js`](src/lib/seams.js), as [Video](../video) does for videos.

- **Projects** are folders in `Pictures/Projects`: `Pictures/Projects/media/<slug>/` holds the
  `studio/0.1` project. Routes: `/` the projects, `/project/:slug` the editor, `/templates` the
  image templates.
- **A new project** is a blank `kind: image` canvas at 1080×1350 (4:5), Studio's default image
  format; templates make story cards and quote cards.
- **Files** come from carlOS's `files.*` when it serves API level 6 and granted `files:pictures`.
  Outside carlOS, or when those are absent or refused, the editor runs on an in-memory backend
  seeded with the `src/seed/demo` project.
- **Export** renders through Studio's image export modal into the project's `renders/` and says
  where it wrote the file.

Run it with `pnpm install`, then `npx light serve` here and open `/project/demo`. It is in the
catalogue: `app.json` records its icon (`image`), its violet (`#6a00ff`) and its uses.
