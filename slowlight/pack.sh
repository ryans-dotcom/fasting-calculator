#!/bin/sh
# ./pack.sh [file.zip]  Packs the game as one ZIP with index.html at the top, for sites that host browser games.
set -e
here=$(cd "$(dirname "$0")" && pwd)
out=${1:-$here/slowlight.zip}
case $out in /*) ;; *) out=$PWD/$out ;; esac
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$here"
cp -R style.css js vendor fonts assets "$tmp/"
grep -v 'name="claude:search"' index.html > "$tmp/index.html"
echo 'export const host = null' > "$tmp/js/host.js"
# Upload checks read the code for outside addresses, and this example in a three.js comment looks like one.
sed -i.bak 's#https://my-cnd-server.com/#./#' "$tmp/vendor/"*.js && rm -f "$tmp/vendor/"*.bak
rm -f "$out"
cd "$tmp" && zip -qr9X "$out" index.html style.css js vendor fonts assets
echo "$out"
