# Video (a spike, not an app yet)

Studio's project editor from light-private (`@lightstart/studio`) running as a carlOS app, to learn
what the port in [`docs/creator-apps.md`](../../docs/creator-apps.md) costs. It is not in the
catalogue: its record is `app.spike.json`, not `app.json`, and its `package.json` links
`../../../light-private`, a checkout only the author's machines have.

- `src/lib/seams.js` and `src/lib/store.js` are the host: `@lightstart/admin`'s `files`, `history`
  and `dialogs` reused over an in-memory files backend (`configureFiles`), `adminConfig` and
  `toolConfig("studio").root` filled by hand, then Studio's own `connectStudio()`.
- `src/seed/` is Studio's test fixture project (`demo`).
- Run it: `pnpm install`, then `npx light serve` here, and open `/project/demo`.

What it showed (2026-12-13) is in `docs/creator-apps.md`, "The spike".
