E = {}

E['sj-robot'] = ('El robot', '''// SJ-ROBOT (prueba de decorados)''', r'''
const B = (f) => en('bordo', f), F = (f) => en('fijate', f), D = (f) => en('delfines', f), A = (f) => en('anuncio', f);
const P2 = B(0.357), P3 = B(0.7367), P4 = F(0), P5 = F(0.1569), P6 = F(0.3586), P7 = F(0.5684), P8 = F(0.7453), P9 = D(-0.0085), P10 = D(0.1581), P11 = D(0.3608), P12 = D(0.5454), P13 = D(0.7796), P14 = A(-0.0143), P15 = A(0.5108);
const p1 = (t) => { T.buque(R, t, { encuadre: 'cubierta', luz: 'atardecer', robot: tramo(t, 5.5, 7.9) * 0.4 }); T.buqueDelante(R, t, { encuadre: 'cubierta', luz: 'atardecer' }); };
const p2 = (t) => { T.buque(R, t, { encuadre: 'pantallas', luz: 'noche' }); T.buqueDelante(R, t, { encuadre: 'pantallas', luz: 'noche' }); };
const p3 = (t) => { T.buque(R, t, { encuadre: 'cubierta', camara: 'cerca', luz: 'atardecer', gotea: true }); };
const p4 = (t) => { T.pecio(R, t, { encuadre: 'corte', camara: 'bajada', bajada: tramo(t, P4, P5) * 0.7 }); };
const p5 = (t) => { T.estudio(R, t, {}); T.estudioDelante(R, t, {}); };
const p6 = (t) => { T.fondoMar(R, t, { encuadre: 'franjas', franjas: tramo(t, P6, P7), robot: true, sonar: true }); T.fondoMarDelante(R, t, { encuadre: 'franjas' }); };
const p7 = (t) => { T.fondoMar(R, t, { encuadre: 'somero', rov: tramo(t, P7, P8) }); T.fondoMarDelante(R, t, { encuadre: 'somero' }); };
const p8 = (t) => { T.fondoMar(R, t, { encuadre: 'franjas', camara: 'cerca', franjaAtom: [120, 120 + 160 * tramo(t, P8, P9)] }); T.fondoMarDelante(R, t, { encuadre: 'franjas', camara: 'cerca' }); };
const p9 = (t) => { T.buque(R, t, { encuadre: 'pantallas', camara: 'cerca', foto: tramo(t, P9, P10) * 0.75 }); T.buqueDelante(R, t, { encuadre: 'pantallas', camara: 'cerca' }); };
const p10 = (t) => { const L = [[262, 112, 46, 1.1], [70, 134, 18, 0.5]]; T.pecio(R, t, { camara: 'cerca', luz: 'oscuro', luces: L }); T.c_pezLinterna(R, 262, 112, t, { dir: -1 }); T.pecioDelante(R, t, { camara: 'cerca', luz: 'oscuro' }); };
const p11 = (t) => { T.fondoMar(R, t, { encuadre: 'somero', camara: 'cerca' }); T.fondoMarDelante(R, t, { encuadre: 'somero', camara: 'cerca' }); };
const p12 = (t) => { T.cadiz(R, t, { encuadre: 'casa', camara: 'cerca', carta: 1 }); };
const p13 = (t) => { T.cartagenaHoy(R, t, { encuadre: 'lab', camara: 'cerca' }); T.cartagenaHoyDelante(R, t, { encuadre: 'lab', camara: 'cerca' }); };
const p14 = (t) => { T.cartagenaHoy(R, t, { encuadre: 'anuncio', flashes: tramo(t, A(0.33), A(0.36)) }); R.actor(EL.santosSJ, 140, 152, t, { dir: 1 }); T.cartagenaHoyDelante(R, t, { encuadre: 'anuncio', flashes: tramo(t, A(0.33), A(0.36)) }); };
const p15 = (t) => { T.carta(R, t, { encuadre: 'corte', abre: tramo(t, P15, P15 + 3) }); T.cartaDelante(R, t, { encuadre: 'corte', abre: tramo(t, P15, P15 + 3) }); };
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]], { cartela: '2015', año: 2015 });
''')
