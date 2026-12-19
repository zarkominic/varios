import json
import os
import re

# Borrador de escenas del ep52, grupo 6: qe-xmen (los X-Men, frases 19–21) y qe-rana (la PAUSA de la rana que flota en
# el imán, frase 22). Los instantes se escriben ⟨s⟩ (segundos de la escena, de la voz inglesa) y se pasan a
# en('marca', fracción). Decorados de qe-comun.js (vacio 'mansion', batalla 'campo', escuela 'aula', pausas 'iman',
# estudio 'mesa') y del 41 (dd-comun.js: wundagore 'cumbre' cámara 'tele', la tele de Atom). Los demás sitios son
# fondos locales: el patio de prácticas, el vestíbulo de la mansión, Cerebro, la parada del autobús, la biblioteca, la
# terraza de noche, la mesa de ajedrez del parque, el monasterio nevado, las ruinas de los Centinelas; en la pausa, la
# tapa del imán, el escenario del Ig Nobel y la mesa de la medalla.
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


IMPORTS = r'''
import { PIEZAS_DO } from '/atomo/plato/kits/pixel-chibi.js';
'''

COMUN = r'''
const AT = T.AT, K = hex('#1a1424'), PZ = PIEZAS_DO, BL = hex('#ffffff');
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;   // trama ordenada
const mez = (c1, c2, a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const hx = (...a) => a.map(hex);
// un fondo fijo en su búfer (se pinta una vez, con R.usar(prev) para no romper los fundidos)
const capaBuf = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } return b; }; };
const degradado = (x0, y0, x1, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n, Math.floor(v)), f = v - i; for (let x = x0; x <= x1; x++) R.pset(x, y, cols[Math.min(n, i + (dz(x, y, f) ? 1 : 0))]); } };
const luz = (cx, cy, rx, col, a, ry = rx) => { if (a <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) R.pset(x, y, mez(R.pget(x, y), col, (1 - d) * (1 - d) * a)); } };
const tinta = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
const nube3 = (cx, cy, w, c) => { const bolas = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w + 1), Math.round(r * w), c[0]);
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w), Math.round(r * w * 0.9), c[1]);
  for (const [dx, dy, r] of bolas) if (dy < 0.02) R.disco(Math.round(cx + dx * w - 1), Math.round(cy + dy * w - 2), Math.round(r * w * 0.55), c[2]); };
// las nubes de tres tonos a tres velocidades, recortadas a su cielo: lista de [x0, y, ancho, velocidad]
const nubes = (t, clip, lista, cols) => { R.recorte(clip); for (const [x0, y, w, v] of lista) { const L = 320 + w * 2; nube3((((x0 + t * v) % L) + L) % L - w, y, w, cols); } R.recorte(null); };
const pajaro = (x, y, t, k, c) => { const a = Math.sin(t * 9 + k) > 0; x = Math.round(x); y = Math.round(y); R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x + 2, y - (a ? 2 : 0), c); };
const sombra = (x, y, w = 7, a = 0.3) => { for (let i = -w; i <= w; i++) for (const dy of [0, 1]) { if (dy && Math.abs(i) > w - 2) continue; R.pset(Math.round(x + i), Math.round(y + dy), mez(R.pget(Math.round(x + i), Math.round(y + dy)), K, a)); } };
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
const ease = (u) => u * u * (3 - 2 * u);
const destello = (x, y, r, c, c2 = BL) => { x = Math.round(x); y = Math.round(y); for (let k = -r; k <= r; k++) { R.pset(x + k, y, Math.abs(k) < r / 2 ? c2 : c); R.pset(x, y + k, Math.abs(k) < r / 2 ? c2 : c); } if (r > 3) { R.pset(x - 1, y - 1, c); R.pset(x + 1, y + 1, c); R.pset(x + 1, y - 1, c); R.pset(x - 1, y + 1, c); } };
const aros = (x, y, u, r0, r1, col, n = 2, apl = 0.9) => { for (let k = 0; k < n; k++) { const v = u - k * 0.18; if (v <= 0 || v >= 1) continue; const r = r0 + (r1 - r0) * v, m = Math.round(r * 6.3); for (let a = 0; a < m; a++) if ((a + k) % 2 === 0) { const p = a / m * Math.PI * 2; R.pset(Math.round(x + Math.cos(p) * r), Math.round(y + Math.sin(p) * r * apl), col); } } };
Object.assign(R.ICONOS, { corazon: ['.#.#.', '#####', '#####', '.###.', '..#..'] });
const zonaAtom = (x, y) => x >= 274 && y <= 47;
// bocadillo con un icono (!, ?, corazon)
const bocadillo = (x, y, ic, col) => { const w = R.ICONOS[ic][0].length; caja(x - 5, y - 10, x + 5, y + 1, hex('#f8f4ea')); R.pset(x - 1, y + 2, K); R.pset(x, y + 2, K); R.pset(x - 1, y + 1, hex('#f8f4ea')); R.icono(ic, x - Math.floor(w / 2), y - 8, col, hex('#d8d0c0')); };
// Xavier en su silla de ruedas (x = el borde izquierdo del sprite, s = el suelo)
const xavier = (x, s, t, o = {}) => { const d = o.dir ?? 1, sx = d > 0 ? x + 2 : x + 12; PZ.silla(R, sx, s, { dir: d, parte: 'respaldo' }); const r = R.actor(EL.xavier, x, s - 8, t, o); PZ.silla(R, sx, s, { dir: d, parte: 'ruedas' }); return r; };
// texturas: ladrillo (c = [junta, base, luz, sombra]) y tablas con vetas
const ladrillos = (x0, y0, x1, y1, c, hL = 5, wL = 11, k = 0) => { for (let y = y0; y <= y1; y++) { const fila = Math.floor((y - y0) / hL), jy = (y - y0) % hL === hL - 1, off = fila % 2 ? Math.floor(wL / 2) : 0;
  for (let x = x0; x <= x1; x++) { const col = Math.floor((x - x0 + off) / wL), jx = (x - x0 + off) % wL === wL - 1; if (jy || jx) { R.pset(x, y, c[0]); continue; }
    const v = H(col, fila, k), g = H(x, y, k + 3); let cc = v < 0.2 ? c[3] : v > 0.82 ? c[2] : c[1]; if ((y - y0) % hL === 0 && g < 0.5) cc = mez(cc, c[2], 0.4); if (g > 0.94) cc = c[3]; R.pset(x, y, cc); } } };
const tablas = (x0, y0, x1, y1, c, w = 9, vert = false, k = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vert ? x - x0 : y - y0, b = vert ? y - y0 : x - x0, i = Math.floor(a / w), r = a % w;
  if (r === w - 1) { R.pset(x, y, c[0]); continue; } const veta = Math.sin(b * 0.11 + i * 2.1 + Math.sin(a * 0.9 + i) * 1.3 + H(i, 0, k) * 6);
  let cc = veta > 0.84 ? c[3] : veta < -0.88 ? c[2] : c[1]; if (r === 0) cc = mez(cc, c[2], 0.45); if ((b + Math.floor(H(i, 1, k) * 70)) % 53 === 0) cc = c[0]; R.pset(x, y, cc); } };
const grisR = (x0, y0, x1, y1) => { const B = R.buf; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x, c = B[i], l = 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255); B[i] = (0xff000000 | (Math.round(l * 0.62 + 30) << 16) | (Math.round(l * 0.55 + 22) << 8) | Math.round(l * 0.5 + 18)) >>> 0; } };
const estrellas = (t, x0, y0, x1, y1, n, k, c1, c2) => { for (let i = 0; i < n; i++) { const x = Math.round(x0 + H(i, 1, k) * (x1 - x0)), y = Math.round(y0 + H(i, 2, k) * (y1 - y0)); if (zonaAtom(x, y) || (y < 22 && x > 16 && x < 174)) continue; const tw = Math.sin(t * (1 + H(i, 3, k) * 3) + i * 1.7) > 0.55; R.pset(x, y, tw ? c1 : c2); } };
// un coche de perfil: x = izquierda, y = donde tocan las ruedas
const coche = (x, y, dir, col, colS, taxi = false) => { x = Math.round(x);
  caja(x, y - 11, x + 42, y - 3, col); R.rect(x + 1, y - 10, x + 41, y - 10, mez(col, BL, 0.35)); R.rect(x + 1, y - 5, x + 41, y - 4, colS);
  caja(x + 9, y - 18, x + 31, y - 11, col); R.rect(x + 11, y - 17, x + 19, y - 12, hex('#6a8ab0')); R.rect(x + 21, y - 17, x + 29, y - 12, hex('#6a8ab0')); R.pset(x + 12, y - 16, hex('#c8e0f0')); R.pset(x + 22, y - 16, hex('#c8e0f0'));
  R.rect(x + 20, y - 10, x + 20, y - 5, colS); for (const wx of [x + 9, x + 33]) { R.disco(wx, y - 2, 4, K); R.disco(wx, y - 2, 2, hex('#5a5e6a')); R.pset(wx, y - 2, hex('#a8acb8')); }
  const fx = dir > 0 ? x + 41 : x + 1, bx = dir > 0 ? x + 1 : x + 41; R.rect(fx, y - 9, fx, y - 7, hex('#fff6c0')); R.rect(bx, y - 9, bx, y - 8, hex('#e83a3a'));
  luz(fx + dir * 10, y - 6, 14, hex('#fff0b0'), 0.45, 5); if (taxi) { caja(x + 16, y - 21, x + 24, y - 18, hex('#f8e070')); for (let i = x + 2; i < x + 40; i += 4) R.pset(i, y - 7, K); } };
'''

# ═══════════════════════════════════════════ QE-XMEN ═══════════════════════════════════════════
CAMPO = r'''
// ═══ EL CAMPO DE BATALLA (el último plano de qe-xmen, y el que congela qe-rana): la ciudad en ruinas al atardecer con
//     los tres Centinelas gigantes; en «giants» y «brand new design» una banda de luz los recorre de arriba abajo; en
//     «Doom's» el montón se enciende de verde, Doom aparece arriba, levanta los brazos y las ranuras de los Centinelas
//     pasan a verde; delante, a la izquierda, Xavier y Magneto miran hacia arriba; en «two old friends» Magneto levanta
//     la mano y los cascotes suben con su luz violeta, y en «war» Xavier se lleva los dedos a la sien ═══
const OCAMPO = { encuadre: 'campo', camara: 'general' };
const campo = (t, Z) => {
  const dm = tramo(t, Z.doom - 0.15, Z.doom + 0.7);
  const g = T.batalla(R, t, { ...OCAMPO, doom: dm });
  // el diseño nuevo: una banda de luz que baja por cada Centinela (solo sobre sus píxeles morados)
  const sh = tramo(t, Z.nuevo, Z.nuevo + 1.4);
  if (sh > 0 && sh < 1) g.centinelas.forEach(([cx, cy], k) => { const yb = cy - 16 + (sh - k * 0.08) * 120;
    for (let y = Math.max(0, Math.round(yb - 4)); y <= Math.min(170, yb + 4); y++) for (let x = Math.max(0, cx - 30); x <= Math.min(319, cx + 30); x++) { const c = R.pget(x, y), r = c & 255, gg = (c >> 8) & 255, b = (c >> 16) & 255;
      if (b > gg + 18 && r > gg + 8) R.pset(x, y, mez(c, hex('#ffe0ff'), 0.6 * (1 - Math.abs(y - yb) / 5))); } });
  // las ranuras de los ojos, en verde bajo el mando de Doom
  if (dm > 0) g.centinelas.forEach(([cx, cy]) => { luz(cx, cy, 12, hex('#3ae88a'), 0.75 * dm, 6); R.rect(cx - 5, cy, cx + 5, cy, mez(hex('#ff5aa8'), hex('#b8ffd8'), dm)); R.rect(cx - 4, cy + 1, cx + 4, cy + 1, mez(hex('#c82a78'), hex('#3ae88a'), dm)); });
  // Doom en lo alto del montón
  if (t > Z.doom) { const [dx, dy] = g.doom, u = tramo(t, Z.doom, Z.doom + 0.5);
    if (u < 1) aros(dx, dy - 12, u, 4, 26, hex('#b8ffd8'), 2);
    R.actor(EL.doom, dx - 7, dy, t, { dir: -1, brazos: t > Z.doom + 0.5 && t < Z.doom + 1.9, dedo: t >= Z.doom + 1.9 }); }
  // Xavier y Magneto, delante a la izquierda, de cara a la batalla
  const xav = 92, mag = 120, S = 174, mg = tramo(t, Z.mag, Z.mag + 0.8);
  sombra(xav + 8, S, 9); sombra(mag + 7, S, 8);
  xavier(xav, S, t, { dir: 1, dedo: t > Z.xav, sorpresa: t > Z.doom + 0.3 && t < Z.mag, enfado: t > Z.xav + 0.6 });
  if (t > Z.xav) aros(xav + 7, S - 26, ((t - Z.xav) * 0.9) % 1, 4, 18, hex('#9ad8ff'), 2);
  if (mg > 0) { luz(mag + 22, S - 30, 26, hex('#c87aff'), 0.45 * mg, 16);
    for (let k = 0; k < 6; k++) { const a = t * 1.3 + k * 1.05, r = 12 + (k % 3) * 5, x = Math.round(mag + 26 + Math.cos(a) * r), y = Math.round(lerp(S + 2, S - 34 + Math.sin(a) * 6, ease(Math.min(1, mg * (1.2 - k * 0.05)))));
      const w = 3 + (k % 3), hgt = 2 + (k % 2); caja(x - w, y - hgt, x + w, y + hgt, k % 2 ? hex('#7a7280') : hex('#9a8e88')); R.pset(x - w + 1, y - hgt + 1, hex('#e8d8ff')); if (k % 2 === 0) R.pset(x + w, y, hex('#d8a8ff')); } }
  R.actor(EL.magneto, mag, S, t, { dir: 1, dedo: t > Z.mag, enfado: t > Z.mag, sorpresa: t > Z.doom + 0.3 && t < Z.mag });
  T.batallaDelante(R, t, { ...OCAMPO, doom: dm });
  return g;
};
'''

XMEN = r'''
const S2 = ⟨4.66⟩, S3 = ⟨8.96⟩, S4 = ⟨12.98⟩, S5 = ⟨17.58⟩, S6 = ⟨24.22⟩, S7 = ⟨29.60⟩, S8 = ⟨35.92⟩, S9 = ⟨42.72⟩,
  S10 = ⟨48.12⟩, S11 = ⟨53.26⟩, S12 = ⟨57.86⟩, S13 = ⟨63.64⟩, S14 = ⟨70.00⟩, S15 = ⟨74.60⟩, S16 = ⟨80.48⟩;
const efectos = [];
const fx = (tt, n) => efectos.push([tt, n]);

// ═══ 1 · LA ESCALINATA DE LA MANSIÓN AL ATARDECER (vacio 'mansion' 'cerca'): la puerta doble se abre y sale la luz del
//     recibidor; los X-Men bajan la escalinata uno a uno hasta su sitio en fila; en «X-Men» (el golpe) el montante se
//     enciende de golpe y los seis levantan los puños; luego sonríen ═══
const OM1 = { encuadre: 'mansion', camara: 'cerca', luz: 'tarde' };
const XM = [[EL.ciclope, 140], [EL.lobezno, 100], [EL.bestia, 180], [EL.mistica, 60], [EL.rondador, 220], [EL.gambito, 260]];
const ABRE1 = ⟨0.80⟩, XMEN1 = ⟨3.76⟩;
fx(ABRE1, 'puerta'); fx(ABRE1 + 0.8, 'pasos');
const p1 = (t) => {
  T.vacio(R, t, OM1);
  const a = ease(tramo(t, ABRE1, ABRE1 + 0.7)), g = tramo(t, XMEN1, XMEN1 + 0.9);
  if (a > 0) {
    // el recibidor encendido: suelo de tablas, la escalera al fondo y la lámpara
    for (let y = 77; y < 120; y++) for (let x = 139; x < 182; x++) { let c = mez(hex('#fff0c0'), hex('#d08a40'), (y - 77) / 40);
      if (y > 109) c = (x + (y - 110) * 3) % 7 === 0 ? hex('#5a3418') : y === 110 ? hex('#3a2010') : hex('#8a5a30');
      else if (x > 166 && y > 84 && (x - 166) * 1.4 > 109 - y) c = ((x + y) % 4 === 0) ? hex('#6a3a1e') : hex('#a86a38');
      R.pset(x, y, c); }
    luz(156, 84, 12, BL, 0.9); R.disco(156, 82, 2, hex('#fff8d0')); R.linea(156, 77, 156, 80, hex('#5a3418'));
    // las dos hojas abiertas hacia dentro (se estrechan)
    const w = Math.round(21 * (1 - a) + 4);
    for (let y = 77; y < 120; y++) for (let i = 0; i < w; i++) { const c = i === w - 1 ? K : (y - 77) % 21 === 3 || (y - 77) % 21 === 19 ? hex('#4a2a16') : i < 2 ? hex('#8a5a30') : hex('#6a3e20'); R.pset(139 + i, y, c); R.pset(181 - i, y, c); }
    // la luz que cae por la escalinata
    for (let y = 120; y < 166; y++) { const hw = 21 + (y - 120) * 1.4; for (let x = Math.round(160 - hw); x <= 160 + hw; x++) if (dz(x, y, 0.35 * a * (1 - (y - 120) / 60))) R.pset(x, y, mez(R.pget(x, y), hex('#ffe8a8'), 0.5)); }
  }
  // el golpe: el montante y la puerta estallan de luz, con rayos
  if (g > 0 && g < 1) { const f = 1 - g; luz(160, 62, 110, hex('#fff4d0'), 0.75 * f, 70);
    for (let k = 0; k < 14; k++) { const an = -Math.PI + k * Math.PI / 13, L = 40 + 90 * g; for (let r = 24; r < L; r++) { const x = Math.round(160 + Math.cos(an) * r), y = Math.round(60 + Math.sin(an) * r * 0.6); if (y < 24 || zonaAtom(x, y) || x < 0 || x > 319) break; if (r % 3) R.pset(x, y, mez(R.pget(x, y), hex('#fff4c0'), 0.75 * f)); } } }
  // los seis bajan uno a uno hasta su sitio
  const v = XM.map(([d, xf], i) => { const t0 = ABRE1 + 0.45 + i * 0.4, u = tramo(t, t0, t0 + 1.2); return { d, xf, u, x: Math.round(lerp(153, xf, u)), s: Math.round(lerp(121, 166, Math.min(1, u * 1.1))) }; });
  v.sort((p, q) => p.s - q.s);
  for (const p of v) { if (p.u <= 0) continue; if (p.u >= 1) sombra(p.x + 7, 166, 7, 0.25);
    R.actor(p.d, p.x, p.s, t, { dir: p.u < 1 ? (p.xf < 153 ? -1 : 1) : p.xf < 160 ? 1 : -1, anda: p.u > 0 && p.u < 1, brazos: t > XMEN1 && t < XMEN1 + 0.75, sonrisa: t > XMEN1 + 0.3 }); }
  // hojas secas que caen por delante
  for (let k = 0; k < 5; k++) { const u = (t * 0.16 + k * 0.23) % 1, x = Math.round(((k * 71 + u * 80 + Math.sin(t * 2 + k) * 7) % 300) + 4), y = Math.round(-4 + u * 186); if (zonaAtom(x, y) || (y < 22 && x < 174)) continue; const c = hex(['#e8903a', '#c8502a', '#f0c040', '#a8602a', '#d87a2a'][k]); R.pset(x, y, c); R.pset(x + 1, y + (Math.sin(t * 5 + k) > 0 ? 1 : 0), c); R.pset(x, y + 1, mez(c, K, 0.3)); }
};

// ═══ 2 · LOS ONCE PÓSTERS (batalla 'campo' 'marcos', la pared del estudio de Atom): en «2000» se cuelga el primero con
//     el número grande abajo; los demás se cuelgan uno tras otro y el número sube de año en año hasta 2019; dentro de
//     cada póster, sus X-Men; en «same actors» se encienden, por turnos, los mismos personajes en varios pósters
//     (Lobezno, Magneto, Cíclope) con su aro y su saludo ═══
const OMC = { encuadre: 'campo', camara: 'marcos', doom: 0 };
const AÑOS = [2000, 2003, 2006, 2009, 2011, 2013, 2014, 2016, 2017, 2018, 2019];
const P2Q = [[EL.ciclope, EL.lobezno], [EL.rondador, EL.mistica], [EL.bestia, EL.magneto], [EL.lobezno], [EL.magneto, 'X'], [EL.lobezno], ['X', EL.magneto], [EL.mistica, EL.ciclope], [EL.lobezno, 'X'], [EL.deadpool], [EL.ciclope, EL.mistica]];
const A0 = ⟨6.10⟩, LLENO = ⟨7.40⟩, MISMOS = ⟨7.68⟩;
const nPost = (t) => (t < A0 ? 0 : Math.min(11, 1 + Math.floor(tramo(t, A0 + 0.25, LLENO) * 10.999)));
const turnos = [[EL.lobezno, MISMOS], [EL.magneto, MISMOS + 0.42], [EL.ciclope, MISMOS + 0.84]];
fx(A0, 'papel'); fx(A0 + 0.75, 'papel'); fx(MISMOS, 'brillo');
const p2 = (t) => {
  const n = nPost(t), G = T.batalla(R, t, { ...OMC, n });
  for (let i = 0; i < n; i++) { const xs = G.sitios[i];
    P2Q[i].forEach((d, j) => { const x = xs[Math.min(j, xs.length - 1)], dir = j ? -1 : 1, foco = turnos.find(([q, tt]) => q === d && t > tt && t < tt + 0.5);
      if (d === 'X') xavier(x, G.pies, t, { dir, sonrisa: true });
      else R.actor(d, x, G.pies, t, { dir, dedo: !!foco, sonrisa: !!foco });
      if (foco) aros(x + 7, G.pies - 16, (t - foco[1]) / 0.5, 3, 15, hex('#ffe070'), 2); }); }
  T.batallaDelante(R, t, { ...OMC, n });
  // la chincheta que destella al colgar cada uno
  for (let i = 0; i < n; i++) { const t0 = i === 0 ? A0 : A0 + 0.25 + (i / 10.999) * (LLENO - A0 - 0.25); if (t - t0 < 0.2) { const [x0, y0, x1] = G.marcos[i]; destello((x0 + x1) / 2, y0 + 1, 3, hex('#fff0a0')); } }
  if (n > 0) { const u = tramo(t, A0, A0 + 0.3); luz(160, 170, 40, hex('#fff0b0'), 0.35 * (1 - tramo(t, A0 + 0.3, A0 + 1.2)) + 0.12, 10); R.numero(String(AÑOS[n - 1]), 160, Math.round(lerp(184, 177, u)), { tam: 16, centro: true }); }
};

// ═══ 3 · LA TELE DE ATOM (wundagore 'cumbre' 'tele'): en la pantalla, el final del tráiler en planos que se cortan
//     (Doom en su luz verde, Thor entre rayos, la cabeza de un Centinela) y en «Cyclops» se queda en Cíclope, que levanta
//     el brazo y enciende el visor; la barra de progreso llega al final; en el mueble, el bol de palomitas ═══
const T1 = ⟨9.96⟩, T2 = ⟨10.90⟩, CIC = ⟨11.98⟩;
fx(T1, 'trueno'); fx(CIC, 'flash');
const PANT = [80, 30, 240, 130];
const p3 = (t) => {
  T.wundagore(R, t, { encuadre: 'cumbre', camara: 'tele' });
  const k = t < T1 ? 0 : t < T2 ? 1 : t < CIC ? 2 : 3, [x0, y0, x1, y1] = PANT;
  const fondos = [hx('#06140c', '#0e2a1a', '#1a4a2a', '#2a7a3e'), hx('#0a0e24', '#141a3e', '#232a5a', '#3a3a6a'), hx('#3a1a3a', '#8a3a4a', '#d8704a', '#f8b860'), hx('#2a1430', '#7a2a3e', '#d8603a', '#f8c070')][k];
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0) * 3, i = Math.floor(v); for (let x = x0; x <= x1; x++) R.pset(x, y, fondos[Math.min(3, i + (dz(x, y, v - i) ? 1 : 0))]); }
  R.recorte(PANT);
  if (k === 0) { // el castillo en silueta y la luz verde
    R.poligono([[80, 130], [80, 100], [96, 100], [96, 84], [104, 84], [104, 100], [196, 100], [196, 78], [206, 70], [216, 78], [216, 100], [240, 100], [240, 130]], hex('#061008'));
    luz(160, 92, 46, hex('#3ae88a'), 0.55, 40); }
  if (k === 1) { const f = Math.floor(t * 7) % 5 === 0; if (f) tinta(x0, y0, x1, y1, hex('#c8d0ff'), 0.25);
    let bx = 110 + (Math.floor(t * 3) % 3) * 40, by = 30; while (by < 100) { const nx = bx + (H(bx, by, Math.floor(t * 3)) - 0.5) * 16, ny = by + 8; R.linea(Math.round(bx), by, Math.round(nx), ny, hex('#fff6c0')); R.linea(Math.round(bx) + 1, by, Math.round(nx) + 1, ny, hex('#e8d870')); bx = nx; by = ny; } }
  if (k === 2) { // la cabeza de un Centinela a contraluz con la ranura que barre
    for (let y = 44; y <= 130; y++) for (let x = 104; x <= 216; x++) { const dx = (x - 160) / 46, dy = (y - 86) / 44; if (dx * dx + dy * dy * (dy < 0 ? 1 : 0.5) > 1 && y < 112) continue; if (y >= 112 && Math.abs(x - 160) > 46 + (y - 112) * 1.4) continue;
      R.pset(x, y, Math.abs(dx) > 0.86 ? hex('#c84a9a') : (x + y) % 9 === 0 ? hex('#4a2458') : y > 104 ? hex('#3a1a48') : hex('#5a2a6a')); }
    const sw = Math.sin(t * 5) * 10; R.rect(132, 84, 188, 87, hex('#2a0a1a')); R.rect(Math.round(148 + sw), 85, Math.round(172 + sw), 86, hex('#ff5aa8')); luz(160 + sw, 86, 30, hex('#ff3a8a'), 0.5, 8); }
  if (k === 3) { // Cíclope ante el humo
    for (let j = 0; j < 3; j++) { const sx = 100 + j * 50 + Math.sin(t + j) * 4; for (let y = 60; y < 130; y += 3) R.disco(Math.round(sx + Math.sin(y * 0.1 + t) * 4), y, 6 + j, hex('#4a2a3a')); } }
  R.recorte(null);
  const cara = { 0: EL.doom, 1: EL.thor, 3: EL.ciclope }[k];
  if (cara) { const dedo = k === 3 && t > CIC + 0.35, br = k === 1;
    AT.escalado(R, () => R.actor(cara, 4, 31, t, { dir: k === 0 ? -1 : 1, dedo, brazos: br, enfado: k !== 3, sonrisa: false, habla: k === 3 && t > CIC + 0.35 }), 24, 34, 124, 30, 3);
    if (k === 3) { const vis = tramo(t, CIC + 0.2, CIC + 0.6); if (vis > 0) { luz(162, 56, 40, hex('#ff3a3a'), 0.5 * vis, 10); destello(172, 56, Math.round(2 + 3 * vis), hex('#ff8a8a'), hex('#ffe0e0')); } } }
  // las líneas de barrido, el reflejo y la barra de progreso
  for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x++) R.pset(x, y, mez(R.pget(x, y), K, 0.16));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = (x - x0) + (y - y0) * 0.8; if (((d > 118 && d < 130) || (d > 138 && d < 141)) && dz(x, y, 0.3)) R.pset(x, y, mez(R.pget(x, y), BL, 0.25)); }
  const pr = lerp(0.86, 1, tramo(t, S3, CIC)); R.rect(86, 125, 234, 125, hex('#5a5a6a')); R.rect(86, 125, Math.round(86 + 148 * pr), 125, hex('#e83a3a')); R.disco(Math.round(86 + 148 * pr), 125, 1, BL);
  // el bol de palomitas en el mueble, con alguna que salta
  caja(250, 133, 274, 141, hex('#c8303a')); R.rect(251, 135, 273, 135, hex('#f2eee2')); R.rect(251, 138, 273, 138, hex('#f2eee2'));
  for (let i = 0; i < 12; i++) R.disco(252 + (i * 7) % 21, 131 - (i % 3), 2, i % 4 ? hex('#fff4d0') : hex('#f0d890'));
  { const u = (t * 0.9) % 1; if (u < 0.5) R.disco(262 + Math.round(u * 8), Math.round(130 - Math.sin(u * Math.PI * 2) * 7), 1, hex('#fff4d0')); }
};

// ═══ 4 · EL PATIO DE PRÁCTICAS DETRÁS DE LA MANSIÓN (fondo local, atardecer): el ala de ladrillo con sus ventanas y la
//     hiedra, el muro de piedra con seis latas, el roble, el banco y la carretilla; en «fires» Cíclope se toca el visor y
//     en «beams» el rayo rojo barre las latas, que saltan una a una; en «holds them back» suelta el visor y el rayo se
//     corta; un alumno aplaude junto al banco y en «red glasses» el visor brilla ═══
const PATIO = capaBuf(() => {
  degradado(0, 0, 319, 92, hx('#3a2a5a', '#5a3466', '#9a4a6a', '#d8785a', '#f8b87a'));
  R.disco(236, 84, 12, hex('#fff0c0')); R.disco(236, 84, 9, hex('#fff8e0'));
  // la arboleda lejana y el seto
  for (let x = 0; x < 320; x++) { const yc = Math.round(80 - 6 * Math.abs(Math.sin(x * 0.07)) - 4 * Math.abs(Math.sin(x * 0.19 + 1))); for (let y = yc; y < 104; y++) R.pset(x, y, y - yc < 2 ? hex('#4a5a3a') : H(x >> 1, y >> 1, 21) < 0.3 ? hex('#3a4a30') : hex('#2e3a28')); }
  // el ala de la mansión: tejado de pizarra, ladrillo, dos ventanas, la puerta de atrás, el bajante y la hiedra
  for (let y = 24; y < 36; y++) for (let x = 0; x < 98 - (y - 24); x++) R.pset(x, y, (x + (y % 4 < 2 ? 0 : 3)) % 6 === 0 || y % 4 === 3 ? hex('#2a2e3e') : hex('#4a5068'));
  R.rect(0, 35, 86, 36, hex('#c8b89a'));
  ladrillos(0, 37, 92, 132, hx('#7a4a3a', '#a85a40', '#c87a58', '#8a4434'), 4, 10, 3);
  for (const wx of [10, 40]) { caja(wx, 52, wx + 20, 84, hex('#ffd890')); R.rect(wx + 10, 53, wx + 10, 83, hex('#e8e0d0')); R.rect(wx + 1, 68, wx + 19, 68, hex('#e8e0d0'));
    R.rect(wx + 2, 54, wx + 8, 66, hex('#fff0b0')); R.rect(wx + 12, 70, wx + 18, 82, hex('#f0c870')); R.rect(wx - 2, 85, wx + 22, 87, hex('#c8b89a')); R.rect(wx - 2, 87, wx + 22, 87, hex('#8a7a60'));
    R.rect(wx + 1, 53, wx + 3, 83, hex('#8a2a2a')); R.rect(wx + 17, 53, wx + 19, 83, hex('#8a2a2a')); }
  caja(66, 98, 84, 132, hex('#5a3a22')); for (let y = 101; y < 131; y += 7) R.rect(68, y, 82, y, hex('#3a2414')); R.disco(80, 116, 1, hex('#e8b830')); R.rect(62, 132, 88, 134, hex('#a8a090'));
  R.rect(90, 37, 91, 132, hex('#3a3e48')); R.rect(89, 60, 92, 61, hex('#2a2e38')); R.rect(89, 100, 92, 101, hex('#2a2e38'));
  for (let k = 0; k < 160; k++) { const x = Math.round(2 + H(k, 1, 31) * 60 + Math.sin(k) * 3), y = Math.round(90 + H(k, 2, 31) * 44); if (x > 64 && y > 96) continue; R.pset(x, y, H(k, 3, 31) < 0.5 ? hex('#3a6a2a') : hex('#5a8a3a')); }
  // el muro de piedra con su albardilla
  for (let y = 104; y < 132; y++) for (let x = 93; x < 320; x++) { const fila = Math.floor((y - 104) / 7), off = fila % 2 ? 9 : 0, jx = (x + off) % 18 === 0, jy = (y - 104) % 7 === 6;
    R.pset(x, y, jx || jy ? hex('#5a564e') : H((x + off) / 18 | 0, fila, 32) < 0.3 ? hex('#8a8478') : H(x, y, 33) < 0.06 ? hex('#4a6a3a') : hex('#a8a090')); }
  R.rect(93, 101, 319, 104, hex('#c8c0b0')); R.rect(93, 104, 319, 104, hex('#6a665e')); for (let x = 96; x < 320; x += 13) R.pset(x, 102, hex('#8a8478'));
  // el roble detrás del muro
  R.rect(120, 40, 126, 101, hex('#4a3020')); R.rect(121, 40, 122, 101, hex('#6a4a30'));
  for (let k = 0; k < 26; k++) { const x = 123 + Math.round((H(k, 1, 34) - 0.5) * 70), y = 30 + Math.round(H(k, 2, 34) * 34); R.disco(x, y + 1, 9, hex('#2a4024')); R.disco(x, y, 8, H(k, 3, 34) < 0.4 ? hex('#3e5a2e') : hex('#4a6a34')); R.disco(x - 2, y - 3, 4, hex('#6a8a40')); }
  // el césped a franjas, el camino de grava, el macizo de flores y la manguera
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { const franja = Math.floor((x + (y - 132) * 1.6) / 22) % 2; let c = franja ? hex('#5a8a3a') : hex('#4a7a32'); if (H(x, y, 35) < 0.08) c = hex('#6a9a44'); if (H(x, y, 36) < 0.04) c = hex('#3a6228'); R.pset(x, y, c); }
  for (let y = 134; y < 180; y++) { const xc = 76 - (y - 134) * 0.9, w = 9 + (y - 134) * 0.35; for (let x = Math.round(xc - w); x <= xc + w; x++) R.pset(x, y, H(x, y, 37) < 0.25 ? hex('#a89878') : H(x, y, 38) < 0.1 ? hex('#7a6a50') : hex('#c8b898')); }
  for (let x = 94; x < 320; x++) { R.pset(x, 132, hex('#3a2a1a')); R.pset(x, 133, hex('#4a3420')); if (x % 5 === 0) { R.pset(x, 131, hex('#3a6a2a')); R.pset(x, 130, [hex('#e84a6a'), hex('#f8d040'), hex('#ffffff'), hex('#a85ad8')][(x / 5) % 4]); } }
  for (let k = 0; k < 3; k++) { for (let a = 0; a < 40; a++) { const p = a / 40 * Math.PI * 2; R.pset(Math.round(118 + Math.cos(p) * (6 - k * 1.6)), Math.round(170 + Math.sin(p) * (2.5 - k * 0.6)), hex('#3a8a4a')); } }
  // la carretilla y el banco
  caja(270, 150, 298, 158, hex('#8a3a2a')); R.rect(271, 151, 297, 151, hex('#b85a3a')); R.disco(274, 160, 3, K); R.disco(274, 160, 1, hex('#8a8e9a')); R.linea(296, 158, 306, 166, hex('#6a4a30')); R.linea(290, 158, 298, 166, hex('#6a4a30'));
  for (let k = 0; k < 6; k++) R.disco(276 + k * 4, 148, 2, hex('#6a8a3a'));
  R.rect(206, 140, 250, 141, hex('#4a3020')); R.rect(206, 146, 250, 148, hex('#8a5a34')); R.rect(206, 146, 250, 146, hex('#b07a48')); R.rect(208, 141, 209, 158, hex('#3a2a1a')); R.rect(247, 141, 248, 158, hex('#3a2a1a')); R.rect(206, 136, 250, 139, hex('#8a5a34')); R.rect(206, 136, 250, 136, hex('#b07a48'));
});
const LATAS = [160, 180, 200, 220, 240, 260].map((x, i) => ({ x, c: hex(['#c8303a', '#2a6ac8', '#3a9a4a', '#e8b830', '#c8303a', '#8a4ac8'][i]) }));
const DISPARA = ⟨13.46⟩, RAYO = ⟨13.80⟩, SUELTA = ⟨15.02⟩, GAFAS = ⟨15.96⟩;
const golpeLata = (i) => RAYO + 0.08 + i * 0.17;
fx(RAYO, 'zumbido'); fx(golpeLata(1), 'golpecito'); fx(golpeLata(4), 'golpecito'); fx(SUELTA + 0.2, 'palmada');
const p4 = (t) => {
  R.copiar(PATIO());
  nubes(t, [93, 0, 270, 76], [[20, 20, 34, 3], [150, 34, 26, 5], [240, 12, 40, 2], [90, 52, 22, 7]], hx('#8a4a6a', '#d8806a', '#f8c0a0'));
  for (let k = 0; k < 3; k++) { const u = (t * 0.06 + k * 0.3) % 1; pajaro(100 + u * 180, 40 + k * 6 + Math.sin(t + k) * 2, t, k, hex('#3a2a3a')); }
  // las ventanas: una cortina que se mueve y una luz que parpadea
  if (Math.sin(t * 0.9) > 0.2) R.rect(42, 54, 44, 66, hex('#8a2a2a'));
  // las latas en el muro (y las que vuelan)
  LATAS.forEach((L, i) => { const tg = golpeLata(i), u = (t - tg) / 0.8; let x = L.x, y = 94;
    if (u > 0) { if (u > 1) return; x = L.x + u * 34; y = 94 - 46 * u + 64 * u * u; if (y > 96) return; }
    const tumb = u > 0 && Math.floor(u * 10) % 2 === 1;
    if (tumb) { caja(x - 4, y + 2, x + 4, y + 7, hex('#c8ccd8')); R.rect(x - 1, y + 3, x + 1, y + 6, L.c); }
    else { caja(x - 3, y, x + 3, y + 8, hex('#c8ccd8')); R.rect(x - 2, y + 3, x + 2, y + 5, L.c); R.pset(x - 2, y + 1, BL); R.rect(x - 2, y, x + 2, y, hex('#8a8e9a')); }
    if (u > 0 && u < 0.25) destello(x, y + 4, 4, hex('#ffe08a')); });
  // Cíclope y el rayo
  const CX = 58, CS = 162, mano = t > DISPARA && t < SUELTA;
  sombra(CX + 7, CS, 8);
  const c = R.actor(EL.ciclope, CX, CS, t, { dir: 1, dedo: mano, sonrisa: t > GAFAS + 0.3, enfado: mano });
  const [hx0, hy0] = c.cabeza, vx = hx0 + 6, vy = hy0 + 5;
  if (t > RAYO && t < SUELTA) { const i = Math.min(5, Math.floor((t - RAYO) / 0.17)), L = LATAS[i], tx = L.x, ty = 98;
    luz(vx, vy, 10, hex('#ff5a5a'), 0.8); luz(tx, ty, 12, hex('#ff8a6a'), 0.7);
    for (let w = -2; w <= 2; w++) R.linea(vx, vy + w * 0.5, tx, ty + w, Math.abs(w) === 2 ? hex('#a81e28') : Math.abs(w) === 1 ? hex('#ff3a3a') : hex('#ffd0d0'));
    for (let k = 0; k < 6; k++) { const s = ((t * 3 + k / 6) % 1), px = lerp(vx, tx, s), py = lerp(vy, ty, s); R.pset(Math.round(px), Math.round(py) - 2, hex('#ffb0a0')); } }
  if (t > GAFAS && t < GAFAS + 0.6) destello(vx, vy, Math.round(2 + 3 * Math.sin((t - GAFAS) / 0.6 * Math.PI)), hex('#ff8a8a'));
  // el alumno que mira detrás del banco y aplaude
  const aplaude = t > SUELTA && t < SUELTA + 1.4;
  R.actor(EL.chicoHoy, 220, 150, t, { dir: -1, sorpresa: t > RAYO && t < SUELTA, sonrisa: t > SUELTA, brazos: aplaude && Math.floor(t * 8) % 2 === 0, dedo: aplaude && Math.floor(t * 8) % 2 === 1 });
  R.rect(206, 136, 250, 139, hex('#8a5a34')); R.rect(206, 136, 250, 136, hex('#b07a48')); R.rect(206, 140, 250, 141, hex('#4a3020'));
};

// ═══ 5 · EL VESTÍBULO DE LA MANSIÓN (fondo local): el futuro oscuro, en gris, con grietas, telarañas y cascotes; en
//     «2014» sube el año; en «alive again» Cíclope aparece en el rellano con un aro de luz, a color; en «rewritten» una
//     ola de color barre el vestíbulo de izquierda a derecha y lo deja como nuevo (la lámpara, los apliques, el reloj
//     que vuelve a andar); Lobezno, abajo, pasa de la sorpresa a la sonrisa y Cíclope baja la escalera ═══
const vestibulo = (ruina) => () => {
  const B = R.buf;
  // el techo artesonado y la cornisa
  for (let y = 0; y < 17; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = (x % 40 < 3 || y % 8 < 2) ? hex('#3a2416') : y % 8 < 3 ? hex('#7a4e2c') : hex('#5a3820');
  R.rect(0, 16, 319, 19, hex('#d8c8a8')); R.rect(0, 19, 319, 19, hex('#8a7a60')); for (let x = 2; x < 320; x += 5) R.rect(x, 17, x + 2, 18, hex('#f0e4c8'));
  // el papel pintado (y la pared lisa de la derecha, tranquila para Atom)
  for (let y = 20; y < 100; y++) for (let x = 0; x < 320; x++) { let c = hex('#d8c8a0'); if (x < 262) { const px = (x + (Math.floor(y / 12) % 2) * 8) % 16, py = y % 12; if (Math.abs(px - 8) + Math.abs(py - 6) < 3) c = hex('#c4b084'); else if (x % 16 === 0) c = hex('#ccbb92'); } else c = mez(hex('#e0d2b0'), hex('#c8b890'), (y - 20) / 80); B[y * 320 + x] = c; }
  R.rect(261, 20, 262, 99, hex('#b0a07a'));
  // el friso de cuarterones
  tablas(0, 100, 319, 149, hx('#3a2414', '#7a4a28', '#9a6a3a', '#5a3820'), 50, true, 41); R.rect(0, 99, 319, 101, hex('#5a3820')); R.rect(0, 99, 319, 99, hex('#a87a48'));
  for (let x0 = 4; x0 < 320; x0 += 50) { caja(x0, 106, x0 + 40, 142, hex('#8a5a30'), hex('#3a2414')); R.rect(x0 + 1, 107, x0 + 39, 107, hex('#b07a48')); }
  // el suelo de mármol en damero
  for (let y = 150; y < 180; y++) { const d = y - 144, sc = 5 + d * 0.8, v = Math.floor(Math.log(d) * 5); for (let x = 0; x < 320; x++) { const u = Math.floor((x - 160) / sc + 200), neg = (u + v) % 2 === 0; let c = neg ? hex('#2e2a34') : hex('#e8e2d6'); if (!neg && H(x >> 2, y >> 1, 42) < 0.15) c = hex('#d0c8bc'); if (neg && H(x >> 1, y, 43) < 0.08) c = hex('#4a4450'); B[y * 320 + x] = c; } }
  R.rect(0, 150, 319, 150, hex('#3a2414'));
  // la ventana en arco del rellano
  for (let y = 22; y < 78; y++) for (let x = 128; x <= 192; x++) { const ar = y < 52 ? Math.hypot(x - 160, (y - 52) * 1.1) : Math.abs(x - 160); if (ar > 32) continue; let c;
    if (ar > 29) c = hex('#e8dcc0'); else if (Math.abs(x - 160) < 1 || y === 50 || Math.abs(x - 144) < 1 || Math.abs(x - 176) < 1) c = hex('#f0e8d8');
    else c = ruina ? (y < 50 ? hex('#3a1a1a') : hex('#5a2a1e')) : y < 40 ? hex('#7a6aa8') : y < 56 ? hex('#d8889a') : hex('#f8c890');
    B[y * 320 + x] = c; }
  for (let x = 130; x < 191; x++) { const yt = 66 + Math.round(4 * Math.abs(Math.sin(x * 0.2))); for (let y = yt; y < 77; y++) if (Math.abs(x - 160) < 30) B[y * 320 + x] = ruina ? hex('#1a0e0e') : hex('#3a4a2e'); }
  // la escalera: peldaños con su alfombra roja y varillas de latón
  for (let k = 0; k < 12; k++) { const yb = Math.round(150 - k * 5.67), yt = Math.round(150 - (k + 1) * 5.67), xl = Math.round(lerp(112, 126, k / 12)), xr = Math.round(lerp(208, 194, k / 12));
    for (let y = yt; y < yb; y++) for (let x = xl; x <= xr; x++) { const huella = y - yt < 2, alf = Math.abs(x - 160) < 16; let c = alf ? (huella ? hex('#b83a3a') : hex('#7a1e22')) : huella ? hex('#a87a48') : hex('#5a3820'); if (alf && Math.abs(x - 160) === 15) c = hex('#e8b830'); if (y === yt + 2 && alf) c = hex('#e8c860'); B[y * 320 + x] = c; } }
  R.rect(120, 76, 200, 82, hex('#7a4e2c')); R.rect(120, 76, 200, 76, hex('#a87a48')); for (let x = 122; x < 200; x += 4) R.rect(x, 66, x + 1, 75, hex('#5a3820')); R.rect(118, 64, 202, 66, hex('#4a2c18'));
  // los pasamanos y los balaustres
  for (const s of [-1, 1]) { const xb = 160 + s * 50, xt = 160 + s * 36;
    for (let k = 0; k <= 26; k++) { const u = k / 26, x = Math.round(lerp(xb, xt, u)), y0 = Math.round(lerp(150, 82, u)); if (ruina && k % 7 === 3) continue; R.rect(x, y0 - 20, x, y0, hex('#e8dcc0')); R.pset(x, y0 - 12, hex('#b0a080')); }
    R.linea(xb, 128, xt, 60, hex('#4a2c18')); R.linea(xb, 127, xt, 59, hex('#7a4e2c')); R.linea(xb, 129, xt, 61, hex('#2a1810'));
    caja(xb - 4, 120, xb + 4, 150, hex('#7a4e2c')); R.rect(xb - 3, 121, xb - 2, 149, hex('#a87a48')); R.disco(xb, 117, 3, hex('#7a4e2c')); }
  // la puerta de la izquierda, el cuadro, la consola con el jarrón
  caja(18, 52, 58, 150, hex('#6a4022')); for (const yy of [58, 104]) { caja(22, yy, 36, yy + 38, hex('#5a3418')); caja(40, yy, 54, yy + 38, hex('#5a3418')); } R.disco(37, 104, 1, hex('#e8b830')); R.disco(40, 104, 1, hex('#e8b830')); R.rect(16, 50, 60, 52, hex('#a87a48'));
  caja(70, 32, 104, 62, hex('#e8b830')); R.rect(72, 34, 102, 60, hex('#8ab0d0')); R.rect(72, 48, 102, 60, hex('#5a8a3a')); R.poligono([[72, 48], [84, 38], [94, 48]], hex('#6a7a9a')); R.disco(96, 40, 3, hex('#fff0c0'));
  caja(68, 116, 106, 120, hex('#7a4e2c')); R.rect(72, 120, 73, 150, hex('#5a3820')); R.rect(101, 120, 102, 150, hex('#5a3820'));
  caja(82, 104, 92, 116, hex('#3a6aa8')); for (let k = 0; k < 7; k++) R.disco(80 + k * 2, 100 + (k % 2) * 2, 2, ruina ? hex('#5a4a3a') : [hex('#e84a6a'), hex('#f8e8f0'), hex('#f8d040')][k % 3]);
  // el reloj de pie, el sillón, el perchero, la palmera
  caja(232, 68, 248, 150, hex('#6a3a1e')); R.rect(233, 69, 234, 149, hex('#9a5a30')); R.disco(240, 77, 6, hex('#2a1810')); R.disco(240, 77, 5, hex('#f2eee2')); caja(235, 94, 245, 130, hex('#2a1810')); R.rect(230, 66, 250, 68, hex('#4a2814'));
  caja(264, 118, 298, 150, hex('#8a2a2e')); R.rect(266, 120, 296, 126, hex('#a83a3e')); caja(268, 132, 294, 142, hex('#9a3236')); R.rect(264, 150, 267, 152, K); R.rect(295, 150, 298, 152, K);
  R.rect(306, 80, 307, 150, hex('#4a2c18')); for (const d of [-4, 4]) R.linea(306, 82, 306 + d, 86, hex('#4a2c18')); R.rect(302, 84, 310, 98, hex('#2a3a5a'));
  // en ruinas: grietas, telarañas, cascotes, el cuadro torcido y el polvo; y todo en gris azulado
  if (ruina) {
    for (let k = 0; k < 9; k++) { let x = 10 + H(k, 1, 44) * 300, y = 22 + H(k, 2, 44) * 70; for (let s = 0; s < 14; s++) { const nx = x + (H(k, s, 45) - 0.5) * 8, ny = y + 3 + H(k, s, 46) * 4; R.linea(Math.round(x), Math.round(y), Math.round(nx), Math.round(ny), hex('#4a3a2a')); x = nx; y = ny; } }
    for (const [cx, cy, s] of [[0, 20, 1], [319, 20, -1], [128, 22, 1]]) for (let k = 0; k < 5; k++) { R.linea(cx, cy, cx + s * (24 - k * 3), cy + k * 5, hex('#e8e4dc')); R.linea(cx + s * 4 * k, cy, cx + s * 2 * k, cy + 16, hex('#c8c4bc')); }
    for (let k = 0; k < 40; k++) { const x = Math.round(H(k, 5, 47) * 320), y = Math.round(150 + H(k, 6, 47) * 28); R.disco(x, y, 1 + Math.round(H(k, 7, 47) * 3), H(k, 8, 47) < 0.5 ? hex('#8a8478') : hex('#6a645c')); }
    for (let k = 0; k < 10; k++) { const x = Math.round(130 + H(k, 5, 48) * 60), y = Math.round(90 + H(k, 6, 48) * 56); R.disco(x, y, 1 + (k % 2), hex('#8a8478')); }
    for (let k = 0; k < 400; k++) R.pset(Math.round(H(k, 9, 49) * 320), Math.round(20 + H(k, 10, 49) * 130), hex('#8a8478'));
    const Bf = R.buf; for (let i = 0; i < 320 * 180; i++) { const c = Bf[i], l = (0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255)) * 0.8; Bf[i] = (0xff000000 | (Math.round(l * 0.62 + 26) << 16) | (Math.round(l * 0.55 + 20) << 8) | Math.round(l * 0.5 + 16)) >>> 0; }
  }
};
const VCOLOR = capaBuf(vestibulo(false)), VGRIS = capaBuf(vestibulo(true));
const AÑO14 = ⟨18.28⟩, VIVO = ⟨19.60⟩, REESC = ⟨20.82⟩, BAJA = ⟨22.40⟩;
fx(VIVO, 'brillo'); fx(REESC, 'whoosh'); fx(BAJA, 'pasos');
const p5 = (t) => {
  R.copiar(VCOLOR());
  // lo vivo del vestíbulo a color: la lámpara con sus velas, los apliques, el péndulo y las motas en la luz de la ventana
  const bril = 0.85 + 0.15 * Math.sin(t * 7);
  for (const [x, y] of [[62, 78], [220, 78]]) { R.rect(x - 1, y, x + 1, y + 6, hex('#a87a30')); R.rect(x - 1, y - 3, x + 1, y - 1, hex('#fff6d0')); luz(x, y - 2, 14, hex('#ffe8a0'), 0.55 * bril); }
  R.linea(214, 19, 214, 27, hex('#4a3a2a')); caja(204, 27, 224, 31, hex('#c8a040')); for (let k = 0; k < 5; k++) { const x = 205 + k * 5; R.rect(x, 24, x, 26, hex('#fff6d0')); R.pset(x, 23, hex('#ffd870')); R.pset(x, 32 + (k % 2), hex('#d8f0ff')); } luz(214, 26, 26, hex('#ffe8a0'), 0.5 * bril);
  { const a = Math.sin(t * 2.6) * 0.35; R.linea(240, 96, Math.round(240 + Math.sin(a) * 24), Math.round(96 + Math.cos(a) * 24), hex('#c8a040')); R.disco(Math.round(240 + Math.sin(a) * 26), Math.round(96 + Math.cos(a) * 26), 3, hex('#e8c040')); }
  { const a1 = t * 0.5, a2 = t * 6; R.linea(240, 77, Math.round(240 + Math.sin(a1) * 3), Math.round(77 - Math.cos(a1) * 3), K); R.linea(240, 77, Math.round(240 + Math.sin(a2) * 4), Math.round(77 - Math.cos(a2) * 4), K); }
  for (let k = 0; k < 14; k++) { const x = 132 + ((H(k, 1, 50) * 56 + t * 2) % 56), y = 30 + ((H(k, 2, 50) * 110 + t * (2 + k % 3)) % 110); R.pset(Math.round(x), Math.round(y), hex('#fff4d0')); }
  // la ola de color: a la derecha del frente, el vestíbulo en ruinas
  const u = ease(tramo(t, REESC, REESC + 1.3)), fr = Math.round(lerp(-8, 330, u)), G = VGRIS(), B = R.buf;
  if (fr < 320) { for (let y = 0; y < 180; y++) { const f = fr + Math.round(Math.sin(y * 0.15 + t * 8) * 3); for (let x = Math.max(0, f); x < 320; x++) B[y * 320 + x] = G[y * 320 + x]; for (let d = -2; d <= 1; d++) { const x = f + d; if (x >= 0 && x < 320 && u > 0) R.pset(x, y, mez(R.pget(x, y), hex('#fff0b0'), d === 0 ? 0.9 : 0.5)); } } }
  if (u > 0 && u < 1) for (let k = 0; k < 10; k++) destello(fr + Math.sin(k * 3 + t * 6) * 4, (k * 19 + t * 40) % 180, 2, hex('#ffe08a'));
  // el año
  const ua = tramo(t, AÑO14, AÑO14 + 0.4) * (1 - tramo(t, VIVO - 0.2, VIVO + 0.3));
  if (ua > 0) { luz(160, 120, 40, hex('#d8e0ff'), 0.4 * ua, 14); R.numero('2014', 160, Math.round(lerp(132, 126, ua)), { tam: 16, centro: true }); }
  // Cíclope: aparece en el rellano y baja la escalera
  if (t > VIVO) { const b = tramo(t, BAJA, BAJA + 1.8), cs = Math.round(lerp(80, 150, b)), cx = 153;
    if (t < VIVO + 0.8) { luz(cx + 7, 66, 26, hex('#fff4d0'), 0.7 * (1 - tramo(t, VIVO, VIVO + 0.8))); aros(cx + 7, 66, tramo(t, VIVO, VIVO + 0.8), 4, 26, BL, 2); }
    R.actor(EL.ciclope, cx, cs, t, { dir: -1, anda: b > 0 && b < 1, sonrisa: t > VIVO + 0.6 }); }
  // Lobezno, abajo a la izquierda: de la sorpresa a la sonrisa
  const lw = tramo(t, BAJA + 0.4, BAJA + 1.4), lx = Math.round(lerp(40, 70, lw));
  sombra(lx + 7, 172, 7, 0.25);
  R.actor(EL.lobezno, lx, 172, t, { dir: 1, anda: lw > 0 && lw < 1, sorpresa: t > VIVO && t < BAJA, sonrisa: t > BAJA, garras: false });
  if (lx + 15 > fr) grisR(Math.max(lx, fr), 140, lx + 16, 173);
};

// ═══ 6 · LA MANSIÓN AL ATARDECER (vacio 'mansion' general, luz de tarde): Cíclope llega corriendo por el camino; los
//     héroes llegan por los dos lados y forman un círculo a su alrededor, de cara afuera; pasa por el césped la sombra
//     enorme de un Centinela y todos levantan la vista; en «to me» Cíclope alza el brazo y en «X-Men» grita con los dos
//     puños arriba y el visor encendido; el círculo levanta los puños con él ═══
const OM6 = { encuadre: 'mansion', camara: 'general', luz: 'tarde' };
const CIRC = [EL.steve, EL.thor, EL.sam, EL.reed, EL.cosa, EL.mistica, EL.bestia, EL.rondador];
const SOMB = ⟨25.90⟩, AMI = ⟨27.18⟩, GRITO = ⟨28.28⟩;
fx(S6 + 0.2, 'pasos'); fx(SOMB, 'rafaga'); fx(GRITO, 'flash');
const p6 = (t) => {
  T.vacio(R, t, OM6);
  // la sombra del Centinela que cruza el jardín (por detrás de la gente)
  const us = tramo(t, SOMB, SOMB + 1.8);
  if (us > 0 && us < 1) { const cx = lerp(420, -100, us); for (let y = 118; y < 180; y++) for (let x = Math.max(0, Math.round(cx - 110)); x <= Math.min(319, cx + 110); x++) { const d = Math.hypot((x - cx) / 110, (y - 150) / 30); const brazo = Math.abs(y - 136 + (x - cx) * 0.2) < 5 && x > cx && x < cx + 150; if ((d < 1 || brazo) && dz(x, y, 0.62)) R.pset(x, y, mez(R.pget(x, y), hex('#1a1028'), 0.55)); } }
  const C0 = [110, 170], ALAS = [-76, 76, -58, 58, -40, 40, -22, 22], llega = (k) => S6 + 0.5 + k * 0.3;
  const gente = CIRC.map((d, k) => { const off = ALAS[k], xf = C0[0] + off - 7, yf = 150 + Math.round(Math.abs(off) / 76 * 10), izq = off < 0, x0 = izq ? -30 : 340;
    const u = tramo(t, llega(k), llega(k) + 1.1); return { d, k, x: Math.round(lerp(x0, xf, u)), s: yf, u, fuera: izq ? 1 : -1, izq }; });
  const uc = tramo(t, S6, S6 + 0.9), cic = { cyc: true, x: Math.round(lerp(-20, C0[0] - 7, uc)), s: C0[1], u: uc };
  const todos = [...gente, cic].sort((p, q) => p.s - q.s);
  const mira = us > 0.15 && us < 0.85;
  for (const p of todos) {
    if (p.cyc) { sombra(p.x + 7, p.s, 7, 0.3); const c = R.actor(EL.ciclope, p.x, p.s, t, { dir: 1, anda: p.u < 1, dedo: t > AMI && t < GRITO, brazos: t >= GRITO && t < GRITO + 1.0, habla: t > GRITO - 0.1 && t < GRITO + 0.8, sorpresa: mira && t < AMI });
      if (t > GRITO - 0.1 && t < GRITO + 0.9) { const [hx0, hy0] = c.cabeza; luz(hx0 + 2, hy0 + 5, 18, hex('#ff3a3a'), 0.6, 8); R.rect(hx0 - 4, hy0 + 5, hx0 + 6, hy0 + 5, hex('#ffd0d0'));
        const g = (t - GRITO) * 1.6; for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { const rr = 9 + r * 5 + (g % 1) * 4; for (let a = -0.6; a <= 0.6; a += 0.15) R.pset(Math.round(hx0 + 2 + s * Math.cos(a) * rr), Math.round(hy0 + 6 + Math.sin(a) * rr), hex('#fff0c0')); } }
      continue; }
    if (p.u <= 0) continue; if (p.u >= 1) sombra(p.x + 7, p.s, 7, 0.25);
    R.actor(p.d, p.x, p.s, t, { dir: p.u < 1 ? (p.izq ? 1 : -1) : p.fuera, anda: p.u < 1, sorpresa: mira, brazos: t > GRITO + 0.15 && t < GRITO + 1.1, sonrisa: t > GRITO + 1.1 }); }
};

// ═══ 7 · CEREBRO (fondo local): la gran esfera de paneles de acero con sus anillos de luz, la pasarela y la consola;
//     Xavier avanza en su silla hasta el centro («At the center»); en «Professor Charles Xavier» el casco sube de la
//     consola a su cabeza; en «Xavier» la esfera se enciende y se llena de puntitos (las mentes: blancas y rojas) que se
//     extienden desde él como una ola; en «Patrick Stewart's» sonríe ═══
const CEREBRO = capaBuf(() => {
  const B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = x - 160, dy = (y - 92) / 0.74, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + Math.PI, ring = Math.floor(d / 22), fr = d / 22 - ring;
    const sv = a / (Math.PI / 12) + (ring % 2) * 0.5, seg = Math.floor(sv), fs = sv - seg, sh = Math.max(0.25, 1 - d / 230);
    let c = (seg + ring) % 2 ? hex('#41507a') : hex('#3a4870'); if (fr < 0.07 || fs < 0.04) c = hex('#141a2c'); else if (fr < 0.14) c = hex('#6a7aa8'); else if (fr > 0.9) c = hex('#2a3454');
    if (ring % 2 === 0 && ring > 0 && Math.abs(fr - 0.5) < 0.05 && (a * 30) % 1 < 0.35) c = hex('#6ad8ff');
    if (fr > 0.2 && fr < 0.8 && fs > 0.45 && fs < 0.55 && (Math.round(d) % 4 === 0)) c = mez(c, BL, 0.25);
    B[y * 320 + x] = mez(c, hex('#04060e'), 1 - sh); }
  // el hueco de abajo (el vacío bajo la pasarela) más oscuro
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = mez(B[y * 320 + x], hex('#04060e'), 0.35);
  // la pasarela de rejilla, con sus barandillas y pilotos
  for (let y = 128; y < 180; y++) { const u = (y - 128) / 52, xl = Math.round(lerp(146, 118, u)), xr = Math.round(lerp(174, 202, u)); for (let x = xl; x <= xr; x++) { let c = ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0) ? hex('#2a3248') : hex('#5a6888'); if (x === xl || x === xr) c = hex('#8a9ac0'); B[y * 320 + x] = c; } }
  for (const s of [-1, 1]) { R.linea(160 + s * 14, 118, 160 + s * 42, 168, hex('#a8b8d8')); R.linea(160 + s * 14, 119, 160 + s * 42, 169, hex('#3a4460')); for (let k = 0; k < 6; k++) { const u = k / 5, x = Math.round(lerp(160 + s * 14, 160 + s * 42, u)), y = Math.round(lerp(118, 168, u)); R.rect(x, y, x, y + Math.round(8 + u * 6), hex('#8a9ac0')); } }
  // la plataforma redonda y la consola
  for (let y = 118; y < 140; y++) for (let x = 120; x < 200; x++) { const d = Math.hypot((x - 160) / 34, (y - 130) / 9); if (d < 1) B[y * 320 + x] = d > 0.9 ? hex('#a8b8d8') : d > 0.6 ? hex('#4a5878') : hex('#5a6a90'); }
  caja(156, 112, 178, 126, hex('#4a5878')); R.rect(158, 114, 176, 118, hex('#2a8ab0')); R.rect(159, 115, 175, 115, hex('#8ae8ff')); R.rect(157, 126, 177, 128, hex('#2a3248'));
});
const CENTRO = ⟨29.82⟩, CASCO = ⟨31.56⟩, MENTES = ⟨32.48⟩, STEW = ⟨33.58⟩;
fx(CASCO, 'interruptor'); fx(MENTES, 'zumbido'); fx(STEW + 0.1, 'brillo');
const casco = (x, y, br) => { R.rect(x - 5, y - 1, x + 5, y + 3, K); R.rect(x - 4, y, x + 4, y + 2, hex('#a8b0c8')); R.rect(x - 3, y - 2, x + 3, y - 1, K); R.rect(x - 2, y - 1, x + 2, y - 1, hex('#d8e0f0')); R.pset(x - 3, y, BL); if (br > 0) luz(x, y, 10, hex('#8ae8ff'), 0.6 * br); };
const p7 = (t) => {
  R.copiar(CEREBRO());
  const on = tramo(t, MENTES, MENTES + 0.6), ola = (t - MENTES) * 150;
  // los anillos de luz laten; con la esfera encendida, todo se aclara
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2 + t * 0.4, r = 44 + (k % 3) * 44, x = Math.round(160 + Math.cos(a) * r), y = Math.round(92 + Math.sin(a) * r * 0.74); if (!zonaAtom(x, y) && !(y < 22 && x < 174)) R.pset(x, y, Math.sin(t * 5 + k) > 0 ? hex('#bff8ff') : hex('#6ad8ff')); }
  if (on > 0) tinta(0, 0, 319, 179, hex('#2a4a8a'), 0.12 * on);
  // las mentes: puntitos blancos (humanos) y rojos (mutantes) que salen como una ola desde Xavier
  if (t > MENTES) for (let i = 0; i < 230; i++) { const a = H(i, 1, 51) * Math.PI * 2, r = 30 + H(i, 2, 51) * 190; if (r > ola) continue; const x = Math.round(160 + Math.cos(a) * r), y = Math.round(92 + Math.sin(a) * r * 0.74);
    if (x < 0 || x > 319 || y < 0 || y > 118 || zonaAtom(x, y) || (y < 22 && x > 16 && x < 174)) continue; const roja = H(i, 3, 51) < 0.3, tw = Math.sin(t * (2 + H(i, 4, 51) * 4) + i) > -0.3;
    R.pset(x, y, roja ? (tw ? hex('#ff5a5a') : hex('#a82a3a')) : (tw ? BL : hex('#8aa8d8'))); if (r > ola - 8) destello(x, y, 2, hex('#d8f4ff')); }
  // Xavier llega al centro
  const u = ease(tramo(t, S7 + 0.1, CENTRO + 1.4)), xs = Math.round(lerp(150, 136, u)), ss = Math.round(lerp(182, 132, u));
  sombra(xs + 8, ss, 8, 0.3);
  const xv = xavier(xs, ss, t, { dir: 1, sonrisa: t > STEW, dedo: t > MENTES - 0.2 && t < STEW + 1.2 });
  const uc = ease(tramo(t, CASCO, CASCO + 0.5)), [hx0, hy0] = xv.cabeza;
  casco(Math.round(lerp(167, hx0, uc)), Math.round(lerp(110, hy0 + 1, uc)), on);
  R.linea(168, 112, Math.round(lerp(168, hx0 + 4, uc)), Math.round(lerp(110, hy0 + 2, uc)), hex('#2a3248'));
  if (t > MENTES) { const v = ((t - MENTES) * 0.8) % 1; aros(hx0, hy0, v, 6, 60, hex('#8ae8ff'), 3, 0.74); luz(hx0, hy0, 20, hex('#bff8ff'), 0.4 * on); }
};

// ═══ 8 · EL AULA (escuela 'aula' general): Xavier entra en su silla por la derecha («telepath») y se para ante la
//     pizarra; sonríe en «school»; dos alumnos, uno de piel azul y otro no, están de espaldas el uno al otro; en
//     «believed» Xavier los mira y les señala; en «humans and mutants» se vuelven y en «live together» chocan la mano,
//     con un corazón encima ═══
const ENTRA8 = ⟨36.08⟩, ESC8 = ⟨37.32⟩, CREE8 = ⟨39.50⟩, JUNT8 = ⟨41.56⟩;
fx(ENTRA8, 'brillo'); fx(JUNT8, 'palmada');
const p8 = (t) => {
  T.escuela(R, t, { encuadre: 'aula', camara: 'general' });
  const u = ease(tramo(t, S8 + 0.1, ESC8 - 0.1)), xx = Math.round(lerp(212, 170, u));
  const vuelve = t > CREE8 + 0.6, junta = tramo(t, JUNT8 - 0.6, JUNT8);
  sombra(110, 152, 7, 0.25); sombra(140, 152, 7, 0.25);
  R.actor(EL.chicoHoy, 103 + Math.round(junta * 4), 152, t, { dir: vuelve ? 1 : -1, triste: !vuelve, sonrisa: vuelve, dedo: t > JUNT8 - 0.05 && t < JUNT8 + 0.7, anda: junta > 0 && junta < 1 });
  R.actor(EL.chicaHoy, 133 - Math.round(junta * 4), 152, t, { dir: vuelve ? -1 : 1, triste: !vuelve, sonrisa: vuelve, dedo: t > JUNT8 - 0.05 && t < JUNT8 + 0.7, anda: junta > 0 && junta < 1, pal: { S: hex('#4a7ad8'), s: hex('#2a4a98') } });
  if (t > JUNT8 && t < JUNT8 + 1.4) { const v = tramo(t, JUNT8, JUNT8 + 0.4); destello(126, 124, 3, hex('#fff0a0')); bocadillo(126, Math.round(lerp(122, 112, v)), 'corazon', hex('#e84a6a')); }
  sombra(xx + 8, 150, 8, 0.25);
  const xv = xavier(xx, 150, t, { dir: -1, sonrisa: t > ESC8, dedo: t > CREE8 && t < JUNT8 - 0.3 });
  if (t > ENTRA8 && t < ENTRA8 + 1.2) aros(xv.cabeza[0], xv.cabeza[1] + 2, (t - ENTRA8) / 1.2, 4, 22, hex('#bfe8ff'), 2);
  T.escuelaDelante(R, t, { encuadre: 'aula', camara: 'general' });
};

// ═══ 9 · LA PARADA DEL AUTOBÚS AL ANOCHECER (fondo local, Nueva York): edificios de ladrillo y de piedra con ventanas
//     que se encienden, la escalera de incendios, la farola, la boca de riego, la marquesina con su banco y su caja de
//     luz; en «although he isn't» el operario gira la llave y el póster viejo sube y deja paso al de noviembre (la
//     silueta calva sobre la silla de ruedas, con el «12 18»); pasan una pareja y un taxi; en «posters» la caja se
//     enciende y una chica se para, lo señala y le hace una foto con flash ═══
const CALLE = capaBuf(() => {
  degradado(0, 0, 319, 96, hx('#141a44', '#20245a', '#3a2e6e', '#6a3a78', '#b8607a', '#e88a6a'));
  for (let k = 0; k < 30; k++) { const x = Math.round(H(k, 1, 61) * 320), y = Math.round(H(k, 2, 61) * 40); if (!zonaAtom(x, y) && !(y < 22 && x < 174)) R.pset(x, y, hex('#d8d8f0')); }
  // el perfil lejano de la ciudad, en la bruma
  for (let k = 0; k < 14; k++) { const x0 = 100 + k * 9, hgt = 30 + H(k, 3, 62) * 40, w = 7 + Math.round(H(k, 4, 62) * 6); R.rect(x0, Math.round(100 - hgt), x0 + w, 110, hex('#3a3866')); for (let y = Math.round(104 - hgt); y < 108; y += 4) for (let x = x0 + 2; x < x0 + w - 1; x += 3) if (H(x, y, 63) < 0.4) R.pset(x, y, hex('#f8d890')); }
  // el edificio de ladrillo de la izquierda con la escalera de incendios y el depósito de agua
  ladrillos(0, 26, 104, 128, hx('#5a2a24', '#8a3e30', '#a85a44', '#6a3028'), 4, 9, 64); R.rect(0, 24, 104, 27, hex('#c8b89a')); R.rect(0, 27, 104, 27, hex('#6a5a48'));
  for (let fl = 0; fl < 4; fl++) for (let c = 0; c < 4; c++) { const x = 6 + c * 25, y = 32 + fl * 24; caja(x, y, x + 12, y + 16, hex('#2a2440')); R.rect(x - 1, y + 17, x + 13, y + 18, hex('#c8b89a')); R.rect(x - 1, y - 2, x + 13, y - 1, hex('#6a3028')); }
  for (let fl = 0; fl < 4; fl++) { const y = 48 + fl * 24; R.rect(30, y, 74, y, hex('#2a2a32')); for (let x = 30; x <= 74; x += 3) R.rect(x, y - 6, x, y, hex('#2a2a32')); R.rect(30, y - 6, 74, y - 6, hex('#2a2a32')); if (fl < 3) R.linea(fl % 2 ? 34 : 70, y, fl % 2 ? 70 : 34, y + 24, hex('#2a2a32')); }
  // el edificio de piedra de la derecha
  for (let y = 48; y < 128; y++) for (let x = 214; x < 320; x++) R.pset(x, y, (y - 48) % 8 === 7 ? hex('#6a6478') : H(x >> 3, y >> 3, 65) < 0.2 ? hex('#8a849a') : hex('#9a94a8'));
  R.rect(212, 44, 319, 48, hex('#c8c0d0')); R.rect(212, 48, 319, 48, hex('#5a546a'));
  for (let fl = 0; fl < 3; fl++) for (let c = 0; c < 4; c++) { const x = 222 + c * 25, y = 56 + fl * 24; caja(x, y, x + 13, y + 17, hex('#2a2440')); R.rect(x + 6, y + 1, x + 6, y + 16, hex('#6a6478')); }
  // la acera, el bordillo y la calle
  for (let y = 128; y < 152; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y - 128) % 8 === 7 || (x + ((y - 128) >> 3) * 12) % 24 === 0 ? hex('#6a6674') : H(x >> 2, y >> 2, 66) < 0.12 ? hex('#8a8494') : hex('#9a96a6'));
  R.rect(0, 151, 319, 153, hex('#c8c4d0')); R.rect(0, 154, 319, 154, hex('#4a4656'));
  for (let y = 155; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x, y, 67) < 0.06 ? hex('#4a4a5a') : hex('#34343e'));
  for (let x = 0; x < 320; x += 24) R.rect(x, 168, x + 12, 169, hex('#e8d84a'));
  R.disco(60, 174, 5, hex('#2a2a32')); R.disco(60, 174, 4, hex('#4a4a54')); for (let a = 0; a < 4; a++) R.linea(57, 172 + a * 2, 63, 172 + a * 2, hex('#2a2a32'));
  // la farola, la boca de riego y la papelera
  R.rect(120, 52, 121, 150, hex('#2a3a2a')); R.rect(117, 48, 124, 52, hex('#2a3a2a')); R.rect(118, 52, 123, 54, hex('#fff4c0'));
  caja(108, 138, 114, 150, hex('#c8303a')); R.rect(107, 142, 115, 143, hex('#c8303a')); R.pset(109, 139, hex('#e8606a'));
  caja(282, 132, 296, 150, hex('#3a5a3a')); for (let y = 134; y < 150; y += 3) R.rect(283, y, 295, y, hex('#2a4a2a'));
  // la marquesina: el techo, los postes, los cristales y el banco
  R.rect(138, 56, 270, 60, hex('#3a3e4a')); R.rect(138, 56, 270, 56, hex('#8a8e9a')); R.rect(141, 60, 143, 150, hex('#4a4e5a')); R.rect(265, 60, 267, 150, hex('#4a4e5a'));
  for (let y = 61; y < 140; y++) for (let x = 144; x < 205; x++) R.pset(x, y, mez(R.pget(x, y), hex('#a8c8e8'), (x + y) % 23 < 2 ? 0.45 : 0.18));
  R.rect(144, 104, 204, 104, hex('#6a6e7a')); R.rect(156, 130, 200, 133, hex('#6a6e7a')); R.rect(158, 133, 159, 150, hex('#4a4e5a')); R.rect(197, 133, 198, 150, hex('#4a4e5a'));
  caja(206, 62, 260, 134, hex('#2a2e3a')); R.rect(259, 100, 264, 108, hex('#4a4e5a')); R.disco(262, 104, 1, hex('#e8b830'));
});
const LLAVE = ⟨43.18⟩, CAMBIA = ⟨43.42⟩, LUZ9 = ⟨47.34⟩;
fx(LLAVE, 'interruptor'); fx(⟨44.40⟩, 'coche'); fx(LUZ9, 'brillo'); fx(LUZ9 + 0.55, 'flash');
const posterXavier = (x0, y0, x1, y1, on) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = (y - y0) / (y1 - y0); let c = mez(hex('#2a1a4a'), hex('#5a2a6a'), v); if (H(x, y, 68) < 0.03) c = hex('#c8b8f0'); R.pset(x, y, mez(c, hex('#8a6ac8'), on * 0.25)); }
  const cx = Math.round((x0 + x1) / 2), cy = y0 + 22;
  for (let y = cy - 10; y <= cy + 34; y++) for (let x = cx - 18; x <= cx + 18; x++) { const cab = Math.hypot((x - cx) / 8, (y - cy) / 9.5) < 1 || (y > cy + 6 && y < cy + 11 && x > cx + 5 && x < cx + 9), hom = y > cy + 10 && Math.abs(x - cx) < 6 + (y - cy - 10) * 0.9 && y < cy + 26;
    if (cab || hom) R.pset(x, y, hex('#0e0818')); }
  for (let a = 0; a < 40; a++) { const p = a / 40 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(p) * 9), Math.round(cy + 30 + Math.sin(p) * 9), hex('#c8a8ff')); }
  for (let y = cy - 10; y <= cy + 26; y++) { const lx = Math.round(cx - 8 * Math.sqrt(Math.max(0, 1 - ((y - cy) / 9.5) ** 2))); if (y < cy + 9) R.pset(lx, y, hex('#e8d8ff')); }
  R.rect(x0, y1 - 6, x1, y1, hex('#1a6a3a')); R.rect(x0, y1 - 7, x1, y1 - 7, hex('#3ae88a'));
  R.numero('12 18', cx + 1, y1 - 9, { fina: true, color: hex('#f8f0ff'), sombra: false });
  if (on > 0) luz(cx, cy + 10, 30, hex('#e8d8ff'), 0.35 * on); };
const posterViejo = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = (y - y0) / (y1 - y0); R.pset(x, y, v < 0.55 ? mez(hex('#5ab8e8'), hex('#f8e8a8'), v * 1.4) : mez(hex('#e8c88a'), hex('#c89a5a'), v)); }
  R.disco(Math.round(x0 + 30), y0 + 14, 6, hex('#fff4c0')); for (let k = 0; k < 3; k++) R.rect(x0 + 6 + k * 14, y0 + 40, x0 + 14 + k * 14, y0 + 58, [hex('#e84a3a'), hex('#3a9ae8'), hex('#f8c840')][k]); };
const p9 = (t) => {
  R.copiar(CALLE());
  // ventanas que se encienden y se apagan, y nubes que pasan
  for (let fl = 0; fl < 4; fl++) for (let c = 0; c < 4; c++) { const x = 6 + c * 25, y = 32 + fl * 24, on = H(fl, c, Math.floor((t + fl * 1.7 + c) / 3.1)) < 0.6; if (on) { R.rect(x + 1, y + 1, x + 11, y + 15, hex('#f8d070')); R.rect(x + 1, y + 1, x + 4, y + 15, hex('#b8582a')); } }
  for (let fl = 0; fl < 3; fl++) for (let c = 0; c < 4; c++) { const x = 222 + c * 25, y = 56 + fl * 24, on = H(fl + 7, c, Math.floor((t + c * 2.3) / 2.7)) < 0.55; if (on) { R.rect(x + 1, y + 1, x + 5, y + 16, hex('#f8e090')); R.rect(x + 7, y + 1, x + 12, y + 16, hex('#f0c870')); } }
  nubes(t, [0, 0, 270, 40], [[30, 18, 30, 2], [160, 30, 24, 3.5], [250, 10, 36, 1.5]], hx('#2a2458', '#4a3a78', '#8a5a8a'));
  luz(120, 56, 30, hex('#fff0b0'), 0.45); luz(120, 150, 26, hex('#fff0b0'), 0.25, 6);
  // la caja de luz: el póster viejo sube y entra el de noviembre; luego se enciende
  const X0 = 208, Y0 = 64, X1 = 258, Y1 = 132, u = ease(tramo(t, CAMBIA, CAMBIA + 2.0)), on = tramo(t, LUZ9, LUZ9 + 0.3), corte = Math.round(lerp(Y0, Y1 + 1, u));
  R.recorte([X0, Y0, X1, Y1]);
  if (u < 1) { posterViejo(X0, Y0 - (corte - Y0), X1, Y1 - (corte - Y0)); }
  if (u > 0) posterXavier(X0, Y0 + (Y1 + 1 - corte), X1, Y1 + (Y1 + 1 - corte), on);
  R.recorte(null);
  if (u > 0 && u < 1) { const yj = Y0 + (Y1 + 1 - corte) - 1; if (yj >= Y0) R.rect(X0, yj, X1, yj, hex('#d8d8e0')); }
  if (on > 0) { luz(233, 98, 56, hex('#d8c8ff'), 0.35 * on, 50); luz(233, 146, 40, hex('#c8b8f0'), 0.25 * on, 8); }
  // el operario gira la llave y se va
  const ox = Math.round(lerp(268, 340, tramo(t, CAMBIA + 2.2, CAMBIA + 3.6)));
  R.actor(EL.obrero, ox, 150, t, { dir: ox > 268 ? 1 : -1, anda: ox > 268 && ox < 340, dedo: t > LLAVE - 0.3 && t < CAMBIA + 2.0, sonrisa: t > CAMBIA + 2.0 });
  // la pareja que pasea
  { const v = tramo(t, S9, S9 + 4.6), x = Math.round(lerp(-30, 150, v)); R.actor(EL.senor30, x, 147, t, { dir: 1, anda: v < 1 && v > 0 }); R.actor(EL.senora30, x - 16, 147, t, { dir: 1, anda: v < 1 && v > 0, sonrisa: true }); }
  // la chica que se para, señala y hace la foto
  { const v = tramo(t, LUZ9 - 1.6, LUZ9 - 0.1), x = Math.round(lerp(-20, 176, v)), mira = t > LUZ9 - 0.1;
    const c = R.actor(EL.chicaHoy, x, 152, t, { dir: 1, anda: v > 0 && v < 1, dedo: mira && t < LUZ9 + 0.5, sostiene: t > LUZ9 + 0.45 ? [x + 18, 134] : undefined, sorpresa: mira && t < LUZ9 + 0.45, sonrisa: t > LUZ9 + 0.45 });
    if (t > LUZ9 + 0.45) { const [mx, my] = c.mano; caja(mx - 1, my - 6, mx + 3, my + 1, hex('#2a2a3a')); if (t > LUZ9 + 0.55 && t < LUZ9 + 0.75) { luz(mx + 2, my - 4, 40, BL, 0.8); destello(mx + 2, my - 4, 5, BL); } } }
  // los coches, por delante de todo
  { const v = tramo(t, ⟨44.10⟩, ⟨45.70⟩); if (v > 0 && v < 1) coche(lerp(330, -50, v), 166, -1, hex('#f0c830'), hex('#b8901a'), true); }
  { const v = tramo(t, ⟨46.10⟩, ⟨47.60⟩); if (v > 0 && v < 1) coche(lerp(-50, 330, v), 179, 1, hex('#3a5aa8'), hex('#2a3e78')); }
};

// ═══ 10 · LA PIZARRA DE CERCA (escuela 'aula' 'pizarra'): los dibujos de tiza aparecen por orden (átomo, hélice, la
//     cabecita con ondas); Bestia entra por la derecha y sube al taburete; en «directors» la claqueta de la repisa se
//     cierra de golpe; en «summed him up» Bestia dibuja con la tiza un corazón bajo la cabecita, y al final se vuelve y
//     lo señala, sonriendo ═══
const DIR10 = ⟨49.84⟩, SUMA = ⟨51.38⟩;
fx(DIR10, 'toc'); fx(SUMA, 'lapiz');
const corazonPt = (s) => [Math.round(205 + 7 * Math.sin(s) ** 3), Math.round(98 - (6 * Math.cos(s) - 2.4 * Math.cos(2 * s) - 1 * Math.cos(3 * s) - 0.5 * Math.cos(4 * s)))];
const p10 = (t) => {
  T.escuela(R, t, { encuadre: 'aula', camara: 'pizarra', tiza: tramo(t, S10 + 0.1, S10 + 2.6) });
  // la claqueta sobre la repisa
  const ab = t < DIR10 ? 0.45 + 0.05 * Math.sin(t * 6) : Math.max(0, 0.45 - (t - DIR10) * 6);
  caja(40, 122, 64, 134, hex('#2a2a32')); for (let x = 42; x < 63; x += 6) R.linea(x, 124, x + 3, 132, hex('#3a3a44')); R.rect(42, 128, 62, 128, hex('#d8d8e0'));
  for (let i = 0; i <= 24; i++) { const x = Math.round(40 + Math.cos(ab) * i), y = Math.round(121 - Math.sin(ab) * i); R.pset(x, y, Math.floor(i / 4) % 2 ? BL : K); R.pset(x, y - 1, Math.floor(i / 4) % 2 ? BL : K); R.pset(x, y + 1, K); }
  if (t > DIR10 && t < DIR10 + 0.25) destello(52, 120, 4, hex('#fff0a0'));
  // el corazón de tiza, trazo a trazo
  const uh = tramo(t, SUMA, SUMA + 1.3), n = Math.round(uh * 60);
  for (let i = 0; i <= n; i++) { const [x, y] = corazonPt(i / 60 * Math.PI * 2); R.pset(x, y, hex('#f0e0e8')); if (i % 3 === 0) R.pset(x + 1, y, hex('#c8b8c0')); }
  // el taburete y Bestia
  caja(214, 140, 246, 156, hex('#8a5a30')); caja(220, 128, 246, 140, hex('#9a6a3a')); R.rect(221, 129, 245, 129, hex('#c08a50')); R.rect(215, 141, 245, 141, hex('#b07a48'));
  const entra = tramo(t, S10 + 0.2, S10 + 1.2), sube = tramo(t, S10 + 1.3, S10 + 1.7);
  const bx = Math.round(sube > 0 ? lerp(248, 222, sube) : lerp(330, 248, entra)), bs = Math.round(lerp(156, 128, sube));
  const dib = t > SUMA - 0.15 && t < SUMA + 1.45, [px, py] = corazonPt(uh * Math.PI * 2);
  const b = R.actor(EL.bestia, bx, bs, t, { dir: -1, anda: (entra > 0 && entra < 1) || (sube > 0 && sube < 1), sostiene: dib ? [px + 1, py] : undefined, dedo: t > SUMA + 1.6, sonrisa: t > SUMA + 1.5, habla: t > DIR10 + 0.3 && t < SUMA - 0.2 && Math.sin(t * 9) > 0 });
  if (dib) { const [mx, my] = b.mano; R.rect(mx - 1, my - 1, mx, my, hex('#f8f4ea')); }
};

// ═══ 11 · LA BIBLIOTECA DE LA MANSIÓN (fondo local): estanterías altas, la chimenea encendida con el cuadro encima y el
//     reloj de la repisa, la lámpara de banquero, el globo y la alfombra; Lobezno, Mística y Gambito discuten con sus
//     «!»; Xavier entra por la derecha; en «Xavier» se lleva los dedos a la sien y en «conscience» un aro dorado cruza
//     la sala: los «!» se vuelven corazones y los tres se calman y sonríen ═══
const BIBLIO = capaBuf(() => {
  for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) R.pset(x, y, x % 46 < 4 ? hex('#2a1810') : y % 7 < 1 ? hex('#3a2416') : hex('#4a2e1a'));
  R.rect(0, 13, 319, 15, hex('#8a6a40'));
  for (let y = 16; y < 96; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x + (y >> 3) * 4) % 12 < 1 ? hex('#22402e') : (Math.abs(((x + (Math.floor(y / 10) % 2) * 6) % 12) - 6) + Math.abs((y % 10) - 5) < 2) ? hex('#2e5a3e') : hex('#28503a'));
  tablas(0, 96, 319, 150, hx('#2a1810', '#5a3820', '#7a4e2c', '#3a2416'), 40, true, 71); R.rect(0, 96, 319, 97, hex('#8a6a40'));
  // las estanterías con sus libros (sin letras)
  const estante = (x0, x1, y0, y1, k) => { caja(x0, y0, x1, y1, hex('#3a2416'), hex('#1e120a')); for (let ys = y0 + 3; ys < y1 - 4; ys += 17) { let x = x0 + 2; while (x < x1 - 3) { const w = 2 + Math.floor(H(x, ys, k) * 4), hgt = 9 + Math.floor(H(x, ys, k + 1) * 6), c = hex(['#8a2a2a', '#2a4a7a', '#3a6a3a', '#7a5a2a', '#5a2a5a', '#a87a30', '#2a5a5a'][Math.floor(H(x, ys, k + 2) * 7)]);
      if (H(x, ys, k + 3) < 0.06) { x += 3; continue; } R.rect(x, ys + 14 - hgt, x + w - 1, ys + 13, c); R.rect(x, ys + 14 - hgt, x, ys + 13, mez(c, BL, 0.25)); R.rect(x, ys + 16 - hgt, x + w - 1, ys + 16 - hgt, mez(c, hex('#e8c860'), 0.6)); x += w; }
      R.rect(x0 + 1, ys + 14, x1 - 1, ys + 15, hex('#6a4426')); R.rect(x0 + 1, ys + 16, x1 - 1, ys + 16, hex('#1e120a')); } };
  estante(2, 92, 18, 150, 72); estante(232, 318, 50, 150, 73);
  R.rect(228, 16, 319, 49, hex('#3a2416')); for (let x = 232; x < 320; x += 22) caja(x, 20, x + 18, 46, hex('#4a2e1a'), hex('#2a1810'));
  // la chimenea de piedra con su repisa y el cuadro
  for (let y = 88; y < 150; y++) for (let x = 120; x <= 200; x++) R.pset(x, y, ((y - 88) % 8 === 7 || (x + (Math.floor((y - 88) / 8) % 2) * 6) % 12 === 0) ? hex('#6a6058') : H(x >> 2, y >> 2, 74) < 0.2 ? hex('#a89a88') : hex('#c0b29e'));
  R.rect(114, 86, 206, 91, hex('#d8ccb8')); R.rect(114, 91, 206, 92, hex('#6a6058')); R.rect(136, 106, 184, 150, hex('#120a08'));
  for (let x = 136; x <= 184; x++) { const yy = 106 - Math.round(Math.sqrt(Math.max(0, 1 - ((x - 160) / 24) ** 2)) * 6); for (let y = yy; y < 106; y++) R.pset(x, y, hex('#120a08')); }
  caja(126, 26, 194, 78, hex('#c8a040')); R.rect(128, 28, 192, 76, hex('#e8b850')); R.rect(130, 30, 190, 74, hex('#7a8ab0')); R.rect(130, 50, 190, 74, hex('#5a6a4a')); R.poligono([[130, 58], [150, 38], [170, 58]], hex('#8a8aa8')); R.poligono([[158, 58], [176, 44], [190, 58]], hex('#6a6a88')); R.rect(130, 60, 190, 66, hex('#4a6a8a')); R.disco(178, 38, 4, hex('#f8d890'));
  caja(152, 76, 168, 86, hex('#7a4e2c')); R.disco(160, 80, 4, hex('#f2eee2')); R.linea(160, 80, 160, 77, K); R.linea(160, 80, 162, 80, K);
  for (const x of [124, 196]) { R.rect(x - 1, 78, x + 1, 86, hex('#c8a040')); R.rect(x - 2, 85, x + 2, 86, hex('#c8a040')); R.rect(x, 74, x, 77, hex('#f2eee2')); }
  // el parqué y la alfombra
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + (y - 150) * 2) % 16 < 1 || (y - 150) % 6 === 5) ? hex('#3a2416') : H(x >> 3, y >> 2, 75) < 0.3 ? hex('#7a4e2c') : hex('#6a4426'));
  for (let y = 156; y < 180; y++) { const w = 100 + (y - 156) * 2.4; for (let x = Math.round(160 - w); x <= 160 + w; x++) { const bd = Math.abs(x - 160) > w - 5 || y < 159 || y > 177; R.pset(x, y, bd ? ((x + y) % 4 < 2 ? hex('#e8b850') : hex('#3a2a5a')) : ((Math.abs(x - 160) * 0.5 + (y - 167) * 2) % 10 < 2 ? hex('#e8c870') : (x + y) % 7 === 0 ? hex('#3a2a5a') : hex('#8a2a2a'))); } }
  // el sillón de cuero, la mesita con la lámpara de banquero y el globo
  caja(16, 128, 50, 156, hex('#6a2a1e')); R.rect(18, 130, 48, 138, hex('#8a3a2a')); caja(12, 136, 22, 156, hex('#5a2218')); caja(44, 136, 54, 156, hex('#5a2218')); for (let k = 0; k < 4; k++) R.pset(22 + k * 7, 133, hex('#3a1410'));
  caja(204, 132, 226, 136, hex('#5a3820')); R.rect(207, 136, 208, 156, hex('#3a2416')); R.rect(222, 136, 223, 156, hex('#3a2416')); R.rect(214, 124, 215, 132, hex('#c8a040')); caja(207, 120, 222, 125, hex('#2a7a4a')); R.rect(208, 121, 221, 121, hex('#5ab87a'));
  R.disco(250, 140, 9, hex('#2a4a7a')); R.disco(250, 140, 8, hex('#3a6aa8')); R.disco(247, 137, 3, hex('#5a8a4a')); R.disco(253, 143, 2, hex('#5a8a4a')); R.linea(240, 130, 259, 151, hex('#c8a040')); R.rect(249, 150, 251, 156, hex('#5a3820')); R.rect(244, 156, 256, 157, hex('#3a2416'));
});
const XAV11 = ⟨54.68⟩, CONC = ⟨55.72⟩;
fx(XAV11, 'zumbido'); fx(CONC, 'brillo');
const p11 = (t) => {
  R.copiar(BIBLIO());
  // el fuego y su luz, las velas, la lámpara, las motas
  for (let k = 0; k < 9; k++) { const x = 142 + k * 5, h = 8 + Math.round(6 * Math.abs(Math.sin(t * 7 + k * 1.7))); for (let j = 0; j < h; j++) R.pset(x + Math.round(Math.sin(t * 9 + j * 0.5 + k) * 1), 149 - j, j < h * 0.4 ? hex('#ffe070') : j < h * 0.75 ? hex('#ff9a3a') : hex('#c8401e')); }
  R.rect(140, 146, 182, 149, hex('#3a1e10')); for (let k = 0; k < 5; k++) R.pset(146 + k * 8, 146, hex('#ff8a2a'));
  luz(160, 132, 70, hex('#ff9a4a'), 0.32 + 0.06 * Math.sin(t * 8), 40);
  for (const x of [124, 196]) { R.pset(x, 73, Math.sin(t * 9 + x) > 0 ? hex('#ffe070') : hex('#ffb040')); luz(x, 73, 6, hex('#ffe8a0'), 0.4); }
  luz(214, 128, 20, hex('#bff0c0'), 0.3, 12);
  for (let k = 0; k < 10; k++) { const x = 120 + ((H(k, 1, 76) * 80 + t * 3) % 80), y = 60 + ((H(k, 2, 76) * 80 + t * (4 + k % 3)) % 80); R.pset(Math.round(x), Math.round(150 - (y - 60)), hex('#ffd8a0')); }
  { const a = t * 0.8; R.linea(160, 80, Math.round(160 + Math.sin(a) * 3), Math.round(80 - Math.cos(a) * 3), K); }
  // los tres que discuten
  const calma = t > CONC + 0.35;
  const quien = [[EL.lobezno, 86, 170, 1], [EL.mistica, 120, 166, 1], [EL.gambito, 158, 170, -1]];
  quien.forEach(([d, x, s, dir], i) => { sombra(x + 7, s, 7, 0.25); const c = R.actor(d, x, s, t, { dir: calma && i < 2 ? 1 : dir, enfado: !calma, sonrisa: calma, dedo: !calma && Math.sin(t * 4 + i * 2) > 0.2, garras: !calma });
    const on = !calma ? Math.sin(t * 3 + i * 2.1) > -0.2 : t < CONC + 1.6; if (on) bocadillo(c.cabeza[0] + (i === 2 ? -6 : 6), c.cabeza[1] - 4, calma ? 'corazon' : '!', calma ? hex('#e84a6a') : hex('#c8303a')); });
  // Xavier entra y calma la sala
  const u = ease(tramo(t, S11 + 0.1, XAV11 - 0.2)), xx = Math.round(lerp(330, 212, u));
  sombra(xx + 8, 168, 8, 0.25);
  const xv = xavier(xx, 168, t, { dir: -1, dedo: t > XAV11 && t < CONC + 0.9, sonrisa: t > CONC });
  if (t > XAV11 && t < CONC) aros(xv.cabeza[0], xv.cabeza[1] + 2, ((t - XAV11) * 1.5) % 1, 3, 14, hex('#bfe8ff'), 2);
  const ua = tramo(t, CONC, CONC + 1.2); if (ua > 0 && ua < 1) { aros(xv.cabeza[0], xv.cabeza[1] + 2, ua, 8, 190, hex('#ffe08a'), 3, 0.5); luz(xv.cabeza[0], xv.cabeza[1], 40, hex('#fff0b0'), 0.35 * (1 - ua)); }
  if (calma && t < CONC + 2) tinta(0, 0, 319, 179, hex('#ffd8a0'), 0.08 * (1 - tramo(t, CONC + 0.4, CONC + 2)));
};

// ═══ 12 · LA TERRAZA DE LA MANSIÓN, DE NOCHE (fondo local): cielo estrellado con la luna, el lago con su reflejo y las
//     luces de la otra orilla, la balaustrada de piedra con dos urnas y las farolas de hierro; Xavier mira el lago; en
//     «as always» las farolas tiemblan y parpadean (el metal lo nota); Magneto baja del cielo con su luz violeta y en
//     «stands Magneto» se posa a un paso de él, sin juntarse del todo; Xavier se vuelve y sonríe; Magneto mira al lago ═══
const TERRAZA = capaBuf(() => {
  degradado(0, 0, 319, 92, hx('#080c26', '#10163a', '#1a2050', '#262c60', '#363a6e'));
  for (let k = 0; k < 90; k++) { const x = Math.round(H(k, 1, 81) * 320), y = Math.round(H(k, 2, 81) * 80); if (!zonaAtom(x, y) && !(y < 22 && x > 16 && x < 174)) R.pset(x, y, H(k, 3, 81) < 0.3 ? BL : hex('#a8b0d8')); }
  luz(214, 34, 30, hex('#d8e0ff'), 0.35); R.disco(214, 34, 10, hex('#e8ecf8')); R.disco(211, 31, 2, hex('#c8d0e8')); R.disco(218, 37, 3, hex('#c8d0e8')); R.disco(216, 29, 1, hex('#c8d0e8'));
  for (let x = 0; x < 320; x++) { const yc = Math.round(84 - 8 * Math.abs(Math.sin(x * 0.021 + 0.4)) - 3 * Math.sin(x * 0.09)); for (let y = yc; y < 96; y++) R.pset(x, y, y - yc < 1 ? hex('#3a4270') : hex('#1a1e3e')); }
  for (let k = 0; k < 14; k++) { const x = Math.round(H(k, 4, 81) * 320); R.pset(x, 92 + (k % 3), hex('#f8d890')); }
  for (let y = 96; y < 122; y++) for (let x = 0; x < 320; x++) { let c = (y + Math.floor(x / 9)) % 5 === 0 ? hex('#22305a') : hex('#18224a'); R.pset(x, y, c); }
  // la balaustrada
  R.rect(0, 112, 319, 117, hex('#c8c0b0')); R.rect(0, 112, 319, 112, hex('#e8e0d0')); R.rect(0, 117, 319, 118, hex('#6a6458'));
  for (let x = 3; x < 320; x += 8) { for (let y = 119; y < 136; y++) { const w = y < 122 ? 1 : y < 127 ? 2.6 : y < 132 ? 1.6 : 2.2; for (let i = -Math.floor(w); i <= Math.floor(w); i++) R.pset(x + i, y, i < 0 ? hex('#d8d0c0') : hex('#a8a090')); } }
  R.rect(0, 136, 319, 141, hex('#b8b0a0')); R.rect(0, 136, 319, 136, hex('#d8d0c0'));
  for (const x of [96, 230]) { caja(x - 7, 104, x + 7, 112, hex('#b8b0a0')); R.rect(x - 2, 100, x + 2, 104, hex('#a8a090')); for (let k = 0; k < 7; k++) R.disco(x - 6 + k * 2, 96 - (k % 3) * 2, 3, k % 2 ? hex('#2a4a2e') : hex('#3a5e3a')); }
  // el suelo de losas
  for (let y = 141; y < 180; y++) { const d = y - 136, sc = 8 + d * 1.3; for (let x = 0; x < 320; x++) { const u = (x - 160) / sc, jx = Math.abs(u - Math.round(u)) < 0.6 / sc * 2, jy = Math.floor(Math.log(d) * 6) !== Math.floor(Math.log(d + 1) * 6); let c = jx || jy ? hex('#5a5668') : H(Math.round(u), Math.floor(Math.log(d) * 6), 82) < 0.3 ? hex('#7a7688') : hex('#8a8698'); if (H(x, y, 83) < 0.03) c = hex('#3a5a3a'); R.pset(x, y, c); } }
  for (let y = 141; y < 180; y++) for (let x = 190; x < 240; x++) if (dz(x, y, 0.25 * (1 - (y - 141) / 39))) R.pset(x, y, mez(R.pget(x, y), hex('#c8d0f0'), 0.4));
});
const SIEMPRE = ⟨58.82⟩, POSA = ⟨60.72⟩;
fx(SIEMPRE, 'zumbido'); fx(POSA - 0.3, 'whoosh');
const farola = (x, t, vib) => { const dx = vib ? Math.round(Math.sin(t * 40 + x)) : 0; R.rect(x - 1 + dx, 64, x + 1 + dx, 150, hex('#1e2230')); R.rect(x - 3, 146, x + 3, 152, hex('#1e2230')); R.rect(x - 5 + dx, 52, x + 5 + dx, 64, hex('#1e2230'));
  const on = !vib || Math.sin(t * 31 + x) > -0.3; R.rect(x - 3 + dx, 54, x + 3 + dx, 62, on ? hex('#ffe8a0') : hex('#8a7a4a')); R.rect(x - 6 + dx, 50, x + 6 + dx, 52, hex('#1e2230')); if (on) luz(x + dx, 58, 14, hex('#ffe0a0'), 0.5); };
const p12 = (t) => {
  R.copiar(TERRAZA());
  estrellas(t, 0, 0, 320, 80, 24, 84, BL, hex('#5a6090'));
  nubes(t, [0, 0, 270, 70], [[40, 26, 30, 1.5], [200, 46, 40, 2.2], [120, 14, 24, 1]], hx('#141a3a', '#242a52', '#3a4070'));
  // el reflejo de la luna que tiembla, la barca y las luciérnagas
  for (let y = 97; y < 112; y += 2) { const w = 2 + (y - 96) * 0.35, o = Math.round(Math.sin(t * 3 + y) * 2); for (let x = Math.round(214 - w + o); x <= 214 + w + o; x++) if ((x + y + Math.floor(t * 4)) % 3) R.pset(x, y, mez(R.pget(x, y), hex('#c8d0f0'), 0.7)); }
  { const x = Math.round(((t * 4) % 360) - 20); R.rect(x, 104, x + 8, 105, hex('#2a2018')); R.pset(x + 3, 102, hex('#ffe070')); luz(x + 3, 102, 5, hex('#ffe070'), 0.5); }
  for (let k = 0; k < 8; k++) { const x = 90 + k * 20 + Math.sin(t * 0.7 + k) * 10, y = 100 + Math.sin(t * 0.9 + k * 2) * 6; if (Math.sin(t * 3 + k * 1.3) > 0.3) { R.pset(Math.round(x), Math.round(y), hex('#d8ff8a')); luz(x, y, 3, hex('#d8ff8a'), 0.5); } }
  const vib = t > SIEMPRE && t < POSA + 0.3;
  farola(40, t, vib); farola(282, t, vib);
  // Xavier y Magneto
  const xs = 112, S = 166;
  sombra(xs + 8, S, 8, 0.3);
  xavier(xs, S, t, { dir: 1, sonrisa: t > POSA + 0.4, sorpresa: vib && t < POSA });
  const u = ease(tramo(t, ⟨59.00⟩, POSA)), mx = Math.round(lerp(262, 178, u)), my = Math.round(lerp(10, S, u));
  if (t > ⟨59.00⟩ - 0.1) { if (u < 1) { luz(mx + 7, my - 12, 20, hex('#c87aff'), 0.45, 18); for (let k = 0; k < 4; k++) R.pset(mx + 4 + k * 2, my + 2 + ((Math.floor(t * 10) + k) % 3), hex('#e8c8ff')); }
    else { sombra(mx + 7, S, 7, 0.3); if (t < POSA + 0.5) aros(mx + 7, S, (t - POSA) / 0.5, 4, 18, hex('#c8c0d8'), 2, 0.3); }
    R.actor(EL.magneto, mx, my, t, { dir: u < 1 ? -1 : t < ⟨61.60⟩ ? -1 : 1, quieto: u < 1 }); }
};

// ═══ 13 · LA MESA DE AJEDREZ DEL PARQUE (fondo local, tarde de otoño): el roble que suelta hojas, el perfil de la ciudad
//     en la bruma, el estanque con patos y el camino con un corredor; Xavier mueve una pieza; en «friend from their
//     youth» se ríen los dos; en «great rival» Magneto levanta un dedo y su pieza negra cruza el tablero sola y tumba a la
//     blanca; en «because» discuten; en «accept them» Magneto se da la vuelta, enfadado, y Xavier se queda triste ═══
const PARQUE = capaBuf(() => {
  degradado(0, 0, 319, 98, hx('#4a7ad0', '#6a98dc', '#98bce4', '#d8d8c0', '#f0c890'));
  for (let k = 0; k < 18; k++) { const x0 = 100 + k * 13, hgt = 20 + H(k, 1, 91) * 40, w = 8 + Math.round(H(k, 2, 91) * 8); if (x0 > 262 && hgt > 46) continue; R.rect(x0, Math.round(98 - hgt), x0 + w, 100, hex('#9aaac8')); R.rect(x0, Math.round(98 - hgt), x0, 100, hex('#b8c4dc')); for (let y = Math.round(102 - hgt); y < 98; y += 4) for (let x = x0 + 2; x < x0 + w; x += 3) R.pset(x, y, hex('#8a9ab8')); }
  for (let x = 0; x < 320; x++) { const yc = Math.round(96 - 4 * Math.abs(Math.sin(x * 0.13)) - 3 * Math.abs(Math.sin(x * 0.31))); for (let y = yc; y < 104; y++) R.pset(x, y, H(x >> 1, y, 92) < 0.4 ? hex('#c8782a') : hex('#8a5a2a')); }
  for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) { let c = H(x, y, 93) < 0.5 ? hex('#7a9a3a') : hex('#6a8a32'); if (H(x, y, 94) < 0.05) c = [hex('#e8903a'), hex('#c8502a'), hex('#f0c040')][Math.floor(H(x, y, 95) * 3)]; R.pset(x, y, c); }
  // el camino del fondo
  for (let y = 110; y < 122; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x, y, 96) < 0.2 ? hex('#b8a888') : hex('#d0c0a0'));
  R.rect(0, 110, 319, 110, hex('#8a7a5a'));
  // el estanque con su orilla
  for (let y = 124; y < 146; y++) for (let x = 228; x < 320; x++) { const d = Math.hypot((x - 290) / 66, (y - 135) / 11); if (d < 1) R.pset(x, y, d > 0.9 ? hex('#6a5a3a') : (y + Math.floor(x / 7)) % 4 === 0 ? hex('#8ac0e0') : hex('#5a98c8')); }
  // el roble: tronco con corteza y copa de otoño
  for (let y = 50; y < 160; y++) for (let x = 26; x < 42; x++) { const w = y > 150 ? 2 : 0; R.pset(x - w * (x < 34 ? 1 : -1), y, (x + Math.floor(y / 3)) % 5 === 0 ? hex('#3a2416') : x < 30 ? hex('#7a5434') : hex('#5a3a22')); }
  for (let k = 0; k < 40; k++) { const x = Math.round(34 + (H(k, 1, 97) - 0.5) * 100), y = Math.round(30 + H(k, 2, 97) * 46); if (y < 26) continue; R.disco(x, y + 1, 9, hex('#8a3a1a')); R.disco(x, y, 8, [hex('#c8502a'), hex('#e8903a'), hex('#d8682a')][k % 3]); R.disco(x - 2, y - 3, 4, hex('#f0c040')); }
  // la farola y el banco
  R.rect(212, 70, 213, 150, hex('#2a3a2a')); R.rect(209, 64, 216, 70, hex('#2a3a2a')); R.rect(210, 66, 215, 68, hex('#f8f0c0'));
  for (const y of [138, 142]) R.rect(244, y, 280, y + 2, hex('#8a5a34')); R.rect(244, 132, 280, 135, hex('#8a5a34')); R.rect(246, 135, 247, 150, K); R.rect(277, 135, 278, 150, K);
  // la mesa de ajedrez de piedra
  caja(150, 138, 170, 160, hex('#a8a498')); R.rect(151, 139, 154, 159, hex('#c8c4b8')); caja(126, 130, 194, 139, hex('#b8b4a8')); R.rect(127, 131, 193, 131, hex('#d8d4c8')); R.rect(127, 137, 193, 138, hex('#8a867a'));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const x0 = 140 + i * 5 - j * 1, y0 = 131 + j * 2; R.rect(x0, y0, x0 + 4, y0 + 1, (i + j) % 2 ? hex('#3a3430') : hex('#f0ece0')); }
  caja(140, 160, 180, 163, hex('#8a867a'));
});
const pieza = (x, y, blanca, alta = false, tumbada = false) => { const c = blanca ? hex('#f8f4ea') : hex('#2a2430'), s = blanca ? hex('#b8b0a0') : hex('#5a5060');
  if (tumbada) { R.rect(x - 3, y - 2, x + 3, y, K); R.rect(x - 2, y - 1, x + 2, y - 1, c); return; }
  const h = alta ? 8 : 5; R.rect(x - 2, y - 1, x + 2, y, K); R.rect(x - 1, y - h, x + 1, y - 1, K); R.rect(x - 2, y - 1, x + 2, y - 1, c); R.rect(x, y - h + 1, x, y - 2, c); R.pset(x + 1, y - 2, s); R.rect(x - 1, y - h - 1, x + 1, y - h - 1, c); if (alta) R.pset(x, y - h - 2, c); };
const AMIGO = ⟨64.08⟩, RIVAL = ⟨65.92⟩, PORQUE = ⟨67.00⟩, ACEPTA = ⟨68.94⟩;
fx(AMIGO, 'pajaros'); fx(RIVAL + 0.5, 'toc');
const p13 = (t) => {
  R.copiar(PARQUE());
  nubes(t, [0, 0, 270, 70], [[40, 24, 34, 3], [170, 40, 28, 5], [260, 14, 40, 2]], hx('#a8b8d8', '#e0e8f0', '#ffffff'));
  for (let k = 0; k < 3; k++) { const u = (t * 0.05 + k * 0.33) % 1; pajaro(320 - u * 340, 56 + k * 5, t, k, hex('#3a3a4a')); }
  // los patos, el corredor del camino y las palomas
  for (let k = 0; k < 2; k++) { const x = Math.round(260 + k * 24 + Math.sin(t * 0.3 + k * 2) * 14), y = 134 + k * 3; R.rect(x - 3, y - 1, x + 3, y, hex('#f2eee2')); R.rect(x + 2, y - 3, x + 3, y - 2, hex('#3a7a3a')); R.pset(x + 4, y - 2, hex('#e8a030')); R.rect(x - 4, y + 1, x + 4, y + 1, hex('#8ac0e0')); }
  { const v = tramo(t, S13 + 0.6, S13 + 3.8), x = Math.round(lerp(-20, 330, v)); if (v > 0 && v < 1) R.actor(EL.joven, x, 118, t, { dir: 1, anda: true }); }
  for (let k = 0; k < 3; k++) { const x = 196 + k * 9, y = 170 + (k % 2) * 3, pic = Math.sin(t * 6 + k * 2) > 0.4; R.rect(x - 2, y - 2, x + 2, y, hex('#8a8e9a')); R.rect(x + 2, y - 4 + (pic ? 2 : 0), x + 3, y - 3 + (pic ? 2 : 0), hex('#6a6e7a')); R.pset(x + 4, y - 3 + (pic ? 2 : 0), hex('#e8a030')); R.pset(x - 1, y + 1, hex('#c86a3a')); }
  // las piezas: el alfil negro que cruza solo y tumba al blanco
  const vuela = tramo(t, RIVAL, RIVAL + 0.5), tumba = t > RIVAL + 0.5;
  pieza(146, 132, true, true); pieza(176, 136, false, true); pieza(166, 133, false); pieza(142, 136, true);
  pieza(152, 134, true, false, tumba);
  { const bx = Math.round(lerp(171, 154, vuela)), by = Math.round(lerp(134, 133, vuela) - Math.sin(vuela * Math.PI) * 8); pieza(bx, by, false, true); if (vuela > 0 && vuela < 1) { aros(bx, by - 4, (t * 3) % 1, 2, 7, hex('#c87aff'), 2); } }
  if (t > RIVAL + 0.5 && t < RIVAL + 0.8) destello(152, 130, 3, hex('#fff0a0'));
  // Xavier y Magneto
  const mueve = t > S13 + 0.15 && t < S13 + 0.7;
  sombra(120, 160, 8, 0.3); sombra(197, 160, 7, 0.3);
  xavier(112, 160, t, { dir: 1, sostiene: mueve ? [146, 128] : undefined, sonrisa: t > AMIGO && t < RIVAL + 0.6, dedo: t > PORQUE && t < ACEPTA, habla: t > PORQUE && t < ACEPTA && Math.sin(t * 9) > 0, triste: t > ACEPTA + 0.2, enfado: t > RIVAL + 0.6 && t < PORQUE });
  R.actor(EL.magneto, 190, 160, t, { dir: t > ACEPTA ? 1 : -1, sonrisa: t > AMIGO && t < PORQUE, dedo: t > RIVAL - 0.1 && t < RIVAL + 0.6, enfado: t > PORQUE });
  // hojas que caen del roble, una se posa en el tablero
  for (let k = 0; k < 6; k++) { const u = (t * 0.14 + k * 0.17) % 1, x = Math.round(10 + k * 22 + u * 60 + Math.sin(t * 2 + k) * 6), y = Math.round(40 + u * 140); if (y > 178) continue; const c = [hex('#e8903a'), hex('#c8502a'), hex('#f0c040')][k % 3]; R.pset(x, y, c); R.pset(x + 1, y + (Math.sin(t * 6 + k) > 0 ? 1 : 0), c); }
  { const u = tramo(t, ACEPTA - 1.2, ACEPTA + 0.6); if (u > 0) { const x = Math.round(lerp(100, 160, u) + Math.sin(u * 9) * 5), y = Math.round(lerp(50, 131, u)); R.rect(x, y, x + 2, y, hex('#e8903a')); R.pset(x + 1, y - 1, hex('#c8502a')); } }
};

// ═══ 14 · EL MONASTERIO EN LA MONTAÑA, DE NOCHE (fondo local, el futuro de 2014): montañas nevadas en tres capas, el
//     monasterio con sus tejados curvos y nieve, faroles y banderas, dos braseros; nieve que cae; Xavier y Magneto
//     llegan juntos por el patio; en «together» se paran, Magneto le pone la mano en el hombro y sonríen; en «Days of
//     Future Past» las naves de los Centinelas cruzan el cielo con sus focos y un haz barre el patio; los dos miran ═══
const MONTE = capaBuf(() => {
  degradado(0, 0, 319, 110, hx('#06081a', '#0e1230', '#1a1a44', '#2e1e4a', '#4a2448'));
  for (let k = 0; k < 70; k++) { const x = Math.round(H(k, 1, 101) * 320), y = Math.round(H(k, 2, 101) * 70); if (!zonaAtom(x, y) && !(y < 22 && x > 16 && x < 174)) R.pset(x, y, H(k, 3, 101) < 0.3 ? BL : hex('#8a90c0')); }
  const capa = (base, amp, fr, k, c, cn) => { for (let x = 0; x < 320; x++) { const yc = Math.round(base - amp * Math.abs(Math.sin(x * fr + k)) - amp * 0.5 * Math.abs(Math.sin(x * fr * 2.7 + k * 2))); for (let y = Math.max(48, yc); y < 180; y++) R.pset(x, y, y - yc < 4 + H(x, k, 102) * 4 ? cn : (x + y) % 9 === 0 ? mez(c, K, 0.2) : c); } };
  capa(92, 30, 0.018, 1, hex('#3a3e6a'), hex('#a8b0d8')); capa(112, 26, 0.027, 3, hex('#262a50'), hex('#8a92c0'));
  // el monasterio
  const tejado = (x0, x1, y, alto, c) => { for (let j = 0; j <= alto; j++) { const w = (x1 - x0) / 2 + j * 1.2 + (j > alto - 3 ? (j - alto + 3) * 3 : 0), cx = (x0 + x1) / 2; for (let x = Math.round(cx - w); x <= cx + w; x++) R.pset(x, y + j, j < 2 ? hex('#e8ecf8') : (x % 3 === 0 ? mez(c, K, 0.3) : c)); } R.rect(Math.round((x0 + x1) / 2) - 1, y - 4, Math.round((x0 + x1) / 2) + 1, y, hex('#c8a040')); };
  R.rect(176, 98, 290, 138, hex('#5a4a48')); for (let y = 100; y < 138; y += 6) for (let x = 176; x < 290; x++) if ((x + (y / 6 | 0) * 5) % 10 === 0) R.pset(x, y, hex('#3a3030'));
  R.rect(186, 84, 280, 100, hex('#6a2a22')); for (let x = 190; x < 280; x += 12) { R.rect(x, 86, x + 2, 100, hex('#a8302a')); caja(x + 4, 88, x + 10, 98, hex('#ffd070')); }
  tejado(186, 280, 76, 10, hex('#3a2a2a')); tejado(204, 262, 58, 8, hex('#3a2a2a')); R.rect(210, 66, 256, 76, hex('#6a2a22')); for (let x = 214; x < 256; x += 10) caja(x, 68, x + 5, 75, hex('#ffd070'));
  for (let x = 176; x < 290; x += 16) { R.rect(x, 100, x + 2, 138, hex('#a8302a')); }
  R.rect(176, 104, 290, 104, hex('#3a2a2a'));
  // el patio con nieve y los escalones de la izquierda
  for (let y = 138; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y - 138) % 9 === 8 || (x + ((y - 138) / 9 | 0) * 13) % 26 === 0 ? hex('#6a6e90') : H(x, y, 103) < 0.25 ? hex('#c8ccf0') : hex('#a8acd0'));
  for (let x = 0; x < 320; x++) { R.pset(x, 138, hex('#e8ecff')); }
  // la cornisa de roca de la izquierda
  for (const [cx, cy, r] of [[14, 132, 24], [44, 136, 15], [-4, 112, 18], [64, 140, 8]]) { R.disco(cx, cy, r, hex('#1e2238')); R.disco(cx - 2, cy - 2, r - 2, hex('#2e3250')); R.disco(cx - 5, cy - 5, Math.round(r * 0.5), hex('#3a3e5e'));
    for (let x = cx - r; x <= cx + r; x++) { const yt = Math.round(cy - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2))); for (let y = yt; y < yt + 3 + (x % 3); y++) if (y < cy) R.pset(x, y, y === yt ? BL : hex('#c8ccf0')); } }
});
const JUNTOS = ⟨71.92⟩, DOFP = ⟨72.92⟩;
fx(S14 + 0.1, 'viento'); fx(DOFP, 'zumbido');
const p14 = (t) => {
  R.copiar(MONTE());
  // las naves de los Centinelas con sus focos
  for (let k = 0; k < 2; k++) { const u = tramo(t, DOFP - 0.6 + k * 0.6, DOFP + 3.4 + k * 0.6), x = Math.round(lerp(-30, 340, u)), y = 30 + k * 14; if (u <= 0 || u >= 1) continue;
    const fx2 = x + Math.sin(t * 1.5 + k) * 40, fy = 170; for (let j = y; j < fy; j += 1) { const w = (j - y) * 0.16 + 1, cx = lerp(x, fx2, (j - y) / (fy - y)); for (let i = Math.round(cx - w); i <= cx + w; i++) if (dz(i, j, 0.22)) R.pset(i, j, mez(R.pget(i, j), hex('#d8e0ff'), 0.45)); }
    R.poligono([[x - 12, y], [x - 4, y - 4], [x + 8, y - 4], [x + 14, y], [x + 8, y + 3], [x - 6, y + 3]], hex('#1a1424')); R.rect(x - 8, y - 1, x + 10, y - 1, hex('#5a2a6a')); R.pset(x + 12, y, Math.sin(t * 8) > 0 ? hex('#ff3a3a') : hex('#8a1a1a')); luz(x + 12, y, 5, hex('#ff3a3a'), 0.6); }
  // los faroles, las banderas, los braseros
  for (let k = 0; k < 6; k++) { const x = 192 + k * 16; R.linea(x, 100, x, 104, K); R.rect(x - 2, 104, x + 2, 109, hex('#e83a2a')); R.pset(x, 106, hex('#ffe070')); luz(x, 106, 6, hex('#ffb060'), 0.4 + 0.1 * Math.sin(t * 5 + k)); }
  for (let i = 0; i < 18; i++) { const x = 176 + i * 6, y = 82 + Math.round(Math.abs(i - 9) * 0.6 + Math.sin(t * 4 + i) * 1.5); R.rect(x, y, x + 3, y + 3, [hex('#3a6ad8'), hex('#f2eee2'), hex('#e83a3a'), hex('#3a9a4a'), hex('#f0c830')][i % 5]); }
  for (const x of [150, 302]) { caja(x - 6, 128, x + 6, 134, hex('#4a3a30')); R.rect(x - 1, 134, x + 1, 140, hex('#2a2018')); for (let k = 0; k < 5; k++) { const hh = 4 + Math.round(3 * Math.abs(Math.sin(t * 8 + k + x))); R.rect(x - 4 + k * 2, 128 - hh, x - 4 + k * 2, 127, k % 2 ? hex('#ffe070') : hex('#ff8a2a')); } luz(x, 124, 22, hex('#ff9a4a'), 0.45 + 0.08 * Math.sin(t * 9), 16); }
  // Xavier y Magneto llegan juntos
  const u = ease(tramo(t, S14 + 0.05, JUNTOS - 0.1)), xs = Math.round(lerp(-26, 92, u)), ms = Math.round(lerp(-8, 112, u)), S = 156;
  const junt = t > JUNTOS && t < DOFP + 0.4, mira = t > DOFP + 0.4;
  sombra(xs + 8, S, 8, 0.3); sombra(ms + 7, S, 7, 0.3);
  const xv = xavier(xs, S, t, { dir: 1, sonrisa: junt, sorpresa: mira });
  R.actor(EL.magneto, ms, S, t, { dir: u < 1 ? 1 : junt ? -1 : 1, anda: u > 0 && u < 1, sostiene: junt ? [xv.cabeza[0] + 7, xv.cabeza[1] + 14] : undefined, sonrisa: junt, sorpresa: mira });
  // la nieve, en dos capas
  for (let k = 0; k < 60; k++) { const sp = k % 2 ? 14 : 24, x = Math.round(((H(k, 1, 105) * 340 + Math.sin(t + k) * 6 - t * 6) % 340 + 340) % 340 - 10), y = Math.round((H(k, 2, 105) * 190 + t * sp) % 190 - 5); if (zonaAtom(x, y) || (y < 21 && x > 16 && x < 174)) continue; R.pset(x, y, k % 2 ? hex('#c8d0f0') : BL); if (k % 5 === 0) R.pset(x + 1, y, hex('#e8ecff')); }
};

// ═══ 15 · ESPALDA CON ESPALDA EN LAS RUINAS (fondo local, el futuro de 2014): las piernas gigantes de dos Centinelas a
//     los lados, la ciudad rota detrás con fuegos y humo; en «fighting» Magneto alza los brazos y los cascotes suben y
//     giran en un escudo a su alrededor; Xavier, de espaldas a él, se lleva los dedos a la sien; en «Sentinels» baja la
//     mano enorme de un Centinela, su palma dispara y el escudo aguanta en un fogonazo; en «mutant hunting» un barrido
//     rojo de escáner pasa sobre ellos ═══
const RUINAS = capaBuf(() => {
  degradado(0, 0, 319, 118, hx('#14081e', '#2a1030', '#4a1a3a', '#7a2a3a', '#b04a3a', '#d8703a'));
  for (let k = 0; k < 20; k++) { const x0 = k * 17 - 4, hgt = 26 + H(k, 1, 111) * 50, w = 12 + Math.round(H(k, 2, 111) * 6); for (let y = Math.round(118 - hgt); y < 124; y++) for (let x = x0; x < x0 + w; x++) { const roto = y < 118 - hgt + 6 && H(x, 0, k) < 0.5; if (!roto) R.pset(x, y, (x - x0) % 4 === 1 && (y % 5) < 3 ? hex('#1a0e1a') : hex('#2e1a2a')); } }
  for (let y = 124; y < 152; y++) for (let x = 0; x < 320; x++) { const m = 136 + 8 * Math.sin(x * 0.05) + 5 * Math.sin(x * 0.17); if (y > m - 12) R.pset(x, y, H(x >> 1, y >> 1, 112) < 0.3 ? hex('#3a2a2e') : H(x, y, 113) < 0.08 ? hex('#8a5a4a') : hex('#4a3438')); else R.pset(x, y, hex('#2a1a24')); }
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { let c = H(x, y, 114) < 0.1 ? hex('#4a4450') : hex('#38343e'); if (H(x >> 2, y >> 1, 115) < 0.06) c = hex('#6a3a2a'); R.pset(x, y, c); }
  for (let k = 0; k < 6; k++) { let x = H(k, 1, 116) * 320, y = 152; for (let s = 0; s < 8; s++) { const nx = x + (H(k, s, 117) - 0.5) * 14, ny = y + 3; R.linea(Math.round(x), y, Math.round(nx), ny, hex('#1e1a22')); x = nx; y = ny; } }
  for (const [x, y, w] of [[40, 168, 18], [250, 164, 24], [120, 176, 14]]) for (let i = -w; i <= w; i++) R.pset(x + i, y, hex('#d8703a'));
  // las piernas de los Centinelas
  const pierna = (x0, x1, y0, rod) => { for (let y = y0; y < 152; y++) { const ancho = y > 128 ? (x1 - x0) + 10 : (x1 - x0), xa = y > 128 ? x0 - 5 : x0; for (let x = xa; x < xa + ancho; x++) { let c = (y - y0) % 18 === 0 || x === xa || x === xa + ancho - 1 ? hex('#1e0e26') : x - xa < 4 ? hex('#c84a9a') : x - xa > ancho - 6 ? hex('#2a1438') : hex('#4a2458'); if (Math.abs(y - rod) < 6) c = (x + y) % 3 ? hex('#2a1438') : hex('#6a3a7a'); if ((x - xa) % 9 === 4 && (y - y0) % 18 === 9) c = hex('#e87ac8'); R.pset(x, y, c); } } };
  pierna(4, 44, 0, 70); pierna(270, 314, 48, 96);
});
const LUCHA = ⟨74.88⟩, CENT = ⟨76.82⟩, CAZA = ⟨78.16⟩;
fx(LUCHA, 'zumbido'); fx(CENT + 0.1, 'flash'); fx(CAZA, 'aviso');
const p15 = (t) => {
  R.copiar(RUINAS());
  // fuegos en las ventanas, humo y brasas
  for (let k = 0; k < 8; k++) { const x = 20 + k * 37, y = 90 + (k % 3) * 9; if (Math.sin(t * 6 + k * 2) > -0.4) { R.rect(x, y, x + 2, y + 2, hex('#ff9a3a')); luz(x + 1, y + 1, 6, hex('#ff8a2a'), 0.5); } }
  for (let j = 0; j < 3; j++) { const sx = 80 + j * 90; for (let k = 0; k < 9; k++) { const u = ((t * 0.12 + k / 9) % 1), x = Math.round(sx + Math.sin(u * 6 + j) * 8 + u * 20), y = Math.round(120 - u * 110), r = 4 + Math.round(u * 8); if (y < 22 || zonaAtom(x, y)) continue; R.disco(x, y, r, u < 0.5 ? hex('#3a2430') : hex('#2a1a26')); } }
  // la mano enorme que baja y dispara
  const hb = ease(tramo(t, CENT - 0.9, CENT - 0.1)), hy = Math.round(lerp(-70, 4, hb)), dis = tramo(t, CENT, CENT + 0.7);
  if (hb > 0) { const P = (x, y, c) => { if (y >= 0 && y < 180 && !zonaAtom(x, y)) R.pset(x, y, c); };
    // el antebrazo que viene de arriba, con su manguito
    for (let y = Math.max(0, hy - 90); y < hy + 6; y++) for (let x = 202; x < 232; x++) P(x, y, x < 206 ? hex('#c84a9a') : x > 227 ? hex('#2a1438') : (y - hy) % 14 === 0 ? hex('#2a1438') : hex('#4a2458'));
    for (let y = hy + 2; y < hy + 8; y++) for (let x = 196; x < 238; x++) P(x, y, y === hy + 2 ? hex('#e87ac8') : hex('#2a1438'));
    // la palma abierta hacia ellos, los cuatro dedos hacia abajo y el pulgar
    for (let y = hy + 8; y < hy + 38; y++) for (let x = 194; x < 240; x++) { const dd = y - hy - 8, borde = x === 194 || x === 239 || y === hy + 37; P(x, y, borde ? hex('#1e0e26') : x < 198 ? hex('#c84a9a') : dd > 18 && Math.abs(x - 216) < 14 && Math.abs(dd - 22) < 3 ? hex('#3a1a48') : hex('#5a2a6a')); }
    for (let f = 0; f < 4; f++) { const x0 = 196 + f * 11, L = [18, 22, 21, 16][f]; for (let y = hy + 38; y < hy + 38 + L; y++) for (let x = x0; x < x0 + 8; x++) P(x, y, x === x0 || x === x0 + 7 || y === hy + 37 + L ? hex('#1e0e26') : (y - hy - 38) % 8 === 7 ? hex('#2a1438') : x === x0 + 1 ? hex('#c84a9a') : hex('#4a2458')); }
    for (let k = 0; k < 16; k++) for (let w = 0; w < 7; w++) P(188 - Math.round(k * 0.4) + w, hy + 14 + k, w === 0 || w === 6 ? hex('#1e0e26') : hex('#4a2458'));
    const pc = [216, hy + 24]; luz(pc[0], pc[1], 14, hex('#ffd0f0'), 0.5 + 0.4 * dis); R.disco(pc[0], pc[1], 4, mez(hex('#e87ac8'), BL, dis));
    if (dis > 0 && dis < 1) { for (let w = -3; w <= 3; w++) R.linea(pc[0] + w, pc[1], 160 + w * 2, 122, Math.abs(w) > 1 ? hex('#ff8ad8') : BL); luz(160, 124, 60, BL, 0.8 * (1 - dis)); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, r = 10 + dis * 30; destello(160 + Math.cos(a) * r, 124 + Math.sin(a) * r * 0.5, 2, hex('#ffe0f0')); } } }
  // el escudo de cascotes de Magneto y los aros de Xavier
  const sb = tramo(t, LUCHA, LUCHA + 0.8), S = 164, gir = t * 1.4;
  const trozo = (k, delante) => { const a = gir + k * Math.PI / 4, fr = Math.sin(a) > 0; if (fr !== delante) return; const x = Math.round(150 + Math.cos(a) * 42 * sb), y = Math.round(lerp(176, 140 + Math.sin(a) * 14, ease(sb))); const w = [6, 4, 8, 5][k % 4], h = [2, 4, 2, 3][k % 4];
    caja(x - w, y - h, x + w, y + h, [hex('#6a6470'), hex('#8a7a6a'), hex('#5a5e6a'), hex('#7a3a2a')][k % 4]); R.pset(x - w + 1, y - h + 1, hex('#e8c8ff')); };
  if (sb > 0) { luz(150, 140, 60, hex('#c87aff'), 0.25 * sb, 30); for (let k = 0; k < 8; k++) trozo(k, false); }
  sombra(140, S, 8, 0.35); sombra(165, S, 7, 0.35);
  const xv = xavier(132, S, t, { dir: -1, dedo: t > LUCHA + 0.4, enfado: true, sorpresa: t > CENT && t < CENT + 0.5 });
  R.actor(EL.magneto, 158, S, t, { dir: 1, brazos: t > LUCHA, enfado: true });
  if (t > LUCHA + 0.4) aros(xv.cabeza[0], xv.cabeza[1] + 2, ((t - LUCHA) * 1.1) % 1, 4, 24, hex('#9ad8ff'), 2);
  if (sb > 0) for (let k = 0; k < 8; k++) trozo(k, true);
  // el escáner rojo que barre el suelo
  const sc = tramo(t, CAZA, CAZA + 1.4); if (sc > 0 && sc < 1) { const yb = lerp(40, 178, sc); for (let y = Math.round(yb - 6); y <= yb + 6; y++) for (let x = 0; x < 320; x++) if (y > 22 && y < 180 && !zonaAtom(x, y) && dz(x, y, 0.5 * (1 - Math.abs(y - yb) / 7))) R.pset(x, y, mez(R.pget(x, y), hex('#ff2a4a'), 0.6)); }
  for (let k = 0; k < 14; k++) { const u = (t * (0.1 + (k % 4) * 0.02) + k * 0.17) % 1, x = (k * 47 + u * 60) % 320, y = 182 - u * 120; if (y > 22) R.pset(Math.round(x), Math.round(y), (k + Math.floor(t * 6)) % 3 ? hex('#ff8a2a') : hex('#ffd060')); }
};

// ═══ 16 · EL CAMPO DE BATALLA (batalla 'campo' general): ver campo() ═══
const ZX = { nuevo: S16 + 0.1, doom: ⟨82.38⟩, mag: ⟨84.12⟩, xav: ⟨84.78⟩ };
fx(ZX.nuevo + 0.2, 'brillo'); fx(ZX.doom, 'zumbido'); fx(ZX.mag, 'rafaga');
const p16 = (t) => campo(t, ZX);

const año = (t) => (t < S2 ? 2026 : t < S3 ? AÑOS[Math.max(0, nPost(t) - 1)] : t < S5 ? 2026 : t < S6 ? 2014 : t < S14 ? 2026 : t < S16 ? 2014 : 2026);
T.rodar(E, R, [[0, p1], [S2, p2], [S3, p3], [S4, p4], [S5, p5], [S6, p6], [S7, p7], [S8, p8], [S9, p9], [S10, p10], [S11, p11], [S12, p12], [S13, p13], [S14, p14], [S15, p15], [S16, p16]], { efectos, año });
'''

RANA = r'''
const R2 = ⟨4.12⟩, R3 = ⟨8.16⟩, R4 = ⟨12.94⟩, R5 = ⟨17.82⟩, R6 = ⟨24.30⟩, R7 = ⟨28.38⟩;
const efectos = [[0.06, 'tapestop']];
const fx = (tt, n) => efectos.push([tt, n]);
// la rana en pixel art: x = centro, y = pies, s = escala; o.aburrida (párpados a media asta), o.parpadea, o.pajarita,
// o.salta (0–1, el cuerpo se estira), o.dir (hacia dónde mira)
const RANA_M = ['..oo.....oo..', '.oWWo...oWWo.', '.oWKo...oKWo.', 'oGGGGGGGGGGGo', 'oGgGGGGGGGgGo', 'oGGmmmmmmmGGo', '.oGGLLLLLGGo.', 'oGGoLLLLLoGGo', 'oggo.ooo.oggo'];
const rana = (x, y, t, o = {}) => { const s = o.s ?? 2, d = o.dir ?? 1, C = { o: K, W: BL, K: hex('#1a1424'), G: hex('#5ab83a'), g: hex('#3a8a2a'), L: hex('#d8f0a0'), m: hex('#2a5a1a') };
  const parp = o.parpadea !== false && (t % 3.1) < 0.12, ab = !!o.aburrida;
  const st = o.salta ? Math.round(Math.sin(o.salta * Math.PI) * 2) : 0;
  RANA_M.forEach((fila, j) => { for (let i = 0; i < 13; i++) { let ch = fila[d > 0 ? i : 12 - i]; if (ch === '.') continue;
    if ((j === 1 || (j === 2 && parp)) && (ch === 'W' || ch === 'K')) ch = (ab || parp) ? 'G' : ch; if (j === 2 && ch === 'K' && ab) ch = 'K';
    if (j === 2 && ch === 'W' && parp) ch = 'g';
    const yy = y - (9 - j) * s - (j < 8 ? st * s : 0); R.rect(Math.round(x - 6.5 * s + i * s), yy, Math.round(x - 6.5 * s + i * s) + s - 1, yy + s - 1, C[ch]); } });
  if (ab) { const ey = y - 8 * s - st * s; for (const ex of [2, 9]) R.rect(Math.round(x - 6.5 * s + ex * s), ey, Math.round(x - 6.5 * s + ex * s) + 2 * s - 1, ey, K); }
  if (o.pajarita) { const by = y - 3 * s - st * s; R.poligono([[x - 4 * s, by - 2 * s], [x, by], [x - 4 * s, by + 2 * s]], hex('#c8303a')); R.poligono([[x + 4 * s, by - 2 * s], [x, by], [x + 4 * s, by + 2 * s]], hex('#c8303a')); R.disco(x, by, s, hex('#8a1a2a')); }
  return { cabeza: [x, y - 8 * s - st * s] }; };

// ═══ 1 · PAUSA: el campo de batalla (el último plano de qe-xmen) congelado en gris azulado; Atom llega volando y
//     aterriza a la derecha; en «Magneto's» lo señala y Magneto vuelve a color con su luz; en «grain of truth» sale de su
//     mano un granito dorado que brilla ═══
const ZX = { nuevo: 80.58, doom: 82.38, mag: 84.12, xav: 84.78 };
const TF = 87.04 - 1 / 30;
const congelado = capaBuf(() => campo(TF, ZX));
const MAG1 = ⟨1.52⟩, GRANO = ⟨2.78⟩;
fx(0.5, 'whoosh'); fx(GRANO, 'brillo');
const r1 = (t) => {
  R.copiar(congelado());
  AT.pausa(R, tramo(t, 0.04, 0.34));
  const MX = 120, S = 174, uc = tramo(t, MAG1, MAG1 + 0.3);
  if (uc > 0) { luz(MX + 7, S - 12, 24, hex('#e8c8ff'), 0.5 * uc, 20); R.actor(EL.magneto, MX, S, TF, { dir: 1, dedo: true, enfado: t < GRANO, sonrisa: t > GRANO + 0.3, quieto: true }); if (uc < 1) aros(MX + 7, S - 12, uc, 4, 24, BL, 2); }
  const ug = tramo(t, GRANO, GRANO + 0.5);
  if (ug > 0) { const gx = MX + 22, gy = Math.round(S - 22 - ease(ug) * 14 + Math.sin(t * 3) * 1.5); luz(gx, gy, 14, hex('#ffe08a'), 0.55); R.disco(gx, gy, 2, hex('#f0c040')); R.pset(gx - 1, gy - 1, hex('#fff6c0')); destello(gx, gy, Math.round(2 + 2 * Math.abs(Math.sin(t * 5))), hex('#fff0a0')); }
  if (t < 0.6) { const v = tramo(t, 0.05, 0.6); AT.luciernaga(R, lerp(312, 236, v), lerp(60, 150, v) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const cae = t < 0.78 ? (1 - tramo(t, 0.6, 0.78)) * 6 : 0;
  AT.atom(R, 232, 176 - cae, t, { s: 2, dir: -1, pose: t > MAG1 - 0.2 && t < GRANO + 0.9 ? 'senala' : t > GRANO + 0.9 ? 'brazos' : 'quieto', cara: t > GRANO ? 'sonrisa' : 'normal', habla: voz(t) });
};

// ═══ 2 · EL LABORATORIO DEL IMÁN (pausas 'iman' general, 1997): el físico entra por la izquierda con el tarro de la rana;
//     en «Since 1997» sube el año sobre el imán; la rana salta dentro del tarro; en «physicist» él levanta el tarro, la
//     mira y sonríe; Atom, a la derecha, lo señala ═══
const OI = { encuadre: 'iman', camara: 'general' };
const A97 = ⟨4.58⟩, FIS = ⟨7.90⟩;
fx(R2 + 0.15, 'pasos'); fx(A97, 'brillo');
const tarro = (x, y, t, k = 0) => { // x, y = la base
  R.rect(x - 7, y - 16, x + 7, y, K); R.rect(x - 6, y - 15, x + 6, y - 1, hex('#bfe0e8')); R.rect(x - 6, y - 4, x + 6, y - 1, hex('#8ac0d0'));
  R.rect(x - 8, y - 19, x + 8, y - 16, hex('#c8ccd8')); R.rect(x - 8, y - 19, x + 8, y - 19, K); for (let i = -6; i <= 6; i += 3) R.pset(x + i, y - 18, K);
  const sal = (t + k) % 1.6 < 0.35 ? Math.round(Math.sin((t + k) % 1.6 / 0.35 * Math.PI) * 4) : 0;
  RANA_M.forEach((fila, j) => { for (let i = 0; i < 13; i++) { const ch = fila[i]; if (ch === '.') continue; R.pset(x - 6 + i, y - 2 - (9 - j) - sal, { o: K, W: BL, K: K, G: hex('#5ab83a'), g: hex('#3a8a2a'), L: hex('#d8f0a0'), m: hex('#2a5a1a') }[ch]); } });
  R.rect(x - 5, y - 14, x - 4, y - 6, hex('#ffffff')); };
const r2 = (t) => {
  T.pausas(R, t, OI);
  const u = ease(tramo(t, R2 + 0.05, R2 + 1.9)), x = Math.round(lerp(-24, 62, u)), alza = t > FIS - 0.1;
  sombra(x + 7, 158, 7, 0.3);
  const f = R.actor(EL.fisico, x, 158, t, { dir: 1, anda: u > 0 && u < 1, sostiene: alza ? [x + 20, 116] : [x + 19, 134], sonrisa: t > FIS + 0.2, sorpresa: t > A97 && t < A97 + 0.6 });
  tarro(f.mano[0], f.mano[1] + 6, t);
  const ua = tramo(t, A97, A97 + 0.5);
  if (ua > 0) { const y = Math.round(lerp(60, 36, ease(ua))); luz(212, y - 7, 30, hex('#fff6c0'), 0.4 * ua, 14); R.numero('1997', 212, y, { tam: 16, centro: true }); }
  AT.atom(R, 272, 158, t, { s: 2, dir: -1, pose: t > FIS - 0.3 ? 'senala' : t > A97 ? 'senala' : 'quieto', cara: t > FIS ? 'sonrisa' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, OI);
};

// ═══ 3 · LA TAPA DEL IMÁN, DE CERCA (fondo local, 1997): la cabeza del imán vista desde arriba (el anillo de cobre con
//     sus tornillos y la boca escarchada), las tuberías y la consola con sus agujas; una varilla baja colgada del torno con
//     la rana en su cestita y se mete por la boca en «put a live frog inside»; en «powerful» las agujas suben y la
//     pantallita marca 16; en «one day» parpadean los pilotos; Atom mira desde la caja de la izquierda ═══
const TAPA = capaBuf(() => {
  // la pared de hormigón con sus juntas y las bandejas de cable
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y % 30 === 29 || x % 64 === 0) ? hex('#3a3e4a') : H(x >> 1, y >> 1, 121) < 0.12 ? hex('#4a4e5a') : H(x, y, 122) < 0.05 ? hex('#6a6e7a') : hex('#565a68'));
  for (let x = 0; x < 320; x++) { R.pset(x, 40, hex('#2a2e38')); R.pset(x, 41, hex('#8a8e9a')); R.pset(x, 46, hex('#2a2e38')); if (x % 6 === 0) R.rect(x, 41, x, 46, hex('#2a2e38')); }
  for (const [y, c] of [[43, '#c8303a'], [44, '#3a6ad8'], [45, '#e8b830']]) for (let x = 0; x < 320; x++) if (Math.sin(x * 0.05 + y) > -0.6) R.pset(x, y, hex(c));
  // las tuberías de helio con sus codos y la escarcha
  for (const [y, w] of [[60, 5], [72, 4]]) { R.rect(0, y - w, 90, y + w, hex('#8a8e9a')); R.rect(0, y - w, 90, y - w + 1, hex('#c8ccd8')); R.rect(0, y + w, 90, y + w, hex('#3a3e4a')); for (let x = 6; x < 90; x += 18) caja(x, y - w - 2, x + 3, y + w + 2, hex('#6a6e7a')); for (let x = 0; x < 90; x += 2) if (H(x, y, 123) < 0.3) R.pset(x, y - w + 2, hex('#e8f4ff')); }
  R.rect(84, 55, 96, 100, hex('#8a8e9a')); R.rect(84, 55, 85, 100, hex('#c8ccd8'));
  // el cuerpo del imán: un cilindro enorme, de acero, que sale por abajo
  for (let y = 98; y < 180; y++) for (let x = 40; x <= 280; x++) { const v = (x - 40) / 240; let c = v < 0.08 ? hex('#4a4e5a') : v < 0.3 ? hex('#a8acb8') : v < 0.45 ? hex('#d8dce8') : v < 0.85 ? hex('#8a8e9a') : hex('#5a5e6a'); if ((y - 98) % 26 === 25) c = hex('#3a3e4a'); R.pset(x, y, c); }
  for (let x = 48; x < 280; x += 20) for (const y of [130, 156]) { R.disco(x, y, 2, hex('#3a3e4a')); R.pset(x - 1, y - 1, hex('#e8ecf8')); }
  // la cabeza: el anillo de cobre en elipse, los tornillos y la boca
  for (let y = 60; y < 140; y++) for (let x = 36; x <= 284; x++) { const d = Math.hypot((x - 160) / 124, (y - 100) / 38); if (d >= 1) continue;
    let c = d > 0.93 ? hex('#7a4a22') : d > 0.86 ? hex('#e8a060') : d > 0.5 ? (((Math.atan2(y - 100, (x - 160) / 3.2) * 12 / Math.PI) | 0) % 2 ? hex('#c87a3a') : hex('#b86a30')) : d > 0.42 ? hex('#5a5e6a') : hex('#c8ccd8');
    if (d > 0.5 && d < 0.86 && y < 96 && H(x, y, 124) < 0.15) c = hex('#f0b878'); R.pset(x, y, c); }
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = Math.round(160 + Math.cos(a) * 124 * 0.68), y = Math.round(100 + Math.sin(a) * 38 * 0.68); R.disco(x, y, 2, hex('#3a3e4a')); R.pset(x - 1, y - 1, hex('#e8ecf8')); }
  // la boca: escarcha azul y el pozo oscuro
  for (let y = 80; y < 120; y++) for (let x = 100; x <= 220; x++) { const d = Math.hypot((x - 160) / 50, (y - 100) / 15); if (d >= 1) continue; R.pset(x, y, d > 0.82 ? (H(x, y, 125) < 0.5 ? hex('#e8f4ff') : hex('#bfe0f0')) : mez(hex('#06080e'), hex('#2a3a5a'), Math.max(0, (y - 100) / 15 + 0.3))); }
  // la consola de la derecha con sus diales y la pantallita
  caja(250, 50, 316, 120, hex('#c8c4b0')); R.rect(251, 51, 315, 54, hex('#e8e4d0')); R.rect(250, 120, 316, 124, hex('#6a6658'));
  for (const cx of [266, 298]) { R.disco(cx, 72, 10, K); R.disco(cx, 72, 9, hex('#f2eee2')); for (let k = 0; k < 7; k++) { const a = Math.PI * (1.1 + k * 0.13); R.pset(Math.round(cx + Math.cos(a) * 8), Math.round(72 + Math.sin(a) * 8), K); } }
  caja(258, 88, 308, 104, hex('#1a2a1a'));
});
const POTENTE = ⟨10.88⟩, DIA = ⟨12.18⟩, BAJA3 = ⟨8.82⟩;
fx(BAJA3, 'motor'); fx(POTENTE, 'zumbido'); fx(DIA, 'bip');
const r3 = (t) => {
  R.copiar(TAPA());
  const G = TAPA();
  // la niebla fría que sale de la boca
  for (let k = 0; k < 12; k++) { const u = (t * 0.25 + k / 12) % 1, x = Math.round(130 + H(k, 1, 126) * 60 + Math.sin(t + k) * 6), y = Math.round(98 - u * 50); R.disco(x, y, 3 + Math.round(u * 5), mez(hex('#d8ecff'), hex('#565a68'), u)); }
  // la varilla con la cestita que baja del torno y entra en la boca
  const b = ease(tramo(t, BAJA3, BAJA3 + 1.6)), cy = Math.round(lerp(64, 128, b));
  // el brazo de la grúa que sale de la consola (por debajo de la barra del año) y el carro del torno
  R.rect(150, 22, 250, 26, hex('#e8b830')); R.rect(150, 22, 250, 22, hex('#f8e070')); for (let x = 152; x < 250; x += 8) R.linea(x, 26, x + 4, 22, hex('#a87a20')); R.rect(244, 26, 250, 50, hex('#e8b830'));
  caja(152, 26, 168, 32, hex('#6a6e7a')); R.disco(160, 31, 2, hex('#3a3e4a')); R.pset(156, 28, Math.sin(t * 6) > 0 && b > 0 && b < 1 ? hex('#ff5a3a') : hex('#5a2a2a'));
  R.rect(159, 33, 161, cy - 12, hex('#c8ccd8')); R.rect(159, 33, 159, cy - 12, BL);
  rana(160, cy - 2, t, { s: 1, aburrida: true });
  R.rect(152, cy - 4, 168, cy, K); R.rect(153, cy - 3, 167, cy - 1, hex('#e8b830')); R.linea(152, cy - 4, 160, cy - 12, hex('#c8ccd8')); R.linea(168, cy - 4, 160, cy - 12, hex('#c8ccd8'));
  // lo que ya está dentro del pozo no se ve: se repone la tapa por delante de la boca
  const B = R.buf; for (let y = 100; y < 140; y++) for (let x = 148; x <= 172; x++) { const d = Math.hypot((x - 160) / 50, (y - 100) / 15); if (d >= 0.82) B[y * 320 + x] = G[y * 320 + x]; }
  if (b > 0.55) for (let y = 86; y < 100; y++) for (let x = 148; x <= 172; x++) { const d = Math.hypot((x - 160) / 50, (y - 100) / 15); if (d < 0.82 && y > 100 - (b - 0.55) * 30) B[y * 320 + x] = mez(B[y * 320 + x], hex('#06080e'), 0.5); }
  // las agujas suben en «powerful», la pantallita marca 16 y los pilotos parpadean
  const p = tramo(t, POTENTE, POTENTE + 0.7);
  for (const [cx, k] of [[266, 0], [298, 1]]) { const a = Math.PI * (1.1 + (0.1 + p * (0.62 + k * 0.1)) + Math.sin(t * 9 + k) * 0.02 * p); R.linea(cx, 72, Math.round(cx + Math.cos(a) * 7), Math.round(72 + Math.sin(a) * 7), hex('#c8303a')); R.pset(cx, 72, K); }
  if (p > 0) { R.numero(String(Math.round(lerp(0, 16, p))), 283, 101, { color: hex('#7aff8a'), centro: true }); luz(283, 96, 22, hex('#7aff8a'), 0.3 * p, 8); }
  for (let k = 0; k < 4; k++) { const on = t > DIA ? Math.floor(t * 4 + k) % 2 === 0 : k === 0; R.disco(262 + k * 14, 112, 2, on ? [hex('#e83a3a'), hex('#3ae84a'), hex('#e8d83a'), hex('#3a9ae8')][k] : hex('#4a4a4a')); if (on) luz(262 + k * 14, 112, 6, BL, 0.3); }
  if (p > 0) for (let k = 0; k < 3; k++) aros(160, 100, ((t - POTENTE) * 0.7 + k * 0.33) % 1, 20, 130, hex('#bff0ff'), 1, 0.31);
  // Atom, sobre una caja a la izquierda, mira y señala
  caja(14, 150, 70, 180, hex('#8a6a40')); R.rect(15, 151, 69, 152, hex('#b08a58')); R.linea(15, 151, 69, 179, hex('#6a4a28')); R.linea(69, 151, 15, 179, hex('#6a4a28'));
  AT.atom(R, 42, 150, t, { s: 2, dir: 1, pose: t > BAJA3 && t < POTENTE + 0.8 ? 'senala' : t > DIA ? 'brazos' : 'quieto', cara: t > POTENTE ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 4 · DENTRO DEL IMÁN (pausas 'iman' 'tubo', 1997): en «floated» la rana sube del portamuestras y flota en medio del
//     agujero, tan tranquila; en «without a scratch» se mira y destella; GAG: Atom se tira dentro, flota también y empieza
//     a girar como una peonza, mareado, mientras la rana lo mira aburrida ═══
const OT = { encuadre: 'iman', camara: 'tubo' };
const FLOTA = ⟨13.52⟩, RASGUNO = ⟨15.26⟩, ENTRA = ⟨15.70⟩;
fx(FLOTA, 'burbujas'); fx(ENTRA, 'boing'); fx(ENTRA + 0.7, 'whoosh');
const r4 = (t) => {
  const fl = tramo(t, FLOTA - 0.3, FLOTA + 0.3);
  T.pausas(R, t, { ...OT, flota: fl });
  const subida = ease(tramo(t, FLOTA, FLOTA + 1.0)), ry = Math.round(lerp(166, 116, subida) + Math.sin(t * 2.2) * 3 * subida), rx = 136 + Math.round(Math.sin(t * 0.9) * 2);
  const gira = t > ENTRA + 0.5;
  rana(rx, ry, t, { s: 2, dir: 1, aburrida: gira, parpadea: !gira });
  if (subida > 0 && subida < 1) for (let k = 0; k < 4; k++) R.pset(rx - 8 + k * 5, ry + 3 + ((k + Math.floor(t * 10)) % 3), hex('#bfe8ff'));
  if (t > RASGUNO - 0.3 && t < RASGUNO + 0.5) destello(rx + 10, ry - 16, Math.round(2 + 2 * Math.sin((t - RASGUNO + 0.3) / 0.8 * Math.PI)), hex('#fff6c0'));
  // Atom: cae por la boca, flota y gira como una peonza
  if (t > ENTRA) { const c = ease(tramo(t, ENTRA, ENTRA + 0.5)), ax = 186, ay = Math.round(lerp(40, 128, c) + Math.sin(t * 2.6) * 3 * (c >= 1 ? 1 : 0));
    const d = gira ? (Math.floor(t * 14) % 2 ? 1 : -1) : -1;
    if (gira) { for (let k = 0; k < 3; k++) { const a0 = t * 12 + k * 2.1; for (let a = 0; a < 1.6; a += 0.12) R.pset(Math.round(ax + Math.cos(a0 + a) * 18), Math.round(ay - 18 + Math.sin(a0 + a) * 5), hex('#e8f4ff')); }
      for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.1; R.pset(Math.round(ax + Math.cos(a) * 7), Math.round(ay - 44 + Math.sin(a) * 2), hex('#f0c040')); } }
    AT.atom(R, ax, ay, t, { s: 2, dir: d, pose: c < 1 ? 'brazos' : gira ? 'brazos' : 'saluda', cara: gira ? 'sorpresa' : 'sonrisa' }); }
  T.pausasDelante(R, t, { ...OT, flota: fl });
};

// ═══ 5 · LA MESA DEL ESTUDIO DE ATOM (estudio 'mesa'): Atom se señala en «just like yours» y le sale la gota encima; en
//     el centro, sobre un imán de herradura, flota una gota de agua; en «gently pushes» salen del imán flechitas que la
//     empujan hacia arriba; en «strong» el imán crece; en «beat gravity» la flecha roja de la gravedad tira hacia abajo y
//     pierde: la gota sube ═══
const OE = { encuadre: 'estudio', camara: 'mesa' };
const TUYA = ⟨18.66⟩, EMPUJA = ⟨19.26⟩, FUERTE = ⟨21.80⟩, GANA = ⟨23.56⟩;
fx(TUYA, 'burbujas'); fx(FUERTE, 'pop'); fx(GANA, 'boing');
const flecha = (x, y0, y1, c) => { const d = y1 < y0 ? -1 : 1; R.linea(x, y0, x, y1, c); R.linea(x + 1, y0, x + 1, y1, c); for (let k = 0; k < 3; k++) { R.rect(x - k, y1 - d * k, x + 1 + k, y1 - d * k, c); } };
const gota = (cx, cy, r, t) => { for (let y = cy - r * 2; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const dy = y - cy, w = dy >= 0 ? Math.sqrt(Math.max(0, r * r - dy * dy)) : r * (1 + dy / (r * 2)); if (Math.abs(x - cx) > w) continue; const e = Math.abs(x - cx) > w - 1.2 || (dy > 0 && dy > r - 1.2);
    R.pset(x, y, e ? hex('#1a4a8a') : (x - cx < -r * 0.3 && dy < 0 && dy > -r) ? hex('#bfe8ff') : dy > r * 0.4 ? hex('#3a7ad8') : hex('#5aa8f0')); }
  R.rect(cx - Math.round(r * 0.5), cy - Math.round(r * 0.4), cx - Math.round(r * 0.5) + 1, cy, BL); };
const iman = (cx, y, e) => { const w = Math.round(18 * e), h = Math.round(18 * e), g = Math.max(3, Math.round(5 * e)); // herradura abierta hacia arriba
  for (let yy = y - h; yy <= y; yy++) for (let x = cx - w; x <= cx + w; x++) { const dy = yy - (y - h * 0.45), r = Math.hypot(x - cx, Math.max(0, dy) * 1.2); const dentro = dy < 0 ? Math.abs(x - cx) <= w && Math.abs(x - cx) >= w - g * 2 : r <= w && r >= w - g * 2; if (!dentro) continue;
    const borde = dy < 0 ? (Math.abs(x - cx) === w || Math.abs(x - cx) === w - g * 2) : (r > w - 1 || r < w - g * 2 + 1); R.pset(x, yy, borde ? K : yy < y - h + g ? hex('#d8dce8') : x < cx ? hex('#e83a3a') : hex('#3a6ad8')); }
  return [cx - w + g, cx + w - g, y - h]; };
const r5 = (t) => {
  T.estudio(R, t, OE);
  const e = 1 + 0.45 * ease(tramo(t, FUERTE, FUERTE + 0.35)), [pi, pd, py] = iman(156, 146, e);
  const sube = ease(tramo(t, GANA, GANA + 0.6)), gy = Math.round(108 - 14 * sube + Math.sin(t * 2.4) * 1.5);
  // el campo: arcos punteados entre los polos y las flechitas que empujan
  const ue = tramo(t, EMPUJA, EMPUJA + 0.4);
  if (ue > 0) { for (let k = 0; k < 3; k++) { const r = 10 + k * 7 + ((t * 8) % 7); for (let a = Math.PI; a <= Math.PI * 2; a += 0.1) if (Math.floor(a * 10) % 2) R.pset(Math.round(156 + Math.cos(a) * r * e), Math.round(py - 2 + Math.sin(a) * r * 0.9), hex('#c8a8ff')); }
    const L = Math.round((5 + (e - 1) * 14 + sube * 5) * ue); for (const x of [pi - 2, 156, pd + 1]) flecha(x, py - 4, py - 4 - L, hex('#f0c040')); }
  gota(156, gy, 9, t);
  if (t > GANA - 0.3) { const L = Math.round(12 - sube * 4); flecha(178, gy - 18, gy - 18 + L, hex('#e83a3a')); luz(178, gy - 10, 10, hex('#ff8a8a'), 0.3); }
  if (sube > 0 && sube < 1) destello(156, gy - 20, 3, hex('#e8f4ff'));
  const yo = t > TUYA - 0.2 && t < EMPUJA + 0.4;
  const a = AT.atom(R, 204, 150, t, { s: 2, dir: -1, pose: yo ? 'brazos' : t > FUERTE - 0.2 && t < FUERTE + 0.8 ? 'senala' : t > GANA ? 'saluda' : 'senala', cara: t > GANA ? 'sonrisa' : yo ? 'guino' : 'normal', habla: voz(t) });
  if (t > TUYA && t < TUYA + 1.6) { const u = tramo(t, TUYA, TUYA + 0.3); R.icono('gota', Math.round(a.centro[0]) - 4, Math.round(a.centro[1]) - 36 - Math.round(u * 4), hex('#5aa8f0'), K, 2); }
  T.estudioDelante(R, t, OE);
};

// ═══ 6 · EL ESCENARIO DEL IG NOBEL (fondo local, 2000): telones rojos, candilejas, el atril y, en el pedestal bajo el
//     foco, la rana con pajarita; en «frog joke» llueve confeti y el público tira avioncitos de papel; en «Ig Nobel» la
//     rana hace una reverencia; Atom aplaude y se ríe a la derecha ═══
const ESCENARIO = capaBuf(() => {
  // la pared del fondo, oscura, y el telón de arriba con sus pliegues
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x + y) % 11 === 0 ? hex('#1e1428') : hex('#2a1e36'));
  const telon = (x0, x1, y0, y1, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = Math.sin((x + Math.sin(y * 0.05 + k) * 3) * 0.42 + k); R.pset(x, y, v > 0.7 ? hex('#e84a4a') : v > 0 ? hex('#b82a32') : v > -0.7 ? hex('#8a1a24') : hex('#5a0e18')); } };
  telon(0, 44, 0, 146, 1); telon(276, 319, 0, 146, 2);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 320; x++) { const fes = 26 + Math.round(6 * Math.abs(Math.sin(x * Math.PI / 40))); if (y > fes) continue; const v = Math.sin(x * 0.42 + y * 0.05); R.pset(x, y, y === fes ? hex('#5a0e18') : v > 0.7 ? hex('#e84a4a') : v > 0 ? hex('#b82a32') : hex('#8a1a24')); }
  for (let x = 0; x < 320; x += 40) for (let y = 30; y < 38; y++) R.pset(x + 20, y, hex('#e8b830'));
  for (const x of [44, 276]) for (let y = 90; y < 100; y++) R.rect(x - 4, y, x + 4, y, hex('#e8b830'));
  // el tablado de madera, el borde con sus candilejas
  for (let y = 120; y < 150; y++) for (let x = 0; x < 320; x++) { const z = (y - 120) / 30, xs = 160 + (x - 160) / (0.7 + z * 0.3); R.pset(x, y, Math.floor(xs / 14) % 2 ? hex('#8a5a30') : hex('#9a6a3a')); if (Math.round(xs) % 14 === 0) R.pset(x, y, hex('#5a3418')); }
  R.rect(0, 120, 319, 121, hex('#b07a48')); R.rect(0, 148, 319, 152, hex('#3a2414')); R.rect(0, 148, 319, 148, hex('#c08a50'));
  for (let x = 12; x < 320; x += 22) { caja(x - 4, 144, x + 4, 149, hex('#2a2a32')); R.rect(x - 3, 145, x + 3, 145, hex('#fff6c0')); }
  // la platea oscura
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hex('#120c18'));
  // el atril de madera, sin letras, con su micrófono
  caja(66, 92, 96, 122, hex('#6a3e20')); R.rect(67, 93, 95, 95, hex('#9a6a3a')); R.poligono([[62, 88], [100, 88], [96, 94], [66, 94]], hex('#8a5a30')); R.linea(88, 88, 92, 72, K); R.disco(92, 71, 2, hex('#3a3a44'));
  R.disco(81, 106, 6, hex('#c8a040')); R.disco(81, 106, 4, hex('#e8c060'));
  // el pedestal con su tela
  caja(142, 96, 178, 122, hex('#e8e4d8')); R.rect(143, 97, 177, 99, BL); R.rect(140, 92, 180, 96, hex('#3a5ab8')); R.rect(140, 92, 180, 92, hex('#6a8ae8')); for (let x = 142; x < 180; x += 6) R.rect(x, 96, x + 2, 100, hex('#3a5ab8'));
});
const BROMA = ⟨25.68⟩, IG = ⟨27.02⟩;
fx(BROMA, 'publico'); fx(BROMA + 0.6, 'papel'); fx(IG, 'brillo');
const r6 = (t) => {
  R.copiar(ESCENARIO());
  // el foco: un cono de luz sobre el pedestal, con motas
  for (let y = 0; y < 122; y++) { const w = 8 + y * 0.28; for (let x = Math.round(160 - w); x <= 160 + w; x++) if (!(y < 22 && x < 174) && dz(x, y, 0.3 + 0.1 * Math.sin(t * 2))) R.pset(x, y, mez(R.pget(x, y), hex('#fff6d0'), 0.45)); }
  luz(160, 94, 34, hex('#fff6d0'), 0.45, 12);
  for (let k = 0; k < 10; k++) { const y = (H(k, 1, 131) * 120 + t * 6) % 120, x = 160 + (H(k, 2, 131) - 0.5) * (12 + y * 0.5); if (y > 22) R.pset(Math.round(x), Math.round(y), hex('#fff6d0')); }
  // la rana con pajarita: hace la reverencia en «Ig Nobel»
  const rev = tramo(t, IG, IG + 0.7), b = Math.sin(rev * Math.PI);
  rana(160, 92 + Math.round(b * 3), t, { s: 2, pajarita: true, dir: 1, salta: 0 });
  if (rev > 0.3 && rev < 0.8) destello(176, 66, 3, hex('#fff0a0'));
  // el confeti y los avioncitos de papel
  const uc = t - BROMA;
  if (uc > 0) for (let k = 0; k < 40; k++) { const x = Math.round(40 + H(k, 1, 132) * 240 + Math.sin(t * 3 + k) * 4), y = Math.round(-6 + (uc * (30 + H(k, 2, 132) * 30)) - H(k, 3, 132) * 40); if (y < 0 || y > 150 || zonaAtom(x, y) || (y < 22 && x < 174)) continue; R.rect(x, y, x + (Math.sin(t * 8 + k) > 0 ? 1 : 0), y, hex(['#e84a6a', '#f0c040', '#3ab8e8', '#7ae84a', '#c87aff'][k % 5])); }
  for (let k = 0; k < 2; k++) { const u = tramo(t, BROMA + 0.3 + k * 0.5, BROMA + 1.8 + k * 0.5); if (u <= 0 || u >= 1) continue; const x = Math.round(lerp(60 + k * 120, 120 + k * 50, u)), y = Math.round(170 - Math.sin(u * Math.PI) * 70 - u * 20);
    R.poligono([[x - 5, y], [x + 4, y - 1], [x - 3, y - 4]], BL); R.poligono([[x - 5, y], [x + 4, y - 1], [x - 2, y + 2]], hex('#c8ccd8')); }
  // Atom aplaude y se ríe
  const apl = t > BROMA && t < IG + 1;
  AT.atom(R, 236, 122, t, { s: 2, dir: -1, pose: apl ? (Math.floor(t * 7) % 2 ? 'brazos' : 'sostiene') : 'senala', cara: t > BROMA ? 'sonrisa' : 'normal', habla: voz(t) });
  // el público, por delante: cabezas a contraluz que se mueven y alguna mano que tira el avión
  for (let k = 0; k < 15; k++) { const x = 8 + k * 22 + (k % 2) * 6, bob = Math.round(Math.sin(t * (uc > 0 && uc < 2 ? 9 : 1.5) + k) * (uc > 0 && uc < 2 ? 2 : 0.6)), y = 172 - (k % 2) * 4 + bob;
    R.disco(x, y, 8, hex('#06040a')); R.rect(x - 11, y + 6, x + 11, 179, hex('#06040a')); R.pset(x - 3, y - 6, hex('#3a2a4a')); R.pset(x - 4, y - 5, hex('#3a2a4a')); }
  if (uc > 0.2 && uc < 1.4) for (const x of [74, 194]) { R.rect(x, 150, x + 2, 162, hex('#06040a')); R.disco(x + 1, 149, 2, hex('#06040a')); }
};

// ═══ 7 · LA MEDALLA (fondo local, 2010): una mesa de terciopelo azul con la caja de madera que se abre; en «ten years
//     before» el número corre de 2000 a 2010; en «won a real Nobel» brilla la medalla de oro (un perfil genérico, sin
//     letras) junto a la carpeta del diploma; la rana sube a la mesa de dos saltos y se sienta a su lado; Atom se queda
//     boquiabierto ═══
const MESA = capaBuf(() => {
  // la pared oscura con luces desenfocadas (bokeh)
  for (let y = 0; y < 116; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#1a1424'), hex('#3a2a3a'), y / 116 + (H(x >> 3, y >> 3, 141) - 0.5) * 0.15));
  for (let k = 0; k < 18; k++) { const x = Math.round(H(k, 1, 142) * 320), y = Math.round(24 + H(k, 2, 142) * 80), r = 5 + Math.round(H(k, 3, 142) * 9); if (zonaAtom(x, y - r) || (y - r < 22 && x < 180)) continue; const c = [hex('#e8b860'), hex('#c87a8a'), hex('#8a8ae8')][k % 3]; luz(x, y, r, c, 0.5); R.disco(x, y, Math.round(r * 0.5), mez(c, hex('#2a1e2e'), 0.5)); }
  // el terciopelo azul de la mesa, con pliegues y su brillo
  for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.03 + y * 0.12) * 0.5 + (H(x, y, 143) - 0.5) * 0.4; R.pset(x, y, v > 0.35 ? hex('#3a4aa8') : v > -0.2 ? hex('#2a3888') : hex('#1e2a6a')); }
  R.rect(0, 116, 319, 117, hex('#5a6ad8'));
  // la carpeta de piel del diploma, entreabierta, con su cinta
  R.poligono([[220, 150], [286, 146], [292, 168], [226, 172]], hex('#5a2418')); R.poligono([[224, 148], [284, 144], [288, 162], [228, 166]], hex('#f2eee2'));
  for (let k = 0; k < 4; k++) R.linea(234, 152 + k * 3, 276, 150 + k * 3, hex('#c8c4b4')); R.disco(270, 160, 4, hex('#c8303a')); R.linea(270, 164, 266, 172, hex('#c8303a')); R.linea(271, 164, 276, 172, hex('#c8303a'));
});
const GANO = ⟨28.98⟩, SALTA1 = ⟨29.90⟩;
fx(R7 + 0.1, 'cerrojo'); fx(GANO, 'brillo'); fx(SALTA1, 'boing');
const r7 = (t) => {
  R.copiar(MESA());
  // el bokeh que respira
  for (let k = 0; k < 6; k++) { const x = 30 + k * 50, y = 60 + (k % 2) * 30; luz(x, y, 10, hex('#e8c880'), 0.15 + 0.1 * Math.sin(t * 1.5 + k)); }
  // la caja: la base y la tapa que se abre (gira hacia atrás)
  const ab = ease(tramo(t, R7 + 0.05, R7 + 0.6));
  caja(110, 124, 202, 150, hex('#7a4a22')); R.rect(111, 125, 201, 127, hex('#a86a38')); R.rect(114, 128, 198, 146, hex('#e8dcc0')); for (let y = 129; y < 146; y += 2) R.rect(115, y, 197, y, hex('#d8ccb0'));
  // la medalla con su cinta y el perfil genérico
  const mx = 156, my = 137, br = tramo(t, GANO, GANO + 0.5);
  R.poligono([[mx - 6, 128], [mx + 6, 128], [mx + 2, my - 8], [mx - 2, my - 8]], hex('#3a6ad8'));
  R.disco(mx, my, 11, hex('#8a6a1a')); R.disco(mx, my, 10, hex('#e8b830')); R.disco(mx - 1, my - 1, 8, hex('#f0c84a'));
  R.disco(mx, my - 2, 3, hex('#c89a2a')); R.rect(mx - 2, my + 1, mx + 3, my + 4, hex('#c89a2a')); R.pset(mx + 3, my - 2, hex('#c89a2a'));
  for (let a = 0; a < 40; a++) { const p = a / 40 * Math.PI * 2; if (a % 2) R.pset(Math.round(mx + Math.cos(p) * 8.6), Math.round(my + Math.sin(p) * 8.6), hex('#c89a2a')); }
  if (br > 0) { luz(mx, my, 40, hex('#fff0b0'), 0.5 * Math.sin(br * Math.PI) + 0.15); destello(mx + 6, my - 6, Math.round(2 + 4 * Math.sin(br * Math.PI)), BL); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + t; R.pset(Math.round(mx + Math.cos(a) * (16 + br * 6)), Math.round(my + Math.sin(a) * (16 + br * 6)), hex('#fff0a0')); } }
  // la tapa (por encima de la base, de pie según se abre)
  const th = Math.round(lerp(4, 30, ab)), ty = 124 - th;
  caja(110, ty, 202, 124, hex('#6a3e1c')); R.rect(112, ty + 2, 200, 124 - 2, ab > 0.5 ? hex('#3a4aa8') : hex('#8a5a30')); R.rect(110, ty, 202, ty, hex('#a86a38'));
  // el año que corre
  const uy = tramo(t, R7 + 0.1, GANO), anyo = 2000 + Math.round(10 * uy);
  if (t < GANO + 1.2) { const v = 1 - tramo(t, GANO + 0.6, GANO + 1.2); luz(160, 64, 40, hex('#fff6c0'), 0.3 * v, 14); if (v > 0.1) R.numero(String(anyo), 160, Math.round(70 + (1 - v) * 10), { tam: 16, centro: true }); }
  // la rana: dos saltos desde la derecha y se sienta junto a la medalla
  const s1 = tramo(t, SALTA1, SALTA1 + 0.4), s2 = tramo(t, SALTA1 + 0.5, SALTA1 + 0.9);
  const rx = Math.round(lerp(lerp(340, 266, s1), 214, s2)), ry = Math.round(lerp(176, 150, s2) - Math.sin(s1 * Math.PI) * 18 * (s2 > 0 ? 0 : 1) - Math.sin(s2 * Math.PI) * 22);
  if (s1 > 0) { if (s2 >= 1) sombra(rx, ry + 1, 10, 0.3); rana(rx, ry, t, { s: 2, dir: -1, salta: s1 < 1 ? s1 : s2 < 1 ? s2 : 0 }); }
  // Atom, a la izquierda, boquiabierto y luego aplaude
  AT.atom(R, 62, 176, t, { s: 2, dir: 1, pose: t > GANO && t < SALTA1 ? 'senala' : t > SALTA1 + 1 ? 'brazos' : 'quieto', cara: t > GANO ? 'sorpresa' : 'normal', habla: voz(t) });
};

const año = (t) => (t < R2 ? 2026 : t < R6 ? 1997 : t < R7 ? 2000 : 2000 + Math.round(10 * tramo(t, R7 + 0.1, GANO)));
T.rodar(E, R, [[0, r1], [R2, r2], [R3, r3], [R4, r4], [R5, r5], [R6, r6], [R7, r7]], { efectos, año });
'''

E = {}
E['qe-xmen'] = ('Los X-Men', '''// QE-XMEN (frases 19–21): los X-Men, Xavier y Magneto. Dieciséis planos:
// 1. la escalinata de la mansión al atardecer: la puerta se abre y bajan los seis X-Men; en «X-Men» (el golpe) la luz y
// los puños arriba;  2. los once pósters de la pared de Atom: en «2000» el primero, y los años suben hasta 2019; en
// «same actors» se encienden los mismos personajes en varios pósters;  3. la tele de Atom: el final del tráiler en
// cortes (Doom, Thor, un Centinela) y en «Cyclops» Cíclope con el visor encendido;  4. el patio de prácticas: en «fires»
// el rayo del visor tumba seis latas y en «holds them back» se corta; un alumno aplaude;  5. el vestíbulo en ruinas, en
// gris (2014): en «alive again» Cíclope aparece en el rellano y en «rewritten» una ola de color lo deja como nuevo;
// Lobezno sonríe;  6. el jardín de la mansión: los héroes forman un círculo, pasa la sombra de un Centinela y en «to me,
// my X-Men» Cíclope alza los brazos y grita;  7. Cerebro: Xavier llega al centro, se pone el casco en «Charles Xavier» y
// en «Xavier» la esfera se llena de mentes;  8. el aula: Xavier entra en «telepath», sonríe y en «live together» un
// alumno y una alumna azul chocan la mano;  9. la parada del autobús: en «isn't in the final trailer» cambia el póster
// por el de noviembre y en «posters» se enciende y una chica le hace una foto;  10. la pizarra: la claqueta en
// «directors» y Bestia dibuja un corazón bajo la cabecita de tiza en «summed him up»;  11. la biblioteca: tres X-Men
// discuten y en «conscience» el aro dorado de Xavier los calma;  12. la terraza de noche: las farolas tiemblan en «as
// always» y Magneto baja y se posa a un paso de Xavier en «stands Magneto»;  13. la mesa de ajedrez del parque: ríen en
// «friend from their youth», la pieza de Magneto tumba la de Xavier en «great rival» y Magneto se da la vuelta en
// «accept them»;  14. el monasterio nevado (2014): llegan juntos en «together» y en «Days of Future Past» los focos de
// las naves barren el patio;  15. las ruinas: espalda con espalda, el escudo de cascotes en «fighting», la palma del
// Centinela en «Sentinels» y el escáner rojo en «mutant hunting»;  16. el campo de batalla (2026): los Centinelas
// estrenan diseño en «giants», Doom aparece y los ojos se vuelven verdes en «Doom's command», y Magneto levanta los
// cascotes en «two old friends».''',
    IMPORTS + W('qe-xmen', COMUN + CAMPO + XMEN))
E['qe-rana'] = ('La rana que flotó', '''// QE-RANA (frase 22), PAUSA «fíjate»: el granito de verdad de Magneto (la rana que flotó en un imán). Siete planos:
// 1. el campo de batalla de qe-xmen congelado en gris azulado: Atom llega, Magneto vuelve a color en «Magneto's» y le
// sale un granito dorado en «grain of truth»;  2. el laboratorio del imán (1997): el físico entra con la rana en un
// tarro, sube el 1997 y en «physicist» la levanta;  3. la tapa del imán: la rana baja en su cestita por la boca en «put a
// live frog inside» y en «powerful» las agujas suben hasta 16;  4. dentro del imán: la rana flota en «floated» y, en el
// GAG, Atom se tira dentro y gira como una peonza mientras la rana lo mira aburrida;  5. la mesa del estudio: Atom se
// señala en «just like yours», las flechitas del imán empujan la gota en «gently pushes», el imán crece en «strong» y la
// gota vence a la gravedad en «beat gravity»;  6. el escenario del Ig Nobel (2000): confeti y avioncitos en «frog joke»
// y la rana con pajarita hace la reverencia en «Ig Nobel»;  7. la medalla (2010): el año corre a 2010 y la medalla
// brilla en «won a real Nobel»; la rana sube a la mesa de dos saltos.''',
    IMPORTS + W('qe-rana', COMUN + CAMPO + RANA))
