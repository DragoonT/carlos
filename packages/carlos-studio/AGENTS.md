# Working on @carlos/studio

What the package is and how to use it: [README.md](README.md). This file is what a change to
the core has to keep. It came from light-private's `@lightstart/studio`; a rule it kept there
still applies here unless carlOS's own `AGENTS.md` says otherwise.

## Scope

This package holds Studio's pure core and its renderer. Templates and the shared editor
helpers live in their own folders. Do not fork a helper that one of those folders already
owns. The controllers, views, units, Social and the admin host are not here.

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
- `@lightstart/admin` and `@lightstart/library` are not imported by the core; a host adapter
  fills the seams instead.

## Gates

```bash
node --test test/*.test.ts
light typecheck
```
