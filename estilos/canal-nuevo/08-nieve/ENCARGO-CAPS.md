# Encargo: montar los capítulos de la nieve

Escribes `caps/capNN.js` de esta carpeta (solo tus capítulos; ningún otro archivo; nada de commits; nada de subagentes). Cada plano tiene que aguantar solo en una pantalla grande y entenderse en un móvil.

## Antes de escribir
1. `../motor/GUIA.md` (normas, Pintor, `P/en/R/S`, ritmo y sonidos) y las secciones «Cómo se monta» y «Comprobar» de `../motor/ENCARGO.md`.
2. `PLANO.md` entero y las **cabeceras** de `disenos.js`, `luz8.js`, `gente8.js`, `cabana.js`, `hueco.js`, `fuera.js` e `insertos.js`: mandan sobre el PLANO en opciones y coordenadas. `historia.js`: el estado de cada capítulo (`m.E`, que se pasa entero: `cabana8({...E, cam:'puerta'})`). `pr-cabana.html` y `pr-hueco.html` llevan la gente ya colocada: se copian las posiciones.
3. Modelo de código: `../07-peluches/caps/cap08.js` y `cap15.js` (solo cómo se monta). Nivel: `../motor/ejemplos/*.jpg`.
4. **La historia entera** en `../historias/08-nieve-guion.md`: sin los dos giros no se entiende qué se dibuja. `en(p,'…')` busca esas palabras, p = párrafo desde 0.
Comprobar, desde `../motor`: `HISTORIA=08-nieve node vista.mjs --planos x NN`, `--barrer x NN`, `--mover x NN`, `--brillo <f.json> NN` y `--hoja <carpeta> NN 0-24 2` (luego 25-49…), y mirar TODAS las hojas. Las tuyas, en `/tmp/claude-0/s/781917167846/scratchpad/nieve/capNN/`; borra las viejas tuyas (hay poco disco). Una sola orden de `vista.mjs` a la vez, con `timeout 300`.
`R(t0,t1,'SITIO',quedan,pasos)`: 5–8 s al empezar el capítulo y cuando cambia un número. En el 0, el 1 y del 18 en adelante, ninguna etiqueta de contar.

## La imagen de este vídeo: lo que baja del techo
- **Arriba no se ve a nadie** hasta el 14 (recuerdo): las voces son `voz8` (el nombre escrito a mano que sale de lo oscuro), nieve que cae, la tabla que cede bajo un paso, el hilo de luz que se tapa un instante. Nunca una silueta. Después de cada nombre, **un plano quieto en el que todos escuchan**: ese silencio es lo que da miedo.
- **El vaho es la pista y el truco.** Lucas lo echa en TODOS sus planos dentro (`vahoDe8`); los demás, jamás. Nadie lo señala antes del 11. Lo mismo con la tiritona, comer y las cáscaras.
- **La cabaña encoge:** 10 pasos (1–6) · 8 (7–10) · 5 (11–14) · sentado (15–17) · tumbado (18–20). Cada cambio, en un corte, y se nota en el techo y en las cabezas.
- **La cara de Lucas cada 3 o 4 planos.** Él es «TÚ»: muchas veces se ve lo que él ve, desde el suelo, con su manga o su bufanda en el borde del cuadro.

## Avisos de quien dibujó
- **Cara de miedo:** `panico` pone gotas de sudor: solo para Lucas. Los demás (ni frío ni calor), `susto`.
- **Gorro de Irene:** en el 18 y el 19 Lucas está tumbado y se le ha caído al lado (así están `frenteC8`, `trenzaC8`, `mejillaC8`): que se vea cerca de la cabeza, en los dos capítulos, y que se lo ponga en el 20 antes del nudo (`nudoC8` ya lo lleva).
- **Irene** lleva guantes claros; sin guante (mano morena) en el pellizco del 13, el «no» tachado del 15 y la mano transparente del 16. **El micro** del 16 (`labios:1`) es el de mano, con cable: en los planos generales de ese rato, que lo tenga en la mano.
- **Ladera y hospital de día** son muy claros (140–190): tras un plano oscuro, entrar con un fundido corto o por el gris.
- Se llama siempre a `cabana8` con `verdad` (ella pasa a `funde8`/`hueco8`). `hunde:1` en `sentado`, solo de paso. En el 17, que se vea el volante antes de que Mateo se siente. `corte8` con `alud`, corto y en movimiento. En `carretera8('figura')`, `giro` ≤ 1 s y cortar a `furgo8`. `hospital8('dia')`: la bufanda de la manta pide un plano más cerca. `puesto8` y `pasillo`, con cámara en movimiento.
- Los cuadros de `cabana8`/`hueco8` cuestan de 40 a 140 ms, y el primero de cada cámara y tamaño, más: no cambiar `pasos` en directo.
- **Tiempos provisionales:** `datos.js` va por letras hasta que esté la voz; todo colgado de `en(p,'…')`, y nada a segundos fijos desde el principio del capítulo.

## Lo que se mantiene
- **Terror con humor seco, y cariño por los seis.** Nada de sangre ni cuerpos, nada morboso. Los amigos se van con dignidad. El plano se queda medio segundo más de lo cómodo.
- **Ada:** siempre gotea, junto a la puerta, con su charquito; no deja huella en nada; solo toca a Lucas y a la boca de Mateo (3). Nunca con cara de mala: miedo y ternura. El narrador la nombra en el 2 y en el 19; en medio es «la chica del suéter»: **ningún rótulo con su nombre** ni su nombre en la pared.
- **En la furgoneta son cinco** y Ada no está: se les ve en planos distintos, sin contarlos. La figura de la carretera, siempre silueta.
- **Quién está:** 1–7 los seis · desde el 8, sin Santi · desde el final del 10, sin Olga · desde el 16, sin Irene · desde el 17, sin Mateo. El carbón, las orejeras, el gorro y la bufanda se quedan, y se ven después.
- **Ropa:** Lucas lleva la bufanda de Santi desde el final del 6 (menos cuando la deja en la mesa: del final del 12 en adelante), el gorro de Irene del 9 al 12 y desde el 15, la trencita desde el 19. Mateo, en mangas desde el 4. Santi sin bufanda desde el final del 6. Olga con orejeras hasta el final del 10.
- **La pared:** norma y 2 rayas en el 4 · una raya más cada día · el número lo escribe Santi (6) y lo cambia Irene (5) en el 8 · 4 en el 11 · 3 en el 16 · 2 en el 18, sin que se vea quién.
- **Mandarinas:** 24 · 13 en el 7 · 9 en el 10 · 6 en el 12 · 4 en el 18. Solo se dicen o se enseñan esos números.
- **Desde el 14 se ve siempre el hueco** (`verdad:1`), nunca más la cabaña, salvo en un recuerdo.
- **Diario a tinta:** la portadilla de cada capítulo y uno de cada siete planos (las cuentas de Santi, la lista de vivos, el mapa de las varas); nunca dos seguidos.
- **Luz:** la media de un plano, entre 62 y 100 dentro (`--brillo`); lo que quede por debajo se arregla acercando la luz a la cara (`foco`), no dejándolo para después.

## Capítulo a capítulo (planos que no pueden faltar; el resto, tuyo)
- **0 · El gancho** (noche 7). El techo bajo y la nieve que cae; tu nombre que sale de lo oscuro; los cuatro quietos, mirando arriba; la norma en la pared; las caras una a una, **y la tuya la última**; el vaho que aguantas. Empieza con el peligro en pantalla en el primer segundo. Sin portadilla ni etiquetas.
- **1 · La curva.** La furgoneta apretada, cada uno con lo suyo; la ladera en curvas; los árboles que aparecen de uno en uno; **la figura donde acaban los faros**; el silencio y **las mandarinas flotando**; blanco. La mano que tira de la manga, la luz naranja que late.
- **2 · La cabaña** (QUEDAN 6 · PASOS 10). Ada y el abrigo que no quiere; los diez pasos; la mesa coja, la ventana en estrella, la puerta y su palmo; las manos ante una estufa que no calienta; la radio con los cables colgando; Olga y su tienda; el vendaje horroroso; las doce sin reloj, tú comes y los demás te pasan; **ella escuchando junto a la puerta**.
- **3 · La norma.** La pared blanca detrás de la puerta; **el nombre de Mateo que baja por la nieve; Ada cruza en tres pasos y le tapa la boca**; los nombres y los silencios; ella se explica; Santi levanta la ceja; «uno de ustedes ya es de los suyos»; los seis mirándose.
- **4 · Veinticuatro mandarinas.** Los seis con la espalda en la pared, sonriéndose; el carbón que escribe; el reparto; una sola cáscara; la taza en la barriga; **la nube de tu boca y Mateo en mangas**; la lista de los vivos.
- **5 · La prueba del cuchillo.** Las muñecas en corro; **la hoja que se empaña y da la vuelta sin limpiar**; Santi la limpia y prueba otra vez; los golpes en línea; **la vara que parte la tabla y tiembla entre Olga y tú**; tantea y roza la bota; los nueve agujeros con su hilo.
- **6 · La radio.** La luz verde; los nombres y los huecos; el dedo de Irene sobre el botón; la rueda que gira; Santi contando con los dedos; **la bufanda, cinco vueltas**; las gafas con la luz naranja: «han sido cinco».
- **7 · Las cuentas de Santi** (PASOS 8). Medir; el gorro que toca el techo; las ramitas; la mesa de puntal; **trece, y once cáscaras en tu rincón**; la cara de pena; las voces; **el dedo levantado como en la escuela**.
- **8 · Presente** (QUEDAN 6→5). **La jaula de varas, el techo que se abre en luz blanca**; las manos de Mateo cerradas en el aire; el carbón rodando; el seis que se borra y el cinco torcido; la cara en la bufanda; arriba, pasos lentos.
- **9 · La estufa.** El latido que se retrasa y se para; la luz gris; **la mano limpia de ceniza**; el nido de abrigos y el gorro; **Mateo colgado de la vara como un pez**; aplaudir con las yemas; el abrazo que no se nota.
- **10 · Las orejeras de Olga** (QUEDAN 5→4). La radio en la oreja; Olga apretándose las orejeras; los gajos; «no hay nada, ni un pasillo»; **oye su nombre igual**; el último gajo en la mano; las orejeras en el estante, en su sitio; «ya voy».
- **11 · La voz de tu madre** (PASOS 5). Ramas enteras; los cuatro y el número; el chirrido del altavoz; **tu nombre, con las dos sílabas bien abiertas**; morder la bufanda; la lágrima caliente; **tu nube y el aire limpio de Irene y de Mateo**.
- **12 · El raro eres tú.** Las piezas que encajan (recuerdos de un segundo); contarlo; «la pierna, una barbaridad»; Ada te arregla la bufanda; peinarte, devolver el gorro, doblar la bufanda; **sentado debajo de la viga, esperando**.
- **13 · La cinta roja.** Los golpes que se acercan; la punta delante de la cara; el dolor sin grito (sin sangre: la cara y la mano); las rayitas de regla; **la cinta: RESCATE**, grande; el pellizco de Irene, el puño de Mateo que se para; **un vivo, uno solo**.
- **14 · La furgoneta** (`funde8`, pieza por pieza, al ritmo de la voz). Vigas, tablas, ventana, puerta, estufa; **el corte de la ladera**; Mateo y el gorro estrujado; la nieve que no se les queda encima; **lo de arriba, por fin visto**: escuchando, las varas, la perra, tu madre con el altavoz; Ada se encoge de hombros.
- **15 · Ocho días callado** (sentado). El «no» tachado; el pitido; Mateo grita y no cae ni un copo; el cubo de tierra; la viga aplasta la mesa; Irene y la radio en las rodillas; **el guiño y la cortina de lluvia que se abre**.
- **16 · Buenas noches, Rita** (QUEDAN 4→3). **La silla que se cae y la perra que ladra**; Rita de cara, riendo y llorando; **el brazo de Irene transparente con la luz verde detrás**; el gorro solo; el tres; los pasos que vienen todos hacia aquí.
- **17 · Veinte segundos** (3→2). Gritar sin voz; las varas en el pino de al lado; Mateo se ajusta el gorro y pasa por el palmo; «conducía él»; **la bocina, los faros bajo la nieve: todo blanco y azul**; la vara a un palmo de tu mano; el tirón; la montaña; oscuridad sin agujeros.
- **18 · Hasta la primavera** (tumbado, `negra`). La cara contra el cristal; escuchar; el dos; la radio y el hombre que lee; Rita discutiendo lejos; la risa sin ruido; **la mano mojada en la frente**.
- **19 · Ada.** La cabeza en sus rodillas; la trenza diminuta; la canción; lo que cuenta de cuando la llamaron, a medias; «te vas a quedar conmigo», con ternura; **la mandarina bajo la mejilla**; la bufanda, la vara, el techo.
- **20 · La bufanda.** El nudo con los dientes; el hilo de aire; **empujar, y la bufanda que sube raya a raya** (corte de la ladera); los flecos en la muñeca; el tironcito; el jadeo; tu nombre; **la mano de Ada en tu boca y apartarla**; el aire que entra.
- **21 · Arriba.** La palabra; las manos que cavan; gris, azul, **la cara redonda de Rita**; el cielo enorme; la madre que resbala; la nube en su cuello; las filas de agujeritos y las cuatro cintas; Trufa con la bufanda; levantar la mano.
- **22 · Cinco.** La sopa; Rita y la carpeta; los nombres con su hueco; **la foto de la gasolinera: cinco y una bolsa**; los cinco cinturones; el color del suéter y la cara de Rita; los faroles; la figura de la carretera otra vez; **la nube de tu boca, el caminito de agua, Ada a los pies**; el pasillo vacío; el dedo en los labios, largo, aguanta hasta `m.FIN`.

## Reparto
Los capítulos duran de 1,5 a 2,4 min: **24–26 planos por minuto**. Nada de repetir el mismo encuadre en dos capítulos seguidos: cada uno estrena al menos tres; el sitio es siempre el mismo, así que **lo que cambia es la distancia, el ángulo y lo que pasa**: de cada diez planos, como mucho tres generales.

## Lo aprendido en los anteriores (no lo repitas)
- Un personaje no cambia de ropa ni de mano entre dos planos seguidos; el inserto lleva **el mismo sitio detrás**, la misma luz y la misma hora que el plano general de al lado (`fondo`).
- Nada tapa el texto que hay que leer; ningún rótulo cortado; ninguna cara tapada por una etiqueta de `R` ni por un brazo.
- Los planos de menos de 0,95 s, solo en un golpe; el movimiento de cámara nunca se sale del dibujo (100 px de margen).
- Todo colgado de `en(p,'…')`; ningún plano que se rompa si dura un 20 % más o menos. Cada plano, en su bloque con su propia constante (los dibujos se ejecutan mucho después).
- Efectos: 38–50 por minuto contando los pequeños, sincronizados con lo que se ve, sin apilar dos en el mismo instante.
- Números en pantalla: solo QUEDAN y PASOS, los días de las portadillas y lo que el guion escribe en la pared.
- Dos dibujos seguidos de lo mismo cansan: si la frase es larga, un solo plano en el que pasan dos cosas.

## Qué devuelves
Por capítulo: planos, duración, planos y efectos por minuto, y luz media; fallos de los dibujos ajenos (qué función, qué pasa); planos de los que no estás seguro. Sin notas largas.
