# Canal nuevo: tres estilos de arte (28/12/2026)

1. `opcion-1-papel-recortado.jpg`: `node cap.mjs` (`escena.mjs`).
2. `opcion-2-diario-a-mano.jpg`: `node cap2.mjs diario:general diario:cerca` (`diario.html`, roughjs y Caveat).
3. `opcion-3-maqueta-3d.jpg`: `node cap2.mjs maqueta:general maqueta:cerca` (`maqueta.html`, three.js).

Antes: `npm i roughjs three @fontsource/caveat` en esta carpeta y `export NODE_PATH=$(npm root -g)`.
`descartadas/`: la primera tanda, con la misma escena y los mismos colores que la 1 (el usuario pidió que fueran distintas).

## Opciones 4 y 5 (28/12/2026): el mismo reparto adulto con dos acabados

El usuario pidió dos más, «sinole pero divertido», con «de base el diario a mano» o el avión con «los personajes mas unicos», y cuerpos
«regirdetes» con pies y manos cortos. La primera versión (`descartadas/avion-infantil.jpg`, `cuaderno-infantil.jpg`) la rechazó: «Se ven muy
infantiles». Lo que la hacía infantil eran la cabeza grande, los ojos enormes y los colores de caramelo, no lo regordete. Se conservó el
cuerpo gordo y se cambió lo demás: cabeza pequeña, ojos con párpado y ojeras, nariz grande, barba, ropa sucia, sombra y colores apagados.

- `adultos.js`: el reparto (capitán, abuela, Milo, mecánica, «tú») y el pintor con dos acabados, `color` y `tinta`.
- `noche.html` (opción 4) y `noche.html?tinta` (opción 5): general y cerca; `cuadro(t, general|cerca)` da cualquier instante.
- `cap3.mjs` (capturas: `noche:general`, `noche+tinta:cerca`) y `clip2.mjs` (muestras en movimiento). Necesitan `roughjs` y `@fontsource/caveat`.
- Medido con tres capturas a la vez: 0,7 s por imagen en color y 1 s en tinta.
