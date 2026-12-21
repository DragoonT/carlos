# Working on carlOS

carlOS is a phone OS on Linux, and this repository is also where the guides for putting Linux on a
phone live. `README.md` maps the folders and [`docs/structure.md`](docs/structure.md) says where
each kind of file belongs. `docs/ARCHITECTURE.md` is how the pieces fit, `docs/ROADMAP.md` is what
is planned and why, `docs/measurements.md` what it costs, and `design/GUIDELINES.md` how it looks.
The interface is built on [Light](https://github.com/alantriesagain/lightstart), checked out beside
this repository (`../light`); its own `AGENTS.md` covers it. The website
([trycarlos/website](https://github.com/trycarlos/website)) and the phones and device packages
([trycarlos/devices](https://github.com/trycarlos/devices)) are separate repositories; carlOS never
reads the devices checkout.

Read `AGENTS.local.md` at the repository's root (git-ignored, when present) before working on the
phone, the Mac or another own machine: it holds the local hosts, paths and gotchas. Never put a
password, a key, a token or a PIN in a file, a command or a commit.

## The areas

| Area | Folder | Checked with |
|---|---|---|
| The interface (a Light app) | `system/shell/` | `cd system/shell && pnpm test`, `pnpm typecheck`, `pnpm check`; `npx light serve` and `?backend=demo` for the page in a tab |
| The backend (Chromium, the system) | `system/backend/` | `cd system/backend && pnpm test` (headless Chromium), `pnpm typecheck` |
| The AI host and suite | `system/ai/` | `pnpm test` in `host/` and `suite/` |
| Native helpers | `system/native/` | built by `distribution/build.sh`; `carlos-voice` has its own tests |
| carlOS on a postmarketOS phone | `platforms/phone/` | `distribution/build.sh`, then `platforms/phone/smoke.sh` on the phone (an ssh host alias named `phone`); `platforms/phone/dev` for a development build |
| Desktop images and disk writing | `platforms/desktop/` | `platforms/desktop/desktop-image`, `platforms/desktop/write-disk` |
| Packaging, releases and images | `distribution/`, `distribution/scripts/` | `distribution/build.sh`, `distribution/scripts/release`, `distribution/scripts/build-packages`, `distribution/scripts/phone-image-mac` |
| The design | `design/` | `light design:build <canvas>`, `light design:render`, `light design:check`, from the root; never `node build.mjs` (`design/AGENTS.md`, the `design-canvas` skill) |
| The architecture | `blueprints/` | `light blueprint` (build, explorer, rebuilds as you edit), `light blueprint:check`, `light blueprint:inspect <id>`, from the root; `blueprints/AGENTS.md`, the `software-blueprint` skill |
| Apps and the catalogue | `apps/` | `light carlos:catalogue`, `light carlos:check <folder>`, `scripts/check` |
| Shared packages | `packages/` | `node --test` per package, `scripts/check` |
| Guides, docs and the skill | `skills/carlos/`, `docs/` | `CONTRIBUTING.md` |
| All laptop checks | root | `scripts/check` (or `scripts/check --quick` for no browser/e2e) |

`docs/DEVELOPMENT.md` has the commands for each area, and how the backend's services are built;
`docs/ARCHITECTURE.md` how the shell, the backend, the apps and the system fit together;
`apps/README.md` the app record and how to add an app. `system/shell/CONVENTIONS.md` holds the
interface's rules: logic in `src/lib/` with node tests, state and behaviour in controllers, drawing
in views with `html` templates, `lc-*` components where one fits.

## Building

- The interface and the backend build anywhere with Node and pnpm (`system/shell`, `system/backend`).
- The phone's backend cross-compiles for aarch64 with scriptc and zig; `distribution/build.sh` runs
  that on a Mac (`CARLOS_MAC=user@host`), in a clone of its own, and writes
  `platforms/phone/dist/carlos-phone*.tgz`.
- The packages and the phone and VM images build in an Alpine VM on a Mac
  (`distribution/scripts/pmb-vm`, `distribution/scripts/build-packages`,
  `distribution/scripts/phone-image-mac`). Device packages are built and published by
  [trycarlos/devices](https://github.com/trycarlos/devices) at
  packages.trycarlos.dev/alpine/v3.24/devices, with the same signing key.
- Releases go through `distribution/scripts/release`; the package key and images are in
  `distribution/keys/`.

## Changes

- Small commits, each named for its area: `system/shell: …`, `system/backend: …`, `system/ai: …`,
  `system/native: …`, `platforms/phone: …`, `distribution: …`, `apps: …`, `docs: …`,
  `design: …`. Commit only the files you changed, by name.
- Measure before and after a change that claims to save something, and write the numbers in
  `docs/measurements.md`.
- `docs/ARCHITECTURE.md` describes carlOS as it is. A change to how the pieces fit together (a new
  service, slot, app kind, package, a moved responsibility, a step of its Next done or changed)
  updates it in the same commit; before committing, read the sections your change touches and fix
  what is no longer true.
- A subagent never commits, stashes, resets or checks out, and agents working at once get disjoint
  files.
