#!/usr/bin/env bash
# Las frases que suenan distintas del resto se vuelven a grabar antes de mezclar (el usuario, 30/12/2026). Ver rehacer-frases.py.
#   bash atomo/herramientas/rehacer-frases.sh <carpeta build> <guion.json> [idiomas]
# Va después de nivelar-tono.sh. Dos vueltas de tomas: 9 (es) o 12 (en), y 12 más solo de las que se quedaron sin una buena. Una hora larga por vídeo;
# se puede cortar y repetir: cada toma se guarda. voz-<idioma>.rehecha guarda la huella de la voz ya hecha. Las que no mejoran se dejan y se listan.
set -euo pipefail
VOZ=$(bash "$(dirname "$0")/preparar-voz.sh"); H=$VOZ/hablante/venv/bin/python; Y=$VOZ/venv/bin/python; P=$(cd "$(dirname "$0")" && pwd)/rehacer-frases.py; B=$1; G=$2
[ -f "$VOZ/hablante/.lista" ] || bash "$(dirname "$0")/control-voz.sh" "$1" > /dev/null || true      # instala el comparador de voces en un contenedor nuevo
huella() { sha1sum < "$1" | cut -c1-40; }
for l in ${3:-es en}; do
  v=$B/voz-$l; [ -f "$v.rehecha" ] && [ "$(cat "$v.rehecha")" = "$(huella "$v.wav")" ] && { echo "$l: las frases distintas ya están rehechas"; continue; }
  n=9; [ "$l" = es ] || n=12
  [ -f "$B/tomas-$l/tomas.json" ] || "$H" "$P" "$B" "$l" mide
  if [ "$(cat "$B/raras-$l.json")" != '[]' ]; then
    "$Y" "$P" "$B" "$l" tomas "$G" $n; "$H" "$P" "$B" "$l" pone ensayo > /dev/null
    SOLO=1 "$Y" "$P" "$B" "$l" tomas "$G" $((n + 12)); "$H" "$P" "$B" "$l" pone
    # los tiempos de las palabras de este idioma, a linea.json
    "$H" - "$B" "$l" <<'PY'
import json, sys
B, l = sys.argv[1:]; L = json.load(open(f'{B}/linea.json')); L['palabras'][l] = json.load(open(f'{B}/linea-{l}.json'))['palabras'][l]; json.dump(L, open(f'{B}/linea.json', 'w'), ensure_ascii=False)
PY
    rm -r "$B/tomas-$l"
  fi
  huella "$v.wav" > "$v.rehecha"; cp "$v.rehecha" "$v.nivelada"
done
