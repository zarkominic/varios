E = {}
E['cs-banderas'] = ('Las banderas', '''// esqueleto''', r'''
const a = (f) => en('acuerdo', f), b = (f) => en('flota', f);
const P2 = a(0.2179), P3 = a(0.4690), P4 = a(0.6587), P5 = a(0.8253), P6 = b(0), P7 = b(0.3394), P8 = b(0.6735);
const p1 = (t) => { T.estudio(R, t, { camara: 'mesa' }); T.estudioDelante(R, t, { camara: 'mesa' }); };
const p2 = (t) => { T.costa(R, t, { encuadre: 'islas', camara: 'cerca', hora: 'atardecer' }); T.costaDelante(R, t, { encuadre: 'islas', camara: 'cerca', hora: 'atardecer' }); };
const p3 = (t) => { const r = T.lantau(R, t, { encuadre: 'bahia', camara: 'general' }); globalThis.__fl = r.flota; T.lantauDelante(R, t, { encuadre: 'bahia', camara: 'general' }); };
const p4 = (t) => { T.carta(R, t, { camara: 'general', luz: 'dia' }); T.cartaDelante(R, t, { camara: 'general', luz: 'dia' }); };
const p5 = (t) => { T.lantau(R, t, { encuadre: 'bahia', camara: 'cerca' }); T.lantauDelante(R, t, { encuadre: 'bahia', camara: 'cerca' }); };
const p6 = (t) => { T.costa(R, t, { encuadre: 'flota', camara: 'general', hora: 'dia', muelle: true, n: 1 }); T.costaDelante(R, t, { encuadre: 'flota', camara: 'general', hora: 'dia', muelle: true }); };
const p7 = (t) => { R.rect(0, 0, 319, 179, hex('#6aa4d0')); T.c_junco(R, 170, 156, t, { escala: 1.4, tipo: 'guerra' }); };
const p8 = (t) => { T.junco(R, t, { encuadre: 'cubierta', camara: 'general', hora: 'dia' }); T.juncoDelante(R, t, { encuadre: 'cubierta', camara: 'general', hora: 'dia' }); };
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '1805', año: 1805 });
''')
E['cs-junco'] = ('El junco', '''// esqueleto''', r'''
const c = (f) => en('fijate', f);
const P2 = c(0.2747), P3 = c(0.5325), P4 = c(0.7610);
const p1 = (t) => { const r = T.estudio(R, t, { camara: 'general' }); T.estudioDelante(R, t, { camara: 'general' }); };
const p2 = (t) => { T.costa(R, t, { encuadre: 'flota', camara: 'cerca', hora: 'gris' }); T.costaDelante(R, t, { encuadre: 'flota', camara: 'cerca', hora: 'gris' }); };
const p3 = (t) => { T.junco(R, t, { encuadre: 'corte' }); T.juncoDelante(R, t, { encuadre: 'corte' }); };
const p4 = (t) => { T.barcoIngles(R, t, { camara: 'cerca' }); T.barcoInglesDelante(R, t, { camara: 'cerca' }); };
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { año: 1805 });
''')
