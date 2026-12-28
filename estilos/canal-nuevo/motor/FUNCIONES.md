# Lugares (`lugares.js`) y objetos de cerca (`insertos.js`): qué hay

Así se encargaron. Si la función ya está escrita, manda **su cabecera** (ahí están las opciones de verdad y las coordenadas): `grep -n "nombre" lugares.js insertos.js`.
Si todavía no existe, móntala con esta firma: el plano saldrá en negro («nombre is not defined») y se llenará solo cuando se acabe de dibujar.
Todas pintan 1920×1080 enteros (cámara `[0,0,1920]`, se mueve hasta 100 px fuera y se acerca hasta 700 de ancho) y se llaman dentro de `P`: `P(t,()=>charcoPie({k:…}),…)`.

## Lugares
1. `cocinaC(o)`: la cocina de `cocina()` (mismas posiciones: ventana, reloj parado, nevera, tostadora con las dos rebanadas del martes asomadas, radio, encimera, cortinas rojas) después de la explosión: `estado:'ceniza'` (día 3: ventana sin cristales, ceniza clara sobre todo, cortinas quietas, luz gris; `desdeFuera:1` = vista desde el jardín a través del marco de la ventana, con la mesa, la taza y la tostadora dentro) y `estado:'tarde'` (día 14, luz dorada, ventana sin cristales con el patio y el cielo limpio, la mesa delante con dos platos; el capitán y Fermín sentados a los dos lados, de perfil, uno frente al otro, con una tostada dura cada uno; `mano:0–1` Fermín levanta la mano para callar; `golpe:[t…]` los platos y las tazas vibran; `nadie:1` sin ellos).
2. `cajon(o)`: el segundo cajón de la cocina, visto desde arriba, abierto `ab:0–1`, con cubiertos, cuerda, pilas y EL ABRELATAS brillando.
3. `hoyoLluvia(o)`: el primer búnker, un hoyo forrado de tablas en el jardín: `fase:'viernes'` (tarde, el capitán sentado dentro en una silla con una cerveza, solo asoma del pecho para arriba), `'noche'` (lluvia, relámpago `rayo:0–1`, el agua entra), `'manana'` (charco enorme de barro del que asoma el respaldo de la silla; sombrero quieto tras la valla con `som`; el capitán de espaldas mirando, `esp`). Con la valla detrás, como en `patio`.
4. `ferreteria(o)`: tienda con estantes hasta el techo, herramientas, mostrador; pila de 18 sacos de cemento (`sacos:18→0`), carrito con los sacos (`carro:0–1` cuántos lleva), el capitán empujándolo de perfil sin ver por dónde va; al otro lado del estante vacío asoma un sombrero de paja (`som:0–1`), nunca la cara. También `manivela:1`: el capitán en el mostrador con la manivela nueva.
5. `cabinaNoche(o)`: la cabina de un avión de noche sobre el océano, desde el morro hacia dentro: el capitán joven (`cap` con `joven:1`) y el copiloto Ruiz (hazlo: delgado, nariz larga, sin bigote, auriculares), estrellas y luna, relojes encendidos; `dice:'c'|'r'` quién habla (gesto), `n:'5'` bocadillo con el número dibujado en el aire con luz; `nieve:1` el avión parado en el aeropuerto con nieve; `pasaje:1` = los pasajeros en sus asientos vistos de frente, aburridos, con la fila doce y un señor que toca el botón de llamada.
6. `aeropuerto(o)`: aeropuerto pequeño, noche de niebla, cafetería cerrada con la persiana bajada, sillas, avión de hélice borroso detrás del cristal; el mecánico (`fig` 'mecanico') en cuclillas enseñando a frotar una lata contra el suelo al capitán con uniforme; `frota:1` movimiento, `abre:1` tapa fuera y vapor.
7. `garaje(o)`: por dentro, inclinado (`inc:0–1`), ceniza en suspensión, rayos de luz entre las tablas; el calentador blanco y panzudo en su rincón con su llave abajo (di las coordenadas de la llave), la bicicleta, la manguera verde colgada o enganchada (`manga:0 colgada|1 enganchada`), `agua:1` llena; el capitán con uniforme, toalla y guantes, agachado en la llave (`cap:0` sin él).
8. `patioC(o)`: el jardín de `patio()` de frente con ceniza (día 3): valla, escotilla abierta (mismas posiciones que `patio`: brocal x 186–594, y ≈ 876–990), todo cubierto, garaje inclinado asomando por la izquierda, sin sombrero; `rama:1` por encima de la valla se ve la rama enorme sobre el tubo aplastado; `ventana:1` mira hacia la casa sin cristales. Y `estado:'limpio'` (día 14, después de la lluvia).
9. `calle(o)`: el final: los patios de la calle desde un poco arriba, con las vallas caídas o rotas, hierba mojada, cielo limpio, 5–6 jardines a distintas profundidades con sus trampillas: `t1…t4:0–1` se van abriendo — la señora del perro (perro en brazos) sale de un cuadrado de césped, la tapa de un pozo de piedra, el cartero debajo de una caseta de herramientas, la familia de cinco —; `todos:1` todos de pie, cubiertos de tierra, mirando hacia el capitán y Fermín; `rien:1`.
10. `boca(o)`: el túnel de tierra visto de frente, desde la punta: el capitán (de frente, solo cabeza, hombros y brazos; `cap` con `busto:1`) arrastrándose hacia nosotros con la linterna en la mano; `mojado`, `marcos` (tablas de pie y travesaño en perspectiva), `cerca:0–1`, `cae:0–1` tierra que le cae encima, `raices`. Y `culata:1`: visto desde el cuarto, solo las suelas de los zapatos (uno sin zapato con `descalzo:1`) saliendo del túnel.
11. `agujero(o)`: lo que se ve por un agujero del tamaño de un plato entre las tablas: negro alrededor con el borde astillado, y dentro, a la luz de la linterna que se mueve (`mx,my`), la mesa, la vela gastada, la pared cubierta de tres en raya con carbón (usa `tresRaya`) y, en el suelo bajo la mesa, el sombrero.
12. `montaraz(o)`: el capitán a gatas por un jardín lleno de ceniza de noche buscando una trampilla (lo imagina: viñeta de sueño con borde ondulado).

## Objetos de cerca
Todos llevan `luz` (`bombilla|linterna|dia|nada`) y `ropa` (`camisa|uniforme|camiseta`).
1. `lataFrota(o)`: la lata boca abajo contra el cemento, frotada en círculos por la mano; redondel mojado que crece (`k`), chispitas y calor.
2. `lataAbre(o)`: las dos manos aprietan, la tapa salta (`k`), y dentro, `com:'durazno'|'atun'|'frijol'|'tomate'`, con cuchara `cuch:1` que entra y sale.
3. `lataRueda(o)`: destornillador que resbala (`herr:'destornillador'`) y martillo que golpea (`herr:'martillo'`), y la lata que sale rodando por el suelo alrededor de la pata de la mesa y vuelve (`rueda:0–1`).
4. `estanteC(o)`: el estante de cerca con las latas en fila (`n`, y qué falta), algunas sin etiqueta, etiquetas de frijoles, atún, sopa de tomate dibujadas; `tiembla:0–1`.
5. `relojLata(o)`: el despertador rojo metido en la lata vacía, `suena:1` vibra; `hora:[h,m]`.
6. `cucharon(o)`: el cucharón de sopa golpeando la pared de bloques, `golpes:[t…]` con ondas y polvillo; `roto:1` se parte por el mango; `orejaC:1` la oreja del capitán pegada a la pared.
7. `manivelaC(o)`: la caja, el eje, la mano que gira (`a` ángulo), la rejilla del ventilador con las aspas girando y tiritas de papel que vuelan con el aire (`aire:0–1`).
8. `tizaC(o)`: la mano con la tiza escribiendo en los bloques; `que:'regla'|'cuenta'|'cinco'|'gato'|'rayas'|'mapa'`, `k` 0–1 (se escribe), con la mano siguiendo el trazo; `mapa` = el cuarto, el túnel hacia los rosales «2 m», y hacia el lado «4 m» hasta un cuadrado con un sombrero; `borra:0–1`.
9. `bidones(o)`: debajo de la cama, los dos bidones azules; el derecho con la raja fina de arriba abajo (`raja:0–1` se descubre), nivel `n2`, charco que crece (`charco`), `acostado:1`.
10. `escurre(o)`: la camisa empapada escurrida con dos manos sobre el cubo, agua gris con arena.
11. `llaveAgua(o)`: el calentador blanco, su llave de abajo, la mano con guante enganchando la manguera verde (`eng:0–1`) y abriendo (`abre:0–1`), la manguera que se pone gorda.
12. `llena(o)`: abajo, el chorro de la manguera llenando `que:'bidon'|'olla'|'termo'|'latas'|'florero'` (`k` nivel), salpicaduras.
13. `gorraC(o)`: la gorra azul sobre la mesa: `lava:1` con agua y mano, `tierra:1` llena de tierra, `limpia:1` cepillada con la manga, `almohada:1` en el suelo.
14. `papelito(o)`: el mango de la pala apoyada en la tierra con el papel clavado, letra a mano «seguir en primavera», linterna temblando.
15. `radioC(o)`: la radio de pilas en la mesa, aguja, `on`, ondas.
16. `viste(o)`: `paso:'calcetines'|'guantes'|'toalla'|'gorra'` del uniforme, planos cortos de cada gesto.
17. `rayoSol(o)`: la rendija de la escotilla vista desde dentro, barra de hierro doblándose (`dobla:0–1`), rayo de sol lleno de motas (`ab:0–1`).
18. `charcoPie(o)`: el calcetín gris hundiéndose en el charco, ondas.
19. `clavoTabla(o)`: los dedos rascan la tierra (`k`) y sale un borde recto de madera y la cabeza de un clavo.
20. `abrelatasC(o)`: la mano de Fermín (camisa gris, piel más clara, carbón) sale del bolsillo del chaleco con clavos, virutas y EL ABRELATAS (`k`).
21. `manosSaludo(o)`: las dos manos se dan un apretón (`k`), una con manga de camiseta y otra gris, el limonero detrás.
22. `tostadas(o)`: la tostadora con las dos rebanadas, `plato:1` dos platos con las rebanadas duras; `golpe:[t…]` tiemblan.
23. `suelaTiembla(o)`: el suelo de la cocina y las cuatro suelas de zapatos, `golpe:[t…]` polvo que salta.
24. `gotaTecho(o)`: el techo de tierra del túnel, la gota que se forma y cae; la palma que lo toca (`mano:1`).
25. `tablasCama(o)`: las catorce tablas de pino bajo el colchón vistas desde el suelo, `n` que quedan, la mano arranca una.
26. `duerme(o)`: el capitán tumbado de lado, en la cama (`cama:1`) o en el suelo sobre la gorra, de cerca, ojos abiertos o cerrados (`ojos`), con la mano puesta en la madera (`mano:1`).
