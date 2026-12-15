#!/bin/sh
# distribution/scripts/publish-packages.test.sh: the notes layout publish-packages writes, without a Mac or a
# push. It sources the script's pure functions (PUBLISH_LIB_ONLY) and checks that notes land beside
# the architectures at notes/VERSION.md, where system/backend/src/settings.ts updateNotes looks, and stay
# there when the packages move under testing/.
set -eu

here=$(cd "$(dirname "$0")" && pwd)
PUBLISH_LIB_ONLY=1 . "$here/publish-packages"

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

fail=0
check() {
  name=$1
  if [ "$2" = "$3" ]; then
    printf 'ok   %s\n' "$name"
  else
    printf 'FAIL %s\n  expected: %s\n  actual:   %s\n' "$name" "$2" "$3" >&2
    fail=1
  fi
}

dist="$work/dist"
repo="$work/carlos"
mkdir -p "$dist" "$repo/aarch64"
printf '# carlOS 0.3.0\n\n## shell\n\n- a change\n' > "$dist/release-notes-0.3.0.md"
printf '# carlOS 0.2.0\n\n## Other\n\n- an old change\n' > "$dist/release-notes-0.2.0.md"
printf 'ignored\n' > "$dist/notes.txt"
printf 'index\n' > "$repo/aarch64/APKINDEX.tar.gz"

place_notes "$repo" "$dist"
check "0.3.0 notes land at notes/" "yes" "$( [ -f "$repo/notes/0.3.0.md" ] && echo yes || echo no )"
check "0.2.0 notes land at notes/" "yes" "$( [ -f "$repo/notes/0.2.0.md" ] && echo yes || echo no )"
check "a file that is not release notes is left out" "no" "$( [ -e "$repo/notes/notes.txt" ] && echo yes || echo no )"
check "the notes name the version updateNotes asks for" "# carlOS 0.3.0" "$(sed -n '1p' "$repo/notes/0.3.0.md")"

move_to_testing "$repo"
check "packages move under testing/" "yes" "$( [ -f "$repo/testing/aarch64/APKINDEX.tar.gz" ] && echo yes || echo no )"
check "notes stay at the repository root for both channels" "yes" "$( [ -f "$repo/notes/0.3.0.md" ] && echo yes || echo no )"
check "testing/ has no notes of its own" "no" "$( [ -e "$repo/testing/notes" ] && echo yes || echo no )"

# A testing publish keeps the live stable channel and its notes; a stable publish keeps live testing/.
live="$work/live"
mkdir -p "$live/aarch64" "$live/x86_64" "$live/testing/aarch64" "$live/notes"
printf 'stable\n' > "$live/aarch64/APKINDEX.tar.gz"
printf 'old testing\n' > "$live/testing/aarch64/APKINDEX.tar.gz"
printf '# carlOS 0.1.0\n' > "$live/notes/0.1.0.md"
printf '# carlOS 0.3.0 live\n' > "$live/notes/0.3.0.md"
keep_other_channel "$live" "$repo" testing
check "a testing publish keeps stable's packages" "stable" "$(cat "$repo/aarch64/APKINDEX.tar.gz")"
check "a testing publish keeps stable's other architectures" "yes" "$( [ -d "$repo/x86_64" ] && echo yes || echo no )"
check "a testing publish keeps its own new testing/" "index" "$(cat "$repo/testing/aarch64/APKINDEX.tar.gz")"
check "notes only the live site has are kept" "yes" "$( [ -f "$repo/notes/0.1.0.md" ] && echo yes || echo no )"
check "the new build's notes win over the live ones" "# carlOS 0.3.0" "$(sed -n '1p' "$repo/notes/0.3.0.md")"

stable="$work/stable"
mkdir -p "$stable/aarch64"
printf 'new stable\n' > "$stable/aarch64/APKINDEX.tar.gz"
keep_other_channel "$live" "$stable" stable
check "a stable publish keeps live testing/" "old testing" "$(cat "$stable/testing/aarch64/APKINDEX.tar.gz")"
check "a stable publish keeps its own packages" "new stable" "$(cat "$stable/aarch64/APKINDEX.tar.gz")"
check "nothing to keep when nothing is live" "0" "$(keep_other_channel "$work/none" "$stable" testing; echo $?)"

if [ "$fail" -ne 0 ]; then exit 1; fi
printf '\npublish-packages: all passed\n'
