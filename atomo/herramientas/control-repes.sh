#!/usr/bin/env bash
# ¿La voz repite una sílaba o se le cuela algo que no está en el texto? Whisper lo limpia: en el cine del canal nuevo sonaba «sigue esperando… ando» (3:16),
# el control de palabras lo dio por bueno y lo oyó el usuario ya publicado (31/12/2026). Este usa reconocedores CTC de NVIDIA NeMo (libres, en CPU), que
# escriben lo que suena, y lo casa letra a letra con el texto.
#   bash atomo/herramientas/control-repes.sh <carpeta build> [es en]      (lee voz-<idioma>.wav y linea.json; sale con 1 si algo suena repetido)
set -euo pipefail
C=$HOME/.cache/ask-atom/voz/hablante; H=$(cd "$(dirname "$0")" && pwd)
[ -f "$C/.lista" ] || bash "$H/control-voz.sh" "$1" > /dev/null || true
mkdir -p "$C/ctc"; for n in es-1424 en-24500; do N=sherpa-onnx-nemo-fast-conformer-ctc-$n
  [ -f "$C/ctc/$N/tokens.txt" ] || curl -fsSL "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$N.tar.bz2" | tar xj -C "$C/ctc"; done
B=$1; shift; [ $# -gt 0 ] || set -- es en
MAL=0; P=(); for l in "$@"; do "$C/venv/bin/python" "$H/control-repes.py" "$C/ctc" "$B" "$l" & P+=($!); done; for p in "${P[@]}"; do wait "$p" || MAL=1; done; exit $MAL
