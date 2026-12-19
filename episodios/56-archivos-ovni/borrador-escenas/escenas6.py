import re

E = {}

# Los instantes se escriben en el cuerpo como @(s), en segundos desde el principio de la escena (de linea.json), y aquí se
# convierten en en('marca', fracción) con las marcas reales de la voz (marcas-ep56.json).
MARCAS = {
    'uf-aaro': [('aaro', 0.5, 21.61)],
    'uf-distancia': [('fijate', 0.2, 24.434)],
    'uf-datos': [('dos', 0.2, 18.448), ('conclusiones', 18.848, 27.593)],
}


def marcar(id_, cuerpo):
    ms = MARCAS[id_]

    def sub(m):
        s = float(m.group(1))
        k, a, b = ms[0]
        for (k2, a2, b2) in ms:
            if s >= a2 - 0.25:
                k, a, b = k2, a2, b2
        return "en('%s', %.4f)" % (k, (s - a) / (b - a))
    return re.sub(r'@\(([0-9.]+)\)', sub, cuerpo)


# ── lo común: sombras, búferes, tramas, cielo de noche, madera y pared de los insertos ──────────────────────────────
COMUN = r'''
const rd = Math.round, ease = (u) => u * u * (3 - 2 * u), cl = (v) => Math.max(0, Math.min(1, v));
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const C = T.C, K = hex('#141018'), BL = hex('#ffffff');
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const dentro = (x, y) => x >= 0 && x <= 319 && y >= 0 && y <= 179;
const osc = (x, y, a) => { x = rd(x); y = rd(y); if (!dentro(x, y)) return; R.pset(x, y, mez(R.pget(x, y), K, a)); };
const aclara = (x, y, c, a) => { x = rd(x); y = rd(y); if (!dentro(x, y)) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const sombra = (cx, y, w = 7, a = 0.42) => { for (let i = -w; i <= w; i++) { osc(cx + i, y, a); if (Math.abs(i) < w - 2) osc(cx + i, y + 1, a * 0.7); } };
// un chibi por su CENTRO, con la sombra pegada a los pies
const act = (def, cx, suelo, t, o = {}, conSombra = true) => { if (conSombra) sombra(cx, suelo, 7); return R.actor(def, rd(cx - 7), rd(suelo), t, o); };
// Atom en escena, por su centro, con su sombra
const atom = (cx, suelo, t, o = {}) => { sombra(cx, suelo, rd(7 * (o.s ?? 1)), 0.4); return T.AT.atom(R, rd(cx), rd(suelo), t, o); };
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const trama = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// degradado tramado de franjas (cols de arriba abajo) entre y0 e y1, de x0 a x1
const grad = (y0, y1, cols, x0 = 0, x1 = 319) => { const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k;
    for (let x = x0; x <= x1; x++) R.pset(x, y, f > trama(x, y) ? cols[k + 1] : cols[k]); } };
// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) en (cx, cy)
const nube = (cx, cy, w, c) => { const h = Math.max(3, rd(w * 0.32));
  for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const bul = Math.sin((i / w + 1) * 4.1 + cx * 0.01) * 0.25 + 0.75, e = (i / w) ** 2 + (j / (h * bul)) ** 2;
    if (e > 1 || j > h * 0.55) continue; const x = rd(cx + i), y = rd(cy + j); if (!dentro(x, y)) continue;
    R.pset(x, y, j > h * 0.18 ? c[0] : j < -h * 0.35 && i < w * 0.4 ? c[2] : c[1]); } };
// tres capas de nubes a tres velocidades (lejos lentas y pequeñas), en la banda y0…y0+18
const nubes = (t, c, y0 = 50, k0 = 0, n = 6) => { for (let k = 0; k < n; k++) { const capa = k % 3, v = [0.8, 1.8, 3.2][capa], w = [9, 14, 20][capa], y = y0 + [10, 4, -2][capa] + rd(hh(k, k0, 2) * 14);
  const W = 320 + 2 * w + 40, x = ((hh(k, k0, 1) * W + t * v) % W) - w - 20; nube(x, y, w + rd(hh(k, k0, 3) * 5), c); } };
// estrellas que titilan en un recuadro (fuera de la zona de Atom)
const estrellas = (t, x0, y0, x1, y1, n, k0 = 0) => { for (let k = 0; k < n; k++) { const x = rd(x0 + hh(k, k0, 21) * (x1 - x0)), y = rd(y0 + hh(k, k0, 22) * (y1 - y0));
  if (x >= 276 && y <= 46) continue; const b = Math.sin(t * (1.5 + hh(k, k0, 23) * 3) + k) ; const c = b > 0.6 ? hex('#ffffff') : b > -0.2 ? hex('#c8d0f0') : hex('#6a70a0');
  R.pset(x, y, c); if (k % 9 === 0 && b > 0.7) { aclara(x - 1, y, c, 0.5); aclara(x + 1, y, c, 0.5); aclara(x, y - 1, c, 0.5); aclara(x, y + 1, c, 0.5); } } };
// murciélagos que cruzan (alas arriba y abajo)
const murcielagos = (t, n, y0, y1, k0 = 0) => { for (let k = 0; k < n; k++) { const v = 14 + hh(k, k0, 31) * 10, W = 400, x = rd(((hh(k, k0, 32) * W + t * v) % W) - 40), y = rd(y0 + hh(k, k0, 33) * (y1 - y0) + Math.sin(t * 3 + k) * 4);
  if (x >= 270 && y <= 48) continue; const a = Math.sin(t * 16 + k * 2) > 0 ? -1 : 1; R.pset(x, y, K); R.pset(x - 1, y + a, K); R.pset(x + 1, y + a, K); R.pset(x - 2, y + a * 2, K); R.pset(x + 2, y + a * 2, K); } };
// madera con vetas (tablero de los insertos): cols = [sombra, base, luz]
const madera = (x0, y0, x1, y1, cols, sem = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const v = Math.sin(x * 0.045 + Math.sin(y * 0.21 + sem) * 2.2 + y * 0.9 + sem) + (hh(x >> 3, y, sem) - 0.5) * 0.5;
  R.pset(x, y, v > 0.82 ? cols[2] : v < -0.75 ? cols[0] : ((x * 3 + y * 7) % 13 === 0 && v < 0) ? cols[0] : cols[1]); }
  for (let k = 0; k < 6; k++) { const nx = rd(x0 + hh(k, sem, 41) * (x1 - x0)), ny = rd(y0 + hh(k, sem, 42) * (y1 - y0)); for (let a = -2; a <= 2; a++) { R.pset(nx + a, ny, cols[0]); if (Math.abs(a) < 2) R.pset(nx + a, ny - 1, cols[0]); } } };
// pared de paneles con junta y textura (los insertos de oficina)
const paneles = (y0, y1, base, osc2, luz, paso = 40) => { for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y >> 1, 7);
  R.pset(x, y, x % paso === 0 ? osc2 : x % paso === 1 ? luz : n > 0.93 ? mez(base, osc2, 0.5) : n < 0.04 ? mez(base, luz, 0.4) : base); } };
// una carpeta marrón cerrada, de lado (montones): w de ancho, 3 px de alto, con la pestaña de color
const capa = (x, y, w, tab, k) => { R.rect(x, y, x + w, y + 2, K); R.rect(x + 1, y, x + w - 1, y, hex('#ecd4a0')); R.rect(x + 1, y + 1, x + w - 1, y + 1, hex('#d8b878')); R.rect(x + 1, y + 2, x + w - 1, y + 2, hex('#a8884e'));
  const tx = x + 3 + ((k * 7) % Math.max(1, w - 10)); R.rect(tx, y - 1, tx + 4, y, tab); R.pset(x + 2 + (k * 5) % (w - 4), y + 1, hex('#f0ead8')); };
'''

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-aaro'] = ('Los montones del AARO', '''// UF-AARO (frase 22), 2026. Cuatro planos:
// 1. «more than two thousand cases on its desk»: la sala del AARO; el cajón de arriba del archivador no cierra de lleno:
//    Atom lo empuja con las dos manos, rebota, empuja con todo el cuerpo y en «cases» revienta: salen disparadas las
//    carpetas (GAG 7); la analista que entra con su pila se para en seco y el analista de la mesa se vuelve.
// 2. «in its July report it said that the ones it manages to solve…»: INSERTO del escritorio: la mano deja el informe de
//    julio (la pestaña con un sol), lo abre y en «solve» va marcando con el bolígrafo visto a visto los renglones con su icono.
// 3. «balloons, satellites, drones, birds or aircraft … none has shown any technology»: INSERTO de la mesa ante el corcho:
//    la mano reparte carpetas en cinco montones y la tarjeta de cada uno salta cuando la voz lo nombra; en «none», un visto
//    verde sobre cada tarjeta.
// 4. «beyond what we know … not enough data to decide»: el archivo con la luz encendida: la analista trae una caja nueva
//    («new cases») y el analista deja una carpeta en el montón pequeño, aparte, bajo el flexo: en «decide» salta su «?».''', COMUN + r'''
const P2 = @(4.42), P3 = @(9.25), P4 = @(15.15);
const CASES = @(2.68), DESK = @(3.60), JULY = @(4.78), REPORT = @(5.10), SAID = @(5.70), SOLVE = @(7.80);
const DROP = [@(9.38), @(10.28), @(11.48), @(12.32), @(12.80)], NONE = @(13.78);
const KNOW = @(16.24), MOST = @(17.44), NEW = @(17.96), SIMPLY = @(19.12), DATA = @(20.24), DECIDE = @(20.94);
const MANGA = '#3a5a8a';

// 1 · la sala del AARO: el gag del archivador
const carrito = (x, suelo, t) => {   // un carrito de correo con cajas, en primer término
  const y = suelo - 4; sombra(x + 18, suelo + 1, 20, 0.45);
  R.rect(x, y - 26, x + 36, y - 25, K); R.rect(x, y - 2, x + 36, y, K); R.rect(x + 1, y - 1, x + 35, y - 1, hex('#8a94a4'));
  R.rect(x + 1, y - 14, x + 35, y - 12, K); R.rect(x + 2, y - 13, x + 34, y - 13, hex('#8a94a4'));
  for (const px of [x, x + 36]) { R.rect(px, y - 34, px + 1, y, K); R.pset(px, y - 33, hex('#c8d0dc')); }
  R.rect(x + 36, y - 36, x + 40, y - 34, K);   // el asa
  T.c_caja(R, x + 9, y - 14, t, { escala: 1.1, tono: 1 }); T.c_caja(R, x + 27, y - 14, t, { escala: 1.1, tono: 3, cinta: false });
  T.c_caja(R, x + 18, y - 2, t, { escala: 1.5, tono: 0 }); for (let k = 0; k < 4; k++) capa(x + 2 + k, y - 4 - k * 3, 8, [C.rojo, hex('#3a7ad8')][k % 2], k);
  for (const px of [x + 4, x + 32]) { R.disco(px, suelo - 2, 2.2, K); R.pset(px, suelo - 2, hex('#6a7080')); }
};
const p1 = (t) => {
  const BUM = CASES + 0.05;
  const e1 = tramo(t, 0.85, 1.2), rb = tramo(t, 1.25, 1.5), e2 = tramo(t, 1.6, 2.1);
  const cajon = t >= BUM ? 1 : e2 > 0 ? lerp(0.85, 0.12, ease(e2)) : rb > 0 ? lerp(0.3, 0.85, rb) : e1 > 0 ? lerp(1, 0.3, ease(e1)) : 1;
  T.analisis(R, t, { cajon, tiembla: t > 1.9 && t < BUM, vuelan: tramo(t, BUM, BUM + 1.1) });
  // el analista de la mesa larga saca carpetas de la caja (detrás de la mesa) y se vuelve al oír el golpe
  const mira = t > BUM + 0.15, sube = Math.floor(t * 1.7) % 2;
  const ra = R.actor(EL.analistaAaroUF, 118, 143, t, { dir: mira ? 1 : -1, sostiene: mira ? false : [111, sube ? 124 : 129], sorpresa: mira && t < BUM + 1.2 });
  if (!mira) { const [mx, my] = ra.mano; R.rect(mx - 6, my - 2, mx, my + 1, K); R.rect(mx - 5, my - 1, mx - 1, my, hex('#d8b878')); R.pset(mx - 4, my - 2, C.rojo); }
  T.analisisDelante(R, t, { mesa: true });
  // la analista entra por la puerta con su pila de carpetas, y se para en seco
  const an = ease(tramo(t, 0.1, 1.7)), bx = lerp(42, 70, an);
  const rb2 = act(EL.analistaAaro2UF, bx, 157, t, { dir: 1, anda: an > 0 && an < 1, sostiene: true, sorpresa: t > BUM + 0.1 && t < BUM + 1.4 });
  { const [mx, my] = rb2.mano; for (let k = 0; k < 4; k++) capa(mx - 3 + (k % 2), my - 3 - k * 3, 10, [C.rojo, hex('#3a7ad8'), hex('#3ac85a')][k % 3], k); }
  // Atom: llega, empuja con las dos manos, rebota, empuja con todo el cuerpo… y sale despedido
  const llega = ease(tramo(t, 0.15, 0.8)), atr = ease(tramo(t, BUM, BUM + 0.35)), hop = Math.sin(Math.PI * tramo(t, BUM, BUM + 0.45)) * 6;
  const ax = lerp(244, 279, llega) + (e2 > 0 && t < BUM ? 2 * ease(e2) : 0) + (rb > 0 && rb < 1 ? -2 : 0) - 15 * atr + (t > 1.9 && t < BUM ? Math.round(Math.sin(t * 46)) : 0);
  const pose = llega < 1 ? 'camina' : t < BUM + 0.9 ? 'brazos' : 'piensa';
  atom(ax, 155 - hop, t, { dir: 1, pose, cara: t > BUM ? 'sorpresa' : t > 1.6 ? 'triste' : 'normal' });
  if (t > 1.9 && t < BUM) for (let k = 0; k < 2; k++) R.pset(rd(ax - 10 - k * 3), rd(134 + k * 4 - (t * 20 % 3)), hex('#cfe8ff'));   // gotas de esfuerzo
  if (t > BUM && t < BUM + 1.0 && Math.floor(t * 6) % 2) R.icono('!', rd(ax) - 1, 112, hex('#ffd040'), K, 2);
  carrito(150, 177, t);
  // la tromba de carpetas (más grandes, de lejos se leen): salen del cajón en abanico y se quedan por la moqueta
  const vu = tramo(t, BUM, BUM + 1.25);
  if (vu > 0) for (let k = 0; k < 15; k++) { const u = cl((vu - k * 0.03) / 0.7); if (u <= 0) continue;
    const tx = 192 + hh(k, 1, 201) * 84, ty = 161 + hh(k, 2, 201) * 16, x = rd(lerp(281, tx, u)), y = rd(lerp(120, ty, u) - Math.sin(Math.PI * u) * (26 + hh(k, 3, 201) * 30));
    const tab = [C.rojo, hex('#3a7ad8'), hex('#3ac85a'), hex('#e8a030')][k % 4];
    if (u >= 1) { sombra(x, y + 1, 6, 0.35); R.rect(x - 6, y - 3, x + 6, y, K); R.rect(x - 5, y - 2, x + 5, y - 1, hex('#d8b878')); R.rect(x - 5, y - 2, x + 5, y - 2, hex('#ecd4a0')); R.rect(x - 4, y - 4, x - 1, y - 3, tab); }
    else { const a = Math.floor(t * 10 + k) % 3 - 1; R.linea(x - 6, y + a * 3, x + 6, y - a * 3, K); R.linea(x - 6, y - 1 + a * 3, x + 6, y - 1 - a * 3, hex('#d8b878')); R.linea(x - 5, y - 2 + a * 3, x + 5, y - 2 - a * 3, hex('#ecd4a0')); R.pset(x + 5, y - 3 - a * 3, tab);
      if (k % 3 === 0) { const hx = x + 6, hy = y - 8; R.rect(hx - 2, hy - 1, hx + 2, hy, BL); R.pset(hx + 3, hy + (Math.floor(t * 12) % 2), hex('#c8c0b0')); } } }
};

// 2 · INSERTO: el informe de julio sobre el escritorio
const fondoInforme = () => horno('informe', () => {
  paneles(0, 54, hex('#3e4658'), hex('#2a3040'), hex('#525c72'), 46);
  // la ventana con la persiana (rayas de luz) y el estante con archivadores de anillas (sin letras)
  R.rect(186, 8, 262, 48, K); R.rect(187, 9, 261, 47, hex('#8ab0d8')); for (let y = 10; y < 47; y += 3) { R.rect(188, y, 260, y + 1, hex('#e8eef4')); R.rect(188, y + 1, 260, y + 1, hex('#b8c4d0')); }
  R.rect(184, 47, 264, 49, hex('#6a7080')); R.linea(222, 9, 222, 47, hex('#9aa0b0'));
  R.rect(58, 44, 170, 46, hex('#6a5038')); R.rect(58, 47, 170, 47, hex('#2a1e14'));
  for (let k = 0; k < 13; k++) { const x = 60 + k * 8 + (k > 8 ? 4 : 0), c = [hex('#2a4a8a'), hex('#8a2a2a'), hex('#2a6a4a'), hex('#c8a030'), hex('#4a4a5a')][k % 5];
    if (k === 9) { R.poligono([[x, 43], [x + 6, 43], [x + 13, 31], [x + 7, 31]], K); R.poligono([[x + 1, 42], [x + 5, 42], [x + 11, 32], [x + 8, 32]], c); continue; }
    R.rect(x, 28, x + 6, 43, K); R.rect(x + 1, 29, x + 5, 42, c); R.rect(x + 2, 32, x + 4, 34, hex('#e8e4dc')); R.disco(x + 3, 39, 1.2, hex('#1a1a20')); }
  R.rect(0, 50, 319, 54, hex('#2a2620')); R.rect(0, 50, 319, 50, hex('#4a4034'));
  madera(0, 55, 319, 179, [hex('#3a2416'), hex('#5a3a24'), hex('#7a5438')], 3);
  R.rect(0, 55, 319, 57, hex('#24160e'));
  // el secante de piel verde con su pespunte y sus esquinas
  R.rect(64, 70, 256, 170, K); R.rect(65, 71, 255, 169, hex('#2e5a42'));
  for (let y = 72; y < 169; y++) for (let x = 66; x < 255; x++) if (hh(x, y, 5) > 0.9) R.pset(x, y, hex('#28503a'));
  for (let x = 68; x < 253; x += 3) { R.pset(x, 73, hex('#6a8a6a')); R.pset(x, 167, hex('#6a8a6a')); }
  for (const [cx, cy, dx, dy] of [[65, 71, 1, 1], [255, 71, -1, 1], [65, 169, 1, -1], [255, 169, -1, -1]]) for (let j = 0; j < 12; j++) for (let i = 0; i < 12 - j; i++) R.pset(cx + dx * i, cy + dy * j, hex('#1e3a2a'));
  // el bote de los lápices
  R.rect(22, 70, 40, 96, K); R.rect(23, 71, 39, 95, hex('#4a5060')); R.rect(24, 72, 26, 94, hex('#6a7284')); R.rect(36, 72, 38, 94, hex('#363a46'));
  for (const [x, c, h] of [[26, '#e8c030', 20], [30, '#c83a2a', 16], [34, '#3a6ad8', 22]]) { R.rect(x, 70 - h, x + 2, 70, K); R.rect(x + 1, 71 - h, x + 1, 70, hex(c)); R.pset(x + 1, 69 - h, hex('#f0d8b0')); }
  // la grapadora
  R.rect(18, 140, 50, 150, K); R.rect(19, 141, 49, 145, hex('#2a2a32')); R.rect(19, 146, 49, 149, hex('#6a6a78')); R.rect(20, 141, 40, 141, hex('#5a5a68'));
  // el taco de notas amarillas y los clips
  R.rect(16, 112, 46, 132, K); R.rect(17, 113, 45, 131, hex('#f0d860')); R.rect(17, 113, 45, 114, hex('#f8e890')); for (let y = 118; y < 130; y += 4) R.linea(20, y, 40, y, hex('#c8b040'));
  for (const [x, y] of [[54, 160], [262, 172], [272, 168]]) { R.rect(x, y, x + 6, y + 2, hex('#9aa0b0')); R.pset(x + 1, y + 1, hex('#5a6070')); R.rect(x + 2, y + 1, x + 4, y + 1, hex('#5a6070')); }
  // la pila de carpetas de la derecha
  for (let k = 0; k < 7; k++) capa(262 + (k % 3), 156 - k * 4, 44, [C.rojo, hex('#3a7ad8'), hex('#3ac85a'), hex('#e8a030')][k % 4], k + 3);
  // la taza (el humo va vivo) y el sello con su tampón
  R.disco(286, 92, 10, K); R.disco(286, 92, 9, hex('#e8e4dc')); R.disco(286, 92, 7, hex('#3a2214')); R.disco(284, 90, 2, hex('#5a3a24'));
  R.rect(293, 88, 299, 96, K); R.rect(294, 89, 298, 95, hex('#e8e4dc')); R.rect(295, 90, 297, 94, hex('#5a3a24'));
  R.rect(262, 112, 284, 126, K); R.rect(263, 113, 283, 125, hex('#3a3a48')); R.rect(265, 115, 281, 123, hex('#c83a3a'));
});
const iconoMini = (x, y, tipo, e = 1) => { const P = { globo: ['.###.', '#####', '#####', '.###.', '..#..'], satelite: ['#...#', '##.##', '.###.', '##.##', '#...#'], dron: ['##.##', '.#.#.', '..#..', '.#.#.', '##.##'], pajaro: ['.....', '#...#', '.#.#.', '..#..', '.....'], avion: ['..#..', '#####', '..#..', '.###.', '..#..'] }[tipo];
  P.forEach((f, j) => { for (let i = 0; i < 5; i++) if (f[i] === '#') R.rect(x + i * e, y + j * e, x + i * e + e - 1, y + j * e + e - 1, hex('#2a3a5a')); }); };
const p2 = (t) => {
  R.copiar(fondoInforme());
  // la luz del flexo (de arriba a la izquierda), que tiembla un poco, y el polvo en el haz
  const fl = 0.16 + Math.sin(t * 9) * 0.01;
  for (let y = 58; y < 178; y++) for (let x = 70 + ((y - 58) >> 1); x < 250 - ((178 - y) >> 2); x += 1) if (((x + y) & 1) === 0) aclara(x, y, hex('#fff0c0'), fl);
  for (let k = 0; k < 14; k++) { const x = rd(100 + hh(k, 1, 51) * 140 + Math.sin(t * 0.7 + k) * 6), y = rd(62 + ((hh(k, 2, 51) * 100 + t * 4) % 100)); aclara(x, y, hex('#fff4d0'), 0.6); }
  // el humo de la taza
  for (let k = 0; k < 6; k++) { const u = ((t * 0.5 + k / 6) % 1), x = rd(286 + Math.sin(u * 6 + k) * 3), y = rd(80 - u * 26); aclara(x, y, hex('#e8e8f0'), 0.5 * (1 - u)); aclara(x + 1, y, hex('#e8e8f0'), 0.35 * (1 - u)); }
  // el informe: entra cerrado, empujado por la mano; se abre en «said»
  const en1 = ease(tramo(t, P2 + 0.05, REPORT)), fx = rd(lerp(360, 150, en1)), base = 160, abre = tramo(t, SAID - 0.25, SAID + 0.25);
  // dos hojas sueltas y una foto debajo del informe
  R.rect(70, 78, 112, 132, K); R.rect(71, 79, 111, 131, hex('#f0ead8')); for (let y = 84; y < 128; y += 5) R.linea(75, y, 106, y, hex('#b8b0a0'));
  R.rect(84, 120, 118, 150, K); R.rect(85, 121, 117, 149, BL); R.rect(87, 123, 115, 143, hex('#141a30')); R.disco(104, 131, 2.2, hex('#ff8a2a')); for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) aclara(104 + dx, 131 + dy, hex('#ff8a2a'), 0.5);
  if (abre < 0.5) {
    T.c_carpeta(R, fx, base, t, { escala: 7, semilla: 2 });
    // la pestaña del informe, con el sol (julio)
    R.rect(fx + 10, base - 63, fx + 34, base - 55, K); R.rect(fx + 11, base - 62, fx + 33, base - 56, hex('#f8e8a0')); R.disco(fx + 22, base - 59, 2.6, hex('#e8a020')); R.pset(fx + 22, base - 59, hex('#ffe060'));
    for (const [dx, dy] of [[-5, 0], [5, 0], [0, -4]]) R.pset(fx + 22 + dx, base - 59 + dy, hex('#e8a020'));
    if (abre > 0) { const w = rd(84 * (1 - abre * 2)); R.rect(fx - 42, base - 56, fx - 42 + w, base, hex('#a8884e')); }
  } else {
    T.c_carpeta(R, fx, base, t, { escala: 7, abierta: true, tachado: 0.15, semilla: 5 });
    // los cinco renglones con su icono (globo, satélite, dron, pájaro, avión) en la hoja de la derecha, al doble
    ['globo', 'satelite', 'dron', 'pajaro', 'avion'].forEach((tp, k) => { const y = base - 50 + k * 9; R.rect(fx + 6, y - 1, fx + 17, y + 10, hex('#f0ead8')); iconoMini(fx + 7, y, tp, 2); });
    if (abre < 1) { const w = rd(84 * (abre - 0.5) * 2); R.rect(fx - 84 + w, base - 56, fx - 84 + w + 3, base, hex('#a8884e')); }
  }
  // los vistos que pone el bolígrafo, uno por renglón, desde «solve»
  const VT = [SOLVE, SOLVE + 0.35, SOLVE + 0.7, SOLVE + 1.0, SOLVE + 1.3];
  VT.forEach((v, k) => { if (t > v) T.visto(R, fx + 58, base - 52 + k * 9, 1); });
  // la mano (brazo canónico desde abajo a la derecha): empuja el informe y luego escribe con el bolígrafo
  let wx, wy;
  if (t < REPORT + 0.1) { wx = fx + 92; wy = base - 14; }
  else { const k = VT.findIndex((v) => t < v); const kk = k < 0 ? 4 : k; const v0 = kk === 0 ? REPORT + 0.6 : VT[kk - 1], v1 = VT[kk];
    const u = k < 0 ? 1 : ease(tramo(t, v0, v1)), y0 = base - 48 + Math.max(0, kk - 1) * 9, y1 = base - 48 + kk * 9;
    wx = fx + 75 + (u > 0.8 ? -Math.sin((u - 0.8) * 15) * 2 : 0); wy = lerp(kk === 0 ? base - 14 : y0, y1, u) + 9;
    if (t > VT[4] + 0.4) { const sal = ease(tramo(t, VT[4] + 0.4, P3)); wx += sal * 20; wy += sal * 26; } }
  if (t >= REPORT + 0.1) { // el bolígrafo entre los dedos (la punta, a la izquierda de la mano)
    R.linea(rd(wx - 13), rd(wy - 5), rd(wx - 3), rd(wy - 13), K); R.linea(rd(wx - 12), rd(wy - 5), rd(wx - 2), rd(wy - 13), hex('#2a4aa8')); R.linea(rd(wx - 12), rd(wy - 6), rd(wx - 3), rd(wy - 14), hex('#5a7ad8')); R.pset(rd(wx - 14), rd(wy - 4), K); }
  T.brazo(R, rd(wx + 52), 214, rd(wx), rd(wy), MANGA, -1, { codo: [rd(wx + 30), rd(wy + 26)] });
  // el ventilador de mesa que gira (y su brisa levanta la esquina de las hojas)
  const ang = t * 18; R.rect(12, 76, 22, 79, K); R.rect(16, 64, 18, 76, hex('#4a4a58')); R.disco(17, 60, 8, K); R.disco(17, 60, 7, hex('#5a6070'));
  for (let b = 0; b < 3; b++) { const a = ang + b * 2.09; R.linea(17, 60, rd(17 + Math.cos(a) * 6), rd(60 + Math.sin(a) * 6), hex('#c8d0dc')); } R.disco(17, 60, 1.6, hex('#2a2a32'));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2 === 0 && Math.hypot(i - 2.5, j - 2.5) < 3.3) R.pset(14 + i, 57 + j, hex('#8a92a4'));
};

// 3 · INSERTO: la mesa ante la pared de casos; los cinco montones
const TIPOS = ['globo', 'satelite', 'dron', 'pajaro', 'avion'], MX = [62, 110, 158, 206, 254], N0 = [4, 5, 3, 4, 3], BASE = 166;
const AVION = ['...#...', '...#...', '.#####.', '#######', '...#...', '..###..', '...#...'];
const tarjeta = (x, y, tipo, s, e) => { if (tipo !== 'avion') return T.h_tarjeta(R, x, y, tipo, s, e); if (s <= 0) return; const W = 7 * e + 3;
  if (s < 1) { const r = Math.max(1, rd((W / 2) * s)), c = x + (W >> 1), cy = y + (W >> 1); R.rect(c - r, cy - r, c + r, cy + r, BL); return; }
  R.rect(x + 1, y + 1, x + W + 1, y + W + 1, hex('#2a2018')); R.rect(x, y, x + W, y + W, hex('#d86a2a')); R.rect(x + 1, y + 1, x + W - 1, y + W - 1, BL); R.rect(x + 1, y + W - 1, x + W - 1, y + W - 1, hex('#d8d4cc'));
  AVION.forEach((f, j) => { for (let i = 0; i < 7; i++) if (f[i] === '#') R.rect(x + 2 + i * e, y + 2 + j * e, x + 1 + (i + 1) * e, y + 1 + (j + 1) * e, hex('#1e2230')); }); };
const fondoMesa = () => horno('montones', () => {
  paneles(0, 100, hex('#3a4254'), hex('#283040'), hex('#4c566a'), 52);
  // el corcho con fotos de luces, fichas y notas (y los hilos rojos)
  R.rect(22, 26, 262, 92, K); R.rect(23, 27, 261, 91, hex('#8a6a40'));
  for (let y = 28; y < 91; y++) for (let x = 24; x < 261; x++) { const n = hh(x, y, 9); if (n > 0.78) R.pset(x, y, hex('#a8844e')); else if (n < 0.12) R.pset(x, y, hex('#6a4e2a')); }
  R.rect(20, 24, 264, 25, hex('#5a4a38')); R.rect(20, 93, 264, 94, hex('#3a2e22'));
  const fotos = [];
  for (let k = 0; k < 11; k++) { const x = 30 + (k % 6) * 38 + rd(hh(k, 1, 61) * 8), y = 32 + Math.floor(k / 6) * 28 + rd(hh(k, 2, 61) * 6); fotos.push([x, y]);
    R.rect(x, y, x + 18, y + 13, hex('#f0ead8')); R.rect(x + 2, y + 2, x + 16, y + 10, hex('#141a30')); R.pset(x + 9, y + 1, C.rojo); }
  for (let k = 0; k < 9; k++) { const x = 46 + rd(hh(k, 3, 61) * 200), y = 30 + rd(hh(k, 4, 61) * 52); R.rect(x, y, x + 9, y + 8, k % 3 ? hex('#f0d860') : hex('#e8e4dc')); for (let j = y + 3; j < y + 7; j += 2) R.linea(x + 2, j, x + 7, j, hex('#9a9480')); }
  for (let k = 0; k < 6; k++) { const [x0, y0] = fotos[k], [x1, y1] = fotos[(k * 3 + 4) % 11]; R.linea(x0 + 9, y0 + 1, x1 + 9, y1 + 1, hex('#c8302a')); }
  // la mesa: tablero claro de laminado con vetas suaves y el canto
  for (let y = 101; y <= 170; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.03 + y * 0.6 + Math.sin(y * 0.3) * 2); R.pset(x, y, v > 0.9 ? hex('#c8b490') : v < -0.92 ? hex('#a08a68') : ((x + y * 3) % 17 === 0) ? hex('#ae9a76') : hex('#b8a47e')); }
  R.rect(0, 100, 319, 102, hex('#6a5a44')); R.rect(0, 171, 319, 179, hex('#7a6448')); R.rect(0, 171, 319, 171, hex('#d8c4a0')); R.rect(0, 177, 319, 179, hex('#4a3a28'));
  for (let x = 0; x < 320; x += 6) R.pset(x + ((x / 6) % 2), 174, hex('#6a5438'));
  // la caja de las carpetas sin clasificar, a la izquierda, y la taza a la derecha
  T.c_caja(R, 18, 166, 0, { escala: 2.2, abre: 1, contenido: true, tono: 2 });
  R.rect(290, 140, 306, 162, K); R.rect(291, 141, 305, 161, hex('#c83a2a')); R.rect(292, 142, 294, 160, hex('#e85a4a')); R.rect(306, 146, 310, 156, K); R.rect(307, 147, 309, 155, hex('#c83a2a'));
  R.rect(291, 141, 305, 143, hex('#2a1810'));
  for (let i = -9; i <= 9; i++) osc(298 + i, 163, 0.4);
});
const p3 = (t) => {
  R.copiar(fondoMesa());
  // el reloj de pared con su segundero y las luces de las fotos que laten
  { R.disco(296, 70, 9, K); R.disco(296, 70, 8, hex('#f0ead8')); for (let k = 0; k < 12; k++) R.pset(rd(296 + Math.cos(k * 0.52) * 6), rd(70 + Math.sin(k * 0.52) * 6), hex('#5a5a68'));
    const a = t * Math.PI * 2 / 60 - Math.PI / 2; R.linea(296, 70, rd(296 + Math.cos(a) * 6), rd(70 + Math.sin(a) * 6), C.rojo); R.linea(296, 70, 296, 65, K); R.linea(296, 70, 300, 70, K); }
  for (let k = 0; k < 11; k++) { const x = 30 + (k % 6) * 38 + rd(hh(k, 1, 61) * 8), y = 32 + Math.floor(k / 6) * 28 + rd(hh(k, 2, 61) * 6), b = 0.5 + 0.5 * Math.sin(t * 2.4 + k * 1.7);
    const c = k % 4 === 0 ? hex('#ff8a2a') : hex('#e8e0b0'); R.pset(x + 6 + (k % 5), y + 5 + (k % 3), c); if (b > 0.5) { aclara(x + 5 + (k % 5), y + 5 + (k % 3), c, b * 0.6); aclara(x + 7 + (k % 5), y + 5 + (k % 3), c, b * 0.6); } }
  // el humo de la taza
  for (let k = 0; k < 5; k++) { const u = ((t * 0.45 + k / 5) % 1), x = rd(298 + Math.sin(u * 6 + k) * 3), y = rd(138 - u * 22); aclara(x, y, hex('#f0f0f4'), 0.45 * (1 - u)); }
  // los montones: crecen con cada carpeta que cae; la tarjeta salta cuando la voz los nombra
  const n = MX.map((_, k) => N0[k] + (t > DROP[k] ? 1 : 0));
  MX.forEach((x, k) => { sombra(x, BASE + 1, 15, 0.35);
    for (let j = 0; j < n[k]; j++) capa(x - 13 + rd(hh(k, j, 71) * 3), BASE - 3 - j * 3, 26, [C.rojo, hex('#3a7ad8'), hex('#3ac85a'), hex('#e8a030')][(j + k) % 4], j + k);
    const top = BASE - 3 * n[k] - 1, s = tramo(t, DROP[k], DROP[k] + 0.18), sb = s > 0 && s < 1 ? 0 : 0;
    if (s > 0) { const y = top - 25 - rd(Math.sin(Math.PI * tramo(t, DROP[k], DROP[k] + 0.3)) * 4); R.rect(x - 1, y + 20, x + 1, top, K); R.rect(x, y + 20, x, top, hex('#8a8a94')); tarjeta(x - 12, y, TIPOS[k], s, 3); }
    // en «none»: el visto verde de cada tarjeta, uno tras otro
    const vt = NONE + k * 0.18; if (t > vt) { const y = top - 25; T.visto(R, x + 6, y - 6, 1); }
  });
  // la mano reparte: lleva un taco de carpetas y deja una en cada montón al nombrarlo (desde abajo, en diagonal)
  if (t < DROP[4] + 0.9) {
    const k = DROP.findIndex((d) => t < d), kk = k < 0 ? 4 : k, d0 = kk === 0 ? P3 - 0.4 : DROP[kk - 1], d1 = DROP[kk];
    const u = k < 0 ? 1 : ease(tramo(t, d0 + 0.08, d1 - 0.02)), xa = kk === 0 ? MX[0] - 30 : MX[kk - 1], topk = BASE - 3 * N0[kk] - 4;
    let wx = lerp(xa, MX[kk], u) + 17, wy = topk - 2 - Math.sin(Math.PI * u) * 8;
    if (k < 0) { const sal = ease(tramo(t, DROP[4] + 0.15, DROP[4] + 0.9)); wx += sal * 30; wy += sal * 60; }
    const quedan = 4 - (k < 0 ? 5 : kk) + (k < 0 ? 0 : 1);
    for (let j = 0; j < Math.max(0, quedan); j++) capa(rd(wx - 28), rd(wy - 3 - j * 3), 24, [C.rojo, hex('#3a7ad8')][j % 2], j);
    T.brazo(R, rd(wx + 40), 214, rd(wx), rd(wy), MANGA, -1, { codo: [rd(wx + 22), rd(wy + 30)] });
  }
};

// 4 · el archivo con la luz encendida: el montón pequeño, aparte, bajo el flexo
const p4 = (t) => {
  const g = T.archivo(R, t, { encuadre: 'sala', luz: 'encendida' });
  // el analista detrás de la mesa, en el hueco entre el flexo y la caja: mira la carpeta, duda y la deja aparte
  const deja = tramo(t, DATA - 0.5, DATA), duda = t > DECIDE - 0.1;
  // el haz del flexo sobre el hueco de la mesa (donde va el montón pequeño, aparte)
  for (let y = 117; y < 137; y++) { const w = (y - 116) * 0.75; for (let x = rd(128 + (y - 116) * 0.5 - w); x <= rd(128 + (y - 116) * 0.5 + w); x++) if (((x + y) & 1) === 0 || y > 131) aclara(x, y, hex('#fff0b0'), y > 131 ? 0.4 : 0.22); }
  const nPeq = 2 + (t > DATA ? 1 : 0), PX = 140;
  for (let j = 0; j < nPeq; j++) capa(PX - 9 + (j % 2), 133 - j * 3, 18, [C.rojo, hex('#3a7ad8'), hex('#e8a030')][j], j + 1);
  if (t > DECIDE - 0.15) { const s = tramo(t, DECIDE - 0.15, DECIDE + 0.05), y = 132 - nPeq * 3 - 18 - rd(Math.sin(Math.PI * tramo(t, DECIDE - 0.15, DECIDE + 0.3)) * 3); R.rect(PX - 1, y + 14, PX, 132 - nPeq * 3, K); T.h_tarjeta(R, PX - 8, y, 'duda', s, 2); }
  T.archivoDelante(R, t, { encuadre: 'sala' });
  // el analista, delante de la mesa: mira la carpeta, duda y la deja en el montón pequeño
  const ra = act(EL.analistaAaroUF, 118, 160, t, { dir: 1, sostiene: deja < 1 ? [rd(lerp(124, 134, deja)), rd(lerp(140, 136, deja))] : false, dedo: t > KNOW && t < KNOW + 0.9, triste: duda, habla: t > MOST && t < NEW + 0.6 && Math.sin(t * 8) > 0 });
  if (deja < 1 && !(t > KNOW && t < KNOW + 0.9)) { const [mx, my] = ra.mano; R.rect(mx - 1, my - 5, mx + 8, my + 1, K); R.rect(mx, my - 4, mx + 7, my, hex('#d8b878')); R.rect(mx + 1, my - 3, mx + 5, my - 3, hex('#141418')); R.pset(mx + 6, my - 5, C.rojo); }
  // la analista trae la caja nueva («new cases») y la deja en la mesa
  const va = ease(tramo(t, P4 + 0.4, NEW + 0.15)), sale = ease(tramo(t, NEW + 1.3, NEW + 3.3)), bx = sale > 0 ? lerp(204, 330, sale) : lerp(330, 204, va);
  const puesta = t > NEW + 0.2;
  const rb = act(EL.analistaAaro2UF, bx, 162, t, { dir: sale > 0 ? 1 : -1, anda: (va > 0 && va < 1) || (sale > 0 && sale < 1), sostiene: puesta ? false : [rd(bx - 9), 140], sonrisa: t > NEW && t < NEW + 1.3 });
  if (!puesta) { const [mx, my] = rb.mano; T.c_caja(R, rd(mx - 2), rd(my + 1), t, { escala: 1.2, tono: 4 }); }
  else T.c_caja(R, 196, 139, t, { escala: 1.2, tono: 4, abre: tramo(t, NEW + 0.9, NEW + 1.4), contenido: true });
  // en «decide», el «?» sobre el analista
  if (duda && t < DECIDE + 0.9) R.icono('?', 112, rd(116 - Math.sin(Math.PI * tramo(t, DECIDE - 0.1, DECIDE + 0.35)) * 3), hex('#ffd040'), K, 2);
};
const efectos = [[0.95, 'golpecito'], [1.7, 'golpecito'], [CASES + 0.05, 'avalancha'], [CASES + 0.6, 'papel'],
  [REPORT, 'papel'], [SOLVE, 'lapiz'], [SOLVE + 1.0, 'lapiz'],
  [DROP[0], 'papel'], [DROP[1], 'pop'], [DROP[2], 'papel'], [DROP[3], 'pop'], [DROP[4], 'papel'], [NONE, 'brillo'],
  [NEW + 0.2, 'toc'], [DATA, 'papel'], [DECIDE, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 2026 });
''')

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-distancia'] = ('La distancia', '''// UF-DISTANCIA (frase 23), la pausa «fíjate». Cuatro planos:
// 1. «notice what "unresolved" actually means… never means "impossible"»: el estudio de noche se congela un instante (⏸);
//    Atom llega a la pizarra: en «unresolved» se dibuja un «?» grande; en «impossible», un «!» que se tacha con una cruz roja.
// 2. «It means data is missing. If you see a light from just one spot»: la mesa: un rompecabezas del cielo de noche con
//    huecos; Atom encaja su pieza, sacude la caja vacía («?»); luego, desde un solo punto, guiña un ojo y señala la Luna.
// 3. «small and close or huge and far away…»: INSERTO en la ventana: Atom, en el alféizar, levanta una moneda (GAG 6) y en
//    «huge and far away» tapa la Luna entera; el gato se despierta; en «without the distance» la moneda se inclina y la Luna asoma.
// 4. «its size or its speed… a slow drone or something incredibly fast»: INSERTO de la línea de mira: desde la ventana de
//    la casa, Atom mira; en su línea, un dron pequeño y cerca y una luz enorme y lejos se ven como una sola; la línea gira:
//    el dron avanza un palmo despacio y la luz lejana recorre el cielo a toda velocidad.''', COMUN + r'''
const P2 = @(5.86), P3 = @(11.44), P4 = @(17.52);
const NOTICE = @(0.32), UNRES = @(0.80), NEVER = @(3.78), IMPOS = @(4.56);
const DATA = @(6.24), MISSING = @(6.78), LIGHT = @(9.48), ONE = @(10.20);
const SMALL = @(12.80), CLOSE = @(13.44), HUGE = @(14.14), FAR = @(14.86), AWAY = @(15.18), WITHOUT = @(16.24);
const SIZE = @(18.00), SPEED = @(18.76), SAME = @(20.10), SLOW = @(21.44), DRONE = @(21.78), INCRED = @(23.04), FAST = @(23.64);
const TIZA = hex('#e8f0e0'), TIZA2 = hex('#b8c8b0');

// 1 · la pizarra: el «?» de «unresolved» y el «!» tachado de «impossible»
const trazo = (pts, u, c, g = 2) => { const n = pts.length - 1, m = u * n; for (let i = 0; i < n; i++) { if (m <= i) break; const f = Math.min(1, m - i), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], xe = x0 + (x1 - x0) * f, ye = y0 + (y1 - y0) * f;
  for (let a = 0; a < g; a++) for (let b = 0; b < g; b++) R.linea(rd(x0 + a), rd(y0 + b), rd(xe + a), rd(ye + b), (a + b) % 2 ? TIZA2 : c); } };
const arco = (cx, cy, r, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
const p1 = (t) => {
  const uq = ease(tramo(t, UNRES - 0.1, UNRES + 0.9)), ue = ease(tramo(t, IMPOS - 0.25, IMPOS + 0.25)), ux = ease(tramo(t, IMPOS + 0.35, IMPOS + 0.8));
  T.estudio(R, t, { pizarra: (R2, t2, r) => {
    // el «?»: el arco, el palo y el punto
    const Q = [...arco(140, 50, 11, Math.PI * 1.1, Math.PI * 2.35, 12), [146, 64], [144, 72]];
    trazo(Q, cl(uq * 1.25), TIZA, 3); if (uq > 0.85) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) R2.pset(143 + a, 80 + b, TIZA);
    // el «!» y la cruz roja que lo tacha
    if (ue > 0) { trazo([[178, 40], [178, 70]], ue, TIZA, 3); if (ue > 0.9) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) R2.pset(178 + a, 78 + b, TIZA); }
    if (ux > 0) { trazo([[164, 38], [194, 84]], cl(ux * 2), hex('#ff6a5a'), 2); trazo([[194, 38], [164, 84]], cl(ux * 2 - 1), hex('#ff6a5a'), 2); }
  } });
  // la pausa: el mundo se congela un instante al principio («notice»)
  const pz = tramo(t, 0, 0.18) * (1 - tramo(t, 0.75, 1.15)); if (pz > 0) T.AT.pausa(R, pz, pz > 0.5);
  // Atom llega desde la derecha, señala la pizarra, niega con la cabeza en «never» y vuelve a señalar en «impossible»
  const ll = ease(tramo(t, 0.15, 0.85)), ax = lerp(296, 214, ll), niega = t > NEVER - 0.1 && t < NEVER + 0.6;
  const pose = ll < 1 ? 'camina' : (t > UNRES - 0.1 && t < UNRES + 1.1) || (t > IMPOS - 0.3 && t < IMPOS + 0.9) ? 'senala' : t > IMPOS + 0.9 ? 'sostiene' : 'piensa';
  atom(ax, 158, t, { dir: niega ? (Math.floor(t * 7) % 2 ? 1 : -1) : -1, pose, cara: t > IMPOS + 0.9 ? 'sonrisa' : niega ? 'normal' : 'normal' });
  // la tiza en la mano mientras dibuja
  T.estudioDelante(R, t, {});
};

// 2 · la mesa: el rompecabezas con huecos
const PZ = [108, 100, 186, 139], PW = 13;   // el rompecabezas (x0, y0, x1, y1) y el lado de cada pieza
const HUECOS = [[4, 1], [1, 2], [5, 0]];      // columna y fila de las piezas que faltan (la primera la pone Atom)
const pintaCielo = (x, y, t) => { const [x0, y0, x1, y1] = PZ, u = (y - y0) / (y1 - y0);
  const c = u < 0.3 ? (trama(x, y) < u / 0.3 ? hex('#3a3a8a') : hex('#24286a')) : u < 0.62 ? (trama(x, y) < (u - 0.3) / 0.32 ? hex('#c86a6a') : hex('#3a3a8a')) : u < 0.8 ? (trama(x, y) < (u - 0.62) / 0.18 ? hex('#f0a050') : hex('#c86a6a')) : hex('#1a1426');
  const loma = y1 - 7 - rd(3 + Math.sin(x * 0.2) * 2 + Math.sin(x * 0.07) * 2); return y > loma ? hex('#1a1426') : c; };
const puzzle = (t, faltan) => {
  const [x0, y0, x1, y1] = PZ; sombra(147, y1 + 2, 42, 0.4);
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, pintaCielo(x, y, t));
  for (let k = 0; k < 12; k++) { const x = x0 + 2 + rd(hh(k, 1, 81) * 74), y = y0 + 2 + rd(hh(k, 2, 81) * 10); R.pset(x, y, Math.sin(t * 3 + k) > 0 ? BL : hex('#9aa0c8')); }
  // la luz del puzle: el punto naranja con su halo
  R.disco(160, 112, 3, hex('#ff8a2a')); R.disco(159, 111, 1.4, hex('#ffe0a0')); for (let a = 0; a < 24; a++) { const p = a / 24 * 6.283; aclara(rd(160 + Math.cos(p) * 5), rd(112 + Math.sin(p) * 5), hex('#ffb060'), 0.4); }
  // las juntas, con sus muescas
  for (let x = x0 + PW; x < x1; x += PW) { R.linea(x, y0, x, y1, hex('#14101e')); for (let y = y0 + 6; y < y1; y += PW) R.disco(x + 1, y, 1.4, hex('#14101e')); }
  for (let y = y0 + PW; y < y1; y += PW) { R.linea(x0, y, x1, y, hex('#14101e')); for (let x = x0 + 6; x < x1; x += PW) R.disco(x, y + 1, 1.4, hex('#14101e')); }
  // los huecos: oscuros, con la sombra del borde y la madera de la mesa al fondo
  for (const [c, f] of faltan) { const hx = x0 + c * PW, hy = y0 + f * PW; R.rect(hx, hy, hx + PW, hy + PW, hex('#3a2010')); R.rect(hx + 1, hy + 2, hx + PW - 1, hy + PW - 1, hex('#6a4024'));
    for (let i = 4; i < PW; i += 4) R.linea(hx + 1, hy + i, hx + PW - 1, hy + i + 1, hex('#7a5030')); R.rect(hx, hy, hx + PW, hy + 1, hex('#1a0c06')); R.rect(hx, hy, hx + 1, hy + PW, hex('#1a0c06')); }
};
const p2 = (t) => {
  T.estudio(R, t, { camara: 'mesa' });
  const coge = t > MISSING - 0.45 && t < MISSING + 1.3, encaja = t > DATA;
  puzzle(t, encaja ? HUECOS.slice(1) : HUECOS);
  // la caja del rompecabezas, vacía, junto a Atom (la coge y la sacude en «missing»)
  if (!coge) { sombra(228, 147, 12, 0.4); R.rect(216, 134, 240, 146, K); R.rect(217, 135, 239, 145, hex('#5a4030')); R.rect(217, 135, 239, 137, hex('#7a5a40')); R.rect(219, 138, 237, 144, hex('#2a1a10')); }
  // Atom (al doble, de pie en la mesa): trae la pieza y la encaja («data»); sacude la caja vacía («missing»); luego guiña
  // un ojo y señala la Luna de la ventana («a light»); en «one spot», un círculo bajo sus pies
  const va = ease(tramo(t, P2, DATA - 0.2)), ax = lerp(222, 204, va), mueve = ease(tramo(t, @(8.6), LIGHT - 0.25)), ax2 = lerp(ax, 214, mueve);
  const sacude = coge ? Math.round(Math.sin(t * 30) * 2) : 0;
  const pose = mueve > 0 && mueve < 1 ? 'camina' : t > LIGHT - 0.25 ? 'senala' : coge ? 'sostiene' : va < 1 ? (va > 0 ? 'camina' : 'sostiene') : t < DATA + 0.4 ? 'sostiene' : 'piensa';
  const ra = atom(ax2 + sacude, 150, t, { s: 2, dir: t > @(8.6) ? 1 : -1, pose, cara: t > LIGHT - 0.1 ? 'guino' : coge && t > MISSING ? 'sorpresa' : 'normal' });
  const [mx, my] = ra.mano;
  if (!encaja) { const px = rd(lerp(mx - 8, PZ[0] + HUECOS[0][0] * PW + 1, tramo(t, DATA - 0.35, DATA))), py = rd(lerp(my - 6, PZ[1] + HUECOS[0][1] * PW + 1, tramo(t, DATA - 0.35, DATA)));
    R.rect(px - 1, py - 1, px + PW - 1, py + PW - 1, K); for (let y = 0; y < PW - 1; y++) for (let x = 0; x < PW - 1; x++) R.pset(px + x, py + y, pintaCielo(PZ[0] + HUECOS[0][0] * PW + 1 + x, PZ[1] + HUECOS[0][1] * PW + 1 + y, t)); }
  if (coge) { const bx = rd(mx - 12), by = rd(my - 8); R.rect(bx, by, bx + 24, by + 12, K); R.rect(bx + 1, by + 1, bx + 23, by + 11, hex('#5a4030')); R.rect(bx + 3, by + 3, bx + 21, by + 9, hex('#2a1a10')); }
  if (coge && t > MISSING) R.icono('?', rd(ax2) - 4, 62, hex('#ffd040'), K, 2);
  if (t > ONE - 0.1) { const sp = ease(tramo(t, ONE - 0.1, ONE + 0.2)), r = 3 + rd(sp * 6); for (let a = 0; a < 48; a++) { const p = a / 48 * 6.283; R.pset(rd(214 + Math.cos(p) * r * 1.6), rd(151 + Math.sin(p) * r * 0.4), hex('#ffd040')); } }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// 3 · INSERTO: el alféizar de noche; la moneda tapa la Luna (gag 6)
const SCR = R.nuevo();
const fondoVentana = () => horno('ventana', () => {
  // la pared de ladrillo de dentro, en penumbra
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = y >> 3, bx = (x + (fila % 2) * 8) % 16; R.pset(x, y, (y & 7) === 7 || bx === 15 ? hex('#2a1a16') : hh(x >> 4, fila, 3) > 0.5 ? hex('#5a3226') : hex('#4a2a20')); }
});
const p3 = (t) => {
  R.copiar(fondoVentana());
  const [X0, Y0, X1, Y1] = [36, 16, 268, 140];   // el hueco de la ventana
  // el cielo, dentro del hueco
  grad(Y0, Y1, [hex('#0c0e2a'), hex('#141838'), hex('#1c2048'), hex('#282a58')], X0, X1);
  R.recorte([X0, Y0, X1, Y1]);
  estrellas(t, X0, Y0, X1, 100, 46, 5);
  // la Vía Láctea tenue en diagonal, nubes altas a tres velocidades y la luz de un avión que cruza despacio
  for (let k = 0; k < 220; k++) { const u = hh(k, 1, 111), x = rd(X0 + u * (X1 - X0)), y = rd(70 - u * 46 + (hh(k, 2, 111) - 0.5) * 16); if (trama(x, y) < 0.5) aclara(x, y, hex('#8a8ac8'), 0.22); }
  nubes(t, [hex('#262850'), hex('#34366a'), hex('#50528a')], 30, 13, 5);
  { const u = ((t + 3) / 14) % 1, x = rd(lerp(X0 + 4, X1 - 4, u)), y = rd(44 - u * 10); if (Math.floor(t * 3) % 2) { R.pset(x, y, hex('#ff4a3a')); aclara(x + 1, y, hex('#ff4a3a'), 0.5); } else R.pset(x, y, hex('#e8e8f0')); }
  // la Luna (detrás de la moneda), con sus mares y su halo tramado
  const ax = 232, suelo = Y1 - 8, prev0 = R.usar(SCR), gB = T.AT.atom(R, ax, suelo, 0, { s: 2, dir: -1, pose: 'brazos' }), gS = T.AT.atom(R, ax, suelo, t, { s: 2, dir: -1, pose: 'sostiene' }); R.usar(prev0);
  const LX = rd(gB.mano[0] - 3), LY = rd(gB.mano[1] - 6), LR = 9;
  for (let r = LR + 9; r > LR; r--) for (let a = 0; a < 90; a++) { const p = a / 90 * 6.283; if (trama(rd(LX + Math.cos(p) * r), rd(LY + Math.sin(p) * r)) < 0.5 * (1 - (r - LR) / 9)) R.pset(rd(LX + Math.cos(p) * r), rd(LY + Math.sin(p) * r), hex('#3a3c6a')); }
  R.disco(LX, LY, LR, hex('#f6f0d0')); R.disco(LX - 3, LY - 2, 2.4, hex('#d0c49c')); R.disco(LX + 3, LY + 3, 1.8, hex('#d0c49c')); R.disco(LX + 2, LY - 4, 1.2, hex('#d0c49c')); R.pset(LX - 4, LY + 4, hex('#d0c49c'));
  nubes(t, [hex('#1c1e40'), hex('#2a2c5a'), hex('#4a4a7a')], 92, 7, 5);
  // los tejados de enfrente, con chimeneas que humean, ventanas que se encienden, una antena y un árbol que se mece
  for (let x = X0; x <= X1; x++) { const k = Math.floor((x - 30) / 46), h = 122 + rd(hh(k, 1, 91) * 6), pico = Math.abs(((x - 30) % 46) - 23); const top = h - Math.max(0, 8 - pico * 0.5) | 0;
    R.linea(x, top, x, Y1, hex('#0a0b18')); if ((x - 30) % 46 === 0) R.linea(x, top, x, Y1, hex('#141628')); }
  for (let k = 0; k < 6; k++) { const bx = 44 + k * 46, h = 122 + rd(hh(k, 1, 91) * 6); for (let j = 0; j < 2; j++) { const wx = bx + 6 + j * 16, wy = h + 8, on = Math.sin(t * 0.4 + k * 2 + j) > -0.3; if (wx + 5 > X1 - 1) continue;
    R.rect(wx, wy, wx + 5, wy + 6, on ? hex('#e8b050') : hex('#1a1c30')); if (on) R.rect(wx + 2, wy, wx + 2, wy + 6, hex('#a8702a')); } }
  for (const cx of [70, 162]) { R.rect(cx, 108, cx + 5, 120, hex('#0a0b18')); for (let k = 0; k < 4; k++) { const u = ((t * 0.3 + k / 4) % 1); aclara(cx + 2 + Math.sin(u * 5 + k) * 3, 106 - u * 18, hex('#6a6a8a'), 0.5 * (1 - u)); } }
  R.linea(268, 120, 268, 104, hex('#0a0b18')); R.linea(262, 106, 274, 106, hex('#0a0b18')); R.linea(264, 110, 272, 110, hex('#0a0b18'));
  { const bal = Math.sin(t * 1.3) * 2; R.disco(rd(112 + bal), 108, 10, hex('#0a0b18')); R.disco(rd(104 + bal), 112, 7, hex('#0a0b18')); R.rect(110, 112, 113, 130, hex('#0a0b18')); }
  murcielagos(t, 2, 40, 90, 3);
  R.recorte(null);
  // el marco de la ventana (roble), el parteluz en cruz y el alféizar; las cortinas de terciopelo que se mecen
  const MAD = hex('#7a5430'), MADL = hex('#a8784a'), MADS = hex('#4a3018');
  R.rect(X0 - 6, Y0 - 6, X1 + 6, Y0 - 1, MAD); R.rect(X0 - 6, Y0 - 6, X1 + 6, Y0 - 6, MADL); R.rect(X0 - 6, Y0 - 1, X1 + 6, Y0 - 1, MADS);
  R.rect(X0 - 6, Y0, X0 - 1, Y1, MAD); R.rect(X1 + 1, Y0, X1 + 6, Y1, MAD); R.rect(X0 - 2, Y0, X0 - 1, Y1, MADS); R.rect(X1 + 1, Y0, X1 + 2, Y1, MADS);
  R.rect(162, Y0, 165, Y1, MAD); R.rect(162, Y0, 162, Y1, MADL); R.rect(165, Y0, 165, Y1, MADS); R.rect(X0, 76, X1, 79, MAD); R.rect(X0, 76, X1, 76, MADL); R.rect(X0, 79, X1, 79, MADS);
  for (const [x0, x1] of [[X0, 162], [166, X1]]) for (let k = 0; k < 3; k++) R.linea(x0 + 8 + k * 3, Y0 + 4 + k * 10, x0 + 30 + k * 3, Y0 + 4 + k * 10 - 14, mez(hex('#282a58'), BL, 0.18));
  // el alféizar
  R.rect(X0 - 14, Y1 + 1, X1 + 14, Y1 + 9, K); R.rect(X0 - 13, Y1 + 1, X1 + 13, Y1 + 7, MAD); R.rect(X0 - 13, Y1 + 1, X1 + 13, Y1 + 1, MADL); R.rect(X0 - 13, Y1 + 8, X1 + 13, Y1 + 9, MADS);
  for (let x = X0 - 10; x < X1 + 10; x += 9) R.linea(x, Y1 + 3, x + 5, Y1 + 3, hex('#8a6038'));
  for (const lado of [0]) { const xb = lado ? 298 : 0, w = 22; for (let y = 0; y < 180; y++) { const ond = Math.sin(y * 0.08 + t * 1.2 + lado) * 2; for (let i = 0; i < w; i++) { const x = rd(xb + i + (lado ? -ond : ond)); if (x < 0 || x > 319) continue; if (lado && y < 48) continue; const f = Math.sin((i + ond) * 0.9);
    R.pset(x, y, f > 0.55 ? hex('#c83a3a') : f > -0.3 ? hex('#9a2626') : hex('#6a1a1a')); } } }
  // el gato duerme en el alféizar, a la izquierda (respira y mueve la cola); en la moneda se despierta
  const gx = 62, gy = Y1 + 1, resp = Math.sin(t * 2.4) > 0.5 ? 1 : 0, despierto = t > AWAY && t < WITHOUT + 0.8;
  R.disco(gx, gy - 5 - resp, 7, K); R.disco(gx, gy - 5 - resp, 6, hex('#3a3a44')); R.disco(gx + 7, gy - 7, 4.5, K); R.disco(gx + 7, gy - 7, 3.6, hex('#3a3a44'));
  R.poligono([[gx + 4, gy - 10], [gx + 5, gy - 14], [gx + 7, gy - 10]], hex('#3a3a44')); R.poligono([[gx + 8, gy - 10], [gx + 10, gy - 14], [gx + 11, gy - 9]], hex('#3a3a44'));
  if (despierto) { R.pset(gx + 6, gy - 8, hex('#e8d040')); R.pset(gx + 9, gy - 8, hex('#e8d040')); } else { R.pset(gx + 6, gy - 7, hex('#1a1a20')); R.pset(gx + 9, gy - 7, hex('#1a1a20')); }
  { const c = Math.sin(t * 1.5) * 3; R.linea(gx - 6, gy - 2, rd(gx - 12), rd(gy - 4 + c), hex('#3a3a44')); R.linea(gx - 6, gy - 1, rd(gx - 12), rd(gy - 3 + c), K); }
  if (despierto && t < AWAY + 0.7) R.icono('!', gx + 4, gy - 26, hex('#ffd040'), K, 1);
  // Atom en el alféizar: al principio la moneda en la mano, cerca y pequeña; en «huge… far away», brazos arriba: la tapa
  const sube = ease(tramo(t, HUGE - 0.15, FAR + 0.1)), baja = ease(tramo(t, WITHOUT + 0.3, P4 - 0.3));
  const pose = sube > 0.5 && baja < 0.6 ? 'brazos' : 'sostiene';
  // tres libros en el alféizar, de escalón
  for (const [k, c, dx] of [[0, '#2a4a8a', 0], [1, '#8a2a2a', 2], [2, '#2a6a4a', -1]]) { const y = Y1 - k * 3; R.rect(ax - 14 + dx, y - 3, ax + 14 + dx, y, K); R.rect(ax - 13 + dx, y - 2, ax + 13 + dx, y - 1, hex(c)); R.rect(ax + 10 + dx, y - 2, ax + 13 + dx, y - 1, hex('#e8e4dc')); }
  const ra = atom(ax, suelo, t, { s: 2, dir: -1, pose, cara: t > AWAY ? 'sonrisa' : t > SMALL ? 'guino' : 'normal' });
  // la moneda: de la mano de Atom a tapar la Luna (y al final se inclina)
  const [hx, hy] = pose === 'brazos' ? gB.mano : gS.mano, u = sube > 0.5 && baja < 0.6 ? 1 : 0;
  const cx = u ? LX : hx - 3, cy = u ? LY : hy - 6, giro = ease(tramo(t, WITHOUT - 0.1, WITHOUT + 0.5)) * 0.7;
  if (t > SMALL - 0.4) { T.c_gagUF(R, rd(cx), rd(cy), t, { tipo: 'moneda', escala: 2, giro: u ? giro : 0 });
    if (u && t > AWAY && giro < 0.3) for (let a = 0; a < 60; a++) { const p = a / 60 * 6.283; if ((a + Math.floor(t * 8)) % 3 === 0) aclara(rd(LX + Math.cos(p) * 13), rd(LY + Math.sin(p) * 13), hex('#fff6d0'), 0.6); } }
};

// 4 · INSERTO: la línea de mira, de la ventana de la casa al cielo
const fondoMira = () => horno('mira', () => {
  grad(0, 150, [hex('#0a0c24'), hex('#101434'), hex('#181c44'), hex('#262a56'), hex('#34325e')]);
  for (let k = 0; k < 80; k++) { const x = rd(hh(k, 1, 101) * 320), y = rd(hh(k, 2, 101) * 120); if (x >= 276 && y <= 46) continue; R.pset(x, y, k % 5 ? hex('#8a90c0') : hex('#dde4ff')); }
  // las montañas lejanas, las lomas con pinos y la llanura
  for (let x = 0; x < 320; x++) { const m = rd(118 + Math.sin(x * 0.02 + 1) * 10 + Math.sin(x * 0.07) * 4); R.linea(x, m, x, 179, hex('#1e2244')); if (m < 116) R.pset(x, m, hex('#4a4e7a')); }
  for (let x = 0; x < 320; x++) { const m = rd(138 + Math.sin(x * 0.035 + 3) * 6); R.linea(x, m, x, 179, hex('#141832')); }
  for (let k = 0; k < 18; k++) { const x = rd(120 + hh(k, 3, 101) * 200), b = rd(138 + Math.sin(x * 0.035 + 3) * 6) + 1, h = 5 + rd(hh(k, 4, 101) * 6); for (let j = 0; j < h; j++) R.linea(x - rd((h - j) * 0.4), b - j, x + rd((h - j) * 0.4), b - j, hex('#0c1024')); }
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) if (hh(x, y, 9) > 0.86) R.pset(x, y, hex('#1c2240'));
  // la casa del estudio a la izquierda: ladrillo, el tejado, el canalón; la ventana encendida
  for (let y = 70; y < 180; y++) for (let x = 0; x < 78; x++) { const fila = y >> 2, bx = (x + (fila % 2) * 4) % 8; R.pset(x, y, (y & 3) === 3 || bx === 7 ? hex('#2a1814') : hh(x >> 3, fila, 4) > 0.5 ? hex('#6a3a2a') : hex('#5a3022')); }
  R.poligono([[-4, 72], [86, 72], [70, 52], [-4, 52]], hex('#2a2030')); for (let y = 54; y < 72; y += 3) R.linea(0, y, rd(70 + (y - 52) * 0.8), y, hex('#3a2e40')); R.rect(0, 72, 84, 74, hex('#4a4a58'));
  R.rect(28, 92, 66, 126, K); R.rect(30, 94, 64, 124, hex('#f0b860')); R.rect(30, 94, 64, 100, hex('#ffd890'));
  R.rect(26, 126, 68, 129, hex('#8a6a4a')); R.rect(26, 126, 68, 126, hex('#b08a60'));
  // el poste de la luz con sus cables y el camino
  R.rect(96, 96, 98, 152, hex('#0c0a14')); R.rect(90, 100, 104, 101, hex('#0c0a14'));
  for (let x = 98; x < 320; x++) R.pset(x, rd(101 + Math.sin((x - 98) / 222 * Math.PI) * 9), hex('#0c0a14'));
  for (let y = 152; y < 180; y++) { const a = rd(150 + (y - 152) * 1.4), b = rd(176 + (y - 152) * 2.2); R.linea(a, y, b, y, hex('#2a2a44')); }
});
const p4 = (t) => {
  R.copiar(fondoMira());
  nubes(t, [hex('#1c1e40'), hex('#2a2c5a'), hex('#40426e')], 52, 11, 5);
  // dentro de la ventana: las cortinas y Atom, que mira con un ojo
  R.recorte([30, 94, 64, 124]);
  for (let y = 94; y < 125; y++) { R.pset(31 + (y % 3 === 0 ? 1 : 0), y, hex('#c83a3a')); R.pset(32, y, hex('#9a2626')); R.pset(62, y, hex('#9a2626')); R.pset(63 - (y % 3 === 0 ? 1 : 0), y, hex('#c83a3a')); }
  R.recorte(null);
  const rA = T.AT.atom(R, 46, 128, t, { dir: 1, pose: t > SAME && t < SAME + 1.2 ? 'senala' : 'quieto', cara: t > INCRED ? 'sorpresa' : 'guino' });
  R.rect(26, 126, 68, 129, hex('#8a6a4a')); R.rect(26, 126, 68, 126, hex('#b08a60')); for (let y = 130; y < 134; y++) for (let x = 26; x < 69; x++) if ((x + y) % 2) R.pset(x, y, hex('#2a1814'));
  // la línea de mira: sale del ojo y gira; el dron (cerca) y la luz enorme (lejos) van siempre en ella
  const OX = 52, OY = 112;
  const gira = ease(tramo(t, SPEED - 0.1, SPEED + 1.0)) * 0.5 + ease(tramo(t, INCRED - 0.2, FAST + 0.3)) * 0.7 - ease(tramo(t, SLOW - 0.3, DRONE + 0.3)) * 0.12;
  const ang = -0.30 + gira * 0.16, ux = Math.cos(ang), uy = Math.sin(ang);
  const dD = 70, dL = 200, Dx = OX + ux * dD, Dy = OY + uy * dD, Lx = OX + ux * dL, Ly = OY + uy * dL;
  // la línea punteada (no entra en la zona de Atom ni en la barra del año)
  for (let d = 10; d < 300; d += 1) { const x = rd(OX + ux * d), y = rd(OY + uy * d); if (!dentro(x, y) || (x >= 272 && y <= 48) || (y <= 22 && x <= 175)) continue; if (Math.floor(d / 3 - t * 6) % 2 === 0) R.pset(x, y, hex('#ffe08a')); }
  // la luz enorme y lejana: un disco naranja con su halo (deja estela al correr)
  const vel = tramo(t, INCRED - 0.2, FAST + 0.3) * (1 - tramo(t, FAST + 0.3, FAST + 0.8));
  if (vel > 0) for (let k = 1; k < 10; k++) { const a2 = ang + k * 0.02, x = OX + Math.cos(a2) * dL, y = OY + Math.sin(a2) * dL; for (let r = 0; r < 6 - k * 0.5; r++) aclara(rd(x), rd(y + r - 3), hex('#ff8a2a'), 0.5 - k * 0.05); }
  for (let r = 22; r > 12; r--) for (let a = 0; a < 120; a++) { const p = a / 120 * 6.283, x = rd(Lx + Math.cos(p) * r), y = rd(Ly + Math.sin(p) * r); if (trama(x, y) < 0.45 * (1 - (r - 12) / 10) && !(x >= 276 && y <= 46)) aclara(x, y, hex('#ff8a2a'), 0.55); }
  R.disco(rd(Lx), rd(Ly), 12, hex('#c8501a')); R.disco(rd(Lx), rd(Ly), 10, hex('#ff8a2a')); R.disco(rd(Lx) - 2, rd(Ly) - 2, 5, hex('#ffd27a'));
  // el dron pequeño y cerca: cuerpo, cuatro brazos, hélices que giran, su luz que parpadea
  const dx = rd(Dx), dy = rd(Dy), hel = Math.floor(t * 20) % 2;
  R.rect(dx - 3, dy - 1, dx + 3, dy + 1, K); R.rect(dx - 2, dy - 1, dx + 2, dy, hex('#5a6070'));
  for (const s of [-1, 1]) { R.linea(dx, dy, dx + s * 6, dy - 2, K); R.linea(dx + s * 6 - (hel ? 2 : 1), dy - 3, dx + s * 6 + (hel ? 2 : 1), dy - 3, hex('#9aa0b0')); }
  R.pset(dx, dy + 2, Math.sin(t * 8) > 0 ? hex('#ff8a2a') : hex('#ffd27a')); aclara(dx - 1, dy + 2, hex('#ff8a2a'), 0.5); aclara(dx + 1, dy + 2, hex('#ff8a2a'), 0.5);
  // «size»: dos corchetes que miden el dron (pequeño) y la luz (enorme); «slow drone»: un anillo sobre el dron
  const ts = tramo(t, SIZE - 0.1, SIZE + 0.3) * (1 - tramo(t, SPEED + 0.6, SPEED + 1.0));
  if (ts > 0) { const c = hex('#9af0d0'); R.linea(dx - 8, dy + 6, dx + 8, dy + 6, c); R.linea(dx - 8, dy + 4, dx - 8, dy + 7, c); R.linea(dx + 8, dy + 4, dx + 8, dy + 7, c);
    const lx = rd(Lx), ly = rd(Ly); R.linea(lx - 22, ly + 18, lx + 22, ly + 18, c); R.linea(lx - 22, ly + 15, lx - 22, ly + 19, c); R.linea(lx + 22, ly + 15, lx + 22, ly + 19, c); }
  if (t > SLOW - 0.1 && t < DRONE + 0.8) { const r = 9 + Math.sin(t * 10) * 1.5; for (let a = 0; a < 40; a++) { const p = a / 40 * 6.283; R.pset(rd(dx + Math.cos(p) * r), rd(dy + Math.sin(p) * r), hex('#9af0d0')); } }
  // la valla del camino, los matorrales y un coche que pasa con los faros (delante de todo)
  for (let x = 108; x < 320; x += 14) { R.rect(x, 156, x + 1, 166, hex('#0c0a14')); } R.linea(108, 159, 319, 157, hex('#2a2a3a')); R.linea(108, 163, 319, 161, hex('#2a2a3a'));
  for (let k = 0; k < 7; k++) { const x = 92 + k * 33 + rd(hh(k, 5, 102) * 10), y = 168 + rd(hh(k, 6, 102) * 8), m = Math.sin(t * 1.7 + k) * 1; R.disco(rd(x + m), y - 2, 3.5, hex('#1a2a2a')); R.disco(rd(x + 2 + m), y - 4, 2.4, hex('#2a3a3a')); }
  { const u = ((t - P4) / 6.5) % 1, cx = rd(lerp(330, -40, u)), cy = 176; sombra(cx + 12, cy + 1, 15, 0.5); R.rect(cx, cy - 8, cx + 24, cy - 2, K); R.rect(cx + 1, cy - 7, cx + 23, cy - 3, hex('#3a4a6a')); R.rect(cx + 6, cy - 12, cx + 18, cy - 8, K); R.rect(cx + 7, cy - 11, cx + 17, cy - 8, hex('#6a8ab0'));
    R.pset(cx, cy - 5, hex('#ffe8a0')); for (let i = 1; i < 20; i++) for (let j = -i / 5; j <= i / 5; j++) aclara(cx - i, rd(cy - 5 + j), hex('#ffe8a0'), 0.3 - i * 0.013); R.pset(cx + 24, cy - 5, hex('#ff3a2a'));
    for (const wx of [cx + 5, cx + 19]) { R.disco(wx, cy - 1, 2.4, K); R.pset(wx, cy - 1, hex('#6a6a78')); } }
  // luciérnagas junto a la casa
  for (let k = 0; k < 5; k++) { const x = rd(80 + hh(k, 7, 102) * 40 + Math.sin(t * 0.9 + k) * 6), y = rd(140 + hh(k, 8, 102) * 20 + Math.cos(t * 1.1 + k) * 4); if (Math.sin(t * 3 + k * 2) > 0.2) { R.pset(x, y, hex('#e8f070')); aclara(x + 1, y, hex('#e8f070'), 0.4); } }
  // un búho en el poste que gira la cabeza siguiendo la luz
  { const bx = 97, by = 92, mira = t > INCRED ? 1 : 0; R.disco(bx, by, 3.4, hex('#3a2e24')); R.disco(bx, by - 4, 2.6, hex('#4a3a2c')); R.pset(bx - 1 + mira, by - 4, hex('#e8c040')); R.pset(bx + 1 + mira, by - 4, hex('#e8c040')); }
};
const efectos = [[0.05, 'tapestop'], [UNRES, 'lapiz'], [IMPOS - 0.2, 'lapiz'], [IMPOS + 0.4, 'lapiz'],
  [DATA, 'toc'], [MISSING, 'boing'], [ONE, 'pop'],
  [SMALL - 0.3, 'brillo'], [AWAY, 'golpecito'], [AWAY + 0.2, 'miau'],
  [SIZE, 'pop'], [SLOW, 'zumbido'], [INCRED, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 2026 });
''')

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-datos'] = ('Dos sensores', '''// UF-DATOS (frases 24–25), 2026. Seis planos:
// 1. «two sensors at once, or a radar that measures distance»: el desierto de noche, las dos lomas: la cámara del operador
//    de la izquierda y el radar de la derecha apuntan a la luz; sus líneas crecen y en «distance» se cruzan en el punto.
// 2. «only one pair of eyes or one camera»: la cámara sola, de cerca: el operador mira con los prismáticos; en «camera» su
//    línea sale, pasa la luz y sigue sin cruzarse con nada; él se encoge de hombros.
// 3. «serious witnesses with poor data»: la calle de Colorado: los policías y dos vecinos levantan el móvil a las luces;
//    en «poor data» un «?» sobre cada pantalla.
// 4. «exactly what the Pentagon can't fix after the fact»: INSERTO de la mesa de luz: la foto borrosa de la luz; la mano pasa
//    la lupa y debajo solo hay cuadros más grandes; en «can't fix» la cruz roja.
// 5. «When it opened the first box… draw their own conclusions»: la sala de prensa: el portavoz deja la caja en el atril y
//    la abre en «opened»; en «people» se aparta y la ofrece con la mano; los periodistas se inclinan, flashes.
// 6. «…and it has promised to keep releasing more batches»: el atril de cerca con la caja abierta; un ayudante trae dos
//    cajas más y las apila en «more batches».''', COMUN + r'''
const P2 = @(5.54), P3 = @(10.42), P4 = @(14.44), P5 = @(18.85), P6 = @(23.45);
const TWO = @(1.56), SENSORS = @(1.82), RADAR = @(3.66), DISTANCE = @(4.50);
const ONLY = @(7.44), EYES = @(8.52), CAMERA = @(9.28);
const FILES = @(11.14), WITNESSES = @(12.36), POOR = @(13.30);
const EXACTLY = @(14.86), CANT = @(16.34), FIX = @(16.92), FACT = @(17.94);
const OPENED = @(19.09), FIRST = @(19.55), BOX = @(19.81), PEOPLE = @(21.71), DRAW = @(22.39);
const PROMISED = @(25.19), KEEP = @(25.85), MORE = @(26.55), BATCHES = @(26.89);

// 1 · los dos sensores
const p1 = (t) => {
  const o = { encuadre: 'sensores', hora: 'noche', lineas: cl(tramo(t, SENSORS - 0.1, DISTANCE) * 0.85 + tramo(t, DISTANCE, DISTANCE + 0.5) * 0.15) };
  const g = T.desierto(R, t, o);
  // una camioneta que cruza el valle con los faros encendidos (delante de las lomas)
  const cu = tramo(t, 0, 5.4), cx = rd(lerp(-40, 230, cu));
  sombra(cx + 14, 157, 18, 0.45); R.rect(cx, 144, cx + 30, 153, K); R.rect(cx + 1, 145, cx + 29, 152, hex('#5a6a7a')); R.rect(cx + 16, 138, cx + 28, 145, K); R.rect(cx + 17, 139, cx + 27, 144, hex('#4a5a6a')); R.rect(cx + 19, 140, cx + 26, 143, hex('#8ab0d0'));
  R.rect(cx + 1, 149, cx + 29, 149, hex('#3a4a58')); R.pset(cx + 30, 147, hex('#ffe8a0')); for (let i = 1; i < 16; i++) for (let j = -i / 4; j <= i / 4; j++) aclara(cx + 30 + i, rd(148 + j), hex('#ffe8a0'), 0.35 - i * 0.02);
  for (const wx of [cx + 6, cx + 24]) { R.disco(wx, 154, 3, K); R.disco(wx, 154, 1.5, hex('#6a6a78')); }
  // el operador de la cámara (izquierda) y el del radar (derecha): señalan la luz cuando la voz los nombra
  act(EL.operadorUF, 44, g.lomaIzq.suelo, t, { dir: 1, dedo: t > TWO - 0.1 && t < RADAR, sonrisa: t > DISTANCE + 0.2 });
  act(EL.agente3UF, 233, g.lomaDer.suelo, t, { dir: -1, dedo: t > RADAR - 0.1 && t < DISTANCE + 0.6, sonrisa: t > DISTANCE + 0.2, habla: t > DISTANCE + 0.5 && Math.sin(t * 8) > 0 });
  // un tercero en el valle, con la linterna, mira hacia arriba
  const vx = lerp(150, 176, ease(tramo(t, 0.3, 2.2)));
  const rv = act(EL.agente2UF, vx, 160, t, { dir: 1, anda: t > 0.3 && t < 2.2, sostiene: true, sorpresa: t > DISTANCE });
  { const [mx, my] = rv.mano; R.rect(mx, my - 1, mx + 3, my + 1, K); R.pset(mx + 1, my, hex('#c8c8d0')); for (let i = 1; i < 10; i++) aclara(mx + 3 + i, my - i * 0.6, hex('#fff0b0'), 0.3); }
  T.desiertoDelante(R, t, o);
};

// 2 · una sola cámara
const p2 = (t) => {
  const o = { encuadre: 'sensores', camara: 'cerca', hora: 'noche', uno: true, lineas: cl(tramo(t, CAMERA - 0.25, CAMERA + 0.9)) };
  const g = T.desierto(R, t, o);
  // el operador mira con los prismáticos (dos pares de ojos no hay: solo los suyos) y al final se encoge de hombros
  const ll = ease(tramo(t, P2, ONLY - 0.2)), ox = lerp(250, 150, ll);
  const mira = t > ONLY - 0.1 && t < CAMERA + 0.2, encoge = t > CAMERA + 1.0;
  const ro = act(EL.operadorUF, ox, g.suelo, t, { dir: -1, anda: ll > 0 && ll < 1, sostiene: mira ? [rd(ox - 4), 140] : false, brazos: encoge, triste: encoge, dedo: t > CAMERA + 0.2 && !encoge });
  if (mira) { const [mx, my] = ro.mano; R.rect(mx - 4, my - 3, mx + 1, my, K); R.rect(mx - 3, my - 2, mx - 2, my - 1, hex('#5a6070')); R.rect(mx - 1, my - 2, mx, my - 1, hex('#5a6070')); R.pset(mx - 4, my - 2, hex('#8ab0d0')); }
  if (encoge) R.icono('?', rd(ox) - 2, 118, hex('#ffd040'), K, 2);
  // un coyote que pasa por la cresta, a contraluz
  { const u = tramo(t, P2 + 0.5, P3), x = rd(lerp(300, 196, u)), y = 150 - rd((x - 196) * 0.02); if (u > 0 && u < 1) { const p = Math.floor(t * 8) % 2;
    R.rect(x, y - 5, x + 8, y - 3, hex('#141626')); R.rect(x - 3, y - 7, x, y - 4, hex('#141626')); R.pset(x - 3, y - 8, hex('#141626')); R.pset(x - 1, y - 8, hex('#141626')); R.linea(x + 8, y - 4, x + 11, y - 6, hex('#141626'));
    R.pset(x + (p ? 1 : 0), y - 2, hex('#141626')); R.pset(x + (p ? 1 : 0), y - 1, hex('#141626')); R.pset(x + 7 - (p ? 1 : 0), y - 2, hex('#141626')); R.pset(x + 7 - (p ? 1 : 0), y - 1, hex('#141626')); } }
  T.desiertoDelante(R, t, o);
};

// 3 · la calle: los testigos serios con el móvil
const movil = (mx, my, t, q) => { R.rect(mx - 2, my - 6, mx + 2, my, K); R.rect(mx - 1, my - 5, mx + 1, my - 1, Math.sin(t * 6 + mx) > 0 ? hex('#ffd27a') : hex('#c8a060')); if (q) R.icono('?', mx - 4, my - 22, hex('#ffd040'), K, 2); };
const p3 = (t) => {
  const g = T.calle(R, t, { luces: 1 });
  const q = t > POOR - 0.05;
  const testigos = [[EL.policiaUF, 128, 154, 1, FILES - 0.2], [EL.policia2UF, 152, 156, 1, FILES + 0.2], [EL.periodista3UF, 184, 155, -1, WITNESSES - 0.2], [EL.agente2UF, 214, 157, -1, WITNESSES + 0.15]];
  testigos.forEach(([def, x, s, dir, sube], k) => {
    const lev = t > sube; const xx = k === 3 ? lerp(250, x, ease(tramo(t, P3, WITNESSES))) : x;
    const r = act(def, xx, s, t, { dir, anda: k === 3 && t < WITNESSES, sostiene: lev ? [rd(xx + dir * 3), s - 30] : false, sorpresa: !q && lev && k % 2 === 0, triste: q && k % 2 });
    if (lev) movil(r.mano[0], r.mano[1], t, q);
  });
  T.calleDelante(R, t, {});
};

// 4 · INSERTO: la mesa de luz con la foto borrosa; la lupa no la arregla
const fondoLuz = () => horno('mesaLuz', () => {
  madera(0, 0, 319, 179, [hex('#2a1c14'), hex('#3a2a1e'), hex('#4e3a28')], 7);
  // la mesa de luz: el marco gris y el cristal blanco que brilla
  R.rect(46, 30, 274, 164, K); R.rect(47, 31, 273, 163, hex('#5a5e6a')); R.rect(47, 31, 273, 32, hex('#8a8e9a'));
  R.rect(54, 38, 266, 156, hex('#e8f0f4')); for (let y = 38; y < 157; y++) for (let x = 54; x < 267; x++) if (((x + y) & 1) && (x - 54 < 4 || 266 - x < 4 || y - 38 < 4 || 156 - y < 4)) R.pset(x, y, hex('#c8d4dc'));
  // dos tiras de negativos y la foto grande en el centro
  for (const [y0, k0] of [[44, 0], [138, 1]]) { R.rect(62, y0, 258, y0 + 12, hex('#3a2a20')); for (let x = 64; x < 258; x += 6) { R.rect(x, y0 + 1, x + 2, y0 + 2, hex('#e8f0f4')); R.rect(x, y0 + 10, x + 2, y0 + 11, hex('#e8f0f4')); }
    for (let k = 0; k < 7; k++) { const x = 66 + k * 27; R.rect(x, y0 + 3, x + 22, y0 + 9, hex('#8a6a40')); R.disco(x + 11 + (k % 3) - 1, y0 + 6, 1.5, hex('#2a1810')); } }
  R.rect(110, 62, 210, 132, K); R.rect(111, 63, 209, 131, BL); R.rect(114, 66, 206, 124, hex('#141a30'));
  for (let y = 66; y < 125; y++) for (let x = 114; x < 207; x++) { const n = hh(x, y, 13); if (n > 0.86) R.pset(x, y, hex('#2a3050')); }
  // la luz borrosa: un manchón tramado naranja sin forma
  for (let y = 78; y < 114; y++) for (let x = 138; x < 184; x++) { const d = Math.hypot((x - 160) / 1.2, y - 95) / 14 + (hh(x >> 1, y >> 1, 14) - 0.5) * 0.5; if (d < 1 && trama(x, y) < 1 - d) R.pset(x, y, d < 0.45 ? hex('#ffb060') : hex('#c8601a')); }
  // un rotulador, un cúter y la regla al lado; el flexo da luz desde arriba
  R.rect(284, 40, 290, 120, K); R.rect(285, 41, 289, 119, hex('#c8b070')); for (let y = 44; y < 118; y += 4) R.linea(285, y, 287, y, hex('#6a5a30'));
  R.rect(20, 120, 26, 156, K); R.rect(21, 121, 25, 148, hex('#141418')); R.rect(21, 149, 25, 155, hex('#e8e4dc'));
  R.rect(16, 60, 34, 66, K); R.rect(17, 61, 33, 65, hex('#e8c030')); R.rect(17, 61, 20, 65, hex('#9aa0b0'));
});
const p4 = (t) => {
  R.copiar(fondoLuz());
  // el zumbido del fluorescente: la mesa de luz parpadea un poco
  if (Math.sin(t * 37) > 0.93) for (let y = 38; y < 157; y += 2) for (let x = 54; x < 267; x += 3) if (R.pget(x, y) === hex('#e8f0f4')) R.pset(x, y, hex('#d8e4ec'));
  // la lupa: pasa por la foto; dentro, la mancha al doble y a cuadros grandes (no hay más detalle que sacar)
  const va = ease(tramo(t, P4 + 0.1, EXACTLY + 0.3)), ida = tramo(t, EXACTLY + 0.3, CANT), sal = ease(tramo(t, FACT - 0.3, P5 + 0.2));
  const lx = rd(lerp(330, 150, va) + Math.sin(ida * Math.PI * 2) * 14 + sal * 110), ly = rd(lerp(200, 92, va) + Math.sin(ida * Math.PI * 4) * 4 + sal * 130), LR = 22;
  for (let j = -LR; j <= LR; j++) for (let i = -LR; i <= LR; i++) { if (i * i + j * j > LR * LR) continue; const sx = lx + i, sy = ly + j; if (!dentro(sx, sy)) continue;
    const bx = Math.floor((lx + i / 2) / 3) * 3 + 1, by = Math.floor((ly + j / 2) / 3) * 3 + 1;   // al doble, y a bloques de 3: más grande, igual de borroso
    const d = Math.hypot((bx - 160) / 1.2, by - 95) / 14 + (hh(bx >> 1, by >> 1, 14) - 0.5) * 0.5, foto = bx >= 114 && bx <= 206 && by >= 66 && by <= 124;
    R.pset(sx, sy, foto ? (d < 1 && trama(bx, by) < 1 - d ? (d < 0.45 ? hex('#ffb060') : hex('#c8601a')) : hex('#141a30')) : mez(R.pget(sx, sy), BL, 0.25)); }
  for (let a = 0; a < 160; a++) { const p = a / 160 * 6.283; for (let w = 0; w < 3; w++) R.pset(rd(lx + Math.cos(p) * (LR + w)), rd(ly + Math.sin(p) * (LR + w)), w === 1 ? hex('#6a6e7a') : K); }
  for (let a = 0; a < 20; a++) aclara(rd(lx - 12 + a * 0.4), rd(ly - 14 + a * 0.3), BL, 0.5);
  // el mango (sale de la lupa hacia abajo a la derecha) y la mano que lo sostiene
  const hx = lx + 18, hy = ly + 18; R.linea(hx, hy, hx + 12, hy + 12, K); R.linea(hx + 1, hy, hx + 13, hy + 12, hex('#6a3a20')); R.linea(hx, hy + 1, hx + 12, hy + 13, hex('#4a2a14'));
  T.brazo(R, hx + 60, 214, hx + 16, hy + 18, '#5a6a8a', -1, { codo: [hx + 44, hy + 46] });
  // en «can't fix», la cruz roja junto a la foto
  if (t > CANT && t < FACT + 0.6) { const s = ease(tramo(t, CANT, CANT + 0.2)); R.icono('X', 216, rd(70 - s * 4), hex('#ff4a3a'), K, 3); }
};

// 5 · la sala de prensa: el portavoz deja la caja en el atril, la abre y se aparta
const p5 = (t) => {
  const o = { encuadre: 'prensa' }; const g = T.archivo(R, t, o);
  const [px, ps] = g.portavoz, aparta = ease(tramo(t, PEOPLE - 0.4, DRAW)), x = lerp(px + 18, px + 32, aparta);
  const pone = t > OPENED - 0.2;
  const rp = act(EL.portavozUF, x, ps, t, { dir: -1, sostiene: !pone ? [rd(x - 9), ps - 12] : aparta > 0.6 ? [rd(x - 9), ps - 16] : false, habla: t > OPENED && t < PEOPLE && Math.sin(t * 7) > 0, sonrisa: aparta > 0.6 }, false);
  // periodistas de pie entre los respaldos: se inclinan y levantan la mano cuando se aparta
  [[EL.periodistaUF, 118], [EL.periodista2UF, 142], [EL.periodista3UF, 190], [EL.agente2UF, 210]].forEach(([d, xx], k) => act(d, xx, 178, t, { dir: xx < 160 ? 1 : -1, dedo: t > PEOPLE + k * 0.2 && k % 2 === 0, sorpresa: t > FIRST && t < FIRST + 0.8 }, false));
  T.archivoDelante(R, t, o);
  // la caja: en las manos del portavoz; luego sobre el atril, que se abre en «opened»; de dentro sale luz
  if (!pone) { const [mx, my] = rp.mano; T.c_caja(R, rd(mx), rd(my + 3), t, { escala: 1.2, escudo: 'pentagono' }); }
  else { const ab = ease(tramo(t, OPENED, BOX + 0.2)); T.c_caja(R, 160, 138, t, { escala: 1.2, abre: ab, contenido: true, escudo: 'pentagono' });
    if (ab > 0.5) for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * 0.18, r = 8 + ((t * 10 + k * 3) % 8); aclara(rd(160 + Math.cos(a) * r), rd(126 + Math.sin(a) * r), hex('#fff0c0'), 0.45); } }
};

// 6 · el atril de cerca: la caja abierta; llegan más cajas
const p6 = (t) => {
  const o = { encuadre: 'prensa', camara: 'cerca' }; const g = T.archivo(R, t, o);
  // el portavoz, a un lado del atril, ofrece la caja con la mano
  act(EL.portavozUF, 204, g.suelo, t, { dir: -1, dedo: t < PROMISED, sonrisa: true, habla: t > PROMISED - 0.2 && t < BATCHES && Math.sin(t * 7) > 0 }, true);
  // el ayudante trae dos cajas más, las deja una encima de otra en «more batches» y se va
  const llega = ease(tramo(t, P6 + 0.6, MORE - 0.1)), sale = ease(tramo(t, BATCHES + 0.4, BATCHES + 1.6)), ax = sale > 0 ? lerp(98, 40, sale) : lerp(40, 98, llega);
  const deja = t > MORE;
  const ra = act(EL.empleado2005UF, ax, g.suelo, t, { dir: sale > 0 ? -1 : 1, anda: (llega > 0 && llega < 1) || (sale > 0 && sale < 1), sostiene: deja ? false : [rd(ax + 8), g.suelo - 8] });
  if (!deja) { const [mx, my] = ra.mano; T.c_caja(R, rd(mx + 6), rd(my + 8), t, { escala: 1.3, tono: 4 }); }
  T.archivoDelante(R, t, o);
  // la caja abierta sobre el atril (con sus carpetas y su luz) y las nuevas, apiladas al lado
  T.c_caja(R, 152, 154, t, { escala: 2.4, abre: 1, contenido: true, escudo: 'pentagono' });
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.2, r = 10 + ((t * 9 + k * 4) % 10); aclara(rd(152 + Math.cos(a) * r), rd(124 + Math.sin(a) * r), hex('#fff0c0'), 0.4); }
  T.c_caja(R, 126, 154, t, { escala: 1.4, tono: 2 });
  if (deja) { const cae = ease(tramo(t, MORE, MORE + 0.25)); T.c_caja(R, 126, rd(lerp(132, 140, cae)), t, { escala: 1.4, tono: 4 }); }
};
const efectos = [[SENSORS, 'bip'], [RADAR, 'bip'], [DISTANCE, 'brillo'], [@(6.2), 'pasos'], [CAMERA, 'bip'], [CAMERA + 1.0, 'boing'],
  [FILES, 'tic'], [WITNESSES, 'flash'], [POOR, 'pop'], [P4 + 0.3, 'zumbido'], [CANT, 'golpecito'],
  [OPENED, 'toc'], [BOX, 'papel'], [PEOPLE, 'flash'], [DRAW + 0.4, 'flash'], [MORE, 'toc'], [BATCHES + 0.2, 'flash']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], { efectos, año: 2026 });
''')

for _id in list(E):
    _t, _c, _b = E[_id]
    E[_id] = (_t, _c, marcar(_id, _b))
