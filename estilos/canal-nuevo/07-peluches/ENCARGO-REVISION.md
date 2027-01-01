# Encargo: revisar y pulir los capítulos de los peluches

Los capítulos están montados sobre la voz definitiva. Miras **todos** los planos de tu tramo con ojos de alguien que no los ha hecho, y arreglas lo que falle. Solo tocas los `caps/capNN.js` de tu tramo. Si el fallo está en un dibujo común (`trajes.js`, `figuras.js`, `feria.js`, `dentro.js`, `casa.js`, `insertos.js`, `luz7.js`, `../motor/*`), no lo toques: rodéalo en tu capítulo y apúntalo al final. Nada de commits ni de subagentes.

## Antes
`ENCARGO-CAPS.md` entero (es el encargo con el que se montaron) · `PLANO.md` («Pistas») · tus capítulos, el anterior y el siguiente, en `../historias/07-peluches-guion.md`. Nivel: `../motor/ejemplos/*.jpg`.

## Cómo se mira
Desde `../motor`, con `HISTORIA=07-peluches` delante y `timeout 110`, **de una en una** (4 núcleos compartidos) y nunca con `| head`:
- `node vista.mjs --planos x NN` · `--hoja <carpeta>/h NN 0-19 2` (20-39, 40-…): dos fotogramas por plano, **mira todas las hojas** · `--mover x NN` · `--barrer x NN` · `--ver <carpeta>/v NN t1 t2` para una duda.
Tus hojas, en `/tmp/claude-0/s/781917167846/scratchpad/pel/rev/capNN/`; borra las tuyas viejas. No vuelvas a abrir una imagen que ya has mirado; junta en un turno lo que no dependa de otra cosa; de los archivos de dibujo, solo cabeceras y lo que busques con grep.

## Qué se busca (por orden)
1. **¿Se entiende sin explicación?** Con la frase que suena, ¿la imagen cuenta eso, y no otra cosa? ¿Se sabe quién es cada uno?
2. **Pistas adelantadas** (`PLANO.md`, «Lo que se mantiene») y **continuidad**: quién está cosido y cuánto, hilos de la boca igual a PUNTADAS, cuello de Iris, tentáculos atados o sueltos, la manta de Nora, el ojo del botón amarillo siempre en el mismo lado, luz y hora; también con el último plano del capítulo de antes y el primero del de después.
3. **Dibujo**: brazos raros o sueltos, manos que no llegan a lo que tocan, caras tapadas, cosas flotando, cortadas o encima de quien no toca, texto cortado o ilegible, zonas vacías, fondos lisos.
4. **Sincronía**: la acción cae en su palabra; lo que se oye se ve; cada puntada que dice la voz se ve entrar.
5. **Ritmo**: 22–26 planos por minuto. Por encima de 27, une o quita los flojos (los repetidos, los que solo rellenan). Menos de 0,95 s, solo en un golpe; entre 5 y 6 s, solo si dentro pasa algo.
6. **Miedo y humor**: el público y los cosidos, quietos de verdad; los ojos de Nico cada 3–4 planos; encuadres casi iguales a menos de 5 planos: cambia uno.
7. **Efectos**: entre 38 y 50 por minuto no se tocan (`--montaje <archivo.json> NN`, `son` ÷ `dur` × 60). Por encima de 52, quita los que no se correspondan con nada que se vea.
8. **Se tiene que ver en un móvil:** un plano oscuro en el que no se distingue quién está o qué hace es un fallo, aunque sea bonito.
9. **Números en pantalla**, solo PUNTADAS, BOCAS, las noches y lo que pide el guion.

Arregla hasta que no quede nada que tú mismo señalarías. Al acabar: `--barrer` limpio, `--mover` sin saltos nuevos, y vuelve a mirar cada plano tocado y sus dos vecinos.

## Dudas ya apuntadas (míralas primero)
- **0 y 8:** son gemelos (`c00_*` ↔ `c08_*`): los encuadres del gancho, iguales en los dos; quien toque uno, que lo diga.
- **1:** 27 planos por minuto; sin volver a mirar: el rótulo «premios» del mapa, las manos que recorren la costura de la espalda, «dame un abrazo». Ahora sí sale la etiqueta PUNTADAS: que no tape ninguna cara.
- **2:** 27 por minuto; 34 s, las bocas rojas de la fila de arriba ya se ven antes de que Gael las señale: si se puede, que queden fuera de cuadro o en sombra hasta entonces; los planos 22–42 sin volver a mirar.
- **3:** plano 20. **4:** planos 8, 9, 44 y 47; 28 por minuto. **5:** planos 22 y 47; 27,5 por minuto.
- **7:** plano 6 (17,0 s), un dibujo de líneas muy oscuro; plano 33. **8:** 28,7 por minuto; 1:30, dos planos de 1 s sin efecto; 0:38, la vista por el botón, el plano más raro.
- **9:** planos 22 y 42. **10:** 42,5 s. **11:** 98,5 s, Gael andando de vuelta: no puede verlo nadie; 106,2 s, el brazo del Guardia tapa media cara. **12:** 58,0 s, el Guardia que se da la vuelta en tres vistas; 97,2 s, la radio.
- **13:** 29 por minuto, demasiado; 88 s, la mano negra sobre pared oscura, y el encuadre movido sin volver a ver.
- **14 y 15:** Tim DESATA los tentáculos de su hermano en el 14 (77 s) y nadie los vuelve a atar: desde ahí van sueltos en los dos capítulos y en el 16. Cámbialo por opción aunque el estado `E` diga otra cosa. **14:** 118,7 s, «que con dos no llega»: una calle vacía con Gael de espaldas; que se lea como imaginado (a tinta o con un borde).
- **15:** 28 por minuto; 92–98,8 s, oscuro, y por la puerta aún se ve al público mirando mientras Gael se mueve: nadie puede verlo (`calle:c15_gente` en `c15_mete`); 69–71 s, el saludo de espaldas.
- **16:** 27,5 por minuto. **17:** plano 50, los dedos del Cazador en la barbilla; plano 25, la zarpa que tapa ojo y boca.
- **18:** planos 52 y 54, en lo negro se adivinan dos párpados cerrados: la voz es la de un viejo y no se ve a nadie; decide si con la frase que suena es miedo o es confusión, y si es confusión quita `c18_parpados`. Las puntadas a oscuras salen blancas: si se puede, el hilo rojo, aunque todo lo demás sea línea.
- **16, 17 y 18:** 58, 70 y 67 efectos por minuto: demasiados; deja los que se corresponden con algo que se ve (bajar a 50–55, sin dejar mudo el clímax). **15:** 58.
- **19 y 20:** 30 planos por minuto en los dos, y son los más tranquilos de la historia: une planos hasta 24–26 y deja respirar las caras. **19:** plano 13, el brazo de Nora tapa la cara. **20:** planos 2 y 3, la lágrima gruesa; 28, 30 y 41, madre e hijo en la mesa con encuadre parecido; 9, el policía de espaldas. El sombrerito de Gael es un bombín liso, sin bolita.
- En cualquiera: `nudoC7` tiene siempre las tazas detrás; `perro` no se sienta ni se tumba.

## Qué devuelves (corto)
Por capítulo: planos y efectos por minuto (antes → después); lo arreglado, una línea por plano; fallos de dibujos comunes (función, qué pasa, en qué plano se ve); lo que no te convence y no has podido arreglar.
