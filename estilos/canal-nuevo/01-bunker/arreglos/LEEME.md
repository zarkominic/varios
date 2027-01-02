# Búnker: tres finales de párrafo con otra voz (29/12/2026)

El usuario oyó que la voz cambiaba dos veces; el reconocedor encontró tres: 3:50 y 24:50 («Señores pasajeros…») y 21:43 («O sea que si
tus paredes son de cemento…», a 212 Hz en vez de 120). Se cambió solo la última oración de esos párrafos por la de otra toma entera de
ZONOS3 (`--seed` 4, 6 y 4: frases 11, 63 y 55), cortando en el silencio, en `voz-es.wav`, `linea.json` y `subtitulos-es.srt`. La imagen
no se volvió a dibujar: las palabras se mueven menos de 0,5 s. `voz-tres-finales.py` es el programa que lo hizo.
**Ojo:** `tiempos.py` rehace `voz-es.wav` desde `voz-es-0.wav`, que sigue con las tomas viejas: si se vuelve a pasar, hay que repetir el arreglo.

De 15 tomas de esos tres párrafos, 8 cambiaban de voz, y siempre en la última oración: es un fallo del modelo en párrafos de unos 25 s.
Desde ahora toda locución pasa `atomo/herramientas/control-voz.sh` antes de montar.
