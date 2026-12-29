#!/usr/bin/env bash
# ¿Cambia de voz el narrador? Mira oración por oración si la voz se parece a la voz media de su propia pista (reconocedor de
# hablantes WeSpeaker ResNet34, libre, en CPU). Whisper solo comprueba las palabras: en el búnker del canal nuevo tres finales de
# párrafo salieron con otra voz (0,30–0,47; lo normal es 0,85) y lo oyó el usuario (29/12/2026).
#   bash atomo/herramientas/control-voz.sh <carpeta build> [es en]      (lee voz-<idioma>.wav y linea.json; sale con 1 si hay alguna)
set -euo pipefail
C=$HOME/.cache/ask-atom/voz/hablante; H=$(cd "$(dirname "$0")" && pwd); M=wespeaker_en_voxceleb_resnet34_LM.onnx
if [ ! -f "$C/.lista" ]; then
  mkdir -p "$C"; python3 -m venv "$C/venv"; "$C/venv/bin/pip" -q install --disable-pip-version-check sherpa-onnx numpy soundfile scipy >&2
  curl -fsSL -o "$C/$M" "https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-recongition-models/$M"; touch "$C/.lista"
fi
B=$1; shift; [ $# -gt 0 ] || set -- es en
MAL=0; P=(); for l in "$@"; do "$C/venv/bin/python" "$H/control-voz.py" "$C/$M" "$B" "$l" & P+=($!); done; for p in "${P[@]}"; do wait "$p" || MAL=1; done; exit $MAL
