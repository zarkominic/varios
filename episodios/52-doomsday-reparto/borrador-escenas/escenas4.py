import json as _json
import os as _os
import re as _re

# Grupo S4 del ep52: qe-reinos (frases 12–13) y qe-torre (frases 14–15).
# Los instantes se escriben @marca:segundos@ (segundos dentro de la escena, de las palabras reales de la voz inglesa en
# atomo/build/largo/ep52/linea.json) y se convierten aquí en en('marca', fracción), con las marcas de marcas-ep52.json.
_RAIZ = _os.path.abspath(_os.path.join(_os.path.dirname(__file__), '../../..'))
_M = _json.load(open(_os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep52.json')))


def _en(id_, cuerpo):
    m = _M[id_]['marcas']

    def f(g):
        k, s = g[1], float(g[2])
        a, b = m[k], m[k + '_fin']
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return _re.sub(r'@(\w+):([\d.]+)@', f, cuerpo)


AYUDAS = r'''
const QE = T.QE, AT = T.AT;
const K = hex('#1a1424'), BLANCO = hex('#ffffff');
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const by = (x, y) => (BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = (u) => u * u * (3 - 2 * u);
// las zonas tranquilas: la esquina de Atom y la barra del año
const zonaAtom = (x, y) => x >= 276 && x <= 319 && y <= 46;
const zonaAnio = (x, y) => x >= 18 && x <= 172 && y <= 21;
// lo fijo de cada fondo local, en su búfer (se pinta una vez)
const BUF = {};
const fijo = (k, f) => { let b = BUF[k]; if (!b) { b = R.nuevo(); const prev = R.usar(b); R.recorte(null); f(); R.usar(prev); BUF[k] = b; } return b; };
const pegar = (b, y0 = 0, y1 = 179) => { const d = R.buf; for (let i = Math.max(0, y0) * 320, n = (Math.min(179, y1) + 1) * 320; i < n; i++) { const v = b[i]; if (v) d[i] = v; } };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
const velo = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const degradado = (x0, y0, x1, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n; for (let x = x0; x <= x1; x++) R.pset(x, y, cols[Math.min(n, Math.floor(u + by(x, y)))]); } };
// rectángulo recortado a mano (R.rect no respeta R.recorte)
const crect = (x0, y0, x1, y1, c, k) => R.rect(Math.max(x0, k[0]), Math.max(y0, k[1]), Math.min(x1, k[2]), Math.min(y1, k[3]), c);
// una nube de tres tonos (sombra, medio, luz)
const nube = (cx, cy, w, cols) => {
  const n = Math.max(3, Math.round(w / 6)), P = [];
  for (let k = 0; k < n; k++) { const u = k / (n - 1) - 0.5, r = Math.max(2, w * (0.2 - Math.abs(u) * 0.2) + 1.5 + azar(k, w) * 2.2); P.push([cx + u * w * 0.86, cy - r * 0.45, r]); }
  for (const [x, y, r] of P) R.disco(Math.round(x), Math.round(y + 1), r, cols[0]);
  for (const [x, y, r] of P) R.disco(Math.round(x - 0.5), Math.round(y - 0.6), Math.max(1, r - 1.4), cols[1]);
  for (const [x, y, r] of P) R.disco(Math.round(x - r * 0.3), Math.round(y - r * 0.45), Math.max(1, r * 0.48), cols[2]);
};
const nubes = (t, lista, cols, clip) => { R.recorte(clip); for (const [x0, y, w, v] of lista) { const sp = 320 + w * 2, x = (((x0 + t * v) % sp) + sp) % sp - w; nube(x, y, w, cols); } R.recorte(null); };
const pajaros = (t, n, y0, v, col, sem = 1, x1 = 270) => { for (let k = 0; k < n; k++) { const x = Math.round(((azar(k, sem) * 400 + t * v * (0.8 + azar(k, sem + 1) * 0.4)) % 360) - 20), y = Math.round(y0 + azar(k, sem + 2) * 14 + Math.sin(t * 1.3 + k) * 2), a = Math.sin(t * 9 + k * 2) > 0;
  if (zonaAtom(x, y) || zonaAnio(x, y)) continue; R.pset(x, y, col); if (a) { R.pset(x - 1, y - 1, col); R.pset(x + 1, y - 1, col); R.pset(x - 2, y - 1, col); R.pset(x + 2, y - 1, col); } else { R.pset(x - 1, y, col); R.pset(x + 1, y, col); R.pset(x - 2, y + 1, col); R.pset(x + 2, y + 1, col); } } };
// un actor a escala s cualquiera (menor o mayor que 1), con el centro de los pies en (cx, suelo); col(c) recolorea
const BUFA = R.nuevo();
const actorF = (def, cx, suelo, s, t, o = {}, col = null, clip = null) => {
  R.recorte(null); for (let y = 0; y < 60; y++) BUFA.fill(0, y * 320, y * 320 + 60);
  const prev = R.usar(BUFA); const r = R.actor(def, 22, 48, t, o); R.usar(prev);
  const w = Math.max(1, Math.ceil(s));
  for (let j = 0; j < 60; j++) for (let i = 0; i < 60; i++) { const c = BUFA[j * 320 + i]; if (!c) continue;
    const px = Math.round(cx + (i - 29.5) * s), py = Math.round(suelo + (j - 48) * s), cc = col ? col(c) : c;
    if (clip && (px < clip[0] || py < clip[1] || px > clip[2] || py > clip[3])) continue;
    if (w === 1) R.pset(px, py, cc); else R.rect(px, py, px + w - 1, py + w - 1, cc); }
  const m = (p) => [Math.round(cx + (p[0] - 29.5) * s), Math.round(suelo + (p[1] - 48) * s)]; return { mano: m(r.mano), cabeza: m(r.cabeza) };
};
// madera en tablas horizontales (vetas, juntas y nudos)
const tablasH = (x0, y0, x1, y1, h, cols, sem = 1) => { for (let y = y0; y <= y1; y++) { const fila = Math.floor((y - y0) / h), j = (y - y0) % h, desf = Math.round(azar(fila, sem) * 60);
  for (let x = x0; x <= x1; x++) { const junta = (x + desf) % 64 === 0; let c = j === h - 1 || junta ? cols[3] : j === 0 ? cols[0] : cols[1];
    if (c === cols[1] && Math.sin((x + desf) * 0.09 + Math.sin(x * 0.031 + fila) * 2.4 + j * 0.9) > 0.86) c = cols[2];
    if (c === cols[1] && azar(x >> 1, y * 7 + sem) < 0.04) c = cols[2]; R.pset(x, y, c); } } };
// madera en tablas verticales
const tablasV = (x0, y0, x1, y1, w, cols, sem = 1) => { for (let x = x0; x <= x1; x++) { const col = Math.floor((x - x0) / w), i = (x - x0) % w, desf = Math.round(azar(col, sem) * 50);
  for (let y = y0; y <= y1; y++) { let c = i === w - 1 ? cols[3] : i === 0 ? cols[0] : cols[1];
    if (c === cols[1] && Math.sin((y + desf) * 0.11 + Math.sin(y * 0.04 + col) * 2.2 + i * 0.8) > 0.84) c = cols[2];
    if (c === cols[1] && azar(y >> 1, x * 5 + sem) < 0.035) c = cols[2]; R.pset(x, y, c); } } };
// yeso o estuco con trama y motas
const yeso = (x0, y0, x1, y1, c1, c2, c3, sem = 1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = azar(x >> 1, (y >> 1) + sem * 37), m = azar(x >> 3, (y >> 3) + sem * 13);
  R.pset(x, y, m < 0.28 && by(x, y) < 0.45 ? c2 : n < 0.06 ? c3 : c1); } };
// ladrillo (mortero, tres tonos)
const ladrillo = (x0, y0, x1, y1, cols, sem = 1) => { for (let y = y0; y <= y1; y++) { const f = Math.floor((y - y0) / 4), j = (y - y0) % 4; for (let x = x0; x <= x1; x++) { const xx = x + (f % 2) * 5, i = xx % 10, id = Math.floor(xx / 10);
  let c = j === 3 || i === 9 ? cols[0] : cols[1 + Math.floor(azar(id, f + sem * 17) * 3)]; if (j === 0 && i < 8 && c !== cols[0]) c = mez(c, BLANCO, 0.12); R.pset(x, y, c); } } };
// la ciudad de noche por una ventana (lo fijo): cielo tramado con estrellas y tres términos de edificios con ventanas
const ciudadNoche = (x0, y0, x1, y1, sem = 1, luna = null) => {
  degradado(x0, y0, x1, y1, [hex('#0a1028'), hex('#141c40'), hex('#202a58'), hex('#36345e')]);
  for (let k = 0; k < (x1 - x0) * (y1 - y0) / 90; k++) { const x = Math.round(x0 + azar(k, sem) * (x1 - x0)), y = Math.round(y0 + azar(k, sem + 1) * (y1 - y0) * 0.55); R.pset(x, y, azar(k, sem + 2) < 0.3 ? hex('#fff6d8') : hex('#8a90c0')); }
  if (luna) { R.disco(luna[0], luna[1], luna[2] + 2, hex('#3a4070')); R.disco(luna[0], luna[1], luna[2], hex('#f4ecd0')); R.disco(luna[0] + 2, luna[1] - 1, 1, hex('#d8d0b0')); R.disco(luna[0] - 2, luna[1] + 2, 1, hex('#d8d0b0')); }
  const H = y1 - y0;
  for (const [cap, cb, cv, hmin, hmax, wmin] of [[0, hex('#1c2448'), hex('#4a5480'), 0.25, 0.55, 8], [1, hex('#141a36'), hex('#e8c870'), 0.18, 0.42, 10], [2, hex('#0c1026'), hex('#ffd890'), 0.08, 0.3, 14]]) {
    for (let x = x0 - 4; x < x1;) { const w = wmin + Math.floor(azar(x, sem + cap * 9) * 12), top = Math.round(y1 - H * (hmin + azar(x + 3, sem + cap) * (hmax - hmin)));
      for (let y = top; y <= y1; y++) for (let xx = Math.max(x0, x); xx < Math.min(x1 + 1, x + w); xx++) R.pset(xx, y, cb);
      if (cap === 0 && azar(x, 77) < 0.3) for (let y = top - 6; y < top; y++) R.pset(x + (w >> 1), y, cb);
      for (let y = top + 2; y < y1 - 1; y += 3) for (let xx = x + 2; xx < x + w - 1; xx += 3) if (xx >= x0 && xx <= x1 && azar(xx, y + sem * 5 + cap) < (cap === 0 ? 0.25 : 0.4)) R.pset(xx, y, cv);
      x += w + (cap === 2 ? 2 : 1); }
  }
};
// lo vivo de esa ciudad: ventanas que se encienden y apagan, una luz de avión que cruza (recortado a la ventana)
const ciudadViva = (t, x0, y0, x1, y1, sem = 1) => { R.recorte([x0, y0, x1, y1]);
  for (let k = 0; k < 10; k++) { const x = Math.round(x0 + 3 + azar(k, sem + 40) * (x1 - x0 - 6)), y = Math.round(y0 + (y1 - y0) * (0.62 + azar(k, sem + 41) * 0.34)); if (Math.sin(t * (0.6 + azar(k, 3)) + k * 2.1) > 0.4) R.pset(x, y, hex('#fff0b0')); }
  const ax = x0 + (((t * 9 + sem * 37) % (x1 - x0 + 40)) - 20), ay = y0 + 6 + Math.round(Math.sin(t * 0.2) * 2); if (Math.floor(t * 3) % 2) { R.pset(Math.round(ax), ay, hex('#ff5050')); } R.pset(Math.round(ax) + 2, ay, hex('#ffffff'));
  R.recorte(null); };
// una planta en maceta que se mece (pie en (x, y))
const planta = (x, y, t, s = 1, sem = 1) => {
  caja(x - 6 * s, y - 9 * s, x + 6 * s, y, hex('#b0603a')); R.rect(x - 5 * s, y - 8 * s, x - 4 * s, y - 1, hex('#d0804a')); R.rect(x - 7 * s, y - 10 * s, x + 7 * s, y - 9 * s, hex('#8a4828'));
  for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.32 + Math.sin(t * 1.4 + k + sem) * 0.08, l = (10 + azar(k, sem) * 8) * s, ex = x + Math.cos(a) * l, ey = y - 10 * s + Math.sin(a) * l;
    R.linea(x, y - 10 * s, Math.round(ex), Math.round(ey), hex('#2a6a34')); R.disco(Math.round(ex), Math.round(ey), 2 * s, k % 2 ? hex('#3a8a44') : hex('#4aa452')); R.pset(Math.round(ex) - 1, Math.round(ey) - 1, hex('#8ad87a')); }
};
// un cuadro abstracto con marco
const cuadro = (x0, y0, x1, y1, cols) => { caja(x0, y0, x1, y1, hex('#c8a050')); R.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, cols[0]);
  R.disco(Math.round(x0 + (x1 - x0) * 0.35), Math.round(y0 + (y1 - y0) * 0.45), Math.round((y1 - y0) * 0.22), cols[1]); R.rect(Math.round(x0 + (x1 - x0) * 0.55), y0 + 4, x1 - 4, Math.round(y0 + (y1 - y0) * 0.6), cols[2]); R.linea(x0 + 3, y1 - 4, x1 - 3, y0 + 6, cols[3]); };
// una taza con vapor que sube
const taza = (x, y, t, col = hex('#e8e0d0')) => { caja(x - 3, y - 5, x + 3, y, col); R.rect(x + 4, y - 4, x + 5, y - 2, K); for (let k = 0; k < 3; k++) { const v = ((t * 0.9 + k / 3) % 1); R.pset(Math.round(x + Math.sin(v * 7 + k) * 1.5), Math.round(y - 7 - v * 8), mez(hex('#d8d8e0'), hex('#606070'), v)); } };
// cabeza y hombros vistos de espaldas (público de cine, reporteros)
const espaldas = (x, y, pelo, ropa, piel = hex('#e8b088')) => { R.rect(x - 6, y + 5, x + 6, y + 12, K); R.rect(x - 5, y + 6, x + 5, y + 12, ropa); R.disco(x, y, 5, K); R.disco(x, y, 4, pelo); R.pset(x - 5, y + 1, piel); R.pset(x + 5, y + 1, piel); R.pset(x - 1, y - 2, mez(pelo, BLANCO, 0.25)); R.rect(x - 1, y + 4, x + 1, y + 5, piel); };
// una lanza o un bastón en la mano de quien lo sostiene
const palo = (m, alto, bajo, col = hex('#7a4a24'), punta = null) => { R.rect(m[0], m[1] - alto, m[0] + 1, m[1] + bajo, K); R.rect(m[0], m[1] - alto + 1, m[0], m[1] + bajo - 1, col); if (punta) { R.poligono([[m[0] - 1, m[1] - alto], [m[0] + 2, m[1] - alto], [m[0] + 0.5, m[1] - alto - 6]], punta); } };
// un marco (solo el borde: contorno y listón de color, de grosor g), sin rellenar
const marco = (x0, y0, x1, y1, c, g = 2) => { for (let k = 0; k < g; k++) { const cc = k === 0 ? K : c; R.rect(x0 + k, y0 + k, x1 - k, y0 + k, cc); R.rect(x0 + k, y1 - k, x1 - k, y1 - k, cc); R.rect(x0 + k, y0 + k, x0 + k, y1 - k, cc); R.rect(x1 - k, y0 + k, x1 - k, y1 - k, cc); } };
// una elipse rellena
const elipse = (cx, cy, rx, ry, c) => { for (let j = -ry; j <= ry; j++) { const h = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / Math.max(1, ry)) ** 2))); R.rect(Math.round(cx - h), Math.round(cy + j), Math.round(cx + h), Math.round(cy + j), c); } };
// un bocadillo de pensamiento grande (centro, radio) con sus burbujitas hacia (bx, by0); devuelve el centro
const pensamiento = (cx, cy, r, bx, by0) => { for (const [dx, dy, rr] of [[-r * 0.45, 0, r * 0.75], [r * 0.45, 0, r * 0.75], [0, -r * 0.25, r * 0.8], [0, r * 0.2, r * 0.7]]) R.disco(Math.round(cx + dx), Math.round(cy + dy), Math.round(rr) + 1, K);
  for (const [dx, dy, rr] of [[-r * 0.45, 0, r * 0.75], [r * 0.45, 0, r * 0.75], [0, -r * 0.25, r * 0.8], [0, r * 0.2, r * 0.7]]) R.disco(Math.round(cx + dx), Math.round(cy + dy), Math.round(rr), BLANCO);
  for (let k = 1; k <= 2; k++) { const x = Math.round(lerp(cx, bx, 0.45 + k * 0.22)), y = Math.round(lerp(cy + r * 0.6, by0, 0.3 + k * 0.3)); R.disco(x, y, 3 - k + 1, K); R.disco(x, y, 3 - k, BLANCO); } return [cx, cy]; };
// la corona dorada (para los sueños de trono), centro (x, y)
const corona = (x, y) => { R.rect(x - 8, y - 1, x + 8, y + 5, K); R.rect(x - 7, y, x + 7, y + 4, hex('#e8b830')); R.rect(x - 7, y + 3, x + 7, y + 4, hex('#a87a18'));
  for (const dx of [-7, 0, 7]) { R.poligono([[x + dx - 3, y], [x + dx + 3, y], [x + dx, y - 7]], K); R.poligono([[x + dx - 2, y], [x + dx + 2, y], [x + dx, y - 5]], hex('#ffd34a')); R.disco(x + dx, y - 7, 1, hex('#e83a5a')); }
  R.pset(x - 4, y + 2, hex('#3ae8a8')); R.pset(x + 4, y + 2, hex('#3a8ae8')); R.pset(x, y + 2, hex('#e83a5a')); R.pset(x - 6, y, hex('#fff6c0')); };
// destellos de cuatro puntas
const destello = (x, y, r, col = hex('#fff6c0')) => { R.linea(x - r, y, x + r, y, col); R.linea(x, y - r, x, y + r, col); R.pset(x, y, BLANCO); };
'''

E = {}

# ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['qe-reinos'] = ('Los que guardan un reino', '''// QE-REINOS (frases 12–13), acto 3, calma. 2023 (Loki), 2026 (el reestreno) y 2022 (Wakanda). Once planos:
// 1. la nave de oficinas de la TVA: Loki la cruza por la alfombra y, en «end of his series», se vuelve y le dice adiós a
//    Mobius (corta en «in the loneliest»);
// 2. el despacho del fin del tiempo: Loki entra solo; en «End of Time» el telar del ventanal se rompe (corta en «sitting»);
// 3. el trono en el vacío: Loki se sienta en «throne», levanta las manos en «holding» y las hebras de luz le bajan a las
//    manos; en «twist» las ramas se retuercen y en «tree» el árbol se abre del todo (corta en «and Tom»);
// 4. la cámara se aleja: la isla y Loki menguan mientras el árbol crece hasta llenar la pantalla; en «Doomsday» una rama
//    da un mundo verde con dos ojos, y en «starts from exactly there» una chispa sube desde Loki hasta él (corta en «Although»);
// 5. el cine del reestreno en septiembre: el público de espaldas, una espectadora llega con palomitas; en «saw him» la
//    pantalla enseña una puerta de noche y la silueta con cuernos que llega (corta en «knock»);
// 6. el porche de Peggy de noche: Loki, con chaqueta de la TVA, llama dos veces; la puerta se abre y sale Peggy; en
//    «offer his help» le tiende la mano; en «Steve» asoma Steve detrás (corta en «In Wakanda»);
// 7. la terraza de Wakanda: Shuri llega; en «Black Panther» una pantera negra se le sienta al lado y las guardianas alzan
//    la lanza (corta en «and at the end»);
// 8. la orilla de la cascada: un niño llega junto a la pantera de oro; en «met» Shuri se vuelve y en «secretly» le pone la
//    mano en el hombro; la estatua brilla (corta en «Mbaku»);
// 9. los montes nevados: M'Baku sube a la roca y planta el bastón; en «mountain tribe» los suyos golpean los suyos; en
//    «warned» se vuelve al valle, señala la ciudad dorada y sueña con una corona (corta en «and Namor»);
// 10. Talokan bajo el mar: Namor baja nadando a la plaza; los suyos lo saludan en «king»; en «hidden» se enciende la
//     puerta del templo (corta en «with whom»);
// 11. la playa al atardecer: Namor sale del mar, cruza la arena y en «truce» se da la mano con Shuri; en «war» rompe la
//     ola contra las rocas y los dos la miran.''', AYUDAS + _en('qe-reinos', r'''
const P2 = @loki:4.18@, P3 = @loki:8.42@, P4 = @loki:15.38@, P5 = @loki:20.70@, P6 = @loki:25.00@;
const P7 = en('wakanda', 0), P8 = @wakanda:35.95@, P9 = @wakanda:41.75@, P10 = @wakanda:48.75@, P11 = @wakanda:53.48@;
const SERIE = @loki:3.20@, FIN = @loki:7.28@, SIENTA = @loki:8.98@, HOLD = @loki:9.55@, MANOS = @loki:11.42@, TWIST = @loki:12.52@, ARBOL = @loki:14.66@;
const DOOM = @loki:17.90@, DESDE = @loki:18.46@, AHI = @loki:20.06@;
const SEPT = @loki:21.30@, REES = @loki:22.52@, VIO = @loki:24.30@;
const TOC = @loki:25.25@, ABRE = @loki:25.80@, TVA = @loki:26.78@, AYUDA = @loki:28.38@, STEVE = @loki:29.70@;
const SHURI = @wakanda:32.13@, PANTERA = @wakanda:33.55@;
const MET = @wakanda:38.05@, HIJO = @wakanda:38.57@, SECRETO = @wakanda:39.63@;
const MBAKU = @wakanda:41.81@, TRIBU = @wakanda:43.49@, AVISO = @wakanda:45.73@, OJO = @wakanda:47.05@;
const NAMOR = @wakanda:48.93@, REY = @wakanda:49.97@, BAJO = @wakanda:52.17@;
const TREGUA = @wakanda:54.67@, GUERRA = @wakanda:55.55@;

// ── 1 · la TVA ──
const p1 = (t) => {
  T.tiempo(R, t, { encuadre: 'oficina' });
  const u = tramo(t, 0.25, SERIE - 0.2), sale = tramo(t, SERIE + 0.8, P2 + 0.3), adios = t > SERIE && t < SERIE + 0.8;
  const x = Math.round(lerp(108, 174, u) + sale * 44);
  R.actor(EL.agenteTVA, 250, 156, t, { dir: -1, dedo: Math.floor(t * 2.5) % 3 === 0 });
  R.actor(EL.mobius, 88, 162, t, { dir: 1, habla: t < 1.4 && Math.sin(t * 8) > 0, sonrisa: t > SERIE, dedo: t > SERIE + 0.15 && t < SERIE + 0.95 && Math.floor(t * 5) % 2 === 0 });
  R.actor(EL.loki, x, 162, t, { dir: adios ? -1 : 1, anda: (u > 0 && u < 1) || (sale > 0 && sale < 1), dedo: adios, sonrisa: adios });
  T.tiempoDelante(R, t, { encuadre: 'oficina' });
};
// ── 2 · el despacho del fin del tiempo ──
const p2 = (t) => {
  const rompe = tramo(t, FIN, FIN + 0.9);
  T.tiempo(R, t, { encuadre: 'fin', telar: rompe });
  const u = tramo(t, P2 + 0.15, FIN - 0.5), x = Math.round(lerp(26, 150, suave(u)));
  R.actor(EL.loki, x, 164, t, { dir: t > FIN + 1 ? -1 : 1, anda: u > 0 && u < 1, sorpresa: t > FIN && t < FIN + 0.9, triste: t > FIN + 0.9 });
  T.tiempoDelante(R, t, { encuadre: 'fin' });
};
// ── 3 · el trono ──
const p3 = (t) => {
  const crece = lerp(0.2, 1, tramo(t, HOLD - 0.3, ARBOL)), retuerce = tramo(t, TWIST, TWIST + 0.6) * (1 - tramo(t, TWIST + 1.4, TWIST + 2));
  T.tiempo(R, t, { encuadre: 'fin', camara: 'trono', ramas: Math.min(1, crece + retuerce * 0.06 * Math.sin(t * 20)), telar: lerp(0.75, 1, tramo(t, P3, ARBOL)) });
  const sentado = t > SIENTA, baja = tramo(t, HOLD - 0.2, HOLD + 0.5);
  const manos = [[Math.round(lerp(152, 151, baja)), Math.round(lerp(96, 137, baja))], [Math.round(lerp(168, 169, baja)), Math.round(lerp(96, 137, baja))]];
  const va = tramo(t, P3, SIENTA - 0.05), lx = Math.round(lerp(180, 153, va)), ly = Math.round(lerp(152, 150, va));
  const opc = { dir: sentado ? 1 : -1, anda: va > 0 && va < 1, sonrisa: sentado && t > MANOS, brazos: sentado && t > HOLD - 0.1, sorpresa: t > TWIST && t < TWIST + 0.5 };
  if (sentado) { R.actor(EL.loki, 153, 150, t, opc); T.tiempoDelante(R, t, { encuadre: 'fin', camara: 'trono', manos }); }
  else { T.tiempoDelante(R, t, { encuadre: 'fin', camara: 'trono', manos }); R.actor(EL.loki, lx, ly, t, opc); }
  if (t > HOLD + 0.4) for (const [mx, my] of manos) { const r = 3 + Math.round(Math.sin(t * 9) + 1); for (let k = 0; k < 8; k++) { const an = k * 0.785 + t * 2; R.pset(Math.round(mx + Math.cos(an) * r), Math.round(my + Math.sin(an) * r), k % 2 ? hex('#ffe68a') : hex('#8affb0')); } }
  if (t > ARBOL && t < ARBOL + 0.6) for (const [mx, my] of manos) destello(mx, my, 5);
};
// ── 4 · el árbol de lejos (fondo local) ──
const VACIO4 = () => fijo('vacio4', () => {
  degradado(0, 0, 319, 179, [hex('#06030e'), hex('#0e0820'), hex('#170c32'), hex('#221446'), hex('#2c1a52'), hex('#1a0e34')]);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if (zonaAtom(x, y)) continue; const n = Math.sin(x * 0.029 + Math.sin(y * 0.05) * 2.2) * Math.cos(y * 0.041 - x * 0.013);
    if (n > 0.5 && by(x, y) < (n - 0.5) * 2.6) R.pset(x, y, hex('#3a1e6a')); else if (n < -0.62 && by(x, y) < 0.25) R.pset(x, y, hex('#123044')); }
  for (let k = 0; k < 7; k++) { let px = -10, py = 30 + k * 22; for (let x = -10; x <= 330; x += 3) { const y = 30 + k * 22 + Math.sin(x * 0.02 + k) * 12 + Math.sin(x * 0.007 + k * 3) * 10; if (!zonaAtom(x, y) && !zonaAnio(x, y) && by(x, Math.round(y)) < 0.55) R.linea(px, Math.round(py), x, Math.round(y), k % 2 ? hex('#2a2056') : hex('#24304e')); px = x; py = y; } }
});
const EST4 = Array.from({ length: 150 }, (_, k) => [azar(k, 4) * 360 - 20, azar(k, 5) * 180, azar(k, 6)]);
const ROCAS4 = Array.from({ length: 7 }, (_, k) => [azar(k, 9) * 320, 20 + azar(k, 10) * 140, 3 + azar(k, 11) * 7, azar(k, 12)]);
const SEG4 = []; {
  const rama = (x, y, an, l, d, par, o) => { const x1 = x + Math.cos(an) * l, y1 = y + Math.sin(an) * l, k = SEG4.length; SEG4.push({ x, y, x1, y1, d, par, o, l });
    if (d < 7) for (const s of [-1, 1]) rama(x1, y1, an + s * (0.38 + 0.05 * d) + (azar(d * 7 + o, s + 3) - 0.5) * 0.5, l * (0.72 + azar(o, d) * 0.12), d + 1, k, o * 2 + (s > 0 ? 1 : 0)); };
  rama(0, -24, -Math.PI / 2, 100, 0, -1, 1);
}
const VERDE4 = (() => { let b = -1, bx = -1e9; SEG4.forEach((s, k) => { if (s.d === 4 && s.x1 > bx && s.y1 > -330) { bx = s.x1; b = k; } }); return b; })();
const CADENA4 = (() => { const c = []; for (let k = VERDE4; k >= 0; k = SEG4[k].par) c.unshift(k); return c; })();
const ISLA4 = [[-66, 0], [-60, 8], [-50, 17], [-40, 30], [-26, 42], [-14, 56], [-4, 70], [6, 62], [14, 50], [26, 40], [40, 28], [52, 16], [62, 7], [66, 0]];
const p4 = (t) => {
  R.copiar(VACIO4());
  const zu = suave(tramo(t, P4 + 0.05, P4 + 3.9)), z = lerp(0.78, 0.38, zu), g = lerp(0.42, 1, tramo(t, P4, P4 + 3.6)), AY = Math.round(lerp(150, 156, zu));
  const X = (wx) => Math.round(160 + wx * z), Y = (wy) => Math.round(AY + wy * z);
  // estrellas y rocas lejanas, con su paralaje (la cámara se aleja)
  const pz = 0.55 + 0.45 * z;
  for (const [x, y, b] of EST4) { const sx = Math.round(160 + (x - 160) * pz), sy = Math.round(90 + (y - 90) * pz); if (zonaAtom(sx, sy) || zonaAnio(sx, sy)) continue; const tw = Math.sin(t * (1 + b * 3) + b * 40); R.pset(sx, sy, tw > 0.6 ? hex('#fff6d8') : b > 0.5 ? hex('#b8b0e8') : hex('#6a60a0')); }
  for (const [x, y, r, b] of ROCAS4) { const sx = Math.round(160 + (x - 160) * (0.4 + 0.6 * z) + Math.sin(t * 0.3 + b * 9) * 3), sy = Math.round(90 + (y - 90) * (0.4 + 0.6 * z)), rr = Math.max(1, Math.round(r * (0.5 + 0.5 * z)));
    if (zonaAtom(sx, sy) || zonaAnio(sx, sy - rr)) continue; R.disco(sx, sy, rr, hex('#2a2040')); R.disco(sx - 1, sy - 1, Math.max(1, rr - 1), hex('#3e3460')); R.pset(sx - rr + 1, sy - 1, hex('#6a5a90')); }
  // el árbol: cada rama aparece por niveles, se retuerce y lleva pulsos de luz
  const E4 = new Array(SEG4.length);
  for (let k = 0; k < SEG4.length; k++) { const s = SEG4[k], f = cl(g * 8 - s.d, 0, 1); const sx = s.par < 0 ? s.x : E4[s.par][2], sy = s.par < 0 ? s.y : E4[s.par][3];
    const nx = -(s.y1 - s.y) / s.l, ny = (s.x1 - s.x) / s.l, w = Math.sin(t * 1.5 + s.o * 0.7 + s.d) * s.d * 1.1, ex = s.x1 + nx * w, ey = s.y1 + ny * w;
    E4[k] = [sx, sy, sx + (ex - sx) * f, sy + (ey - sy) * f, f]; }
  for (let pase = 0; pase < 2; pase++) for (let k = 0; k < SEG4.length; k++) { const s = SEG4[k], e = E4[k]; if (e[4] <= 0) continue;
    const verde = s.o % 2 === 0, th = Math.max(1, Math.round((4.4 - s.d * 0.58) * z * 1.5)) + (pase === 0 ? 2 : 0);
    const c = pase === 0 ? (verde ? hex('#163a2a') : hex('#3a2c10')) : (verde ? hex('#5ae88a') : hex('#ffd34a'));
    const x0 = X(e[0]), y0 = Y(e[1]), x1 = X(e[2]), y1 = Y(e[3]), n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0)));
    for (let i = 0; i <= n; i++) { const px = Math.round(x0 + (x1 - x0) * i / n), py = Math.round(y0 + (y1 - y0) * i / n), h = th >> 1;
      if (zonaAtom(px, py) || zonaAnio(px, py)) { if (pase === 1 && by(px, py) < 0.25) R.pset(px, py, hex('#3a2a5a')); continue; }
      if (th === 1) R.pset(px, py, c); else R.rect(px - h, py - h, px - h + th - 1, py - h + th - 1, c); }
    if (pase === 1) { const p = ((t * 0.9 - s.d * 0.22 + azar(s.o, 2)) % 1 + 1) % 1; if (p < e[4]) { const px = Math.round(x0 + (X(s.x1 + 0) - x0) * 0 + (x1 - x0) * p / Math.max(0.01, e[4])), py = Math.round(y0 + (y1 - y0) * p / Math.max(0.01, e[4])); if (!zonaAtom(px, py) && !zonaAnio(px, py)) R.pset(px, py, BLANCO); } }
    if (pase === 1 && s.d === 7 && e[4] >= 1) { const px = x1, py = y1, r = Math.max(1, Math.round(2.4 * z * 1.4)); if (!zonaAtom(px, py) && !zonaAnio(px, py - r)) { R.disco(px, py, r, [hex('#5a8ae8'), hex('#e85a7a'), hex('#e8c85a'), hex('#8ae8d8')][s.o % 4]); R.pset(px - 1, py - 1, BLANCO); } }
  }
  // el mundo verde de la rama de Doom y la chispa que sube desde Loki
  const ev = E4[VERDE4], vx = X(ev[2]), vy = Y(ev[3]), vr = tramo(t, DOOM - 0.1, DOOM + 0.5);
  if (vr > 0 && ev[4] >= 1) { const r = Math.round(2 + vr * 4); R.disco(vx, vy, r + 2, hex('#0e3a1e')); R.disco(vx, vy, r, hex('#2ab86a')); R.disco(vx - 1, vy - 1, Math.max(1, r - 2), hex('#5ae88a'));
    if (r >= 4) { R.pset(vx - 2, vy, hex('#d8ffe0')); R.pset(vx + 2, vy, hex('#d8ffe0')); R.rect(vx - 1, vy + 2, vx + 1, vy + 2, hex('#0e3a1e')); }
    const pr = r + 3 + ((t * 6) % 6); for (let k = 0; k < 16; k++) { const an = k * Math.PI / 8; if (by(k, 1) < 0.7) R.pset(Math.round(vx + Math.cos(an) * pr), Math.round(vy + Math.sin(an) * pr), hex('#3ae88a')); } }
  const ch = tramo(t, DESDE, AHI - 0.2);
  if (ch > 0 && ch < 1) { const q = ch * CADENA4.length, k = Math.min(CADENA4.length - 1, Math.floor(q)), e = E4[CADENA4[k]], f = q - k, cx = X(e[0] + (e[2] - e[0]) * f), cy = Y(e[1] + (e[3] - e[1]) * f);
    R.rect(cx - 1, cy - 1, cx + 1, cy + 1, hex('#d8ffe0')); R.pset(cx, cy, BLANCO); destello(cx, cy, 3, hex('#8affb0')); }
  // la isla de roca con su estrado
  const top = Y(0);
  for (let y = top; y <= Math.min(179, Y(70)); y++) { const wy = (y - AY) / z; let hw = 0; for (let k = 0; k < ISLA4.length - 1; k++) { const [ax, ay] = ISLA4[k], [bx, bby] = ISLA4[k + 1]; if (ax < 0 && wy >= ay && wy <= bby) hw = Math.max(hw, -(ax + (bx - ax) * (wy - ay) / Math.max(1, bby - ay))); }
    hw = Math.max(0, hw + Math.sin(wy * 0.7) * 2) * z; const x0 = Math.round(160 - hw), x1 = Math.round(160 + hw);
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0), banda = Math.floor(wy / 9) % 2; let c = u < 0.18 ? hex('#6a5a8a') : u > 0.8 ? hex('#241a36') : banda ? hex('#4a3e64') : hex('#3c3254');
      if (azar(x >> 1, y) < 0.06) c = hex('#7a6a9a'); R.pset(x, y, c); } }
  const rx = Math.round(66 * z), ry = Math.max(2, Math.round(10 * z)); elipse(160, top, rx, ry, hex('#3e3456')); elipse(160, top - 1, rx - 1, ry - 1, hex('#5a5078')); elipse(158, top - 2, Math.round(rx * 0.7), Math.max(1, ry - 3), hex('#6a6088'));
  for (let k = 0; k < 14; k++) { const a = azar(k, 21) * Math.PI * 2, d = 0.3 + azar(k, 22) * 0.6, x = Math.round(160 + Math.cos(a) * rx * d), y = Math.round(top + Math.sin(a) * ry * d); R.pset(x, y, k % 3 ? hex('#3a8a6a') : hex('#8ae8c8')); }
  for (let k = 0; k < 3; k++) { const w = Math.round((40 - k * 10) * z), h = Math.max(1, Math.round(4 * z)), y = top - (k + 1) * h; R.rect(160 - w, y, 160 + w, y + h - 1, k % 2 ? hex('#8a80a8') : hex('#a49cc0')); R.rect(160 - w, y + h - 1, 160 + w, y + h - 1, hex('#5a5078')); }
  const suelo = top - 3 * Math.max(1, Math.round(4 * z));
  // el trono de ramas doradas, Loki y las hebras que le bajan a las manos
  const tw = Math.round(11 * z), th = Math.round(30 * z);
  for (let k = -1; k <= 1; k += 2) { R.linea(160 + k * tw, suelo, 160 + k * Math.round(tw * 0.7), suelo - th, hex('#c89a2a')); R.linea(160 + k * (tw - 1), suelo, 160 + k * Math.round(tw * 0.5), suelo - th - Math.round(4 * z), hex('#ffd34a')); }
  const lk = actorF(EL.loki, 160, suelo, z, t, { dir: 1, brazos: true, sonrisa: t > AHI - 0.3 });
  for (let k = -1; k <= 1; k += 2) { R.rect(160 + k * tw - Math.round(2 * z), suelo - Math.round(9 * z), 160 + k * tw + Math.round(2 * z), suelo - Math.round(7 * z), hex('#ffd34a')); }
  const tr = E4[0]; for (const dx of [-1, 1]) R.linea(160 + dx * Math.round(8 * z), lk.cabeza[1] + Math.round(4 * z), X(tr[0]), Y(tr[1]), dx < 0 ? hex('#5ae88a') : hex('#ffd34a'));
};
// ── 5 · el cine del reestreno ──
const PANTALLA5 = [96, 22, 224, 100];
const puertaEnPantalla = (t, k) => {
  const [x0, y0, x1, y1] = k;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let c;
    if (y < y0 + 16) c = by(x, y) < 0.5 ? hex('#141a3a') : hex('#1c2450');
    else if (y > y1 - 12) c = (y - y1) % 3 === 0 ? hex('#3a2a20') : hex('#5a4030');
    else c = (y - y0) % 5 === 0 ? hex('#8a8070') : x < 150 ? hex('#c8bea6') : hex('#b0a690');
    R.pset(x, y, c); }
  if (Math.floor(t * 2) % 3) R.pset(x0 + 20, y0 + 6, hex('#fff6d8')); R.pset(x0 + 60, y0 + 9, hex('#fff6d8')); R.pset(x0 + 104, y0 + 4, hex('#c8c8f0'));
  caja(x0 + 46, y0 + 24, x0 + 74, y1 - 12, hex('#6a2a22')); crect(x0 + 49, y0 + 28, x0 + 59, y0 + 46, hex('#7a3428'), k); crect(x0 + 61, y0 + 28, x0 + 71, y0 + 46, hex('#7a3428'), k); R.pset(x0 + 69, y0 + 52, hex('#ffd34a'));
  R.disco(x0 + 38, y0 + 34, 4, hex('#5a4a20')); R.disco(x0 + 38, y0 + 34, 2, hex('#ffe68a'));
  caja(x0 + 84, y0 + 26, x0 + 112, y0 + 50, hex('#e8a040')); crect(x0 + 97, y0 + 27, x0 + 98, y0 + 49, hex('#7a5030'), k);
  const u = tramo(t, VIO, P6 - 0.1), sx = Math.round(lerp(x1 + 4, x0 + 76, u)), sy = y1 - 12;
  R.recorte(k); R.rect(sx, sy - 26, sx + 9, sy, hex('#100c18')); R.disco(sx + 4, sy - 26, 5, hex('#100c18'));
  R.linea(sx, sy - 30, sx - 3, sy - 38, hex('#100c18')); R.linea(sx + 8, sy - 30, sx + 11, sy - 38, hex('#100c18')); R.linea(sx + 1, sy - 30, sx - 2, sy - 38, hex('#100c18')); R.linea(sx + 7, sy - 30, sx + 10, sy - 38, hex('#100c18'));
  R.recorte(null);
};
const PUBLICO5 = [[34, hex('#3a2418'), hex('#4a6a9a')], [62, hex('#d8b060'), hex('#9a3a3a')], [92, hex('#1c1424'), hex('#3a8a5a')], [230, hex('#6a3a1a'), hex('#d8a040')], [258, hex('#1c1424'), hex('#5a4a8a')], [288, hex('#a8743c'), hex('#2a4a7a')]];
const p5 = (t) => {
  const vacia = t > VIO - 0.1, planos = tramo(t, P5 + 0.3, SEPT + 0.5) * (1 - tramo(t, VIO - 0.4, VIO - 0.1));
  T.sala(R, t, { encuadre: 'reunion', camara: 'pantalla', planos, vacia });
  if (vacia) { puertaEnPantalla(t, PANTALLA5); if (t < VIO + 0.12) velo(96, 22, 224, 100, BLANCO, 0.7); }
  // la espectadora que llega por delante del escenario con su cubo de palomitas
  const u = tramo(t, SEPT - 0.4, REES + 1.2), ex = Math.round(lerp(-16, 128, u));
  if (u > 0) { const r = R.actor(EL.espectadora, ex, 165, t, { dir: 1, anda: u < 1, sostiene: true, sorpresa: t > VIO, sonrisa: u >= 1 && t < VIO }); const [mx, my] = r.mano;
    caja(mx - 3, my - 7, mx + 4, my, hex('#e8e0d0')); R.rect(mx - 2, my - 6, mx - 1, my - 1, hex('#d84040')); R.rect(mx + 2, my - 6, mx + 3, my - 1, hex('#d84040')); for (let k = 0; k < 5; k++) R.disco(mx - 2 + k * 1.5, my - 8 - (k % 2), 1, hex('#fff2b0')); }
  T.salaDelante(R, t, { encuadre: 'reunion', camara: 'pantalla', planos, vacia });
  PUBLICO5.forEach(([x, pelo, ropa], k) => { const gira = t > VIO + 0.15 + k * 0.05 ? (k < 3 ? 1 : -1) : 0; espaldas(x + gira, 160 + (k % 2), pelo, ropa); if (k === 1 || k === 4) { caja(x + 7, 166, x + 13, 172, hex('#e8e0d0')); R.rect(x + 8, 165, x + 12, 166, hex('#fff2b0')); } });
  if (t > VIO + 0.2) R.bocadillo(62, 148, { icono: '!' });
  if (t > SEPT && t < SEPT + 1.4) { const fl = Math.floor(t * 10) % 3 === 0; if (fl) R.rect(286, 156, 290, 158, hex('#c8e8ff')); }
};
// ── 6 · el porche de Peggy de noche (fondo local) ──
const PORCHE6 = () => fijo('porche6', () => {
  // la noche del jardín, a la derecha del poste
  degradado(266, 0, 319, 116, [hex('#0a0e24'), hex('#121a3a'), hex('#1c2850'), hex('#26345e')]);
  for (let k = 0; k < 26; k++) { const x = 268 + Math.round(azar(k, 61) * 50), y = Math.round(48 + azar(k, 62) * 50); R.pset(x, y, azar(k, 63) < 0.4 ? hex('#fff6d8') : hex('#8a90c0')); }
  for (let x = 266; x <= 319; x++) { const h = 96 + Math.round(Math.sin(x * 0.2) * 4 + azar(x >> 2, 3) * 6); for (let y = h; y <= 118; y++) R.pset(x, y, y < h + 2 ? hex('#1a3a2a') : hex('#10241c')); }
  for (let x = 266; x <= 319; x++) for (let y = 116; y <= 150; y++) R.pset(x, y, azar(x, y) < 0.3 ? hex('#1e4a2a') : by(x, y) < 0.5 ? hex('#16361e') : hex('#123018'));
  for (let x = 270; x <= 319; x += 8) { R.rect(x, 104, x + 2, 122, hex('#c8c0b0')); R.pset(x + 1, 103, hex('#c8c0b0')); } R.rect(266, 108, 319, 109, hex('#a8a090')); R.rect(266, 116, 319, 117, hex('#a8a090'));
  // la pared de tablas de madera pintada
  for (let y = 12; y <= 148; y++) for (let x = 0; x <= 262; x++) { const j = (y - 12) % 7; let c = j === 0 ? hex('#8a8474') : j === 1 ? hex('#d8d0bc') : hex('#e6dfcc'); if (j > 1 && azar(x >> 2, y) < 0.05) c = hex('#cfc7b2'); R.pset(x, y, c); }
  // el techo del porche (tablillas azules) y la viga
  for (let y = 0; y <= 9; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, (x % 6 === 0) ? hex('#6a8a9a') : y < 2 ? hex('#7a9aaa') : hex('#9ab8c4'));
  tablasH(0, 10, 319, 14, 5, [hex('#f0ece0'), hex('#e0dccc'), hex('#c8c2b0'), hex('#8a8474')], 6);
  // el poste y la barandilla del fondo
  caja(262, 10, 268, 150, hex('#ece6d6')); R.rect(263, 11, 263, 149, BLANCO); R.rect(267, 11, 267, 149, hex('#b8b2a2'));
  // la puerta: marco, montante con luz
  caja(114, 58, 154, 150, hex('#f2eee2')); R.rect(115, 59, 115, 149, BLANCO); R.rect(153, 59, 153, 149, hex('#c8c2b0'));
  caja(118, 62, 150, 69, hex('#f8d890')); for (let x = 122; x < 148; x += 6) R.rect(x, 63, x, 68, hex('#c8a060'));
  // la ventana con cortinas y luz cálida (lo de dentro lo pone la escena)
  caja(176, 66, 238, 124, hex('#f2eee2')); R.rect(172, 124, 242, 127, hex('#f2eee2')); R.rect(172, 127, 242, 128, hex('#a8a292'));
  // las contraventanas verdes de lamas
  for (const x0 of [165, 239]) { caja(x0, 64, x0 + 10, 126, hex('#3a6a4a')); for (let y = 67; y < 124; y += 3) { R.rect(x0 + 2, y, x0 + 8, y, hex('#2a4a34')); R.rect(x0 + 2, y + 1, x0 + 8, y + 1, hex('#5a8a6a')); } }
  // la ventana de la izquierda, en penumbra, con su maceta en el alféizar
  marco(20, 44, 80, 100, hex('#f2eee2'), 3); R.rect(23, 47, 77, 97, hex('#3a2a3a')); for (let y = 47; y <= 97; y++) for (let x = 23; x <= 77; x++) if (by(x, y) < 0.3 + (y - 47) / 160) R.pset(x, y, hex('#4a3446'));
  R.rect(49, 47, 50, 97, hex('#f2eee2')); R.rect(23, 71, 77, 72, hex('#f2eee2')); R.rect(16, 100, 84, 103, hex('#f2eee2')); R.rect(16, 104, 84, 104, hex('#a8a292'));
  for (const [a, b] of [[23, 30], [70, 77]]) for (let x = a; x <= b; x++) for (let y = 47; y <= 97; y++) R.pset(x, y, (x + (y >> 2)) % 3 ? hex('#c8b890') : hex('#e8dcc0'));
  caja(56, 92, 66, 99, hex('#b0603a')); for (let k = 0; k < 5; k++) R.disco(58 + k * 2, 89 - (k % 2) * 2, 2, hex('#3a7a3a'));
  // la jardinera con geranios
  caja(176, 128, 238, 138, hex('#7a4a2a')); tablasH(177, 129, 237, 137, 3, [hex('#9a6a3a'), hex('#8a5a30'), hex('#6a4224'), hex('#5a3418')], 8);
  // el buzón y el número
  caja(160, 92, 172, 104, hex('#2a2a32')); R.rect(161, 93, 171, 94, hex('#4a4a56')); R.rect(172, 94, 174, 99, hex('#c83a3a'));
  caja(88, 66, 104, 76, hex('#3a2a1a')); R.numero('28', 96, 74, { centro: true, color: hex('#e8c860') });
  // el banco con su cojín y un periódico
  tablasH(14, 116, 84, 121, 3, [hex('#b07a48'), hex('#9a6a3a'), hex('#7a5030'), hex('#5a3418')], 3); R.rect(14, 122, 84, 125, hex('#5a3418'));
  for (const x of [18, 78]) caja(x, 122, x + 4, 146, hex('#7a5030')); tablasH(14, 128, 84, 132, 3, [hex('#b07a48'), hex('#9a6a3a'), hex('#7a5030'), hex('#5a3418')], 4);
  caja(22, 120, 56, 128, hex('#a83a3a')); for (let x = 24; x < 56; x += 4) R.rect(x, 121, x + 1, 127, hex('#c85050'));
  caja(60, 123, 74, 128, hex('#e8e4d8')); R.rect(62, 125, 72, 125, hex('#8a8a8a'));
  // el suelo del porche y el escalón
  for (let y = 150; y <= 167; y++) for (let x = 0; x <= 319; x++) { const j = (y - 150) % 4; R.pset(x, y, j === 3 ? hex('#4a5a66') : j === 0 ? hex('#8a9aa6') : hex('#6a7a88')); if (j > 0 && j < 3 && azar(x >> 3, y) < 0.04) R.pset(x, y, hex('#5a6a78')); }
  R.rect(0, 168, 319, 170, hex('#e8e4d8')); R.rect(0, 171, 319, 171, hex('#a8a292'));
  for (let y = 172; y <= 179; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, y === 172 ? hex('#3a4a56') : by(x, y) < 0.5 ? hex('#5a6a78') : hex('#4e5e6c'));
  caja(110, 151, 158, 157, hex('#8a6a3a')); for (let x = 112; x < 157; x += 3) R.rect(x, 152, x, 156, hex('#a8844a'));
  // las botas de agua
  caja(162, 140, 167, 151, hex('#2a4a3a')); caja(168, 141, 173, 151, hex('#2a4a3a')); R.rect(162, 149, 173, 151, hex('#1a2a22'));
});
const DENTRO6 = () => fijo('dentro6', () => {
  // el recibidor, por la puerta abierta: papel pintado, la escalera, una lámpara
  for (let y = 70; y <= 149; y++) for (let x = 118; x <= 150; x++) R.pset(x, y, (x - 118) % 6 < 2 ? hex('#c8904a') : hex('#d8a860'));
  for (let k = 0; k < 6; k++) { const x = 124 + k * 5, y = 116 - k * 6; R.rect(x, y, x + 10, y + 1, hex('#6a3a1a')); R.rect(x + 9, y, x + 9, y + 10, hex('#8a5a30')); }
  R.rect(118, 136, 150, 149, hex('#7a2a24')); for (let x = 120; x < 150; x += 4) R.rect(x, 137, x + 1, 148, hex('#9a3a2a'));
  R.disco(126, 84, 4, hex('#fff2b0')); R.rect(125, 88, 127, 96, hex('#6a4a2a'));
});
const LOKI_TVA = { ...EL.loki, detras: undefined, pal: { ...EL.loki.pal, C: hex('#8a5a32'), c: hex('#6a4224'), W: hex('#8a5a32'), J: hex('#8a5a32'), F: hex('#3a3030'), n: hex('#3a3030'), G: hex('#6a4224') } };
const p6 = (t) => {
  R.copiar(PORCHE6());
  // la ventana: dentro, la lámpara, un cuadro y la sombra de alguien que cruza; las cortinas se mecen
  R.rect(178, 68, 236, 122, hex('#e8b060')); R.disco(222, 104, 7, hex('#fff0b8')); R.rect(219, 110, 225, 122, hex('#8a5a30')); R.rect(188, 76, 204, 88, hex('#7a5030')); R.rect(190, 78, 202, 86, hex('#5a8aa8'));
  const sx = 178 + ((t * 9) % 70); if (sx < 232 && t < STEVE - 1.5) R.rect(Math.round(sx), 84, Math.round(sx) + 8, 122, hex('#b07a40'));
  const ond = Math.round(Math.sin(t * 1.3) * 1.5);
  for (const [a, b] of [[178, 190 + ond], [224 - ond, 236]]) for (let x = a; x <= b; x++) for (let y = 68; y <= 122; y++) R.pset(x, y, ((x + (y >> 3)) % 4 < 2) ? hex('#e84a4a') : hex('#f4ece0'));
  R.rect(206, 68, 207, 122, hex('#f2eee2')); R.rect(178, 94, 236, 95, hex('#f2eee2'));
  // la puerta, que se abre hacia dentro
  const ab = suave(tramo(t, ABRE, ABRE + 0.6));
  if (ab > 0) { const d = DENTRO6(); for (let y = 70; y <= 149; y++) for (let x = 118; x <= 150; x++) R.pset(x, y, d[y * 320 + x]); }
  const w = Math.round(32 * (1 - ab)) + (ab > 0 ? 3 : 0);
  if (w > 0) { caja(118, 70, 118 + w, 149, hex('#3a5a3a')); if (w > 12) { caja(121, 74, 118 + w - 3, 106, hex('#466a46')); caja(121, 110, 118 + w - 3, 145, hex('#466a46')); R.disco(118 + w - 5, 112, 1, hex('#ffd34a')); R.rect(118 + Math.round(w / 2) - 2, 88, 118 + Math.round(w / 2) + 2, 92, hex('#c8a040')); } }
  // la luz que sale al porche
  if (ab > 0) for (let y = 150; y <= 171; y++) { const e = (y - 150) * 0.5; for (let x = Math.round(118 - e); x <= Math.round(150 + e); x++) if (by(x, y) < 0.5 * ab) R.pset(x, y, mez(R.pget(x, y), hex('#ffd890'), 0.35)); }
  // el farol con su halo y las polillas
  R.disco(104, 92, 12, mez(hex('#e6dfcc'), hex('#fff0b0'), 0.35 + 0.05 * Math.sin(t * 13))); caja(100, 84, 108, 98, hex('#2a2a2a')); R.rect(101, 86, 107, 96, hex('#ffe68a')); R.rect(103, 82, 105, 84, hex('#2a2a2a')); R.rect(99, 98, 109, 99, hex('#2a2a2a'));
  for (let k = 0; k < 3; k++) { const an = t * (3 + k) + k * 2, x = Math.round(104 + Math.cos(an) * (6 + k * 2)), y = Math.round(90 + Math.sin(an * 1.3) * (5 + k)); R.pset(x, y, hex('#d8d0b8')); R.pset(x + 1, y, hex('#b8b098')); }
  // el gato del banco mueve la cola; las luciérnagas del jardín
  R.rect(30, 114, 42, 119, hex('#3a3a42')); R.disco(43, 115, 3, hex('#3a3a42')); R.pset(42, 112, hex('#3a3a42')); R.pset(45, 112, hex('#3a3a42')); R.pset(44, 115, hex('#c8e060'));
  const ca = Math.sin(t * 3); R.linea(30, 117, 24, Math.round(114 + ca * 3), hex('#3a3a42')); R.linea(30, 118, 24, Math.round(115 + ca * 3), hex('#2a2a32'));
  for (let k = 0; k < 5; k++) { if (Math.sin(t * 2 + k * 1.7) < 0.2) continue; const x = Math.round(276 + azar(k, 70) * 40 + Math.sin(t * 0.7 + k) * 5), y = Math.round(118 + azar(k, 71) * 28 + Math.cos(t * 0.9 + k) * 3); R.pset(x, y, hex('#e8ff8a')); }
  // las cestas de helechos colgadas del techo y el carillón
  for (const [hx, ln] of [[12, 18], [176, 22]]) { const sw = Math.round(Math.sin(t * 1.1 + hx) * 1.5); R.linea(hx, 10, hx + sw, 10 + ln, hex('#5a5a5a')); caja(hx + sw - 6, 10 + ln, hx + sw + 6, 16 + ln, hex('#9a6a3a'));
    for (let k = 0; k < 7; k++) { const a = Math.PI * (0.1 + k * 0.13), l = 7 + (k % 3) * 2; R.linea(hx + sw, 11 + ln, Math.round(hx + sw + Math.cos(a) * l * (k % 2 ? 1 : -1)), Math.round(12 + ln + Math.sin(a) * l), k % 2 ? hex('#3a8a44') : hex('#4aa452')); } }
  { const sw = Math.sin(t * 2.3) * 2; R.linea(246, 10, 246, 16, hex('#8a8a8a')); for (let k = 0; k < 3; k++) { const x = Math.round(243 + k * 3 + sw * (k - 1) * 0.5); R.rect(x, 17, x, 26 + k * 2, hex('#c8ccd8')); } R.rect(243, 16, 249, 16, hex('#6a4a2a')); }
  // las plantas
  planta(98, 150, t, 1, 2); for (let x = 180; x <= 234; x += 9) { R.disco(x, 126, 3, hex('#2a6a34')); R.disco(x + 1, 124, 2, hex('#e83a3a')); R.pset(x, 123, hex('#ff8a8a')); }
  // la mecedora delante de la ventana, que se mece sola
  { const a = Math.sin(t * 1.6) * 0.08, cx = 214, by1 = 154, rot = (dx, dy) => [Math.round(cx + dx * Math.cos(a) - dy * Math.sin(a)), Math.round(by1 + dx * Math.sin(a) + dy * Math.cos(a))];
    const L = (a1, b1, c1) => { const p = rot(...a1), q = rot(...b1); R.linea(p[0], p[1], q[0], q[1], c1); };
    for (const d of [0, 1]) { L([-16, d], [14, d - 2], hex('#5a3418')); } L([-10, -2], [-10, -16], hex('#7a4a24')); L([10, -2], [10, -16], hex('#7a4a24'));
    for (const d of [0, 1]) L([-12, -16 - d], [12, -16 - d], hex('#9a6a3a')); for (const dx of [8, 10, 12]) L([dx, -16], [dx + 3, -38], hex('#9a6a3a')); L([7, -38], [17, -38], hex('#7a4a24'));
    const c0 = rot(-8, -19), c1 = rot(8, -17); R.rect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.max(c0[0], c1[0]), Math.max(c0[1], c1[1]), hex('#3a6ac8')); }
  // Peggy y Steve en la puerta; Loki con la chaqueta de la TVA llama y luego tiende la mano
  if (ab > 0.6) { if (t > STEVE) R.actor(QE.steveCasaQE, 136, 149, t, { dir: 1, dedo: t > STEVE + 0.2, habla: t > STEVE && Math.sin(t * 8) > 0 }); R.actor(QE.peggyCasaQE, 121, 150, t, { dir: 1, sorpresa: t < TVA, enfado: t > TVA && t < AYUDA, sonrisa: t > AYUDA + 0.6 }); }
  const llama = t > TOC - 0.15 && t < TOC + 0.55, golpe = llama && Math.floor((t - TOC + 0.15) * 6) % 2 === 0;
  const lx = Math.round(lerp(176, 156, tramo(t, P6, TOC - 0.2)));
  R.actor(LOKI_TVA, lx, 156, t, { dir: -1, anda: t < TOC - 0.2, dedo: golpe, sostiene: t > AYUDA ? [lx - 6, 136] : undefined, sonrisa: t > AYUDA, habla: t > TVA && t < AYUDA && Math.sin(t * 8) > 0 });
  if (t > TVA && t < TVA + 0.6) destello(lx + 8, 140, 3);
  if (golpe) { R.pset(150, 112, BLANCO); R.pset(152, 110, BLANCO); }
};
// ── 7 · la terraza de Wakanda ──
const pantera = (x, y, t, anda, dir = 1, sentada = false) => {
  const e = 1.5, px = (i, j, c) => { const X = Math.round(dir > 0 ? x + i * e : x + (22 - i) * e), Y = Math.round(y + j * e); R.rect(X, Y, X + 1, Y + 1, c); }, N = hex('#16121e'), S = hex('#2e2840'), L = hex('#4a4266');
  const p = anda ? Math.floor(t * 6) % 2 : 0;
  if (!sentada) { for (let i = 3; i <= 17; i++) for (let j = -9; j <= -4; j++) px(i, j, j === -9 ? L : j < -7 ? S : N); for (const [i, k] of [[4, p], [7, 1 - p], [14, p], [17, 1 - p]]) for (let j = -4; j <= -1 + (k ? -1 : 0); j++) { px(i, j, N); px(i + 1, j, N); } }
  else { for (let i = 8; i <= 16; i++) for (let j = -12; j <= -1; j++) if (j > -12 + (16 - i) * 0.2) px(i, j, j < -9 ? S : N); for (let i = 5; i <= 9; i++) px(i, -1, N); px(14, -1, N); px(16, -1, N); }
  const hx = sentada ? 15 : 18, hy = sentada ? -15 : -10;
  for (let i = -2; i <= 3; i++) for (let j = -3; j <= 2; j++) if (i * i + j * j < 10) px(hx + i, hy + j, j < -1 ? S : N);
  px(hx - 1, hy - 4, N); px(hx + 2, hy - 4, N); px(hx + 2, hy - 1, hex('#e8d040')); px(hx - 1, hy - 1, hex('#e8d040')); px(hx + 4, hy + 1, S);
  const cola = Math.sin(t * 3); for (let k = 0; k < 7; k++) px(2 - k * 0.6 + (sentada ? 5 : 0), Math.round((sentada ? -2 : -8) - k * 0.8 + Math.sin(k * 0.8 + t * 3) * cola * 1.5), N);
};
const p7 = (t) => {
  T.mundo(R, t, { encuadre: 'wakanda' });
  const alza = t > PANTERA && t < PANTERA + 1.4;
  for (const [x, d] of [[44, 1], [262, -1]]) { const r = R.actor(EL.dorais, x, 162, t, { dir: d, sostiene: alza ? [x + (d > 0 ? 15 : 0), 128] : [x + (d > 0 ? 14 : 1), 142], sonrisa: alza }); palo(r.mano, alza ? 18 : 14, alza ? 4 : 18, hex('#8a6a3a'), hex('#d8dce8')); }
  const u = tramo(t, P7 + 0.2, SHURI + 0.3), sx = Math.round(lerp(70, 142, suave(u)));
  const v = tramo(t, SHURI - 0.4, PANTERA - 0.1), px = Math.round(lerp(330, 164, v)), sienta = v >= 1;
  pantera(px, 162, t, v > 0 && v < 1, -1, sienta);
  const acaricia = t > PANTERA + 0.4;
  R.actor(EL.shuri, sx, 162, t, { dir: 1, anda: u > 0 && u < 1, sostiene: acaricia ? [sx + 18, 146 + Math.round(Math.sin(t * 5))] : undefined });
  if (t > PANTERA && t < PANTERA + 0.7) destello(sx + 7, 136, 4, hex('#d8dcf8'));
};
// ── 8 · la orilla de la cascada ──
const NINO = { ...QE.hijoRogersQE, pal: { ...QE.hijoRogersQE.pal, S: hex('#7a4a2a'), s: hex('#5a3418'), H: hex('#1c1424'), h: hex('#2a2030'), C: hex('#e8e0c8'), c: hex('#b8b098') } };
const p8 = (t) => {
  T.mundo(R, t, { encuadre: 'wakanda', camara: 'agua' });
  const u = tramo(t, P8 + 0.3, HIJO), nx = Math.round(lerp(300, 236, suave(u)));
  const vuelve = t > MET, mano = t > SECRETO + 0.2;
  R.actor(EL.shuri, 206, 162, t, { dir: vuelve ? 1 : -1, sorpresa: vuelve && t < HIJO + 0.6, sostiene: mano ? [234, 142] : undefined });
  R.actor(NINO, nx, 162, t, { dir: -1, anda: u > 0 && u < 1, sonrisa: t > HIJO + 0.3 });
  if (t > SECRETO + 0.3 && t < SECRETO + 1.6) { const f = Math.floor(t * 8) % 3; destello(296, 112 + f, 3 + f, hex('#ffe68a')); destello(288, 124, 2, hex('#ffe68a')); }
};
// ── 9 · los montes de los Jabari (fondo local) ──
const MONTES9 = () => fijo('montes9', () => {
  degradado(0, 0, 319, 96, [hex('#6a98c8'), hex('#86acd6'), hex('#a4c2e2'), hex('#c4d8ec'), hex('#dfe8f2')]);
  const pico = (cx, cy, w, c1, c2, nieve, sem) => { for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const d = Math.abs(x - cx) / w, top = Math.round(cy + d * d * 10 + d * (110 - cy) * 0.9 + (azar(x >> 1, sem) - 0.5) * 3);
    for (let y = Math.max(0, top); y <= 118; y++) { if (zonaAtom(x, y)) continue; const sn = y < top + nieve * (1 - d) && azar(x, y + sem) < 0.92; R.pset(x, y, sn ? (x < cx ? hex('#f4f8ff') : hex('#c8d4e8')) : x < cx ? c1 : c2); } } };
  pico(70, 40, 90, hex('#8a9ab8'), hex('#6a7a98'), 18, 1); pico(200, 50, 80, hex('#8a9ab8'), hex('#6a7a98'), 16, 2); pico(300, 60, 60, hex('#8a9ab8'), hex('#6a7a98'), 14, 3);
  pico(140, 70, 70, hex('#5a6a88'), hex('#46546e'), 12, 4); pico(30, 76, 50, hex('#5a6a88'), hex('#46546e'), 10, 5);
  // el valle con su bruma y, muy lejos, la ciudad dorada (con la torre del trono, más alta)
  for (let y = 98; y <= 122; y++) for (let x = 0; x <= 319; x++) if (by(x, y) < (y - 96) / 30) R.pset(x, y, hex('#b8c8d8'));
  for (let k = 0; k < 11; k++) { const x = 18 + k * 8 + Math.round(azar(k, 90) * 3), h = 8 + Math.round(azar(k, 91) * 10) + (k === 5 ? 12 : 0), oro = k % 3 !== 1;
    R.rect(x, 117 - h, x + 5, 117, oro ? hex('#c8a040') : hex('#4a8a6a')); R.rect(x, 117 - h, x + 1, 117, oro ? hex('#e8c860') : hex('#6aaa8a')); R.poligono([[x - 1, 117 - h], [x + 6, 117 - h], [x + 2.5, 117 - h - 6]], oro ? hex('#ffd34a') : hex('#e8c860'));
    for (let y = 119 - h; y < 116; y += 3) R.pset(x + 3, y, hex('#fff2b0')); }
  R.rect(14, 117, 112, 119, hex('#8aa080'));
  // las laderas de pinos (dos términos)
  for (let x = 0; x <= 319; x++) { const top = Math.round(118 + Math.sin(x * 0.03) * 5 + Math.sin(x * 0.11) * 3); for (let y = top; y <= 156; y++) R.pset(x, y, (azar(x >> 1, y >> 1) < 0.15) ? hex('#3a5a4a') : by(x, y) < 0.5 ? hex('#2a4a3a') : hex('#24402f')); }
  for (let k = 0; k < 44; k++) { const x = Math.round(azar(k, 50) * 330 - 5), y = Math.round(122 + azar(k, 51) * 22); for (let j = 0; j < 12; j++) { const w = Math.round(j * 0.45); R.rect(x - w, y + j, x + w, y + j, j % 3 === 0 ? hex('#e8f0f8') : hex('#1a3a2a')); } R.rect(x, y + 12, x, y + 14, hex('#4a3020')); }
  // la casa de troncos con el tejado nevado
  for (let y = 108; y <= 140; y++) for (let x = 236; x <= 306; x++) { const j = (y - 108) % 5; R.pset(x, y, j === 4 ? hex('#3a2414') : j === 0 ? hex('#8a5a32') : hex('#6a4224')); }
  R.poligono([[228, 110], [271, 84], [314, 110]], hex('#4a2a18')); R.poligono([[230, 108], [271, 86], [312, 108]], hex('#eef4ff')); R.linea(230, 108, 271, 86, hex('#c8d4e8'));
  caja(262, 118, 280, 140, hex('#3a2414')); R.rect(264, 120, 278, 140, hex('#5a3a20')); caja(244, 116, 256, 126, hex('#3a2414')); R.rect(245, 117, 255, 125, hex('#f0b050')); caja(288, 116, 300, 126, hex('#3a2414')); R.rect(289, 117, 299, 125, hex('#f0b050'));
  for (const x of [236, 306]) { R.rect(x - 2, 104, x + 1, 140, hex('#5a3a20')); R.rect(x - 3, 102, x + 2, 104, hex('#eef4ff')); }
  R.rect(292, 76, 298, 94, hex('#5a4a40')); R.rect(291, 74, 299, 76, hex('#eef4ff'));
  // el suelo nevado del primer término: nieve con sombras azules, piedras y huellas
  for (let x = 0; x <= 319; x++) { const top = Math.round(154 + Math.sin(x * 0.05 + 1) * 3 + azar(x >> 3, 7) * 2); for (let y = top; y <= 179; y++) { const d = azar(x >> 1, y >> 1); R.pset(x, y, y < top + 2 ? hex('#c8d4e8') : d < 0.12 ? hex('#d4def0') : by(x, y) < 0.15 + (y - top) / 90 ? hex('#dfe8f6') : hex('#f4f8ff')); } }
  for (let k = 0; k < 9; k++) { const x = Math.round(10 + azar(k, 60) * 300), y = Math.round(164 + azar(k, 61) * 12); if (x > 120 && x < 216) continue; R.disco(x, y, 3, hex('#5a5a6a')); R.disco(x - 1, y - 1, 2, hex('#7a7a8a')); R.rect(x - 3, y - 3, x + 2, y - 3, hex('#f4f8ff')); }
  for (let k = 0; k < 8; k++) { const x = 104 + k * 4, y = 172 - k * 2 + (k % 2) * 2; R.rect(x, y, x + 1, y + 1, hex('#a8b8d4')); }
  // la roca del centro, donde sube M'Baku
  for (let y = 148; y <= 179; y++) { const w = Math.round(22 + (y - 148) * 1.1 + Math.sin(y * 0.7) * 2); for (let x = 162 - w; x <= 162 + w; x++) { const u = (x - 162 + w) / (2 * w); let c = u < 0.2 ? hex('#8a8a9a') : u > 0.75 ? hex('#4a4a5a') : azar(x >> 1, y >> 1) < 0.2 ? hex('#7a7a8a') : hex('#626272');
    if (y < 152 + Math.round(azar(x >> 2, 9) * 3)) c = by(x, y) < 0.7 ? hex('#f4f8ff') : hex('#d4def0'); R.pset(x, y, c); } }
  for (const [x0, y0, x1, y1] of [[148, 158, 154, 170], [170, 160, 176, 174], [158, 166, 162, 178]]) R.linea(x0, y0, x1, y1, hex('#3a3a4a'));
  // el montón de leña y el poste tallado
  for (let k = 0; k < 6; k++) { const x = 64 + (k % 3) * 9 + (k > 2 ? 4 : 0), y = 158 - (k > 2 ? 7 : 0); R.disco(x, y, 4, hex('#5a3418')); R.disco(x, y, 3, hex('#b08050')); R.disco(x, y, 1, hex('#8a5a30')); }
  R.rect(58, 147, 94, 149, hex('#f4f8ff'));
  caja(226, 104, 238, 162, hex('#6a4224')); for (let y = 108; y < 160; y += 12) { R.rect(228, y, 236, y + 1, hex('#4a2a16')); R.rect(229, y + 4, 230, y + 5, hex('#2a1a0e')); R.rect(234, y + 4, 235, y + 5, hex('#2a1a0e')); R.rect(230, y + 8, 234, y + 8, hex('#2a1a0e')); }
  R.poligono([[222, 104], [242, 104], [232, 94]], hex('#4a2a16')); R.rect(222, 102, 242, 104, hex('#f4f8ff'));
});
const JABARI = { ...EL.mbaku, pal: { ...EL.mbaku.pal, C: hex('#9a9aa0'), c: hex('#6a6a74'), n: hex('#6a6a74') } };
const p9 = (t) => {
  R.copiar(MONTES9());
  nubes(t, [[20, 32, 40, 2.2], [150, 42, 30, 3.4], [240, 28, 26, 1.4]], [hex('#a8b8d0'), hex('#dde6f2'), BLANCO], [0, 23, 270, 96]);
  pajaros(t, 3, 52, 6, hex('#2a2a3a'), 9);
  // el humo de la chimenea
  for (let k = 0; k < 7; k++) { const v = ((t * 0.35 + k / 7) % 1), x = Math.round(295 + Math.sin(v * 6 + t) * 3 - v * 14), y = Math.round(72 - v * 26); if (!zonaAtom(x, y)) R.disco(x, y, 2 + Math.round(v * 3), mez(hex('#c8ccd8'), hex('#eef2f8'), v)); }
  // el brasero con su fuego y el estandarte de piel (vida del fondo)
  R.rect(40, 156, 41, 170, K); R.rect(52, 156, 53, 170, K); R.rect(38, 152, 55, 157, K); R.rect(39, 153, 54, 156, hex('#4a4a54')); R.rect(39, 153, 54, 153, hex('#7a7a84'));
  for (let k = 0; k < 9; k++) { const v = ((t * 1.7 + k / 9) % 1), x = Math.round(46 + Math.sin(k * 2.1 + t * 7) * (4 - v * 3)), y = Math.round(152 - v * 14); R.disco(x, y, Math.max(0, 2 - Math.round(v * 2)), v < 0.3 ? hex('#fff2a0') : v < 0.65 ? hex('#ffa030') : hex('#d04818')); }
  for (let k = 0; k < 3; k++) { const v = ((t * 0.5 + k / 3) % 1); R.pset(Math.round(44 + k * 2 + Math.sin(t * 3 + k) * 2), Math.round(136 - v * 30), mez(hex('#ffc860'), hex('#8a8a94'), v)); }
  R.rect(276, 100, 277, 168, K); R.rect(276, 101, 276, 167, hex('#6a4224'));
  for (let y = 0; y < 30; y++) { const ola = Math.round(Math.sin(t * 2.4 - y * 0.25) * (y / 10)); R.rect(278 + ola, 104 + y, 292 + ola - Math.round(y / 8), 104 + y, y === 0 || y === 29 ? K : (y % 6 < 3 ? hex('#e8e0d0') : hex('#b8a888'))); R.pset(278 + ola, 104 + y, K); R.pset(292 + ola - Math.round(y / 8), 104 + y, K); }
  R.disco(285 + Math.round(Math.sin(t * 2.4 - 3) * 1.5), 118, 3, hex('#5a5a64'));
  // los dos guerreros con sus bastones: golpean el suelo a la vez
  const golpe = t > TRIBU && t < TRIBU + 0.9, sube = golpe && Math.floor((t - TRIBU) * 5) % 2 === 0;
  for (const [x, d] of [[244, -1], [96, 1]]) { const r = R.actor(JABARI, x, 168, t, { dir: d, sostiene: [x + (d > 0 ? 14 : 1), sube ? 140 : 146], sonrisa: golpe, salto: sube ? 2 : 0 }); palo(r.mano, 12, sube ? 26 : 20, hex('#6a4224')); }
  // M'Baku sube a la roca, planta el bastón y luego señala el valle
  const u = tramo(t, P9 + 0.1, MBAKU + 0.9), mx = Math.round(lerp(120, 155, suave(u))), my = Math.round(lerp(168, 151, suave(u)));
  const mira = t > AVISO, senala = t > AVISO + 0.3 && t < OJO + 0.4;
  const r = R.actor(EL.mbaku, mx, my, t, { dir: mira ? -1 : 1, anda: u > 0 && u < 1, salto: u > 0.4 && u < 0.9 ? Math.round(Math.sin((u - 0.4) / 0.5 * Math.PI) * 4) : 0, sostiene: senala ? [mx - 6, my - 20] : [mx + (mira ? 1 : 14), my - 14], enfado: t > AVISO && t < OJO, sonrisa: t > OJO + 0.2 || (t > TRIBU && t < AVISO) });
  palo(r.mano, senala ? 4 : 10, senala ? 4 : 14, hex('#5a3418'));
  if (senala) R.linea(r.mano[0], r.mano[1], r.mano[0] - 24, r.mano[1] - 6, hex('#5a3418'));
  if (t > OJO) { const f = Math.floor(t * 6) % 2; destello(60, 102, 3 + f, hex('#fff6c0')); }
  // la corona en la cabeza: un pensamiento grande que crece al decirlo
  if (t > OJO && t < P10) { const g = Math.min(1, (t - OJO) / 0.3), cx = mx - 10, cy = my - 46; pensamiento(cx, cy, Math.max(4, Math.round(12 * g)), mx + 4, my - 28); if (g >= 1) corona(cx, cy + 2 + (Math.floor(t * 3) % 2)); }
  // la nieve que cae
  for (let k = 0; k < 40; k++) { const x = Math.round((azar(k, 30) * 340 + Math.sin(t + k) * 6 - t * 6) % 340 + 340) % 340 - 10, y = Math.round((azar(k, 31) * 190 + t * (14 + azar(k, 32) * 10)) % 190) - 5; if (!zonaAtom(x, y) && !zonaAnio(x, y)) R.pset(x, y, BLANCO); }
};
// ── 10 · Talokan ──
const TALOKANES = [[96, hex('#4a7ab8')], [198, hex('#4a7ab8')]];
const p10 = (t) => {
  T.reinos(R, t, { encuadre: 'talokan' });
  const u = tramo(t, P10, REY - 0.1), nx = 144, ny = Math.round(lerp(80, 158, suave(u)));
  TALOKANES.forEach(([x, piel], k) => { const v = tramo(t, NAMOR + 0.2 + k * 0.2, REY - 0.2), xx = Math.round(lerp(x, k ? 172 : 116, v)); R.actor({ ...EL.namor, pal: { ...EL.namor.pal, S: piel, s: hex('#2a4a88'), C: hex('#c8a040'), c: hex('#8a6a20') } }, xx, 158, t, { dir: k ? -1 : 1, anda: v > 0 && v < 1, dedo: t > REY && t < REY + 1.5, sonrisa: t > REY }); });
  R.actor(EL.namor, nx, ny, t, { dir: 1, salto: 0, dedo: t > BAJO, sonrisa: t > REY });
  if (u < 1) for (let k = 0; k < 4; k++) { const v = ((t * 1.5 + k / 4) % 1); R.pset(nx + 3 + k * 3, Math.round(ny - 28 - v * 20), hex('#c8f0ff')); }
  for (const dx of [2, 12]) { const a = Math.sin(t * 16) > 0; R.pset(nx + dx, ny - 2, BLANCO); R.pset(nx + dx + (a ? 1 : -1), ny - 3, BLANCO); }
  if (t > BAJO) { const f = tramo(t, BAJO, BAJO + 0.5); R.disco(166, 74, Math.round(4 + f * 6), mez(hex('#5ae8d8'), BLANCO, 0.3)); destello(166, 74, Math.round(6 + f * 4), BLANCO); }
  T.reinosDelante(R, t, { encuadre: 'talokan' });
};
// ── 11 · la playa: la tregua ──
const p11 = (t) => {
  const sale = tramo(t, P11 + 0.05, P11 + 0.75);
  T.reinos(R, t, { encuadre: 'playa', sale, x: 182 });
  const w = tramo(t, P11 + 0.75, TREGUA - 0.05), nx = Math.round(lerp(182, 150, w)), ny = Math.round(lerp(138, 156, w));
  const da = t > TREGUA && t < GUERRA + 0.4, mira = t > GUERRA + 0.4, mov = da ? Math.round(Math.sin(t * 14)) : 0;
  R.actor(EL.shuri, 128, 156, t, { dir: mira && t > GUERRA + 0.8 ? 1 : 1, sostiene: da ? [146, 141 + mov] : undefined });
  R.actor(EL.namor, nx, ny, t, { dir: -1, anda: w > 0 && w < 1, sostiene: da ? [147, 141 + mov] : undefined, sonrisa: da, triste: mira });
  T.reinosDelante(R, t, { encuadre: 'playa', sale, x: 182 });
  if (t > TREGUA && t < TREGUA + 0.5) destello(147, 137, 4, hex('#ffe68a'));
};
const efectos = [[0.35, 'pasos'], [FIN + 0.05, 'brillo'], [SIENTA, 'golpecito'], [HOLD + 0.2, 'brillo'], [TWIST, 'whoosh'], [P4 + 0.15, 'whoosh'], [DOOM, 'zumbido'],
  [SEPT, 'publico'], [VIO + 0.2, 'pop'], [TOC, 'toc'], [ABRE, 'puerta'], [PANTERA, 'miau'], [SECRETO + 0.35, 'brillo'], [TRIBU + 0.05, 'golpecito'], [OJO, 'brillo'],
  [P10 + 0.1, 'burbujas'], [BAJO, 'brillo'], [P11 + 0.1, 'ola'], [TREGUA, 'palmada']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]],
  { efectos, año: (t) => (t < P5 ? 2023 : t < P7 ? 2026 : 2022) });
'''))

# ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['qe-torre'] = ('Los Nuevos Vengadores', '''// QE-TORRE (frases 14–15), acto 4, curiosidad. 2026 (el tráiler, la torre), 2025 (Thunderbolts). Doce planos:
// 1. la torre de cristal desde la calle: en la pantalla de la fachada, el abrazo del tráiler; los fans saltan en
//    «talking about» y llega un taxi (corta en «Because»);
// 2. el vestíbulo: Steve entra por la puerta giratoria, Bucky le sale al paso y en «pulls Bucky» se abrazan; Yelena mira
//    de brazos cruzados y en «hug» pone los ojos en blanco y sonríe (corta en «Bucky who»);
// 3. la cámara del congreso: Bucky, de traje, llega al atril y habla; en «congressman» el mazo (corta en «and ended up»);
// 4. la presentación: los inadaptados suben al escenario uno a uno; en «press» los flashes; en «New Avengers» cae el
//    estandarte con la estrella (corta en «and the heart»);
// 5. los ascensores: se abre el del centro y sale Yelena; en «Black Widow» una viuda negra baja por su hilo y se le posa
//    en la mano (corta en «and who»);
// 6. la tormenta y la máscara: los cinco en la peana de abajo; en «anchors» Yelena alza la mano y la peana se enciende;
//    en «Doomsday» los ojos de la máscara (corta en «If you»);
// 7. la mesa larga: Atom llega y se sienta junto al Guardián Rojo, que en «Red Guardian» lo saluda (corta en «the Russian»);
// 8. la cocina: el Guardián saca músculo, en «raised Yelena» señala la foto de la niña y en «bragging» presume con su
//    bocadillo de medallas; Atom bosteza (corta en «Across»);
// 9. el vestuario: Walker levanta el escudo de anillos en «shield» y en «stained it» se le extiende una mancha y lo
//    baja (corta en «in a corner»);
// 10. la esquina de la mesa: Ghost atraviesa el tabique en «walks through walls»; GAG: Atom se sienta junto a Sentry, la
//     luz parpadea y Atom ya está debajo de la mesa (corta en «the most»);
// 11. la ventana de noche: Sentry brilla y flota en «powerful», baja en «fragile» y su sombra crece en la pared en
//     «darkness» (corta en «darkness»);
// 12. la azotea al atardecer: el Vacío se traga el perfil de Nueva York y en «almost» se encoge un poco.''', AYUDAS + _en('qe-torre', r'''
const P2 = @abrazo:4.20@, P3 = @abrazo:10.72@, P4 = @abrazo:14.78@, P5 = @abrazo:20.86@, P6 = @abrazo:25.32@;
const P7 = en('mesa', 0), P8 = @mesa:34.32@, P9 = @mesa:40.84@, P10 = @mesa:46.08@, P11 = @mesa:51.44@, P12 = @mesa:56.58@;
const REUNION = @abrazo:1.08@, HABLAN = @abrazo:2.36@, TRAILER = @abrazo:3.46@;
const ENTRA = @abrazo:4.80@, ABRAZO = @abrazo:6.92@, HUG = @abrazo:10.06@;
const T25 = @abrazo:12.44@, CONGRESO = @abrazo:14.18@;
const MISFITS = @abrazo:16.56@, PRENSA = @abrazo:19.34@, NUEVOS = @abrazo:20.14@;
const YELENA = @abrazo:22.20@, VIUDA = @abrazo:24.32@;
const FEIGE = @abrazo:25.96@, ANCLA = @abrazo:28.18@, DOOMS = @abrazo:28.54@;
const SIENTA = @mesa:30.16@, MESA = @mesa:31.42@, GUARDIAN = @mesa:33.18@;
const RUSO = @mesa:34.48@, HIJA = @mesa:36.38@, PRESUME = @mesa:38.40@;
const ESCUDO = @mesa:43.44@, MANCHA = @mesa:45.18@;
const GHOST = @mesa:46.52@, PARED = @mesa:47.32@, BOB = @mesa:49.70@;
const PODER = @mesa:51.72@, FRAGIL = @mesa:53.94@, OSCURO = @mesa:55.16@;
const VACIO = @mesa:57.36@, CASI = @mesa:59.28@;

// ── 1 · la torre desde la calle (fondo local) ──
const CALLE1 = () => fijo('calle1', () => {
  degradado(0, 0, 319, 100, [hex('#4a8ad0'), hex('#5e9ad8'), hex('#78acdf'), hex('#94bee6'), hex('#b4d0ec')]);
  // la bruma de rascacielos lejanos
  for (let x = 0; x <= 319; x += 1) { const h = 46 + Math.round(azar(x >> 3, 2) * 30); for (let y = h; y <= 110; y++) if (!zonaAtom(x, y)) R.pset(x, y, (x >> 3) % 2 ? hex('#a8c0dc') : hex('#9cb6d4')); }
  // la torre de cristal: muro cortina con el cielo reflejado
  for (let y = 18; y <= 132; y++) for (let x = 122; x <= 198; x++) { const mu = (x - 122) % 8 === 0 || (y - 18) % 7 === 0; const u = (y - 18) / 114, d = (x - 122) / 76;
    R.pset(x, y, mu ? hex('#3a4a5e') : by(x, y) < 0.2 + d * 0.5 ? hex('#4a6a92') : u < 0.5 ? hex('#7ab0e0') : hex('#5a8ac0')); }
  for (let y = 22; y <= 128; y += 1) for (let x = 124; x <= 136; x++) if ((x + y) % 23 < 3) R.pset(x, y, hex('#c8e4ff'));
  R.rect(118, 40, 202, 43, hex('#2a3446')); R.rect(118, 41, 202, 41, hex('#8a9ab0'));
  R.rect(140, 15, 180, 18, hex('#2a3446')); R.rect(172, 21, 174, 21, hex('#ff5a4a')); R.disco(160, 30, 7, hex('#2a3446')); R.disco(160, 30, 5, hex('#e8eef8'));
  R.poligono([[160, 25], [162, 29], [166, 29], [163, 32], [164, 36], [160, 33], [156, 36], [157, 32], [154, 29], [158, 29]], hex('#3a6ac8'));
  // el edificio de ladrillo de la izquierda, con la pantalla
  ladrillo(0, 30, 112, 140, [hex('#6a3a2a'), hex('#9a4a32'), hex('#8a4030'), hex('#a85a3a')], 1);
  R.rect(0, 28, 112, 31, hex('#c8b8a0')); caja(14, 44, 102, 98, hex('#14141c'));
  for (const y of [108, 124]) { for (let x = 6; x < 110; x += 22) { caja(x, y - 10, x + 12, y, hex('#2a3850')); R.rect(x + 1, y - 9, x + 5, y - 6, hex('#6a8ab0')); } R.rect(2, y + 1, 108, y + 2, hex('#2a2a2a')); for (let x = 4; x < 108; x += 4) R.pset(x, y + 3, hex('#2a2a2a')); }
  // el de piedra de la derecha, con su depósito de agua
  for (let y = 50; y <= 140; y++) for (let x = 206; x <= 319; x++) { const j = (y - 50) % 6; R.pset(x, y, j === 5 ? hex('#a89a82') : azar(x >> 2, y >> 1) < 0.1 ? hex('#c8bca4') : hex('#d8ccb2')); }
  R.rect(204, 48, 319, 52, hex('#b8aa90')); R.rect(204, 52, 319, 53, hex('#7a6e5a'));
  for (let y = 60; y <= 128; y += 17) for (let x = 214; x <= 306; x += 18) { caja(x, y, x + 10, y + 12, hex('#3a4a5a')); R.rect(x + 1, y + 1, x + 9, y + 3, hex('#8aa8c8')); R.rect(x, y + 13, x + 10, y + 14, hex('#b8aa90')); }
  R.rect(222, 32, 246, 46, hex('#7a5a3a')); for (let x = 224; x < 246; x += 3) R.rect(x, 33, x, 45, hex('#6a4a2a')); R.poligono([[220, 32], [234, 24], [248, 32]], hex('#5a4030')); for (const x of [224, 242]) R.rect(x, 46, x + 1, 50, hex('#3a3030'));
  // la entrada de la torre y la acera
  R.rect(112, 132, 208, 136, hex('#2a3446')); caja(130, 104, 190, 110, hex('#3a4456')); R.rect(131, 105, 189, 106, hex('#8a9ab0'));
  for (let y = 111; y <= 136; y++) for (let x = 136; x <= 184; x++) R.pset(x, y, (x - 136) % 12 === 0 ? hex('#3a4456') : hex('#d8e8f0'));
  for (let y = 137; y <= 150; y++) for (let x = 0; x <= 319; x++) { const j = (y - 137) % 7, i = (x + (Math.floor((y - 137) / 7) % 2) * 9) % 18; R.pset(x, y, j === 6 || i === 0 ? hex('#8a8a90') : hex('#b4b4ba')); }
  R.rect(0, 151, 319, 153, hex('#d8d8d0')); R.rect(0, 154, 319, 155, hex('#6a6a70'));
  for (let y = 156; y <= 179; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, azar(x >> 1, y) < 0.06 ? hex('#5a5a60') : by(x, y) < 0.5 ? hex('#46464e') : hex('#3e3e46'));
  for (let x = 0; x < 320; x += 24) if (x < 214 || x > 270) R.rect(x, 167, x + 12, 168, hex('#e8d050'));
  // el paso de cebra
  for (let y = 157; y <= 179; y += 4) R.rect(218 + Math.round((179 - y) * 0.3), y, 270 + Math.round((179 - y) * 0.3), y + 1, hex('#d8d8d0'));
  R.disco(70, 175, 5, hex('#2a2a30')); R.disco(70, 175, 3, hex('#4a4a52'));
  // la farola y la boca de riego
  R.rect(26, 92, 27, 150, hex('#2a3a2a')); R.rect(22, 90, 31, 92, hex('#2a3a2a')); R.rect(24, 92, 29, 94, hex('#fff2b0'));
  caja(296, 140, 302, 150, hex('#c83a3a')); R.rect(294, 143, 304, 144, hex('#c83a3a'));
});
const FANS1 = [[8, 'fanCapa'], [30, 'fanaLF'], [52, 'fanLF'], [218, 'espectadora'], [240, 'fanCuernos'], [262, 'chicaHoy'], [284, 'fanArana']];
const pantalla1 = (t) => { const k = [15, 45, 101, 97]; R.recorte(k);
  for (let y = 45; y <= 97; y++) for (let x = 15; x <= 101; x++) R.pset(x, y, y < 78 ? (by(x, y) < (y - 45) / 33 ? hex('#e87a3a') : hex('#8a3a6a')) : hex('#3a2a3a'));
  R.disco(58, 72, 10, hex('#ffc860'));
  const u = ((t + 0.4) % 3.4) / 3.4, c = Math.min(1, u * 2.2), a = Math.round(lerp(22, 50, c)), b = Math.round(lerp(94, 66, c));
  for (const [x, d] of [[a, 1], [b, -1]]) { R.rect(x, 80, x + 6, 92, hex('#1a1424')); R.disco(x + 3, 77, 3, hex('#1a1424')); if (c >= 1) R.rect(x + (d > 0 ? 6 : -3), 82, x + (d > 0 ? 9 : 0), 84, hex('#1a1424')); }
  if (c >= 1 && u < 0.85) { for (let k = 0; k < 8; k++) { const an = k * 0.785 + t, r = 12 + (u - 0.45) * 30; R.pset(Math.round(58 + Math.cos(an) * r), Math.round(82 + Math.sin(an) * r * 0.6), hex('#fff6c0')); } }
  for (let y = 45; y <= 97; y += 2) for (let x = 15; x <= 101; x++) if (by(x, y) < 0.2) R.pset(x, y, mez(R.pget(x, y), K, 0.3));
  R.recorte(null); };
const p1 = (t) => {
  R.copiar(CALLE1());
  nubes(t, [[30, 30, 34, 3], [170, 38, 26, 4.5], [260, 26, 22, 2]], [hex('#a8c4e2'), hex('#dde8f4'), BLANCO], [0, 23, 274, 60]);
  R.recorte([122, 18, 198, 132]); nubes(t * 0.8, [[120, 70, 26, 3], [200, 96, 20, 4.5]], [hex('#6a9ad0'), hex('#a8cce8'), hex('#d8ecff')], [122, 44, 198, 132]); R.recorte(null);
  pajaros(t, 4, 56, 14, hex('#3a3a48'), 2);
  pantalla1(t);
  // el vapor de la alcantarilla
  for (let k = 0; k < 6; k++) { const v = ((t * 0.5 + k / 6) % 1), x = Math.round(70 + Math.sin(v * 5 + k) * 4), y = Math.round(172 - v * 30); R.disco(x, y, 2 + Math.round(v * 4), mez(hex('#d8d8e0'), hex('#9a9aa8'), v)); }
  // los fans tras el cordón, con sus móviles
  const salta = t > HABLAN && t < HABLAN + 1.2;
  FANS1.forEach(([x, key], i) => { const s = salta && Math.floor((t - HABLAN) * 6 + i) % 2 === 0 ? 2 : 0, r = R.actor(EL[key], x, 150, t, { dir: x < 160 ? 1 : -1, sostiene: i % 2 === 0 ? [x + (x < 160 ? 14 : 1), 128 - s] : undefined, dedo: i % 2 === 1 && t > REUNION, sonrisa: t > REUNION, salto: s });
    if (i % 2 === 0) { caja(r.mano[0] - 2, r.mano[1] - 5, r.mano[0] + 2, r.mano[1], hex('#2a2a3a')); if (Math.sin(t * 7 + i * 3) > 0.85) { R.rect(r.mano[0] - 1, r.mano[1] - 4, r.mano[0] + 1, r.mano[1] - 1, BLANCO); destello(r.mano[0], r.mano[1] - 3, 3); } } });
  for (let x = 0; x < 320; x += 40) { if (x > 100 && x < 210) continue; caja(x, 136, x + 2, 150, hex('#c8a040')); } for (const [a, b] of [[0, 100], [210, 319]]) for (let x = a; x <= b; x++) R.pset(x, 140 + Math.round(Math.sin((x % 40) / 40 * Math.PI) * 3), hex('#b82a2a'));
  // el carrito de perritos calientes con su sombrilla de rayas y su vapor
  R.rect(78, 120, 79, 132, hex('#8a8a90')); for (let k = 0; k < 6; k++) R.poligono([[78.5, 110], [66 + k * 5, 120], [71 + k * 5, 120]], k % 2 ? hex('#f0c020') : hex('#c83a3a')); R.rect(66, 120, 96, 120, K);
  caja(70, 132, 100, 146, hex('#d8d8dc')); R.rect(71, 133, 99, 135, hex('#c83a3a')); R.rect(84, 138, 92, 142, hex('#9a9aa0')); for (const wx of [76, 94]) { R.disco(wx, 148, 3, K); R.disco(wx, 148, 1, hex('#8a8a90')); }
  for (let k = 0; k < 4; k++) { const v = ((t * 0.8 + k / 4) % 1); R.pset(Math.round(86 + Math.sin(t * 3 + k) * 2), Math.round(130 - v * 12), mez(BLANCO, hex('#b4b4ba'), v)); }
  // los coches por delante: un coche que pasa al fondo, el mensajero en bici y el taxi que llega y se para en la puerta
  const llega = suave(tramo(t, TRAILER - 0.4, P2 - 0.1)), tx = Math.round(lerp(-60, 132, llega));
  const coche = (x, y, cuerpo, techo) => { R.rect(x + 4, y - 14, x + 40, y - 6, K); R.rect(x + 5, y - 13, x + 39, y - 7, cuerpo); R.rect(x + 12, y - 20, x + 32, y - 14, K); R.rect(x + 13, y - 19, x + 31, y - 14, hex('#8ab0d0')); R.rect(x + 22, y - 19, x + 22, y - 14, cuerpo);
    if (techo) { R.rect(x + 18, y - 23, x + 26, y - 21, K); R.rect(x + 19, y - 22, x + 25, y - 21, hex('#fff2b0')); } for (const wx of [x + 11, x + 33]) { R.disco(wx, y - 5, 4, K); R.disco(wx, y - 5, 2, hex('#8a8a90')); } R.rect(x + 39, y - 12, x + 40, y - 10, hex('#fff2b0')); };
  const ox = Math.round(340 - ((t * 60) % 520)); coche(ox, 168, hex('#3a6ac8'), false);
  const mx = Math.round(-24 + t * 80), ped = t * 9;
  if (mx < 340) { for (const wx of [mx + 2, mx + 16]) { R.disco(wx, 172, 5, K); R.disco(wx, 172, 4, hex('#5a5a62')); R.disco(wx, 172, 1, hex('#c8c8d0')); }
    R.linea(mx + 2, 172, mx + 9, 166, hex('#c83a3a')); R.linea(mx + 9, 166, mx + 16, 172, hex('#c83a3a')); R.linea(mx + 7, 164, mx + 15, 164, hex('#c83a3a')); R.linea(mx + 15, 164, mx + 16, 172, hex('#c83a3a'));
    R.actor(EL.chicoHoy, mx + 2, 170, t, { dir: 1, quieto: true }); R.rect(mx + 9 + Math.round(Math.cos(ped) * 2), 168 + Math.round(Math.sin(ped) * 2), mx + 10 + Math.round(Math.cos(ped) * 2), 169 + Math.round(Math.sin(ped) * 2), K);
    caja(mx - 1, 148, mx + 5, 154, hex('#3a6a4a')); }
  coche(tx, 176, hex('#f0c020'), true);
};
// ── 2 · el vestíbulo: el abrazo ──
const p2 = (t) => {
  T.vestibulo(R, t, {});
  const u = tramo(t, P2 + 0.3, ABRAZO - 0.1), sx = Math.round(lerp(36, 110, u)), sy = Math.round(lerp(136, 156, u));
  const v = tramo(t, P2 + 1.2, ABRAZO), bx = Math.round(lerp(214, 122, suave(v)));
  const abrazo = t > ABRAZO, pat = abrazo && Math.floor(t * 4) % 2 === 0 ? 1 : 0, bote = abrazo && t < ABRAZO + 0.35 ? 1 : 0;
  R.actor(EL.yelena, 168, 146, t, { dir: -1, sostiene: [175, 138], enfado: t > HUG - 0.3 && t < HUG + 0.4, sonrisa: t > HUG + 0.4 });
  if (abrazo) {
    R.actor(EL.bucky, 121, 156, t, { dir: -1, sostiene: [113, 136 + pat], sonrisa: true, salto: bote });
    R.actor(QE.steveCasaQE, 110, 156, t, { dir: 1, sostiene: [128, 135 - pat], sonrisa: true, salto: bote });
  } else {
    R.actor(EL.bucky, bx, 156, t, { dir: -1, anda: v > 0 && v < 1, sorpresa: t > ENTRA && t < ENTRA + 0.8, sonrisa: t > ENTRA + 0.8 });
    R.actor(QE.steveCasaQE, sx, sy, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: t > ENTRA + 0.6 });
  }
  T.vestibuloDelante(R, t, {});
};
// ── 3 · la cámara del congreso (fondo local) ──
const CONGRESO3 = () => fijo('congreso3', () => {
  // la pared: estuco claro arriba (tranquilo), cornisa, y paneles de nogal
  yeso(0, 0, 319, 40, hex('#d8ccb4'), hex('#ccc0a6'), hex('#e4dac4'), 3);
  // la cornisa de arriba: viga y dentellones suaves
  R.rect(0, 0, 319, 4, hex('#bfb092')); R.rect(0, 5, 319, 5, hex('#a89a7c')); for (let x = 0; x < 320; x += 6) R.rect(x, 6, x + 3, 9, hex('#cfc2a4')); R.rect(0, 10, 319, 10, hex('#b8aa8c'));
  // la tribuna del público con su barandilla (sin tocar la esquina de Atom)
  for (let k = 0; k < 17; k++) { const x = 6 + k * 16 + Math.round(azar(k, 70) * 4); if (x > 264) break; const c = [hex('#3a2a1a'), hex('#c8a060'), hex('#1c1424'), hex('#8a4a2a')][k % 4]; R.disco(x, 25, 3, hex('#e0b890')); R.rect(x - 3, 22, x + 3, 23, c); R.rect(x - 4, 28, x + 4, 33, [hex('#5a5a7a'), hex('#7a3a3a'), hex('#3a5a4a')][k % 3]); }
  R.rect(0, 33, 270, 34, hex('#a8784a')); for (let x = 2; x < 270; x += 5) R.rect(x, 35, x + 1, 38, hex('#c8a878')); R.rect(0, 38, 270, 39, hex('#8a5a32'));
  R.rect(0, 40, 319, 44, hex('#f0e8d4')); R.rect(0, 45, 319, 46, hex('#8a7a5a'));
  tablasV(0, 47, 319, 118, 16, [hex('#8a5a32'), hex('#7a4a2a'), hex('#6a3e22'), hex('#4a2a16')], 3);
  for (let x = 4; x < 320; x += 32) { R.rect(x, 52, x + 26, 53, hex('#a87a4a')); R.rect(x, 52, x, 112, hex('#a87a4a')); R.rect(x + 26, 52, x + 26, 112, hex('#4a2a16')); R.rect(x, 112, x + 26, 112, hex('#4a2a16')); }
  // el cortinaje azul y el sello redondo (estrellas, sin letras)
  for (let x = 116; x <= 204; x++) { const p = Math.sin((x - 116) * 0.5); for (let y = 47; y <= 118; y++) R.pset(x, y, p > 0.5 ? hex('#3a4a8a') : p > -0.3 ? hex('#2a3870') : hex('#1e2a58')); }
  R.rect(112, 46, 208, 50, hex('#c8a040'));
  R.disco(160, 72, 17, hex('#c8a040')); R.disco(160, 72, 15, hex('#2a3a7a')); R.disco(160, 72, 11, hex('#e8dcc0'));
  for (let k = 0; k < 10; k++) { const an = k * 0.628; R.pset(Math.round(160 + Math.cos(an) * 13), Math.round(72 + Math.sin(an) * 13), hex('#ffe68a')); }
  R.poligono([[160, 63], [163, 70], [170, 70], [164, 74], [166, 81], [160, 77], [154, 81], [156, 74], [150, 70], [157, 70]], hex('#c8a040'));
  // las banderas
  for (const [x, us] of [[96, true], [222, false]]) { R.rect(x, 40, x + 1, 118, hex('#c8a040')); R.disco(x, 39, 2, hex('#ffd34a'));
    for (let y = 44; y <= 70; y++) for (let xx = x + 2; xx <= x + 18; xx++) { const ond = Math.round(Math.sin(xx * 0.4 + y * 0.1) * 0.6); let c; if (us) { c = xx < x + 9 && y < 56 ? (by(xx, y) < 0.25 ? BLANCO : hex('#2a3a7a')) : Math.floor((y - 44) / 2) % 2 ? BLANCO : hex('#c83a3a'); } else c = y < 52 ? hex('#2a3a8a') : hex('#3a4a9a'); R.pset(xx, y + ond, c); } }
  // el estrado: dos gradas de madera con su pupitre
  tablasH(0, 96, 319, 118, 4, [hex('#a8784a'), hex('#8a5a32'), hex('#7a4a2a'), hex('#4a2a16')], 4); R.rect(0, 96, 319, 98, hex('#c8986a')); R.rect(0, 118, 319, 120, hex('#3a2010'));
  for (let x = 12; x < 320; x += 30) { R.rect(x, 100, x + 20, 104, hex('#e8e4d8')); R.rect(x, 104, x + 20, 104, hex('#8a8a8a')); }
  // la moqueta azul con su dibujo
  for (let y = 121; y <= 179; y++) for (let x = 0; x <= 319; x++) { const d = ((x + y * 2) % 16 < 2) || ((x - y * 2 + 640) % 16 < 2); R.pset(x, y, d ? hex('#4a5aa0') : by(x, y) < 0.5 ? hex('#2e3a7a') : hex('#283470')); }
});
const DIPUTADOS3 = [[26, 'calvo', hex('#3a3a4a')], [56, 'mujer', hex('#7a2a3a')], [86, 'rizos', hex('#2a3a5a')], [216, 'mujer', hex('#2a4a3a')], [246, 'calvo', hex('#4a3a2a')], [276, 'rizos', hex('#3a3a5a')]];
const DIPUTADOS3B = [[10, 'mujer', hex('#5a3a5a')], [40, 'rizos', hex('#3a4a3a')], [70, 'calvo', hex('#2a2a3a')], [100, 'mujer', hex('#8a5a2a')], [232, 'calvo', hex('#3a3a5a')], [262, 'rizos', hex('#6a2a2a')], [292, 'mujer', hex('#2a3a5a')]];
const BUCKY_TRAJE = { ...EL.bucky, pal: { ...EL.bucky.pal, C: hex('#26324e'), c: hex('#1a2238'), W: hex('#26324e'), o: hex('#e8e4d8'), G: hex('#26324e'), F: hex('#1a1a24') } };
const p3 = (t) => {
  R.copiar(CONGRESO3());
  const aplaude = t > CONGRESO + 0.2;
  DIPUTADOS3.forEach(([x, tipo, ropa], k) => { R.busto(tipo, { C: ropa, c: mez(ropa, K, 0.3), H: [hex('#3a2a1a'), hex('#c8a060'), hex('#1c1424')][k % 3] }, x - 4, 84, t, { rie: aplaude, saluda: aplaude && k % 2 === 0 });
    R.rect(x, 94, x + 1, 100, K); R.pset(x + 1, 93, hex('#c8c8c8')); });
  // el presidente con el mazo, en el centro del estrado
  R.busto('calvo', { C: hex('#1a1a24'), c: hex('#0e0e14') }, 136, 84, t, {});
  const golpe = tramo(t, CONGRESO - 0.25, CONGRESO), arriba = t < CONGRESO - 0.25 || t > CONGRESO + 0.35;
  const gx = 152, gy = arriba ? 84 : Math.round(lerp(84, 94, golpe)); R.rect(gx, gy, gx + 1, gy + 8, hex('#6a3a1a')); R.rect(gx - 3, gy - 2, gx + 4, gy + 1, hex('#8a5a32')); R.rect(gx - 3, gy - 2, gx + 4, gy - 2, hex('#a87a4a'));
  if (t > CONGRESO && t < CONGRESO + 0.3) { destello(gx, 97, 4); }
  // la grada de abajo: más diputados tras su pupitre corrido (giran la cabeza hacia el atril)
  DIPUTADOS3B.forEach(([x, tipo, ropa], k) => { R.busto(tipo, { C: ropa, c: mez(ropa, K, 0.3), H: [hex('#1c1424'), hex('#6a3a1a'), hex('#c8a060')][k % 3] }, x - 4, 112 + (aplaude && k % 3 === 0 && Math.floor(t * 4) % 2 ? -1 : 0), t + k * 0.7, { rie: aplaude && k % 2 === 1, saluda: aplaude && k % 3 === 2 }); });
  for (const [a, b] of [[0, 116], [214, 319]]) { R.rect(a, 122, b, 124, hex('#a8784a')); R.rect(a, 125, b, 132, hex('#7a4a2a')); R.rect(a, 133, b, 133, hex('#3a2010')); for (let x = a + 6; x < b; x += 30) { R.rect(x, 126, x + 18, 131, hex('#6a3e22')); R.rect(x + 2, 120, x + 10, 121, BLANCO); } }
  // el taquígrafo que teclea en su mesa
  R.actor(EL.oficinista, 206, 166, t, { dir: -1, sostiene: [204 + (Math.floor(t * 9) % 2), 151] });
  R.rect(186, 150, 252, 153, hex('#a87a4a')); R.rect(186, 154, 252, 170, hex('#6a3e22')); R.rect(186, 154, 252, 154, hex('#3a2010')); for (const x of [196, 230]) R.rect(x, 157, x + 14, 167, hex('#5a3418'));
  R.rect(244, 140, 245, 150, hex('#c8a040')); R.poligono([[238, 140], [251, 140], [248, 135], [241, 135]], hex('#2a6a3a'));
  R.rect(198, 148, 214, 149, K); R.rect(199, 148, 213, 148, hex('#4a4e58')); for (let k = 0; k < 3; k++) R.rect(222 + k, 146 - k, 234 + k, 149 - k, k === 2 ? BLANCO : hex('#d8d4c8'));
  // los fotógrafos, agachados delante a la izquierda
  R.actor(EL.camarografo, 14, 172, t, { dir: 1 }); if (Math.sin(t * 5) > 0.92) { R.disco(36, 150, 5, hex('#f8f8ff')); destello(36, 150, 7); }
  R.actor(EL.camarografo, 286, 174, t, { dir: -1 }); if (Math.sin(t * 4.3 + 2) > 0.94) { R.disco(284, 152, 5, hex('#f8f8ff')); destello(284, 152, 7); }
  // Bucky llega al atril y habla
  const u = tramo(t, P3 + 0.1, P3 + 1.1), bx = Math.round(lerp(104, 153, suave(u)));
  R.actor(BUCKY_TRAJE, bx, 158, t, { dir: u < 1 ? 1 : -1, anda: u > 0 && u < 1, habla: t > P3 + 1.2 && t < CONGRESO && Math.sin(t * 8) > 0, dedo: t > T25 - 0.3 && t < CONGRESO - 0.2 && Math.floor(t * 2) % 2 === 0, sonrisa: t > CONGRESO });
  // el atril, por delante
  caja(146, 152, 176, 179, hex('#6a3e22')); tablasV(147, 153, 175, 178, 7, [hex('#9a6a3a'), hex('#8a5a32'), hex('#6a3e22'), hex('#4a2a16')], 9); R.rect(142, 149, 180, 152, hex('#a87a4a')); R.rect(142, 152, 180, 153, hex('#4a2a16'));
  R.disco(161, 165, 5, hex('#c8a040')); R.disco(161, 165, 3, hex('#2a3a7a'));
  R.linea(158, 149, 155, 141, hex('#3a3a3a')); R.rect(154, 139, 156, 141, hex('#1a1a1a'));
};
// ── 4 · la presentación a la prensa (fondo local) ──
const ESCENARIO4 = () => fijo('escenario4', () => {
  for (let y = 0; y <= 118; y++) for (let x = 0; x <= 319; x++) { const p = Math.sin(x * 0.42 + Math.sin(y * 0.05) * 0.6); R.pset(x, y, p > 0.55 ? hex('#2a3266') : p > -0.2 ? hex('#1e2650') : hex('#141a3a')); }
  for (let x = 0; x <= 319; x++) for (let y = 0; y <= 8; y++) R.pset(x, y, y === 8 ? hex('#0a0c1a') : hex('#101428'));
  // la tarima de madera con las luces del borde
  tablasH(0, 119, 319, 138, 4, [hex('#b07a48'), hex('#9a6a3a'), hex('#7a5030'), hex('#5a3418')], 5);
  R.rect(0, 139, 319, 146, hex('#1a1424')); for (let x = 6; x < 320; x += 14) { R.rect(x, 141, x + 3, 143, hex('#ffe68a')); }
  // el atril con micrófonos y la pantalla de la izquierda
  caja(40, 108, 64, 136, hex('#2a3266')); R.rect(42, 110, 62, 112, hex('#8a9ad0')); for (const dx of [46, 52, 58]) { R.linea(dx, 108, dx + 1, 100, hex('#3a3a3a')); R.rect(dx, 98, dx + 2, 100, hex('#1a1a1a')); }
  // el puente de luces con sus focos y los altavoces a los lados
  R.rect(0, 22, 268, 22, hex('#5a5a6a')); R.rect(0, 26, 268, 26, hex('#5a5a6a')); for (let x = 0; x < 266; x += 6) R.linea(x, 22, x + 3, 26, hex('#4a4a58')); R.rect(268, 20, 270, 28, hex('#3a3a48'));
  for (const x of [34, 84, 236]) { R.rect(x + 2, 27, x + 3, 29, K); caja(x, 29, x + 6, 37, hex('#2a2a32')); R.rect(x + 1, 36, x + 5, 37, hex('#fff2b0')); }
  for (const x of [2, 298]) { caja(x, 76, x + 19, 138, hex('#1a1a20')); for (const [yy, r] of [[88, 6], [108, 7], [127, 5]]) { R.disco(x + 10, yy, r, hex('#2a2a34')); R.disco(x + 10, yy, Math.round(r / 2), hex('#0e0e12')); } }
  // el foso de la prensa
  for (let y = 147; y <= 179; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, by(x, y) < 0.5 ? hex('#2a2430') : hex('#241e2a'));
});
const EQUIPO4 = [['bucky', 92], ['yelena', 116], ['guardian', 140], ['usAgentDD', 164], ['ghostQE', 188], ['sentry', 230]];
const REPORTEROS4 = [[18, hex('#3a2418'), hex('#4a6a9a')], [52, hex('#c8a060'), hex('#8a3a3a')], [96, hex('#1c1424'), hex('#3a6a4a')], [180, hex('#6a3a1a'), hex('#d8a040')], [224, hex('#1c1424'), hex('#5a4a8a')], [262, hex('#a8743c'), hex('#2a4a7a')], [298, hex('#3a2a1a'), hex('#6a6a7a')]];
const p4 = (t) => {
  R.copiar(ESCENARIO4());
  // los focos que barren el telón
  for (let k = 0; k < 3; k++) { const cx = Math.round(160 + Math.sin(t * 0.7 + k * 2.1) * 120); for (let y = 10; y <= 118; y += 1) { const w = Math.round(4 + y * 0.18); for (let x = cx - w; x <= cx + w; x++) if (x >= 0 && x < 320 && by(x, y) < 0.3) R.pset(x, y, mez(R.pget(x, y), hex('#8a9ae8'), 0.35)); } }
  // el estandarte que cae en «New Avengers»
  const cae = suave(tramo(t, NUEVOS - 0.1, NUEVOS + 0.5));
  if (cae > 0) { const y1 = Math.round(10 + 92 * cae); caja(112, 8, 208, y1, hex('#1c2a6a')); R.rect(114, 10, 206, Math.max(10, y1 - 2), hex('#2a3a8a')); R.rect(112, 8, 208, 10, hex('#c8a040'));
    if (cae > 0.6) { R.poligono([[160, 30], [166, 46], [184, 46], [170, 56], [176, 74], [160, 63], [144, 74], [150, 56], [136, 46], [154, 46]], hex('#ffd34a')); R.poligono([[160, 36], [164, 47], [176, 47], [167, 54], [171, 67], [160, 59]], hex('#fff2b0')); } }
  // el equipo sube por la derecha y se coloca uno a uno
  EQUIPO4.forEach(([key, x], k) => { const def = key.endsWith('QE') ? QE[key] : EL[key]; const u = tramo(t, P4 + 0.2 + k * 0.45, P4 + 1.4 + k * 0.45), xx = Math.round(lerp(330, x, suave(u)));
    if (u <= 0) return; const o = { dir: u < 1 ? -1 : (x < 160 ? 1 : -1), anda: u < 1 };
    if (key === 'guardian') Object.assign(o, { dedo: u >= 1 && t > MISFITS && t < MISFITS + 1.2, sonrisa: u >= 1 });
    if (key === 'yelena') Object.assign(o, { enfado: t > NUEVOS + 0.2, sostiene: u >= 1 && t > NUEVOS + 0.2 ? true : undefined });
    if (key === 'sentry') Object.assign(o, { triste: u >= 1, dir: -1 });
    if (key === 'usAgentDD') Object.assign(o, { sonrisa: t > PRENSA });
    if (key === 'bucky') Object.assign(o, { sonrisa: t > PRENSA + 0.5 });
    if (key === 'ghostQE') Object.assign(o, { fase: Math.sin(t * 2) > 0.7 });
    R.actor(def, xx, 134, t, o); });
  // la prensa por delante: cabezas, micrófonos alzados y flashes
  const alza = t > PRENSA - 0.2;
  REPORTEROS4.forEach(([x, pelo, ropa], k) => { espaldas(x, 158 + (k % 2) * 3, pelo, ropa); if (alza && k % 2 === 0) { R.linea(x + 4, 160, x + 8, 146, K); R.disco(x + 8, 144, 2, hex('#3a3a3a')); } if (k % 3 === 1) { caja(x + 6, 152 + (k % 2) * 3, x + 14, 158 + (k % 2) * 3, hex('#2a2a32')); R.disco(x + 10, 155 + (k % 2) * 3, 1, hex('#8ab0d0')); } });
  // los trípodes con sus cámaras y los cables por el suelo
  for (const [x, d] of [[138, 1], [200, -1]]) { R.linea(x, 152, x - 8, 179, K); R.linea(x, 152, x + 8, 179, K); R.linea(x, 152, x, 179, hex('#3a3a3a')); caja(x - 6, 144, x + 6, 152, hex('#2a2a32')); R.rect(x + (d > 0 ? 6 : -9), 146, x + (d > 0 ? 9 : -6), 150, hex('#1a1a1a')); R.pset(x + (d > 0 ? 9 : -9), 148, hex('#6a8ab0')); if (Math.floor(t * 2) % 2) R.pset(x - 4, 146, hex('#ff3a3a')); }
  for (const [a, b] of [[138, 60], [200, 290]]) for (let k = 0; k <= 20; k++) { const x = Math.round(lerp(a, b, k / 20)), y = Math.round(178 - Math.sin(k / 20 * Math.PI) * 2); R.pset(x, y, hex('#0e0e14')); }
  const n = t > PRENSA ? 4 : 1; for (let k = 0; k < n; k++) { if (Math.sin(t * (7 + k * 3) + k * 2) < 0.88) continue; const x = REPORTEROS4[(k * 2 + 1) % 7][0] + 10, y = 150 + (k % 2) * 3; R.disco(x, y, 4, hex('#f8f8ff')); destello(x, y, 7); }
};
// ── 5 · los ascensores: Yelena y la viuda negra ──
const p5 = (t) => {
  T.vestibulo(R, t, { camara: 'ascensor', abre: 1, apertura: suave(tramo(t, P5 + 0.1, P5 + 0.8)) });
  const u = tramo(t, P5 + 0.8, YELENA + 0.1), yx = Math.round(lerp(153, 178, suave(u))), yy = Math.round(lerp(150, 152, u));
  const ve = t > VIUDA + 0.05, mano = t > VIUDA + 0.35;
  R.actor(EL.guardian, 58, 152, t, { dir: 1, dedo: t > YELENA - 0.2 && t < YELENA + 1, habla: t > YELENA - 0.2 && t < YELENA + 1.4 && Math.sin(t * 8) > 0, sonrisa: true });
  R.actor(EL.yelena, yx, yy, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: ve && !mano, sonrisa: mano, sostiene: mano ? [199, 132] : undefined });
  // la araña baja por su hilo desde el techo y se posa en la mano
  const ar = tramo(t, VIUDA - 1.2, VIUDA + 0.45), ay = Math.round(lerp(24, 128, suave(ar)));
  const brillo = Math.floor(t * 5) % 3; for (let y = 22; y < ay - 3; y++) { R.pset(201, y, hex('#3a3a4a')); R.pset(200, y, (y + brillo) % 9 === 0 ? BLANCO : hex('#e4e4f4')); }
  // la araña: cuerpo negro con su reloj de arena rojo y ocho patas que se mueven
  const pt = Math.floor(t * 8) % 2;
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const yb = ay - 2 + j * 2, dx = s * (3 + (j === 1 || j === 2 ? 1 : 0)); R.linea(200 + s * 2, yb, 200 + dx + s * 2, yb - 2 + ((j + pt) % 2) * 2, K); R.linea(200 + dx + s * 2, yb - 2 + ((j + pt) % 2) * 2, 200 + dx + s * 3, yb + 2 + ((j + pt) % 2), K); }
  R.disco(200, ay - 2, 2, K); R.disco(200, ay + 3, 3, K); R.pset(199, ay - 3, hex('#6a6a7a')); R.pset(200, ay + 2, hex('#e02a2a')); R.pset(200, ay + 4, hex('#e02a2a')); R.rect(199, ay + 3, 201, ay + 3, hex('#e02a2a')); R.pset(199, ay + 1, hex('#5a5a6a'));
  T.vestibuloDelante(R, t, { camara: 'ascensor' });
};
// ── 6 · la tormenta: el ancla de Doomsday ──
const PEANA6 = [['usAgentDD', 117], ['guardian', 135], ['yelena', 153], ['bucky', 171], ['ghostQE', 189]];
const p6 = (t) => {
  const luz = suave(tramo(t, ANCLA - 0.1, ANCLA + 0.4)), ojos = t < DOOMS ? 0.35 + 0.15 * Math.sin(t * 3) : lerp(0.5, 1, tramo(t, DOOMS, DOOMS + 0.25));
  T.portada(R, t, { encendido: [0, 0, luz], equipos: ['vengadores', 'xmen', 'vengadores'], ojos });
  PEANA6.forEach(([key, x]) => { const def = key.endsWith('QE') ? QE[key] : EL[key], o = { dir: x < 153 ? 1 : x > 153 ? -1 : 1 };
    if (key === 'yelena') Object.assign(o, { dedo: t > ANCLA, sonrisa: t > ANCLA + 0.3, dir: 1 });
    if (key === 'guardian') Object.assign(o, { habla: t > FEIGE && t < ANCLA && Math.sin(t * 7) > 0 });
    if (key === 'ghostQE') Object.assign(o, { fase: t > FEIGE && t < FEIGE + 1 });
    if (key === 'usAgentDD' || key === 'bucky') Object.assign(o, { sorpresa: t > DOOMS && t < DOOMS + 0.8 });
    R.actor(def, x, 168, t, o); });
  T.portadaDelante(R, t, { encendido: [0, 0, luz], equipos: ['vengadores', 'xmen', 'vengadores'], ojos });
};
// ── 7 · la mesa larga ──
const p7 = (t) => {
  T.sala(R, t, { encuadre: 'reunion', holo: ((t * 0.12) % 1) });
  const u = tramo(t, P7 + 0.1, SIENTA + 0.9), ax = Math.round(lerp(-20, 112, u)), sentado = u >= 1;
  R.actor(QE.ghostQE, 36, 160, t, { dir: 1, fase: Math.sin(t * 1.7) > 0.6 });
  R.actor(EL.guardian, 90, 152, t, { dir: sentado && t > GUARDIAN - 0.4 ? 1 : 1, dedo: t > GUARDIAN && t < GUARDIAN + 1.1, habla: t > GUARDIAN - 0.2 && Math.sin(t * 8) > 0, sonrisa: true });
  R.actor(EL.usAgentDD, 150, 152, t, { dir: -1, sostiene: true });
  R.actor(EL.yelena, 176, 152, t, { dir: -1, habla: t < MESA && Math.sin(t * 6) > 0.3 });
  R.actor(EL.sentry, 244, 152, t, { dir: -1, triste: true });
  AT.atom(R, ax, sentado ? 150 : 152, t, { pose: sentado ? (t > GUARDIAN + 0.2 ? 'saluda' : 'quieto') : 'camina', dir: 1, cara: t > GUARDIAN ? 'sonrisa' : 'normal' });
  T.salaDelante(R, t, { encuadre: 'reunion', holo: ((t * 0.12) % 1) });
};
// ── 8 · la cocina del Guardián (fondo local) ──
const COCINA8 = () => fijo('cocina8', () => {
  // papel pintado de rayas con flores menudas; arriba a la derecha queda tranquilo
  for (let y = 0; y <= 104; y++) for (let x = 0; x <= 319; x++) { const i = x % 12; let c = i < 6 ? hex('#d8c49a') : hex('#cdb88c'); if (i === 3 && y % 10 === 5 && !zonaAtom(x, y)) c = hex('#b04a3a'); if (i === 9 && y % 10 === 0 && !zonaAtom(x, y)) c = hex('#5a8a4a'); R.pset(x, y, c); }
  R.rect(0, 104, 319, 107, hex('#8a5a32')); tablasV(0, 108, 319, 150, 10, [hex('#a87a4a'), hex('#9a6a3a'), hex('#7a5030'), hex('#5a3418')], 8);
  // la nevera con imanes y un dibujo
  caja(8, 44, 50, 148, hex('#e8e4dc')); R.rect(10, 46, 12, 146, BLANCO); R.rect(8, 82, 50, 83, hex('#9a9a9a')); R.rect(44, 60, 46, 76, hex('#9a9a9a')); R.rect(44, 88, 46, 110, hex('#9a9a9a'));
  caja(18, 52, 36, 70, BLANCO); R.disco(27, 58, 3, hex('#f0c020')); R.linea(21, 66, 33, 66, hex('#3a8a3a')); R.rect(25, 61, 29, 66, hex('#c83a3a'));
  for (const [x, y, c] of [[16, 90, '#c83a3a'], [30, 96, '#3a6ac8'], [22, 104, '#f0c020']]) R.disco(x, y, 2, hex(c));
  // la estantería con los trofeos: casco, medallas, la foto y las matrioskas
  R.rect(66, 92, 196, 95, hex('#6a3e22')); R.rect(66, 95, 196, 96, hex('#3a2010')); R.rect(66, 58, 196, 60, hex('#6a3e22')); R.rect(66, 60, 196, 61, hex('#3a2010'));
  R.disco(84, 82, 8, hex('#8a1e28')); R.disco(84, 81, 7, hex('#c8303a')); R.rect(77, 82, 91, 90, hex('#c8303a')); R.rect(77, 86, 91, 87, hex('#8a1e28')); R.pset(81, 77, hex('#ff8a8a'));
  for (let k = 0; k < 3; k++) { const x = 100 + k * 8; R.linea(x, 62, x + 2, 74, hex('#c83a3a')); R.linea(x + 4, 62, x + 2, 74, hex('#3a6ac8')); R.disco(x + 2, 77, 3, hex('#c8a040')); R.disco(x + 2, 77, 1, hex('#ffe68a')); }
  for (let k = 0; k < 4; k++) { const x = 160 + k * 9, h = 14 - k * 3; R.disco(x, 92 - h + 3, 3 - (k > 1 ? 1 : 0), hex('#c83a3a')); R.rect(x - 3 + (k > 1 ? 1 : 0), 92 - h + 4, x + 3 - (k > 1 ? 1 : 0), 91, hex('#c83a3a')); R.disco(x, 92 - h + 3, 1, hex('#f0d8b8')); R.rect(x - 2, 86, x + 2, 88, hex('#f0c020')); }
  // un cuadrito: un oso pardo sobre la nieve
  caja(149, 39, 171, 57, hex('#c8a040')); R.rect(151, 41, 169, 55, hex('#8ab0d8')); R.rect(151, 50, 169, 55, hex('#f2eee2'));
  R.disco(160, 47, 4, hex('#6a3e22')); R.disco(157, 43, 1, hex('#6a3e22')); R.disco(163, 43, 1, hex('#6a3e22')); R.rect(154, 49, 166, 53, hex('#6a3e22')); R.pset(158, 46, K); R.pset(162, 46, K); R.pset(160, 48, hex('#2a1a10'));
  // el samovar
  caja(176, 72, 190, 91, hex('#c8a040')); R.rect(178, 74, 180, 89, hex('#ffe68a')); R.rect(174, 80, 176, 82, hex('#c8a040')); R.rect(181, 68, 185, 72, hex('#8a6a20'));
  // la ventana de la noche
  ciudadNoche(220, 30, 270, 96, 8, [256, 42, 4]); marco(216, 26, 274, 100, hex('#f2eee2'), 3); R.rect(244, 26, 245, 100, hex('#f2eee2')); R.rect(216, 62, 274, 63, hex('#f2eee2'));
  // la mesa de delante: tablero y canto
  tablasH(0, 146, 319, 166, 5, [hex('#c89a6a'), hex('#b07a48'), hex('#9a6a3a'), hex('#6a4224')], 8); R.rect(0, 146, 319, 147, hex('#d8aa7a'));
  for (let y = 167; y <= 179; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, y === 167 ? hex('#4a2a16') : by(x, y) < 0.5 ? hex('#7a4a2a') : hex('#6a4224'));
  // el mantel de cuadros en el centro, el pan y la sal
  for (let y = 148; y <= 164; y++) for (let x = 120; x <= 220; x++) R.pset(x, y, ((x >> 2) + (y >> 2)) % 2 ? hex('#c83a3a') : hex('#f2eee2'));
  R.disco(150, 156, 7, hex('#c89040')); R.disco(150, 155, 5, hex('#e8b060')); R.linea(146, 154, 154, 154, hex('#a87030'));
  caja(200, 150, 204, 158, BLANCO); R.rect(201, 149, 203, 150, hex('#9a9a9a'));
});
const FOTO8 = [124, 64, 146, 90];
const p8 = (t) => {
  R.copiar(COCINA8());
  ciudadViva(t, 220, 30, 270, 96, 8);
  // la foto: el Guardián con la niña a hombros (se ilumina cuando la señala)
  const [fx0, fy0, fx1, fy1] = FOTO8, brilla = t > HIJA - 0.3 && t < HIJA + 1.6;
  caja(fx0, fy0, fx1, fy1, brilla ? hex('#ffe68a') : hex('#c8a040')); R.rect(fx0 + 2, fy0 + 2, fx1 - 2, fy1 - 2, hex('#a8c8e0')); R.rect(fx0 + 2, fy1 - 7, fx1 - 2, fy1 - 2, hex('#6a9a5a'));
  R.rect(132, 76, 138, 87, hex('#c8303a')); R.disco(135, 73, 3, hex('#f0c8a0')); R.rect(133, 70, 137, 70, hex('#6a3a1a')); R.rect(133, 67, 137, 69, hex('#f0d070')); R.disco(135, 65, 2, hex('#f8e0a8')); R.rect(134, 64, 136, 64, hex('#f0d070'));
  if (brilla) { velo(fx0 + 2, fy0 + 2, fx1 - 2, fy1 - 2, BLANCO, 0.12 + 0.08 * Math.sin(t * 9)); destello(fx1 + 3, fy0 - 2, 3); }
  // el Guardián: saca músculo, señala la foto y presume
  const flex = t > RUSO - 0.1 && t < RUSO + 1.1, senala = t > HIJA - 0.4 && t < HIJA + 1.4, presume = t > PRESUME - 0.2;
  R.actor(EL.guardian, 96, 150, t, { dir: senala ? 1 : 1, brazos: flex || (presume && Math.floor(t * 2.5) % 2 === 0), sostiene: senala ? [122, 80] : undefined, habla: Math.sin(t * 8) > 0 && !flex, sonrisa: true, salto: flex && Math.floor(t * 4) % 2 ? 1 : 0 });
  // el bocadillo de las batallitas: una medalla, una estrella y un cohete que se suceden
  if (presume) { const bx = 112, by0 = 22; R.disco(bx + 16, by0 + 14, 15, K); R.disco(bx + 16, by0 + 14, 14, BLANCO); R.disco(bx + 2, by0 + 34, 3, K); R.disco(bx + 2, by0 + 34, 2, BLANCO); R.disco(bx - 2, by0 + 40, 2, K); R.disco(bx - 2, by0 + 40, 1, BLANCO);
    const k = Math.floor((t - PRESUME) * 1.6) % 3, cx = bx + 16, cy = by0 + 14;
    if (k === 0) { R.linea(cx - 3, cy - 10, cx, cy - 2, hex('#c83a3a')); R.linea(cx + 3, cy - 10, cx, cy - 2, hex('#3a6ac8')); R.disco(cx, cy + 3, 6, hex('#8a6a20')); R.disco(cx, cy + 3, 5, hex('#e8b830')); R.disco(cx - 1, cy + 2, 2, hex('#fff2b0')); }
    else if (k === 1) R.poligono([[cx, cy - 10], [cx + 3, cy - 3], [cx + 10, cy - 3], [cx + 4, cy + 2], [cx + 6, cy + 9], [cx, cy + 5], [cx - 6, cy + 9], [cx - 4, cy + 2], [cx - 10, cy - 3], [cx - 3, cy - 3]], hex('#c83a3a'));
    else { R.rect(cx - 2, cy - 8, cx + 2, cy + 5, hex('#d8d8e0')); R.poligono([[cx - 2, cy - 8], [cx + 2, cy - 8], [cx, cy - 12]], hex('#c83a3a')); R.rect(cx - 5, cy + 2, cx - 3, cy + 6, hex('#c83a3a')); R.rect(cx + 3, cy + 2, cx + 5, cy + 6, hex('#c83a3a')); R.rect(cx - 1, cy + 6, cx + 1, cy + 9, hex('#ffb040')); } }
  // Atom en su taburete: escucha y acaba bostezando
  const aburre = t > PRESUME + 0.6; AT.atom(R, 206, 150, t, { pose: aburre ? 'quieto' : 'piensa', dir: -1, cara: aburre ? 'triste' : t > HIJA ? 'sonrisa' : 'normal' });
  // por delante, la mesa: las tazas que humean
  taza(176, 160, t); taza(234, 158, t, hex('#c8d8f0'));
  for (const x of [60, 262]) { R.disco(x, 160, 8, hex('#e8e4d8')); R.disco(x, 160, 6, hex('#f4f0e8')); R.disco(x, 159, 4, hex('#c84a3a')); }
};
// ── 9 · el vestuario: Walker y el escudo (fondo local) ──
const VESTUARIO9 = () => fijo('vestuario9', () => {
  yeso(0, 0, 319, 36, hex('#a8b4be'), hex('#9caab4'), hex('#b4c0ca'), 9);
  R.rect(40, 6, 150, 9, hex('#e8eef4')); R.rect(40, 10, 150, 10, hex('#7a8a9a')); R.rect(190, 6, 260, 9, hex('#e8eef4')); R.rect(190, 10, 260, 10, hex('#7a8a9a'));
  // la fila de taquillas, con número, rejillas y candados
  for (let k = 0; k < 14; k++) { const x0 = k * 23, x1 = x0 + 22; caja(x0, 36, x1, 128, k % 2 ? hex('#4a6a8a') : hex('#456586'));
    R.rect(x0 + 1, 37, x0 + 1, 127, hex('#6a8aaa')); for (let y = 42; y < 56; y += 3) R.rect(x0 + 5, y, x1 - 5, y, hex('#2a3a4a')); for (let y = 100; y < 114; y += 3) R.rect(x0 + 5, y, x1 - 5, y, hex('#2a3a4a'));
    R.rect(x1 - 5, 76, x1 - 3, 84, hex('#c8ccd8')); R.numero(String(10 + k), x0 + 11, 68, { centro: true, color: hex('#e8eef4') }); }
  // una taquilla abierta con la ropa colgada
  caja(46, 36, 68, 128, hex('#2a3a4a')); R.rect(48, 40, 66, 126, hex('#1a2430')); R.rect(48, 44, 66, 45, hex('#8a8a8a')); R.rect(50, 46, 60, 80, hex('#3a5a3a')); R.rect(56, 46, 64, 70, hex('#c8c8c8'));
  // el suelo de caucho, la colchoneta y las líneas
  for (let y = 129; y <= 179; y++) for (let x = 0; x <= 319; x++) R.pset(x, y, azar(x >> 1, y) < 0.05 ? hex('#4a4a52') : by(x, y) < 0.5 ? hex('#3a3a42') : hex('#34343c'));
  for (let y = 140; y <= 172; y++) for (let x = 90; x <= 230; x++) R.pset(x, y, (x === 90 || x === 230 || y === 140 || y === 172) ? hex('#1a2a4a') : (x - 90) % 35 === 0 ? hex('#2a3a6a') : hex('#3a5a9a'));
  // el banco con la toalla y las mancuernas
  caja(240, 140, 314, 145, hex('#9a6a3a')); for (const x of [246, 306]) caja(x, 145, x + 4, 162, hex('#6a6a72'));
  R.rect(270, 136, 290, 140, BLANCO); R.rect(270, 140, 274, 148, BLANCO);
  for (const x of [250, 260]) { R.rect(x - 3, 131, x - 1, 139, K); R.rect(x + 3, 131, x + 5, 139, K); R.rect(x - 1, 134, x + 3, 136, hex('#8a8a8a')); }
});
const p9 = (t) => {
  R.copiar(VESTUARIO9());
  // el saco de boxeo que se balancea
  const an = Math.sin(t * 2.2) * 0.12, sx = Math.round(24 + Math.sin(an) * 30);
  R.rect(6, 22, 30, 24, hex('#3a3a42')); R.linea(6, 40, 20, 24, hex('#3a3a42')); R.rect(4, 20, 7, 42, hex('#2a2a32'));
  R.linea(24, 25, sx, 70, hex('#5a5a62')); caja(sx - 7, 70, sx + 7, 112, hex('#8a2a2a')); R.rect(sx - 5, 72, sx - 4, 110, hex('#b04a4a')); R.rect(sx - 7, 90, sx + 7, 92, hex('#3a2a2a'));
  // Bucky hace pesas al fondo
  const sube = Math.floor(t * 1.6) % 2 === 0; const rb = R.actor(EL.bucky, 270, 140, t, { dir: -1, sostiene: [272, sube ? 116 : 124] }); R.rect(rb.mano[0] - 5, rb.mano[1] - 1, rb.mano[0] + 5, rb.mano[1], hex('#8a8a8a')); R.rect(rb.mano[0] - 7, rb.mano[1] - 3, rb.mano[0] - 5, rb.mano[1] + 2, K); R.rect(rb.mano[0] + 5, rb.mano[1] - 3, rb.mano[0] + 7, rb.mano[1] + 2, K);
  // Walker levanta el escudo, que luego se le mancha
  const alza = tramo(t, ESCUDO - 0.6, ESCUDO), baja = tramo(t, MANCHA + 0.4, MANCHA + 1), sx2 = 160 + 16, sy2 = Math.round(lerp(140, 116, alza) + lerp(0, 18, baja));
  const r = R.actor(EL.usAgentDD, 150, 158, t, { dir: 1, sostiene: [sx2, sy2], sonrisa: alza > 0.5 && t < MANCHA, triste: t > MANCHA + 0.3 });
  const [cx, cy] = r.mano, rad = 9;
  for (const [rr, c] of [[rad + 1, K], [rad, hex('#c8303a')], [rad - 2, hex('#f2eee2')], [rad - 4, hex('#c8303a')], [rad - 6, hex('#2a4fa8')]]) R.disco(cx + 3, cy - 2, rr, c);
  R.pset(cx, cy - 7, BLANCO); R.pset(cx + 1, cy - 8, BLANCO);
  const m = tramo(t, MANCHA, MANCHA + 0.7); if (m > 0) { R.recorte([cx + 3 - rad, cy - 2 - rad, cx + 3 + rad, cy - 2 + rad]); for (let k = 0; k < 9; k++) { const a = k * 0.7, rr = (2 + azar(k, 5) * 4) * m; R.disco(Math.round(cx + 3 + Math.cos(a) * 3 * m), Math.round(cy - 2 + Math.sin(a) * 3 * m), rr, hex('#3a3238')); } R.recorte(null); }
  if (t > ESCUDO && t < ESCUDO + 0.6) destello(cx + 8, cy - 8, 5);
};
// ── 10 · la esquina de la mesa: Ghost y el gag de Atom (fondo local) ──
const ESQUINA10 = () => fijo('esquina10', () => {
  // el pasillo de la izquierda (verde) y la sala (gris cálido)
  yeso(0, 0, 74, 150, hex('#7a9a8a'), hex('#6a8a7a'), hex('#8aaa9a'), 10);
  caja(18, 52, 50, 150, hex('#5a3a22')); R.rect(20, 54, 48, 150, hex('#7a5030')); R.disco(44, 104, 1, hex('#ffd34a'));
  yeso(98, 0, 319, 150, hex('#cfc6b6'), hex('#c4baa8'), hex('#d8d0c2'), 11);
  // el tabique de hormigón
  for (let y = 0; y <= 150; y++) for (let x = 74; x <= 97; x++) { const c = x < 77 ? hex('#5a5a62') : x > 94 ? hex('#9a9aa2') : azar(x >> 1, y >> 1) < 0.15 ? hex('#6a6a72') : by(x, y) < 0.5 ? hex('#808088') : hex('#76767e'); R.pset(x, y, c); }
  for (let y = 20; y < 150; y += 30) R.rect(77, y, 94, y, hex('#5a5a62'));
  // el suelo de madera
  tablasH(0, 151, 319, 179, 4, [hex('#a87a4a'), hex('#9a6a3a'), hex('#7a5030'), hex('#5a3418')], 10);
  // un cuadro grande y un reloj en la sala
  cuadro(116, 36, 176, 80, [hex('#e8dcc0'), hex('#3a6ac8'), hex('#c8303a'), hex('#2a2a2a')]);
  R.disco(204, 50, 8, K); R.disco(204, 50, 7, hex('#f4f0e8')); for (let k = 0; k < 12; k++) R.pset(Math.round(204 + Math.cos(k * 0.52) * 6), Math.round(50 + Math.sin(k * 0.52) * 6), hex('#5a5a5a'));
  // el perchero del pasillo con una gabardina y una bufanda
  R.rect(52, 58, 70, 60, hex('#3a2414')); for (const x of [55, 61, 67]) { R.rect(x, 60, x, 63, hex('#c8a040')); }
  R.poligono([[52, 63], [58, 63], [62, 104], [48, 104]], hex('#8a6a3a')); R.rect(54, 63, 56, 100, hex('#6a5028')); R.rect(48, 104, 62, 104, K);
  R.rect(66, 63, 68, 92, hex('#b8303a')); R.rect(66, 86, 68, 92, hex('#e8e0d0'));
  // el aparador con una lámpara, libros y un frutero
  caja(102, 112, 146, 150, hex('#7a5030')); R.rect(103, 113, 145, 114, hex('#9a6a3a')); for (const x of [104, 125]) { caja(x, 118, x + 19, 146, hex('#6a4224')); R.rect(x + 9, 130, x + 10, 133, hex('#c8a040')); }
  caja(106, 96, 112, 111, hex('#3a5a8a')); caja(112, 100, 117, 111, hex('#8a3a3a')); caja(117, 98, 121, 111, hex('#c8a050'));
  R.rect(134, 108, 144, 111, K); R.rect(135, 108, 143, 110, hex('#e8e0d0')); R.disco(137, 106, 2, hex('#c8303a')); R.disco(141, 106, 2, hex('#e8b830')); R.disco(139, 104, 2, hex('#6aa04a'));
  // el aplique de la pared derecha
  R.rect(292, 70, 296, 74, hex('#2a2a2a')); R.poligono([[288, 62], [300, 62], [297, 70], [291, 70]], hex('#e8d8b0')); R.rect(288, 62, 300, 62, K);
  for (let y = 48; y < 62; y++) for (let x = 284; x <= 304; x++) if (by(x, y) < 0.2 - (62 - y) / 80) R.pset(x, y, hex('#f0e4c8'));
  // los respaldos de las sillas al otro lado de la mesa
  for (const x of [178, 198, 296]) { caja(x, 106, x + 12, 134, hex('#5a3418')); R.rect(x + 3, 110, x + 9, 130, hex('#8a2a2a')); }
  // la alfombra bajo el pasillo y la sala
  for (let j = -7; j <= 7; j++) { const h = Math.round(56 * Math.sqrt(1 - (j / 7.5) ** 2)); R.rect(96 - h, 165 + j, 96 + h, 165 + j, Math.abs(j) > 5 ? hex('#5a2a2a') : (j & 1) ? hex('#8a3a3a') : hex('#9a4a3a')); }
  for (let x = 48; x <= 144; x += 6) R.pset(x, 165, hex('#e8c860'));
  // la mesa: tablero, faldón y patas (Atom acabará debajo)
  tablasH(150, 134, 319, 140, 3, [hex('#c89a6a'), hex('#b07a48'), hex('#9a6a3a'), hex('#6a4224')], 12); R.rect(150, 134, 319, 134, hex('#e0b48a')); R.rect(150, 141, 319, 146, hex('#6a4224')); R.rect(150, 147, 319, 147, hex('#3a2010'));
  for (const x of [154, 312]) caja(x, 147, x + 5, 178, hex('#6a4224'));
  R.rect(158, 177, 318, 179, hex('#3a2a1a'));
  // lo que hay encima de la mesa: platos, una jarra y una fuente
  for (const x of [170, 214]) { R.rect(x - 6, 132, x + 6, 133, K); R.rect(x - 5, 132, x + 5, 132, hex('#f4f0e8')); }
  caja(296, 120, 304, 133, hex('#c8d8e8')); R.rect(305, 123, 306, 129, K); R.rect(297, 124, 303, 132, hex('#e8a040'));
  R.rect(186, 128, 204, 133, K); R.rect(187, 129, 203, 132, hex('#c8a060')); R.disco(192, 127, 2, hex('#c8303a')); R.disco(198, 127, 2, hex('#6aa04a'));
});
const p10 = (t) => {
  R.copiar(ESQUINA10());
  // la lámpara colgante que se mece (y que se apaga un instante)
  const ap = t > BOB + 0.75 && t < BOB + 1.15, lx = Math.round(236 + Math.sin(t * 1.1) * 2);
  R.linea(236, 0, lx, 52, hex('#2a2a2a')); R.poligono([[lx - 10, 62], [lx - 4, 52], [lx + 4, 52], [lx + 10, 62]], hex('#2a3a3a')); R.rect(lx - 10, 62, lx + 10, 63, hex('#1a2a2a'));
  if (!ap) { for (let y = 64; y <= 133; y++) { const w = Math.round(10 + (y - 64) * 0.55); for (let x = lx - w; x <= lx + w; x++) if (by(x, y) < 0.22) R.pset(x, y, mez(R.pget(x, y), hex('#fff0c0'), 0.4)); } R.rect(lx - 3, 63, lx + 3, 64, hex('#fff6c8')); }
  taza(250, 133, t); taza(284, 133, t, hex('#3a6ac8'));
  // el reloj
  const ah = t * 0.5; R.linea(204, 50, Math.round(204 + Math.cos(ah) * 5), Math.round(50 + Math.sin(ah) * 5), K); R.linea(204, 50, Math.round(204 + Math.cos(ah / 12) * 3), Math.round(50 + Math.sin(ah / 12) * 3), K);
  // Ghost cruza el tabique (translúcida mientras está dentro)
  const g = tramo(t, P10 + 0.15, BOB - 0.6), gx = Math.round(lerp(20, 116, g)), dentro = gx > 60 && gx < 98;
  if (g < 1) { R.actor(QE.ghostQE, gx, 160, t, { dir: 1, anda: g > 0, fase: dentro }); if (dentro) for (let k = 0; k < 4; k++) R.pset(76 + Math.round(azar(k, Math.floor(t * 10)) * 18), 120 + Math.round(azar(k + 4, Math.floor(t * 10)) * 30), hex('#c8e8ff')); }
  // Sentry, apartado al final de la mesa
  R.actor(EL.sentry, 228, 142, t, { dir: -1, triste: t < BOB + 0.4, sorpresa: t > BOB + 1.15 && t < BOB + 1.6 });
  // Atom llega, se sube a la silla de al lado... y tras el apagón está debajo de la mesa
  const u = tramo(t, PARED + 0.4, BOB - 0.1), ax = Math.round(lerp(336, 266, u)), debajo = t > BOB + 1.15;
  caja(262, 128, 278, 131, hex('#4a2a16')); R.rect(276, 108, 278, 128, hex('#4a2a16'));
  if (!debajo) { if (u < 1) AT.atom(R, ax, 151, t, { pose: 'camina', dir: -1, cara: 'normal' }); else AT.atom(R, 266, 130, t, { pose: 'saluda', dir: -1, cara: 'sonrisa' }); }
  else { const tiembla = Math.round(Math.sin(t * 40)); AT.atom(R, 270 + tiembla, 176, t, { pose: 'quieto', dir: -1, cara: 'sorpresa' }); }
  if (ap) { velo(0, 0, 319, 179, hex('#06040c'), 0.86); R.pset(233, 128, hex('#fff6c0')); R.pset(237, 128, hex('#fff6c0')); }
};
// ── 11 · la ventana de noche: Sentry y su sombra (fondo local) ──
const NOCHE11 = () => fijo('noche11', () => {
  yeso(0, 0, 319, 146, hex('#5a5a7a'), hex('#525272'), hex('#62628a'), 12);
  ciudadNoche(24, 26, 106, 118, 11, [92, 40, 5]); marco(20, 22, 110, 122, hex('#d8d4e0'), 3); R.rect(64, 22, 65, 122, hex('#d8d4e0')); R.rect(20, 70, 110, 71, hex('#d8d4e0'));
  R.rect(16, 122, 114, 126, hex('#e8e4f0')); R.rect(16, 127, 114, 128, hex('#8a8aa0'));
  for (let y = 147; y <= 179; y++) for (let x = 0; x <= 319; x++) { const i = ((x >> 3) + (y >> 2)) % 2; R.pset(x, y, i ? hex('#5a4a5a') : hex('#4e404e')); if ((x & 7) === 0) R.pset(x, y, hex('#3a2e3a')); }
  R.rect(0, 144, 319, 146, hex('#3a3048'));
  // el friso de madera con sus paneles y el zócalo
  R.rect(118, 112, 319, 113, hex('#2a2238')); R.rect(118, 114, 319, 143, hex('#3e3456')); for (let x = 124; x < 316; x += 30) { R.rect(x, 118, x + 24, 139, hex('#342b4a')); R.rect(x, 118, x + 24, 118, hex('#4e4468')); R.rect(x, 118, x, 139, hex('#4e4468')); }
  R.rect(0, 128, 14, 143, hex('#3e3456'));
  // un cuadro en la pared
  cuadro(150, 54, 196, 90, [hex('#2a3050'), hex('#4a5a8a'), hex('#8a7a5a'), hex('#1a1a2a')]);
  // la mancha de luna en el suelo
  for (let y = 150; y <= 179; y++) for (let x = 30 + (y - 150); x <= 120 + (y - 150) * 1.4; x++) if (by(x, y) < 0.35) R.pset(x, y, mez(R.pget(x, y), hex('#c8d0f0'), 0.35));
  // la alfombra redonda
  for (let j = -9; j <= 9; j++) { const h = Math.round(64 * Math.sqrt(1 - (j / 9.5) ** 2)); R.rect(170 - h, 164 + j, 170 + h, 164 + j, Math.abs(j) > 7 ? hex('#2a2440') : Math.abs(j) > 5 ? hex('#6a3a5a') : hex('#4a2e4a')); }
  for (let a = 0; a < 40; a++) R.pset(Math.round(170 + Math.cos(a * 0.157) * 44), Math.round(164 + Math.sin(a * 0.157) * 4), hex('#8a5a7a'));
  // la lámpara de pie (apagada) y una mesita con un libro
  R.rect(254, 82, 255, 146, hex('#2a2a2a')); R.rect(248, 145, 261, 146, hex('#2a2a2a')); R.poligono([[244, 82], [265, 82], [261, 68], [248, 68]], hex('#6a5a7a')); R.rect(244, 82, 265, 82, K); R.rect(248, 68, 261, 68, K);
  caja(222, 126, 240, 130, hex('#4a3428')); R.rect(224, 131, 225, 146, hex('#3a2820')); R.rect(237, 131, 238, 146, hex('#3a2820')); R.rect(226, 123, 236, 125, hex('#8a3a3a'));
  // el perchero y una planta
  R.rect(288, 64, 290, 146, hex('#3a2a20')); R.rect(282, 144, 296, 146, hex('#3a2a20')); R.rect(284, 66, 294, 67, hex('#3a2a20')); R.rect(285, 68, 293, 96, hex('#7a3a3a'));
});
const p11 = (t) => {
  R.copiar(NOCHE11());
  ciudadViva(t, 24, 26, 106, 118, 11);
  // las cortinas que se mecen junto a la ventana
  for (const [x0, s] of [[10, 1], [112, -1]]) for (let y = 18; y <= 140; y++) { const w = 7 + Math.round(Math.sin(y * 0.1 + t * 1.2) * 1.5); for (let x = 0; x < w; x++) R.pset(x0 + x * s, y, x % 3 === 0 ? hex('#3a3a6a') : hex('#4a4a7a')); }
  // el polvo en el haz de luna
  for (let k = 0; k < 12; k++) { const v = (t * 0.1 + azar(k, 3)) % 1, x = Math.round(40 + azar(k, 4) * 90 + v * 30), y = Math.round(60 + azar(k, 5) * 90 - Math.sin(t + k) * 3); R.pset(x, y, hex('#c8d0f0')); }
  // la sombra: crece en la pared a partir de «darkness»
  const crece = suave(tramo(t, OSCURO - 0.4, P12 - 0.1)), sbase = 1 + crece * 1.9;
  const sombra = (c) => (c ? hex('#14101e') : 0);
  actorF(EL.sentry, 196 + crece * 28, 146, sbase, t, { dir: -1, quieto: true }, () => hex('#2a2440'), [0, 0, 319, 146]);
  if (crece > 0.6) { const ex = Math.round(196 + crece * 28 - 6 * sbase), ey = Math.round(146 - 18 * sbase); R.rect(ex, ey, ex + 2, ey + 1, hex('#b8a8e8')); R.rect(ex + 8, ey, ex + 10, ey + 1, hex('#b8a8e8')); }
  // Sentry: brilla y flota en «powerful», baja y se entristece en «fragile»
  const flota = Math.round(6 * tramo(t, PODER - 0.2, PODER + 0.4) * (1 - tramo(t, FRAGIL - 0.4, FRAGIL + 0.2)));
  if (flota > 0) for (let k = 0; k < 3; k++) { const r = 12 + k * 5 + Math.round(Math.sin(t * 5 + k) * 2); for (let a = 0; a < 24; a++) { const an = a * 0.2618 + t; if ((a + k) % 2) R.pset(Math.round(164 + Math.cos(an) * r), Math.round(140 - flota - Math.sin(an) * r * 1.2), hex('#ffe68a')); } }
  R.actor(EL.sentry, 156, 154, t, { dir: -1, salto: flota, sonrisa: flota > 3, triste: t > FRAGIL, sorpresa: t > OSCURO && t < OSCURO + 0.7 });
  if (flota > 4) destello(164, 118 - flota, 5);
};
// ── 12 · la azotea: el Vacío sobre Nueva York ──
const p12 = (t) => {
  T.mundo(R, t, { encuadre: 'nyhoy' });
  const r = 58 * suave(tramo(t, P12 + 0.1, CASI - 0.2)) * (1 - 0.22 * suave(tramo(t, CASI, CASI + 1.2)));
  if (r > 1) { const cx = 176, cy = 92; for (let y = Math.max(22, Math.round(cy - r * 1.1)); y <= Math.min(126, Math.round(cy + r)); y++) for (let x = Math.round(cx - r * 1.5); x <= Math.round(cx + r * 1.5); x++) {
      if (x < 0 || x > 319 || zonaAtom(x, y)) continue; const an = Math.atan2(y - cy, (x - cx) / 1.5), rr = r * (0.85 + 0.15 * Math.sin(an * 5 + t * 3)), d = Math.hypot((x - cx) / 1.5, y - cy);
      if (d < rr - 3) R.pset(x, y, mez(R.pget(x, y), hex('#06030c'), 0.93)); else if (d < rr && by(x, y) < 0.6) R.pset(x, y, hex('#5a3a9a')); } }
  const mira = t > P12 + 0.6;
  R.actor(EL.chicoHoy, 60, 160, t, { dir: 1, sorpresa: mira, dedo: mira && t < CASI });
  R.actor(EL.chicaHoy, 80, 162, t, { dir: 1, sorpresa: mira, sostiene: mira ? [96, 140] : undefined });
};
const efectos = [[REUNION, 'publico'], [TRAILER, 'coche'], [P2 + 0.5, 'pasos'], [ABRAZO + 0.05, 'palmada'], [P3 + 0.15, 'pasos'], [CONGRESO, 'golpecito'],
  [P4 + 0.3, 'pasos'], [PRENSA, 'flash'], [NUEVOS, 'publico'], [P5 + 0.1, 'campana'], [DOOMS, 'trueno'], [P7 + 0.2, 'pasos'], [HIJA - 0.2, 'brillo'], [PRESUME, 'pop'],
  [ESCUDO, 'brillo'], [MANCHA, 'chof'], [PARED, 'whoosh'], [BOB + 0.75, 'interruptor'], [BOB + 1.15, 'boing'], [PODER, 'brillo'], [OSCURO, 'zumbido'], [P12 + 0.2, 'zumbido'], [CASI, 'viento']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]],
  { efectos, año: (t) => (t < P3 ? 2026 : t < P5 ? 2025 : t < P12 ? 2026 : 2025) });
'''))
