#!/bin/sh
# Runs in carlOS's Alpine VM on the Mac (distribution/scripts/build-packages pipes it there, distribution/scripts/pmb-vm):
# builds the packages in /tmp/carlos-apk/carlos/ with abuild, in an Alpine userland of the phone's
# release, made with bubblewrap in a user namespace, and signs them and the index with the key in
# /tmp/carlos-apk/, for aarch64 and x86_64. carlOS's own packages repack prebuilt files, so one
# build machine serves both; a package that compiles lists only aarch64, the VM's own architecture,
# and is skipped for the other (tqftpserv and the kernel belong to the devices repository). The
# repository lands in /tmp/carlos-apk/repo/carlos/<arch>/.
set -eu
alpine=${ALPINE:-3.24}
root=$HOME/alpine-$alpine
work=/tmp/carlos-apk
command -v bwrap >/dev/null || doas apk add -q bubblewrap
bw() {
  bwrap --unshare-user --uid 0 --gid 0 --bind "$root" / --dev /dev --proc /proc --tmpfs /tmp \
      --ro-bind /etc/resolv.conf /etc/resolv.conf --bind "$work" /work --setenv HOME /root \
      --setenv PATH /usr/sbin:/usr/bin:/sbin:/bin "$@"
}
if [ ! -x "$root/sbin/apk" ]; then
  base=https://dl-cdn.alpinelinux.org/alpine/v$alpine/releases/aarch64
  file=$(curl -fsSL "$base/latest-releases.yaml" | sed -n 's/^ *file: \(alpine-minirootfs-[^ ]*-aarch64.tar.gz\)$/\1/p' | head -1)
  [ -n "$file" ] || { echo "no minirootfs for Alpine $alpine" >&2; exit 1; }
  rm -rf "$root" && mkdir -p "$root"
  curl -fsSL "$base/$file" | tar -xz -C "$root"
fi
[ -x "$root/usr/bin/abuild" ] || bw /bin/sh -c 'apk add -q abuild'
# The sources fetched by earlier builds (the kernel's 200 MB tarball, the devices repository's) stay in the VM, in
# ~/carlos-src, and go into this build's SRCDEST first: GitHub refuses the same download after a
# few in a day, and a build then failed at its checksum.
mkdir -p "$HOME/carlos-src" "$work/src"
# Never over what this build staged: carlOS's own tarball for this version is the one to package
# (a cached one of the same name was copied over it before 2026-12-13, so every rebuild at a version
# packaged that version's first build).
cp -n "$HOME"/carlos-src/* "$work/src/" 2>/dev/null || true
bw /bin/sh -euc '
  key=$(ls /work/*.rsa)
  cp "$key.pub" /etc/apk/keys/
  export PACKAGER="carlOS <packages@trycarlos.dev>" PACKAGER_PRIVKEY="$key" REPODEST=/work/repo SRCDEST=/work/src
  for pkg in carlos-phone carlos-desktop; do cp "$key.pub" "/work/carlos/$pkg/"; done
  for target in aarch64 x86_64; do
    version=$(set +u; . /work/carlos/carlos/APKBUILD; echo "$pkgver")
    [ -f "/work/src/carlos-$version-$target.tar.gz" ] || { echo "no tarball for $target ($version)" >&2; exit 1; }
    for pkg in $(ls /work/carlos); do
      cd /work/carlos/$pkg
      case " $(set +u; CARCH=$target; . ./APKBUILD; echo $arch) " in *" all "*|*" noarch "*|*" $target "*) ;; *) continue ;; esac
      # A package the last build made at this same version (the kernel, an hour to build, in the
      # devices repository) is reused.
      apk=$(set +u; CARCH=$target; . ./APKBUILD; echo "$pkgname-$pkgver-r$pkgrel.apk")
      if [ -f "/work/cache/$target/$apk" ]; then
        mkdir -p /work/repo/carlos/$target
        cp "/work/cache/$target/$apk" /work/repo/carlos/$target/
        echo "$apk: reused from the last build"
        continue
      fi
      makedeps=$(set +u; CARCH=$target; . ./APKBUILD; echo $makedepends)
      # apk installs every file but exits 1 when this sandbox cannot keep a file owner or extended
      # attributes (unix_chkpwd of linux-pam, the ptp helper of gstreamer, pulled in by the makedepends
      # of carlos-player): nothing a build needs, and abuild fails on its own if a tool is missing.
      [ -z "$makedeps" ] || apk add -q build-base $makedeps || echo "apk: problems installing $makedeps; building anyway"
      CARCH=$target abuild -F checksum
      CARCH=$target abuild -F -d
    done
    # The previous release kept beside this one (distribution/scripts/build-packages), indexed and signed with it
    # as abuild indexes its own, so a phone can fetch the version it runs for Go back.
    if [ -n "$(ls /work/keep/$target 2>/dev/null)" ]; then
      cp /work/keep/$target/*.apk /work/repo/carlos/$target/
      cd /work/repo/carlos/$target
      apk index --quiet --output APKINDEX.tar.gz.unsigned --description carlos --rewrite-arch $target *.apk
      abuild-sign -q -k "$key" APKINDEX.tar.gz.unsigned
      mv APKINDEX.tar.gz.unsigned APKINDEX.tar.gz
    fi
    ls -l /work/repo/carlos/$target
  done
'
# What this build fetched is kept for the next one.
# Downloads are cached; carlOS's own build tarballs are not (each build brings its own).
for file in "$work"/src/*.tar.*; do
  case ${file##*/} in carlos-[0-9]*-aarch64.tar.gz|carlos-[0-9]*-x86_64.tar.gz) continue ;; esac
  cp "$file" "$HOME/carlos-src/" 2>/dev/null || true
done
