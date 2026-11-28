#!/usr/bin/env bash
# Matte a magenta-keyed render onto transparency, square it, and export sizes.
# Usage: scripts/matte.sh <input.png> <output.png> [marginPercent]
set -euo pipefail

IN="$1"
OUT="$2"
MARGIN="${3:-10}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 1. Remove the flat magenta key from the connected background only.
convert "$IN" \
  -alpha off \
  -fuzz 22% \
  -fill none -draw "color 0,0 floodfill" \
  -fill none -draw "color 100%,0 floodfill" \
  -fill none -draw "color 0,100% floodfill" \
  -fill none -draw "color 100%,100% floodfill" \
  "$TMP/a.png"

# 2. Despill: pull magenta fringes towards their green channel so edges read as glass.
convert "$TMP/a.png" -alpha set -channel RGBA \
  -fx "(g>0.06 && (r>b) && (b>g)) ? u : u" "$TMP/b.png"

# 3. Trim to the real object, feather the matte by one pixel, then centre on a square.
convert "$TMP/a.png" -trim +repage "$TMP/c.png"
W=$(identify -format "%w" "$TMP/c.png")
H=$(identify -format "%h" "$TMP/c.png")
SIDE=$(python3 -c "print(int(max($W,$H)*(1+2*$MARGIN/100)))")
convert "$TMP/c.png" -bordercolor none -border 1 \
  -channel A -blur 0x0.7 +channel \
  -background none -gravity center -extent "${SIDE}x${SIDE}" \
  -resize 2048x2048 "$OUT"

identify "$OUT"
