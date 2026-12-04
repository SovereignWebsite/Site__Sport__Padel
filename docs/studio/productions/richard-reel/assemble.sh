#!/usr/bin/env bash
# Put the reel's assets next to a version's index.html, in <version>/assets/ (git ignores nothing here: never commit them).
# Usage: bash assemble.sh <version dir> <Site__Sport__Padel__Richard clone> <Site__Agent__Studio clone>
set -euo pipefail
V="$1"; RICH="$2"; STUDIO="$3"; A="$V/assets"; mkdir -p "$A"
cp "$STUDIO/site/productions/assets/vendor/three-0.187.0/three.module.min.js" "$A/"
cp "$RICH/site/assets/brand/rb-monogram-cream.svg" "$RICH/site/assets/brand/rb-lockup-cream.svg" "$A/"
for p in 01 02 03 05 09 10 13 15 17; do cp "$RICH/site/assets/photos/gallery/richard-$p.webp" "$A/"; done
cp "$RICH/site/assets/photos/richard-dubai-2022.webp" "$RICH/site/assets/photos/richard-wpt-madrid.webp" "$RICH/site/assets/photos/richard-profile-800.webp" "$A/"
echo "assets in $A (do not commit them)"
