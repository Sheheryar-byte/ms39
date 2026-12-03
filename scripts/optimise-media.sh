#!/bin/bash
# Optimise supplied videos: strip audio, produce desktop + mobile MP4 and WebP/JPG posters.
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$SRC/public/media"
mkdir -p "$OUT"
declare -A MAP=(
  [hero]="herosection.mp4"
  [mapping]="Cornea_mapping_medical_animation_eff6d804_1080p.mp4"
  [femto]="Femtosecond_laser_corneal_flap_.mp4"
  [excimer]="excimer.mp4"
)
for k in "${!MAP[@]}"; do
  in="$SRC/${MAP[$k]}"
  ffmpeg -y -loglevel error -i "$in" -an -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$OUT/$k.mp4"
  ffmpeg -y -loglevel error -i "$in" -an -vf "scale=720:-2" -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart "$OUT/$k-mobile.mp4"
  ffmpeg -y -loglevel error -ss 1.5 -i "$in" -frames:v 1 -vf "scale=1600:-2" -q:v 4 "$OUT/$k-poster.jpg"
  ffmpeg -y -loglevel error -ss 1.5 -i "$in" -frames:v 1 -vf "scale=720:-2" -q:v 5 "$OUT/$k-poster-mobile.jpg"
done
ls -la "$OUT"
