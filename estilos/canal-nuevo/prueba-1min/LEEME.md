# El minuto de muestra (28/12/2026)

Pedido por el usuario: «haz 1 min oara evaluar tido». Es el primer minuto de verdad de `../historias/01-bunker-para-uno.md`, hasta «y el sombrero no
aparece» (se queda fuera la frase del capitán en la escotilla: con ella son unos 80 s). 61,4 s, 38 planos, 24 fps, 1080p.

- `minuto.html` + `minuto.js`: los planos, cada uno con su segundo (`T1.json` y los tiempos de palabra), su escena y su cámara (x, y, ancho).
- `escenas-dia1.js`: cocina, jardín (`est` = estación, `reves` = visto desde el lado del vecino), sirena, páginas del diario con fotos pegadas.
  `escenas-bunker.js`: las tres de la prueba de 15 s. `adultos.js`: el capitán, ahora también corre, grita y se quita la gorra.
- Sonido: `voz.sh` (ZONOS3, Rodrigo, una toma por párrafo), `son/` (música con `banda.cjs`, instrumentos grabados; efectos con `efectos.cjs`), `mez.py`
  (golpes, sirena y fondo grave) y `montar.sh` (mezcla G del canal, −14 LUFS). `srt.py`: subtítulos en español y en inglés.
- Para usarlo: `npm i roughjs @fontsource/caveat`, `export NODE_PATH=$(npm root -g)` y ajustar las rutas de los `.sh`.

## Escala

- Cocina: 407 px = 1 m (el capitán, a 2,33). Jardín: 349 px = 1 m (el capitán, a 2; con la valla de 1,8 m tiene que subirse a los sacos).
- Tostadora 34 cm; radio 51 cm; encimera 98 cm; escotilla 1,1 m de ancho.

## Lo que falta antes del vídeo entero

- El capitán solo está dibujado de frente: corre y grita mirando a cámara. Para 40 minutos hacen falta el perfil y la espalda.
- Medido: 38 planos en 61 s (la referencia, 35 en su primer minuto); −14,0 LUFS y pico de −2,2 dB; 25 subtítulos por idioma.
