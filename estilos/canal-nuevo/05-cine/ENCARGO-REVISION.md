# Encargo: revisar y pulir los capítulos con la voz real

Los 21 capítulos (del 0 al 20) están montados y `datos.js` lleva ya los tiempos de la voz de verdad. Cada revisor tiene su tramo: mira **todos** sus planos con ojos de alguien que no los ha hecho, y arregla lo que falle. Solo se tocan `caps/capNN.js` de tu tramo. Si el fallo está en un dibujo común (`cine.js`, `figuras.js`, `insertos.js`, `lugares-*.js`, `pantalla.js`, `casa.js`, `../motor/*`), no lo toques: rodéalo en tu capítulo si puedes y apúntalo al final. Nada de commits.

## Antes
`ENCARGO-CAPS.md` (entero: «Lo que se mantiene», tu capítulo, «Lo aprendido» y «Avisos») · `PLANO.md` («Pistas» y la tabla de ropa) · tus capítulos, el anterior y el siguiente en `../historias/05-cine-guion.md`. El primer vídeo ya está hecho: `../motor/ejemplos/*.jpg` es el nivel.

## Cómo se mira
Desde `../motor`, con `HISTORIA=05-cine` delante, de una en una y nunca con `| head`:
- `node vista.mjs --planos x NN` · `--hoja <carpeta>/h NN 0-19 2` (20-39, 40-…): dos fotogramas por plano, **mira todas las hojas** · `--mover x NN` (saltos y planos quietos) · `--barrer x NN` (errores) · `--ver <carpeta>/v NN t1 t2` para una duda.
Tus hojas, en `/tmp/claude-0/s/781917167846/scratchpad/cine/rev/capNN/`. Borra las viejas tuyas cuando no te hagan falta (hay poco disco).

## Qué se busca (por orden)
1. **¿Se entiende sin explicación?** Con la frase que suena, ¿la imagen cuenta eso, y no otra cosa? ¿Se sabe quién es cada uno?
2. **Pistas adelantadas** (`PLANO.md`) y **continuidad**: ropa, descalzos o no, vendaje y cicatriz, luz y hora del reloj, número de personas y de velas, las filas que ya se quitaron, objetos que aparecen o desaparecen; también con el último plano del capítulo de antes y el primero del de después.
3. **Dibujo**: brazos raros o sueltos, manos que no llegan a lo que tocan, cabezas o caras tapadas, cosas flotando, cortadas o encima de quien no toca, texto cortado o ilegible, zonas vacías, halos.
4. **Sincronía**: la acción cae en su palabra; los golpes que se oyen se ven; nada pasa antes de que se diga (salvo la amenaza del fondo).
5. **Ritmo**: 22–25 planos por minuto. Por encima de 26, quita o une planos flojos (los repetidos, los que solo rellenan). Un plano de menos de 0,95 s solo vale si es un golpe a propósito. Entre 5 y 6 s, solo si dentro pasa algo.
6. **Miedo y humor**: los de fuera, quietos de verdad; la cara de Dani cada 3–4 planos; nada que subraye a Hugo antes del 13. Encuadres casi iguales a menos de 5 planos: cambia uno.
7. **Efectos** (medida corregida): la primera parte lleva 48 por minuto contados con `node vista.mjs --montaje <archivo.json> NN` (campo `son` ÷ `dur` × 60). Entre 38 y 50 está bien y no se toca. Por encima de 52, quita primero `tic`, `golpecito`, `crujido` que no se correspondan con nada que se vea. Cada efecto, a la vez que lo que se ve.
8. **Los números** solo los de contar gente (DENTRO/VELAS), los días, la hora en un reloj y lo que el guion pide.

Arregla hasta que no te quede nada que tú mismo señalarías. Al acabar: `--barrer` limpio, `--mover` sin saltos nuevos, y vuelve a mirar cada plano tocado y sus dos vecinos.

## Lo propio de esta historia
- **Película y verdad:** el mismo gesto, el mismo encuadre reconocible. Quien mira tiene que decir «esto ya lo he visto» sin que se lo digan.
- **Hugo:** boca cerrada y ojos abiertos hasta el 13. No come, no parpadea, no sale en ninguna película ni en la foto. Comprueba cada plano en que sale: una sonrisa con dientes o un parpadeo antes del 13 es un fallo.
- **Se tiene que ver en un móvil:** un plano de vela en el que no se distingue quién está o qué hace es un fallo, aunque sea bonito. El negro de líneas, igual.
- **Fondos planos:** una cara sobre un color liso, sin sala detrás, se ve vacía. Que se vea algo del sitio.
- **Butacas repetidas:** dos con el mismo número a la vista (la 37 de Teo) es un fallo.

## La miniatura tiene que ser verdad
La portada (`../miniaturas/base-cine.jpg`) enseña, en la pantalla del cine, a Dani sentado con su vela y tres altos inclinados sobre su butaca. Quien revise el 9 mete un plano de 1,5–3 s que lo cumpla, como lo que Dani teme ver (en la frase que hable de su miedo o de su cama, sin contradecir la norma: que se lea como imaginado, con el borde de la pantalla, blanco y negro). Quien revise el 0 mira si cabe otro.

## Dudas ya apuntadas (míralas primero)
- **0:** plano 7, el corte del cine queda diminuto y oscuro (acercarlo a la tienda); plano 18, los meñiques doblados parecen rotos: que se cierren un poco todos los dedos o ninguno (igual en `PELI/VERDAD.manos`).
- **1:** 41,9 s Alma con la barbilla en la mano · 85,4 s los altos en la orilla, que no adelanten nada · 104,9 s el corte del edificio, oscuro.
- **2:** el rótulo «LA SALA» · 94–98 y 112–118 s, la película a cuadro completo casi sepia frente a la sala verde.
- **3:** planos 29 y 30, muy cortos. **4:** plano 15 (niños), 52 (muy corto), la luz del teléfono apaga el mostaza. **5:** plano 26 (manos en alto), 34 (muy oscuro).
- **6:** el corte del edificio de noche, muy oscuro. **7:** la mano de Bruno y el mechero; la butaca 37 repetida al fondo. **8:** la palma de Bruno, demasiado clara; hacia dónde miran los altos frente al corte que sigue; los rótulos TRÍPODE y A MANO.
- **10:** plano 47 (la palma de Noa); quién enciende la vela si todos van de la mano. **11:** planos 5, 33 y 35, muy justos.
- **16–17:** demasiados planos; la mano grande con la manga, casi sin fondo; la vela que rueda, pequeña; por dónde corre Bruno.
- **12:** 44,9 s Bruno parece flotar. **13:** plano 45 (87–92 s), la hoja «sube solo» corta la tensión en el peor sitio: que se vea la butaca de verdad, subiendo despacio y sin ruido; plano 47, la butaca es la 12 y la de Hugo es la 159; planos 4 y 15, la mano de Dani con la pizza, rara. **14:** 10,2 s el corte, muy oscuro; 103,8 s un salto en `PELI.patas`; varios planos de 1 s.
- **15:** 57 s la negrura que se ríe (en movimiento); 103,6 s la mano tapa la llama. **18:** 106,8 s el ojo que se llena de agua; el final a oscuras, corto. **15 y 18** van a 28–29 planos por minuto: demasiado.
- **19:** plano 47 (las manos parecen un apretón), 54 (el abrazo). **20:** planos 17–20, lentos.

## Qué devuelves (corto)
Por capítulo: planos y efectos por minuto (antes → después); lo arreglado, una línea por plano; fallos de dibujos comunes (función, qué pasa, en qué plano se ve); lo que no te convence y no has podido arreglar.

## Apaños que ya sobran (los dibujos están arreglados)
- **1:** línea 6, el degradado negro sobre la ventana de la taquilla (ahora oscurece de más: quítalo) y línea 131 (Dani puede volver de `post` a `gente`). **4:** línea 35 `barric:0`; línea 76 `y:1700,s:4.4,manoY:830`. **9:** 82–84, el párpado pintado: usa `guino:1|2`. **10:** `c10_tapa`. **18:** los clics dentro del almacén pueden verse con `encendC5({fondo:'almacen'})`.
- `amb` por encima de 1 en `corteA` no hace nada: para aclarar un sitio, `lam`.
- **17:** `c17_frio` es nueva (blanco frío) y `PU` lleva `muro:'papel'` hasta que se descubre el ladrillo: mira que en «Pero este cine tiene dos» sí salga el ladrillo.
