# Nieve: reparto, sitios y encargos de dibujo

Historia 8 del canal. Mismo motor y mismo nivel (`../motor/GUIA.md`, `../motor/ejemplos/*.jpg`). El guion: `../historias/08-nieve-guion.md` (**léelo entero antes de dibujar**: sin los dos giros no se entiende qué se dibuja).
**Nada de editar `../motor/` ni las otras historias.** `index.html` carga detrás del motor, en este orden: `../07-peluches/figuras.js` (sus piezas), `disenos.js` (el reparto, **aprobado por el usuario: no se cambia**), `luz8.js`, `gente8.js` (los personajes nuevos), `cabana.js`, `hueco.js`, `fuera.js`, `insertos.js`, `historia.js`. Cada agente escribe solo su archivo y su hoja de prueba `pr-<archivo>.html`. Un solo bloque `{ … }` por archivo; de `window` cuelga solo lo que se usa fuera, todo acabado en `8`. La cabecera de cada archivo lleva, función por función, opciones y coordenadas (suelo, caras, manos, agujeros del techo, luz): es lo único que van a leer quienes montan.

**Tono: terror de encierro con humor seco, y cariño por los seis.** Da miedo lo que se oye encima, la cabaña que encoge y la educación de las voces. Nada de sangre, cuerpos ni nada morboso. **Los de arriba NO se ven nunca antes del 21: son solo voces** (norma del usuario): un nombre escrito a mano que sale de lo oscuro, nieve que cae del techo, una sombra de pisada en las tablas; nada de siluetas. Se ve en un móvil: lo importante, dentro de la luz, grande y con contorno.

**La pierna entablillada de Lucas es la IZQUIERDA (la suya), como dice el guion** (de frente, la que queda a la derecha de la pantalla: así está ya en `disenos.js`).

**Luz: se mide.** Las noches del vídeo anterior salieron a la mitad de luz que las del cine y en un móvil no se veían. Luz media de un plano, 0–255: entre 62 y 100 en lo oscuro (`node vista.mjs --brillo`); solo `negra` puede bajar.

**Escala:** 300 unidades = 1,72 m (`s` 2.33 = 407 px por metro).

## LA CLAVE: la cabaña es el hueco, pieza por pieza
Todo lo que hay en la cabaña tiene su verdad en el hueco, **en el mismo sitio del cuadro y con la misma silueta**, para poder fundir de uno a otro en el 14 (`verdad:0–1`) y para que quien lo vuelva a ver lo encuentre:
| En la cabaña | En el hueco |
|---|---|
| vigas del techo | ramas gordas del pino doblado |
| tablas del techo y paredes | corteza, y nieve apretada entre rama y rama |
| ventana con el cristal rajado en estrella | cristal trasero de la furgoneta, la misma raja |
| puerta corredera que abre un palmo | puerta corredera de la furgoneta, su tirador de plástico y la pegatina de la gasolinera (**el tirador ya está en la cabaña, sin subrayar**) |
| estufa con brasas que laten | luz naranja de emergencia, que parpadea al mismo ritmo (`late8(t)`: 1,4 s por latido) |
| mesa coja | asiento volcado |
| estante | bandeja de detrás de los asientos |

La cabaña **encoge**: `pasos` 10 (D1) · 8 (D4) · 5 (D7) · `sentado` (D9) · `tumbado` (D10–12): vigas más curvas y bajas, ramitas verdes que brotan de las juntas (0 → 1), paredes más cerca.

## Las luces (`luz8.js`)
`brasa` (D1–D5: naranja que late; el resto, azul oscuro legible) · `gris` (estufa apagada, D5–D8: hilos de luz fría por los agujeros) · `hueco` (D8 en adelante: azul nieve, con la claridad que atraviesa la nieve de día) · `radio` (luz verde pequeña sobre una cara) · `faros` (17: los veinte segundos, blanco y azul, todo se ve) · `negra` (18–20: casi nada, contornos; lo importante, siempre legible) · `dia`, `tarde`, `noche`, `tormenta` para fuera · `hospital` (blanco cálido de día, penumbra de noche). `haces8(D,agujeros,k)`: los hilos de luz y de nieve que bajan por los agujeros.

## Estado (`E`, `historia.js`; se pasa entero)
`luz` · `pasos` · `rayas` (días pintados) · `queda` (el número de la pared) · `norma` (1 escrita, 2 con el «no» tachado) · `agujeros` (0 · 9 desde el 5 · más después) · `estufa` 0–1 · `mandarinas` (24 · 13 · 9 · 6 · 4) · `cascaras` (todas en el rincón de Lucas) · `brote` 0–1 · `vara` (la que gana Mateo, desde el 9) · `verdad` (1 desde el 14) · `quien` (los que siguen: pierde a Santi en el 7, Olga en el 10, Irene en el 16, Mateo en el 17).

## Reparto (`disenos.js`): lo que falta añadir
- **Lucas:** sin bufanda hasta el 6; desde ahí, la de Santi (rayas moradas, cinco vueltas): `o.bufanda`; en el 12 la deja en la mesa; el gorro de Irene, del 9 al 12 y desde el 15: `o.gorroIrene`. Con tres abrigos encima en el 9: `o.manta`. Trenza diminuta en el flequillo desde el 19. En el hospital, bata y pierna vendada. **Solo él echa vaho** (`vaho8`, en TODOS sus planos dentro) y solo él tirita.
- **Santi:** sin bufanda desde el 6. **Irene:** sin gorro del 9 al 12 y desde el 15; `o.transp` 0–1, del brazo al resto (16). **Mateo:** en mangas de camisa dentro (sin parka) desde el 4; gorro en la mano desde el 7. **Olga:** orejeras; al final del 10, sin ellas.
- **Ada:** desde el 2, siempre junto a la puerta; el pelo gotea siempre (`gotea8`). Un charquito a sus pies que nadie mira.
- **Nuevos:** `rita` 20 (cara redonda, mono rojo de rescate, luz en la frente, ojeras, trenza deshecha) · `trufa` (perra de rescate, grande, marrón trufa y blanca, con arnés rojo; corre, escarba, tira de la bufanda) · `madre8` 47 (se parece a Lucas; abrigo azul) · `resc8(D,i,…)` 0–7 rescatistas (monos rojos, luz en la frente, varas, palas) · `abuela` solo en foto antigua.

## Los sitios (1920×1080; 100 px de margen). Todos: `gente(D)` antes de la luz, `post(D)` después, `luz`
### `cabana.js` (el sitio más importante): `cabana8(o)`
`cam:'ancha'` (de lado a lado; puerta a la izquierda, estufa en el rincón derecho, ventana al fondo, pared de la norma entre medias) · `'estufa'` · `'puerta'` (Ada sentada al lado) · `'pared'` (norma, rayas, número; `escribe`, `tacha`, `borra`) · `'techo'` (contrapicado: vigas, tablas, agujeros con su hilo de luz; `pisa:[x…]` la tabla que cede bajo un paso y la nieve que cae; `rompe:k` una vara que entra) · `'estante'` · `'corro'` (los seis sentados, desde dentro) · `'corte'` (cabaña en corte con metros de nieve encima; arriba, vacío y oscuro). Opciones del estado, más `varas:[[x,prof]…]`, `jaula:k` (8: cinco o seis varas en círculo), `abre:k` (8: el techo que se levanta con luz blanca y vuelve a estar entero).
### `hueco.js`: `hueco8(o)`, las mismas cámaras con la verdad a la vista, más:
`'sentado'` y `'tumbado'` (15–20, cada vez más pequeño), `'parabrisas'` (lo que se ve por la puerta cuando Mateo se mete: volante y asientos en lo oscuro), `faros:0–1`, `hunde:k`, `funde8(k,o)` de cabaña a hueco. `corte8(o)` (ladera entera en corte: pino doblado, furgoneta debajo, hueco, los 3 m de nieve, superficie; `gente:1` solo desde el 14; `alud:k`; `vara:k`; `bufanda:k` que asoma).
### `fuera.js`
`furgo8(o)` (1: interior de la furgoneta: Mateo, Olga e Irene delante; Santi y Lucas detrás; `flota:k` las mandarinas en el aire; `cam:'dentro'|'parabrisas'|'atras'`) · `carretera8(o)` (curvas con nieve, la furgoneta, **la figura quieta donde acaban los faros**: silueta, no se reconoce) · `ladera8(o)` (`'noche'` con luces en la frente, `'dia'` filas de agujeritos, cintas rojas, `'rita'` ella sola con Trufa y la punta de la bufanda que asoma, `'rescate'`, `'camilla'`) · `hospital8(o)` (`'dia'`, `'noche'` con el caminito de agua, `'pasillo'`) · `puesto8(o)` (Rita en la radio, 16: la silla que se cae).
## Los objetos de cerca (`insertos.js`)
1 mandarinas flotando, de una en una · 2 las manos abiertas ante la brasa · 3 el vendaje feo · 4 reparto de mandarinas y cáscaras · 5 la taza de nieve contra la barriga · 6 el pulso (dos muñecas) · 7 **el cuchillo empañado** (`k`, `limpia`) · 8 la vara que entra y tiembla, y tantea; roza la bota · 9 agujeros y su hilo · 10 la radio: luz verde, rueda, botón · 11 la bufanda, cinco vueltas; en la cara · 12 Santi contando con los dedos · 13 la tiza/carbón: número que se borra y se escribe · 14 el carbón rodando · 15 la mano de Mateo limpia de ceniza · 16 la vara pescada · 17 gajos de mandarina; la mano que cierra los dedos · 18 orejeras en el estante · 19 la lágrima · 20 vaho de Lucas y el aire limpio de Mateo, dos perfiles · 21 **la cinta roja: RESCATE** · 22 el pellizco y el puño en el muslo · 23 la mano transparente de Irene y la luz verde · 24 la bocina, el volante y los faros · 25 la trenza diminuta; la mano mojada en la frente · 26 la mandarina aplastada bajo la mejilla · 27 el nudo feo, la vara que empuja, la bufanda que sube · 28 los flecos en la muñeca; el tirón · 29 la mano mojada en la boca · 30 cuatro cintas en cuatro palos · 31 la carpeta, los cinco nombres, **la foto de la gasolinera (cinco personas y la bolsa)** · 32 la foto antigua de dos hermanas con faroles · 33 el caminito de agua; el dedo en los labios.

## Pistas: lo que no se adelanta (y las que sí están, sin subrayar)
- **Uno solo está vivo:** vaho, tiritona, comida y cáscaras, siempre y solo Lucas. Los demás, sin vaho en NINGÚN plano de dentro; si alguien lo nota antes del 11, es justo.
- **En la furgoneta son cinco** y se les ve a los cinco, en planos distintos, sin contarlos ni decirlo. Ada no sale.
- **Ada** no toca nada que se mueva por ella (no deja huella en el vaso ni en la nieve), nadie la toca salvo Lucas. Nadie la nombra arriba ni en la radio.
- **Los rescatistas no se ven hasta el 14** (recuerdo) y Rita de cara, hasta el 16.
- **Cap. 0:** ni quién es el muerto ni qué son las voces.
- **Cap. 22:** Ada a los pies de la cama, a media luz; quién llama desde el pasillo no se ve.
