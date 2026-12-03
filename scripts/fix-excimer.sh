#!/bin/bash
# Pick informative poster frames (the excimer source has a brief letterbox at the very start).
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$SRC/public/media"
p() { # name file ts
  ffmpeg -y -loglevel error -ss "$3" -i "$SRC/$2" -frames:v 1 -vf "scale=1600:-2" -q:v 4 "$OUT/$1-poster.jpg"
  ffmpeg -y -loglevel error -ss "$3" -i "$SRC/$2" -frames:v 1 -vf "scale=720:-2" -q:v 5 "$OUT/$1-poster-mobile.jpg"
}
p excimer excimer.mp4 4.2
p femto Femtosecond_laser_corneal_flap_.mp4 3.2
rm -rf "$SRC/scripts/tmp"
echo done
