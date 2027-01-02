# Encargo: revisar y pulir los capítulos de la nieve

Los capítulos están montados sobre la voz definitiva. Miras **todos** los planos de tu tramo con ojos de alguien que no los ha hecho, y arreglas lo que falle. Solo tocas los `caps/capNN.js` de tu tramo. Si el fallo está en un dibujo común (`disenos.js`, `gente8.js`, `cabana.js`, `hueco.js`, `fuera.js`, `insertos.js`, `luz8.js`, `../motor/*`), no lo toques: rodéalo en tu capítulo y apúntalo al final. Nada de commits ni de subagentes.

## Antes
`ENCARGO-CAPS.md` entero (es el encargo con el que se montaron) · `PLANO.md` («Pistas») · tus capítulos, el anterior y el siguiente, en `../historias/08-nieve-guion.md`. Nivel: `../motor/ejemplos/*.jpg`.

## Cómo se mira
Desde `../motor`, con `HISTORIA=08-nieve` delante y `timeout 110`, **de una en una** (4 núcleos compartidos) y nunca con `| head`:
- `node vista.mjs --planos x NN` · `--hoja <carpeta>/h NN 0-19 2` (20-39, 40-…): dos fotogramas por plano, **mira todas las hojas** · `--mover x NN` · `--barrer x NN` · `--ver <carpeta>/v NN t1 t2` para una duda.
Tus hojas, en `/tmp/claude-0/s/781917167846/scratchpad/nieve/rev/capNN/`; borra las tuyas viejas. No vuelvas a abrir una imagen que ya has mirado; junta en un turno lo que no dependa de otra cosa; de los archivos de dibujo, solo cabeceras y lo que busques con grep.

## Qué se busca (por orden)
1. **¿Se entiende sin explicación?** Con la frase que suena, ¿la imagen cuenta eso, y no otra cosa? ¿Se sabe quién es cada uno?
2. **Pistas adelantadas** (`PLANO.md`, «Pistas») y **continuidad**: quién sigue en la cabaña, qué lleva puesto, cuántos pasos mide, agujeros del techo, cáscaras en el rincón de Lucas, la pierna entablillada (la izquierda suya), luz y hora; también con el último plano del capítulo de antes y el primero del de después.
3. **Dibujo**: brazos raros o sueltos, manos que no llegan a lo que tocan, caras tapadas, cosas flotando, cortadas o encima de quien no toca, texto cortado o ilegible, zonas vacías, fondos lisos.
4. **Sincronía**: la acción cae en su palabra; lo que se oye se ve.
5. **Ritmo**: 22–26 planos por minuto. Por encima de 27, une o quita los flojos (los repetidos, los que solo rellenan). Menos de 0,95 s, solo en un golpe; entre 5 y 6 s, solo si dentro pasa algo.
6. **Miedo y humor**: lo de arriba se sugiere (nieve que cae, tabla que cede), nunca se enseña; encuadres casi iguales a menos de 5 planos: cambia uno.
7. **Efectos**: entre 38 y 50 por minuto no se tocan (`--montaje <archivo.json> NN`, `son` ÷ `dur` × 60). Por encima de 52, quita los que no se correspondan con nada que se vea.
8. **Se tiene que ver en un móvil:** un plano oscuro en el que no se distingue quién está o qué hace es un fallo, aunque sea bonito.
9. **Números en pantalla**, solo los días, la pared y lo que pide el guion.

Arregla hasta que no quede nada que tú mismo señalarías. Al acabar: `--barrer` limpio, `--mover` sin saltos nuevos, y vuelve a mirar cada plano tocado y sus dos vecinos.

## Dudas ya apuntadas (míralas primero)
- **12, 13 y 14:** 30–32 planos por minuto: demasiado. Une o quita los flojos hasta 24–27. **14:** plano 27 (55,8 s), dura 0,53 s. **18:** plano 36 (82,3 s), dura 0,66 s. Los demás, entre 24 y 27, están bien.
- **0:** 30 por minuto es el gancho: vale, si cada plano se entiende a la primera.
- **Brillo:** el vídeo se ve en un móvil. `node vista.mjs --brillo <archivo.json> NN`: entre 62 y 100 de media en lo oscuro; solo la luz `negra` (18–20) puede bajar, y aun así se tiene que distinguir quién está y qué hace.
- **Manos y abrazos:** en los abrazos, las dos caras a la vista; ningún brazo que no llegue a lo que toca; nada que flote.
- **Solo Lucas echa vaho y tirita dentro de la cabaña**, en todos sus planos. Los de arriba no se ven antes del 14 (recuerdo) ni Rita de cara antes del 16. En la furgoneta son cinco: nunca seis, nunca cuatro.
- **Ropa por días** (`PLANO.md`, «Reparto»): la bufanda de Santi, el gorro de Irene, las orejeras de Olga, la parka de Mateo. Es lo que más se escapa entre capítulos.
- **El número de la pared, las rayas de los días y las mandarinas** (24 · 13 · 9 · 6 · 4) son los mismos que dice la voz.

## Qué devuelves (corto)
Por capítulo: planos y efectos por minuto (antes → después); lo arreglado, una línea por plano; fallos de dibujos comunes (función, qué pasa, en qué plano se ve); lo que no te convence y no has podido arreglar.
