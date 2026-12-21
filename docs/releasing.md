# Releasing carlOS

A release is a promise: one version names one build, forever. This page is the policy and the
steps. [`distribution/scripts/release`](../distribution/scripts/release) runs the steps that can run on a laptop;
[`scripts/check`](../scripts/check) is what every commit must pass; the package repository's
layout is in [`distribution/README.md`](../distribution/README.md).

## Versions

carlOS's own version is the `carlos` package's `pkgver` in
[`distribution/apk/carlos/APKBUILD`](../distribution/apk/carlos/APKBUILD).

- **Until 1.0 this isn't semantic versioning.** Each release moves the last number (`0.6.1`,
  `0.6.2`, …). The middle number moves only when Alan decides.
- **`pkgrel` stays `0`** for changes to carlOS's own code. It moves (`0.3.0-r1`, `r2`, …) only when
  the packaging changes and the code does not, as Alpine means it: a dependency edit, a new file in
  the package, an install script fix. A version with any `pkgrel` is still one build of that
  version; a code change after a release needs a new version, not a new `pkgrel`.
- **One version, one build, forever.** A version that has been published is never rebuilt. The tag
  `vX.Y.Z` marks the commit the build came from and is never moved. A GitHub release's files are
  never replaced; a bad release is followed by a new, higher version.

A release of only some of `main`'s changes (0.6.1: fixes, while the creator apps waited) is cut
from a branch `release/X.Y` made from the last tag, with those changes cherry-picked onto it (`git
cherry-pick -x`); `distribution/scripts/release` runs there as on `main`.

The tag is annotated (`git tag -a vX.Y.Z -m "carlOS X.Y.Z"`), sits on the release commit (the one
that sets `pkgver`), and is pushed with the commit.

## The carlOS API's level

A release publishes an API level. Before a release, set the unreleased level's `released` in
`LEVELS` (`system/shell/src/lib/host-api.js`) to the version, run
`node scripts/host-api-reference --freeze`, and commit the snapshot it writes in
`docs/api/levels/<n>.json` with the frozen reference and changelog. The next additions start a new
level: raise `API_LEVEL`, add its `LEVELS` entry with `released: null`, and add its methods, events,
mirrored values, models and capabilities to the tables. A released level never changes; the check
refuses a new surface at or below a frozen level.

## Channels

**Now (one phone in use, early stage): a release goes straight to stable.** `distribution/scripts/release`
publishes to stable by default; testing (`--channel testing`) is there for a change worth trying on
a phone before everyone gets it. A bad release is answered by the next one, quickly.

**Later, when carlOS has people relying on it:** a release goes to testing first and is promoted to
stable after a day on a phone with the scripted phone check passing (boot, lock, home, type, call,
sleep and wake through the debugging port and ssh; still to be written). Switching is the default
in `distribution/scripts/release` back to testing and this paragraph.

A phone chooses its channel in Settings › Updates; `docs/updates.md` says how the two channels are
listed and how the previous packages are kept for a rollback.

## What a release contains

- The `carlos` package and its subpackages for **aarch64** (phones, Apple Silicon) and **x86_64**
  (PCs and their virtual machines), built from the two tarballs `distribution/build.sh` leaves on the Mac
  and signed with carlOS's package key.
- The repository's `APKINDEX` and public key, published to
  [packages.trycarlos.dev](https://packages.trycarlos.dev). Device packages (kernels and phone
  device packages) are not in carlOS's build: github.com/trycarlos/devices builds and publishes
  them at packages.trycarlos.dev/alpine/v3.24/devices, with the same signing key.
- The two build tarballs (`carlos-VERSION-aarch64.tar.gz`, `carlos-VERSION-x86_64.tar.gz`) attached
  to the GitHub release `vVERSION`.
- Every `@carlos/*` package an app under `apps/` or the app template depends on, transitively
  (`carlos-build-VERSION.tgz`, `carlos-games-VERSION.tgz`, `carlos-host-VERSION.tgz`,
  `carlos-instagram-VERSION.tgz`, `carlos-models-VERSION.tgz`, `carlos-studio-VERSION.tgz` and
  `carlos-ui-VERSION.tgz` as of now), the app template
  (`carlos-app-template-VERSION.tar.gz`) and `release.json` attached to the same GitHub release
  `vVERSION`.
  [`distribution/scripts/pack-packages`](../distribution/scripts/pack-packages) derives the package
  list from the apps' and template's `package.json` files and makes them: each package carries
  carlOS's version, names the other packed packages by the same release's URL, and pins
  `@lightstart/*` to Light's release tarballs at the release tag (`vX`) on the commit Light's
  checkout points at in carlOS's `LIGHT` file (refusing a `@lightstart/*` dependency that is not a
  public Light package). Light is released first (tag `vX` and its tarballs on GitHub at that
  commit) before a carlOS release that needs it; `pack-packages` derives the version from that tag
  and fails if the pinned commit has none. The template's `package.json` names the same release
  URLs. `release.json` lists carlOS's version, Light's version and every packed `@carlos/*` and
  public `@lightstart/*` package by its tarball URL, so an app can upgrade with
  `light carlos:deps release`, which reads the newest release's
  `https://github.com/trycarlos/carlos/releases/latest/download/release.json`.
- Release notes made from the commits since the previous tag, grouped by area (`system/shell:`,
  `shell:`, `phone:`, `apps:`, `packaging:`, and so on), written to
  `dist/release-notes-VERSION.md`. `distribution/scripts/publish-packages` copies every
  `dist/release-notes-VERSION.md` to the repository's `notes/VERSION.md`, beside `aarch64/` at the
  repository root for both channels, where the phone's `updateNotes(version)` reads it.

## The steps

From a clean tree on `main`:

```sh
scripts/check                       # everything a laptop can check (or --quick while iterating)
distribution/scripts/release 0.3.0 --check-version
distribution/scripts/release 0.3.0               # dry run: prints every step and changes nothing but dist/
distribution/scripts/release 0.3.0 --publish
```

`distribution/scripts/release VERSION [--channel testing|stable] [--publish] [--dry-run]` does, in order:

1. **Preflight.** Refuse a tree that is not clean, a branch other than `main`, a `VERSION` that is
   not `X.Y.Z` or not newer than the last `v*` tag (or the APKBUILD's `pkgver` when there is no
   tag), and a `vVERSION` tag that already exists.
2. **Checks.** Run `scripts/check`.
3. **APKBUILD.** Set `pkgver=VERSION` and `pkgrel=0`, and commit `carlos VERSION` (only with
   `--publish`; the dry run prints it).
4. **Tag.** Create `vVERSION` on that commit.
5. **Builds.** Run `distribution/build.sh aarch64` and `distribution/build.sh x86_64` (needs `CARLOS_MAC`, and
   Light's checkout at the commit pinned in `LIGHT`; `LIGHT_DIR` is honoured as
   `distribution/build.sh` honours it).
6. **Release notes.** Write `dist/release-notes-VERSION.md` from `git log vPREV..HEAD`.
7. **JavaScript packages.** Run `distribution/scripts/pack-packages VERSION` into `dist/packages/`:
   the packed package tarballs, the app template and `release.json`. It derives the Light version from the release
   tag `vX` on the commit pinned in `LIGHT` in the Light checkout (`LIGHT_DIR`, or `../light`) and
   fails if that commit has no tag `vX` (release Light at the pinned commit first, tag `vX` and its
   tarballs on GitHub; or move the pin with `scripts/pin-light`). Passing `--light X` checks that
   tag `vX` exists on the pinned commit. A dry run prints the command without `--light`.
8. **Packages.** Print the exact commands and stop, because `distribution/scripts/build-packages` runs **on the
   Mac** (inside its Alpine VM) and there is no wrapper for that over ssh:
   - on the Mac, in a checkout of this commit: `distribution/scripts/build-packages ~/carlos-packages/alpine/v3.24`;
   - from the laptop: `CARLOS_MAC=user@host distribution/scripts/publish-packages --channel testing` (the
     channel `distribution/scripts/release` was given; `stable` publishes under `carlos/`, `testing` under
     `carlos/testing/`; the notes stay under `carlos/notes/` either way; the other channel is kept
     as it is live, so publishing testing leaves stable's packages in place);
   - then create the GitHub release `vVERSION` with the notes, both build tarballs, the packed
     package tarballs, the template tarball and `release.json` from `dist/packages/`.

Every step prints what it does. A failure stops and names the step it was in. Dry run is the
default; nothing is committed, tagged, built or published without `--publish`.

**A package between releases.** A package with its own version (carlos-player) is published without
a carlOS release: bump its `pkgver`, then on the Mac
`distribution/scripts/build-packages --only carlos-player ~/carlos-packages/alpine/v3.24` builds just
it, for both architectures, into the repository already there in place of its older version, and
signs the index again; carlOS's own packages keep their bytes. Publish with
`distribution/scripts/publish-packages --channel stable` as for a release. A change to `carlos`'s own
APKBUILD waits for the next release.

**postmarketOS drift, before every release.** Run `distribution/scripts/pmos-drift` and bring what it reports
into `distribution/apk/carlos-phone`: it compares postmarketOS's base packages with the snapshot
carlos-phone took (`distribution/apk/carlos-phone/upstream.txt`) and exits non-zero when a version, a
dependency, a file or an enabled service changed. Run it again after every postmarketOS release, so
a new postmarketOS branch does not silently change what a carlOS phone's base is.

The pure parts run on their own and never touch the tree:

```sh
distribution/scripts/release --check-version 0.3.0   # is this a valid, newer, unused version?
distribution/scripts/release --notes-only 0.3.0      # the notes it would write, on stdout
sh distribution/scripts/release.test.sh              # the version compare and note grouping
```

## Checks

`scripts/check` runs, from the repository root: the backend's typecheck and tests, the page's
typecheck, `light check` and tests, `@carlos/ui`'s tests, the release script's pure tests, and
`light carlos:catalogue` (failing if it changes a file). `--quick` skips the tests that launch Chromium
and the end-to-end tests.

They run on the laptop, before a commit and in `distribution/scripts/release`; carlOS uses no hosted CI.

## The Mac

The phone binaries cross-compile on the Mac (see [DEVELOPMENT.md](DEVELOPMENT.md#on-a-phone)),
and the apk packages are built and signed there too. The release stops before that step on purpose:
run the two commands it prints, then publish the GitHub release by hand. Keep the package key on
the Mac and out of the repository (`distribution/scripts/make-package-key`); the public half is in
[`keys/`](../distribution/keys).

## Signing the catalogue

The Store refuses a catalogue whose signature does not verify, and a bundle whose `files.json` or
files do not match what the catalogue hashed. `light carlos:catalogue` writes the hashes; the
catalogue is signed with the same package key, on the Mac, and only the signature comes back:

```sh
# the Mac's checkout of carlos is synced to the commit with the new catalogue:
ssh mac 'cd ~/Projects/carlos && distribution/scripts/sign-catalogue apps/catalogue.json' > apps/catalogue.json.sig
git add apps/catalogue.json apps/catalogue.json.sig
git commit -m "apps: sign the catalogue"
```

`distribution/scripts/sign-catalogue [FILE]` reads `FILE` (or stdin) and prints the base64 RSA-SHA256 signature
to stdout; it never copies the key. Sign after every change to `apps/catalogue.json`, and commit
the signed catalogue before tagging a release: until the first signed catalogue is published, the
backend can be built with `allowUnsigned`, but a release does not ship that way.

The phone checks the signature against `/etc/apk/keys/carlos-packages.rsa.pub`, the public half of
the key in [`keys/`](../distribution/keys); a bad or missing signature leaves the Store with the last catalogue
it checked and says so.

## The phone check

`node platforms/phone/check.mjs [host] [--max-pss-mib 900]` is the scripted check on a real phone, run from
the laptop. `host` is an ssh alias (default `pmos-wifi`; `CARLOS_PHONE_SSH` adds ssh options). It
prints `ok` or `FAIL` with a detail for each step and ends with a summary, exiting 1 if any step
failed:

1. **Reach**: ssh works, `apk info -v carlos` names the installed version, and `rc-status` has no
   crashed service.
2. **Session up**: the backend and Chromium run, and the last 200 lines of
   `~/.local/state/carlos/journal.log` have no `error`.
3. **Debugging port**: the shell page's CDP target answers. If it does not, the check writes the
   session's `chromium-flags` with `--remote-debugging-port=9222` (keeping any flags already
   there), restarts greetd, and puts the flags back and restarts the normal session at the end,
   even after a failure.
4. **Lock**: locks and unlocks through `window.__shell`. With a PIN set it skips the step and never
   types a PIN.
5. **Home**: the home is drawn (its component frame says shown, or its tiles exist).
6. **Type**: opens Search and types `carlos` with carlOS's keyboard through CDP touches, checks the
   field, then clears it.
7. **Open and close an app**: opens Settings and comes back home.
8. **Sleep and wake**: turns the screen off and on with `swaymsg output '*' power`, as the session's
   power key does, and checks the page still answers.
9. **Permissions**: no permission prompt is open, and Settings › Privacy › Permissions renders.
10. **Memory**: Chromium's summed `Pss:` stays under `--max-pss-mib` (default 900 MiB).

The parsing (the apk version, `rc-status`, journal levels, PSS sums and the summary) is exported
and tested on its own:

```sh
node --test platforms/phone/check.test.mjs
```

The check never sends a message or makes a call. It opens apps and types only into the shell's own
search field; with a PIN set it leaves the lock alone. A keyboard package other than carlOS's own
would make the typing step fail rather than change the person's keyboard choice.
