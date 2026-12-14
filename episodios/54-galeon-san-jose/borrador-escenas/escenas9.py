# Ep54 · grupo 9: sj-cuanto (acto 7) y sj-cierre (acto 8). Primer borrador con el movimiento hecho.
E = {}

COMUN = r'''
const AT = T.AT;
const K = hex('#1c1222');
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mezcla = (c1, c2, f) => { const p = rgb(c1), q = rgb(c2); return (0xff000000 | (Math.round(p[2] + (q[2] - p[2]) * f) << 16) | (Math.round(p[1] + (q[1] - p[1]) * f) << 8) | Math.round(p[0] + (q[0] - p[0]) * f)) >>> 0; };
const osc = (x, y, f, c2 = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y); if (c) R.pset(x, y, mezcla(c, c2, f)); };
const sombra = (x, suelo, w = 13, f = 0.42) => { const cx = Math.round(x) + 7, m = Math.floor(w / 2); for (let i = -m; i <= m; i++) { osc(cx + i, suelo, f); if (Math.abs(i) < m - 1) osc(cx + i, suelo + 1, f * 0.6); } };
const actor = (def, x, suelo, t, o = {}) => { if (!o.sinSombra) sombra(x, suelo); return R.actor(def, Math.round(x), Math.round(suelo), t, o); };
const parp = (t, v0 = 7) => Math.sin(t * v0) > 0;
const suave = (u) => u * u * (3 - 2 * u);
const entre = (t, a0, a1) => t >= a0 && t < a1;
const voz = (t) => { try { return E.energia(t); } catch (e) { return 0; } };
// un bocadillo pequeño con un símbolo dentro (sin letras): sale con un rebote
const bocadillo = (x, y, u, dibuja) => {
  if (u <= 0) return; const s = u < 1 ? 1 + Math.sin(u * Math.PI) * 0.25 : 1, w = Math.round(7 * s), h = Math.round(6 * s);
  R.rect(x - w - 1, y - h - 1, x + w + 1, y + h + 1, K); R.rect(x - w, y - h, x + w, y + h, hex('#fbf6ea')); R.rect(x - w, y + h, x + w, y + h, hex('#d8cfb8'));
  R.pset(x - w - 1, y - h - 1, 0); R.pset(x + w + 1, y - h - 1, 0); R.pset(x - w - 1, y + h + 1, 0); R.pset(x + w + 1, y + h + 1, 0);
  R.poligono([[x - 2, y + h + 1], [x + 2, y + h + 1], [x, y + h + 4]], K); R.pset(x, y + h + 1, hex('#d8cfb8')); R.pset(x - 1, y + h + 1, hex('#d8cfb8')); R.pset(x + 1, y + h + 1, hex('#d8cfb8'));
  if (u > 0.35) dibuja(x, y);
};
'''

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['sj-cuanto'] = ('Cuánto oro hay de verdad', '''// SJ-CUANTO (frase 27, «Remember the twenty billion? …»), 2026 → 1708, sin cartela. Cuatro planos:
// 1. [0–4,7] tribunal 'arbitraje' cerca: el montón enorme del pliego del caballete (los veinte mil millones) se redondea y brilla
//    en «twenty billion» (el abogado de la empresa lo señala, orgulloso) y en «Nobody» se desinfla como un globo y silba hasta
//    quedarse en dos cofres de verdad; la abogada de Colombia entra con su carpeta abierta y vacía: «?» en «inventory».
// 2. [4,7–9,6] estudio general: la historiadora Carla Rahn Phillips (gafas, traje sastre) entra con su libro grueso bajo el brazo
//    («historian»), se para junto a la mesa («Phillips») y lo abre en «wrote a book»; Atom, luciérnaga, baja de la ventana y lee
//    por encima de su hombro. En la pizarra, el galeón a tiza y el cofre con su «?».
// 3. [9,6–15,9] portobelo 'feria' cerca, 1708: el pesador sube el COFRE GRANDE de los comerciantes al platillo derecho («nine to
//    ten million»: «9-10»), la balanza cae de su lado y oscila; Atom entra con el COFRE CHICO del rey (la corona) en la cabeza y
//    lo pone en el platillo izquierdo en «half a million» («0.5»): la balanza casi no se mueve; en «king's» se encoge de hombros.
// 4. [15,9–20,2] portobelo 'aduana' cerca: en el alféizar, la fila de cofres de verdad abre las tapas y brilla («A fortune»);
//    en «far less» se levanta detrás el contorno punteado del montón de la LEYENDA, enorme, y en «legend» se deshace en chispas;
//    Atom, abajo, lo mira con la boca abierta y se queda pensando. Por la ventana, el San José junto al castillo.''', COMUN + r'''
const a = (f) => en('acuerdas', f);
const P2 = a(0.2214), P3 = a(0.4796), P4 = a(0.8117);
const BILL = a(0.0401), NADIE = a(0.0959), INV = a(0.1486), SJ = a(0.1982);
const HIST = a(0.2751), PHIL = a(0.3489), WROTE = a(0.4101), BOOK = a(0.4269);
const NUEVE = a(0.4986), DIEZ = a(0.5344), HALF = a(0.6999), KINGS = a(0.7706);
const FORT = a(0.8275), FAR = a(0.8939), LESS = a(0.9192), LEG = a(0.9677);

// ── 1 · el globo de los veinte mil millones ───────────────────────────────────────────────────────────────────────────
const p1 = (t) => {
  const g = 0.2 * suave(tramo(t, 0.35, BILL + 0.5)) + 0.8 * suave(tramo(t, NADIE, SJ + 0.15));
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'cerca', carpetas: 0.85 });
  T.c_monton(R, 214, 108, t, { globo: g, hoja: true, cofres: 2 });
  papelera(14, 172, t);
  // el silbido del aire que se escapa: rizos que salen por arriba mientras se desinfla
  if (g > 0.22 && g < 0.95) for (let k = 0; k < 3; k++) { const u = ((t * 1.6 + k / 3) % 1), x = Math.round(214 + 10 + u * 22 + Math.sin(u * 9 + k) * 3), y = Math.round(78 - u * 22 - k * 2);
    R.pset(x, y, hex('#fff6d0')); R.pset(x + 1, y - 1, hex('#e8e0c0')); if (u < 0.6) R.pset(x - 1, y + 1, hex('#fff6d0')); }
  // el abogado de la empresa, orgulloso, señala el montón; cuando se desinfla, se lleva las manos a la cabeza y se queda triste
  const sorp = t > NADIE + 0.25;
  actor(EL.abogadoSJ, 86, 167, t, { dir: 1, dedo: t > 0.6 && t < NADIE, sonrisa: !sorp, sorpresa: sorp && t < SJ - 0.2, triste: t > SJ - 0.2, brazos: sorp && t < NADIE + 1.0 });
  // la abogada de Colombia entra con su carpeta abierta: no hay inventario completo
  const u = suave(tramo(t, 1.0, NADIE + 0.6)), xa = Math.round(lerp(-18, 36, u));
  const ra = actor(EL.abogadaSJ, xa, 172, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [xa + 21, 152], sorpresa: t > INV && t < INV + 0.7 });
  if (ra && ra.mano) { const [mx, my] = ra.mano.map(Math.round), ab = tramo(t, INV - 0.5, INV - 0.1);
    // la carpeta (cerrada; en «inventory» se abre: dos hojas en blanco)
    if (ab < 0.5) { R.rect(mx - 1, my - 7, mx + 7, my + 2, K); R.rect(mx, my - 6, mx + 6, my + 1, hex('#3a6ab0')); R.rect(mx, my - 6, mx + 6, my - 6, hex('#6a9ad8')); R.rect(mx + 6, my - 5, mx + 6, my + 1, hex('#f4f0e0')); }
    else { R.rect(mx - 6, my - 7, mx + 8, my + 2, K); R.rect(mx - 5, my - 6, mx, my + 1, hex('#f8f4e8')); R.rect(mx + 2, my - 6, mx + 7, my + 1, hex('#f8f4e8')); R.rect(mx + 1, my - 6, mx + 1, my + 1, hex('#c8c0a8')); R.rect(mx - 5, my + 1, mx + 7, my + 1, hex('#3a6ab0')); }
    bocadillo(mx + 1, my - 17, tramo(t, INV, INV + 0.35), (x, y) => R.icono('?', x - 3, y - 3, hex('#c0302a'), hex('#e8d8c8')));
  }
  T.tribunalDelante(R, t, { encuadre: 'arbitraje', camara: 'cerca', carpetas: 0.85 });
};
// la papelera de rejilla con bolas de papel y una hoja caída, en el suelo de la izquierda
const papelera = (x, y, t) => {
  for (let i = -7; i <= 7; i++) osc(x + i, y + 1, 0.45);
  R.poligono([[x - 6, y - 13], [x + 6, y - 13], [x + 5, y], [x - 5, y]], K);
  for (let j = y - 12; j < y; j++) for (let i = x - 5; i <= x + 5; i++) { const w = 5 - Math.round((j - (y - 12)) / 12); if (Math.abs(i - x) > w) continue; R.pset(i, j, ((i + j) & 1) ? hex('#5a626c') : hex('#7a848e')); }
  R.rect(x - 6, y - 13, x + 6, y - 13, hex('#a8b0b8'));
  for (const [dx, dy, c] of [[-3, -15, '#f4f0e0'], [1, -16, '#e8e4d4'], [4, -14, '#f8f4e8']]) { R.disco(x + dx, y + dy, 2, K); R.disco(x + dx, y + dy, 1, hex(c)); }
  const hx = x + 16, hy = y + 4 + Math.round(Math.sin(t * 0.7) * 0.4); R.poligono([[hx, hy - 2], [hx + 9, hy - 3], [hx + 10, hy + 1], [hx + 1, hy + 2]], hex('#f4f0e0')); R.linea(hx + 2, hy - 1, hx + 7, hy - 2, hex('#b8b0a0')); R.linea(hx + 2, hy + 1, hx + 8, hy, hex('#b8b0a0'));
};

// ── 2 · la historiadora y su libro ─────────────────────────────────────────────────────────────────────────────────────
const tiza = hex('#e8eee4'), tizaS = hex('#a8b8a8');
const pizarra = (R, t, [x0, y0, x1, y1]) => {
  // el galeón a tiza (casco, tres palos, velas) y, al lado, un cofre con su «?»
  const bx = x0 + 22, by = y0 + 44;
  R.linea(bx - 16, by - 6, bx + 16, by - 6, tiza); R.linea(bx - 16, by - 6, bx - 12, by + 1, tiza); R.linea(bx - 12, by + 1, bx + 13, by + 1, tiza); R.linea(bx + 13, by + 1, bx + 18, by - 8, tiza);
  R.linea(bx + 18, by - 8, bx + 26, by - 12, tizaS);
  for (const [px, alto] of [[-9, 26], [1, 32], [10, 24]]) { R.linea(bx + px, by - 6, bx + px, by - 6 - alto, tiza);
    for (const k of [0.35, 0.7]) { const yy = by - 6 - Math.round(alto * k); R.linea(bx + px - 5, yy - 4, bx + px + 5, yy - 4, tizaS); R.linea(bx + px - 5, yy - 4, bx + px - 6, yy + 3, tiza); R.linea(bx + px + 5, yy - 4, bx + px + 6, yy + 3, tiza); R.linea(bx + px - 6, yy + 3, bx + px + 6, yy + 3, tiza); } }
  for (let k = 0; k < 6; k++) R.linea(bx - 18 + k * 7, by + 6, bx - 14 + k * 7, by + 5, tizaS);
  const cx = x1 - 26, cy = y0 + 46;
  R.linea(cx - 10, cy, cx + 10, cy, tiza); R.linea(cx - 10, cy, cx - 10, cy - 10, tiza); R.linea(cx + 10, cy, cx + 10, cy - 10, tiza); R.linea(cx - 10, cy - 10, cx + 10, cy - 10, tiza);
  R.linea(cx - 10, cy - 10, cx - 6, cy - 15, tiza); R.linea(cx - 6, cy - 15, cx + 6, cy - 15, tiza); R.linea(cx + 6, cy - 15, cx + 10, cy - 10, tiza); R.linea(cx - 2, cy - 6, cx + 2, cy - 6, tizaS);
  R.numero('?', cx, cy - 22, { centro: true, color: hex('#f4d870'), sombra: false });
};
const libroCerrado = (x, y) => {   // x, y: la mano (abajo a la izquierda del libro)
  R.rect(x - 1, y - 9, x + 6, y + 1, K); R.rect(x, y - 8, x + 5, y, hex('#8a2a2a')); R.rect(x, y - 8, x, y, hex('#5a1a1a'));
  R.rect(x + 5, y - 8, x + 5, y, hex('#f0e6c8')); R.rect(x + 1, y - 6, x + 4, y - 6, hex('#e0b440')); R.rect(x + 1, y - 2, x + 4, y - 2, hex('#e0b440')); R.pset(x + 2, y - 4, hex('#e0b440')); R.pset(x + 3, y - 4, hex('#f8e08a'));
};
const libroAbierto = (cx, y, t, u) => {   // cx: el lomo; y: el tablero de la mesa; u 0–1: se abre
  const w = Math.round(3 + 11 * u);
  for (let i = -w - 3; i <= w + 3; i++) osc(cx + i, y + 1, 0.4);
  R.rect(cx - w - 2, y - 6, cx + w + 2, y, K); R.rect(cx - w - 1, y - 2, cx + w + 1, y - 1, hex('#8a2a2a'));
  R.rect(cx - w, y - 6, cx - 1, y - 2, hex('#f6eed6')); R.rect(cx + 1, y - 6, cx + w, y - 2, hex('#fbf4e0')); R.rect(cx, y - 6, cx, y - 1, hex('#5a1a1a'));
  if (u > 0.7) { for (let j = 0; j < 2; j++) { R.rect(cx - w + 2, y - 5 + j * 2, cx - 3, y - 5 + j * 2, hex('#b8ac90')); }
    R.pset(cx + 4, y - 4, hex('#5a4a3a')); R.rect(cx + 3, y - 3, cx + 7, y - 3, hex('#5a4a3a')); R.pset(cx + 6, y - 5, hex('#5a4a3a')); R.rect(cx + 9, y - 5, cx + w - 1, y - 5, hex('#b8ac90'));
    // la hoja que pasa: se levanta y cae a la izquierda cada pocos segundos
    const ph = (t * 0.6) % 1; if (ph < 0.25) { const k = ph / 0.25, hx = Math.round(cx + (w - 2) * Math.cos(k * Math.PI)); R.linea(cx, y - 6, hx, y - 6 - Math.round(Math.sin(k * Math.PI) * 4), hex('#fffaf0')); } }
  // el marcapáginas rojo que cuelga
  R.rect(cx + 2, y, cx + 2, y + 3 + Math.round(Math.sin(t * 2) * 0.6), hex('#c0302a'));
};
const p2 = (t) => {
  const geo = T.estudio(R, t, { pizarra });
  const tab = geo.tablero ?? 134;
  const u = suave(tramo(t, P2 + 0.15, PHIL)), x = Math.round(lerp(58, 198, u)), anda = u > 0 && u < 1;
  const pone = tramo(t, WROTE - 0.15, BOOK + 0.1), abre = suave(tramo(t, BOOK, BOOK + 0.45));
  // Atom baja de la ventana y se asoma por encima del hombro de la historiadora
  const v = suave(tramo(t, PHIL - 0.4, BOOK + 0.2)), ax = Math.round(lerp(244, 222, v)), ay = Math.round(lerp(58, 114, v) + Math.sin(t * 2.2) * 1.5);
  const rp = actor(EL.phillipsSJ, x, 160, t, { dir: 1, anda, sostiene: pone < 1 ? (pone > 0 ? [lerp(x + 19, 236, pone), lerp(146, tab - 2, pone)] : [x + 18, 146]) : null,
    sonrisa: t > PHIL && !anda, habla: t > BOOK + 0.6 && parp(t, 6), dedo: t > BOOK + 0.9 });
  if (pone < 1 && rp && rp.mano) libroCerrado(Math.round(rp.mano[0]) - 1, Math.round(rp.mano[1]) + 2);
  if (pone >= 1) { if (abre < 1) libroAbierto(245, tab, t, abre); else T.c_libro(R, 245, tab, t, { escala: 0.62 }); }
  T.estudioDelante(R, t, {});
  if (t > PHIL - 0.4) AT.luciernaga(R, ax, ay, t, { dir: 1, cara: t > BOOK + 0.1 && t < BOOK + 0.9 ? 'sorpresa' : t > BOOK + 0.9 ? 'sonrisa' : 'normal', brillo: 0.8 });
};

// ── 3 · la balanza de Portobelo: el cofre de los comerciantes contra el del rey ────────────────────────────────────────
const p3 = (t) => {
  const sube = suave(tramo(t, NUEVE - 0.15, DIEZ)), rey = suave(tramo(t, HALF - 0.45, HALF));
  const vib = (t > DIEZ ? Math.max(0, 1 - (t - DIEZ) / 1.8) : 0) + (t > HALF ? 0.45 * Math.max(0, 1 - (t - HALF) / 1.2) : 0);
  const inc = suave(tramo(t, DIEZ, DIEZ + 0.45)) * (1 - 0.1 * suave(tramo(t, HALF, HALF + 0.5)));
  const g = T.portobelo(R, t, { encuadre: 'feria', camara: 'cerca', inclina: inc, vibra: Math.min(1, vib) });
  const izq = g.izq ?? [118, 143], der = g.der ?? [202, 143];
  // el mercader de Lima, detrás de su mesa: sonríe y se frota las manos cuando su cofre baja la balanza
  actor(EL.mercaderLimaSJ, 252, 152, t, { dir: -1, sinSombra: true, sonrisa: t > DIEZ, dedo: t > DIEZ + 0.4 && t < DIEZ + 1.6, habla: t > KINGS && parp(t, 5) });
  // el pesador sube el cofre grande del suelo al platillo derecho
  const xp = 164, cg = [lerp(198, der[0], sube), lerp(158, der[1], sube) - Math.sin(sube * Math.PI) * 6];
  actor(EL.pesadorSJ, xp, 158, t, { dir: 1, sostiene: sube > 0 && sube < 1 ? [cg[0] - 12, cg[1] - 10] : null, dedo: t > DIEZ + 0.5 && t < DIEZ + 2.2, sorpresa: t > HALF + 0.2 && t < HALF + 1.0, sonrisa: t > KINGS });
  T.c_cofre(R, Math.round(cg[0]), Math.round(cg[1]), t, { tam: 'grande' });
  // Atom entra con el cofre chico del rey en la cabeza y lo deja en el platillo izquierdo
  const w = suave(tramo(t, P3 + 0.4, HALF - 0.55)), axm = Math.round(lerp(28, 94, w)), andaA = w > 0 && w < 1;
  const pose = andaA ? 'camina' : t < HALF + 0.1 && t > HALF - 0.55 ? 'brazos' : t > KINGS - 0.1 ? 'brazos' : t > HALF + 0.3 ? 'piensa' : 'quieto';
  sombra(axm - 7, 166, 9, 0.35);
  AT.atom(R, axm, 166, t, { dir: 1, pose, cara: t > KINGS - 0.1 ? 'sonrisa' : t > HALF + 0.2 ? 'sorpresa' : 'normal', habla: 0 });
  const cr = rey < 1 ? [lerp(axm, izq[0], rey), lerp(150 + (andaA ? Math.floor(t * 6) % 2 : 0), izq[1], rey) - Math.sin(rey * Math.PI) * 8] : izq;
  T.c_cofre(R, Math.round(cr[0]), Math.round(cr[1]), t, { tam: 'chico' });
  T.portobeloDelante(R, t, { encuadre: 'feria', camara: 'cerca' });
  // las cifras: millones de pesos (sin letras)
  if (t > DIEZ - 0.1) R.numero('9-10', der[0], Math.round(der[1] - 24 - 3 * (1 - tramo(t, DIEZ - 0.1, DIEZ + 0.2))), { centro: true, contorno: true });
  if (t > HALF + 0.05) R.numero('0.5', izq[0], Math.round(izq[1] - 16 - 3 * (1 - tramo(t, HALF + 0.05, HALF + 0.35))), { centro: true, contorno: true });
};

// ── 4 · la fortuna de verdad en el alféizar, y la sombra de la leyenda ───────────────────────────────────────────────────
const p4 = (t) => {
  const g = T.portobelo(R, t, { encuadre: 'aduana', camara: 'cerca' });
  const al = g.alfeizar ?? 129;
  // el contorno de la leyenda: un montón enorme, punteado y dorado, que se levanta detrás de los cofres y se deshace
  const crece = suave(tramo(t, FAR - 0.35, LESS + 0.35)), deshace = tramo(t, LEG - 0.05, LEG + 1.0);
  if (crece > 0) {
    const cx = 242, W = 84, H = 90 * crece, f = 1 - deshace;
    R.recorte([150, 36, 302, al]);
    let prev = null;
    for (let x = cx - W; x <= cx + W; x++) { const d = (x - cx) / W, hh = H * Math.pow(Math.max(0, 1 - d * d), 0.62), yt = Math.round(al - hh);
      // las filas de monedas dibujadas a trazos dentro del contorno, tenues
      for (let y = yt + 5; y < al - 2; y += 5) { const fila = Math.round((y - yt) / 5); if (((x + fila * 3) % 6) < 4 && bay(x, y) < f * 0.5) R.pset(x, y, ((x + fila * 3) % 6) === 0 ? hex('#fff0b0') : hex('#e8b840')); }
      // el contorno: trazo doble a guiones que corren (como dibujado a lápiz dorado)
      const on = ((x + Math.floor(t * 10)) % 7) < 5 && hs(x, 7) < f * 1.15;
      if (on) { const y0 = prev == null ? yt : Math.min(yt, prev), y1 = prev == null ? yt : Math.max(yt, prev); for (let y = y0; y <= y1; y++) { R.pset(x, y - 1, hex('#fff6c0')); R.pset(x, y, hex('#ffd34a')); R.pset(x, y + 1, hex('#a8822a')); } }
      prev = yt; }
    R.recorte(null);
    if (deshace > 0) for (let k = 0; k < 16; k++) { const u = (deshace + hs(k, 3) * 0.4) % 1, x = Math.round(cx - W + hs(k, 1) * W * 2), y = Math.round(al - 10 - hs(k, 2) * 70 - u * 18);
      if (u < 0.85) { const c = u < 0.4 ? hex('#fff6c0') : hex('#e0b440'); R.pset(x, y, c); if (u < 0.3) { R.pset(x - 1, y, c); R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x, y + 1, c); } } }
  }
  // los cofres de verdad, en fila sobre el alféizar; en «A fortune» se abren y brillan
  const XS = [212, 242, 272], fila = [[XS[0], 'grande', 1], [XS[1], 'chico', 1.25], [XS[2], 'grande', 1]];
  fila.forEach(([x, tam, e], k) => T.c_cofre(R, x, al, t, { tam, escala: e, abierto: suave(tramo(t, FORT + k * 0.25, FORT + 0.5 + k * 0.25)) }));
  if (t > FORT + 0.3 && t < FAR + 0.6) for (let k = 0; k < 3; k++) { const ph = (t * 1.3 + k * 0.37) % 1; if (ph < 0.25) { const x = XS[k] + Math.round(hs(k, Math.floor(t * 1.3)) * 8 - 4), y = al - 20; R.pset(x, y - 1, hex('#ffffff')); R.pset(x, y + 1, hex('#ffffff')); R.pset(x - 1, y, hex('#ffffff')); R.pset(x + 1, y, hex('#ffffff')); R.pset(x, y, hex('#fff6c0')); } }
  // Atom, abajo, mira los cofres: «¡una fortuna!»; luego el montón de la leyenda, y se queda pensando
  const pose = t > LEG + 0.3 ? 'piensa' : t > FAR - 0.2 ? 'quieto' : t > FORT && t < FORT + 1.2 ? 'brazos' : 'quieto';
  const xA = Math.round(lerp(112, 146, suave(tramo(t, P4 + 0.1, FORT))));
  sombra(xA - 7, 160, 9, 0.35);
  AT.atom(R, xA, 160, t, { dir: 1, pose: xA < 145 && t < FORT ? 'camina' : pose, cara: t > LEG + 0.3 ? 'sonrisa' : t > FAR - 0.2 ? 'sorpresa' : t > FORT ? 'sonrisa' : 'normal' });
  // en el suelo: dos talegas de monedas atadas (una abierta) y el gato de la aduana, sentado en la luz de la ventana
  for (const [x, y, abierta] of [[30, 172, false], [46, 174, true]]) {
    for (let i = -7; i <= 7; i++) osc(x + i, y + 1, 0.45);
    R.poligono([[x - 6, y], [x + 6, y], [x + 7, y - 6], [x + 4, y - 11], [x - 4, y - 11], [x - 7, y - 6]], K);
    R.poligono([[x - 5, y - 1], [x + 5, y - 1], [x + 6, y - 6], [x + 3, y - 10], [x - 3, y - 10], [x - 6, y - 6]], hex('#b8946a'));
    R.linea(x + 3, y - 9, x + 5, y - 2, hex('#8a6a44')); R.linea(x - 4, y - 7, x - 3, y - 3, hex('#d8b88a'));
    if (!abierta) { R.rect(x - 3, y - 12, x + 3, y - 11, hex('#5a3a22')); R.rect(x - 1, y - 15, x + 1, y - 12, hex('#b8946a')); R.pset(x, y - 15, K); }
    else { R.rect(x - 4, y - 12, x + 4, y - 10, hex('#7a5a38')); for (const [dx, dy] of [[-2, -12], [1, -13], [3, -11], [9, -1], [12, 0]]) { R.disco(x + dx, y + dy, 1, hex('#a8822a')); R.pset(x + dx, y + dy, hex('#f8e08a')); } }
  }
  T.gato(R, 66, 168, t, { dir: 1 });
  T.portobeloDelante(R, t, { encuadre: 'aduana', camara: 'cerca' });
};

const efectos = [[NADIE + 0.1, 'vapor'], [SJ + 0.1, 'golpecito'], [INV + 0.05, 'pop'], [P2 + 0.6, 'pasos'], [BOOK + 0.05, 'papel'],
  [DIEZ, 'golpecito'], [HALF, 'toc'], [FORT + 0.15, 'brillo'], [FAR - 0.2, 'whoosh'], [LEG + 0.1, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: (t) => (t < P3 ? 2026 : 1708) });
''')

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['sj-cierre'] = ('El cierre', '''// SJ-CIERRE (frases 28–30), sin cartela; 1708 → 2026 → 2025 → 2026. Diez planos que respiran, sin prisa:
// 1. [0–4,15] baru 'trinquete' general, al amanecer: el mar como un espejo; en «those men on the foremast» asoma a lo lejos el
//    palo con sus siete siluetas, como un recuerdo, y después de «dawn» se vuelve a borrar en el mar (pelícanos rasantes).
// 2. [4,15–9,35] pecio 'corte' cerca, de tarde: en «owners» las cuatro barcas (Colombia, España, la empresa y las naciones
//    andinas) tiran a la vez y las cuerdas se tensan; en «each with their reasons», un bocadillo con su razón sobre cada una
//    (el ancla, la corona, la bolsa, la plata).
// 3. [9,35–14,1] cartagenaHoy 'lab' general, 2025: el técnico da en el cristal del tanque (burbujas) en «Colombia has raised»;
//    en «a cannon» un anillo rodea el cañón y la arqueóloga lo señala; en «Chinese porcelain» la conservadora levanta la taza.
// 4. [14,1–20,35] cartagenaHoy 'lab' cerca: la lupa pasa por las tres monedas («three coins») y la cuerda («rope»); la mano con
//    guante deja la etiqueta «2025» en «came up in 2025»; en «not sold», un sello rojo tacha el «$».
// 5. [20,35–26,45] cartagenaHoy 'anuncio' cerca, de tarde y sin nadie: Atom llega volando y se posa en el atril en «ask me»;
//    piensa en «who owns»; en «Colombia holds it» señala la bandera de Colombia y brilla el ancla del panel.
// 6. [26,45–30,5] tribunal 'arbitraje' dos, de noche: en la sala de la izquierda el diplomático de España reclama («Spain still
//    claims it») ante la abogada de Colombia; en «two tribunals» se enciende la segunda sala y entra la árbitra con carpetas.
// 7. [30,5–35,15] tribunal 'arbitraje' sillas, de tarde: las tres sillas esperan; en «two companies» se levantan dos tarjetas
//    doradas, «1» y «2»; en «searched» cae una moneda entre ellas y se queda girando de canto, sin caer de ningún lado; «?».
// 8. [35,15–40,65] pecio 'pecio' cerca, luz tenue, sin nadie: Atom, luciérnaga, baja despacio («600 meters down») y se queda
//    en silencio junto a la boca del cañón; siete flores blancas bajan y se posan («the grave of almost 600 people»).
// 9. [40,65–47,3] buque 'pantallas' cerca, de noche y la sala vacía: en la pantalla, el cañón del pecio; Atom, en la consola,
//    lo señala («real treasure»); un anillo rodea el delfín («what it can still tell us»); en «ask you» se vuelve a cámara.
// 10. [47,3–53,6] carta 'corte' general: Atom sentado en el pliegue, sobre el mar, con la moneda dorada que gira a su alrededor;
//    abajo el galeón partido a 600 m con sus flores; pregunta a cámara («?» en «to»), y en «comments» saluda.''', COMUN + r'''
const a = (f) => en('acuerdas', f), b = (f) => en('honesta', f), c = (f) => en('pregunta', f);
const P2 = a(0.1867), P3 = a(0.4526), P4 = a(0.6955), P5 = b(-0.004), P6 = b(0.2381), P7 = b(0.399), P8 = b(0.5837), P9 = b(0.8022), P10 = c(0.1744);
const MEN = a(0.0286), FORE = a(0.0583), DAWN = a(0.1381);
const OWNERS = a(0.2997), EVER = a(0.3304), EACH = a(0.3702), REAS = a(0.404);
const COL = a(0.4797), CANNON = a(0.5932), PORC = a(0.63);
const COINS = a(0.7129), ROPE = a(0.7814), CAME = a(0.8172), STUD = a(0.9082), NOT = a(0.9593);
const ASK = b(0.0157), OWNS = b(0.0411), HONEST = b(0.1237), COLH = b(0.1841), HOLDS = b(0.2008);
const SPAIN = b(0.2429), CLAIMS = b(0.2699), TWO = b(0.3176), TRIB = b(0.3263), DECIDE = b(0.3819);
const COMP = b(0.4304), SEARCH = b(0.4614), OWED = b(0.5138), ANY = b(0.5265);
const S600 = b(0.6028), DOWN = b(0.6441), GRAVE = b(0.7084), PEOPLE = b(0.7624);
const TREAS = b(0.8458), GOLD2 = b(0.8832), TELL = b(0.9547);
const ASKYOU = c(0.0741), YOU = c(0.1125), DECISION = c(0.261), WHO = c(0.4726), TO = c(0.6677), READ = c(0.8326);

// ── 1 · el amanecer en calma y el recuerdo del palo ───────────────────────────────────────────────────────────────────
const p1 = (t) => {
  const pa = suave(tramo(t, MEN - 0.3, FORE + 0.6)) * (1 - 0.85 * suave(tramo(t, DAWN + 0.25, P2 - 0.05)));
  T.baru(R, t, { encuadre: 'trinquete', camara: 'general', luz: 'amanecer', palo: pa });
  // tres pelícanos que planean a ras del agua, de derecha a izquierda, con su reflejo
  for (let k = 0; k < 3; k++) { const x = Math.round(300 - t * 26 - k * 13), y = 96 + k * 2 + Math.round(Math.sin(t * 1.3 + k) * 0.6); if (x < -10 || x > 330) continue;
    const ala = Math.floor(t * 3 + k) % 4 === 0 ? -1 : 0, cP = hex('#3a3040'), cL = hex('#8a6a6a');
    R.rect(x - 2, y, x + 3, y, cP); R.pset(x - 3, y, cP); R.pset(x - 4, y + 1, hex('#c8a040'));
    R.linea(x - 1, y, x - 5, y - 1 + ala, cP); R.linea(x + 1, y, x + 6, y - 1 + ala, cP); R.pset(x + 4, y - 1 + ala, cL);
    osc(x, y + 6, 0.25); osc(x + 1, y + 6, 0.25); }
};

// ── 2 · las cuatro barcas tiran a la vez ────────────────────────────────────────────────────────────────────────────────
const BARCAS = [[50, -1, 'colombia', [EL.oficialArmadaSJ, EL.marinoSJ], 'ancla'], [125, -1, 'espana', [EL.diplomaticoSJ, null], 'corona'],
  [195, 1, 'empresa', [EL.duenoSJ, EL.abogadoSJ], 'bolsa'], [262, 1, 'andino', [EL.mallkuSJ, EL.mamaTallaSJ], 'pila']];
const p2 = (t) => {
  const tira = 0.1 + 0.9 * suave(tramo(t, OWNERS - 0.35, OWNERS + 0.55)), tirando = t > OWNERS - 0.35;
  T.pecio(R, t, { encuadre: 'corte', camara: 'cerca', tiran: tira });
  const manos = [];
  for (const [k, [bx, dd, band, gente, razon]] of BARCAS.entries()) {
    const x = bx + dd * tira * 5 + Math.sin(t * 0.8 + k) * 1.5, ag = 96 + Math.round(Math.sin(t * 1.2 + k * 1.7)), op = { epoca: 'hoy', bandera: band, dir: dd, cabecea: 0.3 + tira * 0.7, escala: 1.4 };
    const rb = T.c_bote(R, x, ag, t, { ...op, capa: 'casco' }), bc = rb.bancadas ?? [];
    const popaX = (rb.popa ?? [x - dd * 40])[0], orden = bc.map((q, i) => [Math.abs(q[0] + 7 - popaX), i]).sort((p, q) => p[0] - q[0]);
    const ip = orden.length ? orden[0][1] : -1, iq = orden.length > 2 ? orden[orden.length - 2][1] : -1, haciaPopa = popaX > x ? 1 : -1;
    const alto = tirando ? Math.round(Math.min(1, (t - OWNERS + 0.35) * 2.5) * 10) : 0;
    const choque = (k === 1 || k === 2) && entre(t, EVER, EVER + 0.75);
    if (gente[1] && bc[iq]) R.actor(gente[1], bc[iq][0], bc[iq][1], t, { dir: -haciaPopa, habla: t < OWNERS && parp(t + k, 5), dedo: t > EACH + k * 0.2 && t < EACH + 1.2 + k * 0.2, sonrisa: t > REAS + 0.6, sorpresa: choque });
    let mano = null;
    if (bc[ip]) { const [px, py] = bc[ip], hala = tirando ? Math.round((Math.sin((t + k * 0.3) * 6) * 0.5 + 0.5) * 4) : 0;
      const ra = R.actor(gente[0], px, py - alto, t, { dir: haciaPopa, sostiene: tirando ? [px + 7 + haciaPopa * (9 - hala), py - 6 - alto + hala] : null, enfado: tirando && t < EACH && !choque, sorpresa: choque, habla: !tirando && parp(t + k * 0.7, 4), sonrisa: t > REAS + 0.4 });
      if (tirando) mano = ra?.mano; }
    T.c_bote(R, x, ag, t, { ...op, capa: 'borda' });
    if (mano && rb.popa) { const [hx, hy] = mano.map(Math.round), [qx, qy] = rb.popa.map(Math.round); R.linea(hx, hy, qx, qy, hex('#7a6a40')); R.linea(hx, hy - 1, qx, qy - 1, hex('#e0d090')); }
    // el golpe de agua en la popa cuando tiran a la vez
    const u = tramo(t, OWNERS - 0.2, OWNERS + 0.8); if (u > 0 && u < 1) { const sx = Math.round(x - dd * 40); for (let i = 0; i < 9; i++) { const a0 = (i / 8 - 0.5) * 2.4, rr = 3 + u * 10; R.pset(Math.round(sx + Math.sin(a0) * rr), Math.round(ag - 2 - Math.cos(a0) * rr * 0.6 * (1 - u)), hex('#f4fbff')); } }
    manos.push([Math.round(x), ag, razon, k]);
  }
  // las popas de España y de la empresa casi chocan: el golpe de agua entre las dos
  { const u = tramo(t, EVER - 0.05, EVER + 0.7); if (u > 0 && u < 1) for (let i = 0; i < 14; i++) { const a0 = (i / 13 - 0.5) * 2.8, rr = 2 + u * 13, x = Math.round(160 + Math.sin(a0) * rr), y = Math.round(94 - Math.cos(a0) * rr * 0.8 * (1 - u)); R.pset(x, y, hex('#f4fbff')); if (i % 3 === 0) R.pset(x, y - 1, hex('#c8ecf8')); } }
  // la luz de la tarde, cálida, más fuerte arriba
  T.tinte(R, 0, 100, [255, 140, 70], 0.27); T.tinte(R, 101, 179, [255, 150, 90], 0.1);
  // cada uno con sus razones: los bocadillos salen uno tras otro
  for (const [x, ag, razon, k] of manos) { const u = tramo(t, EACH + k * 0.2, EACH + k * 0.2 + 0.3);
    bocadillo(x, ag - 46, u, (bx, by) => { if (razon === 'pila') { for (let j = 0; j < 3; j++) { R.rect(bx - 4 + j, by + 2 - j * 2, bx + 3 - j, by + 3 - j * 2, hex('#a8acb4')); R.rect(bx - 4 + j, by + 2 - j * 2, bx + 3 - j, by + 2 - j * 2, hex('#e8ecf0')); } }
      else R.icono(razon, bx - 3, by - 3, razon === 'corona' ? hex('#d8a020') : razon === 'bolsa' ? hex('#8a6a2a') : hex('#2a4a8a'), hex('#d8cfb8')); }); }
};

// ── 3 · el laboratorio: el cañón en su tanque y la taza ────────────────────────────────────────────────────────────────
const p3 = (t) => {
  const g = T.cartagenaHoy(R, t, { encuadre: 'lab', camara: 'general' });
  // el técnico da con el nudillo en el cristal del tanque: suben burbujas
  const toca = entre(t, COL - 0.1, COL + 0.5);
  actor(EL.tecnicoSJ, 155, 158, t, { dir: -1, dedo: toca, sonrisa: t > COL + 0.6 && t < CANNON, sorpresa: t > CANNON && t < CANNON + 0.8 });
  if (t > COL) for (let k = 0; k < 10; k++) { const u = ((t - COL) * 0.9 + hs(k, 1) * 0.5) % 1.2; if (u > 1) continue; const x = Math.round(146 - hs(k, 2) * 50 + Math.sin(t * 3 + k) * 1.5), y = Math.round(154 - u * 34);
    if (y > 120) { R.pset(x, y, hex('#e8f8ff')); if (k % 2) R.pset(x + 1, y - 1, hex('#b8e0f0')); } }
  // la conservadora, detrás de la mesa, levanta la taza china hacia la luz en «Chinese porcelain»
  const lev = suave(tramo(t, PORC - 0.35, PORC + 0.25));
  const rc = actor(EL.conservadoraSJ, 203, 146, t, { dir: 1, sinSombra: true, sostiene: lev > 0 ? [lerp(222, 226, lev), lerp(136, 116, lev)] : null, sorpresa: lev > 0.9 && t < PORC + 0.9, sonrisa: t > PORC + 0.9 });
  // la arqueóloga, junto a la estantería, apunta en su tablilla y señala el cañón
  const ap = entre(t, CANNON - 0.05, CANNON + 1.4);
  const rq = actor(EL.arqueologaSJ, 284, 158, t, { dir: -1, dedo: ap, sostiene: ap ? null : [284 - 4, 146], habla: ap && parp(t, 6) });
  if (!ap && rq && rq.mano) { const [mx, my] = rq.mano.map(Math.round); R.rect(mx - 4, my - 7, mx + 2, my + 2, K); R.rect(mx - 3, my - 6, mx + 1, my + 1, hex('#f4f0e0')); R.rect(mx - 2, my - 7, mx, my - 6, hex('#8a8a90')); R.pset(mx - 2, my - 3, hex('#8a8a90')); R.pset(mx - 1, my - 3, hex('#8a8a90')); }
  T.cartagenaHoyDelante(R, t, { encuadre: 'lab', camara: 'general' });
  // la taza en su mano, por encima de la mesa
  if (lev > 0 && rc && rc.mano) T.c_taza(R, Math.round(rc.mano[0]) + 1, Math.round(rc.mano[1]) - 1, t, { escala: 1.6, trasluz: lev > 0.9 });
  // en «a cannon», el anillo que rodea el cañón
  const an = tramo(t, CANNON - 0.15, CANNON + 0.55); if (an > 0 && t < PORC + 0.6) AT.anillo(R, 90, 135, 50, 15, t, an);
};

// ── 4 · la bandeja: tres monedas, la cuerda, la etiqueta «2025» y «no se vende» ───────────────────────────────────────
const p4 = (t) => {
  const PTS = [[176, 96, P4], [176, 96, COINS - 0.05], [214, 108, COINS + 0.35], [250, 92, COINS + 0.75], [250, 92, ROPE - 0.45], [226, 142, ROPE + 0.05], [226, 142, 99]];
  let lu = [176, 96]; for (let i = 0; i < PTS.length - 1; i++) { const [x0, y0, t0] = PTS[i], [x1, y1, t1] = PTS[i + 1]; if (t >= t0 && t < t1) { const s = suave(tramo(t, t0, t1)); lu = [Math.round(lerp(x0, x1, s)), Math.round(lerp(y0, y1, s))]; } }
  const oL = { encuadre: 'lab', camara: 'cerca', lupa: lu, lupaDelante: true };
  const g = T.cartagenaHoy(R, t, oL);
  // la mano con guante trae la etiqueta del museo, «2025», y la deja junto a la cuerda
  const ent = suave(tramo(t, CAME - 0.55, CAME + 0.15)), sal = suave(tramo(t, STUD + 0.2, STUD + 0.9));
  const EX = 268, EY = 158;
  const hx = Math.round(lerp(340, EX + 14, ent) + sal * 80), hy = Math.round(lerp(150, EY, ent));
  const dejada = t > CAME + 0.15;
  const etiqueta = (x, y) => { R.rect(x - 13, y - 6, x + 13, y + 5, K); R.rect(x - 12, y - 5, x + 12, y + 4, hex('#fbf8ee')); R.rect(x - 12, y + 4, x + 12, y + 4, hex('#d8d0b8')); R.rect(x - 12, y - 5, x - 10, y + 4, hex('#2a5aa0'));
    R.numero('2025', x + 1, y + 3, { centro: true, color: hex('#1c2a4a'), sombra: false }); };
  if (dejada) { for (let i = -12; i <= 13; i++) osc(EX + i, EY + 6, 0.35); etiqueta(EX, EY); }
  if (ent > 0 && sal < 1) { if (!dejada) etiqueta(hx - 22, hy); T.brazo(R, hx + 46, hy + 30, hx, hy, '#e8eef0', -1, { codo: [hx + 26, hy + 22] }); }
  T.cartagenaHoyDelante(R, t, oL);
  // «not sold»: un sello rojo tacha el «$»
  const st = tramo(t, NOT - 0.12, NOT + 0.05);
  if (st > 0) { const sx = 72, sy = 86, s = st < 1 ? 1.6 - st * 0.6 : 1;
    R.disco(sx, sy, Math.round(9 * s) + 1, K); R.disco(sx, sy, Math.round(9 * s), hex('#f4efe2'));
    // el «$» a mano (5 × 9, verde) y, al caer el sello, el círculo rojo con su barra
    ['..#..', '.####', '#.#..', '#.#..', '.###.', '..#.#', '..#.#', '####.', '..#..'].forEach((f, j) => { for (let i = 0; i < 5; i++) if (f[i] === '#') { R.pset(sx - 2 + i, sy - 4 + j, hex('#1e6a34')); R.pset(sx - 1 + i, sy - 4 + j, hex('#1e6a34')); } });
    if (st >= 1) { const rojo = hex('#c8202a'); for (let d = -7; d <= 7; d++) { R.pset(sx + d, sy + d, rojo); R.pset(sx + d + 1, sy + d, rojo); }
      for (let a0 = 0; a0 < 6.283; a0 += 0.06) { R.pset(Math.round(sx + Math.cos(a0) * 10), Math.round(sy + Math.sin(a0) * 10), rojo); R.pset(Math.round(sx + Math.cos(a0) * 11), Math.round(sy + Math.sin(a0) * 11), rojo); } } }
};

// ── 5 · el atril vacío: Atom contesta ──────────────────────────────────────────────────────────────────────────────────
const p5 = (t) => {
  const o = { encuadre: 'anuncio', camara: 'cerca', luz: 'tarde', publico: false, flashes: 0 };
  const g = T.cartagenaHoy(R, t, o);
  T.cartagenaHoyDelante(R, t, o);
  const at = g.atril ?? [170, 150], AX = at[0] + 6, AY = 132;
  const v = tramo(t, P5 + 0.1, ASK + 0.3);
  if (v < 1) { const s = suave(v), x = lerp(262, AX, s), y = lerp(40, AY - 12, s) - Math.sin(s * Math.PI) * 18; AT.luciernaga(R, x, y, t, { dir: -1, cara: 'sonrisa' }); }
  else {
    const pose = t > COLH - 0.1 ? 'senala' : t > OWNS && t < HONEST ? 'piensa' : 'quieto';
    sombra(AX - 7, AY, 9, 0.3);
    AT.atom(R, AX, AY, t, { dir: t > COLH - 0.1 ? -1 : 1, pose, cara: t > HONEST && t < COLH ? 'normal' : 'sonrisa', habla: voz(t) });
  }
  // en «holds it», el ancla del panel brilla
  const br = tramo(t, HOLDS - 0.1, HOLDS + 0.7); if (br > 0 && br < 1) { const x = 160 + Math.round((br - 0.5) * 30), y = 74 + Math.round((br - 0.5) * -20);
    for (let k = -3; k <= 3; k++) { R.pset(x + k, y - k, hex('#fff6c0')); R.pset(x + k + 1, y - k, hex('#ffe08a')); }
    if (br > 0.4 && br < 0.7) { R.pset(160, 64, hex('#ffffff')); R.pset(159, 64, hex('#fff6c0')); R.pset(161, 64, hex('#fff6c0')); R.pset(160, 63, hex('#fff6c0')); R.pset(160, 65, hex('#fff6c0')); } }
};

// ── 6 · dos tribunales de noche ────────────────────────────────────────────────────────────────────────────────────────
const p6 = (t) => {
  const lu = 0.42 + 0.58 * suave(tramo(t, TWO - 0.15, TRIB + 0.35));
  const g = T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'dos', luz: 'noche', luces: lu });
  // sala A: el diplomático de España reclama; la abogada de Colombia le contesta
  actor(EL.abogadaSJ, 56, 158, t, { dir: 1, sostiene: [56 + 20, 146], habla: t > CLAIMS + 0.6 && t < TWO && parp(t, 6), sorpresa: entre(t, SPAIN + 0.3, CLAIMS + 0.4) });
  actor(EL.diplomaticoSJ, 94, 158, t, { dir: -1, dedo: entre(t, SPAIN - 0.1, CLAIMS + 0.6), habla: entre(t, SPAIN, CLAIMS + 0.5) && parp(t, 7), enfado: entre(t, SPAIN, CLAIMS + 0.6) });
  // sala B: al encenderse la luz entra la árbitra con sus carpetas y las deja junto al estrado
  if (t > TRIB + 0.2) { const u = suave(tramo(t, TRIB + 0.2, DECIDE)), x = Math.round(lerp(286, 226, u));
    const rr = actor(EL.arbitraSJ, x, 158, t, { dir: -1, anda: u > 0 && u < 1, sostiene: u < 1 ? [x - 4, 146] : null, dedo: u >= 1 && t > DECIDE + 0.1 });
    if (u < 1 && rr && rr.mano) { const [mx, my] = rr.mano.map(Math.round); R.rect(mx - 6, my - 6, mx + 2, my + 1, K); R.rect(mx - 5, my - 5, mx + 1, my - 3, hex('#3a6ab0')); R.rect(mx - 5, my - 2, mx + 1, my, hex('#c8a040')); }
    if (u >= 1) { R.rect(244, 149, 252, 157, K); R.rect(245, 150, 251, 152, hex('#3a6ab0')); R.rect(245, 153, 251, 156, hex('#c8a040')); osc(244, 158, 0.4); osc(252, 158, 0.4); } }
};

// ── 7 · las sillas esperan; la moneda gira sin decidir ─────────────────────────────────────────────────────────────────
const tarjeta = (x, y, u, n) => {   // una tarjeta dorada de mesa con su número, que se levanta (u 0–1)
  if (u <= 0) return; const h = Math.max(1, Math.round(12 * u));
  for (let i = -9; i <= 10; i++) osc(x + i, y + 1, 0.35);
  R.rect(x - 9, y - h, x + 9, y, K); R.rect(x - 8, y - h + 1, x + 8, y - 1, hex('#e0b440')); R.rect(x - 8, y - h + 1, x + 8, y - h + 1, hex('#f8e08a')); R.rect(x - 8, y - 1, x + 8, y - 1, hex('#a8822a'));
  if (u > 0.8) R.numero(n, x + 1, y - 3, { centro: true, color: hex('#3a2a10'), sombra: false });
};
const p7 = (t) => {
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'sillas' });
  T.tinte(R, 0, 179, [255, 160, 90], 0.16);
  const Y = 168;
  tarjeta(104, Y, suave(tramo(t, COMP - 0.2, COMP + 0.25)), '1');
  tarjeta(216, Y, suave(tramo(t, COMP + 0.1, COMP + 0.55)), '2');
  // la moneda cae entre las dos tarjetas y se queda girando de canto, yendo de una a otra sin decidirse
  const cae = tramo(t, SEARCH - 0.1, SEARCH + 0.35);
  if (cae > 0) { const r = 9, x0 = 160 + Math.round(Math.sin(Math.max(0, t - SEARCH - 0.35) * 1.6) * 22 * tramo(t, OWED - 0.6, OWED)),
      y0 = cae < 1 ? Math.round(lerp(20, Y - r - 1, cae * cae)) : Y - r - 1 - (t < SEARCH + 0.55 ? Math.round(Math.sin((t - SEARCH - 0.35) * 15) * 2) : 0);
    for (let i = -8; i <= 8; i++) osc(x0 + i, Y + 1, 0.3 * cae);
    T.c_moneda(R, x0, y0, t, { escala: 2.3, gira: true, vel: 5.5, sombra: false });
    bocadillo(x0, y0 - 26, tramo(t, ANY, ANY + 0.35), (bx, by) => R.icono('?', bx - 3, by - 3, hex('#c0302a'), hex('#e8d8c8'))); }
};

// ── 8 · la tumba: las flores bajan y se posan junto al cañón ───────────────────────────────────────────────────────────
const FLOR = ['..W..', '.WWW.', 'WWYWW', '.WSW.', '..S..'];
const florGrande = (x, y, giro) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const ch = giro ? FLOR[i][4 - j] : FLOR[j][i]; if (ch === '.') continue; R.pset(Math.round(x) + i - 2, Math.round(y) + j - 2, ch === 'Y' ? hex('#f0d060') : ch === 'S' ? hex('#b8c4d4') : hex('#f4f6fa')); } };
const DESTINO = [[106, 158], [113, 153], [120, 160], [127, 155], [134, 161], [140, 154], [146, 159]];
const p8 = (t) => {
  const d = suave(tramo(t, P8 + 0.1, DOWN + 0.5)), ax = Math.round(lerp(58, 82, d)), ay = Math.round(lerp(26, 118, d) + (t > GRAVE ? 3 * suave(tramo(t, GRAVE, GRAVE + 0.8)) : 0) + Math.sin(t * 1.4) * 1.5);
  const posa = DESTINO.map((_, k) => suave(tramo(t, S600 + k * 0.35, GRAVE + 0.2 + k * 0.25)));
  const cuantas = posa.filter((u) => u >= 1).length;
  T.pecio(R, t, { camara: 'cerca', luz: 'tenue', luces: [[ax, ay, 30, 0.6], [126, 156, 26, 0.12 + 0.06 * cuantas]] });
  // siete flores blancas bajan girando y meciéndose, y se posan junto a la boca del cañón
  DESTINO.forEach(([fx, fy], k) => { const u = posa[k]; if (u <= 0) return;
    const x = u < 1 ? fx + Math.sin(t * 1.6 + k * 1.3) * 8 * (1 - u) : fx, y = u < 1 ? lerp(-8, fy, u) : fy;
    if (u >= 1) { osc(x - 2, y + 3, 0.3); osc(x - 1, y + 3, 0.3); osc(x, y + 3, 0.3); osc(x + 1, y + 3, 0.3); R.pset(Math.round(x) + 3, Math.round(y) + 1, hex('#4a7a5a')); R.pset(Math.round(x) + 4, Math.round(y) + 2, hex('#3a6a4a')); }
    florGrande(x, y, u < 1 && Math.floor(t * 3 + k) % 2 === 0); });
  AT.luciernaga(R, ax, ay, t, { dir: 1, cara: t > GRAVE - 0.1 ? 'triste' : 'normal', brillo: 0.55 });
  T.pecioDelante(R, t, { camara: 'cerca', luz: 'tenue' });
};

// ── 9 · la pantalla del pecio, y la pregunta ───────────────────────────────────────────────────────────────────────────
const p9 = (t) => {
  const g = T.buque(R, t, { encuadre: 'pantallas', camara: 'cerca', luz: 'noche', foto: 1 });
  // el anillo que rodea el delfín del cascabel en la foto: lo que todavía puede contarnos
  const an = tramo(t, TELL - 0.5, TELL + 0.4); if (an > 0) { R.recorte([52, 28, 230, 146]); AT.anillo(R, 90, 97, 32, 17, t, an); R.recorte(null); }
  // Atom, en la consola: señala la foto; en «ask you» se vuelve hacia nosotros y se acerca
  const vu = suave(tramo(t, ASKYOU - 0.45, YOU + 0.25)), s = lerp(1, 1.4, vu), x = Math.round(lerp(222, 160, vu)), y = Math.round(lerp(156, 172, vu));
  const pose = vu > 0 && vu < 1 ? 'camina' : vu >= 1 ? (t > YOU + 0.5 ? 'senala' : 'quieto') : t > TREAS - 0.2 ? 'senala' : 'quieto';
  sombra(x - 7, y, Math.round(9 * s), 0.35);
  AT.atom(R, x, y, t, { dir: vu > 0.2 ? 1 : -1, pose, cara: vu > 0.5 ? 'sonrisa' : t > GOLD2 && t < TELL ? 'normal' : 'sonrisa', habla: voz(t), s });
  T.buqueDelante(R, t, { encuadre: 'pantallas', camara: 'cerca', luz: 'noche' });
};

// ── 10 · Atom en el pliegue de la carta, con la moneda que gira, pregunta ─────────────────────────────────────────────
const flor = (x, y, k) => { const c = hex('#f8f6ee'), cs = hex('#c8ccd4'); R.pset(x, y - 1, c); R.pset(x - 1, y, c); R.pset(x + 1, y, c); R.pset(x, y + 1, cs); R.pset(x, y, hex('#f0d060')); if (k % 2) R.pset(x + 1, y + 1, hex('#5a8a4a')); };
const p10 = (t) => {
  const g = T.carta(R, t, { encuadre: 'corte', abre: 1 });
  const gal = g.galeon ?? [240, 165], pl = g.pliegue ?? 44;
  // las flores que se posaron sobre el galeón, en la lámina
  [[-16, 1], [-10, -2], [-4, 0], [3, -1], [9, 1], [15, -2], [20, 0]].forEach(([dx, dy], k) => flor(gal[0] + dx, gal[1] - 3 + dy, k));
  // un halo tenue que late sobre el galeón
  for (let k = 0; k < 40; k++) { const a0 = k / 40 * 6.283, rr = 22 + Math.sin(t * 1.5) * 1.5; if (k % 2 === Math.floor(t * 2) % 2) R.pset(Math.round(gal[0] + Math.cos(a0) * rr), Math.round(gal[1] - 4 + Math.sin(a0) * rr * 0.35), hex('#f4e8c0')); }
  // Atom, sentado en el pliegue, con las piernas colgando sobre el mar; la moneda gira a su alrededor como un electrón
  const AX = 232, AS = pl + 10, cy = AS - 20;
  const ang = t * 2.2, mx = Math.round(AX + Math.cos(ang) * 30), my = Math.round(cy + Math.sin(ang) * 8 - Math.cos(ang) * 3), detras = Math.sin(ang) < 0;
  const moneda = () => T.c_moneda(R, mx, my, t, { escala: 1.8, gira: true, vel: 4.2, sombra: false });
  if (detras) moneda();
  for (let i = -10; i <= 10; i++) { osc(AX + i, pl + 1, 0.4); if (Math.abs(i) < 8) osc(AX + i, pl + 2, 0.25); }
  const pose = t > READ - 0.1 ? 'saluda' : t > WHO - 0.1 && t < TO + 0.8 ? 'brazos' : t > DECISION && t < WHO - 0.2 ? 'senala' : 'quieto';
  AT.atom(R, AX, AS, t, { dir: 1, pose, cara: t > WHO - 0.1 && t < TO + 0.6 ? 'sorpresa' : t > READ ? 'guino' : 'sonrisa', habla: voz(t), s: 2 });
  if (!detras) moneda();
  bocadillo(AX + 26, cy - 22, tramo(t, TO - 0.05, TO + 0.3) * (1 - tramo(t, READ - 0.4, READ - 0.1)), (bx, by) => R.icono('?', bx - 3, by - 3, hex('#c0302a'), hex('#e8d8c8')));
  T.cartaDelante(R, t, { encuadre: 'corte', abre: 1 });
};

const efectos = [[0.4, 'ola'], [OWNERS - 0.1, 'ola'], [EVER, 'golpecito'], [EACH + 0.3, 'pop'], [COL, 'golpecito'], [COL + 0.3, 'burbujas'], [CANNON, 'brillo'], [PORC, 'toc'],
  [COINS + 0.05, 'brillo'], [CAME + 0.1, 'papel'], [NOT, 'sello'], [ASK, 'whoosh'], [HOLDS, 'brillo'], [TRIB, 'interruptor'], [DECIDE - 0.2, 'pasos'],
  [COMP + 0.1, 'papel'], [SEARCH + 0.3, 'golpecito'], [ANY, 'pop'], [TELL, 'brillo'], [YOU, 'pasos'], [TO, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]],
  { efectos, año: (t) => (t < P2 ? 1708 : t < P3 ? 2026 : t < P5 ? 2025 : 2026) });
''')
