#!/usr/bin/env bash
# Uso: [PRINCIPAL=en|es] [PYTHON=<python con numpy, scipy y soundfile>] herramientas/montar-largo.sh <carpeta_linea> <salida_sin_extension>
# Monta un vídeo largo de dos idiomas a partir de render-escenas.mjs y preparar_largo.py.
# PRINCIPAL (inglés por defecto) es el idioma original del vídeo; el otro va como pista aparte:
#   <salida>.mp4          vídeo 1920x1080 con la voz del idioma principal + música que baja sola
#   <salida>-<otro>.mp3   pista del otro idioma con la misma música, para añadirla en YouTube Studio
#                         (MP3 a 320 kbps: YouTube admite MP3, WAV y FLAC como pista de audio)
#   <salida>-es.srt / -en.srt   subtítulos
# Si existe <carpeta_linea>/efectos.wav (herramientas/efectos.cjs), los efectos de sonido se suman a las dos pistas
# sin pasar por el compresor: ya van por debajo de la voz.
# El sonido (desde el 54, la G; ver más abajo y sonido_g.py) lo dice linea.json ('sonido', que escribe
# locutar_frases.py); SONIDO=G|B lo fuerza. SOLO_AUDIO=1 no toca la imagen: en lugar del mp4 deja
# <salida>-<principal>.m4a con el mismo audio (para comprobar el sonido sin fotogramas ni x264).
set -euo pipefail
cd "$(dirname "$0")/.."
D=$1
SALIDA=$2
PRINCIPAL=${PRINCIPAL:-en}
case $PRINCIPAL in
  en) OTRO=es ;;
  es) OTRO=en ;;
  *) echo "PRINCIPAL tiene que ser en o es" >&2; exit 1 ;;
esac
iso() { [ "$1" = en ] && echo eng || echo spa; }
SONIDO=$("${PYTHON:-python3}" herramientas/sonido_g.py linea "$D/linea.json")
SOLO_AUDIO=${SOLO_AUDIO:-}
# ffmpeg se para en el primer hueco de la secuencia: antes de montar, deben estar todos los fotogramas.
if [ -z "$SOLO_AUDIO" ]; then
FALTAN=$("${PYTHON:-python3}" -c "import json,os,sys; d=sys.argv[1]; n=json.load(open(d+'/linea.json'))['fotogramas']; print(sum(not os.path.exists(f'{d}/fotos/{i:05d}.jpg') for i in range(n)))" "$D")
[ "$FALTAN" = 0 ] || { echo "Faltan $FALTAN fotogramas en $D/fotos: renderiza con --faltan" >&2; exit 1; }
fi
[ -f "$D/musica.wav" ] || "${PYTHON:-python3}" herramientas/musica.py "$D/linea.json" "$D/musica.wav"
# Las dos voces se llevan al mismo nivel de habla (−19 dB RMS, la mediana de los tramos de 0,4 s con voz) antes de mezclar:
# Kokoro en español sale unos 5 dB más bajo y, sin esto, el loudnorm final subía la música y los efectos con ella.
# El pico real se pide a −2 dB (TP_MAX): a −1,5 el AAC del mp4 lo subía hasta −0,5 y el control fallaba (el 15).
# Antes de loudnorm, un limitador a −6 dBFS recorta solo los picos sueltos (consonantes, golpes): con la música más baja
# (29/10/2026) la mezcla tenía más picos sobre su nivel y loudnorm se quedaba en −14,7 LUFS (el 16); con él, −14,0.
nivel_voz() {
  "${PYTHON:-python3}" -c "import sys,numpy as np,soundfile as sf
v,sr=sf.read(sys.argv[1]); v=v if v.ndim==1 else v[:,0]; w=int(.4*sr)
r=[20*np.log10(np.sqrt(np.mean(v[i:i+w]**2))+1e-12) for i in range(0,len(v)-w,w)]
print(round(-19-np.median([x for x in r if x>-40]),2))" "$1"
}
# La música de banda.cjs (desde el episodio 10) ya sale a su nivel: entra sin el 0,2 y con un compresor más suave.
# Desde el 29/10/2026 la voz la aparta más (umbral 0,05 y razón 3; antes 0,08 y 2): en el 15 la voz quedaba solo 7 dB por
# encima de la música al hablar, y un 10 % del tiempo por debajo. Ahora, 13,9 dB de mediana, y en las pausas vuelve a −22 LUFS.
MUS="volume=0.2[mus];[mus][llave]sidechaincompress=threshold=0.02:ratio=10:attack=20:release=400"
# El 30/10/2026, con el 16 terminado: «la música sigue estando alta, molesta escuchar al narrador». Medido en el 16: al
# hablar, la voz quedaba 14,1 dB por encima (p10 3,2). Ahora la música baja 2 dB, deja hueco a la voz (−5 dB en 2,5 kHz)
# y la voz la aparta mucho más (umbral 0,03, razón 6): 23,1 dB de mediana (p10 10,9) y −27 LUFS en las pausas.
# Y el 30/10, otra vez: «la música aún molesta y los sfx están muy fuertes». Con cuatro muestras del 16, el usuario eligió
# la «B»: la música 9 dB más baja que su nivel de banda.cjs y casi desaparece bajo la voz (umbral 0,02, razón 10); los
# efectos, 6 dB más bajos y también apartados por la voz (umbral 0,05, razón 3). Es el estándar desde el 16.
# desde el 45 (el usuario, 21/11/2026, de oído, con muestras en inglés y en español: «la música está muy baja mientras
# habla Atom; cuando hay silencio está bien»): ratio 2,5 en vez de 10, la música +3,7 dB bajo la voz y los silencios igual
[ -f "$D/musica-banda.json" ] && MUS="equalizer=f=2500:t=q:w=0.8:g=-5,volume=-9dB[mus];[mus][llave]sidechaincompress=threshold=0.02:ratio=2.5:attack=15:release=700"
EFXF="volume=-6dB[efx0];[efx0][llave2]sidechaincompress=threshold=0.05:ratio=3:attack=10:release=300"
EFX=()
[ -f "$D/efectos.wav" ] && EFX=(-i "$D/efectos.wav")
mezcla() { # $1: ganancia de la voz en dB. La entrada 1 es la voz: la música baja cuando habla; la 3, si está, son los efectos
  local suma="[voz][fondo]amix=inputs=2" llaves="asplit=2[voz][llave]"
  [ ${#EFX[@]} -gt 0 ] && suma="[3:a]aresample=48000,$EFXF[efx];[voz][fondo][efx]amix=inputs=3" && llaves="asplit=3[voz][llave][llave2]"
  echo "[1:a]aresample=48000,aformat=sample_fmts=flt,volume=${1}dB,pan=stereo|c0=c0|c1=c0,$llaves;[2:a]$MUS[fondo];$suma:duration=first:normalize=0,alimiter=limit=0.5:attack=5:release=50:level=false,loudnorm=I=-14:TP=${TP_MAX:--2}:LRA=11[a]"
}
# La G (canon desde el 54; el usuario, 13/12/2026, de oído entre siete muestras del 53, la A de hoy y de la B a la G:
# «Déjala para siguientes»). Se quejó de la pista española del 53: «para, arranca», «parece que se acerca al micro, como
# que se acopla por volumen». Era el loudnorm de una pasada: sube y baja la mezcla entera según la voz. En la G:
#   - la música a −7,7 dB (antes −9) y su compresor con release 2000 (antes 700): vuelve despacio en las pausas;
#   - el mismo alimiter (0,5, a 192 kHz como en el grafo de siempre, donde ffmpeg lo sube solo por el loudnorm de detrás;
#     aquí no hay loudnorm detrás y se pone a mano);
#   - el final lineal (sonido_g.py final): loudnorm en dos pasadas sobre la pista entera, una ganancia constante.
# En el 53 [Seguro]: +2,86/+2,87 dB constantes, −14,0 LUFS, −3,1 dBTP el mp3 y −2,5 el AAC, LRA 6,3/2,6.
# Las dos pistas igual. Los efectos, como siempre (EFXF).
MUS_G="equalizer=f=2500:t=q:w=0.8:g=-5,volume=-7.7dB[mus];[mus][llave]sidechaincompress=threshold=0.02:ratio=2.5:attack=15:release=2000"
LIM_G="aresample=192000,alimiter=limit=0.5:attack=5:release=50:level=false,aresample=48000"
mezcla_g() { # $1: ganancia de la voz en dB. Entradas como en mezcla(): 1 la voz, 2 la música, 3 los efectos
  echo "[1:a]aresample=48000,aformat=sample_fmts=flt,volume=${1}dB,pan=stereo|c0=c0|c1=c0,asplit=3[voz][llave][llave2];[2:a]$MUS_G[fondo];[3:a]aresample=48000,$EFXF[efx];[voz][fondo][efx]amix=inputs=3:duration=first:normalize=0,$LIM_G[a]"
}
if [ "$SONIDO" = G ]; then
  [ -f "$D/musica-banda.json" ] && [ ${#EFX[@]} -gt 0 ] || { echo "La G necesita musica-banda.json y efectos.wav en $D" >&2; exit 1; }
  T=$(mktemp -d "$(dirname "$SALIDA")/montar-g.XXXXXX"); trap 'rm -rf "$T"' EXIT
  final_g() { # $1 idioma: premezcla de la pista entera y final lineal → $T/fin-$1.wav (informe en $D/final-$1.json)
    ffmpeg -y -loglevel error -f lavfi -i anullsrc -i "$D/voz-$1.wav" -i "$D/musica.wav" "${EFX[@]}" \
      -filter_complex "$(mezcla_g "$(nivel_voz "$D/voz-$1.wav")")" -map "[a]" -c:a pcm_f32le "$T/pre-$1.wav"
    "${PYTHON:-python3}" herramientas/sonido_g.py final "$T/pre-$1.wav" "$T/fin-$1.wav" --tp "${TP_MAX:--2}" --informe "$D/final-$1.json"
    rm -f "$T/pre-$1.wav"
  }
  final_g "$PRINCIPAL"
  if [ -n "$SOLO_AUDIO" ]; then
    # El AAC a 192k puede pasarse del techo en una consonante aunque el wav no lo haga (disfraz, 01/01/2027: wav −3,1, AAC −0,6):
    # se mide, y si se pasa se codifica con más bits, que se pega más al wav. La mezcla no cambia.
    for br in 192k 256k 320k; do
      ffmpeg -y -loglevel error -i "$T/fin-$PRINCIPAL.wav" -c:a aac -b:a $br -ar 48000 -metadata:s:a:0 language=$(iso $PRINCIPAL) \
        -movflags +faststart "$SALIDA-$PRINCIPAL.m4a"
      "${PYTHON:-python3}" -c "import sys; sys.path.insert(0, 'herramientas'); from sonido_g import medir; t = medir(sys.argv[1])[1]; print('  AAC', sys.argv[2], 'pico', t); sys.exit(float(t) > -2)" "$SALIDA-$PRINCIPAL.m4a" $br && break
    done
    [ -n "${SOLO_PRINCIPAL:-}" ] && { echo "solo la pista $PRINCIPAL"; exit 0; }
  else
    ffmpeg -y -loglevel error -framerate 30 -i "$D/fotos/%05d.jpg" -i "$T/fin-$PRINCIPAL.wav" -map 0:v -map 1:a \
      -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -profile:v high -r 30 \
      -c:a aac -b:a 192k -ar 48000 -metadata:s:a:0 language=$(iso $PRINCIPAL) -movflags +faststart -shortest "$SALIDA.mp4"
  fi
  rm -f "$T/fin-$PRINCIPAL.wav"
  final_g "$OTRO"
  ffmpeg -y -loglevel error -i "$T/fin-$OTRO.wav" -c:a libmp3lame -b:a 320k -ar 48000 -metadata language=$(iso $OTRO) "$SALIDA-$OTRO.mp3"
  rm -f "$T/fin-$OTRO.wav"
  for f in "$([ -n "$SOLO_AUDIO" ] && echo "$SALIDA-$PRINCIPAL.m4a" || echo "$SALIDA.mp4")" "$SALIDA-$OTRO.mp3"; do
    echo "  $(basename "$f"): $("${PYTHON:-python3}" -c "import sys; sys.path.insert(0, 'herramientas'); from sonido_g import medir; I, TP, L = medir(sys.argv[1]); print(f'{I} LUFS, pico real {TP} dBTP, LRA {L}')" "$f")"
  done
elif [ -n "$SOLO_AUDIO" ]; then
  ffmpeg -y -loglevel error -f lavfi -i anullsrc -i "$D/voz-$PRINCIPAL.wav" -i "$D/musica.wav" ${EFX[@]+"${EFX[@]}"} \
    -filter_complex "$(mezcla "$(nivel_voz "$D/voz-$PRINCIPAL.wav")")" -map "[a]" \
    -c:a aac -b:a 192k -ar 48000 -metadata:s:a:0 language=$(iso $PRINCIPAL) -movflags +faststart "$SALIDA-$PRINCIPAL.m4a"
else
ffmpeg -y -loglevel error -framerate 30 -i "$D/fotos/%05d.jpg" -i "$D/voz-$PRINCIPAL.wav" -i "$D/musica.wav" ${EFX[@]+"${EFX[@]}"} \
  -filter_complex "$(mezcla "$(nivel_voz "$D/voz-$PRINCIPAL.wav")")" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -profile:v high -r 30 \
  -c:a aac -b:a 192k -ar 48000 -metadata:s:a:0 language=$(iso $PRINCIPAL) -movflags +faststart -shortest "$SALIDA.mp4"
fi
if [ "$SONIDO" != G ]; then
ffmpeg -y -loglevel error -f lavfi -i anullsrc -i "$D/voz-$OTRO.wav" -i "$D/musica.wav" ${EFX[@]+"${EFX[@]}"} \
  -filter_complex "$(mezcla "$(nivel_voz "$D/voz-$OTRO.wav")")" -map "[a]" -c:a libmp3lame -b:a 320k -ar 48000 -metadata language=$(iso $OTRO) "$SALIDA-$OTRO.mp3"
fi
cp "$D/subtitulos-es.srt" "$SALIDA-es.srt"
cp "$D/subtitulos-en.srt" "$SALIDA-en.srt"
echo "Hecho ($SONIDO): $([ -n "$SOLO_AUDIO" ] && echo "$SALIDA-$PRINCIPAL.m4a" || echo "$SALIDA.mp4") ($PRINCIPAL), $SALIDA-$OTRO.mp3 y subtítulos"
