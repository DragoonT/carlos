# Working on @carlos/studio

What the package is and how to use it: [README.md](README.md). This file is what a change to
the core has to keep. It came from light-private's `@lightstart/studio`; a rule it kept there
still applies here unless carlOS's own `AGENTS.md` says otherwise.

## Scope

This package holds Studio's pure core, its renderer, its editor controllers and its editor
views behind a host adapter, and Social's data layer and controllers. Templates and the shared
editor helpers live in their own folders. Do not fork a helper that one of those folders already
owns. The units, Social's views, the extension entry and the agent tools are not here.

## Rules the sources keep

- JavaScript with JSDoc; no `any`. Type-only imports use `@import` or `import("…")`.
- The core reaches no global: the host supplies the roots, brand kit, library hash, open
  callback, close-tabs callback and open document through the seams in the README.
- A pure module (`timeline/edit.js`, `timeline/geometry.js`, `timeline/drop-math.js`,
  `compose/`) has no DOM, no filesystem and no host.
- `lib/paths.js` answers the root names; a path is a `file:///` uri.
- A core address is `file:///<workspace-relative path>`; a host's physical root reaches it
  through its `StudioFs`.
- A vendor module stays a re-export until its package is vendored.
- Tests are plain scripts on `@lightstart/test/assert.ts`, each marking `// node-only` when it
  needs node, and ending `done()`.
- `@lightstart/admin` and `@lightstart/library` are not imported by the package; the editor
  controllers and views import `host/index.js`, which implements the pieces they used, and the
  library interface comes through `configureHost({ library })`. Views do not register
  themselves: `tags.json` names each tag's module for the app's generation.
- `@lightstart/instagram` is not imported by the package. Social reads the controller the host
  supplies through `configureHost({ social: { providers: { instagram } } })`; with no provider
  every path that needs it answers "not connected", and `social/lib/instagram-map.js` stays
  pure so a provider can come later.

## Gates

```bash
node --test test/*.test.ts
light typecheck
```
