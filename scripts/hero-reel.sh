#!/usr/bin/env bash
# Baut die Hero-Filme der Premium-Startseite: je Format EIN durchgehender Film, dessen Szenen ineinander überblenden
# (18 Bilder = 0,75 s bei 24 Bildern pro Sekunde). Der Film beginnt 0,75 s nach dem Anfang der ersten Szene und endet mit
# der Überblendung zurück auf deren erste 0,75 s: Das letzte Bild ist das erste, die Schleife hat keinen Sprung.
# Dazu das erste Bild als Standbild und sehr kleine Fassungen (240 x 426) der Creator-Clips für Bilderring und Filmkarte.
#
# Rechner: RankScout (Drohnenflug über den Vulkan), TierTarif (Flug durch die Alpen), Creator Studio (drei Creator-Szenen),
# Pudel Schulz (Wasserfall), Sternencode (Polarlicht). Am Telefon beginnt der Film mit Creator Studio: Maria lacht, danach
# folgen Drohnenflug, Alpen, Wasserfall und Polarlicht.
#
# Wer den Film neu schneidet, gibt ihm einen neuen Dateinamen: Zwischengespeicherte Seiten rechnen noch mit den alten Zeiten.
#
# Das Skript gibt je Szene die Zeiten aus, die in src/components/premium-home/content.ts stehen (HERO_WIDE, HERO_TALL: cue,
# start, wrap, duration). Wer Szenen tauscht oder ihre Länge ändert, trägt sie dort neu ein.
#
# Aufruf: scripts/hero-reel.sh <Ordner mit den Originalen aus Creator Studio> <Zielordner>   (ffmpeg über $FFMPEG, sonst "ffmpeg")
# Originale (nicht im Repository): vm1 Maria am Bergsee, vm2 Maria im Loft, vm3 Maria im Café, vm4 Maria im Studio,
# vm5 Maria am Gipfel, vm6 Maria in der Altstadt, vl1 Laura Neonnacht, vl2 Laura im Gym, vl3 Laura am Strand,
# vl4 Laura im Büro, vy2 Maya knetet Teig, f1 Vulkan, f2 Alpen, f3 Wasserfall, f4 Polarlicht (alle .mp4, 24 Bilder pro Sekunde).
set -euo pipefail
SRC="$1"
OUT="$2"
FF="${FFMPEG:-ffmpeg}"
mkdir -p "$OUT"
SKIP=0.35
FADE=18
X264="-c:v libx264 -preset veryslow -pix_fmt yuv420p -profile:v high -movflags +faststart -an -r 24 -g 96 -keyint_min 24 -x264-params ref=3:bframes=3:aq-mode=3"
NORM="fps=24,setsar=1,format=yuv420p"
XF="xfade=transition=fade:duration=0.75"

secs() { awk -v frames="$1" 'BEGIN { printf "%.6f", frames / 24 }'; }
short() { awk -v frames="$1" 'BEGIN { printf "%.3f", frames / 24 }'; }

# reel <Name> <Breite:Höhe> <Level> <CRF> <Höchstrate> <Szene>...   Szene = "<Original> <Bilder> [Ausschnitt B:H:X:Y]"
# X darf wandern: 520+2*n rückt den Ausschnitt je Bild um zwei Pixel weiter (gerade Schritte, sonst ruckelt die Fahrt).
reel() {
  local name="$1" size="$2" level="$3" crf="$4" rate="$5"
  shift 5
  local -a inputs=()
  local graph="" keys="" last="m0" first="" firstcrop="" len=0 i=0 file frames crop scene
  for scene in "$@"; do
    read -r file frames crop <<<"$scene"
    inputs+=(-ss "$SKIP" -i "$SRC/$file.mp4")
    local norm="${crop:+crop=$crop,}scale=$size:flags=lanczos,$NORM,trim=end_frame=$frames,setpts=PTS-STARTPTS"
    if [ "$i" = 0 ]; then
      first="$file"
      firstcrop="$crop"
      graph="[0:v]$norm,split[a][b];[a]trim=start_frame=$FADE,setpts=PTS-STARTPTS,settb=AVTB[m0];[b]trim=end_frame=$FADE,setpts=PTS-STARTPTS,settb=AVTB[h0];"
      len=$((frames - FADE))
      echo "$name  $file  cue 0  start 0"
    else
      graph+="[$i:v]$norm,settb=AVTB[m$i];[$last][m$i]$XF:offset=$(secs $((len - FADE)))[x$i];"
      last="x$i"
      keys+="${keys:+,}$(secs "$len")"
      echo "$name  $file  cue $(short $((len - FADE / 2)))  start $(short $((len + 1)))"
      len=$((len + frames - FADE))
    fi
    i=$((i + 1))
  done
  echo "$name  wrap $(short $((len - FADE / 2)))  duration $(short "$len")"
  graph+="[$last][h0]$XF:offset=$(secs $((len - FADE))),fps=24[out]"
  # shellcheck disable=SC2086
  "$FF" -v error -y "${inputs[@]}" -filter_complex "$graph" -map "[out]" $X264 -level:v "$level" -crf "$crf" -maxrate "${rate}k" -bufsize "$((rate * 2))k" -force_key_frames "$keys" "$OUT/$name.mp4"
  "$FF" -v error -y -ss "$SKIP" -i "$SRC/$first.mp4" -vf "${firstcrop:+crop=$firstcrop,}scale=$size:flags=lanczos,$NORM,select=eq(n\,$FADE)" -frames:v 1 -c:v libwebp -quality 74 "$OUT/$name.webp"
}

# Hochformat fürs Telefon: Maria lacht im Studio, Drohnenflug über den Vulkan, Flug durch die Alpen (der Ausschnitt wandert vom
# beleuchteten Gipfel zum Bergsee), Wasserfall, Polarlicht
reel hero-film-hoch 720:1280 3.1 "${CRF_TALL:-32}" 1300 \
  "vm4 150" "f1 184 810:1440:875:0" "f2 184 810:1440:520+2*n:0" "f3 126 810:1440:875:0" "f4 126 810:1440:1480:0" &

# Querformat für den Rechner: Vulkan, Alpen, Maria im Loft, Laura in der Neonnacht, Maria am Bergsee, Wasserfall, Polarlicht
reel hero-film-quer 1600:900 4.0 "${CRF_WIDE:-31}" 2200 \
  "f1 184" "f2 184" "vm2 108" "vl1 108" "vm1 108" "f3 120" "f4 120" &
wait

# Bilderring und Filmkarte: dieselben Creator-Clips sehr klein, damit mehrere zugleich laufen können, ohne ein Telefon zu belasten.
for pair in "vm3 maria-cafe" "vm4 maria-studio" "vm5 maria-gipfel" "vm6 maria-altstadt" "vl3 laura-strand" "vl2 laura-gym" "vl4 laura-buero" "vy2 maya-teig"; do
  set -- $pair
  [ -f "$SRC/$1.mp4" ] || continue
  # shellcheck disable=SC2086
  "$FF" -v error -y -ss $SKIP -i "$SRC/$1.mp4" -vf "scale=240:426:flags=lanczos,$NORM" $X264 -level:v 3.0 -crf 31 -maxrate 260k -bufsize 520k "$OUT/$2-ring.mp4"
done
# Filmkarte im Hero am Rechner: derselbe Clip wie im Ring, etwas größer (360 x 640).
if [ -f "$SRC/vm3.mp4" ]; then
  # shellcheck disable=SC2086
  "$FF" -v error -y -ss $SKIP -i "$SRC/vm3.mp4" -vf "scale=360:640:flags=lanczos,$NORM" $X264 -level:v 3.0 -crf 31 -maxrate 420k -bufsize 840k "$OUT/maria-cafe-card.mp4"
fi
ls -la "$OUT"
