#!/bin/sh
# Rebuild the models:  sh blender/build.sh [ship|props]
# Needs Python 3.13 with `pip install bpy==5.3.1`, and Node with the packages listed in pack.mjs.
set -e
here=$(cd "$(dirname "$0")" && pwd); py=${PYTHON:-python3}
one() {
  tmp=$(mktemp -d)
  for i in 0 1 2 3; do SHARD=$i/4 $py "$here/$2" "$tmp/$i.glb" > "$tmp/$i.log" 2>&1 & done
  wait
  if grep -hA12 Traceback "$tmp"/*.log; then exit 1; fi
  node "$here/pack.mjs" "$here/../assets/$1.glb" "$tmp"/0.glb "$tmp"/1.glb "$tmp"/2.glb "$tmp"/3.glb
  rm -r "$tmp"
}
[ "$1" = props ] || one ship ship_parts.py
[ "$1" = ship ] || one props props.py
