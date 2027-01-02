# Encargo: revisar y pulir los capítulos con la voz real

Los 18 capítulos están montados y `datos.js` lleva ya los tiempos de la voz de verdad. Cada revisor tiene su tramo: mira **todos** sus planos con ojos de alguien que no los ha hecho, y arregla lo que falle. Solo se tocan `caps/capNN.js` de tu tramo. Si el fallo está en un dibujo común (`figuras.js`, `insertos.js`, `lugares-*.js`, `casa.js`, `../motor/*`), no lo toques: rodéalo en tu capítulo si puedes y apúntalo al final. Nada de commits.

## Antes
`ENCARGO-CAPS.md` (entero: «Lo que se mantiene», tu capítulo, «Lo aprendido» y «Avisos») · `PLANO.md` («Pistas» y la tabla de ropa) · tus capítulos, el anterior y el siguiente en `../historias/04-bunker-2-guion.md`. El primer vídeo ya está hecho: `../motor/ejemplos/*.jpg` es el nivel.

## Cómo se mira
Desde `../motor`, con `HISTORIA=04-bunker-2` delante, de una en una y nunca con `| head`:
- `node vista.mjs --planos x NN` · `--hoja <carpeta>/h NN 0-19 2` (20-39, 40-…): dos fotogramas por plano, **mira todas las hojas** · `--mover x NN` (saltos y planos quietos) · `--barrer x NN` (errores) · `--ver <carpeta>/v NN t1 t2` para una duda.
Tus hojas, en `/tmp/claude-0/s/781917167846/scratchpad/b2/rev/capNN/`. Borra las viejas tuyas cuando no te hagan falta (hay poco disco).

## Qué se busca (por orden)
1. **¿Se entiende sin explicación?** Con la frase que suena, ¿la imagen cuenta eso, y no otra cosa? ¿Se sabe quién es cada uno?
2. **Pistas adelantadas** (`PLANO.md`) y **continuidad**: ropa, tizne, sombrero, mano, luz y hora, quién está falso, número de personas, objetos que aparecen o desaparecen; también con el último plano del capítulo de antes y el primero del de después.
3. **Dibujo**: brazos raros o sueltos, manos que no llegan a lo que tocan, cabezas o caras tapadas, cosas flotando, cortadas o encima de quien no toca, texto cortado o ilegible, zonas vacías, halos.
4. **Sincronía**: la acción cae en su palabra; los golpes que se oyen se ven; nada pasa antes de que se diga (salvo la amenaza del fondo).
5. **Ritmo**: 22–25 planos por minuto. Por encima de 26, quita o une planos flojos (los repetidos, los que solo rellenan). Un plano de menos de 0,95 s solo vale si es un golpe a propósito. Entre 5 y 6 s, solo si dentro pasa algo.
6. **Miedo y humor**: los falsos quietos de verdad (`respira:0`), la sonrisa tarde; su cara cada 3–4 planos. Encuadres casi iguales a menos de 5 planos: cambia uno.
7. **Efectos** (medida corregida): la primera parte lleva 48 por minuto contados con `node vista.mjs --montaje <archivo.json> NN` (campo `son` ÷ `dur` × 60). Entre 38 y 50 está bien y no se toca. Por encima de 52, quita primero `tic`, `golpecito`, `crujido` que no se correspondan con nada que se vea. Cada efecto, a la vez que lo que se ve.
8. **Los números** solo los de contar gente (ARRIBA/ABAJO), los días, la hora en un reloj y lo que el guion pide.

Arregla hasta que no te quede nada que tú mismo señalarías. Al acabar: `--barrer` limpio, `--mover` sin saltos nuevos, y vuelve a mirar cada plano tocado y sus dos vecinos.

## Qué devuelves (corto)
Por capítulo: planos y efectos por minuto (antes → después); lo arreglado, una línea por plano; fallos de dibujos comunes (función, qué pasa, en qué plano se ve); lo que no te convence y no has podido arreglar.
