# Prueba de 15 segundos: diario + Noche (28/12/2026)

Estilo elegido por el usuario: «Noche y diario pero habria que ver como queda en algo de 15 zegundos». Personajes: «deja solo a uno o creas uno
dependiendo de la historia». Después: «Valida proporciones, y el personaje que sea el capitan». La escena es la entrada de `../historias/01-bunker-para-uno.md`.

- `bunker.html`: las tres escenas (`jardin`, `mesa`, `pared`) y `prueba(t, T)`, la línea de tiempo: el diario se dibuja solo, la luz de la
  lámpara lo llena de color, la mesa, los golpes, la pared en corte. `adultos.js` trae el reparto con siluetas distintas y el trazo que se dibuja.
- `T.json`: los segundos de cada momento, sacados de la voz. `cap4.mjs` (capturas sueltas) y `clip4.mjs` (vídeo por partes).
- `voz.sh` y `pal.py`: tres tomas de ZONOS3 y los tiempos de cada palabra. `mez.py`: golpes, fondo grave y mezcla con la voz.
- Para usarlo: `npm i roughjs @fontsource/caveat` en esta carpeta, `export NODE_PATH=$(npm root -g)` y ajustar las rutas de `voz.sh`.

## Escala (vale para todas las escenas del canal)

- Plano general: 104 px = 1 m. El búnker va a 149 px = 1 m dentro de un grupo al 70 %.
- El capitán mide 1,72 m con la gorra: tres cabezas de alto, no 2,7. Tronco un 16 % más estrecho y piernas más largas que en el reparto.
- Techo a 2,2 m; muro de 24 cm; 90 cm de tierra encima; pozo de 85 cm; peldaños cada 30 cm; catre de 2 m; mesa de 72 cm; latas de 12 cm.
- Casas: puerta de 2 m, y se salen del cuadro. Valla de 1,8 m.
- Primer plano (`mesa`): la lata mide 7,5 cm de ancho y la mano, 1,4 latas. Muro en corte (`pared`): 750 px = 1 m.
