"""Ep56 · escenas del grupo 1: uf-gancho y uf-cajas (primer borrador, con el movimiento hecho).

Los instantes se escriben como en('marca', fracción). Para no equivocarse al pasar de los tiempos de la voz inglesa
(atomo/build/largo/ep56/linea.json, relativos a la escena) a fracciones de frase, el cuerpo de cada escena usa la marca
«⟨t⟩» (segundos de escena) y este módulo la sustituye por en('marca', fracción) con las marcas de marcas-ep56.json.
"""
import json
import os
import re

_RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_MARCAS = json.load(open(os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep56.json')))


def _en(id_, cuerpo):
    m = _MARCAS[id_]['marcas']
    frases = sorted([(v, k) for k, v in m.items() if not k.endswith('_fin')])

    def rep(mo):
        t = float(mo.group(1))
        cand = [f for f in frases if f[0] <= t + 1e-6]
        a, k = cand[-1] if cand else frases[0]
        b = m[k + '_fin']
        return "en('%s', %s)" % (k, ('%.4f' % ((t - a) / (b - a))).rstrip('0').rstrip('.'))
    return re.sub(r'⟨([0-9.]+)⟩', rep, cuerpo)


# ── lo común a las dos escenas: ayudas, fondos de inserto (mesa con pared y objetos) ────────────────────────────────
COMUN = r'''
// ── ayudas ──────────────────────────────────────────────────────────────────────────────────────────────────────
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y, k = 0) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy); const p = hh(xi, yi, k), q = hh(xi + 1, yi, k), r = hh(xi, yi + 1, k), s = hh(xi + 1, yi + 1, k); return p + (q - p) * sx + (r - p) * sy + (p - q - r + s) * sx * sy; };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tr = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;
const mez = (c1, c2, u) => (0xff000000 | (Math.round(((c1 >> 16) & 255) * (1 - u) + ((c2 >> 16) & 255) * u) << 16) | (Math.round(((c1 >> 8) & 255) * (1 - u) + ((c2 >> 8) & 255) * u) << 8) | Math.round((c1 & 255) * (1 - u) + (c2 & 255) * u)) >>> 0;
const NEGRO = 0xff000000 >>> 0, BLANCO = 0xffffffff >>> 0;
const osc = (c, f) => mez(c, NEGRO, 1 - f);
const K = hex('#14101a');
const P = (x, y, c) => R.pset(Math.round(x), Math.round(y), c);
const BF = {};
const horno = (k, f) => { if (!BF[k]) { const bb = R.nuevo(), prev = R.usar(bb); f(); R.usar(prev); BF[k] = bb; } R.copiar(BF[k]); };
const ease = (u) => u * u * (3 - 2 * u);
const tw = (t, a, b) => ease(tramo(t, a, b));
const voz = (t) => { const e = E.energia ? E.energia(t) : 0; return e > 0.08 ? Math.min(1, e * 2.5) : 0; };
const atom = (x, s, t, o = {}) => T.AT.atom(R, x, s, t, { habla: voz(t), ...o });
// el vapor de una taza (x, y la boca)
const vapor = (x, y, t, alto = 16, c = hex('#e8e4dc')) => { for (let k = 0; k < 7; k++) { const v = (t * 0.45 + k / 7) % 1, px = x + Math.sin(t * 1.7 + k * 1.3 + v * 5) * (1 + v * 3), py = y - v * alto; if (tr(Math.round(px), Math.round(py), 1 - v)) P(px, py, c); } };
// motas de polvo en un haz (cx, cy centro; rx, ry)
const motas = (t, cx, cy, rx, ry, n, c) => { for (let k = 0; k < n; k++) { const a = hh(k, 3) * 6.28 + t * (0.1 + hh(k, 4) * 0.2), r = hh(k, 5); const x = cx + Math.cos(a) * rx * r + Math.sin(t * 0.7 + k) * 3, y = cy + Math.sin(a * 1.3) * ry * r - ((t * 2 + k * 7) % 12) + 6; if (Math.sin(t * 3 + k * 2) > -0.3) P(x, y, c); } };
// una taza (x centro, y la base), con el café dentro y el asa
const taza = (x, y, col = '#c84a3a') => { const c = hex(col); R.rect(x - 5, y - 9, x + 4, y, K); R.rect(x - 4, y - 8, x + 3, y - 1, c); R.rect(x - 4, y - 8, x - 3, y - 1, mez(c, BLANCO, 0.3)); R.rect(x + 2, y - 8, x + 3, y - 1, osc(c, 0.7)); R.rect(x - 4, y - 8, x + 3, y - 8, hex('#3a2418')); R.rect(x + 5, y - 7, x + 7, y - 7, K); R.rect(x + 7, y - 7, x + 7, y - 3, K); R.rect(x + 5, y - 3, x + 7, y - 3, K); R.pset(x + 6, y - 5, c); R.rect(x - 4, y + 1, x + 5, y + 1, osc(R.pget(x, y + 1) || K, 0.6)); };
// un bote de lápices
const bote = (x, y) => { const pal = ['#d8b030', '#c84a3a', '#3a6ab8', '#4a9a5a', '#e0e0e0']; for (let k = 0; k < 5; k++) { const lx = x - 3 + k * 2 + (k % 2), ly = y - 12 - (k % 3) * 2; R.linea(lx, ly, lx + (k - 2), y - 7, K); R.pset(lx, ly, hex(pal[k])); R.pset(lx, ly + 1, hex(pal[k])); } R.rect(x - 5, y - 8, x + 5, y, K); R.rect(x - 4, y - 7, x + 4, y - 1, hex('#5a6a7a')); R.rect(x - 4, y - 7, x - 3, y - 1, hex('#7a8a9a')); R.rect(x - 4, y - 7, x + 4, y - 7, hex('#8a9aaa')); };
// un taco de notas amarillas (sin letras)
const notas = (x, y, col = '#e8d050') => { const c = hex(col); R.rect(x, y, x + 10, y + 8, K); R.rect(x + 1, y + 1, x + 9, y + 7, c); R.rect(x + 1, y + 6, x + 9, y + 7, osc(c, 0.85)); R.rect(x + 3, y + 3, x + 7, y + 3, osc(c, 0.75)); };
// una pila de carpetas con pestañas de colores
const pila = (x, y, n = 4) => { const tabs = ['#c84a3a', '#3a6ab8', '#d8b030', '#4a9a5a']; for (let k = 0; k < n; k++) { const yy = y - k * 3, xx = x + ((k * 5) % 3) - 1; R.rect(xx - 1, yy - 3, xx + 25, yy, K); R.rect(xx, yy - 2, xx + 24, yy - 1, hex(k % 2 ? '#d8b878' : '#c8a868')); R.rect(xx, yy - 2, xx + 24, yy - 2, hex('#ecd4a0')); R.rect(xx + 4 + k * 4, yy - 4, xx + 8 + k * 4, yy - 3, hex(tabs[k % 4])); } };
// la grapadora
const grapadora = (x, y) => { R.rect(x, y - 4, x + 16, y, K); R.rect(x + 1, y - 3, x + 15, y - 1, hex('#3a3e48')); R.rect(x + 1, y - 3, x + 15, y - 3, hex('#6a7080')); R.rect(x + 1, y - 6, x + 13, y - 4, K); R.rect(x + 2, y - 5, x + 12, y - 5, hex('#c83a3a')); };
// clips sueltos
const clips = (x, y) => { for (const [dx, dy] of [[0, 0], [5, 2], [9, -1]]) { R.rect(x + dx, y + dy, x + dx + 3, y + dy, hex('#c8ccd8')); R.rect(x + dx, y + dy + 1, x + dx + 3, y + dy + 1, hex('#8a8e9a')); } };

// ── EL TABLERO de una mesa en perspectiva (de y H al borde de abajo), con vetas, juntas de tabla, manchas y un charco
// de luz de la lámpara en (lx, ly); mad: 'roble' | 'nogal' | 'gris' | 'verde' (escritorio con vade de cuero verde)
const MADERAS = { roble: ['#7a4e2c', '#8e5c34', '#a06c3e', '#5a361c'], nogal: ['#4a2e1e', '#5a3a26', '#6a4630', '#34200f'], gris: ['#585c64', '#646870', '#72767e', '#40444a'] };
function tablero(H, mad, lx, ly) {
  const M = MADERAS[mad].map(hex); let prev = -1;
  for (let y = H; y < 180; y++) {
    const prof = (y - H) / (180 - H), tabla = Math.floor(Math.pow(prof, 0.85) * 5);
    for (let x = 0; x < 320; x++) {
      const g = vn(x * 0.035 + tabla * 13.7 + Math.sin(y * 0.3) * 0.2, (y - H) * 0.9 / (0.35 + prof), 7 + tabla), f = vn(x * 0.2, y * 0.8, 3 + tabla);
      let c = g > 0.64 ? M[2] : g > 0.36 ? M[1] : M[0];
      if (f > 0.86) c = mez(c, M[3], 0.6); else if (f < 0.06) c = mez(c, M[2], 0.5);
      R.pset(x, y, c);
    }
    if (tabla !== prev && prev >= 0) { R.rect(0, y, 319, y, M[3]); R.rect(0, y + 1, 319, y + 1, mez(M[2], BLANCO, 0.12)); }
    prev = tabla;
  }
  R.rect(0, H, 319, H, M[3]); R.rect(0, H + 1, 319, H + 1, mez(M[2], BLANCO, 0.2));
  // marcas de tazas y arañazos
  for (const [cx, cy, r] of [[34, H + 30, 6], [292, H + 44, 5]]) for (let a = 0; a < 40; a++) { const px = Math.round(cx + Math.cos(a / 40 * 6.28) * r), py = Math.round(cy + Math.sin(a / 40 * 6.28) * r * 0.45); if (py < 180 && hh(a, cx) > 0.25) R.pset(px, py, M[3]); }
  for (let k = 0; k < 9; k++) { const x0 = Math.round(hh(k, 21) * 300), y0 = Math.round(H + 6 + hh(k, 22) * (170 - H)), l = 4 + Math.round(hh(k, 23) * 10); R.linea(x0, y0, x0 + l, y0 + (k % 3) - 1, mez(M[2], BLANCO, 0.18)); }
  // el charco de luz de la lámpara
  if (lx != null) for (let y = H; y < 180; y++) for (let x = 0; x < 320; x++) { const g = 1 - Math.hypot((x - lx) / 120, (y - ly) / 46); if (g > 0 && tr(x, y, Math.min(1, g * 1.4))) R.pset(x, y, mez(R.pget(x, y), hex('#ffd890'), 0.22)); }
}
// la pared de bloques de hormigón pintados
function paredBloques(y0, y1, base) {
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor(y / 9), off = (fila % 2) * 13, junta = (y % 9 === 8) || ((x + off) % 26 === 25), n = hh(x >> 1, y >> 1, 3);
    R.pset(x, y, junta ? osc(base, 0.8) : n > 0.88 ? mez(base, BLANCO, 0.06) : n < 0.1 ? osc(base, 0.93) : base);
  }
}
// pared A: estanterías de archivo en penumbra (cajas con etiqueta, archivadores de anillas) y un pilar tranquilo a la
// derecha (la zona de Atom)
function paredEstanteria(H) {
  paredBloques(0, H, hex('#2e3442'));
  const cols = ['#8a6e4a', '#9a7c54', '#7a6042', '#a88a5e', '#6e5a44', '#b49a70'].map(hex), anillas = ['#7a2a2a', '#2a4a7a', '#2a5a3a', '#5a5a62', '#8a6a2a'].map(hex);
  for (const [x0, x1] of [[4, 90], [98, 184], [192, 264]]) {
    R.rect(x0, 24, x0 + 2, H, hex('#5a606c')); R.rect(x1 - 2, 24, x1, H, hex('#444a56'));
    for (let sy = 50; sy < H - 2; sy += 27) {
      let x = x0 + 4;
      while (x < x1 - 12) {
        const w = 12 + Math.floor(hh(x, sy, 1) * 9), alto = 11 + Math.floor(hh(x, sy, 2) * 6); if (x + w > x1 - 4) break;
        if (hh(x, sy, 5) < 0.22) { for (let b = 0; b < 4; b++) { const bc = anillas[Math.floor(hh(x + b, sy, 6) * 5)]; R.rect(x + b * 3, sy - 17, x + b * 3 + 2, sy - 1, osc(bc, 0.8)); R.pset(x + b * 3 + 1, sy - 13, hex('#b8b8b8')); R.rect(x + b * 3 + 1, sy - 7, x + b * 3 + 1, sy - 5, hex('#3a3a40')); } x += 15; continue; }
        const c = osc(cols[Math.floor(hh(x, sy, 3) * cols.length)], 0.72);
        R.rect(x, sy - alto, x + w, sy - 1, c); R.rect(x, sy - alto, x + w, sy - alto, mez(c, BLANCO, 0.15)); R.rect(x + w, sy - alto, x + w, sy - 1, osc(c, 0.6)); R.rect(x, sy - alto + 2, x, sy - 1, mez(c, BLANCO, 0.08));
        R.rect(x + 3, sy - alto + 3, x + w - 4, sy - alto + 6, hex('#9a968c')); R.rect(x + 4, sy - alto + 4, x + w - 6, sy - alto + 4, hex('#5a5a62'));
        if (hh(x, sy, 7) > 0.6) R.rect(x + w - 3, sy - alto + 1, x + w - 2, sy - 2, hex('#8a2a22'));
        x += w + 2 + Math.floor(hh(x, sy, 4) * 3);
      }
      R.rect(x0, sy, x1, sy + 2, hex('#6a707c')); R.rect(x0, sy, x1, sy, hex('#8a909c')); R.rect(x0, sy + 3, x1, sy + 3, hex('#1a1e26'));
    }
  }
  for (let y = 0; y <= H; y++) for (let x = 270; x < 320; x++) R.pset(x, y, x < 273 ? hex('#3c4252') : x > 316 ? hex('#262a34') : hh(x >> 2, y >> 2, 9) > 0.92 ? hex('#30363f') : hex('#343a48'));
}
// pared B: yeso cálido con un tablón de corcho lleno de papeles clavados (sin letras), una foto de la luz naranja, un
// mapa con chinchetas y el hilo rojo; el zócalo de madera abajo
function paredCorcho(H) {
  const base = hex('#8a8070');
  for (let y = 0; y <= H; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y >> 1, 2), m = vn(x * 0.05, y * 0.05, 2); R.pset(x, y, n > 0.9 ? mez(base, BLANCO, 0.06) : n < 0.08 ? osc(base, 0.93) : m > 0.75 ? mez(base, BLANCO, 0.025) : base); }
  R.rect(0, H - 6, 319, H - 1, hex('#5a4434')); R.rect(0, H - 6, 319, H - 6, hex('#7e624a')); R.rect(0, H - 2, 319, H - 2, hex('#3a2a1e'));
  const x0 = 14, y0 = 26, x1 = 200, y1 = H - 16;
  R.rect(x0 - 3, y0 - 3, x1 + 3, y1 + 3, hex('#6a4a2a')); R.rect(x0 - 3, y0 - 3, x1 + 3, y0 - 3, hex('#8e6c44')); R.rect(x0 - 3, y1 + 3, x1 + 3, y1 + 3, hex('#3a2a18'));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = hh(x, y, 11); R.pset(x, y, n > 0.82 ? hex('#c89a64') : n < 0.2 ? hex('#8a643a') : hex('#ae824c')); }
  const pin = (x, y, c) => { R.pset(x, y, hex(c)); R.pset(x + 1, y, hex(c)); R.pset(x, y + 1, osc(hex(c), 0.6)); R.pset(x + 1, y - 1, BLANCO); };
  const PAP = [[22, 34, 22, 28, 'doc'], [50, 40, 26, 20, 'foto'], [84, 31, 20, 26, 'doc'], [110, 42, 32, 24, 'mapa'], [150, 32, 18, 24, 'doc'], [174, 44, 20, 15, 'ficha'], [28, 66, 20, 14, 'ficha'], [128, 70, 22, 16, 'foto'], [62, 64, 22, 18, 'doc'], [160, 64, 26, 18, 'doc']];
  for (const [x, y, w, h, tipo] of PAP) {
    if (y + h > y1 - 1) continue;
    R.rect(x + 1, y + 1, x + w + 1, y + h + 1, hex('#6a4828'));
    if (tipo === 'foto') { R.rect(x, y, x + w, y + h, hex('#f0ece0')); R.rect(x + 2, y + 2, x + w - 2, y + h - 5, hex('#1e2448')); for (let k = 0; k < 6; k++) R.pset(x + 3 + Math.round(hh(k, x) * (w - 6)), y + 3 + Math.round(hh(k, y) * (h - 9)), hex('#8a8ab0')); R.disco(x + w * 0.6, y + h * 0.38, 2, hex('#ff8a2a')); R.pset(Math.round(x + w * 0.6), Math.round(y + h * 0.38), hex('#ffe0a0')); }
    else if (tipo === 'mapa') { R.rect(x, y, x + w, y + h, hex('#a8c8d8')); R.poligono([[x + 4, y + 5], [x + 20, y + 3], [x + 27, y + 12], [x + 18, y + h - 4], [x + 6, y + h - 6]], hex('#d8c898')); R.linea(x + 8, y + 8, x + 22, y + 15, hex('#4a7ab0')); pin(x + 17, y + 12, '#e83a2a'); }
    else { R.rect(x, y, x + w, y + h, tipo === 'ficha' ? hex('#f0e6b8') : hex('#eeeae0')); for (let yy = y + 3, k = 0; yy < y + h - 2; yy += 3, k++) R.rect(x + 2, yy, x + 2 + Math.round((w - 5) * (0.5 + 0.5 * hh(k, x + y))), yy, (k + x) % 4 === 1 ? hex('#16161c') : hex('#9a9aa2')); }
    pin(x + (w >> 1), y + 1, ['#e83a2a', '#3a6ae8', '#e8c83a'][(x >> 3) % 3]);
  }
  R.linea(61, 41, 127, 54, hex('#c8302a')); R.linea(127, 54, 139, 71, hex('#c8302a')); R.linea(139, 71, 159, 33, hex('#c8302a'));
  // a la derecha: el interruptor, la rejilla del aire y un escudo enmarcado (lejos de la zona de Atom)
  R.rect(214, 86, 220, 96, K); R.rect(215, 87, 219, 95, hex('#e8e4d8')); R.rect(217, 89, 217, 92, hex('#9a968a'));
  R.rect(222, 26, 262, 40, K); R.rect(223, 27, 261, 39, hex('#a49a8a')); for (let y = 29; y < 39; y += 2) R.rect(225, y, 259, y, hex('#5a5248'));
  R.rect(226, 52, 262, 88, K); R.rect(227, 53, 261, 87, hex('#6a4a2a')); R.rect(229, 55, 259, 85, hex('#1e2a4a')); T.a_escudo(R, 244, 70, 12, 'pentagono');
}
// pared C: verde oscuro con friso de madera y una ventana con persiana veneciana (la tarde entra en rayas)
function paredPersiana(H) {
  const base = hex('#3e4e4a');
  // papel pintado de rayas finas con un motivo de rombos pequeños
  for (let y = 0; y <= H; y++) for (let x = 0; x < 320; x++) { const r = x % 12, n = hh(x >> 1, y >> 1, 4); let c = r === 0 ? osc(base, 0.85) : r === 6 ? mez(base, BLANCO, 0.05) : base; if ((x % 12 === 3 || x % 12 === 9) && (y + (x % 24 < 12 ? 0 : 8)) % 16 === 4) c = mez(base, hex('#c8b070'), 0.35); if (n > 0.95) c = osc(c, 0.92); R.pset(x, y, c); }
  // dos cuadros: una foto del desierto y un diploma (sin letras), y el perchero con una gabardina
  R.rect(108, 30, 146, 60, K); R.rect(109, 31, 145, 59, hex('#8a6a3a')); R.rect(111, 33, 143, 57, hex('#e8a860')); R.rect(111, 46, 143, 57, hex('#b05a3a')); R.rect(111, 44, 143, 46, hex('#7a3a4a')); R.disco(128, 44, 4, hex('#ffe0a0')); R.rect(118, 40, 121, 46, hex('#5a2a3a'));
  R.rect(14, 64, 44, 84, K); R.rect(15, 65, 43, 83, hex('#c8a860')); R.rect(17, 67, 41, 81, hex('#f4eedc')); for (let y = 70; y < 78; y += 2) R.rect(20, y, 38, y, hex('#a8a49a')); R.disco(36, 78, 2, hex('#c8302a'));
  R.rect(150, 40, 151, H - 30, hex('#3a2a1e')); R.rect(146, 40, 155, 41, hex('#3a2a1e')); R.poligono([[144, 44], [158, 44], [162, H - 34], [140, H - 34]], hex('#8a7a5a')); R.linea(151, 44, 151, H - 34, hex('#6a5a40')); R.rect(146, 42, 156, 46, hex('#6a5a3a'));
  const fr = H - 30; R.rect(0, fr, 319, H, hex('#5a3c26')); for (let x = 0; x < 320; x += 32) { R.rect(x + 3, fr + 4, x + 28, H - 4, hex('#4e3220')); R.rect(x + 3, fr + 4, x + 28, fr + 4, hex('#3a2416')); R.rect(x + 3, H - 4, x + 28, H - 4, hex('#6e4c32')); } R.rect(0, fr, 319, fr + 1, hex('#7a5638'));
  // la ventana
  const wx0 = 168, wx1 = 262, wy0 = 22, wy1 = fr - 6;
  R.rect(wx0 - 4, wy0 - 4, wx1 + 4, wy1 + 6, hex('#d8d0c0')); R.rect(wx0 - 4, wy1 + 4, wx1 + 6, wy1 + 6, hex('#a89e8a'));
  for (let y = wy0; y <= wy1; y++) for (let x = wx0; x <= wx1; x++) { const slat = (y - wy0) % 5; const fuera = (y - wy0) / (wy1 - wy0); R.pset(x, y, slat < 3 ? (slat === 0 ? hex('#f4ecd8') : hex('#e0d6be')) : tr(x, y, fuera) ? hex('#ffd8a0') : hex('#fff0c8')); }
  R.rect(wx0 + 20, wy0, wx0 + 20, wy1, hex('#c8bfa8')); R.rect(wx1 - 20, wy0, wx1 - 20, wy1, hex('#c8bfa8'));
  R.rect(wx0 - 6, wy0 - 7, wx1 + 6, wy0 - 4, hex('#c8c0b0'));
  // un reloj de pared (la aguja la mueve la escena) y una planta
  R.disco(70, 52, 13, K); R.disco(70, 52, 12, hex('#e8e2d0')); R.disco(70, 52, 10, hex('#f6f2e6')); for (let k = 0; k < 12; k++) R.pset(Math.round(70 + Math.cos(k / 12 * 6.28) * 9), Math.round(52 + Math.sin(k / 12 * 6.28) * 9), hex('#4a4a52'));
  R.rect(284, fr - 14, 300, fr + 2, K); R.rect(285, fr - 13, 299, fr + 1, hex('#b0583a')); R.rect(285, fr - 13, 299, fr - 12, hex('#d07a52'));
}
// pared D: una fila de archivadores metálicos verdes de cuatro cajones (tiradores, portaetiquetas), el extintor
function paredCajones(H) {
  paredBloques(0, H, hex('#4a4e58'));
  for (let k = 0; k < 6; k++) {
    const x0 = 4 + k * 44, x1 = x0 + 40; if (x1 > 268) break;
    R.rect(x0, 30, x1, H, K); R.rect(x0 + 1, 31, x1 - 1, H, hex('#5e7464')); R.rect(x0 + 1, 31, x0 + 2, H, hex('#7a907e')); R.rect(x1 - 2, 31, x1 - 1, H, hex('#4a5e50'));
    for (let d = 0; d < 4; d++) { const y0 = 34 + d * ((H - 36) / 4), y1 = y0 + (H - 36) / 4 - 3; R.rect(x0 + 3, y0, x1 - 3, y1, hex('#647a6a')); R.rect(x0 + 3, y0, x1 - 3, y0, hex('#829a88')); R.rect(x0 + 3, y1, x1 - 3, y1, hex('#3e4e42')); const cx = (x0 + x1) >> 1; R.rect(cx - 6, y0 + 3, cx + 6, y0 + 6, hex('#c8ccd0')); R.rect(cx - 5, y0 + 4, cx + 5, y0 + 5, hex('#ece8dc')); R.rect(cx - 3, y0 + 4, cx + 2, y0 + 4, hex('#8a8a92')); R.rect(cx - 5, y0 + 9, cx + 5, y0 + 10, hex('#2a3028')); R.rect(cx - 5, y0 + 9, cx + 5, y0 + 9, hex('#a8b0a8')); }
    R.rect(x0, 28, x1, 30, hex('#3a4a3e'));
  }
  // cajas encima de los archivadores (sin llegar a la barra del año)
  for (const [x, w] of [[10, 18], [56, 22], [104, 16], [148, 20], [198, 24]]) { const c = hex(['#a88a5e', '#9a7c54', '#b49a70'][x % 3]); R.rect(x, 18, x + w, 27, osc(c, 0.75)); R.rect(x, 18, x + w, 18, c); R.rect(x + 3, 21, x + w - 4, 23, hex('#a8a49a')); }
  R.rect(272, 0, 319, H, hex('#444852')); for (let y = 0; y <= H; y += 9) R.rect(272, y, 319, y, hex('#3a3e48'));
  R.rect(284, H - 36, 292, H - 6, K); R.rect(285, H - 35, 291, H - 7, hex('#c8302a')); R.rect(285, H - 35, 286, H - 7, hex('#e85a4a')); R.rect(286, H - 40, 290, H - 36, hex('#2a2a30')); R.rect(290, H - 39, 296, H - 38, hex('#2a2a30'));
}
// el fondo de inserto entero: pared + tablero + objetos fijos (en un búfer); devuelve nada
function fondoMesa(t, v) {
  horno('mesa-' + v.k, () => {
    ({ estanteria: paredEstanteria, corcho: paredCorcho, persiana: paredPersiana, cajones: paredCajones, ninguna: () => {} })[v.pared](v.H);
    tablero(Math.max(0, v.H), v.madera, v.luz ? v.luz[0] : null, v.luz ? v.luz[1] : null);
    if (v.fijo) v.fijo();
  });
}
// el flexo: base en (bx, by), cabeza en (hx, hy) apuntando hacia abajo a la derecha; con su cono de luz tramado
function flexo(bx, by, hx, hy, t, luz = 1) {
  const cm = hex('#2e3a34'), cl = hex('#5a7062');
  R.rect(bx - 9, by - 3, bx + 9, by, K); R.rect(bx - 8, by - 2, bx + 8, by - 1, cm); R.rect(bx - 8, by - 2, bx + 8, by - 2, cl);
  const mx = (bx + hx) / 2 - 10, my = Math.min(by, hy) - 18;
  R.linea(bx, by - 3, mx, my, K); R.linea(bx + 1, by - 3, mx + 1, my, cl); R.linea(mx, my, hx - 4, hy - 3, K); R.linea(mx + 1, my + 1, hx - 3, hy - 2, cl); R.disco(mx, my, 2, cm);
  R.poligono([[hx - 7, hy - 4], [hx + 4, hy - 6], [hx + 9, hy + 3], [hx - 4, hy + 6]], K); R.poligono([[hx - 6, hy - 3], [hx + 3, hy - 5], [hx + 7, hy + 2], [hx - 3, hy + 4]], cm); R.linea(hx - 5, hy - 3, hx + 2, hy - 5, cl);
  if (luz > 0) { R.linea(hx - 3, hy + 4, hx + 7, hy + 2, hex('#fff6c8')); }
}
// el cono de luz tramado de un flexo, de la boca (hx, hy) hacia (tx, ty)
function cono(hx, hy, tx, ty, ancho, t, f = 0.5) {
  const n = Math.hypot(tx - hx, ty - hy), ux = (tx - hx) / n, uy = (ty - hy) / n, vx = -uy, vy = ux, fl = 1 + 0.04 * Math.sin(t * 13);
  const x0 = Math.min(hx, tx) - ancho, x1 = Math.max(hx, tx) + ancho, y0 = Math.min(hy, ty) - ancho, y1 = Math.max(hy, ty) + ancho;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(179, y1); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(319, x1); x++) {
    const dx = x - hx, dy = y - hy, a = dx * ux + dy * uy, b = Math.abs(dx * vx + dy * vy); if (a < 0 || a > n) continue;
    const w = 3 + (ancho - 3) * a / n; if (b > w) continue; const g = (1 - b / w) * (1 - a / n * 0.5) * f * fl;
    if (tr(x, y, g)) R.pset(x, y, mez(R.pget(x, y), hex('#fff0b8'), 0.35));
  }
}
'''

E = {}

# ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-gancho'] = ('Gancho', '''// UF-GANCHO (frases 1–4), sin cartela. Diez planos (año: 2026; 2023 en el desierto):
// 1. LA MINIATURA (A2, luz apagada): la tapa de la caja se levanta, sube despacio el orbe naranja y Atom, al doble, se
//    asoma por el canto de la mesa teñido de naranja; en «explain» el orbe late fuerte y Atom se sorprende (golpe);
// 2. el desierto al anochecer (E1): los tres agentes bajan de la camioneta y caminan al camino; una se hace visera;
// 3. delante de la roca (E2): miran al cielo; con «Up there» aparece la luz naranja y uno la señala;
// 4. INSERTO del cielo del ocaso: la luz naranja suelta tres luces rojas («releases») que se alejan cada una por su
//    lado («drift away»); un coyote en su roca levanta la cabeza;
// 5. la cámara oficial (E5): el operador mira la pantallita, saca la tarjeta y la guarda en el maletín oficial, que
//    se cierra con un sello rojo; una agente llega con la carpeta («official file»);
// 6. INSERTO de la web: en el monitor del archivo, la página (sin letras) se llena de miniaturas por tandas
//    («batch by batch»), la cabecera con el escudo se enciende en «website» y el cursor abre un vídeo;
// 7. INSERTO de las cajas: sobre la mesa entran una carpeta, una foto y una bobina («documents, photos and videos») y
//    caen cuatro cajas con su escudo sin letras, una en cada agencia (FBI, NASA, CIA, fuerzas armadas);
// 8. la mesa del estudio (J2): Atom señala la foto del platillo de juguete y la del Tic Tac y aparta la carpeta vieja;
// 9. el escritorio (consulta, cerca): una mano abre la caja de este año y guarda en el fichero la tarjeta de la «?»;
// 10. el estudio (J1): Atom sube de un salto a la caja, mira a cámara y se rasca la cabeza; en la pizarra, la luz y una
//    «?» que se dibuja con «what they are».''', _en('uf-gancho', COMUN + r'''
const P2 = ⟨6.71⟩, P3 = ⟨12.29⟩, P4 = ⟨19.27⟩, P5 = ⟨25.80⟩, P6 = ⟨32.04⟩, P7 = ⟨38.42⟩, P8 = ⟨45.08⟩, P9 = ⟨50.24⟩, P10 = ⟨56.42⟩;

// ── 1 · LA MINIATURA: el archivo a oscuras, la caja abierta y el orbe que sube e ilumina a Atom ─────────────────────
const EXPLAIN = ⟨5.28⟩;
const p1 = (t) => {
  const o = { encuadre: 'sala', camara: 'cerca', luz: 'apagada', caja: tw(t, 0.3, 1.5), orbe: tw(t, 1.2, 4.6) };
  const r = T.archivo(R, t, o);
  // el orbe, más grande que el del decorado: crece mientras sube y late fuerte en «explain»
  const golpe = Math.max(0, 1 - Math.abs(t - EXPLAIN - 0.15) / 0.5);
  if (r.orbe) T.c_orbe(R, r.orbe[0], r.orbe[1], t, { r: 4 + 5 * o.orbe + 2 * golpe, halo: 1.1 + 0.6 * golpe });
  // Atom, al doble, sube desde detrás del canto y se asoma; en «explain» se echa atrás sorprendido
  const sube = tw(t, 1.9, 3.0), ax = r.atom[0] + Math.round(golpe * 3), ay = r.atom[1] + 6 + Math.round((1 - sube) * 50);
  atom(ax, ay, t, { s: 3, dir: -1, cara: t > EXPLAIN - 0.1 ? 'sorpresa' : sube > 0.9 ? 'normal' : 'sorpresa', pose: t > EXPLAIN - 0.1 && t < EXPLAIN + 0.9 ? 'brazos' : sube > 0.9 && t > 3.6 ? 'senala' : 'quieto' });
  T.archivoDelante(R, t, o);
};

// ── 2 · E1: anochece en el desierto; los agentes bajan de la camioneta y caminan al camino ─────────────────────────
const AG = [[EL.agente1UF, 90, 132], [EL.agente2UF, 104, 156], [EL.agente3UF, 118, 180]];
const p2 = (t) => {
  const o = { encuadre: 'colinas', camara: 'general', hora: 'anochecer' };
  T.desierto(R, t, o);
  AG.forEach(([d, x0, x1], k) => {
    const u = tw(t, P2 + 0.4 + k * 0.55, P2 + 2.6 + k * 0.6), x = Math.round(lerp(x0, x1, u));
    const visera = k === 2 && t > ⟨10.15⟩ && t < ⟨12.0⟩;
    R.actor(d, x, 154, t, { dir: u < 1 ? 1 : k === 0 ? 1 : -1, anda: u > 0 && u < 1, dedo: visera || (k === 0 && t > ⟨9.27⟩ && t < ⟨10.4⟩), habla: k === 1 && u >= 1 && t < ⟨9.9⟩ && Math.sin(t * 9) > 0 });
  });
  T.desiertoDelante(R, t, o);
};

// ── 3 · E2: delante de la roca miran al cielo; aparece la luz naranja y uno la señala ──────────────────────────────
const ARRIBA = ⟨17.79⟩, NARANJA = ⟨18.33⟩;
const p3 = (t) => {
  const o = { encuadre: 'colinas', camara: 'cerca', hora: 'anochecer', orbe: tw(t, ARRIBA - 0.3, ARRIBA + 0.7) };
  T.desierto(R, t, o);
  const mira = t > ⟨15.27⟩;
  // la tercera llega con prisa desde la izquierda
  const u = tw(t, P3 + 0.2, P3 + 1.8), x3 = Math.round(lerp(96, 132, u));
  R.actor(EL.agente3UF, x3, 160, t, { dir: 1, anda: u > 0 && u < 1, dedo: mira && t < ARRIBA - 0.4, sorpresa: t > NARANJA + 0.3 });
  R.actor(EL.agente1UF, 162, 160, t, { dir: -1, dedo: t > NARANJA && t < P4, sorpresa: t > ARRIBA && t < NARANJA, habla: t > NARANJA + 0.2 && Math.sin(t * 9) > 0.2 });
  R.actor(EL.agente2UF, 194, 160, t, { dir: -1, sorpresa: t > ARRIBA + 0.2, habla: !mira && Math.sin(t * 8) > 0.3 });
  T.desiertoDelante(R, t, o);
};

// ── 4 · INSERTO del cielo del ocaso: la luz naranja suelta tres luces rojas que se alejan ─────────────────────────
const SUELTA = ⟨20.05⟩, ROJAS = ⟨21.21⟩, ALEJAN = ⟨22.69⟩;
const OX = 152, OY = 84;
const DIRS = [[-1, -0.52], [1, -0.32], [-0.28, 0.62]];
const nube3 = (x, y, w, h, cuerpo, luz, brillo) => {
  for (let j = 0; j < h; j++) { const f = j / h, ww = w * (0.35 + 0.65 * Math.sin(Math.PI * (0.2 + 0.8 * f))); for (let i = -ww; i <= ww; i++) { const px = Math.round(x + i + Math.sin(j * 1.7 + x) * 2), py = Math.round(y + j); const c = f > 0.7 ? luz : f > 0.55 && tr(px, py, (f - 0.55) / 0.15) ? luz : cuerpo; R.pset(px, py, c); } }
  for (let i = -w * 0.6; i <= w * 0.6; i += 1) if (hh(i, y) > 0.5) R.pset(Math.round(x + i), Math.round(y + h), brillo);
};
const coyote = (x, y, t, alza) => { const c = hex('#120c1a'); R.rect(x - 6, y - 5, x + 4, y - 1, c); R.rect(x - 5, y, x - 4, y + 2, c); R.rect(x + 2, y, x + 3, y + 2, c); R.linea(x - 6, y - 4, x - 10, y - 1 + Math.round(Math.sin(t * 3)), c); const hy = y - 7 - alza * 2; R.rect(x + 3, hy, x + 7, hy + 3, c); R.rect(x + 7, hy + 1 + alza, x + 9, hy + 2 + alza, c); R.pset(x + 4, hy - 1, c); R.pset(x + 6, hy - 1, c); R.rect(x + 3, hy + 3, x + 4, y - 4, c); };
const p4 = (t) => {
  horno('ocaso', () => {
    const cols = ['#161232', '#201845', '#2e1e54', '#46265e', '#6a2e62', '#963e5c', '#c45a50', '#e88448', '#f6b060'].map(hex);
    for (let y = 0; y < 160; y++) { const u = Math.pow(y / 160, 1.25) * (cols.length - 1), i = Math.min(cols.length - 2, Math.floor(u)), f = u - i; for (let x = 0; x < 320; x++) R.pset(x, y, tr(x, y, f) ? cols[i + 1] : cols[i]); }
    // las mesetas lejanas con su canto encendido y el suelo en penumbra
    for (let x = 0; x < 320; x++) {
      const m1 = 138 - Math.round(vn(x * 0.02, 1, 5) * 12) - (x > 40 && x < 96 ? 10 : 0) - (x > 214 && x < 262 ? 14 : 0);
      for (let y = m1; y < 180; y++) R.pset(x, y, y === m1 ? hex('#c86a5a') : y < 154 ? hex('#3e2448') : hex('#2a1a34'));
      for (let y = m1 + 1; y < 154; y++) { const n = vn(x * 0.25, y * 0.5, 8); if (n > 0.7) R.pset(x, y, hex('#4a2c52')); else if (n < 0.18) R.pset(x, y, hex('#341e3e')); if ((y - m1) < 4 && tr(x, y, 1 - (y - m1) / 4)) R.pset(x, y, hex('#8a4458')); }
      const m2 = 158 - Math.round(vn(x * 0.05, 4, 6) * 6); for (let y = m2; y < 180; y++) { const n = vn(x * 0.3, y * 0.7, 9); R.pset(x, y, y === m2 ? hex('#7a3a4a') : y === m2 + 1 ? hex('#4a2638') : n > 0.74 ? hex('#2a1a34') : tr(x, y, (y - m2) / 30) ? hex('#160e20') : hex('#1e1428')); }
      if (hh(x, 31) > 0.82) { const y = m2 + 3 + Math.round(hh(x, 32) * 14); R.pset(x, y, hex('#3a2438')); R.pset(x + 1, y, hex('#3a2438')); }
    }
    // yucas, un poste de la luz con sus cables y la roca del coyote
    for (const [x, h] of [[30, 18], [84, 12], [196, 14]]) { R.rect(x, 162 - h, x + 1, 162, hex('#120c1a')); for (let k = 0; k < 7; k++) R.linea(x, 162 - h, x + Math.round(Math.cos(k * 0.9 - 2.6) * 7), 162 - h + Math.round(Math.sin(k * 0.9 - 2.6) * 7), hex('#120c1a')); }
    R.rect(112, 104, 113, 166, hex('#120c1a')); R.rect(106, 108, 119, 109, hex('#120c1a'));
    for (const yy of [109, 112]) for (let x = 0; x < 320; x++) { if (x > 106 && x < 120) continue; const d = x < 112 ? (112 - x) / 112 : (x - 112) / 208; const sag = Math.round(Math.sin(d * Math.PI) * 5); R.pset(x, yy + sag + (x < 112 ? 1 : 0), hex('#160e22')); }
    R.poligono([[236, 160], [246, 150], [268, 148], [282, 156], [286, 166], [232, 168]], hex('#1a1226')); R.linea(246, 150, 268, 148, hex('#6a3448'));
  });
  // estrellas que titilan arriba (fuera de la barra del año y de la zona de Atom)
  for (let k = 0; k < 46; k++) { const x = Math.round(hh(k, 1) * 318), y = 22 + Math.round(hh(k, 2) * 50); if (x > 272 && y < 48) continue; const b = Math.sin(t * (1.5 + hh(k, 3) * 3) + k); if (b > -0.2) R.pset(x, y, b > 0.7 ? hex('#ffffff') : hex('#a8a0d0')); }
  // tres capas de nubes a tres velocidades
  for (const [x0, y, w, h, v, c] of [[30, 50, 30, 9, 0.9, 0], [200, 56, 40, 10, 0.9, 0], [110, 100, 44, 10, 1.8, 1], [280, 108, 36, 9, 1.8, 1], [10, 124, 52, 7, 3.0, 2], [190, 120, 40, 7, 3.0, 2]]) {
    const x = ((x0 + t * v) % 400) - 40, P_ = [[hex('#4a2a5e'), hex('#c06a6a'), hex('#f0a080')], [hex('#5a2c58'), hex('#e0805a'), hex('#ffc080')], [hex('#6a3050'), hex('#f09a58'), hex('#ffd890')]][c];
    nube3(x, y, w, h, P_[0], P_[1], P_[2]);
  }
  // murciélagos
  for (let k = 0; k < 2; k++) { const x = ((t * (14 + k * 5) + k * 160) % 360) - 20, y = 70 + k * 30 + Math.sin(t * 3 + k) * 5, a = Math.floor(t * 9 + k) % 2; R.pset(x, y, K); R.pset(x - 1, y - a, K); R.pset(x + 1, y - a, K); R.pset(x - 2, y - 1 + a, K); R.pset(x + 2, y - 1 + a, K); }
  // la luz naranja y las tres rojas
  const sale = tramo(t, SUELTA - 0.2, SUELTA + 0.2);
  T.c_orbe(R, OX, OY, t, { r: 8 + sale * 1.5, halo: 1.4 + 0.5 * Math.max(0, 1 - Math.abs(t - SUELTA) / 0.4) });
  DIRS.forEach(([dx, dy], k) => {
    const t0 = SUELTA + k * 0.42; if (t < t0) return;
    const e = ease(tramo(t, t0, t0 + 0.7)), d = tramo(t, ALEJAN + k * 0.2, P5 + 0.6), dist = 14 * e + 70 * d * d * (3 - 2 * d) / 1;
    const wob = Math.sin(t * 3 + k * 2) * 2 * d;
    const x = OX + dx * dist - dy * wob, y = OY + dy * dist + dx * wob;
    for (let s = 1; s <= 8; s++) { const q = Math.max(0, dist - s * 2.5); if (tr(Math.round(OX + dx * q), Math.round(OY + dy * q), 0.7 - s * 0.08) && q > 8) P(OX + dx * q - dy * wob, OY + dy * q + dx * wob, hex('#c8302a')); }
    T.c_orbe(R, x, y, t, { color: 'roja', r: 2.8 + 0.8 * e, halo: 1.1 });
  });
  coyote(258, 150, t, tw(t, SUELTA + 0.3, SUELTA + 0.8));
  // los tres agentes, de espaldas y a contraluz, en primer término: giran la cabeza tras las luces rojas
  [[96, 0], [124, 1], [150, 2]].forEach(([x, k]) => { const c = hex('#0c0812'), rim = hex('#c06a5a'), gira = t > ALEJAN + k * 0.3 ? Math.round(DIRS[k][0] * 2) : 0, y = 168 + (k % 2) * 2;
    R.rect(x - 9, y + 4, x + 9, 180, c); R.rect(x - 7, y + 2, x + 7, y + 4, c); R.disco(x + gira, y - 3, 6, c); R.rect(x - 2 + gira, y + 2, x + 2 + gira, y + 3, c);
    for (let i = -4; i <= 4; i++) R.pset(x + i + gira, y - 9 + Math.round(Math.abs(i) * Math.abs(i) / 8), rim); R.pset(x - 9, y + 4, rim); R.pset(x + 9, y + 4, rim);
    if (k === 1) { R.rect(x - 6 + gira, y - 9, x + 6 + gira, y - 7, c); R.rect(x + gira, y - 7, x + 8 + gira, y - 6, c); } });
};

// ── 5 · E5: la cámara oficial; el operador guarda la grabación en el maletín y una agente trae la carpeta ──────────
const OFICIAL = ⟨28.74⟩, SACA = ⟨28.06⟩;
const maletin = (x, y, abre, sello) => {
  R.rect(x - 13, y - 9, x + 13, y, K); R.rect(x - 12, y - 8, x + 12, y - 1, hex('#2a2c32')); R.rect(x - 12, y - 8, x + 12, y - 8, hex('#4a4e58')); R.rect(x - 12, y - 1, x + 12, y - 1, hex('#18191e'));
  R.rect(x - 8, y - 5, x - 6, y - 3, hex('#c8ccd8')); R.rect(x + 6, y - 5, x + 8, y - 3, hex('#c8ccd8')); R.rect(x - 3, y - 11, x + 3, y - 10, K);
  if (abre > 0) { const hgt = Math.round(10 * abre); R.rect(x - 13, y - 9 - hgt, x + 13, y - 9, K); R.rect(x - 12, y - 8 - hgt, x + 12, y - 9, hex('#3a3e48')); R.rect(x - 10, y - 7 - hgt, x + 10, y - 9, hex('#5a5a62')); for (let i = x - 9; i <= x + 9; i += 2) R.pset(i, y - 8 - Math.round(hgt / 2), hex('#6a6a74')); }
  if (sello) { R.rect(x - 3, y - 7, x + 3, y - 3, hex('#c8302a')); R.pset(x, y - 5, hex('#ffd0c0')); R.pset(x - 2, y - 6, hex('#ffd0c0')); R.pset(x + 2, y - 4, hex('#ffd0c0')); }
  R.rect(x - 13, y + 1, x + 14, y + 1, osc(R.pget(x, y + 1), 0.6));
};
const p5 = (t) => {
  const o = { encuadre: 'sensores', camara: 'cerca', hora: 'anochecer', orbe: 1, rojas: 1 };
  const r = T.desierto(R, t, o);
  // el campamento: cable al generador, la silla plegable, la nevera, el farol encendido y piedras
  R.linea(78, 140, 120, 166, K); R.linea(120, 166, 220, 168, K);
  R.rect(214, 158, 232, 170, K); R.rect(215, 159, 231, 169, hex('#7a3a2a')); R.rect(215, 159, 231, 160, hex('#a85a3a')); R.rect(217, 162, 221, 166, hex('#3a3a40')); R.rect(223, 162, 229, 163, hex('#c8ccd8'));
  R.linea(242, 170, 250, 154, K); R.linea(256, 170, 248, 154, K); R.rect(242, 152, 256, 156, hex('#2a5a8a')); R.rect(244, 146, 254, 152, hex('#3a6a9a')); R.rect(250, 170, 250, 170, K);
  R.rect(262, 162, 276, 171, K); R.rect(263, 163, 275, 170, hex('#e8e4dc')); R.rect(263, 163, 275, 164, hex('#3a7ac8')); R.rect(266, 160, 272, 162, hex('#c8ccd8'));
  R.halo(188, 156, 18, [hex('#7a5a3a'), hex('#c8904a'), hex('#ffd890')], 0.9 + 0.1 * Math.sin(t * 11)); R.rect(185, 152, 191, 163, K); R.rect(186, 154, 190, 161, hex('#ffe8a0')); R.rect(185, 150, 191, 152, hex('#3a3a40')); R.rect(184, 163, 192, 164, K);
  for (const [x, y] of [[140, 174], [300, 165], [170, 172], [112, 178]]) { R.disco(x, y, 3, hex('#5a3424')); R.pset(x - 1, y - 2, hex('#9a6a48')); }
  // la grabación: el piloto rojo de la cámara parpadea; en la pantallita, la luz
  if (Math.floor(t * 2) % 2 === 0 && t < SACA) { R.rect(56, 128, 57, 129, hex('#ff3a2a')); }
  R.rect(67, 131, 72, 134, hex('#0e1424')); R.pset(70, 132, hex('#ff8a2a'));
  // el operador mira la pantallita y la toca, saca la tarjeta, se vuelve, la deja en el maletín y lo cierra
  const vuelve = t > SACA + 0.3, u = tw(t, SACA + 0.4, OFICIAL - 0.1), ox = Math.round(lerp(98, 128, u));
  const dentro = t > OFICIAL + 0.1, abre = t < SACA ? 0 : t < OFICIAL + 0.3 ? tramo(t, SACA + 0.2, SACA + 0.8) : 1 - tramo(t, OFICIAL + 0.4, OFICIAL + 0.9), sello = t > OFICIAL + 1.2;
  maletin(150, 172, abre, sello);
  const op = R.actor(EL.operadorUF, ox, 166, t, { dir: vuelve ? 1 : -1, anda: u > 0 && u < 1, dedo: !vuelve && t > P5 + 0.6 && t < P5 + 1.6, habla: !vuelve && t > P5 + 1.8 && Math.sin(t * 8) > 0.2, sostiene: vuelve && !dentro ? true : undefined, sonrisa: sello });
  if (vuelve && !dentro && op.mano) { const [mx, my] = op.mano; R.rect(mx - 2, my - 3, mx + 2, my, K); R.rect(mx - 1, my - 2, mx + 1, my - 1, hex('#3a6ae8')); }
  // la agente llega con la carpeta oficial bajo el brazo
  const v = tw(t, OFICIAL + 0.6, P6 - 0.6), ax = Math.round(lerp(330, 186, v));
  const ag = R.actor(EL.agente3UF, ax, 168, t, { dir: -1, anda: v > 0 && v < 1, sostiene: true, sonrisa: v >= 1 });
  if (ag.mano) { const [mx, my] = ag.mano; T.c_carpeta(R, mx - 2, my + 2, t, { escala: 1, sello: true }); }
  T.desiertoDelante(R, t, o);
};

// ── 6 · INSERTO de la web: el monitor del archivo se llena de miniaturas por tandas ─────────────────────────────────
const TANDA1 = ⟨32.62⟩, TANDA2 = ⟨33.40⟩, WEB = ⟨34.50⟩, BARRA = ⟨35.34⟩, TANDA3 = ⟨36.48⟩, CLIC = ⟨37.40⟩;
const VWEB = { k: 'web', pared: 'estanteria', H: 112, madera: 'nogal', luz: [160, 150], fijo: () => { pila(18, 150, 4); notas(276, 128); notas(282, 132, '#e88aa8'); bote(298, 150); clips(30, 168); grapadora(52, 172); } };
const SX0 = 80, SY0 = 28, SX1 = 240, SY1 = 118;
const TILES = Array.from({ length: 8 }, (_, i) => ({ x: SX0 + 6 + (i % 4) * 38, y: 58 + Math.floor(i / 4) * 30, tipo: ['foto', 'video', 'doc', 'video', 'doc', 'foto', 'video', 'doc'][i], t0: i < 3 ? TANDA1 + i * 0.12 : i < 6 ? TANDA2 + (i - 3) * 0.12 : TANDA3 + (i - 6) * 0.14 }));
const tile = (x, y, w, h, tipo, t, k) => {
  R.rect(x - 1, y - 1, x + w + 1, y + h + 1, hex('#9aa4b4'));
  if (tipo === 'foto') { R.rect(x, y, x + w, y + h, hex('#1a2048')); R.rect(x, y + h - 5, x + w, y + h, hex('#4a3048')); for (let i = 0; i < 6; i++) R.pset(x + 2 + Math.round(hh(i, k) * (w - 4)), y + 2 + Math.round(hh(i, k + 1) * (h - 9)), hex('#a8a8d0')); R.disco(x + w * 0.55, y + h * 0.4, 2, hex('#ff8a2a')); R.pset(Math.round(x + w * 0.55), Math.round(y + h * 0.4), hex('#ffe0a0')); }
  else if (tipo === 'video') { R.rect(x, y, x + w, y + h, hex('#14161e')); R.disco(x + w * 0.3, y + h * 0.4, 1.5, hex('#ff6a2a')); R.poligono([[x + w / 2 - 3, y + h / 2 - 5], [x + w / 2 + 5, y + h / 2], [x + w / 2 - 3, y + h / 2 + 5]], hex('#f4f4f8')); R.rect(x + 2, y + h - 3, x + w - 2, y + h - 3, hex('#4a4a54')); R.rect(x + 2, y + h - 3, x + 2 + Math.round((w - 4) * ((t * 0.2 + k * 0.3) % 1)), y + h - 3, hex('#e83a2a')); }
  else { R.rect(x, y, x + w, y + h, hex('#f6f4ee')); for (let yy = y + 3, j = 0; yy < y + h - 2; yy += 3, j++) R.rect(x + 3, yy, x + 3 + Math.round((w - 7) * (0.5 + 0.5 * hh(j, k))), yy + (j % 3 === 1 ? 1 : 0), j % 3 === 1 ? hex('#101014') : hex('#a4a4ac')); }
};
const p6 = (t) => {
  fondoMesa(t, VWEB);
  // el monitor: marco, pie y su resplandor en la mesa
  R.halo(160, 132, 70, [hex('#3a4458'), hex('#56647e')], 0.5);
  R.rect(150, 118, 170, 140, K); R.rect(152, 118, 168, 139, hex('#3a3e48')); R.rect(152, 118, 154, 139, hex('#5a5e68'));
  R.rect(132, 138, 188, 145, K); R.rect(133, 139, 187, 144, hex('#3a3e48')); R.rect(133, 139, 187, 139, hex('#6a6e78'));
  R.rect(SX0 - 6, SY0 - 6, SX1 + 6, SY1 + 6, K); R.rect(SX0 - 5, SY0 - 5, SX1 + 5, SY1 + 5, hex('#2a2e36')); R.rect(SX0 - 5, SY0 - 5, SX1 + 5, SY0 - 5, hex('#4a4e58')); R.pset(SX1 + 2, SY1 + 3, hex('#5af06a'));
  // la página: navegador, cabecera con el escudo (sin letras) y la rejilla de miniaturas
  R.rect(SX0, SY0, SX1, SY1, hex('#e6eaf0'));
  R.rect(SX0, SY0, SX1, SY0 + 8, hex('#c4c8d2')); [hex('#e8584a'), hex('#e8c040'), hex('#5ac05a')].forEach((c, i) => R.disco(SX0 + 5 + i * 5, SY0 + 4, 1.5, c));
  R.rect(SX0 + 26, SY0 + 2, SX1 - 30, SY0 + 6, hex('#f6f8fc')); R.rect(SX0 + 28, SY0 + 3, SX0 + 30, SY0 + 5, hex('#5a8a5a'));
  const bu = tramo(t, BARRA - 0.2, TANDA3 + 0.3); for (let k = 0; k < Math.floor(bu * 14); k++) R.rect(SX0 + 34 + k * 6, SY0 + 4, SX0 + 37 + k * 6, SY0 + 4, hex('#6a6e7a'));
  const cab = t > WEB - 0.1, brilla = Math.max(0, 1 - Math.abs(t - WEB - 0.2) / 0.6);
  R.rect(SX0, SY0 + 9, SX1, SY0 + 24, cab ? mez(hex('#1a2a5a'), hex('#3a5aa8'), brilla * 0.6) : hex('#b8bcc6'));
  T.a_escudo(R, SX0 + 14, SY0 + 16, 6 + Math.round(brilla * 2), 'pentagono');
  for (let k = 0; k < 4; k++) R.rect(SX0 + 30 + k * 26, SY0 + 15, SX0 + 48 + k * 26, SY0 + 16, cab ? hex('#c8d0e8') : hex('#8a8e98'));
  R.rect(SX1 - 5, SY0 + 26, SX1 - 2, SY1 - 2, hex('#c8ccd4')); R.rect(SX1 - 5, SY0 + 26 + Math.round(tramo(t, TANDA3, P7) * 30), SX1 - 2, SY0 + 46 + Math.round(tramo(t, TANDA3, P7) * 30), hex('#8a8e9a'));
  TILES.forEach((d, i) => {
    const e = tramo(t, d.t0, d.t0 + 0.25); if (e <= 0) { R.rect(d.x, d.y, d.x + 32, d.y + 24, hex('#d4d8e0')); return; }
    const dy = Math.round((1 - ease(e)) * 6); tile(d.x, d.y + dy, 32, 24, d.tipo, t, i * 7);
    if (e < 1) R.rect(d.x - 1, d.y + dy - 1, d.x + 33, d.y + dy - 1, hex('#ffd04a'));
  });
  // el cursor va al vídeo de la segunda tanda y lo abre
  const cu = tw(t, TANDA3 + 0.4, CLIC), cx = Math.round(lerp(200, TILES[3].x + 16, cu)), cy = Math.round(lerp(104, TILES[3].y + 12, cu));
  if (t > CLIC) { const g = tramo(t, CLIC, CLIC + 0.5); R.rect(TILES[3].x - 2, TILES[3].y - 2, TILES[3].x + 34, TILES[3].y + 26, hex('#ffd04a')); tile(TILES[3].x, TILES[3].y, 32, 24, 'video', t + g * 3, 21); }
  R.dibujo(['k.....', 'kk....', 'kWk...', 'kWWk..', 'kWWWk.', 'kWWWWk', 'kWWkkk', 'kk.Wk.', '....kk'], cx, cy, 1, { k: K, W: hex('#ffffff') });
  // el teclado, el ratón (se mueve con el cursor), la taza con su vapor
  R.rect(96, 150, 220, 166, K); R.rect(97, 151, 219, 165, hex('#3a3e48')); for (let j = 0; j < 4; j++) for (let i = 0; i < 20; i++) { const x = 99 + i * 6 + (j % 2) * 2, y = 153 + j * 3; if (x < 216) R.rect(x, y, x + 4, y + 1, hex('#6a6e78')); }
  const rx = 240 + Math.round((cx - 200) * 0.2), ry = 160 + Math.round((cy - 104) * 0.2); R.linea(rx + 3, ry - 6, rx + 8, 146, K); R.rect(rx, ry - 5, rx + 7, ry + 3, K); R.rect(rx + 1, ry - 4, rx + 6, ry + 2, hex('#5a5e68')); R.rect(rx + 3, ry - 4, rx + 3, ry - 1, K);
  taza(52, 148); vapor(51, 136, t, 18);
  motas(t, 40, 120, 30, 20, 12, hex('#c8c0a0'));
};

// ── 7 · INSERTO de las cajas: documentos, fotos y vídeos, y las cuatro cajas con su escudo ──────────────────────────
const DOCS = ⟨38.42⟩, FOTOS = ⟨39.24⟩, VIDEOS = ⟨39.78⟩, CAJAS = [[⟨40.46⟩, 'fbi', 0], [⟨41.34⟩, 'nasa', 2], [⟨42.40⟩, 'cia', 4], [⟨43.64⟩, 'fuerzas', 1]];
const VCAJ = { k: 'cajas', pared: 'persiana', H: 112, madera: 'roble', luz: [200, 150], fijo: () => { notas(14, 160); clips(290, 172); } };
const polaroid = (x, y) => { R.rect(x - 12, y - 26, x + 12, y, K); R.rect(x - 11, y - 25, x + 11, y - 1, hex('#f4f0e4')); R.rect(x - 9, y - 23, x + 9, y - 7, hex('#1c2246')); for (let k = 0; k < 7; k++) R.pset(x - 8 + Math.round(hh(k, 9) * 16), y - 22 + Math.round(hh(k, 8) * 10), hex('#9a9ac8')); R.rect(x - 9, y - 10, x + 9, y - 7, hex('#3a2a40')); R.disco(x + 2, y - 17, 3, hex('#ff8a2a')); R.disco(x + 1, y - 18, 1.4, hex('#ffe0a0')); };
const bobina = (x, y, t) => { R.disco(x, y - 13, 13, K); R.disco(x, y - 13, 12, hex('#8a8e9a')); R.disco(x, y - 13, 9, hex('#3a3026')); R.disco(x, y - 13, 3, hex('#c8ccd8')); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28 + t * 0.3; R.disco(x + Math.cos(a) * 6, y - 13 + Math.sin(a) * 6, 1.6, hex('#c8ccd8')); } R.linea(x + 12, y - 8, x + 22, y - 1, hex('#3a3026')); R.linea(x + 12, y - 7, x + 22, y, hex('#5a4a3a')); };
const p7 = (t) => {
  fondoMesa(t, VCAJ);
  // las rayas de la persiana sobre la mesa, que se mueven despacio
  for (let k = 0; k < 6; k++) { const y = 116 + k * 11 + Math.round(Math.sin(t * 0.3) * 2); for (let x = 150 + k * 6; x < 300 + k * 6; x++) for (let yy = y; yy < y + 4; yy++) if (yy < 180 && x < 320 && tr(x, yy, 0.6)) R.pset(x, yy, mez(R.pget(x, yy), hex('#ffe8b0'), 0.4)); }
  // el reloj de pared anda
  const a = t * 0.5; R.linea(70, 52, 70 + Math.round(Math.cos(a - 1.57) * 8), 52 + Math.round(Math.sin(a - 1.57) * 8), K); R.linea(70, 52, 70 + Math.round(Math.cos(a * 0.08) * 5), 52 + Math.round(Math.sin(a * 0.08) * 5), K);
  // las cuatro cajas caen en su sitio, cada una con su escudo, y levantan polvo
  const XS = [48, 120, 192, 264];
  CAJAS.forEach(([t0, esc, tono], k) => {
    if (t < t0 - 0.35) return;
    const v = tramo(t, t0 - 0.35, t0), bote = t > t0 ? Math.max(0, Math.sin(tramo(t, t0, t0 + 0.25) * Math.PI)) * 3 : 0, y = Math.round(158 - (1 - v * v) * 178 - bote);
    T.c_caja(R, XS[k], y, t, { escala: 4.2, escudo: esc, tono });
    const pv = tramo(t, t0, t0 + 0.8); if (pv > 0 && pv < 1) for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, px = XS[k] + s * (34 + pv * 16 + i), py = 158 - pv * 8 - (i % 3) * 2; if (tr(Math.round(px), Math.round(py), 1 - pv)) P(px, py, hex('#e8d8b8')); }
  });
  // delante: la carpeta, la foto y la bobina que entran deslizándose
  const c1 = tw(t, DOCS - 0.1, DOCS + 0.35), c2 = tw(t, FOTOS - 0.1, FOTOS + 0.3), c3 = tw(t, VIDEOS - 0.1, VIDEOS + 0.35);
  if (c1 > 0) T.c_carpeta(R, Math.round(lerp(-30, 84, c1)), 178, t, { escala: 2.6, sello: true });
  if (c2 > 0) polaroid(Math.round(lerp(150, 158, c2)), Math.round(lerp(120, 179, c2)));
  if (c3 > 0) bobina(Math.round(lerp(350, 232, c3)), 179, t * (c3 < 1 ? 6 : 0.4));
};

// ── 8 · J2: la mesa del estudio; Atom señala las fotos del episodio diez y aparta la carpeta vieja ────────────────
const ROSWELL = ⟨46.00⟩, TICTAC = ⟨47.46⟩, DIEZ = ⟨48.32⟩;
const fotoPlatillo = (x, y) => { R.rect(x - 1, y - 1, x + 21, y + 17, K); R.rect(x, y, x + 20, y + 16, hex('#e8e2d0')); R.rect(x + 2, y + 2, x + 18, y + 12, hex('#8a8a86')); R.rect(x + 2, y + 9, x + 18, y + 12, hex('#5a5a56')); R.poligono([[x + 5, y + 7], [x + 15, y + 7], [x + 13, y + 9], [x + 7, y + 9]], hex('#2a2a2a')); R.rect(x + 8, y + 5, x + 12, y + 6, hex('#3a3a3a')); R.pset(x + 10, y + 4, hex('#c8c8c4')); R.linea(x + 10, y + 2, x + 10, y + 4, hex('#b0b0aa')); };
const fotoTicTac = (x, y) => { R.rect(x - 1, y - 1, x + 21, y + 17, K); R.rect(x, y, x + 20, y + 16, hex('#e8e2d0')); R.rect(x + 2, y + 2, x + 18, y + 13, hex('#2a3a5a')); R.rect(x + 5, y + 6, x + 15, y + 9, hex('#e8eef8')); R.rect(x + 6, y + 5, x + 14, y + 10, hex('#e8eef8')); R.rect(x + 6, y + 6, x + 13, y + 6, BLANCO); R.linea(x + 3, y + 3, x + 6, y + 3, hex('#6a8ab8')); R.linea(x + 14, y + 12, x + 17, y + 12, hex('#6a8ab8')); };
const p8 = (t) => {
  const o = { camara: 'mesa' }; const r = T.estudio(R, t, o);
  const pu = tw(t, DIEZ - 0.1, DIEZ + 1.1), fx = Math.round(lerp(172, 128, pu));
  // la carpeta vieja (de manila desvaída) con las dos fotos sujetas con un clip
  T.c_carpeta(R, fx, 150, t, { abierta: true, escala: 2.6, tachado: 0.2, semilla: 3 });
  fotoPlatillo(fx - 28, 128); fotoTicTac(fx + 6, 128);
  R.rect(fx - 19, 126, fx - 17, 130, hex('#c8ccd8')); R.rect(fx + 15, 126, fx + 17, 130, hex('#c8ccd8'));
  if (t > ROSWELL && t < TICTAC) R.rect(fx - 30, 126, fx - 8, 146, hex('#ffd04a')) , fotoPlatillo(fx - 28, 128);
  if (t > TICTAC && t < DIEZ) R.rect(fx + 4, 126, fx + 26, 146, hex('#ffd04a')), fotoTicTac(fx + 6, 128);
  // Atom entra por la derecha, señala una foto y otra, empuja la carpeta a un lado y se despide de ella
  const ua = tw(t, P8 + 0.1, ROSWELL - 0.1), ax = Math.round(lerp(222, 218, ua) + (fx - 172));
  const empuja = pu > 0 && pu < 1;
  atom(ax, 152, t, { s: 2.5, dir: -1, pose: ua > 0 && ua < 1 ? 'camina' : empuja ? 'camina' : t > ROSWELL && t < DIEZ ? 'senala' : t > DIEZ + 1.3 ? 'saluda' : 'quieto', cara: t > TICTAC && t < DIEZ ? 'sorpresa' : t > DIEZ + 1.3 ? 'guino' : 'sonrisa' });
  T.estudioDelante(R, t, o);
};

// ── 9 · el escritorio (consulta, cerca): la caja de este año se abre y la tarjeta de la «?» va al fichero ─────────
const ABRE = ⟨51.58⟩, GUARDA = ⟨53.98⟩, FINAL = ⟨55.30⟩;
const p9 = (t) => {
  const o = { encuadre: 'consulta', camara: 'escritorio' }; const r = T.estudio(R, t, o);
  // la caja nueva, sobre el vade, con su cinta; Atom, al doble, empuja la tapa hacia arriba
  const ab = tw(t, ABRE - 0.3, ABRE + 0.6);
  T.c_caja(R, 176, 162, t, { escala: 3.2, abre: ab, tono: 3 });
  if (ab > 0.6) R.halo(176, 124, 24, [hex('#8a7a5a'), hex('#d8c08a')], 0.5 * ab);
  // la tarjeta de la «?»: Atom la saca de la caja, la lleva por la mesa y la mete en el fichero
  const coge = t > GUARDA - 0.3, va = tw(t, GUARDA + 0.2, FINAL - 0.1), mete = tw(t, FINAL - 0.1, FINAL + 0.5);
  const xa = t < ABRE - 0.9 ? Math.round(lerp(236, 216, tw(t, P9, ABRE - 1.2))) : coge ? Math.round(lerp(216, 116, va)) : 216;
  const at = atom(xa, 164, t, { s: 2.2, dir: t > GUARDA + 0.1 && va < 1 ? -1 : -1, pose: va > 0 && va < 1 ? 'camina' : coge && mete < 1 ? 'sostiene' : t > ABRE - 0.5 && t < ABRE + 0.4 ? 'brazos' : t > FINAL + 0.6 ? 'saluda' : 'quieto', cara: t > ABRE && t < ABRE + 1 ? 'sorpresa' : t > FINAL + 0.6 ? 'guino' : 'sonrisa' });
  if (coge && mete < 1) {
    const [mx, my] = at.mano ?? [xa - 8, 148], kx = Math.round(lerp(mx - 4, r.fichero[0] + 4, mete)), ky = Math.round(lerp(my - 8, r.fichero[1] - 2, mete) - Math.sin(mete * Math.PI) * 18);
    R.rect(kx - 9, ky - 6, kx + 9, ky + 6, K); R.rect(kx - 8, ky - 5, kx + 8, ky + 5, hex('#f6f0d8')); R.rect(kx - 8, ky - 5, kx + 8, ky - 4, hex('#e83a2a'));
    R.icono('?', kx - 2, ky - 2, hex('#c8302a'), hex('#f6f0d8'));
  }
  if (mete >= 1 && t < FINAL + 1.2) { const g = tramo(t, FINAL + 0.5, FINAL + 1.2); for (let k = 0; k < 6; k++) P(r.fichero[0] + 4 + Math.cos(k) * (6 + g * 8), r.fichero[1] - 6 - g * 8 + Math.sin(k) * 3, hex('#ffe890')); }
  T.estudioDelante(R, t, o);
};

// ── 10 · J1: Atom sube a la caja, mira a cámara y se rasca la cabeza; en la pizarra, la luz y la «?» ─────────────
const MISMO = ⟨56.70⟩, PUBLICA = ⟨57.74⟩, POR = ⟨59.46⟩, QUE = ⟨61.28⟩;
const p10 = (t) => {
  const pizarra = (R2, t2, rc) => {
    const tiza = hex('#e8eee4'), tizaN = hex('#f0a060');
    const d = tramo(t, MISMO, PUBLICA), cx = 140, cy = 58;
    for (let a = 0; a < 40 * d; a++) { const an = a / 40 * 6.28; R2.pset(Math.round(cx + Math.cos(an) * 8), Math.round(cy + Math.sin(an) * 8), tizaN); }
    if (d >= 1) for (let k = 0; k < 8; k++) { const an = k / 8 * 6.28; R2.linea(Math.round(cx + Math.cos(an) * 11), Math.round(cy + Math.sin(an) * 11), Math.round(cx + Math.cos(an) * 15), Math.round(cy + Math.sin(an) * 15), tizaN); }
    // las cajas de tiza, una tras otra («publishing all of this»)
    const nb = Math.floor(tramo(t, PUBLICA - 0.4, POR) * 4); for (let k = 0; k < nb; k++) { const bx = 122 + k * 12, by = 78; R2.linea(bx, by, bx + 9, by, tiza); R2.linea(bx, by - 6, bx + 9, by - 6, tiza); R2.linea(bx, by, bx, by - 6, tiza); R2.linea(bx + 9, by, bx + 9, by - 6, tiza); }
    if (t > QUE) { const e = tramo(t, QUE, QUE + 0.3); for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) { const f = ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'][j][i]; if (f === '#') { const x = 166 + i * 2, y = 48 + j * 2; if (j / 7 <= e) { R2.pset(x, y, tiza); R2.pset(x + 1, y, tiza); R2.pset(x, y + 1, tiza); R2.pset(x + 1, y + 1, tiza); } } } }
  };
  const o = { pizarra }; const r = T.estudio(R, t, o);
  // la caja del archivo en el suelo, llena de carpetas
  T.c_caja(R, 170, 160, t, { escala: 2.2, abre: 1, tono: 0 });
  // Atom: señala la caja, sube de un salto, se vuelve a cámara y se rasca la cabeza
  const sal = tramo(t, POR - 0.5, POR + 0.1), ax = Math.round(lerp(204, 172, ease(sal))), ay = Math.round(lerp(160, 134, ease(sal)) - Math.sin(sal * Math.PI) * 12);
  const arriba = sal >= 1;
  atom(ax, ay, t, { s: 1.5, dir: arriba ? 1 : -1, pose: sal > 0 && sal < 1 ? 'brazos' : arriba && t > POR + 0.6 ? 'piensa' : t > MISMO && t < POR - 0.6 ? 'senala' : 'quieto', cara: arriba && t > QUE ? 'sorpresa' : arriba ? 'normal' : 'sonrisa' });
  if (arriba && t > QUE + 0.2) R.bocadillo(ax + 14, ay - 40, { icono: '?' });
  T.estudioDelante(R, t, o);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], {
  año: (t) => (t >= P2 && t < P6 ? 2023 : 2026),
  efectos: [
    [0.5, 'papel'], [1.6, 'zumbido'], [EXPLAIN, 'brillo'],
    [P2 + 0.6, 'pasos'], [⟨10.15⟩, 'viento'],
    [ARRIBA, 'zumbido'], [NARANJA + 0.1, 'aviso'],
    [SUELTA, 'brillo'], [SUELTA + 0.84, 'pop'], [ALEJAN, 'whoosh'],
    [P5 + 0.7, 'bip'], [SACA + 0.2, 'cerrojo'], [OFICIAL + 0.4, 'cerrojo'], [OFICIAL + 1.2, 'sello'],
    [TANDA1, 'pop'], [TANDA2, 'pop'], [TANDA3, 'pop'], [CLIC, 'tic'],
    [DOCS, 'papel'], [FOTOS, 'papel'], ...CAJAS.map(([t0]) => [t0, 'golpecito']),
    [DIEZ, 'papel'],
    [ABRE, 'papel'], [FINAL + 0.3, 'toc'],
    [POR - 0.1, 'boing'], [QUE + 0.2, 'pop'],
  ],
});
'''))

# ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-cajas'] = ('Las cajas', '''// UF-CAJAS (frases 5–6), cartela «2026». Siete planos:
// 1. la sala de prensa de cerca (A4): el portavoz llega al atril, deja los papeles y empieza («a promise»); señala con
//    «Secretary of War»; los fotógrafos disparan;
// 2. la sala de prensa entera (A3): el portavoz habla; con «pledge about UFOs» los tres periodistas levantan la mano uno
//    tras otro y él señala a una;
// 3. INSERTO de la caja (pared de archivadores): una mano corta la cinta con el cúter, la tapa se abre con «opened» y
//    la luz del flexo cae sobre las carpetas; con «documents» asoma una;
// 4. INSERTO de la carpeta (pared de corcho): en la etiqueta crece una tira larguísima de garabatos («a long name»), se
//    encoge hasta nada («boils down») y una mano estampa el sello rojo en «Pursue»;
// 5. el archivo con la luz encendida (A1): las cajas caen una tras otra sobre la mesa («nine batches»); Atom entra y
//    señala la última («the latest»); la archivera levanta la tapa de la caja («anyone who opens them»);
// 6. INSERTO dentro de la caja, desde arriba: la mano rebusca entre carpetas un platillo y saca otra cosa: el parte de
//    un piloto, con su avioncito («pilot reports»);
// 7. INSERTO de la carpeta abierta bajo el flexo: pasan las hojas («FBI case files», «NASA transcripts»), las franjas
//    negras tapan renglones enteros y, GAG 1, el rotulador tacha una línea y sigue solo: la carpeta, la mesa y la
//    lámpara.''', _en('uf-cajas', COMUN + r'''
const C2 = ⟨7.20⟩, C3 = ⟨12.84⟩, C4 = ⟨19.52⟩, C5 = ⟨26.22⟩, C6 = ⟨33.20⟩, C7 = ⟨38.04⟩;

// ── 1 · A4: el portavoz llega al atril y empieza ─────────────────────────────────────────────────────────────────
const PROMESA = ⟨2.72⟩, SECRETARIO = ⟨5.22⟩;
const c1 = (t) => {
  const o = { encuadre: 'prensa', camara: 'cerca' }; const r = T.archivo(R, t, o);
  // un ayudante cruza al fondo con una carpeta y se queda junto a la bandera
  const v = tw(t, 1.6, 5.4), vx = Math.round(lerp(300, 236, v));
  const ay = R.actor(EL.analistaAaro2UF, vx, 152, t, { dir: -1, anda: v > 0 && v < 1, sostiene: true });
  if (ay.mano) T.c_carpeta(R, ay.mano[0] - 2, ay.mano[1] + 2, t, { escala: 1 });
  // el portavoz entra por la izquierda con sus papeles, los deja en el atril y habla
  const u = tw(t, 1.3, PROMESA - 0.2), px = Math.round(lerp(96, r.portavoz[0], u));
  const deja = t > PROMESA;
  const pv = R.actor(EL.portavozUF, px, r.portavoz[1], t, { dir: deja ? -1 : 1, anda: u > 0 && u < 1, sostiene: !deja ? true : undefined, habla: deja && Math.sin(t * 9) > 0.1, dedo: t > SECRETARIO && t < SECRETARIO + 1.4, sonrisa: t > SECRETARIO + 1.6 });
  if (!deja && pv.mano) { const [mx, my] = pv.mano; R.rect(mx - 4, my - 6, mx + 4, my, K); R.rect(mx - 3, my - 5, mx + 3, my - 1, hex('#f4f2ea')); R.rect(mx - 2, my - 4, mx + 2, my - 4, hex('#9a9aa2')); }
  if (deja) { R.rect(158, 150, 168, 152, K); R.rect(159, 150, 167, 151, hex('#f4f2ea')); }
  T.archivoDelante(R, t, o);
};

// ── 2 · A3: la sala entera; los periodistas levantan la mano con «pledge about UFOs» ──────────────────────────────
const PROMETIO = ⟨10.18⟩, OVNIS = ⟨11.00⟩;
const c2 = (t) => {
  const o = { encuadre: 'prensa', camara: 'general' }; const r = T.archivo(R, t, o);
  R.actor(EL.portavozUF, r.portavoz[0], r.portavoz[1], t, { dir: t > OVNIS + 0.6 ? 1 : -1, habla: t < OVNIS + 0.4 && Math.sin(t * 9) > 0.1, dedo: t > OVNIS + 0.6, sonrisa: t > OVNIS + 0.9 });
  const PER = [[EL.periodistaUF, 118, PROMETIO], [EL.periodista2UF, 160, PROMETIO + 0.35], [EL.periodista3UF, 202, OVNIS]];
  PER.forEach(([d, x, t0], k) => R.actor(d, x, 178, t, { dir: k === 2 ? -1 : 1, dedo: t > t0, habla: k === 0 && t > OVNIS + 0.7 && Math.sin(t * 8) > 0, sorpresa: k === 1 && t > C2 + 0.5 && t < C2 + 1.5 }));
  T.archivoDelante(R, t, o);
};

// ── 3 · INSERTO: la mano corta la cinta con el cúter y la caja se abre bajo el flexo ──────────────────────────────
const CORTA = ⟨14.10⟩, ABIERTA = ⟨15.88⟩, DOCUMENTOS = ⟨18.50⟩;
const VCAJA = { k: 'caja1', pared: 'cajones', H: 120, madera: 'gris', luz: [190, 168], fijo: () => { pila(14, 172, 3); notas(40, 150, '#8ad0e8'); clips(96, 168); taza(120, 172, '#3a6ab8'); } };
const cuter = (x, y) => { R.rect(x - 3, y - 2, x + 3, y + 9, K); R.rect(x - 2, y - 1, x + 2, y + 8, hex('#e8c030')); R.rect(x - 2, y - 1, x - 1, y + 8, hex('#f8e070')); R.rect(x - 1, y + 2, x + 1, y + 4, hex('#3a3a40')); R.rect(x, y - 5, x, y - 2, hex('#d8dce8')); R.pset(x, y - 6, hex('#ffffff')); };
const c3 = (t) => {
  fondoMesa(t, VCAJA);
  flexo(74, 124, 126, 50, t);
  const ab = tw(t, ABIERTA - 0.5, ABIERTA + 0.3);
  T.c_caja(R, 206, 168, t, { escala: 6, abre: ab, tono: 1 });
  cono(128, 54, 206, 116, 50, t, 0.5 + 0.2 * ab);
  // el corte de la cinta (x 236): una raya oscura que baja con el cúter
  const cu = tw(t, CORTA, CORTA + 1.0), ty = Math.round(lerp(110, 164, cu));
  if (cu > 0 && ab < 0.5) R.rect(237, 108, 237, ty, hex('#4a1a14'));
  // la mano con el cúter entra por el borde derecho, baja por la cinta y se retira
  const entra = tw(t, C3 + 0.3, CORTA - 0.1), sale = tw(t, CORTA + 1.1, CORTA + 1.7);
  if (sale < 1 && entra > 0) { const hx = Math.round(lerp(340, 262, entra) + sale * 80), hy = ty + 2; T.brazo(R, 336, hy + 22, hx, hy, '#4a3a5a', -1, { codo: [Math.round(hx + 30), hy + 14] }); cuter(hx - 12, hy - 4); }
  // con «documents», una carpeta asoma de la caja con la luz encima
  const as = tw(t, DOCUMENTOS - 0.3, DOCUMENTOS + 0.5);
  if (as > 0) { T.c_carpeta(R, 196, Math.round(108 - as * 16), t, { escala: 3, sello: true }); }
  motas(t, 160, 84, 40, 30, 16, hex('#fff0c0'));
};

// ── 4 · INSERTO: la etiqueta con un nombre larguísimo que se queda en una palabra, y el sello ─────────────────────
const LARGO = ⟨21.50⟩, ENCOGE = ⟨22.50⟩, SELLA = ⟨24.08⟩;
const VCARP = { k: 'carpeta', pared: 'corcho', H: 108, madera: 'roble', luz: [150, 160], fijo: () => { bote(292, 150); clips(22, 170); } };
const sellador = (x, y) => { R.rect(x - 7, y - 3, x + 7, y, K); R.rect(x - 6, y - 2, x + 6, y - 1, hex('#8a2a22')); R.rect(x - 4, y - 7, x + 4, y - 3, K); R.rect(x - 3, y - 6, x + 3, y - 4, hex('#6a4a2a')); R.rect(x - 2, y - 16, x + 2, y - 7, K); R.rect(x - 1, y - 15, x + 1, y - 8, hex('#8a5a32')); R.disco(x, y - 18, 4, K); R.disco(x, y - 18, 3, hex('#a06a3a')); R.pset(x - 1, y - 19, hex('#c88a5a')); };
const c4 = (t) => {
  fondoMesa(t, VCARP);
  cono(60, 112, 176, 150, 40, t, 0.25);
  const sellada = t > SELLA;
  T.c_carpeta(R, 176, 176, t, { escala: 6.4, sello: sellada });
  // el tampón con su tinta roja, a la derecha
  R.rect(272, 166, 300, 176, K); R.rect(273, 167, 299, 175, hex('#2a2a30')); R.rect(275, 168, 297, 172, hex('#a8221a')); R.rect(275, 168, 297, 168, hex('#d84a3a'));
  // la etiqueta y su tira de garabatos (renglones de trazos, sin letras) que crece y se encoge
  R.rect(140, 134, 192, 144, K); R.rect(141, 135, 191, 143, hex('#f6f2e4'));
  const crece = tw(t, LARGO - 0.3, ENCOGE), encoge = tw(t, ENCOGE, SELLA - 0.5), largo = Math.round((1 - encoge) * crece * 150 + 6);
  if (crece > 0) { const x0 = 144, x1 = x0 + largo;
    if (x1 > 189) { R.rect(188, 134, Math.min(316, x1 + 3), 144, K); R.rect(188, 135, Math.min(315, x1 + 2), 143, hex('#f6f2e4')); }
    for (let x = x0; x < Math.min(314, x1); x++) { const y = 139 + Math.round(Math.sin(x * 0.9) * 1.6 + Math.sin(x * 0.37) * 0.8); if ((x % 9) < 7) { R.pset(x, y, hex('#2a2a40')); if (x % 3 === 0) R.pset(x, y - 1, hex('#2a2a40')); } }
  }
  // la mano coge el sello del tampón, lo lleva a la portada, estampa y se va
  const coge = tw(t, ENCOGE - 0.4, ENCOGE + 0.2), lleva = tw(t, ENCOGE + 0.4, SELLA - 0.15), golpe = t > SELLA - 0.15 && t < SELLA + 0.35, sube = tw(t, SELLA + 0.4, SELLA + 1.2);
  const sx = Math.round(lerp(lerp(310, 286, coge), 184, lleva) + sube * 60), sy = Math.round(golpe ? 158 : lerp(lerp(150, 168, coge), 136, lleva) - (lleva > 0 && lleva < 1 ? Math.sin(lleva * Math.PI) * 14 : 0) + sube * 30);
  if (sube < 1 && coge > 0) { T.brazo(R, sx + 40, 196, sx + 10, sy - 14, '#5a3a3a', -1, { codo: [sx + 30, Math.min(186, sy + 18)] }); sellador(sx, sy); }
  if (sellada && t < SELLA + 0.6) { const g = tramo(t, SELLA, SELLA + 0.6); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; P(184 + Math.cos(a) * (8 + g * 10), 149 + Math.sin(a) * (5 + g * 6), hex('#ffd0a0')); } }
};

// ── 5 · A1, luz encendida: las tandas caen sobre la mesa; Atom señala la última; la archivera abre la caja ───────
const TANDAS = [⟨26.50⟩, ⟨31.40⟩], ULTIMA = ⟨29.68⟩, ABREN = ⟨32.58⟩;
const c5 = (t) => {
  const o = { encuadre: 'sala', camara: 'general', luz: 'encendida', cajas: tramo(t, TANDAS[0], TANDAS[1]), caja: tw(t, ABREN - 0.5, ABREN + 0.4) };
  const r = T.archivo(R, t, o);
  // detrás de la mesa, la archivera mira caer las cajas y levanta la tapa
  R.actor(EL.analistaAaroUF, 140, r.detras ?? 136, t, { dir: t > ABREN - 0.8 ? 1 : -1, sorpresa: t > TANDAS[0] + 0.6 && t < TANDAS[0] + 1.6, dedo: t > ABREN - 0.6 && t < ABREN + 0.6, sonrisa: t > ABREN + 0.6 });
  T.archivoDelante(R, t, { ...o, mesa: true });
  // delante: un compañero empuja el carrito con más cajas; Atom entra y señala la última
  const cu = tw(t, C5 + 0.4, C5 + 4.2), cx = Math.round(lerp(330, 252, cu));
  R.actor(EL.analistaAaro2UF, cx + 22, 172, t, { dir: -1, anda: cu > 0 && cu < 1, sonrisa: cu >= 1 });
  R.rect(cx - 16, 160, cx + 14, 162, K); R.rect(cx - 15, 160, cx + 13, 161, hex('#8a8e9a')); R.linea(cx + 14, 160, cx + 18, 148, K); R.disco(cx - 12, 168, 2.5, K); R.disco(cx + 10, 168, 2.5, K); R.rect(cx - 14, 162, cx - 12, 166, K); R.rect(cx + 8, 162, cx + 10, 166, K);
  T.c_caja(R, cx - 6, 159, t, { escala: 1.3, tono: 2 }); T.c_caja(R, cx + 6, 159, t, { escala: 1.1, tono: 4 }); T.c_caja(R, cx - 1, 146, t, { escala: 1.0, tono: 0 });
  const ua = tw(t, C5 + 0.8, ULTIMA - 0.2), ax = Math.round(lerp(-12, 92, ua));
  atom(ax, 172, t, { s: 1.6, dir: 1, pose: ua > 0 && ua < 1 ? 'camina' : t > ULTIMA && t < ABREN - 0.4 ? 'senala' : t > ABREN ? 'brazos' : 'quieto', cara: t > ABREN ? 'sorpresa' : 'sonrisa' });
};

// ── 6 · INSERTO dentro de la caja: la mano busca un platillo y saca el parte de un piloto ─────────────────────────
const PLATILLO = ⟨33.86⟩, OTRA = ⟨35.24⟩, PILOTO = ⟨36.82⟩;
const c6 = (t) => {
  horno('dentro', () => {
    const cS = hex('#8a6a42'), cM = hex('#a8824e'), cL = hex('#c49a62'), cD = hex('#5a4026');
    // las solapas de la caja abierta (marco) y las paredes de dentro en escorzo
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y, 4); R.pset(x, y, (x * 3 + y) % 7 === 0 ? osc(cM, 0.94) : n > 0.9 ? cL : cM); }
    R.poligono([[34, 26], [286, 26], [250, 58], [70, 58]], cS); R.poligono([[34, 26], [70, 58], [70, 150], [34, 170]], osc(cM, 0.86)); R.poligono([[286, 26], [286, 170], [250, 150], [250, 58]], osc(cM, 0.7)); R.poligono([[34, 170], [70, 150], [250, 150], [286, 170]], osc(cM, 0.6));
    R.rect(70, 58, 250, 150, cD);
    R.linea(34, 26, 286, 26, K); R.linea(34, 26, 34, 170, K); R.linea(286, 26, 286, 170, K); R.linea(34, 170, 286, 170, K); R.linea(70, 58, 250, 58, K); R.linea(70, 58, 70, 150, K); R.linea(250, 58, 250, 150, K); R.linea(70, 150, 250, 150, K);
    R.linea(34, 26, 70, 58, K); R.linea(286, 26, 250, 58, K); R.linea(34, 170, 70, 150, K); R.linea(286, 170, 250, 150, K);
    R.rect(206, 0, 212, 25, hex('#b8322a')); R.rect(206, 171, 212, 179, hex('#b8322a'));
    // las carpetas de pie, vistas desde arriba: lomos con pestañas de colores
    const tabs = ['#c84a3a', '#3a6ab8', '#d8b030', '#4a9a5a', '#e0e0e0'].map(hex);
    for (let k = 0; k < 22; k++) { const x = 76 + k * 8 + (k % 3); if (x > 244) break; R.rect(x, 62, x + 5, 146, K); R.rect(x + 1, 63, x + 4, 145, k % 4 === 2 ? hex('#f0ece0') : hex(['#d8b878', '#c8a868', '#e0c890'][k % 3])); R.rect(x + 1, 63, x + 1, 145, hex('#ecd8a8')); R.rect(x + 1, 66 + (k * 13) % 50, x + 4, 72 + (k * 13) % 50, tabs[k % 5]); }
  });
  // la mano rebusca: aparta las carpetas (una se levanta) y saca la hoja del piloto
  const busca = tramo(t, C6 + 0.2, OTRA - 0.2), bx = 130 + Math.sin(busca * 9) * 34 + busca * 30, by = 128 + Math.cos(busca * 7) * 10;
  const k0 = Math.floor((bx - 76) / 8); if (busca > 0 && busca < 1 && k0 >= 0) { R.rect(76 + k0 * 8 - 1, 58, 76 + k0 * 8 + 6, 140, K); R.rect(76 + k0 * 8, 59, 76 + k0 * 8 + 5, 139, hex('#e0c890')); R.rect(76 + k0 * 8, 59, 76 + k0 * 8 + 5, 64, hex('#c84a3a')); }
  if (t > PLATILLO && t < OTRA) { const g = tramo(t, PLATILLO, PLATILLO + 0.3); R.bocadillo(212, 48, { icono: '?' }); }
  const saca = tw(t, OTRA, PILOTO - 0.1), hx = Math.round(lerp(bx, 176, saca)), hy = Math.round(lerp(by, 158, saca));
  // la hoja del parte del piloto: crece al acercarse (renglones grises, franjas negras y el avioncito)
  if (saca > 0) {
    const w = Math.round(lerp(12, 62, saca)), h = Math.round(w * 1.3), x0 = hx - (w >> 1), y0 = hy - h + 6;
    R.rect(x0 - 1, y0 - 1, x0 + w + 1, y0 + h + 1, K); R.rect(x0, y0, x0 + w, y0 + h, hex('#f6f4ec'));
    if (w > 24) { const ax = x0 + Math.round(w * 0.32), ay = y0 + 8, A = hex('#2a4a8a'); R.dibujo(['......#.......', '.....##.......', '#...###.......', '##########....', '#############.', '##########....', '#...###.......', '.....##.......', '......#.......'], ax - 6, ay - 4, 1, { '#': A }); }
    for (let yy = y0 + 16, j = 0; yy < y0 + h - 3; yy += 3, j++) R.rect(x0 + 3, yy, x0 + 3 + Math.round((w - 7) * (0.55 + 0.45 * hh(j, 5))), yy + (j % 4 === 2 ? 1 : 0), j % 4 === 2 ? hex('#121216') : hex('#a4a4ac'));
    R.rect(x0 + w - 9, y0 + 3, x0 + w - 3, y0 + 7, hex('#c8302a'));
  }
  const wx = saca > 0 ? hx + 16 : Math.round(bx) + 12, wy = saca > 0 ? hy - 4 : Math.round(by);
  T.brazo(R, wx + 34, 198, wx, wy, '#3a4a6a', -1, { codo: [wx + 26, Math.min(186, wy + 22)] });
};

// ── 7 · INSERTO: la carpeta abierta bajo el flexo; las franjas negras; el rotulador que sigue solo (gag 1) ─────────
const FBI = ⟨38.04⟩, NASA = ⟨39.62⟩, PAGINAS = ⟨41.24⟩, TACHA = ⟨41.92⟩, SOLO = ⟨42.60⟩;
const VCEN = { k: 'cenital', pared: 'ninguna', H: 0, madera: 'nogal', luz: [160, 128], fijo: () => {
  grapadora(22, 172); clips(286, 172); notas(290, 150, '#e88aa8'); notas(28, 96, '#e8d050'); notas(34, 100, '#8ad0e8'); pila(10, 70, 3); pila(16, 150, 2);
  // un lápiz, una regla, una goma y un teléfono boca abajo
  R.linea(60, 168, 96, 160, K); R.linea(60, 167, 95, 159, hex('#e8c030')); R.rect(58, 168, 60, 169, hex('#f0a0a0')); R.pset(97, 160, hex('#3a3a3a'));
  R.rect(212, 26, 270, 31, K); R.rect(213, 27, 269, 30, hex('#d8d0b0')); for (let x = 215; x < 268; x += 3) R.rect(x, 27, x, x % 9 === 2 ? 29 : 28, hex('#6a6050'));
  R.rect(70, 24, 78, 29, K); R.rect(71, 25, 77, 28, hex('#e86a8a')); R.rect(71, 25, 73, 28, hex('#4a6ab8'));
  R.rect(232, 150, 252, 176, K); R.rect(233, 151, 251, 175, hex('#2a2c34')); R.rect(234, 152, 250, 153, hex('#4a4e58')); R.disco(238, 156, 1.5, hex('#5a5e68'));
  // hojas sueltas con renglones
  for (const [x, y] of [[176, 40], [30, 120]]) { R.rect(x, y, x + 26, y + 32, K); R.rect(x + 1, y + 1, x + 25, y + 31, hex('#eeeae0')); for (let yy = y + 4, j = 0; yy < y + 29; yy += 3, j++) R.rect(x + 3, yy, x + 3 + Math.round(18 * (0.5 + 0.5 * hh(j, x))), yy, j % 4 === 1 ? hex('#16161c') : hex('#a4a4ac')); }
} };
// el camino del rotulador: con la mano por un renglón; solo, fuera de la carpeta, por la mesa y sube por la lámpara
const CAMINO = [[166, 142, 0], [214, 142, 0.3], [236, 140, 0.44], [258, 112, 0.62], [262, 84, 0.78], [270, 62, 1]];
const enCamino = (u) => { for (let i = 1; i < CAMINO.length; i++) { const [x0, y0, u0] = CAMINO[i - 1], [x1, y1, u1] = CAMINO[i]; if (u <= u1) { const f = (u - u0) / (u1 - u0); return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]; } } return [CAMINO[5][0], CAMINO[5][1]]; };
const c7 = (t) => {
  fondoMesa(t, VCEN);
  // el flexo desde arriba: el pie y el brazo; su luz sobre la carpeta
  // la lámpara de banquero desde arriba: la pantalla verde, la bombilla y la cadenita
  R.rect(232, 54, 300, 72, K); R.rect(233, 55, 299, 71, hex('#2a6a4a')); R.rect(233, 55, 299, 58, hex('#4a9a6a')); R.rect(233, 68, 299, 71, hex('#1a4a32')); R.rect(244, 72, 288, 76, hex('#c8a040')); R.rect(244, 76, 288, 77, K); R.linea(292, 72, 294, 86, hex('#c8a040')); R.disco(294, 87, 1.5, hex('#e8c860'));
  R.halo(266, 82, 16, [hex('#a88050'), hex('#ffe8a0')], 0.6 + 0.05 * Math.sin(t * 13));
  R.halo(160, 136, 96, [hex('#7a5a3a'), hex('#a88050')], 0.35);
  const hoja = t < NASA ? 0 : 1, tach = t < NASA ? 0.35 : t < PAGINAS ? 0.55 : 0.55 + 0.4 * tramo(t, PAGINAS, TACHA);
  T.c_carpeta(R, 156, 160, t, { abierta: true, escala: 6, tachado: tach, semilla: 4 + hoja, sello: true });
  // la hoja que pasa (de derecha a izquierda) en «FBI case files» y en «NASA transcripts»
  for (const t0 of [FBI + 0.1, NASA]) { const g = tramo(t, t0, t0 + 0.45); if (g > 0 && g < 1) { const xe = Math.round(226 - g * 140), lv = Math.sin(g * Math.PI); R.poligono([[156, 112], [xe, 112 - lv * 12], [xe, 159 - lv * 5], [156, 159]], hex('#f6f4ec')); R.linea(xe, 112 - lv * 12, xe, 159 - lv * 5, hex('#a4a4ac')); for (let yy = 118; yy < 156; yy += 4) R.linea(Math.min(156, xe) + 3, yy - lv * 8, Math.max(156, xe) - 3, yy - lv * 8, hex('#b4b4bc')); } }
  // el rastro de tinta del rotulador (grueso, con su brillo húmedo)
  const u = t < TACHA ? 0 : t < SOLO ? 0.32 * tramo(t, TACHA, SOLO) : 0.32 + 0.68 * tramo(t, SOLO, ⟨44.40⟩);
  if (u > 0) for (let s = 0; s <= u; s += 0.003) { const [x, y] = enCamino(s); R.rect(Math.round(x) - 1, Math.round(y) - 1, Math.round(x) + 1, Math.round(y) + 1, hex('#0e0e12')); if (hh(Math.round(x), 2) > 0.8) P(x, y - 1, hex('#5a5a6a')); }
  const [mx, my] = enCamino(u);
  T.c_gagUF(R, Math.round(mx), Math.round(my), t, { tipo: 'rotulador', escala: 2, vibra: t > SOLO, tacha: 0 });
  // la mano lleva el rotulador por el renglón y lo suelta; se queda mirando (sorprendida) a un lado
  if (t > TACHA - 0.6 && t < SOLO + 0.2) { const e = tw(t, TACHA - 0.6, TACHA), wx = Math.round(lerp(300, mx + 16, e)), wy = Math.round(lerp(186, my + 12, e)); T.brazo(R, wx + 30, 198, wx, wy, '#3a4a6a', -1, { codo: [wx + 22, Math.min(186, wy + 20)] }); }
  else if (t >= SOLO + 0.2 && t < SOLO + 1.4) { const s = tw(t, SOLO + 0.2, SOLO + 1.4), wx = Math.round(lerp(230, 300, s)), wy = Math.round(lerp(154, 192, s)); T.brazo(R, wx + 30, 198, wx, wy, '#3a4a6a', -1, { codo: [wx + 22, 190] }); }
  if (t > SOLO + 0.6) R.bocadillo(290, 120, { icono: '!' });
  // la taza (desde arriba) con su vapor
  R.disco(70, 140, 10, K); R.disco(70, 140, 9, hex('#e8e4dc')); R.disco(70, 140, 7, hex('#3a2014')); R.disco(68, 138, 2, hex('#6a4028')); R.rect(80, 138, 85, 142, K); R.rect(81, 139, 84, 141, hex('#e8e4dc')); vapor(70, 134, t, 16);
};

T.rodar(E, R, [[0, c1], [C2, c2], [C3, c3], [C4, c4], [C5, c5], [C6, c6], [C7, c7]], {
  cartela: '2026', año: 2026,
  efectos: [
    [1.8, 'pasos'], [PROMESA, 'papel'], [SECRETARIO + 0.2, 'flash'],
    [PROMETIO, 'flash'], [OVNIS, 'flash'],
    [CORTA + 0.1, 'papel'], [ABIERTA, 'whoosh'], [DOCUMENTOS, 'brillo'],
    [LARGO, 'lapiz'], [ENCOGE + 0.3, 'whoosh'], [SELLA, 'sello'],
    ...[0, 1, 2, 3, 4, 5].map((i) => [TANDAS[0] + (TANDAS[1] - TANDAS[0]) * (i + 0.7) / 6, 'golpecito']), [ABREN, 'papel'],
    [C6 + 0.4, 'papel'], [PLATILLO + 0.1, 'pop'], [OTRA + 0.2, 'papel'],
    [FBI + 0.1, 'papel'], [NASA, 'papel'], [TACHA, 'lapiz'], [SOLO, 'boing'], [⟨43.60⟩, 'lapiz'],
  ],
});
'''))
