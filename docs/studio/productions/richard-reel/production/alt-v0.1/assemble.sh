#!/usr/bin/env bash
# Put the page and its assets in one local folder for rendering. Nothing here goes in git but the code.
# Usage: bash assemble.sh <clone of Site__Sport__Padel__Richard> <unpacked three@0.187.0 package dir> <out dir> [clip.mp4]
#   three: npm pack three@0.187.0 && tar xzf three-0.187.0.tgz  (gives ./package)
#   clip:  video/richard-tennis-vs-padel.mp4 from vault 5yxjm2l6, if you hold it locally; without it the page draws a marked slot.
set -euo pipefail
R="${1:?Richard clone}"; T="${2:?three package dir}"; O="${3:?out dir}"; CLIP="${4:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$O/assets/three/build" "$O/assets/three/examples/jsm"
cp "$HERE/index.html" "$O/"
cp "$T/build/three.module.js" "$T/build/three.core.js" "$O/assets/three/build/"
cp -r "$T/examples/jsm/loaders" "$T/examples/jsm/environments" "$T/examples/jsm/utils" "$O/assets/three/examples/jsm/" 2>/dev/null || true
for f in rb-monogram-cream.svg rb-wordmark-cream.svg; do cp "$R/site/assets/brand/$f" "$O/assets/"; done
for p in richard-dubai-2022 richard-wpt-madrid richard-portrait-450x600; do cp "$R/site/assets/photos/$p.webp" "$O/assets/"; done
for n in 01 02 03 05 09 10 13 15 17; do cp "$R/site/assets/photos/gallery/richard-$n.webp" "$O/assets/"; done
F=/usr/share/fonts/opentype/inter
cp "$F/Inter-Light.otf" "$O/assets/inter-light.otf"; cp "$F/Inter-Medium.otf" "$O/assets/inter-medium.otf"; cp "$F/Inter-SemiBold.otf" "$O/assets/inter-semibold.otf"
[ -n "$CLIP" ] && cp "$CLIP" "$O/assets/clip.mp4"
echo "assembled in $O"
