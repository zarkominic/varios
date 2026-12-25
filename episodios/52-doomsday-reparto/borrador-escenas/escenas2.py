import json
import os
import re

# Borrador de escenas del ep52, grupo 2: qe-caras (PAUSA «fíjate» de las caras) y qe-steve (Steve y Thor).
# Los instantes se escriben ⟨s⟩ (segundos de la escena, de la voz inglesa) y se pasan a en('marca', fracción).
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
MAR = json.load(open(os.path.join(RAIZ, 'atomo/plato/escenas/marcas-ep52.json'), encoding='utf-8'))


def W(id_, cuerpo):
    m = MAR[id_]['marcas']
    frs = sorted([(k, v, m[k + '_fin']) for k, v in m.items() if not k.endswith('_fin')], key=lambda x: x[1])

    def rep(mo):
        s = float(mo.group(1))
        k, a, b = frs[0]
        for (k2, a2, b2) in frs:
            if s >= a2 - 0.25:
                k, a, b = k2, a2, b2
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return re.sub(r'⟨([0-9.]+)⟩', rep, cuerpo)


COMUN = r'''
import { PIEZAS_DO } from '/atomo/plato/kits/pixel-chibi.js';
const AT = T.AT, K = hex('#1a1424');
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;   // trama ordenada
const mez = (c1, c2, a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const hx = (...a) => a.map(hex);
// un fondo fijo en su búfer (se pinta una vez): capaBuf devuelve el búfer, capa lo copia a la pantalla
const capaBuf = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } return b; }; };
const capa = (f) => { const g = capaBuf(f); return () => R.copiar(g()); };
const mapa = (f) => { const m = new Float32Array(57600); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) m[y * 320 + x] = Math.max(0, Math.min(1, f(x, y))); return m; };
// la luz del plano en una pasada: oscurece hacia cO con el mapa O y calienta hacia cC con el mapa C
const alumbrar = (O, C, cO, cC, kO = 1, kC = 1) => { const B = R.buf; for (let i = 0; i < 57600; i++) { let c = B[i]; const o = O[i] * kO, w = C[i] * kC; if (o > 0.01) c = mez(c, cO, o); if (w > 0.01) c = mez(c, cC, w); B[i] = c; } };
const degradado = (x0, y0, x1, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n, Math.floor(v)), f = v - i; for (let x = x0; x <= x1; x++) R.pset(x, y, cols[Math.min(n, i + (dz(x, y, f) ? 1 : 0))]); } };
const luz = (cx, cy, rx, col, a, ry = rx) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) R.pset(x, y, mez(R.pget(x, y), col, (1 - d) * (1 - d) * a)); } };
const tinta = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
// tablas horizontales con juntas, vetas, nudos y clavos: cols = [base, luz, sombra, junta]
const tablasH = (x0, y0, x1, y1, alto, cols, k = 0) => {
  for (let y = y0; y <= y1; y++) { const j = Math.floor((y - y0) / alto), yy = (y - y0) % alto, off = Math.floor(H(j, k, 9) * 60);
    for (let x = x0; x <= x1; x++) { const seg = Math.floor((x + off) / 46), tono = H(seg, j, k);
      let c = tono < 0.33 ? cols[0] : tono < 0.66 ? mez(cols[0], cols[1], 0.3) : mez(cols[0], cols[2], 0.28);
      const g = Math.sin((x + off) * 0.19 + Math.sin(y * 1.1 + seg) * 1.6 + seg * 3); if (g > 0.84 && yy > 1) c = mez(c, cols[2], 0.42);
      if (yy === 0 || (x + off) % 46 === 0) c = cols[3]; else if (yy === 1) c = mez(c, cols[1], 0.4); else if (yy === alto - 1) c = mez(c, cols[2], 0.45);
      if ((x + off) % 46 === 3 && (yy === 2 || yy === alto - 2)) c = cols[3];
      R.pset(x, y, c); } } };
// tablas verticales (pared de duelas, puertas)
const tablasV = (x0, y0, x1, y1, ancho, cols, k = 0) => {
  for (let x = x0; x <= x1; x++) { const j = Math.floor((x - x0) / ancho), xx = (x - x0) % ancho;
    for (let y = y0; y <= y1; y++) { const tono = H(j, Math.floor(y / 50), k); let c = tono < 0.4 ? cols[0] : tono < 0.7 ? mez(cols[0], cols[1], 0.25) : mez(cols[0], cols[2], 0.25);
      const g = Math.sin(y * 0.17 + Math.sin(x * 1.3 + j) * 1.5 + j * 2); if (g > 0.85 && xx > 0) c = mez(c, cols[2], 0.4);
      if (xx === 0) c = cols[3]; else if (xx === 1) c = mez(c, cols[1], 0.35); else if (xx === ancho - 1) c = mez(c, cols[2], 0.4);
      R.pset(x, y, c); } } };
// nube de tres tonos (sombra, cuerpo, luz)
const nube3 = (cx, cy, w, c) => { const bolas = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w + 1), Math.round(r * w), c[0]);
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w), Math.round(r * w * 0.9), c[1]);
  for (const [dx, dy, r] of bolas) if (dy < 0.02) R.disco(Math.round(cx + dx * w - 1), Math.round(cy + dy * w - 2), Math.round(r * w * 0.55), c[2]); };
const pajaro = (x, y, t, k, c) => { const a = Math.sin(t * 9 + k) > 0; x = Math.round(x); y = Math.round(y); R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x + 2, y - (a ? 2 : 0), c); };
const sombra = (x, y, w = 7) => { for (let i = -w; i <= w; i++) for (const dy of [0, 1]) { if (dy && Math.abs(i) > w - 2) continue; R.pset(x + i, y + dy, mez(R.pget(x + i, y + dy), K, 0.3)); } };
const grisR = (x0, y0, x1, y1) => { const B = R.buf; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x, c = B[i], l = 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255); B[i] = (0xff000000 | (Math.round(l * 0.62 + 30) << 16) | (Math.round(l * 0.55 + 22) << 8) | Math.round(l * 0.5 + 18)) >>> 0; } };
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
const parpadeo = (t, k = 0) => 0.82 + 0.1 * Math.sin(t * 13 + k) + 0.08 * Math.sin(t * 29 + k * 2);
// pega lo que pinta f con otra escala en x y en y (el sello del gag)
const MARCA = 0xff00ff01 >>> 0;
const escalado2 = (f, w, h, X, Y, sx, sy) => { const B = R.buf, copia = B.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) B[y * 320 + x] = MARCA; const r = f();
  const px = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = B[y * 320 + x]; if (c !== MARCA) px.push([x, y, c]); } B.set(copia);
  for (const [x, y, c] of px) R.rect(Math.round(X + x * sx), Math.round(Y + y * sy), Math.round(X + (x + 1) * sx) - 1, Math.round(Y + (y + 1) * sy) - 1, c); return r; };
// el martillo de verdad (Mjolnir) a la escala s: cabeza de acero con su faja, mango con correa; (x, y) = la mano; arriba: la cabeza arriba
const mjolnir = (x, y, s = 1, arriba = true, brillo = 0) => {
  const Z = hex('#c0c4d4'), z = hex('#7c8094'), ZL = hex('#eef0f8'), Bm = hex('#7a4a24'), bm = hex('#4e2e14'), O = hex('#c89a40');
  const hy = arriba ? y - 13 * s : y + 3 * s;   // arriba de la cabeza
  const L = Math.round(x - 6 * s), Rr = Math.round(x + 6 * s), T0 = Math.round(hy), B0 = Math.round(hy + 8 * s);
  if (brillo > 0) luz(x, (T0 + B0) / 2, 16 * s, hex('#cfe8ff'), 0.6 * brillo);
  const m0 = arriba ? B0 : Math.round(y - 3 * s), m1 = arriba ? Math.round(y + 3 * s) : T0;
  R.rect(x - s, Math.min(m0, m1), x + s, Math.max(m0, m1), K); R.rect(x, Math.min(m0, m1) + 1, x, Math.max(m0, m1) - 1, Bm);
  for (let yy = Math.min(m0, m1) + 2; yy < Math.max(m0, m1); yy += 3) R.pset(x, yy, bm);
  R.rect(L, T0, Rr, B0, K); R.rect(L + 1, T0 + 1, Rr - 1, B0 - 1, Z); R.rect(L + 1, T0 + 1, Rr - 1, T0 + s, ZL); R.rect(L + 1, B0 - s, Rr - 1, B0 - 1, z);
  R.rect(L + 1, T0 + 1, L + s, B0 - 1, ZL); R.rect(Rr - s, T0 + 1, Rr - 1, B0 - 1, z);
  const c = Math.round((T0 + B0) / 2); R.rect(L + 2 * s, c - s + 1, Rr - 2 * s, c, z); R.pset(x, c, O);
};
'''

# ═════════════════════════════════════════════ QE-CARAS ═════════════════════════════════════════════
CARAS = r'''
const P2 = ⟨3.96⟩, P3 = ⟨10.04⟩, P4 = ⟨14.92⟩, P5 = ⟨21.42⟩;

// ═══ 1 · PAUSA: el balcón de Doomstadt (el último plano de qe-doom: Doom al doble tras la balaustrada) congelado en gris
//     azulado; Atom llega volando, aterriza a la derecha y en «notice this» señala a Doom; en «brain» se toca la cabeza
//     (piensa); en «familiar faces» traza su órbita alrededor de la máscara y los ojos vuelven a color, verdes ═══
const TF = 2.0;
let OJOS = [[166, 101], [174, 101]];
const balcon = capaBuf(() => {
  const o = { encuadre: 'doomstadt', camara: 'balcon' };
  T.castillo(R, TF, o);
  const X = 135, Y = 140 - 34 * 2;
  const r = AT.escalado(R, () => R.actor(EL.doom, 5, 34, TF, { dir: 1, quieto: true }), 26, 36, X, Y, 2);
  if (r && r.cabeza) OJOS = [[X + 13 * 2, Y + (r.cabeza[1] + 5) * 2], [X + 17 * 2, Y + (r.cabeza[1] + 5) * 2]];
  T.castilloDelante(R, TF, o);
});
const p1 = (t) => {
  R.copiar(balcon());
  AT.pausa(R, tramo(t, 0.04, 0.34));
  const u = tramo(t, ⟨2.98⟩, ⟨3.42⟩);
  if (u > 0) {
    for (const [x, y] of OJOS) { luz(x + 1, y + 1, 8, hex('#6ae87a'), 0.8 * u); R.rect(x, y, x + 1, y + 1, hex('#d8ffd8')); R.pset(x - 1, y + 1, hex('#6ae87a')); R.pset(x + 2, y, hex('#6ae87a')); }
    AT.anillo(R, (OJOS[0][0] + OJOS[1][0]) / 2 + 1, OJOS[0][1] + 1, 19, 10, t, u);
  }
  if (t < 0.6) { const v = tramo(t, 0.05, 0.6); AT.luciernaga(R, lerp(312, 252, v), lerp(58, 124, v) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const cae = t < 0.78 ? (1 - tramo(t, 0.6, 0.78)) * 6 : 0;
  const pose = t < ⟨1.62⟩ ? 'senala' : t < ⟨2.85⟩ ? 'piensa' : 'senala';
  AT.atom(R, 252, 176 - cae, t, { s: 2, dir: -1, pose, cara: t > ⟨3.3⟩ ? 'sonrisa' : t < ⟨1.62⟩ ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 2 · LA MESA DEL ESTUDIO (estudio mesa): Atom al doble sobre la mesa levanta el cronómetro y en «two tenths of a second»
//     lo pone en marcha: cuenta 0.0 → 0.2 y se para; lo deja en la mesa y en «sorting the faces» las fichas de caras saltan
//     del montón al cerebro, que se enciende, y de ahí a dos montones: las que conoce (con su marca verde) y las que no
//     (con su «?») ═══
const OM = { camara: 'mesa', sin: ['cerebro', 'reloj'] };
const FICHAS = [[hex('#f6c290'), hex('#e0b860'), 1, hex('#2a4fa8')], [hex('#d0905e'), hex('#1c1424'), 0, hex('#8a3a3a')], [hex('#f6c290'), hex('#5a3418'), 1, hex('#5a9a8a')], [hex('#a0623a'), hex('#2a1c14'), 0, hex('#d8a83a')], [hex('#f6c290'), hex('#c8c4bc'), 1, hex('#5a5e6a')]];
const ficha = (x, y, [piel, pelo, , ropa]) => { x = Math.round(x); y = Math.round(y);
  caja(x - 9, y - 12, x + 9, y + 12, hex('#f4ecd8')); R.rect(x - 8, y - 11, x + 8, y - 11, hex('#ffffff')); R.rect(x - 7, y - 10, x + 7, y + 10, hex('#dfe8f0'));
  R.rect(x - 7, y + 4, x + 7, y + 10, ropa); R.rect(x - 2, y + 4, x + 2, y + 5, piel); R.disco(x, y - 3, 7, pelo); R.disco(x, y - 1, 5, piel); R.rect(x - 5, y - 8, x + 5, y - 5, pelo);
  R.rect(x - 3, y - 2, x - 2, y - 1, K); R.rect(x + 2, y - 2, x + 3, y - 1, K); R.rect(x - 2, y + 2, x + 2, y + 2, hex('#a04a3a')); R.pset(x - 3, y + 1, hex('#a04a3a')); R.pset(x + 3, y + 1, hex('#a04a3a')); };
const marcaOk = (x, y) => { for (const [i, j] of [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [7, 0]]) { R.rect(x + i - 1, y + j - 1, x + i + 1, y + j + 1, K); } for (const [i, j] of [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [7, 0]]) R.rect(x + i, y + j, x + i, y + j, hex('#4ae86a')); };
const cronometro = (x, y, txt, pulsa) => { x = Math.round(x); y = Math.round(y);
  R.disco(x, y, 17, K); R.disco(x, y, 16, hex('#9aa0ae')); R.disco(x - 1, y - 1, 15, hex('#d8dce4')); R.disco(x, y, 13, hex('#f4f4ee'));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(x + Math.cos(a) * 11), Math.round(y + Math.sin(a) * 11), k % 3 === 0 ? K : hex('#8a8e9a')); }
  R.rect(x - 2, y - 22 + (pulsa ? 2 : 0), x + 2, y - 17, K); R.rect(x - 1, y - 21 + (pulsa ? 2 : 0), x + 1, y - 18, hex('#c8303a')); R.rect(x - 4, y - 18, x + 4, y - 16, K); R.rect(x - 3, y - 17, x + 3, y - 17, hex('#9aa0ae'));
  caja(x - 13, y - 5, x + 13, y + 6, hex('#2a3a2a')); R.rect(x - 12, y - 4, x + 12, y - 4, hex('#3a4e3a'));
  R.numero(txt, x, y + 5, { centro: true }); };
let pileK = [];
const p2 = (t) => {
  const g = T.estudio(R, t, OM);
  const S = ⟨7.36⟩, D = 0.38;
  // el cerebro y su resplandor cuando procesa una ficha
  let brilla = 0; FICHAS.forEach((f, k) => { const a = S + k * D + 0.18; brilla = Math.max(brilla, 1 - Math.abs(t - a) / 0.22); });
  if (t > ⟨9.3⟩) brilla = Math.max(brilla, 0.25 + 0.15 * Math.sin(t * 6));
  if (brilla > 0) luz(44, 100, 34, hex('#ffd0f0'), 0.55 * brilla);
  T.c_cerebro(R, 44, 100, 2, Math.sin(t * 1.3) * 0.2, true);
  if (brilla > 0.5) for (let k = 0; k < 6; k++) { const a = t * 4 + k; R.pset(Math.round(44 + Math.cos(a) * 24), Math.round(98 + Math.sin(a) * 14), hex('#fff6c0')); }
  // los tres montones: sin mirar (156), los que conoce (92) y los que no (124)
  let nOk = 0, nNo = 0, nSin = 0; const vuelo = [];
  FICHAS.forEach((f, k) => { const a = S + k * D, u1 = tramo(t, a, a + 0.18), u2 = tramo(t, a + 0.18, a + 0.4);
    if (u1 === 0) { nSin++; return; }
    if (u2 >= 1) { if (f[2]) nOk++; else nNo++; return; }
    const dx = f[2] ? 96 : 128;
    const p = u1 < 1 ? [lerp(158, 44, u1), lerp(134, 96, u1) - Math.sin(u1 * Math.PI) * 26] : [lerp(44, dx, u2), lerp(96, 134, u2) - Math.sin(u2 * Math.PI) * 18];
    vuelo.push([p, f]); });
  for (let k = 0; k < nSin; k++) ficha(158 + (k % 2), 134 - k * 2, FICHAS[FICHAS.length - 1 - k]);
  const ok = FICHAS.filter((f) => f[2]), no = FICHAS.filter((f) => !f[2]);
  for (let k = 0; k < nOk; k++) ficha(96, 134 - k * 2, ok[k]);
  for (let k = 0; k < nNo; k++) ficha(128, 134 - k * 2, no[k]);
  if (nOk > 0) { marcaOk(92, 108 - nOk * 2); marcaOk(93, 108 - nOk * 2); }
  if (nNo > 0) R.icono('?', 121, 100 - nNo * 2, hex('#e84a4a'), K, 2);
  for (const [p, f] of vuelo) ficha(p[0], p[1], f);
  // Atom y el cronómetro: lo levanta, lo pulsa en «two», cuenta hasta 0.2 y lo deja en la mesa en «sorting»
  const c = tramo(t, ⟨5.02⟩, ⟨5.96⟩), txt = (Math.min(2, Math.floor(c * 2.999)) / 10).toFixed(1);
  const deja = t > ⟨7.0⟩;
  const pose = deja ? (t > ⟨7.36⟩ && t < ⟨9.5⟩ ? 'senala' : 'quieto') : 'sostiene';
  const a = AT.atom(R, 210, 148, t, { s: 2, dir: -1, pose, cara: c > 0 && c < 1 ? 'sorpresa' : t > ⟨8.4⟩ ? 'sonrisa' : 'normal', habla: voz(t) });
  const vis = c >= 1 && Math.floor(t * 3) % 2 === 0 && t < ⟨6.7⟩ ? '' : txt;
  if (!deja) cronometro(a.mano[0] - 6, a.mano[1] - 10 + (t < P2 + 0.6 ? (1 - tramo(t, P2, P2 + 0.6)) * 14 : 0), vis || txt, t > ⟨4.92⟩ && t < ⟨5.1⟩);
  else cronometro(178, 126, txt, false);
};

// ═══ 3 · LA SALA DEL MUSEO (fondo local, en gris azulado): el retrato al óleo de la dama de la sonrisa, a color; Atom tira
//     del cordón y una persiana de papel sube desde abajo y tapa las manos, la boca y la nariz hasta dejar solo los ojos
//     en «around the eyes»; el cerebro de la peana sigue encendido y en «eyes» da un fogonazo con su «!» ═══
const LIENZO = [102, 34, 164, 116];
const dama = () => {   // el retrato (pintado en el búfer del fondo, a color)
  const [x0, y0, x1, y1] = LIENZO, cx = 133;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = (y - y0) / (y1 - y0); let c;
    if (v < 0.38) c = mez(hex('#9aa88a'), hex('#c8c08a'), v / 0.38 + (H(x >> 1, y >> 1, 5) - 0.5) * 0.3);
    else c = mez(hex('#6a6a42'), hex('#3a3a24'), (v - 0.38) * 1.6 + (H(x >> 1, y >> 1, 6) - 0.5) * 0.3);
    if (v > 0.24 && v < 0.42 && Math.abs(Math.sin(x * 0.12 + 1) * 8 + (y - y0) - 28) < 1.2) c = hex('#b8985a');   // el camino que serpentea
    if (v > 0.2 && v < 0.34 && y - y0 > 18 + Math.sin(x * 0.2) * 3 + (x < cx ? 0 : 2)) c = mez(c, hex('#6a8090'), 0.4);   // montes azules
    R.pset(x, y, c);
  }
  const PEL = hex('#2e1e12'), PELs = hex('#4a3020'), PIEL = hex('#d8a868'), PIELs = hex('#b88448'), PIELl = hex('#f0c890'), VEST = hex('#2e2a1a'), VESTl = hex('#4a3e24'), MANGA = hex('#a8783a'), MANGAs = hex('#7a5428');
  // el vestido, los hombros y las mangas
  R.poligono([[108, y1], [112, 84], [124, 76], [142, 76], [154, 84], [158, y1]], VEST);
  for (let y = 80; y <= y1; y += 3) for (let x = 112; x < 156; x++) if (H(x, y, 7) < 0.25) R.pset(x, y, VESTl);
  R.poligono([[110, 98], [118, 90], [146, 96], [152, 104], [150, 112], [116, 112]], MANGA);
  for (let k = 0; k < 6; k++) R.linea(116 + k * 6, 94 + k, 118 + k * 6, 110, MANGAs);
  // las manos cruzadas
  R.poligono([[126, 102], [140, 100], [148, 104], [146, 108], [130, 108]], PIEL); R.linea(130, 104, 144, 103, PIELs); R.linea(128, 107, 145, 106, PIELs);
  // el escote y el cuello
  R.poligono([[124, 78], [133, 74], [142, 78], [138, 86], [128, 86]], PIEL); R.linea(124, 78, 128, 86, VEST); R.linea(142, 78, 138, 86, VEST);
  R.rect(130, 66, 136, 74, PIEL); R.rect(130, 70, 131, 74, PIELs);
  // el pelo que cae por los dos lados y el velo
  R.poligono([[120, 48], [126, 40], [140, 40], [146, 48], [148, 78], [142, 82], [140, 56], [126, 56], [124, 82], [118, 78]], PEL);
  for (let y = 50; y < 80; y += 2) { R.pset(121 + (y % 4 ? 1 : 0), y, PELs); R.pset(145 - (y % 4 ? 1 : 0), y, PELs); }
  // la cara: el óvalo con su sombra a la izquierda, la luz en la frente, los ojos, la nariz y la sonrisa
  for (let j = -11; j <= 11; j++) for (let i = -9; i <= 9; i++) { const e = (i / 8.6) ** 2 + (j / 11) ** 2; if (e > 1) continue; R.pset(cx + i, 57 + j, i < -4 && dz(cx + i, 57 + j, 0.6) ? PIELs : j < -5 && i > -2 && i < 4 ? PIELl : PIEL); }
  R.rect(122, 44, 144, 46, PEL); R.pset(124, 47, PEL); R.pset(142, 47, PEL);
  for (const ex of [128, 137]) { R.rect(ex - 1, 55, ex + 1, 55, PIELs); R.rect(ex - 1, 56, ex + 1, 56, hex('#2a1a10')); R.pset(ex, 56, hex('#4a3020')); R.pset(ex + 1, 57, PIELs); }
  R.pset(133, 58, PIELs); R.pset(133, 59, PIELs); R.pset(132, 61, PIELs); R.pset(134, 61, PIELs);
  R.pset(130, 65, hex('#9a5a3a')); R.rect(131, 66, 135, 66, hex('#9a5a3a')); R.pset(136, 65, hex('#9a5a3a'));
  // el barniz: craquelado fino
  for (let k = 0; k < 90; k++) { const x = Math.round(x0 + H(k, 1, 8) * (x1 - x0)), y = Math.round(y0 + H(k, 2, 8) * (y1 - y0)); R.pset(x, y, mez(R.pget(x, y), K, 0.25)); }
};
const sala = capaBuf(() => {
  // la pared de damasco, la moldura, el friso de cuarterones y el parqué en espiga
  for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { const px = x % 16, py = y % 20, flor = Math.abs(px - 8) + Math.abs(py - 10) < 5 && (px + py) % 2 === 0;
    const dx = (x % 24) - 12, dy = (y % 30) - 15, dam = Math.abs(dx) * 1.3 + Math.abs(dy) < 11 && Math.abs(dx) * 1.3 + Math.abs(dy) > 6, cen = Math.abs(dx) + Math.abs(dy) < 3, raya = x % 24 === 0;
    R.pset(x, y, y < 8 ? (y < 2 ? hex('#e8dcc0') : y > 5 ? hex('#8a6a40') : hex('#c8a870')) : (x > 270 && y < 50) ? hex('#6e1e24') : dam || cen ? hex('#a83a34') : raya ? hex('#4e141a') : flor ? hex('#7e242a') : hex('#6e1e24')); }
  for (let x = 0; x < 320; x++) { R.pset(x, 14, hex('#c8a870')); R.pset(x, 15, hex('#4a1418')); }
  R.rect(0, 8, 319, 9, hex('#4a1418'));
  R.rect(0, 110, 319, 131, hex('#c8b898')); R.rect(0, 110, 319, 112, hex('#e8dcc0')); R.rect(0, 113, 319, 113, hex('#8a7a5a'));
  for (let x = 6; x < 320; x += 38) { caja(x, 117, x + 32, 128, hex('#d8c8a8'), hex('#8a7a5a')); R.rect(x + 1, 118, x + 31, 118, hex('#f0e4c8')); }
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { const a = (x + y * 2) % 16 < 8, b = Math.floor((x - y * 2) / 8) % 2 === 0;
    let c = (a ^ b) ? hex('#8a5a30') : hex('#a8723c'); if ((x + y * 2) % 8 === 0 || (x - y * 2) % 8 === 0) c = hex('#5a3a1e'); if (y < 140 && H(x, y) < 0.2) c = mez(c, hex('#e8dcc0'), 0.3); R.pset(x, y, c); }
  // el cuadro pequeño de la izquierda: un paisaje con su marco dorado
  caja(16, 42, 74, 86, hex('#c89a40')); R.rect(18, 44, 72, 84, hex('#8a6420')); degradado(21, 47, 69, 81, hx('#8ab0d8', '#c8d8e0', '#e8c890'));
  R.poligono([[21, 70], [36, 58], [50, 66], [62, 56], [69, 62], [69, 81], [21, 81]], hex('#5a7a4a')); R.rect(21, 76, 69, 81, hex('#7a9a5a')); R.disco(58, 54, 3, hex('#fff0c0'));
  // el retrato grande: marco dorado tallado y la lámpara de cuadro encima
  caja(92, 24, 174, 126, hex('#c89a40')); R.rect(94, 26, 172, 124, hex('#e8c060')); R.rect(96, 28, 170, 122, hex('#a87a28'));
  for (let x = 96; x <= 170; x += 4) { R.pset(x, 27, hex('#8a5a18')); R.pset(x, 123, hex('#8a5a18')); } for (let y = 28; y <= 122; y += 4) { R.pset(95, y, hex('#8a5a18')); R.pset(171, y, hex('#8a5a18')); }
  R.rect(99, 31, 167, 119, K); dama();
  R.rect(118, 18, 148, 21, K); R.rect(119, 19, 147, 20, hex('#c8a040')); R.rect(132, 21, 134, 25, K);
  // la peana del cerebro, el cordón de terciopelo con sus postes, la silla del vigilante y la palmera
  caja(238, 112, 262, 160, hex('#e8e4dc')); R.rect(239, 113, 241, 159, hex('#ffffff')); R.rect(258, 113, 261, 159, hex('#b8b4ac')); caja(234, 106, 266, 112, hex('#f0ece4'));
  for (const x of [12, 80]) { caja(x - 2, 136, x + 2, 166, hex('#c8a040')); R.disco(x, 134, 3, hex('#e8c060')); R.rect(x - 5, 166, x + 5, 168, K); }
  for (let x = 14; x < 79; x++) { const y = Math.round(142 + Math.sin((x - 14) / 65 * Math.PI) * 7); R.rect(x, y, x, y + 2, hex('#8a1e28')); R.pset(x, y, hex('#c8303a')); }
  caja(284, 128, 306, 132, hex('#7a4a24')); R.rect(286, 132, 288, 160, K); R.rect(302, 132, 304, 160, K); caja(286, 110, 304, 128, hex('#8a5a30'));
  // los apliques de latón y el bodegón pequeño de la derecha; la placa bajo el retrato
  for (const x of [84, 186]) { R.rect(x - 1, 64, x + 1, 72, hex('#c8a040')); R.poligono([[x - 5, 56], [x + 5, 56], [x + 3, 64], [x - 3, 64]], hex('#f8e8b0')); R.linea(x - 5, 56, x + 5, 56, K); luz(x, 58, 22, hex('#fff0c0'), 0.4); }
  caja(196, 40, 228, 72, hex('#c89a40')); R.rect(198, 42, 226, 70, hex('#3a2a1e')); R.disco(206, 60, 5, hex('#c8402a')); R.disco(214, 62, 4, hex('#e8a030')); R.disco(220, 59, 4, hex('#7a9a3a')); R.rect(200, 65, 224, 69, hex('#8a6a48'));
  caja(124, 114, 142, 119, hex('#e8c060')); R.rect(126, 116, 140, 116, hex('#a87a28'));
  caja(204, 150, 222, 164, hex('#7a4a2a')); for (let k = 0; k < 7; k++) { const a = -1.2 + k * 0.4; R.linea(213, 150, Math.round(213 + Math.cos(a - 1.57) * 18), Math.round(150 + Math.sin(a - 1.57) * 14), hex('#3a6a3a')); }
  AT.pausa(R, 1, false);
  // el retrato vuelve a color (es lo que se mira)
});
const lienzoColor = capaBuf(() => { R.rect(99, 31, 167, 119, K); dama(); });
const p3 = (t) => {
  R.copiar(sala());
  { const L = lienzoColor(); for (let y = 31; y <= 119; y++) for (let x = 99; x <= 167; x++) R.buf[y * 320 + x] = L[y * 320 + x]; }
  luz(133, 40, 46, hex('#fff0c8'), 0.22, 30);
  // la vigilante que dormita en su silla y un visitante que mira el paisaje (en gris, como la sala)
  { const cab = Math.sin(t * 1.4) > 0.3 ? 1 : 0; R.actor(EL.guardia, 287, 131 + cab, t, { dir: -1, quieto: true }); R.rect(284, 128, 306, 132, hex('#7a4a24')); grisR(280, 100, 310, 134); }
  { const w = Math.sin(t * 0.8); R.actor(EL.senora30, 34 + Math.round(w * 3), 160, t, { dir: 1, anda: Math.abs(Math.cos(t * 0.8)) > 0.5 }); grisR(28, 128, 56, 162); }
  // la persiana de papel sube a tirones
  const tir = [⟨10.6⟩, ⟨11.3⟩, ⟨12.1⟩, ⟨12.9⟩, ⟨13.7⟩], alto = [116, 104, 92, 80, 70, 62];
  let k = 0; while (k < tir.length && t > tir[k]) k++;
  const sub = k < tir.length ? tramo(t, tir[k] - 0.0, tir[k] + 0.0) : 0;
  const yTop = Math.round(k === 0 ? alto[0] : lerp(alto[k - 1], alto[k], Math.min(1, (t - tir[k - 1]) / 0.25)));
  for (let y = yTop; y <= 116; y++) for (let x = 102; x <= 164; x++) R.pset(x, y, (y - yTop) % 5 === 0 ? hex('#8a94a8') : (y - yTop) % 5 === 1 ? hex('#d8dce8') : hex('#b8c0d0'));
  if (yTop < 116) { R.rect(101, yTop - 1, 165, yTop, K); R.rect(102, yTop, 164, yTop, hex('#e8ecf4')); R.disco(133, yTop + 2, 2, K); R.pset(133, yTop + 2, hex('#e8ecf4')); }
  // el cerebro de la peana: sigue encendido; fogonazo en «eyes»
  const ojos = tramo(t, ⟨14.1⟩, ⟨14.4⟩), pulso = 0.35 + 0.15 * Math.sin(t * 7) + (k > 0 && t - tir[k - 1] < 0.3 ? 0.3 : 0) + ojos * 0.6;
  luz(250, 94, 30, hex('#ffd0f0'), pulso);
  T.c_cerebro(R, 250, 96, 2, Math.sin(t * 1.5) * 0.2, false);
  if (ojos > 0) { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t; R.linea(Math.round(250 + Math.cos(a) * 22), Math.round(94 + Math.sin(a) * 16), Math.round(250 + Math.cos(a) * (24 + ojos * 6)), Math.round(94 + Math.sin(a) * (18 + ojos * 4)), hex('#fff6c0')); } R.bocadillo(268, 74, { icono: '!' }); }
  // Atom tira del cordón (que pasa por la polea de la esquina del marco)
  const tira = k < tir.length && t > tir[0] - 0.4 ? Math.max(0, 1 - Math.abs(t - (tir[k] ?? 99) + 0.15) / 0.3) : 0;
  const a = AT.atom(R, 204, 170 + Math.round(tira * 3), t, { s: 2, dir: -1, pose: t > ⟨14.2⟩ ? 'senala' : 'sostiene', cara: t > ⟨14.2⟩ ? 'sonrisa' : 'normal', habla: voz(t) });
  if (t <= ⟨14.2⟩) { R.linea(168, 30, Math.round(a.mano[0]), Math.round(a.mano[1]), hex('#c8a040')); R.disco(168, 30, 2, K); R.pset(168, 30, hex('#e8c060')); R.linea(165, 31, 165, yTop, hex('#c8a040')); }
};

// ═══ 4 · LA CONSULTA (estudio consulta): Thor, sentado en el diván, le cuenta a Atom (detrás del escritorio,
//     con su lupa de apuntar) lo que sintió: en «facing the man» sale su bocadillo con una cara de hierro roja y dorada, y
//     en «villain» se deshace en la máscara verde de Doom; Thor se queda con la boca abierta ═══
const OC = { encuadre: 'consulta' };
const cascoRojo = (cx, cy) => { R.disco(cx, cy, 13, K); R.disco(cx, cy, 12, hex('#b8282e')); R.disco(cx - 3, cy - 4, 6, hex('#e04a4a'));
  R.poligono([[cx - 8, cy - 4], [cx + 8, cy - 4], [cx + 7, cy + 9], [cx, cy + 12], [cx - 7, cy + 9]], K); R.poligono([[cx - 7, cy - 3], [cx + 7, cy - 3], [cx + 6, cy + 8], [cx, cy + 11], [cx - 6, cy + 8]], hex('#e8b830'));
  R.rect(cx - 6, cy - 1, cx - 2, cy, hex('#ffffff')); R.rect(cx + 2, cy - 1, cx + 6, cy, hex('#ffffff')); R.rect(cx - 3, cy + 6, cx + 3, cy + 6, hex('#a87a18')); };
const mascaraDoom = (cx, cy, t) => { R.disco(cx, cy - 1, 14, K); R.disco(cx, cy - 1, 13, hex('#2e7a3e')); R.disco(cx - 4, cy - 6, 5, hex('#4a9a5a'));
  R.poligono([[cx - 8, cy - 6], [cx + 8, cy - 6], [cx + 8, cy + 9], [cx, cy + 12], [cx - 8, cy + 9]], K); R.poligono([[cx - 7, cy - 5], [cx + 7, cy - 5], [cx + 7, cy + 8], [cx, cy + 11], [cx - 7, cy + 8]], hex('#a8acbc'));
  R.rect(cx - 7, cy - 5, cx - 5, cy + 8, hex('#d0d4e0')); for (let k = 0; k < 4; k++) R.pset(cx - 5 + k * 3, cy + 3, K);
  const g = Math.sin(t * 6) > 0 ? hex('#d8ffd8') : hex('#6ae87a'); R.rect(cx - 6, cy - 1, cx - 2, cy, K); R.rect(cx + 2, cy - 1, cx + 6, cy, K); R.rect(cx - 5, cy - 1, cx - 3, cy - 1, g); R.rect(cx + 3, cy - 1, cx + 5, cy - 1, g);
  R.rect(cx - 2, cy + 6, cx + 2, cy + 6, K); };
const p4 = (t) => {
  const g = T.estudio(R, t, OC);
  // Atom detrás del escritorio, apuntando
  const notas = t > ⟨17.6⟩ && t < ⟨19.4⟩;
  AT.atom(R, 252, 142, t, { s: 2, dir: -1, pose: notas ? 'piensa' : t > ⟨20.8⟩ ? 'senala' : 'quieto', cara: t > ⟨20.66⟩ ? 'sorpresa' : 'normal', habla: voz(t) });
  T.estudioDelante(R, t, OC);
  // Thor en el diván
  const hablaT = t > ⟨16.2⟩ && t < ⟨18.9⟩ && Math.sin(t * 9) > 0;
  R.actor(EL.thor, 66, 128, t, { dir: 1, habla: hablaT, dedo: t > ⟨17.2⟩ && t < ⟨18.3⟩, sorpresa: t > ⟨20.66⟩, triste: t > ⟨19.3⟩ && t < ⟨20.6⟩ });
  // el bocadillo de pensar: tres burbujas y la nube; dentro, la cara roja y dorada que en «villain» pasa a la máscara de Doom
  const u = tramo(t, ⟨17.54⟩, ⟨17.9⟩);
  if (u > 0) {
    const bx = 128, by = 56;
    for (const [x, y, r, f] of [[86, 100, 2, 0.2], [96, 88, 3, 0.45], [108, 76, 4, 0.7]]) if (u > f) { R.disco(x, y, r + 1, K); R.disco(x, y, r, hex('#f4f4ee')); }
    if (u > 0.8) {
      R.disco(bx, by, 25, K); for (const [dx, dy, r] of [[-16, 6, 13], [16, 6, 13], [-10, -10, 13], [10, -10, 13]]) R.disco(bx + dx, by + dy, r + 1, K);
      R.disco(bx, by, 24, hex('#f4f4ee')); for (const [dx, dy, r] of [[-16, 6, 13], [16, 6, 13], [-10, -10, 13], [10, -10, 13]]) R.disco(bx + dx, by + dy, r, hex('#f4f4ee'));
      for (let y = by - 22; y < by + 20; y++) for (let x = bx - 28; x < bx + 28; x++) if (R.pget(x, y) === hex('#f4f4ee') && (x + y) % 6 === 0) R.pset(x, y, hex('#e4e4dc'));
      const m = tramo(t, ⟨20.3⟩, ⟨20.75⟩);
      if (m < 1) cascoRojo(bx, by + 2);
      if (m > 0) { const B = R.buf, copia = B.slice(); mascaraDoom(bx, by + 2, t); for (let y = by - 16; y < by + 18; y++) for (let x = bx - 16; x < bx + 16; x++) if (!dz(x, y, m)) B[y * 320 + x] = copia[y * 320 + x]; }
      if (m > 0 && m < 1) for (let k = 0; k < 8; k++) R.pset(Math.round(bx - 14 + H(k, Math.floor(t * 12)) * 28), Math.round(by - 12 + H(k + 9, Math.floor(t * 12)) * 26), hex('#6ae87a'));
    }
  }
};

// ═══ 5 · GAG (estudio general): Atom va hacia la estantería; arriba, el martillo de juguete se balancea y lo deja
//     hipnotizado (la espiral sobre su cabeza); en «Thor» se cae: Atom alza los dos dedos como Doom y el martillo lo aplasta
//     como un sello; el martillo rebota y rueda, y Atom vuelve a inflarse, mareado ═══
const martilloLado = (X, Y) => { R.rect(X - 1, Y - 7, X + 16, Y - 3, K); R.rect(X, Y - 6, X + 15, Y - 4, hex('#9a5a2a')); for (let i = 2; i < 15; i += 3) R.pset(X + i, Y - 5, hex('#5a3418')); R.disco(X - 2, Y - 5, 3, K); R.disco(X - 2, Y - 5, 1, hex('#c8a040'));
  R.rect(X + 15, Y - 13, X + 28, Y, K); R.rect(X + 16, Y - 12, X + 27, Y - 1, hex('#c0c4d4')); R.rect(X + 16, Y - 12, X + 27, Y - 11, hex('#eef0f8')); R.rect(X + 16, Y - 2, X + 27, Y - 1, hex('#7c8094')); R.rect(X + 16, Y - 7, X + 27, Y - 6, hex('#7c8094')); };
const espiral = (cx, cy, t, c) => { for (let k = 0; k < 26; k++) { const a = k * 0.5 - t * 6, r = k * 0.32; R.pset(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.8), c); } };
const p5 = (t) => {
  T.estudio(R, t, {});
  const CAE = ⟨25.82⟩, GOLPE = CAE + 0.34, SUELTA = GOLPE + 0.75, ARRIBA = SUELTA + 0.15;
  // el martillo de juguete en lo alto de la estantería: se balancea más y más, y cae
  const bal = tramo(t, ⟨22.9⟩, CAE), osc = Math.sin(t * 7) * (0.5 + bal * 2.2);
  const ax = 80;
  const vuela = t > CAE && t < GOLPE, enAtom = t >= GOLPE && t < SUELTA;
  // Atom: entra andando y se para bajo la estantería
  const v = tramo(t, P5 + 0.1, ⟨22.9⟩), x = Math.round(lerp(250, ax, v));
  if (t < GOLPE) {
    AT.atom(R, x, 160, t, { s: 2, dir: -1, pose: v < 1 ? 'camina' : t > CAE - 0.35 ? 'saluda' : 'quieto', cara: t > CAE - 0.4 ? 'sorpresa' : 'normal', habla: voz(t) });
    if (t > ⟨23.1⟩ && t < CAE - 0.2) { espiral(ax - 6, 76, t, hex('#ff8ad8')); espiral(ax + 6, 76, t + 0.5, hex('#ff8ad8')); }
  } else if (t < ARRIBA) {
    const pl = 1 - tramo(t, SUELTA, ARRIBA);
    escalado2(() => AT.atom(R, 24, 38, t, { pose: 'brazos', cara: 'sorpresa' }), 48, 40, ax - 24 * lerp(2, 2.9, pl), 160 - 38 * lerp(2, 0.42, pl), lerp(2, 2.9, pl), lerp(2, 0.42, pl));
  } else {
    const rebote = Math.abs(Math.sin((t - ARRIBA) * 9)) * Math.max(0, 1 - (t - ARRIBA) * 2) * 6;
    AT.atom(R, ax, 160 - rebote, t, { s: 2, dir: 1, pose: 'brazos', cara: 'sonrisa', habla: voz(t) });
    for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.1; R.icono('estrella', Math.round(ax - 3 + Math.cos(a) * 14), Math.round(84 + Math.sin(a) * 4), hex('#ffd34a'), K, 1); }
  }
  T.estudioDelante(R, t, {});
  // el martillo (al final, delante de todo)
  if (t <= CAE) martilloLado(ax - 18 + Math.round(osc), 31);
  else if (vuela) { const u = tramo(t, CAE, GOLPE) ** 2; mjolnir(ax, Math.round(lerp(37, 112, u)), 1.6, false); }
  else if (enAtom) { mjolnir(ax, 132, 1.6, false); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; R.linea(Math.round(ax + Math.cos(a) * 30), Math.round(158 - Math.sin(a) * 6), Math.round(ax + Math.cos(a) * 38), Math.round(158 - Math.sin(a) * 9), hex('#fff6c0')); } }
  else { const u = tramo(t, SUELTA, SUELTA + 0.6); if (u < 0.5) mjolnir(Math.round(lerp(ax, ax + 26, u * 2)), Math.round(132 - Math.sin(u * Math.PI) * 18), 1.6, false); else martilloLado(Math.round(lerp(ax + 14, ax + 40, (u - 0.5) * 2)), 164); }
};

const efectos = [[0.06, 'tapestop'], [⟨4.98⟩, 'bip'], [⟨7.4⟩, 'papel'], [⟨10.6⟩, 'papel'], [⟨14.16⟩, 'brillo'], [⟨17.6⟩, 'pop'], [⟨20.66⟩, 'aviso'], [⟨26.16⟩, 'sello'], [⟨27.1⟩, 'boing']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año: 2026 });
'''

E = {}
E['qe-caras'] = ('Caras conocidas', '''// QE-CARAS (frase 6), PAUSA «fíjate»: el cerebro reconoce una cara conocida en dos décimas, y le basta con los ojos.
// Cinco planos: 1. el balcón de Doomstadt congelado en gris azulado; Atom llega, señala la máscara y le rodea los ojos
// (que vuelven a color) en «familiar faces»;  2. la mesa del estudio: el cronómetro cuenta 0.0 → 0.2 en «two tenths» y
// las fichas de caras pasan por el cerebro a dos montones (las que conoce, las que no) en «sorting»;  3. la sala del
// museo en gris: una persiana tapa el retrato hasta dejar los ojos en «around the eyes» y el cerebro aún se enciende;
// 4. la consulta: Thor en el diván piensa en una cara de hierro roja y dorada que en «villain» se vuelve la máscara
// de Doom;  5. GAG: el martillo de juguete cae de la estantería en «Thor» y aplasta a Atom como un sello.''',
    W('qe-caras', COMUN + CARAS))

# ═════════════════════════════════════════════ QE-STEVE ═════════════════════════════════════════════
STEVE = r'''
const P2 = ⟨4.52⟩, P3 = ⟨10.86⟩, P4 = ⟨16.0⟩, P5 = ⟨22.06⟩, P6 = ⟨28.95⟩, P7 = ⟨35.04⟩, P8 = ⟨40.84⟩, P9 = ⟨46.68⟩, P10 = ⟨51.26⟩;

// ═══ 1 · EL CUARTO DEL CHICO, de noche (fondo local): luz de lámpara. Steve arropa a su hijo, que bosteza y se mete bajo
//     la colcha; en «Steve Rogers» se endereza, va a la mesilla y en «Captain America» apaga la lámpara (la luna entra azul
//     por la ventana); sale hacia la puerta y el perro levanta la cabeza a su paso ═══
const cuarto = capa(() => {
  // pared: papel azul noche con rayas y estrellitas, moldura arriba, friso de listones abajo, rodapié y tarima
  for (let y = 0; y < 138; y++) for (let x = 0; x < 320; x++) {
    let c = x % 18 < 7 ? hex('#34466e') : hex('#2e3e64');
    const sx = x % 18, sy = (y + (Math.floor(x / 18) % 2) * 9) % 18; if (y > 24 && !(x > 266 && y < 52) && ((sx === 12 && sy > 6 && sy < 11) || (sy === 8 && sx > 9 && sx < 15))) c = hex('#c8c09a');
    if (y < 9) c = y < 2 ? hex('#8a6a48') : y === 8 ? hex('#3a2818') : hex('#6a4a2e');
    R.pset(x, y, c); }
  for (let y = 98; y < 138; y++) for (let x = 0; x < 320; x++) R.pset(x, y, x % 6 === 0 ? hex('#6a7a98') : x % 6 === 1 ? hex('#a8b4cc') : hex('#8e9ab4'));
  R.rect(0, 96, 319, 98, hex('#c8ccd8')); R.rect(0, 99, 319, 99, hex('#5a6680'));
  R.rect(0, 134, 319, 140, hex('#d8dce4')); R.rect(0, 141, 319, 141, hex('#6a6e80'));
  tablasH(0, 142, 319, 179, 6, hx('#8a5a34', '#b07a48', '#5e3a20', '#3e2614'), 3);
  // la alfombra ovalada trenzada
  for (let j = -11; j <= 11; j++) for (let i = -70; i <= 70; i++) { const e = (i / 70) ** 2 + (j / 11) ** 2; if (e > 1) continue; const anillo = Math.floor(e * 6); R.pset(160 + i, 164 + j, [hex('#c8a040'), hex('#3a6a9a'), hex('#c8a040'), hex('#a83a2a'), hex('#e8dcc0'), hex('#3a6a9a')][anillo]); if ((i + j * 3) % 5 === 0) R.pset(160 + i, 164 + j, mez(R.pget(160 + i, 164 + j), K, 0.25)); }
  // la ventana con sus cortinas de cuadros
  caja(190, 30, 246, 94, hex('#e8e8f0')); R.rect(194, 34, 242, 90, hex('#141c3a'));
  for (let k = 0; k < 18; k++) R.pset(196 + Math.floor(H(k, 1, 21) * 44), 36 + Math.floor(H(k, 2, 21) * 50), hex('#c8d0f0'));
  R.disco(230, 46, 6, hex('#f4ecd0')); R.disco(232, 45, 5, hex('#e8e0c0')); R.pset(228, 44, hex('#c8c0a8')); R.pset(231, 49, hex('#c8c0a8'));
  R.poligono([[194, 90], [194, 74], [210, 70], [226, 76], [242, 72], [242, 90]], hex('#1e2a40'));   // las copas de los árboles a lo lejos
  R.rect(216, 34, 218, 90, hex('#e8e8f0')); R.rect(194, 61, 242, 63, hex('#e8e8f0')); R.rect(186, 94, 250, 98, hex('#e8e8f0')); R.rect(186, 98, 250, 98, hex('#9aa0b0'));
  for (const [x0, x1] of [[180, 194], [242, 256]]) for (let y = 26; y < 100; y++) for (let x = x0; x <= x1; x++) { const cu = (Math.floor((x - x0) / 3) + Math.floor(y / 3)) % 2; R.pset(x, y, (x - x0) % 5 === 0 ? hex('#7a2a24') : cu ? hex('#c84a3a') : hex('#e8c8b0')); }
  R.rect(176, 24, 260, 26, hex('#8a6a48'));
  // la cama: cabecero y piecero de madera, colchón, la almohada
  caja(30, 90, 46, 150, hex('#8a5a34')); R.rect(32, 92, 36, 148, hex('#b07a48')); R.disco(38, 88, 4, K); R.disco(38, 88, 3, hex('#b07a48'));
  for (let y = 100; y < 140; y += 10) R.rect(33, y, 44, y, hex('#5e3a20'));
  caja(44, 120, 152, 134, hex('#e8e4dc')); R.rect(46, 128, 150, 133, hex('#c8c4bc'));
  caja(48, 110, 74, 124, hex('#f4f2ec')); R.rect(50, 120, 72, 122, hex('#d8d4cc')); R.pset(60, 113, hex('#d8d4cc'));
  caja(150, 106, 158, 150, hex('#8a5a34')); R.rect(152, 108, 154, 148, hex('#b07a48')); R.disco(154, 104, 3, K); R.disco(154, 104, 2, hex('#b07a48'));
  R.rect(46, 134, 48, 150, K); R.rect(144, 134, 146, 150, K);
  // la mesilla con la lámpara, el despertador de campanas, un vaso de agua y un tebeo
  caja(160, 116, 186, 150, hex('#8a5a34')); R.rect(162, 118, 184, 118, hex('#b07a48')); R.rect(162, 128, 184, 128, hex('#5e3a20')); R.disco(173, 134, 1, hex('#e8c060'));
  R.rect(171, 104, 175, 116, K); R.rect(172, 105, 174, 115, hex('#c8a040')); caja(167, 113, 179, 116, hex('#c8a040'));
  caja(161, 108, 168, 115, hex('#c8303a')); R.disco(164, 111, 2, hex('#f4f2ec')); R.pset(164, 110, K); R.pset(165, 111, K); R.pset(161, 107, K); R.pset(168, 107, K);
  caja(180, 107, 184, 115, hex('#a8c8e0')); R.rect(181, 111, 183, 114, hex('#6a9ac8'));
  // la estantería con sus cosas: el avión, el trofeo, el bote de canicas, el cohete; y los banderines
  R.rect(62, 62, 136, 64, hex('#8a5a34')); R.rect(62, 65, 136, 65, hex('#3e2614'));
  R.rect(66, 52, 82, 54, hex('#c8303a')); R.rect(72, 48, 74, 58, hex('#c8303a')); R.rect(80, 50, 81, 53, hex('#e8e8f0')); R.pset(66, 53, K);
  R.rect(90, 50, 98, 52, hex('#e8c060')); R.rect(92, 53, 96, 57, hex('#e8c060')); R.rect(93, 58, 95, 59, hex('#c8a040')); R.rect(91, 60, 97, 61, hex('#8a5a34'));
  caja(104, 50, 112, 61, hex('#a8c8e0')); for (const [x, y, c] of [[106, 57, '#c8303a'], [108, 59, '#3a6ac8'], [110, 56, '#e8c060'], [107, 54, '#4ac86a']]) R.pset(x, y, hex(c));
  R.poligono([[122, 61], [122, 50], [125, 44], [128, 50], [128, 61]], hex('#e8e8f0')); R.rect(120, 57, 130, 61, hex('#c8303a')); R.pset(125, 52, hex('#3a6ac8'));
  for (let k = 0; k < 5; k++) { const x = 70 + k * 14, c = hex(['#c8303a', '#3a6ac8', '#e8c060', '#4a9a5a', '#e8e8f0'][k]); R.poligono([[x, 74], [x + 10, 74], [x + 5, 86]], c); R.linea(x, 74, x + 10, 74, K); }
  R.linea(66, 73, 140, 75, hex('#c8c09a'));
  // el corcho con dibujos del chico
  caja(10, 32, 52, 70, hex('#b8844a'), hex('#5e3a20')); for (let k = 0; k < 60; k++) R.pset(11 + Math.floor(H(k, 3, 22) * 40), 33 + Math.floor(H(k, 4, 22) * 36), hex('#8a5a30'));
  caja(14, 36, 30, 50, hex('#f4f2ec')); R.disco(22, 42, 3, hex('#e8c060')); R.linea(16, 48, 28, 46, hex('#4a9a5a'));
  caja(34, 38, 48, 54, hex('#f4f2ec')); R.poligono([[41, 40], [44, 48], [38, 48]], hex('#c8303a')); R.rect(40, 48, 42, 52, hex('#3a6ac8'));
  caja(18, 54, 36, 66, hex('#f2e8a0')); R.linea(20, 64, 26, 57, hex('#3a6ac8')); R.linea(26, 57, 32, 64, hex('#3a6ac8'));
  for (const [x, y] of [[22, 37], [41, 39], [27, 55]]) R.pset(x, y, hex('#c8303a'));
  // la puerta del pasillo (de tablas), el marco; el enchufe con la lucecita
  caja(264, 60, 302, 140, hex('#e8e4dc')); tablasV(268, 64, 298, 140, 6, hx('#a8784a', '#c89a68', '#7a5430', '#5a3a20'), 4);
  R.disco(292, 104, 2, K); R.pset(292, 104, hex('#e8c060'));
  // los juguetes por el suelo: el guante y la pelota, el camión, las zapatillas
  R.disco(226, 168, 6, K); R.disco(226, 168, 5, hex('#8a4a24')); R.rect(222, 166, 230, 166, hex('#5a2a14')); R.disco(234, 172, 3, K); R.disco(234, 172, 2, hex('#f4f2ec')); R.pset(233, 171, hex('#c8303a'));
  caja(92, 164, 112, 172, hex('#c8303a')); caja(104, 158, 112, 165, hex('#c8303a')); R.rect(105, 159, 111, 161, hex('#a8c8e0')); for (const x of [96, 108]) { R.disco(x, 173, 3, K); R.disco(x, 173, 1, hex('#9aa0ae')); }
  for (const x of [244, 256]) { caja(x, 150, x + 10, 156, hex('#e8e8f0')); R.rect(x + 1, 151, x + 4, 155, hex('#3a6ac8')); R.rect(x, 156, x + 10, 157, hex('#c8303a')); }
});
const LUZ_ON = { O: null, C: null }, LUZ_OFF = { O: null };
const mapasCuarto = () => { if (LUZ_ON.O) return;
  const vent = (x, y) => x >= 194 && x <= 242 && y >= 34 && y <= 90;
  const haz = (x, y) => y > 92 && x > 150 + (y - 92) * 0.55 && x < 224 + (y - 92) * 0.55;
  const puerta = (x, y) => Math.max(0, 1 - Math.hypot(x - 266, (y - 120) * 0.6) / 46);
  LUZ_ON.O = mapa((x, y) => vent(x, y) ? 0 : 0.18 + 0.42 * Math.min(1, Math.hypot(x - 174, y - 104) / 190));
  LUZ_ON.C = mapa((x, y) => vent(x, y) ? 0 : 0.38 * Math.max(0, 1 - Math.hypot(x - 174, (y - 104) * 1.15) / 100) ** 1.4 + 0.25 * puerta(x, y));
  LUZ_OFF.O = mapa((x, y) => vent(x, y) ? 0 : haz(x, y) ? 0.32 : 0.6);
  LUZ_OFF.C = mapa((x, y) => vent(x, y) ? 0 : 0.25 * puerta(x, y)); };
const rama = (t) => { R.recorte([194, 34, 242, 90]); const a = Math.sin(t * 1.3) * 2;
  R.linea(236, 34, 214 + a, 58, hex('#0a0e1e')); R.linea(237, 34, 215 + a, 58, hex('#0a0e1e')); R.linea(224 + a * 0.5, 46, 206 + a, 50, hex('#0a0e1e'));
  for (let k = 0; k < 16; k++) { const x = 204 + H(k, 1, 31) * 30 + a * (H(k, 2, 31) + 0.3), y = 40 + H(k, 3, 31) * 22; R.disco(Math.round(x), Math.round(y), 2, hex('#101a2a')); }
  R.recorte(null); };
const colcha = (yTop) => { for (let y = yTop; y <= 148; y++) for (let x = 50; x <= 150; x++) { if (y > 134 && x < 54) continue;
  const cu = (Math.floor((x - 50) / 10) + Math.floor((y - yTop) / 8)) % 4, c = [hex('#c8503a'), hex('#e8c060'), hex('#3a6a9a'), hex('#e8dcc0')][cu];
  R.pset(x, y, (x - 50) % 10 === 0 || (y - yTop) % 8 === 0 ? mez(c, K, 0.35) : c); }
  R.rect(50, yTop, 150, yTop + 1, hex('#f4f2ec')); R.rect(50, yTop + 2, 150, yTop + 2, hex('#c8c4bc')); R.rect(50, 148, 150, 149, mez(hex('#c8503a'), K, 0.5)); };
const perro = (x, y, t, alza) => { const r = Math.sin(t * 2.2) > 0 ? 1 : 0, P = hex('#c8903a'), Ps = hex('#8a5a24'), Pl = hex('#e8b860');
  for (let j = -6 - r; j <= 5; j++) for (let i = -14; i <= 14; i++) { const e = (i / 14) ** 2 + (j / (6 + r)) ** 2; if (e <= 1) R.pset(x + i, y + j, j < -3 ? Pl : j > 2 ? Ps : P); }
  for (let i = -14; i <= 14; i++) { R.pset(x + i, y - 7 - r + Math.round((i / 14) ** 2 * 6), K); }
  const hy = y - 3 - Math.round(alza * 7), hxp = x - 16;
  R.disco(hxp, hy, 5, K); R.disco(hxp, hy, 4, P); R.rect(hxp - 9, hy, hxp - 3, hy + 3, K); R.rect(hxp - 8, hy + 1, hxp - 3, hy + 2, Pl); R.pset(hxp - 9, hy + 1, K);
  R.rect(hxp + 1, hy - 3, hxp + 4, hy + 4, Ps); R.pset(hxp - 2, hy - 1, alza > 0.5 ? K : Ps);
  const cola = Math.round(Math.sin(t * (alza > 0.5 ? 14 : 2)) * 2); R.linea(x + 14, y, x + 21, y - 3 + cola, Ps); R.linea(x + 14, y + 1, x + 21, y - 2 + cola, P); };
const p1 = (t) => {
  cuarto(); mapasCuarto(); rama(t);
  for (let k = 0; k < 6; k++) if (Math.sin(t * 3 + k * 1.7) > 0.4) R.pset(196 + Math.floor(H(k, 5, 23) * 44), 36 + Math.floor(H(k, 6, 23) * 30), hex('#ffffff'));
  const APAGA = ⟨3.3⟩, u = tramo(t, APAGA, APAGA + 0.12);
  // la puerta: la raya de luz del pasillo que se abre cuando Steve se va
  const abre = tramo(t, ⟨3.7⟩, ⟨4.3⟩); { const w = 2 + Math.round(abre * 10); R.rect(268, 64, 268 + w, 140, hex('#f8d890')); R.rect(268 + w, 64, 270 + w, 140, hex('#5a3a20')); }
  // el chico se mete en la cama; la colcha sube
  const tumba = tramo(t, ⟨1.0⟩, ⟨1.6⟩);
  R.actor(EL.hijoRogersQE, 54, Math.round(lerp(134, 141, tumba)), t, { dir: 1, habla: t > 0.15 && t < 0.9 && Math.sin(t * 6) > 0, sonrisa: t > 0.9 && t < 3.3 });
  colcha(Math.round(lerp(130, 124, tramo(t, 0.4, 1.4))));
  perro(206, 162, t, tramo(t, ⟨3.9⟩, ⟨4.2⟩));
  // Steve: arropa (la mano en la colcha), se endereza, va a la lámpara, la apaga y se va
  const vA = tramo(t, ⟨1.62⟩, ⟨2.8⟩), vB = tramo(t, ⟨3.45⟩, ⟨4.52⟩ + 0.4);
  const sx = Math.round(vB > 0 ? lerp(148, 236, vB) : lerp(104, 148, vA)), anda = (vA > 0 && vA < 1) || (vB > 0 && vB < 1);
  const sost = t < ⟨1.5⟩ ? [86, 125] : t > ⟨2.95⟩ && t < APAGA + 0.1 ? [170, 106] : null;
  sombra(sx + 7, 153);
  R.actor(EL.steveCasaQE, sx, 152, t, { dir: t < ⟨1.55⟩ ? -1 : 1, anda, sostiene: sost || undefined, sonrisa: t > ⟨1.5⟩ && t < APAGA, habla: t > 0.3 && t < 1.0 && Math.sin(t * 5) > 0.3 });
  // la luz: la lámpara (con su pantalla encendida) y luego la luna
  if (u < 1) { const c = hex('#ffe8a8'); R.poligono([[166, 96], [180, 96], [183, 106], [163, 106]], K); R.poligono([[167, 97], [179, 97], [181, 105], [165, 105]], c); }
  else { R.poligono([[166, 96], [180, 96], [183, 106], [163, 106]], K); R.poligono([[167, 97], [179, 97], [181, 105], [165, 105]], hex('#8a7a5a')); }
  if (u <= 0) alumbrar(LUZ_ON.O, LUZ_ON.C, hex('#0c1026'), hex('#ffcf80'));
  else if (u >= 1) alumbrar(LUZ_OFF.O, LUZ_OFF.C, hex('#101a40'), hex('#ffcf80'));
  else { const B = R.buf, b2 = B.slice(); alumbrar(LUZ_ON.O, LUZ_ON.C, hex('#0c1026'), hex('#ffcf80')); const b1 = B.slice(); B.set(b2); alumbrar(LUZ_OFF.O, LUZ_OFF.C, hex('#101a40'), hex('#ffcf80')); for (let i = 0; i < 57600; i++) if (!dz(i % 320, (i / 320) | 0, u)) B[i] = b1[i]; }
  if (u < 1) { for (let k = 0; k < 2; k++) { const a = t * (3 + k) + k * 2; R.pset(Math.round(173 + Math.cos(a) * (9 + k * 4)), Math.round(96 + Math.sin(a * 1.3) * 6), hex('#e8dcc0')); } }
  else { const s = 0.6 + 0.4 * Math.sin(t * 2); luz(250, 131, 8, hex('#ffe890'), 0.5 * s); R.icono('estrella', 247, 128, hex('#ffe890'), K, 1); }
};

// ═══ 2 · LA FOTO DEL BAILE (fondo local, inserto de la pared de la cocina): papel de enrejado con cerezas, el aplique
//     encendido; dentro del marco, en sepia, un baile de los años cuarenta. La foto está quieta hasta «went back in time»:
//     entonces el reloj de al lado corre hacia atrás y la pareja (el soldado y la chica del sombrero rojo) se pone a
//     bailar; en «Peggy Carter» se acercan y sube un corazón. El tocadiscos del aparador gira ═══
const FOTO = [110, 38, 210, 132];
const paredCocina = capa(() => {
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const a = (x + y) % 14, b = (x - y + 280) % 14; let c = hex('#efe6cc'); if (a === 0 || b === 0) c = hex('#b8c89a');
    if (!(x > 266 && y < 50) && y > 22 && (x + 7) % 14 === 0 && (y + 7) % 14 === 0) { R.rect(x - 1, y, x, y + 1, hex('#c8303a')); R.rect(x + 2, y + 1, x + 3, y + 2, hex('#a82028')); R.pset(x - 1, y, hex('#f08080')); R.linea(x, y - 1, x + 2, y - 4, hex('#4a8a3a')); R.pset(x + 3, y - 4, hex('#6aa84a')); x += 3; continue; }
    R.pset(x, y, c); }
  R.rect(0, 0, 319, 6, hex('#d8ccb0')); R.rect(0, 7, 319, 7, hex('#a89a7a'));
  // el aparador de nogal
  tablasH(0, 150, 319, 179, 10, hx('#7a4a2a', '#a06a40', '#4e2e18', '#3a2010'), 7); R.rect(0, 150, 319, 152, hex('#b8805a')); R.rect(0, 153, 319, 153, hex('#3a2010'));
  // el florero con margaritas
  caja(36, 128, 52, 150, hex('#3a6a9a')); R.rect(38, 130, 40, 148, hex('#6a9ac8'));
  for (let k = 0; k < 7; k++) { const x = 30 + k * 5, y = 112 + (k % 3) * 5; R.linea(44, 128, x, y + 4, hex('#3a6a2a')); R.disco(x, y, 3, hex('#f4f2ec')); R.pset(x, y, hex('#e8c060')); R.pset(x + 1, y, hex('#e8c060')); }
  // el platero con tres platos azules de borde blanco
  R.rect(8, 98, 84, 100, hex('#7a4a2a')); R.rect(8, 101, 84, 101, hex('#3a2010')); R.rect(8, 90, 84, 91, hex('#7a4a2a'));
  for (const x of [20, 46, 72]) { R.disco(x, 86, 11, K); R.disco(x, 86, 10, hex('#f4f2ec')); R.disco(x, 86, 7, hex('#3a6ac8')); R.disco(x, 86, 4, hex('#f4f2ec')); R.disco(x, 86, 2, hex('#3a6ac8')); R.pset(x - 5, 80, hex('#ffffff')); }
  R.rect(8, 90, 84, 91, hex('#7a4a2a'));
  // el retratito del chico en su marco de plata
  caja(68, 128, 86, 150, hex('#c8ccd8')); R.rect(70, 130, 84, 148, hex('#a8c8e0'));
  // el aplique de la izquierda
  R.rect(52, 52, 58, 56, hex('#c8a040')); R.rect(54, 56, 56, 70, hex('#c8a040')); R.poligono([[46, 40], [64, 40], [60, 52], [50, 52]], hex('#f8e0a0')); R.linea(46, 40, 64, 40, hex('#c8a040'));
  // el marco de la foto: madera tallada con su paspartú
  caja(96, 24, 224, 146, hex('#6a4426')); R.rect(98, 26, 222, 144, hex('#8a5a34')); R.rect(98, 26, 222, 27, hex('#b07a48')); R.rect(98, 143, 222, 144, hex('#4e2e18'));
  for (let x = 100; x <= 220; x += 5) { R.pset(x, 29, hex('#5e3a20')); R.pset(x, 141, hex('#5e3a20')); } for (let y = 30; y <= 140; y += 5) { R.pset(100, y, hex('#5e3a20')); R.pset(220, y, hex('#5e3a20')); }
  R.rect(104, 32, 216, 138, hex('#f0e8d4')); R.rect(104, 32, 216, 32, hex('#d8ccb0'));
  // el reloj de péndulo de pared (caja)
  caja(236, 40, 270, 128, hex('#7a4a2a')); R.rect(238, 42, 240, 126, hex('#a06a40')); caja(240, 84, 266, 122, hex('#2a1a10')); R.rect(242, 86, 264, 120, hex('#3a2a1a'));
  R.poligono([[234, 40], [253, 30], [272, 40]], hex('#7a4a2a')); R.linea(234, 40, 253, 30, K); R.linea(253, 30, 272, 40, K);
  for (let x = 238; x < 270; x += 3) R.pset(x, 127, hex('#c8a040'));
  luz(55, 50, 70, hex('#ffd890'), 0.35, 60);
});
const sepia = (x0, y0, x1, y1, grano) => { const B = R.buf; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x, c = B[i], l = (0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255)) / 255;
  const v = Math.min(1, Math.max(0, l * 1.1 + (H(x, y, grano) - 0.5) * 0.08 + (Math.hypot(x - (x0 + x1) / 2, (y - (y0 + y1) / 2) * 1.3) / 90) * -0.25));
  B[i] = mez(hex('#2a1a10'), hex('#f2deb0'), v); } };
const baile = (t, vive) => {
  // el salón de baile: suelo de tablas, ventanales en arco, guirnalda de bombillas, la orquesta y otras parejas
  const [x0, y0, x1, y1] = FOTO;
  degradado(x0, y0, x1, 100, hx('#6a5a4a', '#8a7a62', '#a89878'));
  for (const wx of [122, 158, 194]) { caja(wx - 10, 50, wx + 10, 94, hex('#d8d0b8')); R.disco(wx, 52, 10, hex('#d8d0b8')); R.rect(wx - 9, 52, wx + 9, 93, hex('#f0ead8')); R.rect(wx - 1, 44, wx, 93, hex('#9a8a70')); R.rect(wx - 9, 70, wx + 9, 70, hex('#9a8a70')); }
  tablasH(x0, 100, x1, y1, 5, hx('#a08060', '#c8a880', '#6a5038', '#4a3828'), 11);
  const ss = vive ? t : 0;
  for (let x = x0; x <= x1; x++) { const y = Math.round(46 + Math.sin((x - x0) / (x1 - x0) * Math.PI) * 8); R.pset(x, y, K); if ((x - x0) % 9 === 4) { R.disco(x, y + 2, 1, Math.sin(ss * 5 + x) > -0.5 ? hex('#ffffff') : hex('#c8c0a0')); } }
  // la orquesta al fondo a la derecha (el trompetista se mueve) y otra pareja a la izquierda
  R.rect(178, 92, 208, 100, hex('#7a6248'));
  for (const [x, k] of [[184, 0], [196, 1]]) { const b = vive ? Math.round(Math.sin(ss * 6 + k)) : 0; R.disco(x, 84 + b, 3, hex('#3a2e24')); R.rect(x - 2, 87 + b, x + 2, 93, hex('#3a2e24')); if (k === 0) R.linea(x + 2, 86 + b, x + 7, 84 + b, hex('#e8d8a0')); }
  for (const [x, k] of [[124, 0], [134, 1]]) { const b = vive ? Math.round(Math.sin(ss * 3 + 2) * 2) : 0; R.disco(x + b, 98, 3, hex('#4a3a2e')); R.rect(x - 2 + b, 101, x + 2 + b, 110, hex('#4a3a2e')); }
  // la pareja: el soldado (steveUniformeQE) y Peggy (peggy), que bailan desde «back in time» y se acercan en «Peggy Carter»
  const junta = tramo(t, ⟨9.62⟩, ⟨10.0⟩), cx = 160 + (vive ? Math.round(Math.sin(ss * 2.2) * 6) : 0), gira = vive && Math.sin(ss * 1.1) > 0.6;
  R.actor(gira ? EL.peggy : EL.steveUniformeQE, cx - 15 + Math.round(junta * 3), 130, t, { dir: 1, quieto: !vive, sonrisa: true, sostiene: [cx, 114] });
  R.actor(gira ? EL.steveUniformeQE : EL.peggy, cx - Math.round(junta * 3), 130, t, { dir: -1, quieto: !vive, sonrisa: true, sostiene: [cx, 114] });
};
const relojPared = (t) => { const atras = tramo(t, ⟨7.96⟩, ⟨8.9⟩), cx = 253, cy = 58;
  R.disco(cx, cy, 13, K); R.disco(cx, cy, 12, hex('#c8a040')); R.disco(cx, cy, 10, hex('#f4f0e0'));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(a) * 8), Math.round(cy + Math.sin(a) * 8), K); }
  const h = 2.1 - atras * 18 + (t < ⟨7.96⟩ ? t * 0.002 : 0), m = 4.4 - atras * 160 + t * 0.1;
  R.linea(cx, cy, Math.round(cx + Math.cos(h) * 5), Math.round(cy + Math.sin(h) * 5), K); R.linea(cx, cy, Math.round(cx + Math.cos(m) * 8), Math.round(cy + Math.sin(m) * 8), hex('#8a2a24')); R.pset(cx, cy, hex('#c8a040'));
  const pa = Math.sin(t * 3.2) * 0.35; R.recorte([242, 86, 264, 120]); const px = Math.round(253 + Math.sin(pa) * 22), py = Math.round(84 + Math.cos(pa) * 26);
  R.linea(253, 84, px, py, hex('#c8a040')); R.disco(px, py, 4, K); R.disco(px, py, 3, hex('#e8c060')); R.recorte(null);
  if (atras > 0 && atras < 1) for (let k = 0; k < 3; k++) { const a = -t * 9 - k; R.pset(Math.round(cx + Math.cos(a) * 15), Math.round(cy + Math.sin(a) * 15), hex('#ffffff')); } };
const tocadiscos = (t) => { caja(246, 132, 300, 150, hex('#8a5a34')); R.rect(248, 134, 298, 135, hex('#b07a48'));
  R.disco(268, 132, 12, K); R.disco(268, 132, 11, hex('#2a2430')); R.disco(268, 132, 3, hex('#c8303a')); const a = t * 5; R.linea(Math.round(268 + Math.cos(a) * 4), Math.round(132 + Math.sin(a) * 2), Math.round(268 + Math.cos(a) * 10), Math.round(132 + Math.sin(a) * 4), hex('#5a5468'));
  R.linea(292, 126, 280, 132, hex('#c8ccd8')); R.disco(292, 126, 2, hex('#9aa0ae')); };
const p2 = (t) => {
  paredCocina();
  const vive = t > ⟨7.96⟩;
  const prev = R.recorte; baile(t, vive);
  sepia(FOTO[0], FOTO[1], FOTO[2], FOTO[3], vive ? Math.floor(t * 8) : 0);
  // el marco interior tapa lo que se sale del hueco
  R.rect(104, 32, 216, 37, hex('#f0e8d4')); R.rect(104, 133, 216, 138, hex('#f0e8d4')); R.rect(104, 32, 109, 138, hex('#f0e8d4')); R.rect(211, 32, 216, 138, hex('#f0e8d4'));
  R.rect(109, 37, 211, 37, hex('#c8bca0'));
  // el retratito del chico (a color) en el aparador
  R.actor(EL.hijoRogersQE, 70, 156, 0, { dir: 1, quieto: true, sonrisa: true }); R.rect(68, 148, 86, 152, hex('#c8ccd8')); R.rect(66, 150, 88, 152, hex('#7a4a2a'));
  relojPared(t); tocadiscos(t);
  if (t > ⟨9.62⟩) { const u = tramo(t, ⟨9.62⟩, P3); R.icono('corazon', 157, Math.round(104 - u * 30), hex('#e84a6a'), K, 2); }
  // una polilla que ronda el aplique
  R.pset(Math.round(55 + Math.cos(t * 4) * 12), Math.round(46 + Math.sin(t * 5.3) * 6), hex('#e8dcc0'));
};

// ═══ 3 · EL BANCO DEL LAGO, al amanecer (fondo local, 2019): Steve, ya anciano, sentado en el banco con el escudo; Sam
//     llega andando; en «handed his shield» Steve se lo tiende y en «Sam Wilson» Sam lo coge y lo levanta. Patos en el
//     agua, niebla que corre, nubes y pájaros ═══
const lago = capa(() => {
  degradado(0, 0, 319, 92, hx('#4a5a8a', '#6a78a8', '#9a9ac0', '#d8a8a8', '#f0c090', '#f8d8a0'));
  R.disco(70, 90, 14, hex('#fff0c0')); R.disco(70, 90, 11, hex('#ffffe0'));
  // los montes lejanos (dos capas) y la orilla de pinos
  for (let x = 0; x < 320; x++) { const a = 70 + Math.round(Math.sin(x * 0.03) * 6 + Math.sin(x * 0.07 + 1) * 3), b = 82 + Math.round(Math.sin(x * 0.05 + 2) * 4);
    for (let y = a; y < 96; y++) R.pset(x, y, y < b ? hex('#8a88b0') : hex('#6a6a98')); }
  for (let k = 0; k < 70; k++) { const x = Math.round(k * 4.6 + H(k, 1, 41) * 3), hgt = 6 + Math.round(H(k, 2, 41) * 8); R.poligono([[x - 3, 98], [x, 98 - hgt], [x + 3, 98]], hex('#3a4a5a')); }
  R.rect(0, 96, 319, 98, hex('#3a4a5a'));
  // el lago: el cielo reflejado más oscuro, y el camino del sol
  for (let y = 99; y < 146; y++) for (let x = 0; x < 320; x++) { const ry = 98 - (y - 99) * 1.4; let c = R.pget(x, Math.max(0, Math.round(ry))); c = mez(c, hex('#2a3a5a'), 0.35 + (y - 99) / 160); R.pset(x, y, c); }
  // la orilla: hierba, el sendero, piedras
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const borde = 140 + Math.round(Math.sin(x * 0.05) * 3 + H(x >> 2, 1, 42) * 2); if (y < borde) continue;
    const c = H(x, y, 43) < 0.12 ? hex('#4a7a3a') : H(x, y, 44) < 0.1 ? hex('#8ab05a') : hex('#5e8a42'); R.pset(x, y, y === borde ? hex('#8a7a5a') : c); }
  for (let y = 158; y < 180; y++) for (let x = 110; x < 320; x++) { const c0 = 214 + Math.round((y - 158) * 1.8); if (Math.abs(x - c0) < 10 + (y - 158) * 0.4) R.pset(x, y, H(x, y, 45) < 0.15 ? hex('#a89070') : hex('#c8b090')); }
  for (const [x, y, r] of [[96, 152, 4], [104, 156, 3], [300, 146, 5], [262, 172, 3]]) { R.disco(x, y, r, K); R.disco(x, y, r - 1, hex('#9a9aa8')); R.pset(x - 1, y - r + 1, hex('#d8d8e0')); }
  // el árbol de la izquierda: tronco y copa de tres verdes
  R.rect(14, 60, 26, 160, K); R.rect(15, 60, 25, 160, hex('#5a3a24')); R.rect(16, 60, 18, 160, hex('#7a5434')); for (let y = 70; y < 158; y += 7) R.linea(19, y, 24, y + 3, hex('#3e2614'));
  R.linea(24, 90, 52, 70, hex('#5a3a24')); R.linea(24, 91, 52, 71, hex('#5a3a24'));
  // el banco de listones (el respaldo; el asiento va delante)
  caja(146, 120, 218, 124, hex('#8a5a34')); caja(146, 126, 218, 130, hex('#8a5a34')); R.rect(150, 118, 152, 150, K); R.rect(212, 118, 214, 150, K);
  // el embarcadero lejano con su poste
  R.rect(276, 118, 319, 121, hex('#5a4a3a')); for (const x of [282, 300, 316]) R.rect(x, 121, x + 1, 132, hex('#3a2e24'));
});
const p3 = (t) => {
  lago();
  // las nubes de tres tonos a tres velocidades y los pájaros
  for (const [x0, y, w, v] of [[30, 34, 40, 2.2], [150, 32, 50, 1.2], [230, 52, 30, 3.2], [100, 58, 26, 2.8]]) { const x = ((x0 + t * v) % 380) - 30; if (!(x > 250 && y < 50)) nube3(x, y, w, hx('#c888a0', '#f0b8b0', '#ffe0c8')); }
  for (let k = 0; k < 4; k++) pajaro(120 + k * 9 + t * 7, 40 + (k % 2) * 4 + Math.sin(t + k) * 2, t, k, hex('#3a3050'));
  // el agua: destellos del sol que tiemblan, ondas, la niebla que corre
  for (let k = 0; k < 40; k++) { const y = 100 + Math.floor(H(k, 1, 46) * 44), x = Math.round(70 + (H(k, 2, 46) - 0.5) * (8 + (y - 100) * 1.2) + Math.sin(t * 2 + k) * 2); if (Math.sin(t * 5 + k * 1.3) > 0.2) R.rect(x, y, x + 2, y, hex('#fff0c0')); }
  for (let k = 0; k < 18; k++) { const y = 104 + (k * 7) % 38, x = Math.round(((k * 53 + t * 6) % 340) - 10); R.rect(x, y, x + 6, y, hex('#8a9ac0')); }
  for (let y = 92; y < 112; y++) for (let x = 0; x < 320; x++) { const n = Math.sin(x * 0.04 + t * 0.4 + y * 0.3) + Math.sin(x * 0.11 - t * 0.6); if (n > 1.1 && dz(x, y, 0.5)) R.pset(x, y, mez(R.pget(x, y), hex('#f0e8f0'), 0.5)); }
  // los patos (madre y dos patitos) con su estela
  for (let k = 0; k < 3; k++) { const x = Math.round(240 - t * 3 + k * 10), y = 124 + (k ? 2 : 0), s = k ? 0.6 : 1; R.linea(x + 4, y + 2, x + 12, y + 4, hex('#a8b8d0'));
    R.rect(x - 3 * s, y - 1, x + 4 * s, y + 1, hex('#7a5a3a')); R.disco(Math.round(x - 3 * s), y - 3, k ? 1 : 2, k ? hex('#e8c060') : hex('#2a6a3a')); R.pset(Math.round(x - 5 * s), y - 3, hex('#e8a030')); }
  // la copa del árbol que se mece
  for (let k = 0; k < 26; k++) { const a = Math.sin(t * 1.1 + k * 0.3) * 1.5, x = Math.round(4 + H(k, 1, 47) * 64 + a), y = Math.round(28 + H(k, 2, 47) * 44); R.disco(x, y, 7, hex('#2a4a2a')); R.disco(x - 1, y - 1, 5, hex('#3a6a3a')); R.disco(x - 2, y - 3, 2, hex('#6a9a4a')); }
  // los juncos de la orilla
  for (let k = 0; k < 14; k++) { const x = 40 + k * 7, a = Math.round(Math.sin(t * 2 + k) * 1.5); R.linea(x, 146, x + a, 132, hex('#4a6a2a')); if (k % 3 === 0) R.rect(x + a, 130, x + a + 1, 134, hex('#6a4024')); }
  // Steve en el banco con el escudo; Sam llega; en «shield» el escudo pasa de unas manos a otras y Sam lo levanta
  const DA = ⟨11.78⟩, COGE = ⟨12.9⟩, ALZA = ⟨13.3⟩;
  const vs = tramo(t, P3 + 0.1, DA - 0.2), samX = Math.round(lerp(330, 206, vs));
  R.actor(EL.steveViejo, 168, 138, t, { dir: 1, sostiene: t < COGE ? (t > DA ? [190, 124] : [178, 128]) : undefined, sonrisa: t > COGE, habla: t > ⟨14.3⟩ && t < ⟨15.3⟩ && Math.sin(t * 7) > 0, dedo: t > ⟨15.3⟩ });
  const pasa = tramo(t, DA, COGE);
  const s = R.actor(EL.sam, samX, 156, t, { dir: -1, anda: vs > 0 && vs < 1, sostiene: t > DA ? (t > ALZA ? [samX - 2, 120 - Math.round(tramo(t, ALZA, ALZA + 0.4) * 6)] : [192, 126]) : undefined, sonrisa: t > ALZA, sorpresa: t > DA && t < COGE, salto: t > ⟨14.0⟩ && t < ⟨14.3⟩ ? 2 : 0 });
  if (t < DA) PIEZAS_DO.escudo(R, 180, 129, { r: 6 });
  else if (t < COGE) PIEZAS_DO.escudo(R, Math.round(lerp(186, 194, pasa)), Math.round(lerp(126, 125, pasa)), { r: 6 });
  else { const [mx, my] = s.mano; PIEZAS_DO.escudo(R, mx - 2, my - 1, { r: 7 }); if (t > ALZA && t < ALZA + 1.2) luz(mx - 2, my - 1, 14, hex('#fff6c0'), 0.5 * (1 - tramo(t, ALZA + 0.4, ALZA + 1.2))); }
  // el asiento del banco por delante (tapa las piernas de Steve)
  caja(144, 136, 220, 140, hex('#a06a40')); R.rect(145, 137, 219, 137, hex('#c8905a')); R.rect(148, 140, 151, 152, K); R.rect(212, 140, 215, 152, K);
};

// ═══ 4 · LA COCINA, de noche (casa interior general): Steve y Peggy discuten en voz baja a los lados de la mesa; en
//     «their son» los dos miran arriba: la puerta del chico se abre un poco más y él asoma en el rellano; en «later his
//     voice» Steve se vuelve hacia la ventana ═══
const OI = { encuadre: 'interior' };
const p4 = (t) => {
  const g = T.casa(R, t, OI), [x1, x2] = g.actores || [98, 190];
  const HIJO = ⟨18.96⟩, mira = t > HIJO - 0.1 && t < ⟨20.3⟩;
  // el chico en el rellano, junto a su puerta (se asoma y se esconde)
  const asoma = tramo(t, HIJO - 0.3, HIJO + 0.3) * (1 - tramo(t, ⟨20.5⟩, ⟨21.0⟩));
  if (asoma > 0) { R.recorte([226, 20, 274, 64]); R.actor(EL.hijoRogersQE, Math.round(lerp(256, 240, asoma)), 58, t, { dir: -1, sorpresa: true }); R.recorte(null); R.rect(262, 31, 266, 57, hex('#f8d890')); }
  const vuelve = t > ⟨20.4⟩, sx = Math.round(lerp(x1, x1 - 12, tramo(t, ⟨20.4⟩, ⟨21.4⟩)));
  R.actor(EL.steveCasaQE, sx, 152, t, { dir: vuelve ? -1 : 1, anda: t > ⟨20.4⟩ && t < ⟨21.4⟩, habla: !mira && ((t > P4 && t < ⟨16.4⟩) || (t > ⟨17.6⟩ && t < ⟨18.8⟩)) && Math.sin(t * 7) > 0.2, dedo: t > ⟨18.2⟩ && t < HIJO, triste: vuelve, sostiene: t > P4 + 0.1 && t < ⟨17.5⟩ ? [x1 + 24, 134] : undefined });
  R.actor(EL.peggyCasaQE, x2, 152, t, { dir: -1, habla: !mira && t > ⟨16.4⟩ && t < ⟨17.6⟩ && Math.sin(t * 8) > 0.1, dedo: t > ⟨16.9⟩ && t < ⟨17.5⟩, sorpresa: mira, triste: t > ⟨20.4⟩ });
  if (mira) for (const x of [sx + 8, x2 + 6]) R.icono('?', x, 112, hex('#e8e0c0'), K, 1);
  T.casaDelante(R, t, OI);
};

// ═══ 5 · EL DESVÁN (casa interior desvan): Steve sube con un farol; lo deja en el suelo y en «what was needed» levanta
//     la esquina de la manta: asoma el canto del escudo, que brilla en «world right»; en «consequences» la luna del
//     ventanuco se tiñe de verde un instante y entra una racha que levanta el polvo ═══
const farol = (x, y, t) => { x = Math.round(x); y = Math.round(y); luz(x, y - 4, 30, hex('#ffcf80'), 0.45 * parpadeo(t));
  R.rect(x - 1, y - 12, x + 1, y - 11, K); R.rect(x - 4, y - 10, x + 4, y - 9, K); caja(x - 3, y - 9, x + 3, y, hex('#ffe8a0')); R.rect(x - 1, y - 6, x + 1, y - 3, hex('#ff9a3a')); R.rect(x - 4, y, x + 4, y + 1, K); };
const p5 = (t) => {
  const LEVANTA = ⟨23.74⟩, o = { encuadre: 'interior', camara: 'desvan', manta: tramo(t, LEVANTA, LEVANTA + 1.1) };
  const g = T.casa(R, t, o);
  const v = tramo(t, P5 + 0.05, ⟨23.3⟩), sx = Math.round(lerp(14, 118, v)), deja = t > ⟨23.4⟩;
  const verde = tramo(t, ⟨27.6⟩, ⟨27.8⟩) * (1 - tramo(t, ⟨28.3⟩, ⟨28.8⟩));
  if (verde > 0) { luz(160, 74, 22, hex('#6ae87a'), 0.9 * verde); for (let k = 0; k < 4; k++) R.pset(Math.round(150 + H(k, Math.floor(t * 10)) * 20), Math.round(66 + H(k + 5, Math.floor(t * 10)) * 16), hex('#d8ffd8')); }
  if (deja) farol(112, 156, t);
  sombra(sx + 7, 157);
  const r = R.actor(EL.steveCasaQE, sx, 156, t, { dir: 1, anda: v > 0 && v < 1, sostiene: deja ? (t > ⟨23.5⟩ && t < LEVANTA + 1.2 ? [146 - Math.round(tramo(t, LEVANTA, LEVANTA + 1.1) * 4), 128] : undefined) : true, sonrisa: t > ⟨24.9⟩ && t < ⟨25.8⟩, triste: t > ⟨25.82⟩, sorpresa: verde > 0.3 });
  if (!deja) farol(r.mano[0] + 1, r.mano[1] + 6, t);
  T.casaDelante(R, t, o);
  // la racha: el polvo que se arremolina en el haz
  if (t > ⟨27.6⟩) for (let k = 0; k < 24; k++) { const a = (t - ⟨27.6⟩) * 3 + k, x = Math.round(160 + Math.cos(a) * (10 + k * 1.5)), y = Math.round(120 + Math.sin(a * 1.3) * (6 + k)); R.pset(x, y, hex('#d8d0b8')); }
};

// ═══ 6 · EL MUELLE DE LA ALDEA (reinos aldea muelle), 2022: Thor y Love de la mano por las tablas; la gaviota se va
//     volando; en «adoptive father of Love» Thor la sube a hombros y sube un corazón ═══
const OMU = { camara: 'muelle' };
const p6 = (t) => {
  const g = T.reinos(R, t, OMU);
  const v = tramo(t, P6 + 0.1, ⟨33.1⟩), tx = Math.round(lerp(34, 138, v)), anda = v > 0 && v < 1, sube = tramo(t, ⟨33.3⟩, ⟨33.9⟩);
  // la gaviota que levanta el vuelo del farol al pasar
  { const u = tramo(t, ⟨31.4⟩, ⟨33.8⟩); if (u > 0) pajaro(186 + u * 120, 98 - u * 50, t, 1, hex('#f4f4ee')); }
  sombra(tx + 7, 151); sombra(tx + 21, 151, 5);
  R.actor(EL.thor, tx, 150, t, { dir: 1, anda, sonrisa: true, sostiene: sube > 0 && sube < 1 ? [tx + 12, 128] : sube >= 1 ? undefined : [tx + 16, 140], brazos: sube >= 1 && t < ⟨34.6⟩ ? false : false, habla: t > ⟨30.0⟩ && t < ⟨31.0⟩ && Math.sin(t * 8) > 0 });
  const lx = Math.round(lerp(tx + 15, tx + 1, sube)), ly = Math.round(lerp(150, 132, sube) - Math.sin(sube * Math.PI) * 10);
  R.actor(EL.loveQE, lx, ly, t, { dir: 1, anda: anda && sube === 0, sonrisa: true, brazos: sube >= 1, habla: t > ⟨31.2⟩ && t < ⟨32.0⟩ && Math.sin(t * 9) > 0 });
  if (t > ⟨34.26⟩) R.icono('corazon', tx + 4, Math.round(104 - tramo(t, ⟨34.26⟩, P7) * 20), hex('#e84a6a'), K, 2);
  T.reinosDelante(R, t, OMU);
};

// ═══ 7 · LA CASA LARGA, de noche (fondo local): junto al fuego, Love dibuja sentada en su taburete y Thor pule su hacha;
//     en «played by» ella se levanta, va hasta él y en «real daughter» le enseña su dibujo (los dos de la mano y un
//     corazón); Thor se ríe y le revuelve el pelo. El perro duerme, la olla humea ═══
const casaLarga = capa(() => {
  // el techo de vigas y la pared de duelas oscuras
  for (let y = 0; y < 130; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 22 ? (x % 24 < 3 ? hex('#1a1210') : hex('#2a1e18')) : hex('#3a2a20'));
  tablasV(0, 22, 319, 129, 9, hx('#4a3426', '#5e4434', '#33241a', '#22170f'), 12);
  R.rect(0, 22, 319, 27, hex('#5a3e2a')); R.rect(0, 22, 319, 22, hex('#7a5a3e')); R.rect(0, 28, 319, 28, hex('#1a1210'));
  for (const x of [60, 160, 260]) { R.rect(x - 4, 22, x + 4, 130, hex('#5a3e2a')); R.rect(x - 4, 22, x - 3, 130, hex('#7a5a3e')); R.rect(x + 3, 22, x + 4, 130, hex('#2a1c12'));
    for (let y = 40; y < 124; y += 14) { R.linea(x - 3, y, x + 3, y + 5, hex('#2a1c12')); R.linea(x + 3, y, x - 3, y + 5, hex('#2a1c12')); } }
  // los escudos redondos pintados, las lanzas cruzadas, el tapiz y el ventanuco con nieve
  const escudoV = (cx, cy, c1, c2) => { R.disco(cx, cy, 11, K); for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) if (i * i + j * j <= 100) R.pset(cx + i, cy + j, (i >= 0) === (j >= 0) ? c1 : c2); R.disco(cx, cy, 3, K); R.disco(cx, cy, 2, hex('#c8ccd8')); R.pset(cx - 1, cy - 1, hex('#ffffff'));
    for (let a = 0; a < 6.28; a += 0.4) R.pset(Math.round(cx + Math.cos(a) * 10), Math.round(cy + Math.sin(a) * 10), hex('#9aa0ae')); };
  escudoV(30, 58, hex('#a83a2a'), hex('#e8dcc0')); escudoV(96, 52, hex('#3a5a9a'), hex('#e8c060')); escudoV(230, 56, hex('#3a6a3a'), hex('#e8dcc0'));
  R.linea(110, 40, 140, 84, hex('#7a5a3e')); R.linea(140, 40, 110, 84, hex('#7a5a3e')); for (const [x, y] of [[110, 40], [140, 40]]) R.poligono([[x - 2, y + 4], [x, y - 3], [x + 2, y + 4]], hex('#c8ccd8'));
  caja(172, 34, 214, 78, hex('#8a2a24')); for (let y = 36; y < 77; y++) for (let x = 174; x < 213; x++) { const d = (Math.abs(x - 193) + Math.abs(y - 56)) % 10; R.pset(x, y, d < 2 ? hex('#e8c060') : d < 4 ? hex('#3a5a9a') : hex('#8a2a24')); }
  R.rect(170, 32, 216, 33, hex('#5a3e2a'));
  caja(262, 60, 292, 88, hex('#1a2440')); R.rect(276, 61, 277, 87, hex('#5a3e2a')); R.rect(263, 74, 291, 75, hex('#5a3e2a')); R.rect(263, 84, 291, 87, hex('#e8eef8'));
  // la cornamenta y las hierbas colgadas, el pescado seco
  R.linea(258, 34, 252, 26, hex('#e8dcc0')); R.linea(262, 34, 268, 26, hex('#e8dcc0')); R.linea(254, 29, 250, 30, hex('#e8dcc0')); R.linea(266, 29, 270, 30, hex('#e8dcc0')); R.rect(258, 34, 262, 38, hex('#8a6a48'));
  for (let k = 0; k < 6; k++) { const x = 18 + k * 6; R.linea(x, 28, x, 34, hex('#8a6a48')); R.poligono([[x - 2, 34], [x + 2, 34], [x, 42 + (k % 2) * 3]], hex(k % 2 ? '#6a8a3a' : '#8a7a3a')); }
  // el telar de la izquierda
  R.rect(6, 74, 8, 132, hex('#7a5a3e')); R.rect(44, 74, 46, 132, hex('#7a5a3e')); R.rect(4, 74, 48, 76, hex('#7a5a3e'));
  for (let x = 10; x < 44; x += 2) R.linea(x, 77, x, 120, hex('#c8b890')); for (let y = 100; y < 120; y++) for (let x = 10; x < 44; x++) R.pset(x, y, (x + y) % 6 < 3 ? hex('#a83a2a') : hex('#e8dcc0'));
  // el suelo de tierra pisada con paja, la piel de oveja, los barriles y el arcón
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { let c = H(x, y, 51) < 0.5 ? hex('#4a3a2a') : hex('#54402e'); if (H(x >> 1, y, 52) < 0.06) c = hex('#a8904a'); R.pset(x, y, c); }
  R.rect(0, 130, 319, 131, hex('#22170f'));
  for (let j = -7; j <= 7; j++) for (let i = -24; i <= 24; i++) if ((i / 24) ** 2 + (j / 7) ** 2 <= 1) R.pset(250 + i, 168 + j, H(i, j, 53) < 0.3 ? hex('#c8c0a8') : hex('#e8e0cc'));
  for (const x of [282, 300]) { caja(x - 8, 108, x + 8, 134, hex('#7a5434')); R.rect(x - 8, 114, x + 8, 115, hex('#3a3a46')); R.rect(x - 8, 126, x + 8, 127, hex('#3a3a46')); R.rect(x - 6, 109, x - 5, 133, hex('#9a7454')); }
  caja(54, 116, 88, 134, hex('#6a4426')); R.rect(54, 116, 88, 119, hex('#8a5a34')); R.rect(69, 122, 73, 126, hex('#c8a040'));
  // el banco de Thor y el taburete de Love
  caja(190, 146, 246, 152, hex('#7a5434')); R.rect(192, 152, 195, 162, K); R.rect(241, 152, 244, 162, K);
  // el hogar: piedras en círculo
  for (let k = 0; k < 13; k++) { const a = k / 13 * Math.PI, x = Math.round(160 + Math.cos(a) * 30), y = Math.round(156 - Math.sin(a) * 5); R.disco(x, y, 4, K); R.disco(x, y, 3, hex(k % 2 ? '#7a7a86' : '#9a9aa8')); R.pset(x - 1, y - 2, hex('#c8c8d0')); }
  // el trípode y la olla
  R.linea(140, 152, 160, 104, hex('#3a3a46')); R.linea(180, 152, 160, 104, hex('#3a3a46')); R.linea(160, 104, 160, 122, hex('#5a5a66'));
  R.disco(160, 130, 9, K); R.disco(160, 130, 8, hex('#3a3a46')); R.rect(151, 122, 169, 124, K); R.pset(155, 127, hex('#6a6a78'));
});
const LL = { O: null, C: null };
const fuego = (t) => { for (let k = 0; k < 22; k++) { const f = (t * 1.6 + H(k, 1, 54)) % 1, x = Math.round(160 + (H(k, 2, 54) - 0.5) * 34 * (1 - f) + Math.sin(t * 9 + k) * 2), y = Math.round(152 - f * 24); R.disco(x, y, Math.max(0, Math.round(3 * (1 - f))), f < 0.35 ? hex('#ffe890') : f < 0.7 ? hex('#ff9a3a') : hex('#c8402a')); }
  for (let k = 0; k < 6; k++) { const f = (t * 0.9 + k / 6) % 1; R.pset(Math.round(160 + Math.sin(t * 3 + k) * 8 * f), Math.round(140 - f * 70), hex('#ffc860')); }
  for (let k = 0; k < 5; k++) { const f = (t * 0.25 + k / 5) % 1, x = Math.round(160 + Math.sin(t + k) * 6 * f), y = Math.round(118 - f * 92); if (y > 30) R.disco(x, y, 2 + Math.round(f * 4), mez(hex('#3a2a20'), hex('#7a6a60'), 0.5 - f * 0.3)); } };
const dibujoLove = (x, y, s) => { caja(x, y, x + 24 * s, y + 18 * s, hex('#e8dcc0'), hex('#8a6a48')); const p = (i, j, c) => R.rect(x + i * s, y + j * s, x + i * s + s - 1, y + j * s + s - 1, c);
  for (let j = 4; j < 15; j++) p(7, j, hex('#3a3a46')); for (const [i, j] of [[6, 3], [7, 3], [8, 3], [6, 4], [8, 4]]) p(i, j, hex('#e8c060')); p(5, 7, hex('#3a3a46')); p(9, 7, hex('#3a3a46'));
  for (let j = 8; j < 15; j++) p(15, j, hex('#3a3a46')); for (const [i, j] of [[14, 7], [15, 7], [16, 7], [14, 8], [16, 8]]) p(i, j, hex('#2a1c14')); p(10, 9, hex('#3a3a46')); p(12, 9, hex('#3a3a46')); p(11, 10, hex('#3a3a46'));
  for (const [i, j] of [[19, 3], [21, 3], [18, 4], [19, 4], [20, 4], [21, 4], [22, 4], [19, 5], [20, 5], [21, 5], [20, 6]]) p(i, j, hex('#c8303a')); };
const hacha = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); R.linea(Math.round(x - c * 4), Math.round(y - s * 4), Math.round(x + c * 12), Math.round(y + s * 12), hex('#7a4a24'));
  const hx0 = Math.round(x + c * 11), hy0 = Math.round(y + s * 11); R.poligono([[hx0, hy0], [Math.round(hx0 - s * 6 + c * 2), Math.round(hy0 + c * 6 + s * 2)], [Math.round(hx0 - s * 6 - c * 4), Math.round(hy0 + c * 6 - s * 4)]], hex('#c8ccd8')); R.pset(hx0, hy0, hex('#ffffff')); };
const p7 = (t) => {
  casaLarga(); fuego(t);
  if (!LL.O) { LL.O = mapa((x, y) => 0.08 + 0.42 * Math.min(1, Math.hypot(x - 160, (y - 140) * 1.3) / 200) + (x > 262 && x < 292 && y > 60 && y < 88 ? -0.15 : 0)); LL.C = mapa((x, y) => 0.42 * Math.max(0, 1 - Math.hypot(x - 160, (y - 140) * 1.2) / 130) ** 1.3); }
  // la olla que humea
  for (let k = 0; k < 4; k++) { const f = (t * 0.5 + k / 4) % 1; R.pset(Math.round(160 + Math.sin(t * 2 + k) * 4), Math.round(120 - f * 16), hex('#c8c0b8')); }
  // el perro lobero que duerme a la izquierda
  { const r = Math.sin(t * 2) > 0 ? 1 : 0; for (let j = -5 - r; j <= 4; j++) for (let i = -13; i <= 13; i++) if ((i / 13) ** 2 + (j / (5 + r)) ** 2 <= 1) R.pset(100 + i, 168 + j, j < -2 ? hex('#a8a8b0') : hex('#7a7a86')); R.disco(86, 166, 4, hex('#8a8a96')); R.rect(80, 167, 84, 169, hex('#6a6a76')); R.pset(87, 164, K); }
  const LEVANTA = ⟨37.0⟩, ENSENA = ⟨38.66⟩;
  const v = tramo(t, LEVANTA, LEVANTA + 1.3), lx = Math.round(lerp(98, 176, v)), sentada = t < LEVANTA;
  // Thor en su banco, con el hacha; Love en su taburete
  const th = R.actor(EL.thor, 210, 152, t, { dir: -1, sostiene: t < ENSENA - 0.2 ? [204, 140] : undefined, dedo: t > ENSENA + 0.5 && t < ENSENA + 1.6, sonrisa: t > ENSENA, habla: t > ⟨39.2⟩ && t < ⟨39.9⟩ && Math.sin(t * 8) > 0 });
  if (t < ENSENA - 0.2) hacha(th.mano[0], th.mano[1], -0.6 + Math.sin(t * 6) * 0.25); else hacha(240, 146, -0.4);
  caja(190, 146, 246, 152, hex('#7a5434')); R.rect(192, 147, 244, 147, hex('#9a7454'));
  const lv = R.actor(EL.loveQE, lx, sentada ? 152 : 158, t, { dir: 1, anda: v > 0 && v < 1, sostiene: t > ENSENA - 0.1 ? [lx + 16, 126] : sentada ? [lx + 15, 142 + Math.round(Math.sin(t * 10))] : true, sonrisa: t > LEVANTA, habla: t > ENSENA && t < ENSENA + 0.8 && Math.sin(t * 9) > 0 });
  if (sentada) { caja(94, 148, 114, 152, hex('#8a5a34')); R.rect(96, 152, 98, 160, K); R.rect(110, 152, 112, 160, K); caja(lv.mano[0] - 2, 140, lv.mano[0] + 12, 150, hex('#e8dcc0'), hex('#8a6a48')); }
  else if (t < ENSENA - 0.1) caja(lv.mano[0] - 1, lv.mano[1] - 4, lv.mano[0] + 11, lv.mano[1] + 4, hex('#e8dcc0'), hex('#8a6a48'));
  alumbrar(LL.O, LL.C, hex('#0e0a10'), hex('#ffb060'), 1, parpadeo(t));
  if (t > ENSENA - 0.1) { const u = tramo(t, ENSENA - 0.1, ENSENA + 0.3); dibujoLove(Math.round(lv.mano[0] - 46), Math.round(lv.mano[1] - 4 - 30 * u), 2); if (t > ENSENA + 0.3) R.icono('corazon', 206, Math.round(108 - tramo(t, ENSENA + 0.3, P8) * 14), hex('#e84a6a'), K, 1); }
};

// ═══ 8 · LA MESA DEL MAPA (inserto, fondo local): sobre la mesa de la casa larga, el mapa de piel de los reinos con su
//     casita del corazón y las espadas cruzadas; la mano de Thor entra por abajo, coge su figurita junto a la casa y en
//     «meaning through battle» la lleva por la ruta de tinta roja hasta las espadas (golpe en «battle»); en «final
//     trailer» las velas se ponen doradas y saltan chispas alrededor de la figura ═══
const MAPA = [44, 26, 276, 150];
const mesaMapa = capa(() => {
  tablasH(0, 0, 319, 179, 18, hx('#6a4426', '#8a5a34', '#4a2e18', '#2a1a0e'), 21);
  // el mapa de piel estirado con sus cordones a las estacas
  const [x0, y0, x1, y1] = MAPA;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const bx = Math.min(x - x0, x1 - x), by = Math.min(y - y0, y1 - y); if (bx + by < 6 + H(x >> 2, y >> 2, 61) * 6) continue;
    R.pset(x, y, mez(hex('#e0c890'), hex('#b89860'), H(x >> 1, y >> 1, 62) * 0.5 + (bx < 6 || by < 6 ? 0.4 : 0))); }
  for (const [x, y] of [[x0 + 2, y0 + 2], [x1 - 2, y0 + 2], [x0 + 2, y1 - 2], [x1 - 2, y1 - 2], [160, y0 - 2], [160, y1 + 2]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#8a6a48')); }
  // el mar (azul de tinta) y las tierras: islas con su costa, montes, bosques; las olas las anima la escena
  for (let y = y0 + 8; y <= y1 - 8; y++) for (let x = x0 + 8; x <= x1 - 8; x++) { const n = Math.sin(x * 0.045) * Math.cos(y * 0.06) + Math.sin(x * 0.02 + y * 0.03) * 0.8 + (H(x >> 3, y >> 3, 63) - 0.5) * 0.5;
    const tierra = n > 0.25 || Math.hypot(x - 88, y - 126) < 24 || Math.hypot(x - 226, y - 124) < 24;
    if (!tierra) { R.pset(x, y, mez(R.pget(x, y), hex('#7a9ab0'), 0.42)); if ((x + y * 2) % 9 === 0 && H(x, y, 64) < 0.5) R.pset(x, y, hex('#5a7a98')); continue; }
    const borde = !(n > 0.31 || Math.hypot(x - 88, y - 126) < 22 || Math.hypot(x - 226, y - 124) < 22); R.pset(x, y, borde ? hex('#5a3a20') : mez(R.pget(x, y), hex('#a8b070'), 0.35)); }
  for (const [x, y] of [[70, 60], [80, 56], [190, 120], [200, 116], [250, 120]]) { R.poligono([[x - 5, y + 4], [x, y - 4], [x + 5, y + 4]], hex('#5a3a20')); R.linea(x, y - 4, x + 2, y - 1, hex('#f4ecd8')); }
  for (const [x, y] of [[120, 52], [126, 56], [132, 50], [60, 100]]) { R.linea(x, y + 4, x, y + 1, hex('#5a3a20')); R.disco(x, y - 1, 2, hex('#4a6a3a')); }
  // la rosa de los vientos, el barco, la luna y la corona; la casita con su corazón y las espadas cruzadas (grandes)
  for (let a = 0; a < 6.28; a += 1.57) R.linea(240, 56, Math.round(240 + Math.cos(a) * 9), Math.round(56 + Math.sin(a) * 9), hex('#5a3a20')); R.disco(240, 56, 2, hex('#c8303a'));
  // el árbol de los reinos en el centro, la serpiente del mar y un remolino
  R.rect(158, 52, 161, 76, hex('#5a3a20')); for (const [dx, dy, r] of [[0, -4, 9], [-8, 2, 6], [8, 2, 6], [0, 6, 5]]) { R.disco(160 + dx, 50 + dy, r, hex('#5a3a20')); R.disco(160 + dx, 50 + dy, r - 1, hex('#7a9a4a')); } for (let k = -6; k <= 6; k += 3) R.linea(160, 76, 160 + k, 82, hex('#5a3a20'));
  for (let k = 0; k < 4; k++) { const x0 = 112 + k * 9; for (let a = 0; a < Math.PI; a += 0.15) R.pset(Math.round(x0 + Math.cos(a) * 4), Math.round(96 - Math.sin(a) * 4), hex('#2a5a4a')); } R.disco(147, 95, 2, hex('#2a5a4a')); R.pset(149, 94, hex('#c8303a'));
  for (let a = 0; a < 12; a += 0.25) R.pset(Math.round(200 + Math.cos(a) * a * 0.7), Math.round(98 + Math.sin(a) * a * 0.45), hex('#3a5a7a'));
  R.icono('barco', 150, 118, hex('#5a3a20'), hex('#c8b080'), 1); R.icono('luna', 176, 40, hex('#5a3a20'), hex('#c8b080'), 1); R.icono('corona', 64, 40, hex('#8a6a20'), hex('#c8b080'), 1);
  R.icono('casa', 76, 116, hex('#5a3a20'), hex('#c8b080'), 2); R.icono('corazon', 81, 105, hex('#c8303a'), hex('#c8b080'), 1);
  R.icono('espadas', 218, 108, hex('#3a3a46'), hex('#c8b080'), 2);
  // lo que hay sobre la mesa: el cuerno, las monedas, el casco con su cuero
  R.poligono([[288, 40], [312, 30], [316, 36], [292, 48]], hex('#e8dcc0')); R.linea(288, 40, 292, 48, hex('#8a6a48')); R.rect(300, 34, 302, 40, hex('#c8a040'));
  for (const [x, y] of [[20, 120], [26, 124], [16, 128], [24, 130]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#e8c060')); R.pset(x - 1, y - 1, hex('#fff6c0')); }
  R.disco(300, 150, 14, K); R.disco(300, 150, 13, hex('#9aa0ae')); R.disco(296, 146, 6, hex('#c8ccd8')); R.rect(286, 150, 314, 152, hex('#7a5434'));
});
const vela = (x, y, t, oro) => { caja(x - 3, y - 14, x + 3, y, hex('#f0e8d0')); R.rect(x - 2, y - 13, x - 2, y - 1, hex('#ffffff')); R.rect(x - 5, y, x + 5, y + 2, hex('#7a5434'));
  const f = Math.sin(t * 11 + x) * 0.8; luz(x, y - 18, 24, oro ? hex('#ffe060') : hex('#ffcf80'), 0.45);
  R.disco(Math.round(x + f), y - 18, 2, oro ? hex('#ffd34a') : hex('#ff9a3a')); R.pset(Math.round(x + f), y - 20, hex('#fff6c0')); R.pset(Math.round(x + f * 1.5), y - 21, hex('#fff6c0')); };
const figurita = (x, y) => { x = Math.round(x); y = Math.round(y); R.rect(x - 4, y - 1, x + 4, y + 1, K); R.rect(x - 3, y, x + 3, y, hex('#8a5a34'));
  caja(x - 3, y - 10, x + 3, y - 1, hex('#c8303a')); R.rect(x - 2, y - 9, x + 2, y - 2, hex('#3a3a4a')); R.disco(x, y - 13, 3, K); R.disco(x, y - 13, 2, hex('#f6c290')); R.rect(x - 2, y - 16, x + 2, y - 15, hex('#e8c060')); R.pset(x - 3, y - 13, hex('#e8c060')); R.pset(x + 3, y - 13, hex('#e8c060')); };
const RUTA = [[90, 142], [120, 148], [156, 146], [190, 140], [226, 136]];
const enRuta = (u) => { const L = []; let tot = 0; for (let i = 1; i < RUTA.length; i++) { const d = Math.hypot(RUTA[i][0] - RUTA[i - 1][0], RUTA[i][1] - RUTA[i - 1][1]); L.push(d); tot += d; }
  let q = u * tot; for (let i = 1; i < RUTA.length; i++) { if (q <= L[i - 1]) { const f = q / L[i - 1]; return [RUTA[i - 1][0] + (RUTA[i][0] - RUTA[i - 1][0]) * f, RUTA[i - 1][1] + (RUTA[i][1] - RUTA[i - 1][1]) * f]; } q -= L[i - 1]; } return RUTA[RUTA.length - 1]; };
const p8 = (t) => {
  mesaMapa();
  // las olas de tinta que se mueven en el mar
  R.recorte([52, 34, 268, 142]); for (let k = 0; k < 16; k++) { const x = Math.round(60 + ((k * 37 + t * 4) % 200)), y = 40 + (k * 23) % 100; const c = R.pget(x, y); if (c !== hex('#a8b070')) { R.pset(x, y, hex('#6a8098')); R.pset(x + 1, y - 1, hex('#6a8098')); R.pset(x + 2, y, hex('#6a8098')); } } R.recorte(null);
  const COGE = ⟨41.5⟩, BATALLA = ⟨43.62⟩, ORO = ⟨45.9⟩, u = tramo(t, COGE + 0.1, BATALLA);
  // la ruta de tinta roja que se va trazando
  for (let k = 0; k < 120 * u; k++) { if (k % 4 > 1) continue; const [x, y] = enRuta(k / 120); R.pset(Math.round(x), Math.round(y), hex('#a8302a')); }
  const oro = t > ORO;
  vela(32, 52, t, oro); vela(292, 96, t, oro);
  const [fx, fy] = enRuta(u), golpe = tramo(t, BATALLA, BATALLA + 0.15);
  figurita(fx, fy + (golpe > 0 && golpe < 1 ? -2 : 0));
  if (t > BATALLA && t < BATALLA + 0.5) { const r = tramo(t, BATALLA, BATALLA + 0.5); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; R.pset(Math.round(fx + Math.cos(a) * (6 + r * 10)), Math.round(fy + Math.sin(a) * (3 + r * 5)), hex('#5a3a20')); } }
  if (oro) { for (let k = 0; k < 10; k++) { const a = t * 6 + k * 0.63, r = 10 + Math.sin(t * 9 + k) * 3; R.pset(Math.round(fx + Math.cos(a) * r), Math.round(fy - 8 + Math.sin(a) * r * 0.7), hex('#ffd34a')); } luz(fx, fy - 8, 18, hex('#ffe060'), 0.4 * tramo(t, ORO, ORO + 0.4)); }
  // la mano de Thor (brazo canónico, desde abajo): entra, coge la figura, la lleva y se va
  const entra = tramo(t, P8 + 0.1, COGE), sale = tramo(t, BATALLA + 0.25, BATALLA + 0.9);
  if (entra > 0 && sale < 1) { const hxp = lerp(fx + 6, fx + 30, sale) + (1 - entra) * 20, hyp = lerp(fy + 4, 190, sale) + (1 - entra) * 60;
    T.brazo(R, hxp + 30, 194, hxp, hyp, '#3a3a4a', -1, { codo: [hxp + 18, hyp + 26], puno: '#c8303a' }); }
};

// ═══ 9 · LA ALDEA (reinos aldea general) con o.rayos: Thor, cabizbajo en el camino, en «rises» se eleva entre los rayos
//     dorados; en «instead of blue» un rayo azul cae a su lado y se apaga, y los dorados vuelven más fuertes ═══
const p9 = (t) => {
  const SUBE = ⟨46.96⟩, AZUL = ⟨49.46⟩, o = { rayos: tramo(t, SUBE, SUBE + 0.8), rayosEn: [160, 158] };
  T.reinos(R, t, o);
  const al = tramo(t, SUBE + 0.2, SUBE + 1.6), y = Math.round(158 - al * 18 + Math.sin(t * 3) * al);
  if (t > AZUL && t < AZUL + 0.45) { const x0 = 118, pts = [[x0, 24]]; for (let k = 1; k <= 7; k++) pts.push([x0 + Math.round((H(k, 3, 71) - 0.5) * 16), 24 + k * 19]); for (let k = 1; k < pts.length; k++) { R.linea(pts[k - 1][0] + 1, pts[k - 1][1], pts[k][0] + 1, pts[k][1], hex('#1a3a8a')); R.linea(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], hex('#8ad8ff')); } luz(118, 158, 22, hex('#5ad8ff'), 0.6); }
  sombra(160, 159, Math.round(7 - al * 3));
  R.actor(EL.thor, 152, y, t, { dir: 1, triste: t < SUBE, brazos: t > SUBE + 1.6, sorpresa: t > AZUL && t < AZUL + 0.5, salto: 0 });
  if (al > 0) luz(160, y - 12, 20, hex('#ffe060'), 0.2 * al);
  T.reinosDelante(R, t, o);
};

// ═══ 10 · EL JARDÍN DE LOS ROGERS, de noche (casa jardin general, luz noche): Steve sale al césped y mira al cielo; en
//     «once again wields» levanta la mano y Mjolnir llega volando desde las nubes a su mano: rayos de las nubes al
//     martillo y el cielo se enciende; el chico lo mira desde la ventana de arriba; en «Endgame» lo alza otra vez y cae
//     el último rayo ═══
const rayo = (x0, y0, x1, y1, k, c1, c2) => { const n = 7, pts = [[x0, y0]]; for (let i = 1; i < n; i++) pts.push([Math.round(lerp(x0, x1, i / n) + (H(i, k, 81) - 0.5) * 18), Math.round(lerp(y0, y1, i / n))]); pts.push([x1, y1]);
  for (let i = 1; i < pts.length; i++) { R.linea(pts[i - 1][0] + 1, pts[i - 1][1], pts[i][0] + 1, pts[i][1], c2); R.linea(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c1); } };
const p10 = (t) => {
  const LLAMA = ⟨52.38⟩, COGE = ⟨53.3⟩, ENDG = ⟨56.8⟩, o = { luz: 'noche', columpio: 0.25 };
  T.casa(R, t, o);
  // el chico en la ventana de arriba (la de la izquierda), que se asoma al oír el trueno
  if (t > COGE) { R.recorte([214, 66, 228, 80]); R.actor(EL.hijoRogersQE, 214, 86, t, { dir: 1, sorpresa: true }); R.recorte(null); }
  const v = tramo(t, P10 + 0.1, LLAMA - 0.3), sx = Math.round(lerp(112, 146, v));
  const alza = t > COGE ? (t > ENDG - 0.3 ? 30 : 24) : 20;
  sombra(sx + 7, 159);
  const r = R.actor(EL.steveCasaQE, sx, 158, t, { dir: 1, anda: v > 0 && v < 1, sostiene: t > LLAMA ? [sx + 14, 158 - alza - 4] : undefined, sorpresa: t > LLAMA && t < COGE + 0.3, sonrisa: t > COGE + 0.6 });
  // Mjolnir que llega por el aire con su estela, y luego en la mano
  const [mx, my] = r.mano;
  if (t > LLAMA - 0.4 && t < COGE) { const u = tramo(t, LLAMA - 0.4, COGE), qx = lerp(40, mx, u), qy = lerp(28, my, u) - Math.sin(u * Math.PI) * 10;
    for (let k = 1; k < 8; k++) { const w = u - k * 0.03; if (w > 0) R.disco(Math.round(lerp(40, mx, w)), Math.round(lerp(28, my, w) - Math.sin(w * Math.PI) * 10), Math.max(1, 3 - (k >> 1)), mez(hex('#cfe8ff'), hex('#3a4a8a'), k / 8)); }
    mjolnir(Math.round(qx), Math.round(qy), 1.5, true, 0.6); }
  const destello = Math.max(1 - Math.abs(t - COGE) / 0.25, 1 - Math.abs(t - ENDG) / 0.25, 0);
  if (t >= COGE) {
    const k = Math.floor(t * 12);
    if (t < COGE + 0.6 || (t > ENDG - 0.1 && t < ENDG + 0.6) || (k % 9 === 0)) { rayo(mx - 30, 24, mx, my - 12, k, hex('#ffffff'), hex('#8ad8ff')); rayo(mx + 34, 26, mx, my - 12, k + 3, hex('#e8f4ff'), hex('#5ab8ff')); }
    for (let j = 0; j < 6; j++) { const a = t * 15 + j; R.pset(Math.round(mx + Math.cos(a) * (6 + j)), Math.round(my - 10 + Math.sin(a * 1.3) * 5), hex('#cfe8ff')); }
    mjolnir(mx, my, 1.5, true, 0.5 + destello * 0.5);
  }
  T.casaDelante(R, t, o);
  if (destello > 0) tinta(0, 22, 319, 179, hex('#dfeaff'), 0.35 * destello);
};

const efectos = [[⟨3.3⟩, 'interruptor'], [⟨7.96⟩, 'tapestop'], [⟨9.7⟩, 'brillo'], [⟨12.9⟩, 'golpecito'], [⟨18.9⟩, 'puerta'], [⟨24.9⟩, 'brillo'], [⟨27.7⟩, 'viento'],
  [⟨31.5⟩, 'pajaros'], [⟨38.7⟩, 'papel'], [⟨43.62⟩, 'toc'], [⟨47.0⟩, 'trueno'], [⟨52.6⟩, 'whoosh'], [⟨53.35⟩, 'trueno'], [⟨56.85⟩, 'trueno']];
const año = (t) => t < P2 ? 2026 : t < P4 ? 2019 : t < P6 ? 2026 : t < P8 ? 2022 : 2026;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año });
'''

E['qe-steve'] = ('Steve y Thor', '''// QE-STEVE (frases 7–8): dónde dejamos a Steve Rogers y a Thor. Diez planos:
// 1. el cuarto del chico de noche: Steve lo arropa y en «Captain America» apaga la lámpara;  2. la foto del baile en la
// pared: en «went back in time» el reloj corre hacia atrás y la pareja baila; corazón en «Peggy Carter» (2019);  3. el
// banco del lago: Steve anciano le da el escudo a Sam en «handed his shield»;  4. la cocina: discuten en voz baja; en
// «their son» el chico asoma en el rellano;  5. el desván: Steve destapa el escudo en «what was needed»; luz verde en
// «consequences»;  6. el muelle de la aldea (2022): Thor y Love de la mano; en «father of Love» la sube a hombros;
// 7. la casa larga: Love le enseña su dibujo en «real daughter»;  8. la mesa del mapa: la mano de Thor lleva su
// figura de la casa a las espadas en «battle»;  9. la aldea: Thor se eleva entre rayos dorados en «rises»; un rayo
// azul en «blue»;  10. el jardín de noche: Mjolnir vuela a la mano de Steve en «wields» y el cielo se enciende.''',
    W('qe-steve', COMUN + STEVE))
