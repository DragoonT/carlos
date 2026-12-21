# Hello: the carlOS app template

A small Light app to copy. It has one screen that shows what carlOS granted it, and a button that
sends a notification through the host API and shows the refusal's reason when it is refused.

Its record is `app.json.example`, not `app.json`, so `light carlos:catalogue` does not pick the template
up as an app. Rename it when the app is ready.

## Make an app from it

Inside the carlOS repository, copy the folder: `cp -R apps/template apps/<id>`, where `<id>` is
`[a-z0-9-]{1,40}`. From outside, download `carlos-app-template-<VERSION>.tar.gz` from the latest
[carlOS release](https://github.com/trycarlos/carlos/releases/latest) and unpack it; the steps below
are the same with `carlos-app-template/` as the folder.

1. Rename `app.json.example` to `app.json`, and change `id`, `name`, `description`, `color`,
   `icon`, `categories` and `uses`. Keep `kind: "light"`, `entry: "bundle/"` and `version`;
   raise `version` on every change. `uses` starts as `["notifications"]`: keep it only if the app
   sends notifications, and add only what the app really uses.
2. Rename what says "hello" or "Hello": `package.json`'s `name`, `src/app.js`'s `defineApp` name,
   the dev stand-in's `id` and `name`, `index.html`'s title, and the view's tag
   (`hello-root` in `index.html`, `src/app.js` and `src/views/hello-root.js`).
3. Install the packages once:

   ```sh
   pnpm install
   ```

   Inside the repository this links the Light checkout and carlOS's packages. The release tarball's
   `package.json` names their release tarballs by URL instead, so no npm account, npm publish or
   checkout is needed. To upgrade, run `pnpm exec light carlos:deps release` in the app folder to
   point the `@carlos/*` and `@lightstart/*` dependencies at the latest release's `release.json`
   URLs, then `pnpm install` again. To work against local checkouts, `pnpm exec light carlos:deps
   local` rewrites them to `link:` paths instead.

4. Run it in a tab:

   ```sh
   pnpm dev
   ```

   Opened on its own, the app uses the dev stand-in from `@carlos/host/dev`, so `window.carlos`
   answers as carlOS would.

5. Build the bundle and its `files.json`:

   ```sh
   pnpm exec light build
   ```

6. Test and check it:

   ```sh
   pnpm test
   pnpm verify
   ```

   The browser tests need Chromium once: `pnpm exec playwright install chromium`.

   Inside the carlOS repository, also run `light carlos:check .` to check the record and
   `light carlos:catalogue` to regenerate the catalogue.

7. Read [docs/apps/making.md](https://github.com/trycarlos/carlos/blob/main/docs/apps/making.md) for
   the record and the host client, and
   [docs/apps/testing.md](https://github.com/trycarlos/carlos/blob/main/docs/apps/testing.md) and
   [docs/apps/publishing.md](https://github.com/trycarlos/carlos/blob/main/docs/apps/publishing.md)
   for what comes next: publishing is a pull request against this repository.

## What is here

| Path | What |
|---|---|
| `app.json.example` | The catalogue record: kind `light`, `uses: ["notifications"]`, version and `entry: "bundle/"` |
| `src/app.js` | The web host, the theme, the root view and the dev stand-in |
| `src/controllers/host.js` | Waits for carlOS, reads `app.info`, sends `notify` |
| `src/lib/capabilities.js` | What the screen says: the granted capabilities and a refusal's reason |
| `src/views/hello-root.js` | The one screen |
| `src/styles.css` | carlOS's dark look with the app's amber |
| `test/hello.test.js` | The screen's text |
| `@carlos/build` | `light build` writes `bundle/` and `files.json` |
