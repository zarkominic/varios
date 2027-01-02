#!/usr/bin/env bash
# La voz no se vuelve aguda por ratos: nivela el tono de voz-es.wav y voz-en.wav sin cambiar su duración. Ver nivelar-tono.py.
#   bash atomo/herramientas/nivelar-tono.sh <carpeta build>            nivela; se puede repetir: si la voz ya es la nivelada, no la toca
#   bash atomo/herramientas/nivelar-tono.sh <carpeta build> --mide     solo mide; sale con 1 si alguna oración se va más de 3,5 semitonos
# La voz de antes queda en voz-<idioma>-cruda.wav; voz-<idioma>.nivelada guarda la huella de la nivelada (una voz recién locutada no la tiene).
set -euo pipefail
C=$HOME/.cache/ask-atom/voz/hablante; H=$(cd "$(dirname "$0")" && pwd); B=$1; MAL=0; P=()
[ -x "$C/venv/bin/python" ] || { mkdir -p "$C"; python3 -m venv "$C/venv"; }
"$C/venv/bin/python" -c 'import parselmouth, scipy, soundfile' 2>/dev/null || "$C/venv/bin/pip" -q install --disable-pip-version-check praat-parselmouth numpy scipy soundfile >&2
huella() { sha1sum < "$1" | cut -c1-40; }
uno() { local v="$B/voz-$1"
  if [ "${2:-}" = --mide ]; then "$C/venv/bin/python" "$H/nivelar-tono.py" "$v.wav" "$B/linea.json" "$1" --mide; return; fi
  [ -f "$v.nivelada" ] && [ "$(cat "$v.nivelada")" = "$(huella "$v.wav")" ] && { echo "$1: la voz ya está nivelada"; return; }
  mv "$v.wav" "$v-cruda.wav"; "$C/venv/bin/python" "$H/nivelar-tono.py" "$v-cruda.wav" "$B/linea.json" "$1" "$v.wav"; huella "$v.wav" > "$v.nivelada"; }
for l in es en; do uno $l "${2:-}" & P+=($!); done
for p in "${P[@]}"; do wait "$p" || MAL=1; done; exit $MAL
