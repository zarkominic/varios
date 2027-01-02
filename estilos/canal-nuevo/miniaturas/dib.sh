#!/usr/bin/env bash
# Pinta las miniaturas: bash dib.sh <carpeta> [t…] (0 español, 1 inglés, 2 sin texto)
S=$(realpath "$1"); shift; T="${*:-0 1}"; cd "$(dirname "$0")/../motor"
printf '%s\n' ${SOLO:-bunker zombis hotel bunker2 cine} | xargs -P 4 -I{} sh -c "HISTORIA={} PAG=../miniaturas/dib.html node vista.mjs --ver $S/{} x $T"
