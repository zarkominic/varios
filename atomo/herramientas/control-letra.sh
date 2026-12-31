#!/usr/bin/env bash
# Uso: control-letra.sh <build> [es|en …]   Sílabas de más o comidas en la voz seca, letra a letra (control-letra.py). La primera vez baja los reconocedores.
# Unos 4–7 min por idioma en un vídeo de 45 min. No lo lances junto a ZONOS3.
set -euo pipefail
AQUI=$(cd "$(dirname "$0")" && pwd); B=$(cd "$1" && pwd); shift
H=${ASK_ATOM_VOZ:-$HOME/.cache/ask-atom/voz}/hablante; C=$H/ctc; mkdir -p "$C"
R=https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models
for m in sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12 sherpa-onnx-nemo-fast-conformer-ctc-es-1424 sherpa-onnx-nemo-fast-conformer-ctc-en-24500; do
  [ -d "$C/$m" ] || curl -fsSL "$R/$m.tar.bz2" | tar xj -C "$C"
done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for l in "${@:-es en}"; do for i in $l; do
  for p in 0 1 2 3; do "$H/venv/bin/python" "$AQUI/control-letra.py" "$C" "$B" "$i" $p 4 > "$T/$i$p" & done; wait
  echo "== $i"; sort -n "$T/$i"[0-3]
done; done
