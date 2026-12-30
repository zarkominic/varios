# Encargo: montar los capítulos del cine

Escribes `caps/capNN.js` de esta carpeta (solo tus capítulos; ningún otro archivo; nada de commits; nada de subagentes). Se ve entero en una pantalla grande: cada plano tiene que aguantar solo.

## Antes de escribir
1. `../motor/GUIA.md` (normas, Pintor, `P/en/R/S`, ritmo y sonidos) y las secciones «Cómo se monta» y «Comprobar» de `../motor/ENCARGO.md`.
2. `PLANO.md` entero, `cine.js` (cabecera) y las **cabeceras** de `figuras.js`, `lugares-a.js`, `lugares-b.js`, `casa.js`, `insertos.js` y `pantalla.js`: mandan sobre el PLANO en opciones y coordenadas. `historia.js`: el estado de cada día (`m.E`, que se pasa entero a los lugares: `sala5({...E, cam:'puertas'})`).
3. Modelo de código: `../04-bunker-2/caps/cap08.js` y `cap13.js`. Nivel: `../motor/ejemplos/*.jpg`.
4. Tu capítulo, el anterior y el siguiente en `../historias/05-cine-guion.md`: `en(p,'…')` busca esas palabras. El capítulo 0 tiene DOS párrafos (se parte antes de «Esta noche salen»).
Comprobar, desde `../motor`: `HISTORIA=05-cine node vista.mjs --planos x NN`, `--barrer x NN`, `--mover x NN` y `--hoja <carpeta> NN 0-24 2` (luego 25-49…), y mirar TODAS las hojas.
La máquina va cargada (4 núcleos): **una sola** orden de `vista.mjs` a la vez, nunca encadenada con `| head`, y siempre con `timeout 110`.
`R(t0,t1,'SITIO',dentro,velas)`: 5–8 s al empezar el capítulo y cuando cambia un número (el que no se pasa, no sale). VELAS se estrena en el 4.

## La película (lo más importante de este vídeo)
- Cada noche, a las doce, **la pantalla enseña lo que ALGUIEN verá mañana**. Las películas están hechas en `pantalla.js`: `PELI.nombre(u,o)`, y su copia real del día siguiente, `VERDAD.nombre(u,o)`. Se enseñan de dos maneras y se alternan: a cuadro completo (`peli`) y dentro de la sala (`sala5({cam:'pantalla',peli:()=>PELI.x(u)})`), con las caras del público (`cam:'publico'`) entre medias.
- Cuando al día siguiente pasa de verdad, **es el mismo gesto, desde otro sitio y con color**: el espectador tiene que reconocerlo. Si la voz lo pide, corta de la película a la verdad en el mismo gesto.
- La película respira (15 veces por minuto), no parpadea y está torcida: `peli` ya lo hace. No se explica hasta el 8.
- **Hugo no sale en ninguna película** y nadie lo dice.

## Avisos de quien dibujó los sitios
- `velas:[[x,y,k]…]` solo pone LUZ y sustituye a las velas de serie: la vela que se ve la pinta quien coloca a la persona (`vela:1` en la figura y `llama5(vista,quien,x,y,s,o)` → el punto de luz; o `velaC5`).
- `quien` en `sala5`: `'dani'`, `['dani',fila,butaca,{opciones}]` o `{q,f,b,…}`; `corro5({que:'manos'})` va con `o:{noa:{…}}`. En `cam:'publico'` se mira desde la pantalla: las butacas negativas salen a la derecha.
- Quitar la barricada: `barric:12-n, quitadas:n`. Las doce del 28 no son las de la sala.
- `trastienda5({cam:'puertas',disfraz:1})` es el mismo dibujo que `sala5({cam:'puertas'})`: luz corta e igual en las dos, `velas:[[960,980,1,.95]]`, para que no se vea la pared antes de abrir el plano.
- Acercarse a una escena entera, con la cámara del plano; nunca con `D.g` (el fondo guardado se corta).
- `corro5({llama:0})` y `almacen5({sopla:1})` quedan casi negros: solo un instante.
- Hugo, antes del 13, boca cerrada; en el espejo y en la pantalla del 13, `sonrie:1, dientes:1`.
- La mano izquierda de Dani es la 2 de frente y de perfil a la derecha; la 1 de espaldas o con `mira:-1`. La cicatriz solo se ve con esa mano en `'cinco'`, `'abierta'` o `'plana'`.
- Noa sentada con la chaqueta de Marta, de perfil: `regazo:1`. Para dormir, `POSE.bocaArriba` o `tumba5`.

- `corteA`: la gente, por nombre de sitio (`quien:[['dani','tienda',{vela:1}]…]`); el plano entero, corto y acercándose a un charco de vela; `disfraz` no se usa en el 15 ni en el 16; la puerta lateral no se ve ahí. `negra:0` pone la ciudad con lluvia; `vuelve` 0–1 la trae en el 19.
- Dentro de `negro()`, siempre `hora:'negro'` también en los insertos; las llamas salen negras: se sale de `negro()` justo al prender.
- `encendC5` y `martilloC5` van en segundos (`clics:[a,b,c,d]`, `golpes:[…]`), no en `k`.
- `clavosC5({nuevos:1})`, solo en el 7 y sin `quien:'hugo'`.

- **`pantalla.js`**: pasa siempre `sube` y las opciones. Sala: `peliO:{sube:PELI.sube.x[0],...PELI.op.x?.(u,{},0)}`. Cuadro completo: `peli(()=>PELI.x(u),{sube:PELI.sube.x[1],...PELI.op.x?.(u,{},1)})`. Un plano suelto: `PELI.x(0,{plano:2,u:.4})` (y a `op`, lo mismo).
- `marta`: cortar hacia `u` .9. `primera`: los clavos de la boca de Marta, solo a cuadro completo. `peinado`: que se vea grande. `VERDAD.manos` con `dia:30`: mírala antes de usarla. `VERDAD.tabla` con `marco:1` explica el encuadre (cap. 5).
- Lo que esos dibujos añaden y el guion no dice (las verdades de `techo`, `tela` y `patas`), solo si ayuda.

## Lo que se mantiene en todo el vídeo
- **Terror de gente quieta y de borde de la luz.** El plano se queda medio segundo más de lo cómodo. Nunca un susto gratuito, nunca sangre.
- **Tu cara (Dani) cada 3 o 4 planos.** El humor es suyo: muy serio en situaciones ridículas (el gorro de fiesta).
- **Hugo no parpadea, no se despeina, no come y es encantador.** Está en los planos de grupo como uno más, nunca subrayado: ni primeros planos raros, ni música, ni sombra, antes del 13. Que quien vuelva a ver el vídeo lo encuentre.
- **La luz:** el metro de luz de una vela manda. Fuera de él, contornos. Pero lo importante, siempre legible en un móvil. Al apagarse las velas a las tres: negro de verdad un segundo, los clics del encendedor (clic, clic, clic y a la cuarta) y la llama.
- **Las cuentas:** DENTRO 6 hasta el 7 (→5), 10 (→4), 17 (→4: Hugo y Bruno están en el almacén, no se cambia), 19 (→3) y el 20 (1 → 2 cuando aparece la mano; nada más). VELAS: 4: 240→239 · 5: 231 · 6: 195 · 7: 186→182 · 8: 176 · 9: 150 · 10: 122 · 11: 95 · 12: 86 · 13: 77 · 14: 68 · 15: 2 · 17: 1 · 18: 1→0.
- **Horas en relojes de verdad:** las doce, las tres, las seis, las cuatro y diez, las doce menos diez.
- **Estado y ropa:** `PLANO.md`. Vendaje de Dani, días 2 a 8; cicatriz después. Ojeras y pelo revuelto crecen en todos menos en Hugo. Marta pinta los días; desde el 16 no hay más.
- **Pistas que no se adelantan:** las de `PLANO.md`, al pie de la letra.
- **El diario** es el cuaderno de Teo (después, tuyo): el plano del cine, la norma, los dibujos de cada película, la cuenta de veintiocho entre siete, la idea del día 28 (que NO se explica: solo se tacha una vela). Uno de cada seis planos, nunca más de dos seguidos. Las portadillas también son páginas suyas.

## Capítulo a capítulo (planos que no pueden faltar; el resto, tuyo)
- **0 · Medianoche** (d28). El enchufe suelto; el proyector viejo que se enciende solo; el chorro de luz; tú en la pantalla; las puertas rojas que se comban y la sombra por debajo; **en «unas manos», la película a cuadro completo: las manos quitando butacas; las hojas se abren a negro; y en «las manos son las tuyas», tus manos delante de tu cara con la cicatriz.** Es la portada: el mejor plano del capítulo es el de las puertas. Sin Hugo, sin portadilla, sin etiquetas.
- **1 · La última sesión** (6). La marquesina bajo la lluvia; la sala desde la ventanita, trescientas butacas y cinco cabezas; don Julián y su bobina; el apagón (todo se va); Alma y el teléfono; **la acera que no está; don Julián, uno, dos y al tercer paso no se le ve; la linterna que vuelve rodando.** Las uñas en los cristales; tú bajando de tres en tres; la barra; **los de fuera de pie, quietos, por la ranura.**
- **2 · El proyector viejo** (6). Las presentaciones en verde, uno a uno. Teo dibuja un garabato en su entrada. Las pizzas; el trozo que pasa de Hugo a Marta. **El cable hasta el enchufe en tu palma.** La primera película en la pantalla y las caras. La mano sin nada, dedo a dedo.
- **3 · Gesto por gesto** (6). Las puertas que respiran. Las butacas arrancadas; la llave que se escapa; el pañuelo. **La copia exacta de la película, plano por plano: Teo se queda quieto, Bruno, Marta, tu mano.** El clavo que se cae otra vez. La norma en el cuaderno. Los cinco sentados muy formales.
- **4 · Velas de cumpleaños** (6 / 240→239). Verde → marrón → nada (en `negro`). El teléfono al once por ciento. La etiqueta de las bolsas. El tubo en corte y la cápsula bajando (corte entero). Alma masticando. La primera vela y las seis caras en un metro. **Los gorros de cartón y las caras muertas de miedo mirando la película de la tabla.**
- **5 · Fuera del plano** (6 / 231). Teo hablando del encuadre: que se VEA qué quedaba fuera (el mismo plano de la película con el marco, y el marco que se abre). El altavoz. **La tabla salta igual, la puerta da en el altavoz.** El abrazo. Las letras de medio metro. Las noches de trabajo: Teo dibuja, Noa lee labios.
- **6 · Duraznos** (6 / 195). La casa rara (tienda, camas, cocina), con cariño. La película del durazno, la búsqueda, el casillero. **La foto: los cinco apretados y Hugo detrás del teléfono.** La película de Teo: descalzo, ojos cerrados, el pasillo que se queda vacío.
- **7 · Las tres** (6→5 / 186→182). Las siete vueltas y los siete nudos. Las películas que Teo cuenta (tres viñetas en el cuaderno: farero, ascensor, abuela). **Negro, clic clic clic, y el cable entero sin nadie.** El pasillo con todo clavado; los clavos que brillan.
- **8 · La imagen se mueve** (5 / 176). El martillo y las manos de todos. Los altos giran la cabeza a la vez. **Trípode, mano, y esta: sube y baja.** Tu mano en el cristal, tu mano en el pecho. La sala vista desde el pasillo de la fila doce… y no hay nadie ahí.
- **9 · Cruces de tiza** (5 / 150). El cálculo con un ojo guiñado; las guardias; las cruces que avanzan y la raya de Marta. **La cruz al borde de tu manta y Hugo, de costado: «que ya miro yo».** Se le ve amable, nada más.
- **10 · La cabina** (5→4 / 122). La película de Marta. La llave al cuello. **El corro de manos; negro; todos contestan; la vela: Noa agarrada a la mano de Hugo.** La torre de latas sola.
- **11 · Veintiocho** (4 / 95). La hoja de caja. **La cuenta con los dedos y las cuatro entradas** (las dos chicas, el de las gafas, una mano normal). Los dos de abajo levantan la cabeza a la vez y saludan.
- **12 · Tres pizzas** (4 / 86). La entrada de Hugo (el garabato en la esquina, a la vista). Bruno que no encuentra la suya. La lista contra Bruno. El que duerme fuera. La cruz en la almohada. El espejo bajo la camisa.
- **13 · El espejo** (4 / 77). **ES EL MOMENTO del vídeo**: la película que se acerca, el espejo, el techo, el hombro, la barbilla, la boca, y la cara de ocho metros. El silencio. Los tres girando la cabeza. **El asiento que todavía está subiendo.** Negro.
- **14 · Cuatro** (4 / 68). La busca, espalda con espalda. Todo se recuerda a la vez (recuerdos cortos: repite planos de antes de otros capítulos y ahora enseña lo que faltaba). Alma lo entiende. Los sitios nuevos de la película: techo, detrás de la pantalla, entre las patas. «Buenas noches, Dani».
- **15 · Tus manos** (4 / 2). La película de la portada, entera. La imagen que tiembla. Los altos en fila. Las letras de Teo; los bordes. **La vela que apagas tú.**
- **16 · A oscuras** (sin etiquetas). TODO en `negro`. Trabajo a tientas: cable, golpecitos en el hombro, tornillo. **Hugo andando y la mano que tantea y pasa a un dedo de tu pelo.** La moneda. La entrada que no puedes leer. No se enseña qué hacen con las butacas ni dónde.
- **17 · Las doce menos diez** (4 / 1). La vuelta a la sala con alguien detrás. Las puertas, las manos, la respiración en la nuca. **Se abren a negro y no entra nadie; Hugo huele.** El plano se abre y se ve la trastienda y el disfraz. La bengala. El casco. «Cierra.»
- **18 · La última vela** (4 / 1→0). La película de Bruno vivo. Noa traduce. **Bruno sopla en la pantalla y la pantalla se queda negra pero encendida.** La puerta, el ojo de la cerradura, el mismo gesto. «¿Hola?». Nada.
- **19 · La acera** (3). El hierro frío. La acera que vuelve a trozos. Bruno en el maíz. Tus manos quitan las butacas de verdad. Alma, más baja de lo que pensabas. La entrada que se lee. Los que faltan.
- **20 · Medianoche** (1 → 2). Las pizzas frías; Noa en clase. El enchufe a la vista y la tele encendida. La nuca. **Las ventanas azules una a una hasta la ciudad entera.** La mano limpia que entra por el borde y se posa en el hombro; el último plano, largo, aguanta 14 s de aire (colgado de `m.FIN`: la imagen aguanta hasta los últimos 2 s).

## Reparto
Los capítulos duran de 1,8 a 2,6 min: de 38 a 58 planos cada uno (unos 22–25 por minuto). Nada de repetir el mismo encuadre en dos capítulos seguidos: cada uno estrena al menos tres.

## Lo aprendido en los anteriores (no lo repitas)
- Un personaje no cambia de ropa ni de mano entre dos planos seguidos; el inserto lleva la misma manga, luz y hora que el plano general de al lado.
- Nada de objetos que tapan el texto que hay que leer; ningún rótulo cortado por el borde; ninguna cara tapada por una etiqueta de `R` (arriba a la izquierda y a la derecha).
- Los planos de menos de 0,95 s, solo en un golpe; el movimiento de cámara nunca se sale del dibujo (100 px de margen).
- Los tiempos son provisionales y cambiarán: todo colgado de `en(p,'…')`, y ningún plano que se rompa si dura un 20 % más o menos.
- Cada plano, en su bloque con su propia constante (los dibujos se ejecutan mucho después).
- Efectos: unos 40–48 por minuto contando los pequeños, sincronizados con lo que se ve, sin apilar dos en el mismo instante. El proyector viejo zumba (`zumbido`) mientras hay película. Las recetas, en `GUIA.md`.
- Los números en pantalla, solo los de contar (DENTRO/VELAS), los días, los relojes y lo que el guion pide (28, 7, 4).

## Qué devuelves
Por capítulo: planos y duración; fallos de los dibujos ajenos (qué función, qué pasa); planos de los que no estás seguro. Sin notas largas.
