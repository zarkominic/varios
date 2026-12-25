E = {}

# ── lo común a las dos escenas: sombras, búferes, cielo y mar de los insertos, el tablero de palo de rosa y el
#    «grande» (un objeto de c_gagCS pintado a escala de inserto, píxel a píxel)
COMUN = r'''
const rd = Math.round, ease = (u) => u * u * (3 - 2 * u);
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const K = hex('#141018');
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const osc = (x, y, a) => { x = rd(x); y = rd(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), K, a)); };
const aclara = (x, y, c, a) => { x = rd(x); y = rd(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const sombra = (cx, y, w = 7, a = 0.42) => { for (let i = -w; i <= w; i++) { osc(cx + i, y, a); if (Math.abs(i) < w - 2) osc(cx + i, y + 1, a * 0.7); } };
// un chibi por su CENTRO, con la sombra pegada a los pies
const act = (def, cx, suelo, t, o = {}, conSombra = true) => { if (conSombra) sombra(cx, suelo, 7); return R.actor(def, rd(cx - 7), rd(suelo), t, o); };
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const trama = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// degradado tramado de franjas (cols de arriba abajo) entre y0 e y1
const grad = (y0, y1, cols) => { const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k;
    for (let x = 0; x < 320; x++) R.pset(x, y, f > trama(x, y) ? cols[k + 1] : cols[k]); } };
// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) en (cx, cy)
const nube = (cx, cy, w, c) => { const h = Math.max(3, rd(w * 0.32));
  for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const bul = Math.sin((i / w + 1) * 4.1 + cx * 0.01) * 0.25 + 0.75, e = (i / w) ** 2 + (j / (h * bul)) ** 2;
    if (e > 1 || j > h * 0.55) continue; const x = rd(cx + i), y = rd(cy + j); if (x < 0 || x > 319 || y < 0) continue;
    R.pset(x, y, j > h * 0.18 ? c[0] : j < -h * 0.35 && i < w * 0.4 ? c[2] : c[1]); } };
// tres capas de nubes a tres velocidades (lejos lentas y pequeñas)
const nubes = (t, c, y0 = 26, k0 = 0) => { for (let k = 0; k < 7; k++) { const capa = k % 3, v = [1.2, 2.6, 4.5][capa], w = [10, 16, 24][capa], y = y0 + [10, 4, -4][capa] + rd(hh(k, k0, 2) * 18);
  const W = 320 + 2 * w + 40, x = ((hh(k, k0, 1) * W + t * v) % W) - w - 20; nube(x, y, w + rd(hh(k, k0, 3) * 6), c); } };
// gaviotas que aletean
const gaviotas = (t, n, y0, y1, col, k0 = 0) => { for (let k = 0; k < n; k++) { const v = 6 + hh(k, k0, 5) * 6, W = 360, x = rd(((hh(k, k0, 6) * W + t * v) % W) - 20), y = rd(y0 + hh(k, k0, 7) * (y1 - y0) + Math.sin(t * 0.9 + k) * 2);
  const a = Math.sin(t * 9 + k * 2) > 0 ? -1 : 0; R.pset(x, y, col); R.pset(x - 1, y + a, col); R.pset(x - 2, y + a, col); R.pset(x + 1, y + a, col); R.pset(x + 2, y + a, col); if (x >= 278 && x <= 318 && y <= 44) continue; } };
// el mar de los insertos: rayas de ola que corren y brillos
const olas = (t, hor, c, k0 = 0) => { for (let k = 0; k < 70; k++) { const y = rd(hor + 2 + (179 - hor) * hh(k, k0, 11) ** 1.4), d = (y - hor) / (180 - hor), L = rd(3 + d * 16), v = 2 + d * 7;
  const x = rd(((hh(k, k0, 12) * 380 + t * v) % 380) - 30); R.linea(x, y, x + L, y, k % 3 ? c[0] : c[1]); if (k % 5 === 0) R.linea(x + 2, y - 1, x + L - 3, y - 1, c[2]); } };
// llovizna fina (gris)
const llovizna = (t, col, n = 60) => { for (let k = 0; k < n; k++) { const x = rd((hh(k, 3, 1) * 340 + t * 30) % 340) - 10, y = rd((hh(k, 3, 2) * 200 + t * 140) % 200) - 10; aclara(x, y, col, 0.45); aclara(x - 1, y - 2, col, 0.3); } };
// el tablero de palo de rosa de los insertos: vetas que ondulan, los poros, las juntas de las tablas y el canto
const tablero = (k, extra) => horno('tablero' + k, () => { const C0 = hex('#5a2218'), C1 = hex('#6e2c1e'), C2 = hex('#84382a'), C3 = hex('#9a4a34'), CJ = hex('#2a0e0a');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tb = Math.floor((y + 6) / 44), yy = y + tb * 17;
    const v = Math.sin(x * 0.045 + Math.sin(yy * 0.21 + tb) * 2.2 + Math.sin(x * 0.013 + tb * 3) * 1.6) * 0.5 + 0.5 + (hh(x >> 2, yy, tb) - 0.5) * 0.18;
    let c = v > 0.82 ? C3 : v > 0.58 ? C2 : v > 0.3 ? C1 : C0; if (hh(x, y, 9) > 0.985) c = C0; if ((y + 6) % 44 === 0) c = CJ; if ((y + 6) % 44 === 1) c = C3;
    R.pset(x, y, c); }
  // la luz de la lámpara que cae de arriba a la izquierda
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 60, (y - 20) * 1.3) / 260; if (d < 1 && (1 - d) * 0.35 > trama(x, y)) aclara(x, y, hex('#ffcf90'), 0.22); else if (d > 1.05) osc(x, y, Math.min(0.35, (d - 1.05) * 0.8)); }
  if (extra) extra(); });
// «grande»: pinta f() en un búfer aparte sobre el color clave y lo copia a escala s con la esquina en (x0, y0); lo
// oscurecido por las sombras de c_gagCS sobre el color clave se copia como sombra
let TMP = null;
const KEY = hex('#ff00ff');
const grande = (W, H, x0, y0, s, f, post) => { TMP ??= R.nuevo(); const prev = R.usar(TMP); const B = R.buf; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B[y * 320 + x] = KEY;
  const r = f(); if (post) post(); R.usar(prev);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = B[y * 320 + x]; if (c === KEY) continue; const cr = c & 255, cg = (c >>> 8) & 255, cb = (c >>> 16) & 255;
    const sh = cg < 40 && cr > 60 && Math.abs(cr - cb) < 14;
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const X = rd(x0 + x * s + i), Y = rd(y0 + y * s + j); if (sh) osc(X, Y, 1 - cr / 255); else R.pset(X, Y, c); } }
  return r; };
// el sello rojo cuadrado con su greca blanca (la marca de c_gagCS), a escala s, con el centro en (cx, cy)
const marca = (cx, cy, s, a = 1) => { const ROJ = hex('#b8202a'), ROJ2 = hex('#d84a3a'), BL = hex('#f4ead8');
  for (let j = -3; j <= 2; j++) for (let i = -3; i <= 2; i++) { const b = i === -3 || i === 2 || j === -3 || j === 2, g = (i === -1 && j < 1) || (j === -1 && i > -2) || (i === 1 && j === 0);
    for (let q = 0; q < s; q++) for (let p = 0; p < s; p++) { const X = rd(cx + i * s + p), Y = rd(cy + j * s + q); if (hh(X, Y, 4) > a + 0.1) continue; R.pset(X, Y, g && !b ? BL : (hh(X >> 1, Y >> 1, 7) > 0.85 ? ROJ2 : ROJ)); } } };
// un saco de arroz de estera (w × h) con la boca atada, apoyado en (cx, y)
const saco = (cx, y, w = 9, h = 8, col = '#c8b07a') => { const c = hex(col), cs = mez(c, K, 0.35), cl = mez(c, hex('#fff6e0'), 0.35);
  for (let j = 0; j < h; j++) { const ww = rd(w / 2 - (j < 2 ? 2 - j : 0) - (j > h - 2 ? 1 : 0)); for (let i = -ww; i <= ww; i++) R.pset(rd(cx + i), rd(y - j), i === -ww || i === ww || j === 0 ? K : i < -ww + 2 ? cl : i > ww - 2 ? cs : (i + j) % 3 === 0 ? cs : c); }
  R.linea(rd(cx - w / 2 + 1), rd(y - h), rd(cx + w / 2 - 1), rd(y - h), K); R.pset(rd(cx), rd(y - h - 1), K); R.pset(rd(cx - 1), rd(y - h - 1), cs); R.pset(rd(cx + 1), rd(y - h - 1), cs); };
// un cofrecito lacado con herrajes, apoyado en (cx, y)
const cofre = (cx, y, w = 10, h = 7) => { const L = hex('#8a1e1a'), LS = hex('#5a1210'), D = hex('#d8a838'); cx = rd(cx); y = rd(y);
  R.rect(cx - w / 2, y - h, cx + w / 2, y, K); R.rect(cx - w / 2 + 1, y - h + 1, cx + w / 2 - 1, y - 1, L); R.rect(cx - w / 2 + 1, y - h + 1, cx + w / 2 - 1, y - h + 2, mez(L, hex('#ffffff'), 0.25)); R.rect(cx - w / 2 + 1, y - 2, cx + w / 2 - 1, y - 1, LS);
  R.pset(cx, y - h + 3, D); R.pset(cx, y - h + 4, D); R.pset(cx - w / 2 + 1, y - h + 1, D); R.pset(cx + w / 2 - 1, y - h + 1, D); };
'''

E['cs-viuda'] = ('La viuda al mando', '''// CS-VIUDA (frases 11–13), 1807, cartela «1807». Diez planos:
// 1. «Zheng Yi died»: el junco de Zheng Yi, solo, en un mar gris de llovizna; en «died» la bandera roja baja a media asta.
// 2. «a war among his captains… didn't wait»: la cubierta de popa desde lo alto; cuatro capitanes discuten de dos en
//    dos; en «war» uno golpea la escotilla; en «didn't wait» ella sube por abajo y todos se callan y se vuelven.
// 3. «One by one, she won over…»: la cámara de popa (gris); un pariente y dos capitanes pasan por turnos ante ella: en
//    «One» un apretón de manos, en «relatives» le entrega un sello, en «captains» otro apretón; se quedan a su lado.
// 4. «the red flag was hers… she chose Zhang Bao»: la carta; la ficha roja, apagada y acosada por las otras, salta en
//    «hers», se ilumina y le sube la banderita; las demás se apartan e inclinan; Atom deja delante una roja pequeña.
// 5. «a fisherman's son… later adopted»: la cala (1798): Zhang Bao chico remienda la red; Zheng Yi sale de detrás de la
//    roca y se le acerca; en «adopted» le pone la mano en el hombro y el chico sonríe.
// 6. «He led the battles»: la flota en el mar abierto con fogonazos lejanos; Zhang Bao, adulto, en la toldilla del junco
//    de delante, señala en «battles» y sus hombres corren a proa.
// 7. «the money and the alliances… married»: la mesa de la cámara de cerca; ella pasa una moneda al montón en «money»,
//    sella una carta en «alliances»; Zhang Bao llega a su lado; en «married» un cordón rojo une sus dos tazas (1810).
// 8. «a written code»: inserto en la mesa de palo de rosa: el pincel escribe las columnas del código (trazos sin
//    letras); en «obeyed» baja el sello; en «himself» una moneda que se escapaba vuelve rodando al montón.
// 9. «every sack of rice and every coin…»: la cubierta (gris): el escribiente apunta cada saco y cada cofre; la cola
//    pasa al montón; uno se mete un saquito bajo la camisa, el escribiente lo mira y en «shared out» lo devuelve.
// 10. «punished hard»: inserto: el sello de jade baja de golpe sobre el libro en «hard»; la tinta salpica y el tintero
//    tiembla. Ningún castigo a la vista.''', COMUN + r'''
const P2 = en('murio', 0.2007), P3 = en('murio', 0.5964), P4 = en('murio', 0.8659), P5 = en('zhangbao', 0.1730), P6 = en('zhangbao', 0.4860),
  P7 = en('zhangbao', 0.7619), P8 = en('codigo', 0.0007), P9 = en('codigo', 0.3806), P10 = en('codigo', 0.7892);
const DIED = en('murio', 0.1502), WAR = en('murio', 0.3773), QING = en('murio', 0.4909), DIDNT = en('murio', 0.5333);
const ONE = en('murio', 0.6021), REL = en('murio', 0.7283), CAPT = en('murio', 0.8028);
const HERS = en('murio', 0.9703), ZB = en('zhangbao', 0.1062);
const ZHENGYI = en('zhangbao', 0.2356), CAPTURED = en('zhangbao', 0.3141), ADOPTED = en('zhangbao', 0.4266);
const LED = en('zhangbao', 0.6038), BATTLES = en('zhangbao', 0.6271), RAN = en('zhangbao', 0.6791);
const MONEY = en('zhangbao', 0.7725), ALLI = en('zhangbao', 0.8075), YEARS = en('zhangbao', 0.8839), MARRIED = en('zhangbao', 0.9635);
const WRITTEN = en('codigo', 0.0726), ORDERS = en('codigo', 0.1643), OBEYED = en('codigo', 0.1999), KEPT = en('codigo', 0.2744), HIMSELF = en('codigo', 0.3297);
const SACK = en('codigo', 0.4290), COIN = en('codigo', 0.5321), WDOWN = en('codigo', 0.5703), CLERK = en('codigo', 0.6467), SHARED = en('codigo', 0.7103);
const PUN = en('codigo', 0.9343), HARD = en('codigo', 0.9598);

// 1 · el junco de Zheng Yi, solo en el mar gris; la bandera baja a media asta en «died»
const GRIS = { cielo: ['#7a848a', '#8c969a', '#a0a8aa', '#b2b8b8'].map(hex), mar: ['#6a767c', '#58646a', '#4a565c', '#3c474d', '#323c42'].map(hex),
  nube: ['#6e787e', '#8e989c', '#b4bab8'].map(hex), ola: ['#7e8a8e', '#3a444a', '#a4aeae'].map(hex) };
const p1 = (t) => {
  R.copiar(horno('v1', () => { grad(0, 96, GRIS.cielo); grad(97, 179, GRIS.mar);
    // islas lejanas en la bruma, dos términos
    for (const [x0, w, hgt, c] of [[-10, 90, 12, '#7c868a'], [70, 60, 7, '#848e90'], [214, 120, 14, '#768084'], [250, 50, 20, '#6e787c']]) for (let i = 0; i < w; i++) { const hh2 = rd(hgt * Math.sin(i / w * Math.PI) ** 0.7 * (0.8 + hh(i >> 2, x0, 1) * 0.3)); for (let j = 0; j < hh2; j++) R.pset(x0 + i, 96 - j, (j + i) % 7 ? hex(c) : mez(hex(c), K, 0.1)); } }));
  nubes(t, GRIS.nube, 18, 3);
  // velas lejanas en el horizonte que se mueven despacio
  for (let k = 0; k < 4; k++) { const x = rd(((hh(k, 5, 1) * 360 + t * 1.5) % 360) - 20), y = 95; R.linea(x, y - 6, x, y, hex('#5a6266')); R.poligono([[x + 1, y - 6], [x + 4, y - 4], [x + 1, y - 1]], hex('#6a5a58')); }
  gaviotas(t, 3, 40, 70, hex('#3a4248'), 2);
  olas(t, 97, GRIS.ola, 1);
  const arr = 0.5 * ease(tramo(t, DIED - 0.25, DIED + 1.1));
  T.c_junco(R, 166, 158, t, { escala: 1.25, luz: 'gris', gente: false, arria: arr, velas: 'medias', cabecea: 0.7, reflejo: true, faroles: false });
  // la espuma de delante y la llovizna
  for (let k = 0; k < 10; k++) { const x = rd(((hh(k, 9, 1) * 360 + t * 9) % 360) - 20), y = 168 + (k % 4) * 3; R.linea(x, y, x + 6 + (k % 3) * 3, y, GRIS.ola[2]); }
  llovizna(t, hex('#d8dcdc'), 70);
};

// 2 · la cubierta de popa desde lo alto (gris): los capitanes discuten; ella llega
const p2 = (t) => {
  const o = { encuadre: 'popa', camara: 'cerca', hora: 'gris', humo: 0.3, cierra: 0.5 };
  T.junco(R, t, o);
  // la escotilla que salta con el golpe
  const golpe = t > WAR && t < WAR + 0.35; if (golpe) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, d = (t - WAR) * 40; aclara(160 + Math.cos(a) * d * 1.4, 128 + Math.sin(a) * d * 0.6, hex('#d8d0c0'), 0.6); } }
  const llega = ease(tramo(t, DIDNT - 0.5, DIDNT + 0.8)), cy = rd(lerp(204, 174, llega)), callan = t > DIDNT + 0.1;
  const fase = (k) => Math.sin(t * 5.5 + k * 1.7) > 0.1;
  const mira = (cx) => (callan ? (cx < 160 ? 1 : -1) : null);
  const hablan = (k) => !callan && t > P2 + 0.2 && Math.floor(t * 1.6 + k) % 2 === 0 && fase(k);
  // pareja del fondo, a los lados de la escotilla
  act(EL.capitanNegroCS, 140, 136, t, { dir: mira(140) ?? 1, enfado: !callan, habla: hablan(0), sostiene: t > WAR - 0.25 && t < WAR + 0.4 ? [151, t < WAR ? 116 : 128] : undefined, sorpresa: callan && t < DIDNT + 1.2 });
  act(EL.capitanBlancoCS, 182, 136, t, { dir: mira(182) ?? -1, habla: hablan(1), dedo: !callan && t > WAR + 0.4, sorpresa: callan && t < DIDNT + 1.2 });
  // pareja de delante
  act(EL.capitanVerdeCS, 128, 160, t, { dir: mira(128) ?? 1, habla: hablan(2), dedo: !callan && t > P2 + 1.5 && t < WAR, enfado: true });
  act(EL.pirata2CS, 196, 160, t, { dir: mira(196) ?? -1, habla: hablan(3), brazos: !callan && t > QING - 1.2 && t < DIDNT, sorpresa: callan && t < DIDNT + 1.4 });
  if (t > WAR && t < WAR + 0.8) R.icono('!', 146, rd(104 - (t - WAR) * 8), hex('#ffd040'), K, 1);
  // ella sube por la escala de abajo y se planta en el centro
  if (llega > 0) act(EL.chingCS, 160, cy, t, { dir: 1, anda: llega < 1, dedo: llega >= 1 && t > DIDNT + 1.0 });
  T.juncoDelante(R, t, o);
  llovizna(t, hex('#d0d6d8'), 40);
};

// 3 · la cámara de popa (gris): uno a uno pasan ante ella; apretón, sello, apretón
const p3 = (t) => {
  const o = { encuadre: 'camara', camara: 'general', hora: 'gris' };
  T.junco(R, t, o);
  const citas = [[EL.mujerFlotaCS, ONE + 0.15, 104, 236, 'mano'], [EL.capitanBlancoCS, REL, 80, 256, 'sello'], [EL.capitanVerdeCS, CAPT, 56, 276, 'mano']];
  const lista = [];
  citas.forEach(([def, tk, q, fin, tipo], k) => {
    const a = ease(tramo(t, tk - 1.0, tk - 0.2)), b = ease(tramo(t, tk + 0.55, tk + 1.3));
    const cx = b > 0 ? lerp(190, fin, b) : lerp(q, 190, a), su = b > 0 ? lerp(166, 162, b) : 166, anda = (a > 0 && a < 1) || (b > 0 && b < 1);
    const saluda = t > tk - 0.2 && t < tk + 0.55, tiene = tipo === 'sello' && t > tk;
    lista.push({ su, f: () => {
      const r = act(def, cx, su, t, { dir: b > 0 && b < 1 ? 1 : b >= 1 ? -1 : 1, anda, sostiene: saluda ? [199, 150] : tiene ? true : undefined, sonrisa: t > tk, habla: !anda && !saluda && t < tk - 1.0 && Math.sin(t * 6 + k) > 0.3 });
      if (tiene && !saluda) T.c_gagCS(R, r.mano[0] + 1, r.mano[1] + 8, t, { tipo: 'sello', alto: 0, pegado: true });
    } });
  });
  // ella, junto a la mesa
  const s2 = citas[1][1], daSello = t > s2 - 0.7 && t <= s2;
  const qs = citas.find(([, tk]) => t > tk - 0.2 && t < tk + 0.55);
  lista.push({ su: 156, f: () => { const r = act(EL.chingCS, 212, 156, t, { dir: -1, sostiene: qs || daSello ? [199, 148] : undefined, sonrisa: t > ONE, habla: !qs && Math.sin(t * 5) > 0.4 && t > CAPT + 0.6 });
    if (daSello || (qs && qs[4] === 'sello' && t <= s2)) T.c_gagCS(R, r.mano[0] - 1, r.mano[1] + 8, t, { tipo: 'sello', alto: 0, pegado: true }); } });
  lista.sort((p, q) => p.su - q.su).forEach((p) => p.f());
  // el apretón: un destellito entre las dos manos
  for (const [, tk] of citas) if (t > tk && t < tk + 0.35) for (const [dx, dy] of [[0, -4], [3, -3], [-3, -3]]) R.pset(199 + dx, 146 + dy, hex('#fff2b0'));
  T.juncoDelante(R, t, o);
};

// 4 · la carta: la bandera roja es suya; Atom pone delante la ficha de Zhang Bao
const p4 = (t) => {
  const r = T.carta(R, t, { camara: 'general' });
  const tr = r.tramos ?? { verde: [64, 136], blanca: [116, 156], negra: [128, 124], roja: [170, 126], azul: [218, 116], amarilla: [262, 96] };
  const sube = tramo(t, HERS - 0.35, HERS + 0.35), arco = Math.sin(sube * Math.PI), vuelve = ease(tramo(t, HERS + 0.1, HERS + 0.9));
  const [rx, ry] = tr.roja, fichas = [];
  for (const c of ['verde', 'blanca', 'negra', 'azul', 'amarilla']) { const [x, y] = tr[c], k = c.length;
    // antes de «hers» se arriman a la roja, dando saltitos; después vuelven a su sitio y se inclinan (un saltito) ante ella
    const arr = 0.32 * ease(tramo(t, P4 + 0.2, P4 + 0.9)) * (1 - vuelve), fx = x + (rx - x) * arr, fy = y + (ry - y) * arr;
    const salto = t < HERS ? Math.max(0, Math.sin(t * 7 + k)) * 0.35 : Math.max(0, Math.sin(tramo(t, HERS + 0.9 + k * 0.08, HERS + 1.4 + k * 0.08) * Math.PI)) * 0.5;
    fichas.push({ y: fy, f: () => T.c_ficha(R, rd(fx), rd(fy), t, { color: c, escala: 1.25, dir: fx < rx ? 1 : -1, salto, luz: t < HERS ? 1 : 0.75 }) }); }
  fichas.push({ y: ry, f: () => { const cre = ease(tramo(t, HERS - 0.1, HERS + 0.5));
    if (cre > 0) for (let j = -14; j <= 14; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i, j * 1.4) / 20; if (d < 1 && (1 - d) * 0.6 * cre > trama(rx + i, ry - 8 + j)) aclara(rx + i, ry - 8 + j, hex('#fff0b0'), 0.35); }
    const q = T.c_ficha(R, rx, ry, t, { color: 'roja', escala: 1.0 + 0.55 * cre, salto: arco, brillo: t > HERS && t < HERS + 0.6 ? 1 : 0, luz: t < HERS ? 0.4 : 1, dir: t < HERS ? -1 : 1 });
    // la banderita roja sube por su asta
    const top = q?.tope ?? [rx, ry - 18 - rd(arco * 8)], ub = ease(tramo(t, HERS, HERS + 0.7)), ax = rd(top[0]) + 2, ay = rd(top[1]);
    if (ub > 0) { R.linea(ax, ay, ax, ay - 9, hex('#3a2418')); const by = rd(ay - 1 - ub * 7), ond = Math.sin(t * 8) > 0 ? 1 : 0;
      R.poligono([[ax + 1, by], [ax + 7, by + 1 + ond], [ax + 1, by + 4]], K); R.poligono([[ax + 1, by + 1], [ax + 6, by + 1 + ond], [ax + 1, by + 3]], hex('#d8202a')); } } });
  // la fichita de Zhang Bao: Atom la trae y la deja delante de la roja
  const pone = t > ZB, fxz = 186, fyz = 140;
  if (pone) fichas.push({ y: fyz, f: () => T.c_ficha(R, fxz, fyz, t, { color: 'roja', escala: 0.85, brillo: t < ZB + 0.5 ? 1 : 0 }) });
  fichas.sort((a, b) => a.y - b.y).forEach((p) => p.f());
  const va = ease(tramo(t, ZB - 2.0, ZB - 0.25)), ax = rd(lerp(316, 202, va)), at = T.AT.atom(R, ax, 152, t, { dir: -1, pose: va > 0 && va < 1 ? 'camina' : !pone ? 'sostiene' : t < ZB + 0.9 ? 'senala' : 'quieto', cara: pone ? 'sonrisa' : 'normal' });
  if (!pone && va > 0) T.c_ficha(R, rd(at.mano[0]) - 1, rd(at.mano[1]) + 7, t, { color: 'roja', escala: 0.85 });
  T.cartaDelante(R, t, { camara: 'general' });
};

// 5 · la cala (1798): Zhang Bao chico con su red; Zheng Yi se le acerca y lo adopta
const p5 = (t) => {
  const o = { encuadre: 'islas', camara: 'cerca', hora: 'dia' };
  T.costa(R, t, o);
  // la red tendida en la arena con sus corchos
  const RD = hex('#6a5a3a'), CO = hex('#e0a040');
  for (let i = 0; i <= 8; i++) { R.linea(214 + i * 4, 164, 210 + i * 5, 174, RD); } for (let j = 0; j < 3; j++) R.linea(210, 164 + j * 4 + 2, 254, 164 + j * 4 + 2, RD);
  for (let i = 0; i < 5; i++) { R.pset(212 + i * 10, 163, CO); R.pset(213 + i * 10, 163, CO); }
  const llega = tramo(t, P5 + 0.3, CAPTURED + 0.5), zx = lerp(-14, 176, llega);
  const mano = t > ADOPTED - 0.15;
  act(EL.zhengyiCS, zx, 160, t, { dir: 1, anda: llega > 0 && llega < 1, habla: llega >= 1 && !mano && Math.sin(t * 6) > 0, sostiene: mano ? [192, 146] : undefined, sonrisa: mano });
  const tira = Math.sin(t * 4) > 0 ? 1 : 0;
  act(EL.zhangbaoNinoCS, 199, 160, t, { dir: llega > 0.6 ? -1 : 1, sostiene: !mano && llega < 0.7 ? [212, 158 + tira] : undefined, sorpresa: llega > 0.6 && t < ADOPTED - 0.6, sonrisa: t > ADOPTED });
  if (t > ADOPTED + 0.1 && t < ADOPTED + 1.1) { const u = tramo(t, ADOPTED + 0.1, ADOPTED + 1.1); for (const dx of [-4, 4]) R.pset(rd(196 + dx), rd(136 - u * 6), hex('#fff2b0')); }
  T.costaDelante(R, t, o);
};

// 6 · mar abierto: la flota con fogonazos lejanos; Zhang Bao manda desde la toldilla del junco de delante
const p6 = (t) => {
  const o = { encuadre: 'flota', camara: 'general', hora: 'dia', humo: 0.5 };
  T.costa(R, t, o);
  const x = 150 + (t - P6) * 4, r = T.c_junco(R, x, 194, t, { escala: 1.0, gente: false, estela: 1, cabecea: 0.5 });
  const su = (xx) => rd(r.sueloEn ? r.sueloEn(xx) : 162);
  const corre = tramo(t, BATTLES + 0.1, BATTLES + 0.9), [l0] = r.libre ?? [x - 14, x + 25];
  const p1x = l0 + 6 + corre * 14, p2x = l0 + 30 + corre * 16;
  R.actor(EL.pirataCS, rd(p1x - 7), su(p1x), t, { dir: 1, anda: corre > 0 && corre < 1, brazos: corre >= 1 && t < RAN + 0.6 });
  R.actor(EL.pirata3CS, rd(p2x - 7), su(p2x), t, { dir: corre > 0 ? 1 : -1, anda: corre > 0 && corre < 1, habla: corre === 0 && Math.sin(t * 5) > 0.5 });
  const [px, py] = r.popaAlta ?? [x - 27, 153];
  R.actor(EL.zhangbaoCS, rd(px - 7), rd(py), t, { dir: 1, dedo: t > LED && t < RAN + 1.2, habla: t > BATTLES - 0.2 && t < BATTLES + 1.0 && Math.sin(t * 12) > 0 });
  if (t > BATTLES && t < BATTLES + 0.7) R.icono('!', rd(px - 3), rd(py - 40 - (t - BATTLES) * 6), hex('#ffd040'), K, 1);
};

// 7 · la mesa de la cámara de cerca: el dinero, las alianzas y la boda
const p7 = (t) => {
  const o = { encuadre: 'camara', camara: 'cerca', hora: 'atardecer', cuenta: t < MONEY };
  T.junco(R, t, o);
  const llega = ease(tramo(t, ALLI + 0.6, YEARS - 0.1)), zx = lerp(262, 224, llega), mira = t > YEARS;
  act(EL.zhangbaoCS, zx, 153, t, { dir: -1, anda: llega > 0 && llega < 1, sonrisa: mira, habla: t > YEARS + 0.2 && t < MARRIED - 0.4 && Math.sin(t * 6) > 0.3 }, false);
  const sella = tramo(t, ALLI - 0.3, ALLI + 0.6), moneda = tramo(t, MONEY - 0.15, MONEY + 0.45);
  const objetivo = moneda > 0 && moneda < 1 ? [174, 148] : sella > 0 && sella < 1 ? [176, 146] : undefined;
  act(EL.chingCS, 162, 153, t, { dir: 1, sostiene: objetivo, sonrisa: mira, habla: !objetivo && t < ALLI - 0.3 && Math.sin(t * 7) > 0.4 }, false);
  T.juncoDelante(R, t, o);
  // la moneda que se desliza al montón
  if (moneda > 0 && moneda < 1) T.c_gagCS(R, rd(lerp(176, 226, ease(moneda))), 161 - rd(Math.sin(moneda * Math.PI) * 3), t, { tipo: 'moneda', gira: true });
  // el sello sobre la carta del rollo
  if (sella > 0) T.c_gagCS(R, 184, 165, t, { tipo: 'sello', estampa: sella, alto: sella >= 1 ? undefined : undefined });
  // las dos tazas y el cordón rojo que las une en «married»
  const taza = (x) => { R.rect(x - 5, 158, x + 5, 167, K); R.rect(x - 4, 159, x + 4, 166, hex('#f0f0f4')); R.rect(x - 4, 162, x + 4, 163, hex('#3a5ab8')); R.pset(x - 2, 164, hex('#3a5ab8')); R.pset(x + 2, 164, hex('#3a5ab8')); R.rect(x - 4, 159, x + 4, 159, hex('#8a5a2a')); R.rect(x + 3, 160, x + 4, 166, hex('#c8c8d4')); R.rect(x - 3, 168, x + 3, 168, mez(hex('#7a4a2a'), K, 0.5)); };
  if (t > YEARS - 0.3) { taza(206); taza(246); for (let k = 0; k < 3; k++) { const vy = rd(156 - ((t * 6 + k * 3) % 10)); aclara(206 + Math.sin(t * 3 + k) * 1.5, vy, hex('#ffffff'), 0.35); aclara(246 + Math.sin(t * 3 + k + 1) * 1.5, vy, hex('#ffffff'), 0.3); } }
  const cu = ease(tramo(t, MARRIED - 0.5, MARRIED + 0.4));
  if (cu > 0) { const n = rd(30 * cu); for (let i = 0; i <= n; i++) { const xx = 211 + i, yy = rd(161 - Math.sin(i / 30 * Math.PI) * 7); R.pset(xx, yy, hex('#ff4a3a')); R.pset(xx, yy + 1, hex('#d8202a')); R.pset(xx, yy + 2, hex('#7a1018')); }
    if (cu >= 1 && t < MARRIED + 1.2) { const b = rd((t - MARRIED) * 10) % 2; for (const [dx, dy] of [[0, 0], [-1, 1], [1, 1], [0, -3], [-4, -1], [4, -1]]) R.pset(226 + dx, 150 - b + dy, hex('#fff2b0')); } }
};

// 8 · inserto: el código escrito sobre la mesa de palo de rosa
const p8 = (t) => {
  // la mesa con la piedra de tinta y su charco que brilla, el reposapinceles, el cuenco del agua y las monedas
  R.copiar(tablero(1, () => {
    // la piedra de tinta: losa ovalada tallada, con su pozo de tinta y la barra de tinta apoyada
    const PI = hex('#2e2a2e'), PIL = hex('#4a4450'), PIS = hex('#1a161c');
    for (let j = -30; j <= 30; j++) for (let i = -24; i <= 24; i++) { const e = (i / 24) ** 2 + (j / 30) ** 2; if (e > 1) continue; R.pset(48 + i, 124 + j, e > 0.86 ? K : e > 0.72 ? (i + j < 0 ? PIL : PIS) : PI); }
    for (let j = -12; j <= 12; j++) for (let i = -14; i <= 14; i++) { const e = (i / 14) ** 2 + (j / 12) ** 2; if (e < 1) R.pset(48 + i, 106 + j, e > 0.8 ? PIS : hex('#0e0a10')); }
    for (let j = 0; j < 6; j++) for (let i = -10; i <= 10; i++) if ((i / 10) ** 2 + (j / 6) ** 2 < 1) R.pset(48 + i, 134 + j, hex('#141016'));
    R.rect(62, 140, 92, 148, K); R.rect(63, 141, 91, 147, hex('#1e1a20')); R.rect(63, 141, 91, 142, hex('#3a3440')); R.rect(84, 141, 91, 147, hex('#c8a040')); R.pset(70, 144, hex('#d8b050')); R.pset(74, 144, hex('#d8b050'));
    // el reposapinceles de porcelana en forma de montes, con dos pinceles
    const PO = hex('#e8eef4'), PA = hex('#4a6ab0');
    R.poligono([[226, 76], [236, 62], [244, 72], [254, 56], [264, 72], [272, 64], [282, 76]], K); R.poligono([[228, 75], [236, 64], [244, 73], [254, 58], [264, 73], [272, 66], [280, 75]], PO);
    for (const [x, y] of [[236, 70], [254, 66], [272, 72]]) { R.pset(x, y, PA); R.pset(x + 1, y + 1, PA); }
    for (const yb of [60, 66]) { R.linea(206, yb + 4, 296, yb - 2, K); R.linea(206, yb + 5, 296, yb - 1, hex('#c8a868')); R.linea(207, yb + 6, 296, yb, hex('#8a7040')); R.rect(200, yb + 3, 207, yb + 7, K); R.rect(201, yb + 4, 206, yb + 6, hex('#2a2420')); }
    // el cuenco del agua, de porcelana azul y blanca
    R.disco(150, 104, 18, K); R.disco(150, 104, 16, hex('#e8eef4')); R.disco(150, 104, 11, hex('#6a8ab8')); for (let i = 0; i < 12; i++) R.pset(150 + rd(Math.cos(i * 0.52) * 14), 104 + rd(Math.sin(i * 0.52) * 14), hex('#2a4a9a'));
    // las dos pilas de monedas de plata (de canto, con su agujero cuadrado arriba)
    const pila = (cx, by, n) => { for (let k = 0; k < n; k++) { const y = by - k * 3; R.rect(cx - 8, y - 3, cx + 8, y + 1, K); R.rect(cx - 7, y - 2, cx + 7, y, hex('#9aa0aa')); R.rect(cx - 7, y - 2, cx + 7, y - 2, hex('#d8dce4')); }
      const y = by - n * 3; for (let j = -3; j <= 3; j++) for (let i = -8; i <= 8; i++) if ((i / 8) ** 2 + (j / 3) ** 2 <= 1) R.pset(cx + i, y + j, (i / 8) ** 2 + (j / 3) ** 2 > 0.7 ? K : j < 0 ? hex('#e8ecf2') : hex('#b8bcc6'));
      R.rect(cx - 2, y - 1, cx + 2, y, K); };
    pila(118, 150, 5); pila(140, 154, 3);
    // un rollo atado con su cinta roja, arriba a la izquierda (fuera de la barra del año)
    R.rect(40, 30, 104, 42, K); R.rect(41, 31, 103, 41, hex('#e8dcbc')); R.rect(41, 31, 103, 32, hex('#f8f0dc')); R.rect(41, 40, 103, 41, hex('#c8b890')); R.rect(70, 30, 74, 42, hex('#b8202a')); R.rect(36, 29, 41, 43, K); R.rect(37, 30, 40, 42, hex('#6a2a1a'));
  }));
  // el candil de aceite de barro, con su llama que tiembla y su halo
  { const LX = 206, LY = 52; R.rect(LX - 9, LY, LX + 9, LY + 7, K); R.rect(LX - 8, LY + 1, LX + 8, LY + 6, hex('#8a5a32')); R.rect(LX - 8, LY + 1, LX + 8, LY + 2, hex('#b87a48')); R.rect(LX + 9, LY + 1, LX + 13, LY + 3, K);
    const fl = Math.sin(t * 13) + Math.sin(t * 7.3) * 0.6, fx = LX + 12 + (fl > 0.8 ? 1 : 0);
    for (let j = -12; j <= 12; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j) / (13 + fl); if (d < 1 && (1 - d) * 0.7 > trama(fx + i, LY - 4 + j)) aclara(fx + i, LY - 4 + j, hex('#ffd890'), 0.4); }
    R.rect(fx - 1, LY - 6, fx + 1, LY - 1, hex('#ff8a2a')); R.pset(fx, LY - 8 - (fl > 0 ? 1 : 0), hex('#ffd070')); R.pset(fx, LY - 7, hex('#ffd070')); R.pset(fx, LY - 3, hex('#fff6d0')); }
  // el charco de tinta que tiembla y el agua del cuenco
  for (let k = 0; k < 5; k++) { const x = rd(38 + ((t * 6 + k * 9) % 20)); R.pset(x, 101 + k * 2, hex('#5a5468')); }
  for (let k = 0; k < 6; k++) { const a = t * 0.8 + k, x = rd(150 + Math.cos(a) * 7), y = rd(104 + Math.sin(a) * 3); R.pset(x, y, hex('#b8d0f0')); }
  // el humo del incienso desde la esquina de abajo a la izquierda
  for (let k = 0; k < 14; k++) { const u = ((t * 0.25 + k / 14) % 1), x = rd(12 + Math.sin(u * 9 + t) * 4 * u), y = rd(178 - u * 70); aclara(x, y, hex('#e8e0d8'), 0.35 * (1 - u)); aclara(x + 1, y, hex('#e8e0d8'), 0.25 * (1 - u)); }
  // el pase grande, a la derecha: el pincel escribe las columnas de derecha a izquierda; en «obeyed» el sello rojo
  const esc = ease(tramo(t, P8 + 0.2, ORDERS - 0.3)), X0 = 180, Y0 = 67;
  grande(40, 30, X0, Y0, 4, () => T.c_gagCS(R, 20, 26, t, { tipo: 'pase' }), () => {
    const P = hex('#f4ecd8'), X = 20, Y = 26, n = esc * 4;
    for (let col = 0; col < 4; col++) { const cx = X + 4 - col * 3, f = Math.max(0, Math.min(1, n - col)); for (let yy = Y - 19; yy < Y - 2; yy++) if ((yy - (Y - 18)) / 14 >= f) for (const dx of [0, 1]) R.pset(cx + dx, yy, P); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) R.pset(X - 7 + i, Y - 6 + j, P); });
  // el pincel largo en la mano, que entra por la derecha
  if (esc > 0 && esc < 1) { const n = esc * 4, col = Math.floor(n), f = n - col, bx = X0 + (24 - col * 3) * 4 + 4, by = Y0 + 32 + f * 56, hx = bx + 26, hy = by - 30;
    R.linea(bx, by, hx + 6, hy - 7, K); R.linea(bx + 1, by - 1, hx + 6, hy - 8, hex('#c8a868')); R.linea(bx + 2, by - 1, hx + 7, hy - 7, hex('#8a7040'));
    R.rect(bx - 1, by - 3, bx + 3, by + 1, K); R.rect(bx, by - 2, bx + 2, by, hex('#2a2420')); R.rect(bx + 3, by - 6, bx + 6, by - 3, hex('#d8b050'));
    T.brazo(R, 352, hy + 26, hx + 6, hy, '#3a4a6a', -1, { codo: [328, hy + 10] }); }
  // el sello grande que baja en «obeyed» sobre la esquina de abajo del pase y deja su marca
  const es = tramo(t, OBEYED - 0.55, OBEYED + 0.6), SX = 268, SY = 152;
  if (es >= 0.5) marca(SX, SY - 3, 3, 1);
  if (es > 0 && es < 1) { const alto = es < 0.5 ? (1 - es / 0.5) * 30 : ((es - 0.5) / 0.5) * 30, sy = rd(SY - alto);
    if (es > 0.45 && es < 0.6) for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; R.pset(rd(SX + Math.cos(a) * 20), rd(SY + Math.sin(a) * 6), hex('#fff2b0')); }
    grande(12, 16, SX - 6 * 4, sy - 13 * 4, 4, () => T.c_gagCS(R, 6, 13, t, { tipo: 'sello', alto: 0, pegado: true }));
    T.brazo(R, 352, sy - 14, SX + 8, sy - 42, '#7a2a20', -1, { codo: [326, sy - 24] }); }
  // la moneda que se escapa rodando y vuelve al montón en «himself»
  const sale = ease(tramo(t, KEPT - 0.5, KEPT + 0.3)), vuelve = ease(tramo(t, HIMSELF - 0.3, HIMSELF + 0.4));
  if (sale > 0) { const mx = rd(lerp(126, 84, sale) + lerp(0, 42, vuelve)), my = rd(lerp(138, 166, sale) - lerp(0, 28, vuelve) - Math.sin(vuelve * Math.PI) * 6); T.c_gagCS(R, mx, my, t, { tipo: 'moneda', escala: 2.2, gira: (sale > 0 && sale < 1) || (vuelve > 0 && vuelve < 1) ? true : 0.1 }); }
};

// 9 · la cubierta (gris): el escribiente apunta cada saco y cada cofre; el saquito escondido vuelve al montón
const p9 = (t) => {
  const o = { encuadre: 'cubierta', camara: 'general', hora: 'gris' };
  T.junco(R, t, o);
  // el montón de lo que se reparte, junto al escribiente
  const montados = (t > SACK + 1.0 ? 1 : 0) + (t > COIN + 1.0 ? 1 : 0) + (t > SHARED + 0.2 ? 1 : 0);
  saco(206, 152, 11, 9); saco(220, 152, 11, 8, '#b89a6a'); cofre(213, 144, 10, 6); if (montados > 0) saco(198, 144, 9, 7); if (montados > 1) cofre(226, 144, 10, 7); if (montados > 2) saco(212, 137, 9, 7, '#d0b888');
  if (t > SHARED + 0.1) { R.disco(212, 133, 3, K); R.disco(212, 133, 2, hex('#b8502a')); R.pset(211, 132, hex('#e8905a')); }
  // el saco que suben por la borda con su aparejo, a la derecha
  const iz = (t * 0.35) % 1, sy = rd(108 - ease(Math.min(1, iz * 1.6)) * 22);
  R.linea(262, 70, 262, sy - 8, hex('#5a4a3a')); if (iz < 0.75) saco(262, sy, 9, 8);
  // la cola: cada uno enseña lo suyo, el escribiente lo apunta y lo lleva al montón
  const turnos = [[EL.pirataCS, 124, SACK - 0.2, 'saco'], [EL.pirata2CS, 100, COIN - 0.2, 'cofre'], [EL.pirata3CS, 76, WDOWN, 'saco'], [EL.pirataMujerCS, 52, 99, 'saco']];
  const lista = [];
  turnos.forEach(([def, q0, tk, carga], k) => {
    const prev = k > 0 ? turnos[k - 1][2] : -9, avanza = ease(tramo(t, prev + 0.6, prev + 1.3)), cx0 = k > 0 ? lerp(q0, q0 + 24, avanza) : q0;
    const esc = k === 2, va = esc ? ease(tramo(t, SHARED - 0.6, SHARED + 0.1)) : ease(tramo(t, tk + 0.6, tk + 1.4)), fuera = esc ? 0 : ease(tramo(t, tk + 1.5, tk + 3.0));
    const cx = fuera > 0 ? lerp(196, 340, fuera) : lerp(cx0, 190, va), su = fuera > 0 ? 162 : lerp(156, 162, va);
    const anda = (avanza > 0 && avanza < 1) || (va > 0 && va < 1) || (fuera > 0 && fuera < 1);
    const lleva = va < 1 || (esc && t < SHARED + 0.15);
    const pillado = esc && t > CLERK - 0.4 && t < SHARED;
    lista.push({ su, f: () => {
      const r = act(def, cx, su, t, { dir: 1, anda, sostiene: lleva ? true : undefined, triste: pillado, sorpresa: esc && t > CLERK - 0.4 && t < CLERK + 0.2, habla: !anda && !lleva && Math.sin(t * 5 + k) > 0.6 });
      if (lleva) { const [mx, my] = r.mano; if (carga === 'cofre') cofre(mx + 2, my + 4, 9, 6); else saco(mx + 2, my + 5, 9, 8); }
      // el saquito: lo esconde bajo la camisa en «written down», asoma el bulto, y en «shared out» vuelve a la pila
      if (esc) { const fase = tramo(t, WDOWN + 0.1, WDOWN + 0.5);
        const bolsa = (x, y) => { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#b8502a')); R.pset(x - 1, y - 1, hex('#e8905a')); R.rect(x - 1, y - 4, x + 1, y - 3, K); R.pset(x, y - 3, hex('#d8b040')); };
        if (fase > 0 && t < SHARED - 0.6) { if (fase < 1) bolsa(rd(lerp(cx + 9, cx + 4, fase)), rd(lerp(su - 18, su - 10, fase))); else { R.rect(cx + 2, su - 11, cx + 6, su - 8, K); R.rect(cx + 3, su - 10, cx + 5, su - 9, hex('#c8a07a')); } }
        const vu = tramo(t, SHARED - 0.6, SHARED + 0.1); if (vu > 0 && vu < 1) bolsa(rd(lerp(cx + 9, 212, vu)), rd(lerp(su - 16, 133, vu) - Math.sin(vu * Math.PI) * 10));
        if (t > CLERK - 0.3 && t < SHARED - 0.2) R.icono('!', 152, 106, hex('#ffd040'), K, 1); }
    } });
  });
  // el escribiente: apunta con el pincel; en «clerk» se vuelve y mira por encima de las gafas
  const apunta = [SACK, COIN, WDOWN].some((x) => t > x && t < x + 0.5);
  lista.push({ su: 152, f: () => { const r = act(EL.escribienteCS, 158, 152, t, { dir: -1, sostiene: [146, 136], enfado: t > CLERK - 0.4 && t < SHARED - 0.2 });
    // el libro abierto con sus trazos y el pincel que se mueve
    const [mx, my] = r.mano, bx = rd(mx) - 6, by = rd(my) - 1; R.rect(bx - 1, by - 1, bx + 9, by + 5, K); R.rect(bx, by, bx + 3, by + 4, hex('#f0e8d0')); R.rect(bx + 5, by, bx + 8, by + 4, hex('#e8dcc0'));
    const n = (t > SACK ? 1 : 0) + (t > COIN ? 1 : 0) + (t > WDOWN ? 1 : 0) + (t > SHARED ? 1 : 0); for (let i = 0; i < n; i++) R.linea(bx + 7 - i * 2, by + 1, bx + 7 - i * 2, by + 3, hex('#2a2420'));
    if (apunta) R.pset(bx + 6 + (Math.sin(t * 30) > 0 ? 1 : 0), by - 1, K);
    if (t > CLERK - 0.3 && t < SHARED - 0.2 && Math.sin(t * 10) > 0) { R.pset(146, 126, hex('#ffffff')); R.pset(147, 126, hex('#ffffff')); } } });
  lista.sort((p, q) => p.su - q.su).forEach((p) => p.f());
  T.juncoDelante(R, t, o);
};

// 10 · inserto: el sello de jade cae de golpe sobre el libro del escribiente en «hard»
const p10 = (t) => {
  // la mesa con el libro abierto (renglones de pincel), la caja de la pasta roja y el tintero
  R.copiar(tablero(2, () => {
    R.rect(48, 54, 252, 162, K); R.rect(50, 56, 149, 160, hex('#efe6cc')); R.rect(151, 56, 250, 160, hex('#f4ecd6')); R.rect(149, 56, 151, 160, hex('#b8a888'));
    for (let p = 0; p < 2; p++) for (let c = 0; c < 9; c++) { const cx = 60 + p * 101 + c * 10; let y = 66; while (y < 150) { const n = 2 + rd(hh(c, y, p) * 4); R.rect(cx, y, cx + (hh(c, y, 3) > 0.5 ? 2 : 1), y + n, hex('#2a2420')); y += n + 2 + rd(hh(c, y, 4) * 3); } }
    for (let i = 0; i < 3; i++) R.rect(52 + i * 2, 158 + i, 248 - i * 2, 158 + i, hex('#c8bc9a'));
    // la caja de la pasta roja
    R.rect(266, 92, 312, 132, K); R.rect(268, 94, 310, 130, hex('#3a2a28')); R.disco(289, 112, 15, K); R.disco(289, 112, 14, hex('#b8202a')); R.disco(286, 108, 5, hex('#d84a3a'));
    // el tintero de piedra
    R.rect(10, 120, 40, 160, K); R.rect(12, 122, 38, 158, hex('#3a3436')); R.rect(16, 126, 34, 140, hex('#141018')); }));
  const tiembla = t > HARD && t < HARD + 0.5 ? rd(Math.sin(t * 70) * 1.5) : 0;
  if (tiembla) { R.rect(10 + tiembla, 120, 40 + tiembla, 160, K); R.rect(12 + tiembla, 122, 38 + tiembla, 158, hex('#3a3436')); R.rect(16 + tiembla, 126, 34 + tiembla, 140, hex('#141018')); }
  for (let k = 0; k < 4; k++) R.pset(18 + rd((t * 5 + k * 4) % 14) + tiembla, 130 + k * 2, hex('#4a4458'));
  // el sello: moja en la pasta, sube, se coloca sobre el libro y baja de golpe
  const moja = tramo(t, P10 + 0.1, P10 + 1.0), viaje = ease(tramo(t, P10 + 1.0, PUN - 0.15)), golpe = tramo(t, HARD - 0.35, HARD + 0.6);
  const alto = golpe > 0 ? (golpe < 0.5 ? (1 - golpe / 0.5) * 50 : ((golpe - 0.5) / 0.5) * 30) : moja < 1 ? Math.abs(Math.cos(moja * Math.PI)) * 30 : 50;
  const sx = rd(lerp(289, 200, viaje)), sy = rd(lerp(112, 120, viaje) - alto);
  if (golpe >= 0.5) marca(200, 116, 4, 1);
  if (golpe > 0.48 && golpe < 0.8) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, d = 14 + (golpe - 0.48) * 60; R.rect(rd(200 + Math.cos(a) * d * 1.3), rd(116 + Math.sin(a) * d * 0.7), rd(200 + Math.cos(a) * d * 1.3) + 1, rd(116 + Math.sin(a) * d * 0.7) + 1, hex('#b8202a')); }
  grande(12, 16, sx - 6 * 4, sy - 13 * 4 + 14, 4, () => T.c_gagCS(R, 6, 13, t, { tipo: 'sello', alto: 0, pegado: true }));
  T.brazo(R, sx + 36, -26, sx + 8, sy - 28, '#3a4a6a', -1);
};

const efectos = [[1.6, 'ola'], [DIED + 0.1, 'campana'], [WAR, 'golpecito'], [DIDNT, 'pasos'], [ONE + 0.15, 'palmada'], [REL, 'sello'], [CAPT, 'palmada'],
  [HERS, 'brillo'], [ZB, 'toc'], [P5 + 0.2, 'ola'], [BATTLES, 'boom'], [BATTLES + 1.3, 'boom'], [MONEY, 'tic'], [ALLI, 'sello'], [MARRIED, 'brillo'],
  [P8 + 0.4, 'lapiz'], [OBEYED, 'sello'], [HIMSELF + 0.4, 'golpecito'], [SACK + 1.0, 'chof'], [CLERK, 'aviso'], [SHARED + 0.15, 'chof'], [HARD, 'sello']];
const año = (t) => (t >= P5 && t < P6 ? 1798 : t >= MARRIED - 0.2 && t < P8 ? 1810 : 1807);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { cartela: '1807', efectos, año });
''')

E['cs-proteccion'] = ('Fíjate: la protección', '''// CS-PROTECCION (frase 14), la pausa «fíjate». Cuatro planos:
// 1. «And notice this… They sold protection»: el estudio se congela con el ⏸; Atom, al doble y a color, levanta una
//    moneda en «rich», niega con la cabeza en «wasn't just attacking», y en «protection» estampa el sello de la flota
//    en un pase: GAG 3, el sello se le queda pegado a la mano y lo sacude sin poder soltarlo.
// 2. «a merchant, a salt boat, or a fisherman paid a fee…»: el mostrador de la oficina de los pases: pasan por turnos un
//    mercader, un barquero de sal y un pescador; dejan sus monedas y se llevan su pase; en «seal» el sello baja.
// 3. «no pirate would touch him… offices on land»: las islas al atardecer: el barco de sal con su pase rojo en el palo;
//    un junco pirata pasa de largo y saluda bajando la bandera; en «offices on land» Atom luciérnaga vuela a la aldea.
// 4. «a second government»: la aldea de los pilotes: la oficina abierta, la cola de vecinos; la clienta paga y en
//    «government» el escribiente estampa su pase.''', COMUN + r'''
const F = (f) => en('fijate', f);
const P2 = F(0.2618), P3 = F(0.5229), P4 = F(0.8155);
const NOTICE = F(0.0058), RICH = F(0.0956), ATTACK = F(0.1355), SOLD = F(0.2003), PROT = F(0.2153);
const MERCH = F(0.2660), SALT = F(0.2993), FISH = F(0.3558), FEE = F(0.3890), PASS = F(0.4431), SEAL = F(0.4913);
const PASS2 = F(0.5486), PIRATE = F(0.5736), TOUCH = F(0.6093), THEY = F(0.6883), OFFICES = F(0.7215), LAND = F(0.7556);
const TOWNS = F(0.8412), COAST = F(0.8919), GOV = F(0.9734);

// 1 · la pausa en el estudio: el sello pegado
const pase2 = (x, y, sinSello) => grande(40, 30, x - 20 * 2, y - 26 * 2, 2, () => T.c_gagCS(R, 20, 26, 0, { tipo: 'pase' }), () => { if (sinSello) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) R.pset(13 + i, 20 + j, hex('#f4ecd8')); });
let GEO = null;
const p1 = (t) => {
  const o = { encuadre: 'estudio', camara: 'mesa' }, T0 = NOTICE + 0.12, gu = tramo(t, NOTICE, NOTICE + 0.35);
  if (gu < 1) { GEO = T.estudio(R, Math.min(t, T0), o); T.AT.pausa(R, gu, gu > 0.5); }
  else R.copiar(horno('pausa', () => { GEO = T.estudio(R, T0, o); T.AT.pausa(R, 1, true); }));
  // el pase sobre la mesa (a color): Atom lo deja en «because»
  const deja = t > F(0.054) + 0.3;
  if (deja) pase2(128, 150, t < PROT);
  // Atom al doble
  const ent = ease(tramo(t, NOTICE + 0.3, F(0.054) + 0.2)), ax = rd(lerp(300, 168, ent));
  const niega = t > ATTACK - 0.3 && t < ATTACK + 0.9, sella = tramo(t, SOLD - 0.25, PROT + 0.25), pegado = t > PROT + 0.25;
  const sacude = pegado ? Math.sin((t - PROT) * 22) : 0, dirA = niega ? (Math.floor(t * 6) % 2 ? 1 : -1) : -1;
  const pose = ent > 0 && ent < 1 ? 'camina' : !deja ? 'sostiene' : t > RICH - 0.3 && t < ATTACK - 0.3 ? 'saluda' : sella > 0 && !pegado ? 'sostiene' : pegado ? (sacude > 0 ? 'brazos' : 'saluda') : 'quieto';
  const cara = pegado ? 'sorpresa' : t > RICH - 0.2 && t < ATTACK - 0.3 ? 'sonrisa' : niega ? 'normal' : 'normal';
  const at = T.AT.atom(R, ax + rd(sacude * 3), 150, t, { s: 2, dir: dirA, pose, cara });
  const [mx, my] = at.mano ?? [ax - 14, 126];
  // lo que lleva en la mano: el pase al entrar; la moneda en «rich»; el sello del gag
  if (!deja && ent > 0) pase2(mx - 2, my + 14, true);
  if (t > RICH - 0.3 && t < ATTACK - 0.3) { T.c_gagCS(R, rd(mx), rd(my - 4), t, { tipo: 'moneda', escala: 2, gira: true }); if (t > RICH && t < RICH + 0.5) for (const [dx, dy] of [[-6, -8], [6, -9], [0, -12]]) R.pset(rd(mx + dx), rd(my + dy), hex('#fff2b0')); }
  if (sella > 0 && !pegado) { const baja = sella < 0.5 ? 0 : Math.sin((sella - 0.5) / 0.5 * Math.PI) * 1; const sx = rd(lerp(mx, 128, Math.min(1, sella * 2))), sy = rd(lerp(my + 8, 136, baja));
    grande(12, 16, sx - 6 * 2, sy - 13 * 2 + 4, 2, () => T.c_gagCS(R, 6, 13, t, { tipo: 'sello', alto: 0, pegado: true })); }
  if (t > PROT) marca(122, 140, 2, 1);
  if (pegado) { grande(12, 16, rd(mx) - 6 * 2, rd(my) - 13 * 2 + 24, 2, () => T.c_gagCS(R, 6, 13, t, { tipo: 'sello', alto: 0, pegado: true }));
    for (let k = 0; k < 3; k++) { const a = (t * 20 + k * 2.1); R.pset(rd(mx + Math.cos(a) * 14), rd(my + 6 + Math.sin(a) * 6), hex('#ffffff')); }
    if (Math.floor(t * 3) % 2) R.icono('!', rd(ax) + 18, 84, hex('#ffd040'), K, 2); }
};

// 2 · el mostrador de la oficina: tres clientes por turnos, monedas y pases
const p2 = (t) => {
  const o = { encuadre: 'aldea', camara: 'cerca', hora: 'dia' };
  T.costa(R, t, o);
  const clientes = [[EL.mercaderCantonCS, P2 - 1.2, MERCH + 0.2, SALT - 0.1], [EL.campesinoCS, SALT - 0.6, SALT + 0.4, FISH - 0.2], [EL.pescadorCS, FISH - 0.6, FEE, 99]];
  const vuelos = [];
  clientes.forEach(([def, ent, paga, sale], k) => {
    const e = ease(tramo(t, ent, ent + 0.7)), s = ease(tramo(t, sale, sale + 0.8)), cx = s > 0 ? lerp(90, -24, s) : lerp(-24, 90, e);
    if (cx < -20) return;
    const tienePase = t > paga + (k === 2 ? 2.9 : 0.5);
    const r = act(def, cx, 164, t, { dir: s > 0 ? -1 : 1, anda: (e > 0 && e < 1) || (s > 0 && s < 1), sostiene: (t > paga - 0.3 && t < paga + 0.2) || tienePase ? true : undefined, sonrisa: tienePase, habla: e >= 1 && t < paga - 0.3 && Math.sin(t * 7) > 0.3 });
    if (k === 1 && !(t > paga - 0.3 && t < paga + 0.2) && !tienePase) saco(cx + 9, 158, 8, 7, '#e8e4dc');
    if (tienePase && s < 1) { const [mx, my] = r.mano; R.rect(rd(mx) - 1, rd(my) - 7, rd(mx) + 4, rd(my) - 1, K); R.rect(rd(mx), rd(my) - 6, rd(mx) + 3, rd(my) - 2, hex('#f4ecd8')); R.pset(rd(mx) + 1, rd(my) - 3, hex('#c02a2a')); }
    // la moneda vuela al montón del mostrador
    const v = tramo(t, paga - 0.1, paga + 0.35); if (v > 0 && v < 1) vuelos.push([lerp(r.mano[0], 186, v), lerp(r.mano[1], 132, v) - Math.sin(v * Math.PI) * 10]);
  });
  // el escribiente detrás del mostrador
  const es = tramo(t, SEAL - 0.4, SEAL + 0.5), sellando = es > 0 && es < 1, altoS = es < 0.5 ? (1 - es / 0.5) * 8 : ((es - 0.5) / 0.5) * 8;
  const ce = act(EL.escribienteCS, 197, 141, t, { dir: -1, habla: Math.sin(t * 6) > 0.5 && t < FEE, sonrisa: t > SEAL, sostiene: sellando ? [184, rd(128 - altoS)] : undefined }, false);
  T.costaDelante(R, t, o);
  for (const [x, y] of vuelos) T.c_gagCS(R, rd(x), rd(y), t, { tipo: 'moneda', gira: true });
  // el pase del pescador: se desliza al sitio del sello; la mano del escribiente lo estampa en «seal»
  const desliza = ease(tramo(t, PASS - 0.2, PASS + 0.4)), da = ease(tramo(t, SEAL + 0.5, SEAL + 0.75));
  if (desliza > 0 && da < 1) { const px = rd(lerp(196, 182, desliza) - da * 66), py = 134; R.rect(px - 4, py - 3, px + 4, py + 1, K); R.rect(px - 3, py - 2, px + 3, py, hex('#f4ecd8')); if (es >= 0.5) R.rect(px - 1, py - 2, px + 1, py - 1, hex('#c02a2a')); }
  if (sellando) T.c_gagCS(R, rd(ce.mano[0]), rd(ce.mano[1]) + 9, t, { tipo: 'sello', alto: 0, pegado: true });
  if (es > 0.5 && es < 0.75) for (const [dx, dy] of [[-6, -2], [6, -2], [0, -6]]) R.pset(182 + dx, 128 + dy, hex('#fff2b0'));
};

// 3 · las islas al atardecer: el barco de sal con su pase; el junco pirata pasa de largo y saluda; Atom vuela a la aldea
const p3 = (t) => {
  const o = { encuadre: 'islas', camara: 'general', hora: 'atardecer', barco: false };
  T.costa(R, t, o);
  const sx = 152 + (t - P3) * 7, sal = T.c_junco(R, sx, 150, t, { tipo: 'mercante', escala: 0.45, luz: 'atardecer', estela: 0.6, dir: 1 });
  // el pase rojo clavado en el palo del barco de sal, que ondea
  const [mxp] = [sx - 1], my = rd(150 - 0.45 * 52), on = Math.sin(t * 7) > 0 ? 1 : 0, br = t > PASS2 - 0.2 && t < PASS2 + 0.8 && Math.floor(t * 8) % 2;
  R.rect(rd(mxp) - 1, my - 1, rd(mxp) + 5 + on, my + 6, K); R.rect(rd(mxp), my, rd(mxp) + 4 + on, my + 5, br ? hex('#ff8a6a') : hex('#d8202a')); R.pset(rd(mxp) + 2, my + 2, hex('#f4ead8'));
  // el junco pirata, más cerca, que pasa de largo y saluda bajando la bandera en «touch him»
  const px = 300 - (t - P3) * 19, saluda = Math.sin(tramo(t, TOUCH - 0.4, TOUCH + 1.0) * Math.PI) * 0.45;
  T.c_junco(R, px, 122, t, { tipo: 'guerra', escala: 0.38, luz: 'atardecer', dir: -1, arria: saluda, estela: 0.8 });
  // Atom luciérnaga vuela hacia la aldea de pilotes y le traza su órbita
  const v = ease(tramo(t, THEY, OFFICES + 0.4)), lx = lerp(248, 112, v), ly = lerp(70, 112, v) - Math.sin(v * Math.PI) * 16;
  if (v > 0) T.AT.luciernaga(R, rd(lx), rd(ly), t, { dir: -1, cara: t > LAND ? 'sonrisa' : 'normal' });
  if (t > LAND - 0.1) T.AT.anillo(R, 112, 126, 26, 9, t, ease(tramo(t, LAND - 0.1, LAND + 0.8)));
  T.costaDelante(R, t, o);
};

// 4 · la aldea de los pilotes: la oficina abierta, la cola, y en «government» el sello
const p4 = (t) => {
  const o = { encuadre: 'aldea', camara: 'general', hora: 'dia' };
  T.costa(R, t, o);
  // una niña corre por el muelle detrás de un pato
  const n = tramo(t, P4 + 0.3, COAST), nx = lerp(20, 110, n);
  if (n > 0 && n < 1) act(EL.nina2CS, nx, 160, t, { dir: 1, anda: true, sonrisa: true });
  const avanza = ease(tramo(t, GOV + 0.3, GOV + 0.9));
  const cola = [[EL.pescadoraCS, 128], [EL.campesinoCS, 152], [EL.mercader2CS, 176]];
  cola.forEach(([def, x], k) => act(def, x + avanza * 22 * (k === 2 ? 0.6 : 1), 150, t, { dir: 1, anda: avanza > 0 && avanza < 1, habla: k === 1 && t > TOWNS && t < COAST && Math.sin(t * 6) > 0, sonrisa: k === 0 && t > GOV }));
  // la clienta paga y recibe su pase sellado
  const paga = tramo(t, P4 + 0.4, P4 + 0.9), recibe = t > GOV + 0.4;
  const rc = act(EL.cocineraCS, 220, 150, t, { dir: 1, sostiene: (paga > 0 && paga < 1) || recibe ? true : undefined, sonrisa: recibe, habla: t > P4 + 1.2 && t < GOV - 0.6 && Math.sin(t * 6) > 0.4 });
  const es = tramo(t, GOV - 0.35, GOV + 0.5), altoS = es < 0.5 ? (1 - es / 0.5) * 7 : ((es - 0.5) / 0.5) * 7;
  const ce = act(EL.escribienteCS, 264, 143, t, { dir: -1, habla: t > P4 + 1.2 && t < GOV - 0.6 && Math.sin(t * 6 + 1) > 0.4, sostiene: es > 0 && es < 1 ? [254, rd(124 - altoS)] : undefined }, false);
  T.costaDelante(R, t, o);
  if (paga > 0 && paga < 1) T.c_gagCS(R, rd(lerp(rc.mano[0], 244, paga)), rd(lerp(rc.mano[1], 131, paga) - Math.sin(paga * Math.PI) * 8), t, { tipo: 'moneda', gira: true });
  if (es > 0 && es < 1) T.c_gagCS(R, rd(ce.mano[0]), rd(ce.mano[1]) + 9, t, { tipo: 'sello', alto: 0, pegado: true });
  if (es >= 0.5 && !recibe) { R.rect(244, 129, 250, 133, K); R.rect(245, 130, 249, 132, hex('#f4ecd8')); R.pset(247, 131, hex('#c02a2a')); }
  if (recibe) { const [mx, my] = rc.mano; R.rect(rd(mx) - 1, rd(my) - 7, rd(mx) + 4, rd(my) - 1, K); R.rect(rd(mx), rd(my) - 6, rd(mx) + 3, rd(my) - 2, hex('#f4ecd8')); R.pset(rd(mx) + 1, rd(my) - 3, hex('#c02a2a')); }
};

const efectos = [[NOTICE, 'tapestop'], [RICH, 'brillo'], [PROT, 'sello'], [PROT + 0.5, 'boing'], [MERCH + 0.2, 'tic'], [SALT + 0.4, 'tic'], [FEE, 'tic'], [SEAL, 'sello'],
  [TOUCH, 'viento'], [LAND, 'brillo'], [P4 + 0.6, 'tic'], [GOV, 'sello']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 1807 });
''')
