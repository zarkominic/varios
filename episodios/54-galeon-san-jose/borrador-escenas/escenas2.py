# Borrador de escenas del ep54 (El galeón San José), grupo 2: sj-guerra.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep54/linea.json) y se escriben como en('marca', f).

MARCAS = {'empieza': (1.5, 18.764), 'flota': (19.164, 38.436), 'bodegas': (40.292, 56.463)}


def en(t):
    """el instante t (s de escena) como en('marca', fracción) de la frase que lo contiene"""
    orden = sorted(MARCAS.items(), key=lambda kv: kv[1][0])
    k, (a, b) = orden[0]
    for kk, (aa, bb) in orden:
        if t >= aa - 0.01:
            k, a, b = kk, aa, bb
    return "en('%s', %.4f)" % (k, max(0.0, (t - a) / (b - a)))


# las palabras que mandan (inicio de cada una, en segundos de escena)
W = dict(
    begins=1.80, childless=4.20, spain=5.12, leaves=5.52, throne=6.16, french=7.14, grandson=7.96,
    corte2=8.42, england=9.26, holland=9.90, war=10.70, stop=11.16,
    corte3=12.42, money=13.70, piling=13.98, americas=14.94, no=16.14, treasure=16.38, fleet=16.76, ten=17.88, years=18.12,
    corte4=19.164, sails=21.12, cadiz=21.76, collect=22.52, coin=23.54,
    corte5=24.44, sanjose=24.94, santillan=27.02, general=28.26, seventy=29.16,
    corte6=30.54, two=31.18, cartagena=31.94, reaches=33.06, portobelo=33.48, panama=34.70,
    corte7=35.64, merchants=35.76, lima=36.40, bring=36.70, silver=37.12, andes=37.92, andesFin=38.30,
    corte8=40.292, holds=40.67, silver2=41.61, gold=42.37, dyes=43.65, cocoa=44.55, porcelain=45.27, china=45.95,
    corte9=46.83, merchant=47.29, watches=48.19, crates=48.77, aboard=49.33, only=50.21, kings=51.11,
    corte10=51.93, traders=52.65, trusting=52.99, everything=55.21, had=55.87, hadFin=56.23,
)
WJS = 'const W = { ' + ', '.join('%s: %s' % (k, en(v)) for k, v in W.items()) + ' };'

E = {}

E['sj-guerra'] = ('La guerra y la flota', '''// SJ-GUERRA (frases 5–7), 1700–1708, cartela «1700». Diez planos:
// 1. «It all begins in 1700…» la carta náutica a la luz de la lámpara: la corona de España sola sobre Madrid se ladea
//    («childless», «leaves his throne»); Atom cruza el Atlántico a pie y la mira; en «French» la corona de Francia salta
//    de París y aterriza junto a ella en «grandson»; las fichas inglesa y holandesa giran la proa hacia España.
// 2. «and England and Holland go to war…» desde la cubierta de otro galeón, de tarde: los marineros corren a sus cañones,
//    el vigía señala; entre los obenques, lejos, los dos navíos se cañonean (fogonazos en «war»).
// 3. «And that war needed the money piling up…» la carta rasante: en «piling» crecen los montones de cofres sobre
//    Cartagena y Panamá; Atom los cuenta con el dedo; en «no treasure fleet» mira el mar vacío («?»); «10» en «ten years».
// 4. «So in 1706 a fleet sails from Cádiz…» el muelle de Cádiz: el San José, enorme, suelta velas y zarpa (o.zarpa) con
//    la flota; la gente del muelle despide con pañuelos; un estibador cruza con un saco; la grúa baja un fardo.
// 5. «led by the San José under José Fernández de Santillán…» la popa del San José desde el muelle: Santillán en el
//    alcázar, tras la baranda; el oficial le saluda en «Santillán»; levanta el bastón en «general»; «70» en «seventy».
// 6. «After almost two years in Cartagena…» la playa de carena con el aire que tiembla: el San José tumbado; el
//    carpintero acarrea un tablón, el calafate remueve la brea; la barra pasa de 1706 a 1708; en «reaches» se endereza.
// 7. «where merchants from Lima bring silver from the Andes.» GAG DE LA BALANZA: Atom se sube al platillo izquierdo, el
//    pesador pone una barra de plata en el derecho («silver») y Atom sale disparado hasta el techo y cae mareado.
// 8. «Picture the holds filling with silver, gold coins, dyes, cocoa and porcelain…» la bodega: por la escotilla baja
//    cada cosa cuando la voz la nombra y el estibador la coloca en la pila.
// 9. «while each merchant on the dock watches his crates go aboard. Only part was the king's;» la feria: los cofres
//    grandes de los mercaderes suben por la rampa; el mercader mira con las manos juntas; en «king's» sube el cofre chico
//    del rey con su corona, que brilla.
// 10. «most belonged to traders trusting the San José with everything they had.» la casa de un cargador de Cádiz (1706):
//    el cargador mete las bolsas de monedas en el arcón, su mujer trae su collar, cierran con llave en «everything» y ella
//    se vuelve hacia el balcón, por donde se ven las velas de la flota.''', WJS + r'''
const K = hex('#1a1424');
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mez = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const A = rgb(a), B = rgb(b); return (0xff000000 | (Math.round(A[2] + (B[2] - A[2]) * u) << 16) | (Math.round(A[1] + (B[1] - A[1]) * u) << 8) | Math.round(A[0] + (B[0] - A[0]) * u)) >>> 0; };
// la sombra de contacto bajo los pies: pegada al suelo
const sombra = (cx, y, rx, a = 0.5) => { cx = Math.round(cx); y = Math.round(y); for (let x = -rx; x <= rx; x++) { const f = 1 - (x / (rx + 1)) ** 2; R.pset(cx + x, y, mez(R.pget(cx + x, y), K, a * f)); if (Math.abs(x) < rx * 0.75) R.pset(cx + x, y + 1, mez(R.pget(cx + x, y + 1), K, a * 0.45 * f)); } };
// un personaje del reparto, por su centro (cx), con su sombra
const act = (def, cx, s, t, o = {}) => { sombra(cx, s, 7); return R.actor(def, Math.round(cx) - 7, Math.round(s), t, o); };
const atom = (x, s, t, o = {}) => { sombra(x, s, Math.round(6 * (o.s ?? 1)), 0.45); return T.AT.atom(R, Math.round(x), Math.round(s), t, o); };
const su = (u) => u * u * (3 - 2 * u);
const ida = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));   // lineal (para andar a paso constante)
const P2 = W.corte2, P3 = W.corte3, P4 = W.corte4, P5 = W.corte5, P6 = W.corte6, P7 = W.corte7, P8 = W.corte8, P9 = W.corte9, P10 = W.corte10;
// piezas pequeñas que faltan en el decorado (las pinta la escena)
const panuelo = (x, y, t, k = 0) => { const f = Math.sin(t * 14 + k) > 0 ? 1 : 0; R.rect(x - 1, y - 1, x + 4, y + 3 - f, K); R.rect(x, y, x + 3, y + 2 - f, hex('#f6f4ee')); R.pset(x + 3, y + 2 - f, hex('#c8c4bc')); };
const baston = (x, y, ang = -1.3) => { const dx = Math.cos(ang), dy = Math.sin(ang); for (let k = -4; k <= 17; k++) { const px = Math.round(x + dx * k), py = Math.round(y + dy * k); R.pset(px - 1, py, K); R.pset(px, py, k > 14 ? T.C.oroL : k > 13 ? T.C.oro : k === 4 ? T.C.oro : hex('#3a2a1e')); R.pset(px + 1, py, k > 13 ? T.C.oroS : K); } const tx = Math.round(x + dx * 17), ty = Math.round(y + dy * 17); R.disco(tx, ty - 1, 2, K); R.disco(tx, ty - 1, 1, T.C.oroL); R.pset(tx - 1, ty - 2, hex('#ffffff')); };
const barra = (x, y, w = 10) => { R.rect(x - w / 2 - 1, y - 4, x + w / 2 + 1, y, K); R.rect(x - w / 2, y - 3, x + w / 2, y - 1, T.C.plata); R.rect(x - w / 2 + 1, y - 3, x + w / 2 - 2, y - 3, hex('#f4f6fa')); R.rect(x - w / 2, y - 1, x + w / 2, y - 1, hex('#8a8e98')); };
const bolsa = (x, y, t) => { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#8a5a2e')); R.rect(x - 1, y - 4, x + 1, y - 3, K); R.pset(x, y - 3, hex('#c8902e')); R.pset(x - 1, y - 1, hex('#b07a44')); if (Math.sin(t * 6 + x) > 0.6) R.pset(x + 1, y - 2, T.C.oroL); };
const destello = (x, y, r, c = hex('#fff4c0')) => { R.pset(x, y, hex('#ffffff')); for (let k = 1; k <= r; k++) { R.pset(x + k, y, c); R.pset(x - k, y, c); R.pset(x, y + k, c); R.pset(x, y - k, c); } };

// 1. LA CARTA: la corona de España sola sobre Madrid; la de Francia salta de París y se le junta
const p1 = (t) => {
  const o = {}, g = T.carta(R, t, o), L = g.lugares, cm = L.coronaMadrid, cp = L.coronaParis ?? L.paris;
  // la corona de España se ladea (sin heredero) y se endereza al llegar la de Francia
  const lad = t < W.childless ? 0.03 * (1 + Math.sin(t * 3)) : t < W.grandson ? 0.1 + 0.12 * tramo(t, W.leaves, W.throne + 0.3) + 0.04 * Math.sin(t * 5) : 0.22 * (1 - tramo(t, W.grandson, W.grandson + 0.3));
  const br = t > W.grandson ? 1 - tramo(t, W.grandson + 0.25, E.duracion) : 0;
  T.c_ficha(R, cm[0] - 9, cm[1] + 3, t, { tipo: 'corona', reino: 'espana', escala: 1.7, cae: Math.max(0, lad), brillo: br });
  // la de Francia: quieta en París, salta en «French» y aterriza en «grandson», junto a la de España
  const u = tramo(t, W.french, W.grandson), fx = lerp(cp[0] + 2, cm[0] + 10, u), fy = lerp(cp[1] + 2, cm[1] + 3, u) - Math.sin(Math.PI * u) * 20;
  if (t > W.grandson && t < W.grandson + 0.3) { const r = Math.round(4 + 30 * (t - W.grandson)); for (let a = 0; a < 6.28; a += 0.5) R.pset(Math.round(cm[0] + 10 + Math.cos(a) * r), Math.round(cm[1] + 3 + Math.sin(a) * r * 0.4), T.C.pergaminoS); }
  T.c_ficha(R, Math.round(fx), Math.round(fy), t, { tipo: 'corona', reino: 'francia', escala: 1.7, brillo: br });
  // Atom cruza el Atlántico a pie y se para a mirar
  const a = ida(t, 1.5, W.childless - 0.2), ax = lerp(150, 222, su(a)), ay = lerp(140, 104, su(a));
  atom(ax, ay, t, { dir: 1, pose: a > 0 && a < 1 ? 'camina' : t > W.grandson ? 'senala' : t > W.childless && t < W.french ? 'piensa' : 'quieto', cara: t > W.french && t < W.grandson + 0.4 ? 'sorpresa' : t > W.grandson + 0.4 ? 'sonrisa' : 'normal' });
  T.cartaDelante(R, t, o);
};

// 2. LA GUERRA EN EL MAR, DE LEJOS: desde la cubierta de otro galeón
const p2 = (t) => {
  const o = { encuadre: 'combate', camara: 'cerca', luz: 'tarde', fogonazos: tramo(t, W.war - 0.25, W.war + 0.1) };
  T.baru(R, t, o);
  // los marineros corren a sus cañones: uno con la bala, otro con el cartucho de pólvora; el vigía señala el combate
  const c1 = ida(t, P2 + 0.2, W.holland + 0.4), c2 = ida(t, P2 + 0.5, W.war - 0.1), c3 = ida(t, W.england, W.war + 0.4);
  act(EL.marinero3SJ, lerp(20, 58, su(c3)), 168, t, { dir: 1, anda: c3 > 0 && c3 < 1, sorpresa: t > W.war + 0.4 && t < W.war + 0.9, dedo: t > W.stop });
  { const x = lerp(84, 124, su(c1)), m = act(EL.marineroSJ, x, 168, t, { dir: 1, anda: c1 > 0 && c1 < 1, sostiene: [Math.round(x) + 9, 150] });
    R.disco(m.mano[0] + 2, m.mano[1] - 2, 3, K); R.disco(m.mano[0] + 2, m.mano[1] - 2, 2, hex('#3a3a42')); R.pset(m.mano[0] + 1, m.mano[1] - 3, hex('#8a8a96')); }
  { const x = lerp(240, 214, su(c2)), m = act(EL.marinero2SJ, x, 168, t, { dir: -1, anda: c2 > 0 && c2 < 1, sostiene: [Math.round(x) - 10, 149] });
    R.rect(m.mano[0] - 3, m.mano[1] - 5, m.mano[0] + 2, m.mano[1] + 1, K); R.rect(m.mano[0] - 2, m.mano[1] - 4, m.mano[0] + 1, m.mano[1], hex('#e8dcc0')); R.rect(m.mano[0] - 2, m.mano[1] - 4, m.mano[0] + 1, m.mano[1] - 4, hex('#a8302a')); }
  act(EL.vigiaSJ, 166, 168, t, { dir: 1, dedo: t > W.england && t < W.stop + 0.6, habla: t > W.england && t < W.war && Math.sin(t * 9) > 0, sorpresa: t > W.war && t < W.war + 0.5 });
  T.baruDelante(R, t, o);
};

// 3. LA CARTA RASANTE: los cofres se amontonan en Cartagena y en Panamá; el mar, vacío
const p3 = (t) => {
  const o = { camara: 'cerca' }, g = T.carta(R, t, o), L = g.lugares;
  const n = (k) => Math.max(1, Math.min(6, Math.floor(1 + 5 * tramo(t, W.piling + k * 0.25, W.americas + 1.2 + k * 0.3))));
  const ct = L.cartagena ?? [230, 87], pn = L.panama ?? [70, 130];
  T.c_cofre(R, ct[0], ct[1] + 2, t, { tam: 'grande', n: n(0), escala: 1.0 * g.escala(ct[1]) });
  T.c_cofre(R, pn[0], pn[1] + 2, t, { tam: 'grande', n: n(1), escala: 1.0 * g.escala(pn[1]) });
  // Atom cuenta: primero Panamá, luego Cartagena; en «no treasure fleet» mira el mar vacío
  const mira = t > W.no - 0.1, dirA = mira ? 1 : Math.floor((t - W.piling) / 0.9) % 2 ? 1 : -1;
  atom(150, 150, t, { dir: t < W.piling ? 1 : dirA, pose: t > W.piling && !mira ? 'senala' : mira ? 'piensa' : 'quieto', cara: t > W.ten ? 'triste' : mira ? 'sorpresa' : 'normal' });
  if (t > W.fleet && t < W.ten + 0.2) R.bocadillo(162, 112, { icono: '?' });
  if (t > W.ten) { const e = tramo(t, W.ten, W.ten + 0.35); R.numero('10', 172, Math.round(lerp(70, 62, e)), { tam: 16, centro: true }); }
  T.cartaDelante(R, t, o);
};

// 4. CÁDIZ: el San José zarpa con la flota; la gente despide desde el muelle
const p4 = (t) => {
  const o = { encuadre: 'puerto', luz: 'dia', zarpa: tramo(t, W.sails - 0.4, P5 + 0.6) };
  T.cadiz(R, t, o);
  const adios = t > W.sails;
  { const m = act(EL.gaditanaSJ, 62, 162, t, { dir: 1, sostiene: adios ? [76, 132 + Math.round(Math.sin(t * 9) * 2)] : undefined, sonrisa: adios }); if (adios) panuelo(m.mano[0], m.mano[1] - 3, t); }
  act(EL.cargadorSJ, 88, 158, t, { dir: 1, brazos: adios && Math.sin(t * 7) > -0.2, sonrisa: true });
  { const m = act(EL.vendedoraSJ, 116, 164, t, { dir: 1, sostiene: adios ? [130, 136 + Math.round(Math.sin(t * 8 + 1) * 2)] : undefined }); if (adios) panuelo(m.mano[0], m.mano[1] - 3, t, 2); }
  act(EL.marinero2SJ, 140, 157, t, { dir: -1, dedo: t > W.collect, habla: t > W.collect && Math.sin(t * 8) > 0 });
  // el estibador cruza con un saco al hombro por delante
  const e = ida(t, P4 + 0.2, P5 - 0.3), ex = lerp(-10, 150, e);
  { const m = act(EL.estibadorSJ, ex, 172, t, { dir: 1, anda: e > 0 && e < 1, sostiene: true }); R.disco(m.mano[0] + 1, m.mano[1] - 3, 4, K); R.disco(m.mano[0] + 1, m.mano[1] - 3, 3, hex('#b89a68')); R.pset(m.mano[0], m.mano[1] - 5, hex('#d8c08a')); }
  T.cadizDelante(R, t, o);
};

// 5. LA POPA DEL SAN JOSÉ: Santillán en el alcázar; levanta el bastón en «general»
const p5 = (t) => {
  const o = { encuadre: 'puerto', camara: 'cerca', luz: 'dia' };
  T.cadiz(R, t, o);
  const alza = t > W.general - 0.05, sube = tramo(t, W.general - 0.05, W.general + 0.3);
  act(EL.capitanSJ, 168, 96, t, { dir: 1, dedo: t > W.santillan && t < W.santillan + 1.2, sonrisa: t > W.santillan });
  { const m = act(EL.santillanSJ, 196, 96, t, alza ? { dir: -1, sostiene: [190 - 4, Math.round(lerp(80, 66, sube))] } : { dir: -1, habla: t > W.sanjose && t < W.santillan && Math.sin(t * 7) > 0.2 });
    if (alza) baston(m.mano[0], m.mano[1] + 3, -1.4); }
  act(EL.marineroSJ, 220, 96, t, { dir: -1, sorpresa: t > W.general && t < W.general + 0.6, sonrisa: t > W.general + 0.6 });
  if (t > W.seventy) { const e = tramo(t, W.seventy, W.seventy + 0.35); R.numero('70', 214, Math.round(lerp(66, 60, e)), { tam: 16, centro: true }); }
  T.cadizDelante(R, t, o);
};

// 6. CARTAGENA: la carena, con el aire que tiembla; pasan dos años
const p6 = (t) => {
  const o = { encuadre: 'carena', calor: 1, escora: 28 - 18 * tramo(t, W.reaches - 0.2, W.panama) };
  T.cartagena(R, t, o);
  const c = ida(t, P6 + 0.2, W.reaches), cx = lerp(30, 104, c);
  { const m = act(EL.carpinteroSJ, cx, 160, t, { dir: 1, anda: c > 0 && c < 1, sostiene: true }); R.rect(m.mano[0] - 14, m.mano[1] - 3, m.mano[0] + 8, m.mano[1] - 1, K); R.rect(m.mano[0] - 13, m.mano[1] - 2, m.mano[0] + 7, m.mano[1] - 2, hex('#c8a068')); }
  act(EL.calafateSJ, 64, 154, t, { dir: 1, dedo: Math.sin(t * 5) > 0 });
  act(EL.estibador2SJ, 92, 152, t, { dir: -1, sorpresa: t > W.reaches && t < W.reaches + 0.6, sonrisa: t > W.reaches + 0.6 });
  T.cartagenaDelante(R, t, o);
};

// 7. GAG DE LA BALANZA: Atom en el platillo, la barra de plata en el otro, y sale disparado
const p7 = (t) => {
  const subeA = W.merchants + 0.5, pone = W.silver + 0.15, cae = W.andesFin + 0.9;
  const inc = t < subeA ? 0 : t < pone ? -0.7 * tramo(t, subeA, subeA + 0.3) : 1;
  const vib = t > pone ? Math.max(0, 1 - (t - pone) / 2.2) : 0;
  const o = { encuadre: 'feria', camara: 'cerca', balanza: false, inclina: inc, vibra: vib };
  const g = T.portobelo(R, t, o);
  const b = T.c_balanza(R, 160, 84, t, { escala: 1.2, inclina: inc, vibra: vib });
  // la barra de plata: en la mano del pesador y luego en el platillo derecho
  const lleva = tramo(t, W.lima, pone);
  { const hx = lerp(196, b.der[0] - 2, lleva), hy = lerp(128, b.der[1] - 4, lleva);
    const m = act(EL.pesadorSJ, 178, 158, t, { dir: 1, sostiene: t < pone ? [Math.round(hx), Math.round(hy)] : undefined, sorpresa: t > pone && t < pone + 0.8, sonrisa: t > cae });
    if (t < pone) barra(m.mano[0], m.mano[1] + 1); else barra(b.der[0], b.der[1]); }
  // Atom: entra, se sube al platillo izquierdo, sale disparado y cae mareado
  if (t < subeA) { const u = tramo(t, P7 + 0.1, subeA); atom(lerp(70, b.izq[0], u), lerp(158, b.izq[1], su(Math.max(0, (u - 0.6) / 0.4))), t, { dir: 1, pose: 'camina' }); }
  else if (t < pone) atom(b.izq[0], b.izq[1], t, { dir: 1, pose: 'brazos', cara: 'sonrisa' });
  else if (t < cae) { // el vuelo: sube hasta los pies en y 50 (la cabeza en ≈ 26) y cae junto a la balanza
    const u = (t - pone) / (cae - pone), y0 = b.izq[1], arriba = 50, y = u < 0.45 ? lerp(y0, arriba, 1 - (1 - u / 0.45) ** 2) : lerp(arriba, 158, ((u - 0.45) / 0.55) ** 2);
    T.AT.atom(R, Math.round(lerp(b.izq[0], 104, u)), Math.round(y), t, { dir: 1, pose: 'brazos', cara: 'sorpresa' });
    if (u < 0.3) for (let k = 0; k < 3; k++) R.pset(Math.round(lerp(b.izq[0], 104, u)) - 4 + k * 4, Math.round(y) + 4 + k % 2 * 3, hex('#fff4c0')); }
  else { atom(104, 158, t, { dir: 1, pose: 'quieto', cara: 'sorpresa' }); for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.1; R.pset(Math.round(104 + Math.cos(a) * 7), Math.round(128 + Math.sin(a) * 2), T.C.oroL); } }
  act(EL.mercaderLimaSJ, 262, 152, t, { dir: -1, habla: t > W.merchants && t < pone && Math.sin(t * 8) > 0, sonrisa: t > pone });
  T.portobeloDelante(R, t, o);
};

// 8. LA BODEGA SE LLENA: cada cosa baja por la escotilla cuando la voz la nombra
// las cinco mercancías, cada una con su dibujo (x, y = el centro de la base)
const PLATA = (x, y) => { for (const [dx, dy] of [[-6, 0], [6, 0], [0, -4], [-6, -4], [6, -4], [0, -8]]) barra(x + dx, y + dy, 11); };
const ORO = (x, y, t) => { T.c_cofre(R, x, y, t, { tam: 'chico', escala: 1.5, abierto: 1, emblema: null }); };
const TINTE = (x, y) => { R.rect(x - 9, y - 8, x - 1, y, K); R.rect(x - 8, y - 7, x - 2, y - 1, hex('#2a3aa8')); R.rect(x - 8, y - 7, x - 2, y - 7, hex('#5a6ad8')); R.rect(x - 8, y - 4, x - 2, y - 4, hex('#1a2470'));
  R.disco(x + 5, y - 5, 5, K); R.disco(x + 5, y - 5, 4, hex('#b02a3a')); R.rect(x + 3, y - 11, x + 7, y - 9, K); R.pset(x + 5, y - 10, hex('#d8c08a')); R.pset(x + 3, y - 7, hex('#e05a6a')); R.pset(x + 7, y - 3, hex('#801a2a')); };
const CACAO = (x, y) => { R.disco(x, y - 7, 8, K); R.disco(x, y - 7, 7, hex('#a8885a')); R.rect(x - 7, y - 1, x + 7, y, K); for (let k = 0; k < 6; k++) R.pset(x - 5 + k * 2, y - 9 + (k % 2) * 3, hex('#7a6040'));
  R.rect(x - 2, y - 16, x + 2, y - 14, K); R.pset(x, y - 15, hex('#c8a868')); for (const [dx, dy] of [[-10, 0], [-12, -1], [10, 0], [12, 0], [-9, -2]]) { R.pset(x + dx, y + dy, hex('#5a2e1a')); R.pset(x + dx + 1, y + dy, hex('#7a4228')); } };
const LOZA = (x, y) => { R.rect(x - 11, y - 12, x + 11, y, K); R.rect(x - 10, y - 11, x + 10, y - 1, hex('#c8a068')); for (let k = -9; k <= 9; k += 3) R.pset(x + k, y - 6, hex('#8a6a40')); R.rect(x - 10, y - 11, x + 10, y - 11, hex('#e0c088'));
  for (let k = -8; k <= 8; k += 2) R.pset(x + k, y - 12 - (k % 4 ? 1 : 0), hex('#e8d48a'));
  R.rect(x - 6, y - 18, x + 6, y - 13, K); R.rect(x - 5, y - 17, x + 5, y - 14, T.C.porcelana); R.rect(x - 5, y - 16, x + 5, y - 16, T.C.cobalto); R.pset(x - 2, y - 15, T.C.cobalto); R.pset(x + 2, y - 15, T.C.cobalto); R.rect(x - 3, y - 13, x + 3, y - 13, K); };
const CARGA = [[W.silver2, PLATA, 202, 172], [W.gold, ORO, 228, 172], [W.dyes, TINTE, 206, 160], [W.cocoa, CACAO, 178, 172], [W.porcelain, LOZA, 230, 156]];
const p8 = (t) => {
  const k = CARGA.filter(([c]) => t > c - 0.45).length;
  const o = { encuadre: 'bodega', carga: tramo(t, P8 + 0.3, W.china + 0.4) };
  const g = T.galeon(R, t, o);
  // el estibador recibe cada cosa que baja por la escotilla de proa (el cabo entra por arriba) y la asienta en la pila
  const actual = CARGA.findIndex(([c]) => t > c - 0.45 && t < c + 0.25), recibe = actual >= 0;
  act(EL.marinero3SJ, 112, 158, t, { dir: 1, dedo: t > W.holds && t < W.china, habla: t > W.holds && t < W.silver2 && Math.sin(t * 8) > 0, sonrisa: t > W.china });
  act(EL.estibador2SJ, 156, 170, t, { dir: 1, brazos: recibe, sonrisa: !recibe && k > 0 });
  CARGA.forEach(([c, f, x, y], i) => {
    if (t < c - 0.45) return;
    if (t > c && (f === PLATA || f === CACAO)) sombra(x, y + 1, f === PLATA ? 16 : 9, 0.4);
    const u = tramo(t, c - 0.45, c), yy = Math.round(lerp(-6, y, u)), xx = x;
    f(xx, yy, t);
    if (u < 1 || t < c + 0.25) { const top = yy - 22; for (let j = 0; j <= top; j++) { R.pset(xx, j, hex('#b89a68')); R.pset(xx + 1, j, hex('#7a6040')); } R.rect(xx - 1, top, xx + 2, top + 2, K); R.pset(xx, top + 1, hex('#9a9aa8')); }
    else if (t < c + 0.45) sombra(xx, y + 1, 9, 0.3);
  });
  T.galeonDelante(R, t, o);
};

// 9. LA FERIA: los cofres suben por la rampa; el mercader mira con las manos juntas; el cofre chico del rey
const p9 = (t) => {
  const o = { encuadre: 'feria', carga: tramo(t, P9, P10) };
  const g = T.portobelo(R, t, o);
  const rampaY = (x) => 154 - (x - 200) * 41 / 70;
  // la fila de cofres en el muelle: cinco grandes con la marca de cada mercader y el chico del rey (con su corona)
  const FILA = [[176, false, P9 + 0.1], [154, false, P9 + 1.6], [130, true, W.kings - 2.1], [106, false, 99], [84, false, 99]];
  const lleva = (t0, rey) => ida(t, t0, t0 + (rey ? 3.0 : 2.4));
  for (const [x, rey, t0] of FILA) if (t < t0 + 0.15) T.c_cofre(R, x, 164, t, rey ? { tam: 'chico', escala: 1.2 } : { tam: 'grande', escala: 0.85 });
  // el cofre del rey, que destaca en «king's»: un aro dorado que late a su alrededor
  // dos estibadores los suben por la rampa, uno tras otro
  FILA.forEach(([x0, rey, t0], i) => {
    const u = lleva(t0 + 0.15, rey); if (u <= 0 || u >= 1) return;
    const x = lerp(x0 + 6, 266, u), s = x < 200 ? lerp(166, 154, Math.min(1, (x - x0) / Math.max(1, 200 - x0))) : rampaY(x);
    const m = act(rey ? EL.marinero2SJ : i % 2 ? EL.estibador2SJ : EL.estibadorSJ, x, s, t, { dir: 1, anda: true, sostiene: [Math.round(x) + 7, Math.round(s) - 15] });
    T.c_cofre(R, m.mano[0] + 2, m.mano[1] + 3, t, rey ? { tam: 'chico', escala: 1.2 } : { tam: 'grande', escala: 0.85 });
    if (rey && t > W.kings) { destello(m.mano[0] + 2, m.mano[1] - 12, 2 + Math.floor(t * 6) % 2); const r = 12 + Math.round(2 * Math.sin(t * 8)); for (let a = 0; a < 6.28; a += 0.3) { const px = Math.round(m.mano[0] + 2 + Math.cos(a + t * 3) * r), py = Math.round(m.mano[1] - 2 + Math.sin(a + t * 3) * r * 0.75); R.pset(px, py, T.C.oroL); R.pset(px, py + 1, T.C.oroS); } }
  });
  // el mercader mira cómo suben sus cofres, con las manos juntas
  act(EL.mercaderLima2SJ, 66, 160, t, { dir: 1, sostiene: true, sorpresa: t > W.watches && t < W.watches + 0.5, triste: t > W.crates && t < W.kings, sonrisa: t > W.kings + 0.3 });
  T.portobeloDelante(R, t, o);
};

// 10. LA CASA DEL CARGADOR (Cádiz, 1706): todo lo que tienen va en el arcón con la flota
const p10 = (t) => {
  const o = { encuadre: 'casa' };
  const g = T.cadiz(R, t, o);
  const cierra = tramo(t, W.everything, W.had - 0.05);
  // el arcón abierto (x 22–74, tapa en y 126): la tapa echada atrás con su forro rojo y, dentro, las bolsas y el oro
  if (cierra < 1) { const h = Math.round(20 * Math.cos(cierra * Math.PI / 2)), y0 = 126 - h;
    R.rect(23, 124, 73, 130, K); R.rect(24, 125, 72, 129, hex('#2a1810'));
    for (let k = 0; k < 9; k++) { const x = 27 + k * 5; R.pset(x, 128, T.C.oroS); R.pset(x + 1, 127, Math.sin(t * 6 + k * 1.9) > 0.5 ? T.C.oroL : T.C.oro); }
    for (const x of [34, 50, 62]) { R.disco(x, 127, 3, K); R.disco(x, 127, 2, hex('#8a5a2e')); R.pset(x, 124, hex('#c8902e')); }
    if (h > 1) { R.rect(22, y0, 74, 125, K); R.rect(23, y0 + 1, 73, 124, hex('#6a3a22')); if (h > 5) { R.rect(26, y0 + 3, 70, 122, hex('#a8302a')); for (let y = y0 + 3; y <= 122; y += 2) R.rect(26, y, 70, y, hex('#8a2224')); R.rect(26, y0 + 3, 70, y0 + 3, hex('#d04a40')); }
      for (const x of [32, 64]) { R.rect(x - 1, 122, x + 2, 126, K); R.rect(x, 123, x + 1, 125, T.C.hierro); } } }
  // el cargador mete las bolsas de monedas; luego recibe el collar de su mujer; cierra y echa la llave
  const mete = tramo(t, P10 + 0.15, W.traders + 0.2), coge = t > W.trusting + 0.75 && t < W.everything - 0.2, guarda = tramo(t, W.trusting + 1.3, W.everything - 0.2);
  const mano = t < W.traders + 0.25 ? [lerp(80, 52, mete), lerp(132, 121, mete)] : coge ? [lerp(94, 54, guarda), lerp(130, 121, guarda)] : t < W.had ? [70, 126] : [52, 136];
  { const m = act(EL.cargadorSJ, 86, 156, t, { dir: -1, sostiene: [Math.round(mano[0]), Math.round(mano[1])], sonrisa: t > W.had + 0.3 });
    if (mete < 1) bolsa(m.mano[0], m.mano[1] + 1, t);
    if (coge && guarda < 1) { for (let k = -3; k <= 3; k++) R.pset(m.mano[0] + k, m.mano[1] + 2 + Math.round(Math.abs(k) * -0.5), T.C.oroL); R.disco(m.mano[0], m.mano[1] + 4, 1, T.C.borgona); }
    if (t > W.had) { R.rect(m.mano[0] - 1, m.mano[1] - 1, m.mano[0] + 2, m.mano[1], T.C.hierro); R.pset(m.mano[0] + 3, m.mano[1] - 1, T.C.oroS); } }
  // su mujer trae su collar desde la mesa, se lo da, y se vuelve hacia el balcón: allí, la flota
  const w = ida(t, P10 + 0.4, W.trusting + 0.7), wx = lerp(150, 104, su(w)), va = ida(t, W.everything + 0.1, E.duracion - 0.5), bx = lerp(wx, 204, su(va));
  { const m = act(EL.gaditanaSJ, bx, 160, t, { dir: va > 0 ? 1 : -1, anda: (w > 0 && w < 1) || (va > 0 && va < 1), sostiene: !coge && t < W.trusting + 0.8 ? [Math.round(bx) - 10, 134] : t > E.duracion - 1.2 ? [Math.round(bx) + 12, 124] : undefined, triste: va >= 1 });
    if (!coge && t < W.trusting + 0.8) { for (let k = -3; k <= 3; k++) R.pset(m.mano[0] + k, m.mano[1] + 2 + Math.round(Math.abs(k) * -0.5), T.C.oroL); R.disco(m.mano[0], m.mano[1] + 4, 1, T.C.borgona); } }
  T.cadizDelante(R, t, o);
};

const efectos = [[W.grandson, 'toc'], [W.war, 'boom'], [W.piling + 0.3, 'pop'], [W.ten, 'tic'], [W.sails, 'campana'], [W.general, 'whoosh'],
  [W.reaches, 'golpecito'], [W.merchants + 0.5, 'toc'], [W.silver + 0.15, 'boing'], [W.andesFin + 0.9, 'golpecito'],
  [W.silver2, 'golpecito'], [W.porcelain, 'golpecito'], [W.kings, 'brillo'], [W.had, 'cerrojo']];
const año = (t) => t < P2 ? 1700 : t < P3 ? 1702 : t < P4 ? Math.round(lerp(1702, 1706, tramo(t, P3, P4 - 0.5))) : t < P6 ? 1706 : t < P7 ? Math.round(lerp(1706, 1708, tramo(t, P6 + 0.3, W.portobelo))) : t < P10 ? 1708 : 1706;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { cartela: '1700', efectos, año });
''')
