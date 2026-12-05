#!/usr/bin/env bash
# Put the page and its assets in one local folder for rendering. Nothing here goes in git but the code.
# Usage: bash assemble.sh <clone of Site__Sport__Padel__Richard> <unpacked three@0.187.0 package dir> <unpacked @fontsource/cinzel@5.2.5 package dir> <out dir> [clip.mp4] [plate.mp4] [aitrans.mp4]
#   cinzel: npm pack @fontsource/cinzel@5.2.5 && tar xzf fontsource-cinzel-5.2.5.tgz  (SIL OFL 1.1)
#   three: npm pack three@0.187.0 && tar xzf three-0.187.0.tgz  (gives ./package)
#   clip:  video/richard-tennis-vs-padel.mp4 from the Richard keeper (not read from the vault by this cell); without it the page draws a marked slot. The clip comes from the Richard keeper by its own route.
set -euo pipefail
R="${1:?Richard clone}"; T="${2:?three package dir}"; FC="${3:?cinzel package dir}"; O="${4:?out dir}"; CLIP="${5:-}"; PLATE="${6:-}"; AIT="${7:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$O/assets/three/build" "$O/assets/three/examples/jsm"
cp "$HERE/index.html" "$O/"
cp "$T/build/three.module.js" "$T/build/three.core.js" "$O/assets/three/build/"
cp -r "$T/examples/jsm/loaders" "$T/examples/jsm/environments" "$T/examples/jsm/utils" "$O/assets/three/examples/jsm/" 2>/dev/null || true
for f in rb-monogram-cream.svg rb-wordmark-cream.svg; do cp "$R/site/assets/brand/$f" "$O/assets/"; done
for p in richard-dubai-2022 richard-wpt-madrid; do cp "$R/site/assets/photos/$p.webp" "$O/assets/"; done
for n in 01 02 03 05 08 09 10 13 15 16 17; do cp "$R/site/assets/photos/gallery/richard-$n.webp" "$O/assets/"; done
for x in latin latin-ext; do cp "$FC/files/cinzel-$x-600-normal.woff2" "$O/assets/cinzel-$x-600.woff2"; done
cp /usr/share/fonts/truetype/noto/NotoColorEmoji.ttf "$O/assets/noto-color-emoji.ttf"  # SIL OFL 1.1
F=/usr/share/fonts/opentype/inter
cp "$F/Inter-Light.otf" "$O/assets/inter-light.otf"; cp "$F/Inter-Medium.otf" "$O/assets/inter-medium.otf"; cp "$F/Inter-SemiBold.otf" "$O/assets/inter-semibold.otf"
[ -n "$CLIP" ] && cp "$CLIP" "$O/assets/clip.mp4"
[ -n "$PLATE" ] && cp "$PLATE" "$O/assets/plate.mp4"
[ -n "$AIT" ] && cp "$AIT" "$O/assets/aitrans.mp4"  # Higgsfield test B (job f5e6cef1...), only once consent for an AI-animated shot is recorded  # Higgsfield plate A (job f6b7e676...), not in git
echo "assembled in $O"
