import json
import os
import re

# Borrador de escenas del ep52, grupo 3: qe-sam (Sam, Shang-Chi, Ant-Man, Kate y Kamala, frases 9–10) y qe-hormiga (la
# PAUSA de Galileo y la hormiga, frase 11). Los instantes se escriben ⟨s⟩ (segundos de la escena, de la voz inglesa) y se
# pasan a en('marca', fracción). Además de qe-comun.js, usa decorados del 19 (do-comun.js: el despacho y la torre, el
# espacio y el reino cuántico, el garaje del lago, el cine, el cuarto), del 45 (vd-comun.js: el patio del monasterio) y
# del 32 (cf-comun.js: la maceta en corte). El rellano del piso de Kate es un fondo local.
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
import * as D19 from '/atomo/plato/escenas/do-comun.js';
import * as V45 from '/atomo/plato/escenas/vd-comun.js';
import * as CF from '/atomo/plato/escenas/cf-comun.js';
'''

COMUN = r'''
const AT = T.AT, K = hex('#1a1424');
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;   // trama ordenada
const mez = (c1, c2, a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const hx = (...a) => a.map(hex);
// un fondo fijo en su búfer (se pinta una vez, con R.usar(prev) para no romper los fundidos)
const capaBuf = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } return b; }; };
const degradado = (x0, y0, x1, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n, Math.floor(v)), f = v - i; for (let x = x0; x <= x1; x++) R.pset(x, y, cols[Math.min(n, i + (dz(x, y, f) ? 1 : 0))]); } };
const luz = (cx, cy, rx, col, a, ry = rx) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) R.pset(x, y, mez(R.pget(x, y), col, (1 - d) * (1 - d) * a)); } };
const tinta = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
const nube3 = (cx, cy, w, c) => { const bolas = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w + 1), Math.round(r * w), c[0]);
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w), Math.round(r * w * 0.9), c[1]);
  for (const [dx, dy, r] of bolas) if (dy < 0.02) R.disco(Math.round(cx + dx * w - 1), Math.round(cy + dy * w - 2), Math.round(r * w * 0.55), c[2]); };
const pajaro = (x, y, t, k, c) => { const a = Math.sin(t * 9 + k) > 0; x = Math.round(x); y = Math.round(y); R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x + 2, y - (a ? 2 : 0), c); };
const sombra = (x, y, w = 7, a = 0.3) => { for (let i = -w; i <= w; i++) for (const dy of [0, 1]) { if (dy && Math.abs(i) > w - 2) continue; R.pset(Math.round(x + i), Math.round(y + dy), mez(R.pget(Math.round(x + i), Math.round(y + dy)), K, a)); } };
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
const ease = (u) => u * u * (3 - 2 * u);
// un destello de cuatro puntas (brillo), r del brazo
const destello = (x, y, r, c, c2 = hex('#ffffff')) => { x = Math.round(x); y = Math.round(y); for (let k = -r; k <= r; k++) { R.pset(x + k, y, Math.abs(k) < r / 2 ? c2 : c); R.pset(x, y + k, Math.abs(k) < r / 2 ? c2 : c); } if (r > 3) { R.pset(x - 1, y - 1, c); R.pset(x + 1, y + 1, c); R.pset(x + 1, y - 1, c); R.pset(x - 1, y + 1, c); } };
// aros que se abren desde (x, y): u 0–1
const aros = (x, y, u, r0, r1, col, n = 2) => { for (let k = 0; k < n; k++) { const v = u - k * 0.18; if (v <= 0 || v >= 1) continue; const r = r0 + (r1 - r0) * v, m = Math.round(r * 6.3); for (let a = 0; a < m; a++) if ((a + k) % 2 === 0) { const p = a / m * Math.PI * 2; R.pset(Math.round(x + Math.cos(p) * r), Math.round(y + Math.sin(p) * r * 0.9), col); } } };
// lo que pinta f, en holograma: cada píxel que cambia se vuelve azul claro, a líneas, sobre lo de detrás
const holo = (f, x0, y0, x1, y1, a, t) => { const W = x1 - x0 + 1, ant = new Uint32Array(W * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) ant[(y - y0) * W + x - x0] = R.pget(x, y);
  f(); const C1 = hex('#bff4ff'), C2 = hex('#5ad0f0'), C3 = hex('#2a7ab0');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const o = ant[(y - y0) * W + x - x0], c = R.pget(x, y); if (c === o) continue;
    const l = 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255), cc = l > 170 ? C1 : l > 80 ? C2 : C3;
    const raya = ((y + Math.floor(t * 12)) % 3 === 0) ? 0.55 : 1; R.pset(x, y, mez(o, cc, a * raya)); } };
// el escudo tumbado en la mesa (elipse): aros rojo, blanco, rojo y el centro azul con la estrella
const escudoPlano = (cx, cy, rx, brilla = 0) => { const ry = Math.max(2, Math.round(rx * 0.38)), cols = hx('#c8303a', '#f2eee2', '#c8303a', '#2a4fa8');
  for (let y = -ry - 1; y <= ry + 2; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const d = Math.hypot(x / (rx + 0.5), y / (ry + 0.5)); if (d <= 1.12 && d > 1) R.pset(cx + x, cy + y, K); }
  for (let y = -ry; y <= ry + 1; y++) for (let x = -rx; x <= rx; x++) { const d = Math.hypot(x / (rx + 0.5), (y - (y > 0 ? 0.5 : 0)) / (ry + 0.5)); if (d > 1) continue; const i = d > 0.78 ? 0 : d > 0.58 ? 1 : d > 0.38 ? 2 : 3; let c = cols[i]; if (y < 0 && x < 0 && i < 3) c = mez(c, hex('#ffffff'), 0.25); if (y > 0 && i < 3) c = mez(c, K, 0.18); R.pset(cx + x, cy + y, c); }
  R.pset(cx, cy - 1, hex('#ffffff')); R.rect(cx - 1, cy, cx + 1, cy, hex('#ffffff')); R.pset(cx - 1, cy + 1, hex('#ffffff')); R.pset(cx + 1, cy + 1, hex('#ffffff'));
  if (brilla > 0) destello(cx - Math.round(rx * 0.5), cy - ry, Math.round(2 + brilla * 3), hex('#fff6c0')); };
// las alas abiertas de metal (detrás del personaje x = izquierda de la rejilla de 15): plumas en abanico
const alas = (x, yH, dir, abre, cM, cS, cA) => { const cx = x + 7, cy = yH + 17;
  for (const lado of [-1, 1]) { const n = 6; for (let k = 0; k < n; k++) { const ang = (-0.35 + k * 0.17) * abre + (1 - abre) * 1.3, L = 10 + k * 1.6 + abre * 5;
      const ex = cx + lado * Math.cos(ang) * L, ey = cy - Math.sin(ang) * L * 0.9 - 2;
      for (const [w, c] of [[2, K], [1, k % 2 ? cS : cM]]) for (let s = 0; s <= 1; s += 0.06) { const px = Math.round(cx + lado * 2 + (ex - cx - lado * 2) * s), py = Math.round(cy - 3 + (ey - cy + 3) * s); for (let a = -w; a <= w - 1; a++) R.pset(px, py + a, c); }
      R.pset(Math.round(ex), Math.round(ey), cA); } } };
// los diez anillos de luz: un aro pequeño de 6 × 4 con su brillo; b 0–1 lo enciende
const anilloLuz = (x, y, b, ancho = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.max(1, Math.round(3 * ancho)), c = mez(hex('#2a8ad8'), hex('#bff8ff'), b), c2 = mez(hex('#1a4a8a'), hex('#5ad8f8'), b);
  if (b > 0.3) luz(x, y, 6, hex('#8ae8ff'), 0.35 * b, 5);
  for (let i = -w; i <= w; i++) { R.pset(x + i, y - 2, K); R.pset(x + i, y + 2, K); R.pset(x + i, y - 1, c); R.pset(x + i, y + 1, c2); }
  R.pset(x - w - 1, y - 1, K); R.pset(x - w - 1, y, K); R.pset(x - w - 1, y + 1, K); R.pset(x + w + 1, y - 1, K); R.pset(x + w + 1, y, K); R.pset(x + w + 1, y + 1, K); R.pset(x - w, y, c); R.pset(x + w, y, c2); R.pset(x - w + 1, y - 1, hex('#ffffff')); };
// una flecha morada: punta en (x, y), ángulo a (0 = a la derecha), L de largo
const flecha = (x, y, a, L = 12) => { const dx = Math.cos(a), dy = Math.sin(a); for (let k = 0; k <= L; k++) { const px = Math.round(x - dx * k), py = Math.round(y - dy * k); R.pset(px, py + 1, K); R.pset(px, py, k < 3 ? hex('#d8d8e8') : hex('#6a4a2a')); }
  const bx = x - dx * L, by = y - dy * L; for (const s of [-1, 1]) for (let k = 0; k < 4; k++) R.pset(Math.round(bx + dx * k - dy * s * (2 - k * 0.4)), Math.round(by + dy * k + dx * s * (2 - k * 0.4)), k < 2 ? hex('#8a4ac8') : hex('#5a2888'));
  R.pset(Math.round(x), Math.round(y), hex('#ffffff')); };
Object.assign(R.ICONOS, { corazon: ['.#.#.', '#####', '#####', '.###.', '..#..'] });

'''

PASILLO = r'''
// ═══ EL RELLANO DEL PISO DE KATE (fondo local, Nueva York, 2023): techo con moldura, papel pintado verde con rombos,
//     friso y zócalo de cuarterones, la tarima con la alfombra larga; la puerta de Kate (granate, el 4 de latón, la
//     mirilla, el pomo y el felpudo), la puerta del vecino con su gato y el periódico, un cuadro, dos apliques con su
//     cono de luz, la consola con el helecho y la bandeja de cartas, la ventana del fondo con la calle de noche (ventanas
//     que se encienden, un coche que pasa) y el radiador debajo. Vida: la lámpara del techo que parpadea, una polilla
//     que ronda el aplique, motas en la luz, el gato que mueve la cola ═══
const PAS = { puerta: [176, 58, 214, 151], suelo: 156, vecino: [18, 58, 56, 151], ventana: [246, 50, 298, 118] };
const pasilloFijo = capaBuf(() => {
  const { rect, pset, linea, disco, poligono } = R;
  // el techo y la moldura (la barra del año queda sobre yeso liso y tramado suave)
  degradado(0, 0, 319, 15, hx('#e8e0cc', '#ded4bc', '#d0c4a8'));
  rect(0, 14, 319, 18, hex('#f2ecdc')); rect(0, 15, 319, 15, hex('#c8bca0')); for (let x = 0; x < 320; x += 4) rect(x, 17, x + 1, 18, hex('#c8bca0')); rect(0, 19, 319, 19, hex('#a89c80'));
  // el papel pintado: verde con rombos y rayas finas, más oscuro hacia los lados
  for (let y = 20; y < 92; y++) for (let x = 0; x < 320; x++) {
    const rx = ((x + 6) % 16) - 8, ry = ((y - 20) % 20) - 10, rombo = Math.abs(rx) / 8 + Math.abs(ry) / 10;
    let c = rombo < 0.35 ? hex('#7a9a7e') : rombo < 0.45 ? hex('#5e7e64') : (x % 8 === 0 ? hex('#5a7a60') : hex('#6a8a6e'));
    if (rombo < 0.15) c = hex('#a8b88a');
    const lado = Math.min(1, Math.abs(x - 160) / 170); if (dz(x, y, lado * 0.5)) c = mez(c, hex('#24302a'), 0.22);
    if (H(x >> 2, y >> 2, 4) > 0.985) c = mez(c, hex('#4a5a40'), 0.4);
    pset(x, y, c);
  }
  // el friso de madera y el zócalo de cuarterones crema
  rect(0, 92, 319, 96, hex('#7a4a2a')); rect(0, 92, 319, 92, hex('#a86a3a')); rect(0, 96, 319, 96, hex('#4a2a18'));
  degradado(0, 97, 319, 145, hx('#ece4cc', '#e4dac0', '#d8ccb0'));
  for (let k = 0; k < 11; k++) { const x0 = 4 + k * 30; rect(x0, 102, x0 + 24, 140, hex('#c8bc9c')); rect(x0 + 1, 103, x0 + 23, 139, hex('#f2ead4')); rect(x0 + 2, 104, x0 + 22, 138, hex('#e4dac0')); rect(x0 + 1, 139, x0 + 23, 139, hex('#b8ac8c')); rect(x0 + 23, 103, x0 + 23, 139, hex('#c8bc9c')); for (let y = 106; y < 136; y += 6) pset(x0 + 4 + (y % 12 ? 0 : 9), y, hex('#d8ccb0')); }
  rect(0, 145, 319, 151, hex('#4a2a18')); rect(0, 145, 319, 145, hex('#6a3a20')); for (let x = 0; x < 320; x += 23) rect(x, 146, x, 151, hex('#3a1e10'));
  // la tarima y la alfombra larga
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 152) / 4), off = (fila * 37) % 61; let c = (y - 152) % 4 === 0 ? hex('#5a3418') : ((x + off) % 61 === 0 ? hex('#5a3418') : (H((x + off) >> 4, fila, 2) > 0.5 ? hex('#a86a3a') : hex('#98602e'))); if (Math.sin((x + off) * 0.3 + fila) > 0.9) c = mez(c, hex('#7a4a22'), 0.5); pset(x, y, c); }
  for (let y = 160; y < 176; y++) for (let x = 0; x < 320; x++) { const b = y === 160 || y === 175, f = y === 162 || y === 173; let c = b ? hex('#4a1418') : f ? hex('#d8b060') : hex('#8a2a2e'); if (!b && !f && (x + y * 2) % 14 < 2 && y > 163 && y < 172) c = hex('#c88a40'); if (!b && !f && ((x * 3 + y) % 9 === 0)) c = mez(c, hex('#5a1418'), 0.4); pset(x, y, c); }
  // la puerta del vecino (verde, cerrada) y la de Kate (granate), con sus marcos
  const puerta = ([x0, y0, x1, y1], c, cl, cs, num) => {
    rect(x0 - 4, y0 - 4, x1 + 4, y1, hex('#f2ead4')); rect(x0 - 4, y0 - 4, x1 + 4, y0 - 4, hex('#ffffff')); rect(x0 - 4, y0 - 4, x0 - 4, y1, hex('#c8bc9c')); rect(x1 + 4, y0 - 4, x1 + 4, y1, hex('#b8ac8c'));
    rect(x0 - 1, y0 - 1, x1 + 1, y1, K); rect(x0, y0, x1, y1, c);
    for (const [a, b, cc, dd] of [[x0 + 4, y0 + 5, x1 - 4, y0 + 40], [x0 + 4, y0 + 46, x1 - 4, y1 - 6]]) { rect(a, b, cc, dd, cs); rect(a + 1, b + 1, cc - 1, dd - 1, c); rect(a + 1, b + 1, cc - 1, b + 1, cl); rect(a + 1, b + 1, a + 1, dd - 1, cl); }
    for (let y = y0 + 2; y < y1; y += 3) if (H(x0, y) > 0.6) pset(x0 + 2, y, cl);
    if (num) { rect(Math.round((x0 + x1) / 2) - 5, y0 + 10, Math.round((x0 + x1) / 2) + 5, y0 + 22, hex('#8a6a20')); rect(Math.round((x0 + x1) / 2) - 4, y0 + 11, Math.round((x0 + x1) / 2) + 4, y0 + 21, hex('#e8c060')); R.numero(num, Math.round((x0 + x1) / 2), y0 + 20, { centro: true, color: hex('#5a3a10'), sombra: false }); }
    disco(Math.round((x0 + x1) / 2), y0 + 30, 1, hex('#1a1424')); pset(Math.round((x0 + x1) / 2), y0 + 29, hex('#c8c8d0'));   // mirilla
    disco(x1 - 5, y0 + 50, 2, hex('#8a6a20')); pset(x1 - 6, y0 + 49, hex('#fff0a0'));   // pomo
    rect(x1 - 7, y0 + 54, x1 - 3, y0 + 57, hex('#8a6a20'));
  };
  puerta(PAS.vecino, hex('#3e6a52'), hex('#5a8a6a'), hex('#2a4a38'), null);
  puerta(PAS.puerta, hex('#7a2a34'), hex('#a24a50'), hex('#4e1820'), '4');
  // felpudos
  for (const [a, b] of [[16, 58], [172, 218]]) { rect(a, 152, b, 157, hex('#6a4a2a')); for (let x = a + 1; x < b; x++) for (let y = 153; y < 157; y++) if ((x + y) % 3) pset(x, y, hex('#a87a40')); rect(a + 3, 154, b - 3, 155, hex('#5a3a1a')); }
  // el periódico enrollado en el felpudo del vecino
  rect(24, 151, 40, 155, K); rect(25, 152, 39, 154, hex('#e8e4d8')); for (let x = 27; x < 38; x += 2) pset(x, 153, hex('#9a968a')); rect(31, 152, 32, 154, hex('#c8303a'));
  // el cuadro: un puerto al atardecer en su marco dorado
  rect(84, 30, 140, 66, hex('#8a6a20')); rect(85, 31, 139, 65, hex('#c8a040')); rect(87, 33, 137, 63, hex('#6a4a18'));
  degradado(88, 34, 136, 50, hx('#e8a070', '#f0c08a', '#f8dca0')); degradado(88, 51, 136, 62, hx('#4a6a8a', '#3a5a7a'));
  disco(118, 50, 4, hex('#fff0b0')); for (let x = 90; x < 135; x += 5) rect(x, 53 + (x % 3), x + 2, 53 + (x % 3), hex('#f8d090'));
  poligono([[96, 58], [112, 58], [110, 61], [98, 61]], hex('#2a1c14')); linea(104, 44, 104, 58, hex('#2a1c14')); poligono([[105, 45], [112, 55], [105, 55]], hex('#f2eee2'));
  // la consola con el helecho y la bandeja de cartas
  rect(88, 118, 140, 121, hex('#5a3418')); rect(88, 118, 140, 118, hex('#8a5428')); rect(92, 122, 94, 146, hex('#4a2a14')); rect(134, 122, 136, 146, hex('#4a2a14')); rect(92, 136, 136, 137, hex('#4a2a14'));
  rect(98, 108, 110, 117, hex('#8a4a2a')); rect(98, 108, 110, 109, hex('#a86a3a'));
  for (let k = 0; k < 9; k++) { const a = -2.6 + k * 0.4; for (let s = 0; s < 14; s++) { const x = Math.round(104 + Math.cos(a) * s), y = Math.round(107 + Math.sin(a) * s * 0.8 + s * s * 0.03); pset(x, y, s % 3 ? hex('#4a8a4a') : hex('#6aaa5a')); pset(x + 1, y + 1, hex('#2e5a32')); } }
  rect(116, 114, 134, 117, hex('#8a8e9a')); rect(118, 111, 132, 114, hex('#f2eee2')); rect(119, 110, 131, 111, hex('#d8e0f0')); R.pset(125, 112, hex('#c8303a'));
  // los apliques (dos tulipas) y la lámpara del techo
  for (const ax of [70, 232]) { rect(ax - 1, 50, ax + 1, 58, hex('#8a6a20')); poligono([[ax - 5, 44], [ax + 5, 44], [ax + 3, 52], [ax - 3, 52]], hex('#f8e4b0')); rect(ax - 5, 44, ax + 5, 44, hex('#fff8e0')); }
  rect(196, 0, 198, 4, hex('#8a6a20')); poligono([[188, 5], [206, 5], [202, 11], [192, 11]], hex('#f8e4b0')); rect(188, 5, 206, 5, hex('#c8a040'));
  // la ventana del fondo: el marco, la calle de noche se pinta encima (recortada); el radiador debajo
  const [vx0, vy0, vx1, vy1] = PAS.ventana;
  rect(vx0 - 4, vy0 - 4, vx1 + 4, vy1 + 6, hex('#f2ead4')); rect(vx0 - 4, vy1 + 4, vx1 + 4, vy1 + 6, hex('#d8ccb0'));
  rect(vx0 - 1, vy0 - 1, vx1 + 1, vy1 + 1, K);
  for (let y = 124; y <= 145; y++) for (let x = 248; x <= 296; x++) pset(x, y, (x - 248) % 5 === 0 ? hex('#8a8e9a') : (x - 248) % 5 === 4 ? hex('#5a5e6a') : hex('#b8bcc8'));
  rect(248, 123, 296, 124, hex('#d8dce4')); rect(248, 145, 296, 146, hex('#4a4e5a')); rect(252, 147, 254, 151, hex('#4a4e5a')); rect(290, 147, 292, 151, hex('#4a4e5a'));
  disco(298, 140, 2, hex('#c8303a'));
});
const calle = capaBuf(() => {   // la calle de noche que se ve por la ventana
  const [vx0, vy0, vx1, vy1] = PAS.ventana;
  degradado(vx0, vy0, vx1, vy1, hx('#1a2048', '#2a2a5a', '#4a3a6a', '#7a4a6a'));
  for (let k = 0; k < 5; k++) { const bx = vx0 + k * 11 - 2, bh = 30 + Math.round(H(k, 9) * 30); R.rect(bx, vy1 - bh, bx + 9, vy1, k % 2 ? hex('#2a2238') : hex('#342a44')); }
  R.rect(vx0, vy1 - 14, vx1, vy1, hex('#3a2a34'));
});
const pasillo = (t, Z, congelado) => {
  const { rect, pset } = R;
  R.copiar(pasilloFijo());
  // por la ventana: la calle, las ventanas de enfrente que se encienden y un coche que pasa (recortado al hueco)
  const [vx0, vy0, vx1, vy1] = PAS.ventana, cb = calle();
  for (let y = vy0; y <= vy1; y++) for (let x = vx0; x <= vx1; x++) pset(x, y, cb[y * 320 + x]);
  R.recorte([vx0, vy0, vx1, vy1]);
  for (let k = 0; k < 18; k++) { const x = vx0 + 2 + (k * 7) % 50, y = vy0 + 40 + Math.floor(k / 6) * 9; if (Math.sin(t * 0.7 + k * 1.9) > -0.2) { pset(x, y, hex('#f8d88a')); pset(x + 1, y, hex('#f8d88a')); pset(x, y + 1, hex('#c89a5a')); } }
  { const cx = Math.round(vx0 - 20 + ((t * 30) % 110)); R.disco(cx, vy1 - 4, 1, hex('#fff6c0')); R.linea(cx - 9, vy1 - 3, cx - 1, vy1 - 3, hex('#c8303a')); R.linea(cx - 9, vy1 - 4, cx - 1, vy1 - 4, hex('#8a1a2a')); }
  R.recorte(null);
  rect(vx0 + 25, vy0, vx0 + 26, vy1, hex('#f2ead4')); rect(vx0, vy0 + 34, vx1, vy0 + 35, hex('#f2ead4'));
  for (let k = 0; k < 4; k++) pset(vx0 + 4 + k * 13, vy0 + 6 + (k % 2) * 30, hex('#8a8ab8'));
  // las luces: apliques, el techo que parpadea un poco, los conos en la pared
  const pk = 0.85 + 0.1 * Math.sin(t * 17) * (Math.sin(t * 1.3) > 0.7 ? 1 : 0);
  for (const ax of [70, 232]) { luz(ax, 50, 26, hex('#fff0c0'), 0.32); for (let y = 54; y < 92; y++) { const w = (y - 54) * 0.45; for (let x = Math.round(ax - w); x <= ax + w; x++) if (dz(x, y, 0.25)) pset(x, y, mez(R.pget(x, y), hex('#fff4d0'), 0.25)); } }
  luz(197, 12, 40, hex('#fff0c0'), 0.3 * pk, 20);
  // la polilla del aplique y las motas
  { const a = t * 4.2; const mx = Math.round(232 + Math.cos(a) * 9), my = Math.round(46 + Math.sin(a * 1.3) * 5); pset(mx, my, hex('#d8ccb0')); pset(mx - 1, my - (Math.sin(t * 40) > 0 ? 1 : 0), hex('#b8ac90')); pset(mx + 1, my - (Math.sin(t * 40) > 0 ? 1 : 0), hex('#b8ac90')); }
  for (let k = 0; k < 8; k++) { const x = Math.round(150 + Math.sin(t * 0.3 + k * 2.1) * 60), y = Math.round(30 + ((t * 3 + k * 11) % 60)); if ((k + Math.floor(t * 2)) % 3) pset(x, y, hex('#fff6d8')); }
  // el gato del vecino, sentado en su felpudo, que mueve la cola y se asoma a mirar
  { const gx = 24, gy = 151, cola = Math.round(Math.sin(t * 2.4) * 3);
    rect(gx, gy - 8, gx + 8, gy, K); rect(gx + 1, gy - 7, gx + 7, gy, hex('#e8a050')); rect(gx + 2, gy - 12, gx + 9, gy - 7, K); rect(gx + 3, gy - 11, gx + 8, gy - 7, hex('#e8a050'));
    pset(gx + 3, gy - 13, K); pset(gx + 8, gy - 13, K); pset(gx + 4, gy - 10, Math.floor(t * 0.7) % 5 === 0 ? hex('#e8a050') : K); pset(gx + 7, gy - 10, Math.floor(t * 0.7) % 5 === 0 ? hex('#e8a050') : K); pset(gx + 5, gy - 8, hex('#e86a7a'));
    for (let i = 0; i < 6; i++) pset(gx - 1 - i, gy - 1 - Math.round(Math.sin(i * 0.6) * cola), hex('#c87a30'));
    for (let y = gy - 6; y < gy; y += 2) pset(gx + 3, y, hex('#c87a30')); }
  // la puerta de Kate: se abre hacia dentro en Z.abre (deja ver el piso, cálido)
  const [px0, py0, px1, py1] = PAS.puerta, ab = tramo(t, Z.abre, Z.abre + 0.45);
  if (ab > 0) { const w = Math.round((px1 - px0) * ab);
    for (let y = py0; y <= py1; y++) for (let x = px0; x <= px0 + w; x++) { const v = (y - py0) / (py1 - py0); pset(x, y, y > py1 - 8 ? hex('#a86a3a') : dz(x, y, v) ? hex('#e8c890') : hex('#f2d8a0')); }
    rect(px0 + 3, py0 + 20, px0 + 12, py0 + 22, hex('#5a3418')); for (let x = px0 + 4; x < px0 + 12; x += 2) rect(x, py0 + 14, x, py0 + 19, [hex('#c8303a'), hex('#3a5a9a'), hex('#e8b830')][x % 3]);
    if (w > 14) { R.disco(px0 + 6, py0 + 40, 3, hex('#fff0b0')); rect(px0 + 5, py0 + 43, px0 + 7, py1 - 9, hex('#5a3418')); }
    luz(px0 + w / 2, py1 - 6, 22, hex('#fff0c0'), 0.4 * ab, 8);
    const lx = px0 + w; rect(lx, py0, Math.min(px1, lx + 3), py1, hex('#4e1820')); rect(lx + 1, py0 + 1, Math.min(px1, lx + 2), py1 - 1, hex('#7a2a34')); }
  // Kamala llega por la izquierda, llama dos veces con el puño de luz, y Kate abre
  const ux = tramo(t, Z.ini, Z.llega), kx = Math.round(lerp(Z.x0, 148, ease(ux)));
  sombra(kx + 7, PAS.suelo, 7);
  const golpe = (tg) => t > tg && t < tg + 0.18;
  const llama = golpe(Z.toc1) || golpe(Z.toc2), equipo = t > Z.equipo;
  const ka = R.actor(EL.kamalaQE, kx, PAS.suelo, t, { dir: 1, anda: ux > 0 && ux < 1, sostiene: llama ? [px0 + 2, 118] : undefined, brazos: equipo, sonrisa: t > Z.abre + 0.5, habla: !congelado && t > Z.abre + 0.5 && t < Z.equipo && voz(t) > 0.3, sorpresa: t > Z.abre && t < Z.abre + 0.5 });
  if (llama) { const [mx, my] = ka.mano; luz(mx, my, 10, hex('#ffd860'), 0.8); R.disco(mx, my, 2, hex('#fffbe0')); for (let k = 0; k < 4; k++) pset(mx + 3 + k, my - 3 + k * 2, hex('#ffd860')); }
  if (equipo) for (const dx of [-2, 17]) { luz(kx + dx, PAS.suelo - 30, 9, hex('#ffd860'), 0.7); R.disco(kx + dx, PAS.suelo - 30, 2, hex('#fff0a0')); }
  if (ab > 0.6) { const sale = tramo(t, Z.abre + 0.5, Z.abre + 1.0), kbx = Math.round(lerp(190, 178, ease(sale))), ky = Math.round(lerp(150, PAS.suelo, sale));
    sombra(kbx + 7, ky, 6);
    R.actor(EL.kateQE, kbx, ky, t, { dir: -1, anda: sale > 0 && sale < 1, sorpresa: t < Z.abre + 0.9, sonrisa: t >= Z.abre + 0.9, dedo: equipo });
    if (equipo) { const u = ((t - Z.equipo) * 1.4) % 1; for (let k = 0; k < 3; k++) destello(166 + Math.cos(k * 2.1 + t) * 22, PAS.suelo - 40 - u * 8 + k * 3, 1 + Math.round(Math.sin(u * Math.PI) * 2), hex('#ffe890')); } }
};

'''

SAM = r'''
const S2 = ⟨5.46⟩, S3 = ⟨9.38⟩, S4 = ⟨13.0⟩, S5 = ⟨17.70⟩, S6 = ⟨21.64⟩, S7 = ⟨26.50⟩, S8 = ⟨31.31⟩, S9 = ⟨35.83⟩, S10 = ⟨40.45⟩, S11 = ⟨44.37⟩, S12 = ⟨48.63⟩, S13 = ⟨53.09⟩;

// ═══ 1 · EL DESPACHO (2025, Brave New World): la puerta doble se abre y entra Sam con el escudo; en «Sam Wilson» lo
//     levanta por encima de la cabeza y destella; en «Brave New World» lo baja y cruza la alfombra hasta el centro; en
//     «2025» se vuelve a cámara con media sonrisa ═══
const OD = { encuadre: 'despacho', camara: 'general' };
const pasilloBlanco = capaBuf(() => {   // lo que se ve por la puerta abierta: el pasillo de la casa, cálido
  degradado(248, 56, 280, 127, hx('#e8d8b8', '#dcc8a4', '#c8b088'));
  for (let x = 250; x <= 278; x += 7) R.rect(x, 58, x, 110, hex('#d0bc94'));
  R.rect(248, 110, 280, 112, hex('#f2eee2')); R.rect(248, 113, 280, 127, hex('#8a2a2a'));
  for (let y = 115; y <= 127; y += 3) for (let x = 248 + (y % 2); x <= 280; x += 4) R.pset(x, y, hex('#a83a34'));
  R.rect(258, 64, 270, 80, K); R.rect(259, 65, 269, 79, hex('#6a8ab0')); R.rect(259, 72, 269, 79, hex('#7a9a6a'));   // un cuadro al fondo
});
const p1 = (t) => {
  D19.washington(R, t, OD);
  // la puerta doble: abierta mientras entra Sam y se cierra sola a su espalda
  const ab = t < ⟨1.25⟩ ? tramo(t, 0, 0.3) : 1 - tramo(t, ⟨1.25⟩, ⟨1.75⟩);
  if (ab > 0) {
    const b = pasilloBlanco(), w = Math.round(16 * ab);
    for (let y = 56; y <= 127; y++) for (let x = 264 - w; x <= 264 + w; x++) R.pset(x, y, b[y * 320 + x]);
    luz(264, 120, 18, hex('#fff0c8'), 0.35 * ab, 8);
    for (const s of [-1, 1]) { const xb = 264 + s * (w + 1); R.rect(Math.min(xb, xb + s * 3), 55, Math.max(xb, xb + s * 3), 128, K); R.rect(Math.min(xb, xb + s * 2), 56, Math.max(xb, xb + s * 2), 127, hex('#f2eee2')); R.pset(xb + s * 2, 92, hex('#c8a040')); }
  }
  const u1 = tramo(t, 0.2, ⟨1.38⟩), u2 = tramo(t, ⟨2.62⟩, ⟨4.0⟩);
  let x = lerp(257, 212, ease(u1)), y = lerp(129, 146, ease(u1));
  x = lerp(x, 146, ease(u2)); y = lerp(y, 157, ease(u2));
  x = Math.round(x); y = Math.round(y);
  const anda = (u1 > 0 && u1 < 1) || (u2 > 0 && u2 < 1), vuelto = t > ⟨4.1⟩, dir = vuelto ? 1 : -1;
  const sube = tramo(t, ⟨1.48⟩, ⟨1.72⟩) - tramo(t, ⟨2.3⟩, ⟨2.6⟩);
  if (y > 131) sombra(x + 7, y, 7);
  const pecho = dir > 0 ? [x + 18, y - 13] : [x - 3, y - 13], arriba = dir > 0 ? [x + 14, y - 32] : [x + 1, y - 32];
  const obj = [Math.round(lerp(pecho[0], arriba[0], sube)), Math.round(lerp(pecho[1], arriba[1], sube))];
  const s = R.actor(EL.sam, x, y, t, { dir, anda, sostiene: obj, sonrisa: sube > 0.5 || vuelto, sorpresa: false });
  const [mx, my] = s.mano;
  PIEZAS_DO.escudo(R, mx + (dir > 0 ? 3 : -3), my - 2, { r: 7, ancho: sube > 0.4 ? 1 : 0.55 });
  if (sube > 0.6) { const g = tramo(t, ⟨1.62⟩, ⟨2.3⟩); luz(mx, my - 2, 22, hex('#fff6c0'), 0.45 * Math.sin(g * Math.PI)); destello(mx - 3 + Math.round(g * 6), my - 6, 2 + Math.round(Math.sin(g * Math.PI) * 4), hex('#fff6c0')); }
  D19.washingtonDelante(R, t, OD);
};

// ═══ 2 · LA SALA DE LA TORRE (2025): Sam llega a la mesa redonda y en «Captain America» deja el escudo en el centro; en
//     «bring the Avengers back together» toca la mesa y, uno a uno, se encienden alrededor los hologramas de los que
//     faltan (Steve, Thor, Ant-Man y Shang-Chi), que le sonríen ═══
const OT = { encuadre: 'torre', camara: 'general', pantalla: 'tierra' };
const HOLOS = [[EL.steve, 96, ⟨7.86⟩], [EL.thor, 118, ⟨8.2⟩], [EL.antman, 188, ⟨8.54⟩], [EL.shangchi, 210, ⟨8.9⟩]];
const p2 = (t) => {
  D19.washington(R, t, OT);
  for (const [d, x, ta] of HOLOS) { const v = tramo(t, ta, ta + 0.3); if (v <= 0) continue;
    holo(() => R.actor(d, x, 134, t, { dir: x < 160 ? 1 : -1, sonrisa: t > ta + 0.5, dedo: d === EL.thor && t > ta + 0.6 }), x - 3, 96, x + 19, 135, 0.8 * v, t);
    if (v < 1) luz(x + 7, 118, 14, hex('#8ae8ff'), 0.5 * (1 - v)); }
  const u = tramo(t, S2 + 0.1, ⟨6.0⟩), x = Math.round(lerp(98, 144, ease(u)));
  const DEJA = ⟨6.36⟩, TOCA = ⟨7.76⟩;
  const s = R.actor(EL.sam, x, 134, t, { dir: 1, anda: u > 0 && u < 1, sostiene: t < DEJA ? [x + 17, 118] : t > TOCA && t < TOCA + 0.5 ? [x + 18, 124] : undefined,
    dedo: t > TOCA + 0.5 && t < ⟨9.2⟩, sonrisa: t > ⟨8.3⟩ });
  if (t < DEJA) PIEZAS_DO.escudo(R, s.mano[0] + 3, s.mano[1] - 1, { r: 7, ancho: 0.55 });
  D19.washingtonDelante(R, t, OT);
  if (t >= DEJA) { const c = tramo(t, DEJA, DEJA + 0.25); escudoPlano(Math.round(lerp(x + 20, 160, c)), Math.round(lerp(118, 129, c)), 9, t > TOCA ? Math.max(0, 1 - (t - TOCA) * 1.5) : 0);
    if (c >= 1 && t < DEJA + 0.4) aros(160, 129, tramo(t, DEJA + 0.25, DEJA + 0.6), 6, 18, hex('#bff4ff'), 1); }
  if (t > TOCA) aros(160, 130, tramo(t, TOCA, TOCA + 1.2), 8, 70, hex('#8ae8ff'), 2);
};

// ═══ 3 · EL CIELO SOBRE EL RÍO (fondo local, 2025): Sam vuela con las alas abiertas sobre el río y la ciudad; en
//     «Joaquin Torres» entra Torres por la derecha con sus alas rojas, se pone a su lado y en «new Falcon» da una vuelta
//     de tonel y le levanta el pulgar; nubes cercanas que pasan deprisa, un barco, coches por el puente, pájaros ═══
const rioFijo = capaBuf(() => {
  degradado(0, 0, 319, 120, hx('#3a76cc', '#4886d8', '#5c98e2', '#78aeea', '#9cc4f0', '#c6dcf2', '#e6eef2'));
  // la otra orilla: colinas, árboles y la ciudad baja con el obelisco y una cúpula
  for (let x = 0; x < 320; x++) { const h = 112 - Math.round(4 + Math.sin(x * 0.03) * 3 + Math.sin(x * 0.11) * 1.5); for (let y = h; y <= 120; y++) R.pset(x, y, dz(x, y, 0.5) ? hex('#7a9ab4') : hex('#8aa8c0')); }
  const ed = (x0, w, h, c, cl) => { R.rect(x0, 120 - h, x0 + w, 120, c); for (let y = 122 - h; y < 118; y += 3) for (let x = x0 + 1; x < x0 + w; x += 2) R.pset(x, y, H(x, y, 3) > 0.6 ? hex('#fff4c8') : cl); R.rect(x0, 120 - h, x0 + w, 120 - h, mez(c, hex('#ffffff'), 0.3)); };
  for (let k = 0; k < 22; k++) { const x0 = Math.round(k * 15 + H(k, 1) * 6), w = 7 + Math.round(H(k, 2) * 6), h = 6 + Math.round(H(k, 3) * 9); ed(x0, w, h, k % 3 ? hex('#a8b4c0') : hex('#c4c8c8'), hex('#7a8898')); }
  // la cúpula blanca sobre su tambor de columnas
  R.rect(84, 100, 120, 120, hex('#d8dcd8')); for (let x = 86; x < 120; x += 3) R.rect(x, 102, x, 118, hex('#b0b4b4')); R.rect(80, 118, 124, 120, hex('#c8ccc8'));
  R.disco(102, 100, 12, hex('#e8ece8')); R.rect(88, 100, 116, 104, hex('#d8dcd8')); for (let y = 90; y < 100; y += 3) R.linea(92, y, 112, y, hex('#c8ccc8')); R.rect(101, 84, 103, 88, hex('#e8ece8')); R.pset(102, 83, hex('#b0b4b4'));
  // el obelisco
  R.poligono([[208, 120], [216, 120], [214, 58], [210, 58]], hex('#e8e4dc')); R.poligono([[210, 58], [214, 58], [212, 53]], hex('#d8d4cc')); R.linea(214, 58, 216, 120, hex('#b8b4ac')); R.linea(213, 58, 215, 120, hex('#c8c4bc'));
  // árboles de la orilla
  for (let k = 0; k < 40; k++) { const x = Math.round(k * 8.2 + H(k, 7) * 4); R.disco(x, 120, 3 + Math.round(H(k, 8) * 2), k % 2 ? hex('#3e7a4a') : hex('#4e8a52')); R.pset(x - 1, 118, hex('#6aa060')); }
  // el río
  degradado(0, 122, 319, 179, hx('#5a8ab8', '#4a7aa8', '#3e6a98', '#345c88', '#2a4e78'));
  for (let y = 124; y < 180; y += 2) for (let x = 0; x < 320; x++) if (H(x >> 2, y, 11) > 0.93) R.pset(x, y, hex('#8ab4d8'));
  // el puente de arcos de piedra en medio
  R.rect(0, 128, 319, 132, hex('#c8bca8')); R.rect(0, 128, 319, 128, hex('#e8dcc8')); R.rect(0, 133, 319, 133, hex('#8a8070'));
  for (let k = 0; k < 9; k++) { const cx = 18 + k * 37; R.rect(cx - 15, 133, cx + 15, 140, hex('#b8ac98')); R.disco(cx, 141, 12, hex('#3e6a98')); R.rect(cx - 13, 141, cx + 13, 143, hex('#3e6a98')); for (let a = 0; a < 26; a++) { const p = Math.PI + a / 25 * Math.PI; R.pset(Math.round(cx + Math.cos(p) * 13), Math.round(141 + Math.sin(p) * 13), hex('#8a8070')); } R.rect(cx + 14, 133, cx + 23, 143, hex('#a89c88')); }
  for (let x = 2; x < 320; x += 5) R.rect(x, 125, x, 127, hex('#8a8070')); R.rect(0, 124, 319, 124, hex('#8a8070'));
});
const p3 = (t) => {
  R.copiar(rioFijo());
  // nubes: lejos despacio, en medio, y cerca deprisa (vamos volando)
  for (let k = 0; k < 6; k++) { const x = ((k * 61 - t * 1.5) % 360 + 360) % 360 - 20; nube3(x, 98 + (k % 3) * 3, 14, hx('#b8c8dc', '#d0dcec', '#eef2f8')); }
  { const ax = Math.round(((t * 7) % 420) - 60); for (let i = 0; i < 40; i++) if (i % 3) R.pset(ax - i, 40 + Math.round(i * 0.08), hex('#f2f6fa')); R.rect(ax, 39, ax + 4, 40, hex('#d8dce4')); R.pset(ax + 2, 38, hex('#a8acb8')); }
  for (let k = 0; k < 4; k++) { const x = ((k * 97 - t * 4) % 380 + 380) % 380 - 30; nube3(x, 52 + k * 6, 24, hx('#c8d4e4', '#e4ecf4', '#ffffff')); }
  for (let k = 0; k < 3; k++) { const x = ((k * 131 + 40 - t * 14) % 400 + 400) % 400 - 40; nube3(x, 30 + k * 18, 36, hx('#b8c8dc', '#dce6f2', '#ffffff')); }
  // el agua que brilla, el barco y los coches del puente
  for (let k = 0; k < 30; k++) { const x = Math.round(((k * 37 + t * 20) % 340) - 10), y = 146 + (k * 7) % 32; if (Math.sin(t * 5 + k) > 0.3) R.rect(x, y, x + 3, y, hex('#a8cce8')); }
  { const bx = Math.round(((t * 9) % 380) - 40); R.rect(bx, 158, bx + 26, 162, hex('#f2eee2')); R.rect(bx + 2, 163, bx + 24, 164, hex('#c8303a')); R.rect(bx + 8, 153, bx + 18, 157, hex('#e0dcd0')); R.rect(bx + 10, 154, bx + 12, 155, hex('#3a5a8a')); R.rect(bx + 14, 154, bx + 16, 155, hex('#3a5a8a')); for (let i = 0; i < 6; i++) R.pset(bx - 2 - i * 3, 162 + (i % 2), hex('#d8ecf8')); }
  for (let k = 0; k < 5; k++) { const d = k % 2 ? 1 : -1, x = Math.round(((k * 71 + d * t * 26) % 340 + 340) % 340 - 10); R.rect(x, 125, x + 5, 127, [hex('#c8303a'), hex('#e8b830'), hex('#3a5a9a'), hex('#f2eee2'), hex('#2a8a5a')][k]); R.pset(x + (d > 0 ? 5 : 0), 126, hex('#fff6c0')); }
  for (let k = 0; k < 5; k++) pajaro(((k * 53 - t * 9) % 340 + 340) % 340 - 10, 76 + (k % 3) * 7 + Math.sin(t + k) * 2, t, k, hex('#2a3a5a'));
  // Sam vuela de la izquierda al centro; Torres entra por la derecha en «Joaquin Torres» y se le pone al lado
  const bob = (k) => Math.round(Math.sin(t * 3 + k) * 2);
  const sx = Math.round(lerp(40, 112, ease(tramo(t, S3, ⟨11.0⟩)))), sy = 70 + bob(0);
  const ENTRA = ⟨10.56⟩, ROLL = ⟨11.98⟩;
  const ut = tramo(t, ENTRA, ⟨11.5⟩), tx = Math.round(lerp(330, 176, ease(ut))), ty = Math.round(lerp(96, 78, ease(ut)) + bob(2));
  const giro = tramo(t, ROLL, ROLL + 0.5);
  for (const [x, y, d, cM, cS, cA, def, k] of [[sx, sy, 1, hex('#c8ccd8'), hex('#8a8ea0'), hex('#ffffff'), EL.sam, 0], [tx, ty, -1, hex('#c8303a'), hex('#6a6e7a'), hex('#ff8a7a'), EL.torresQE, 1]]) {
    if (x > 330) continue;
    for (let i = 1; i <= 4; i++) R.rect(x - 4 - i * 7 * d + (d < 0 ? 22 : 0), y - 14 + i * 3, x - 1 - i * 7 * d + (d < 0 ? 22 : 0), y - 14 + i * 3, hex('#e6eef8'));   // estela
    const yH = y - 25, gira = k === 1 && giro > 0 && giro < 1, dd = gira ? (Math.floor(giro * 8) % 2 ? 1 : -1) : d;
    alas(x, yH, dd, gira ? Math.abs(Math.cos(giro * Math.PI * 2)) : 1, cM, cS, cA);
    const r = R.actor(def, x, y - (gira ? Math.round(Math.sin(giro * Math.PI) * 8) : 0), t, { dir: dd, quieto: true, sostiene: k === 0 ? [x + 17, y - 14] : undefined, dedo: k === 1 && t > ROLL + 0.5, sonrisa: k === 1 ? t > ROLL : t > ENTRA + 0.6 });
    if (k === 0) PIEZAS_DO.escudo(R, r.mano[0] + 3, r.mano[1] - 1, { r: 6, ancho: 0.55 });
  }
};
// ═══ 4 · LA MANSIÓN X (2026, el tráiler): en el jardín hay una nube de pelea de dibujo animado (polvo, estrellitas, un
//     guante, una bota) delante de la fuente; Sam y Torres bajan del cielo y aterrizan en «shows up» levantando polvo;
//     Sam echa a andar hacia la nube y en «X-Men's Mansion» la nube se deshace: quedan Cíclope y Lobezno ═══
const OM = { encuadre: 'mansion', camara: 'general', luz: 'dia' };
const nubePelea = (cx, cy, t, u) => {   // u 0–1: lo grande que es (0 nada)
  if (u <= 0) return;
  const cs = hx('#b8a888', '#d8ccb0', '#f2ead8');
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + t * 3, r = 16 * u + Math.sin(t * 13 + k) * 2;
    const x = cx + Math.cos(a) * r * 1.3, y = cy + Math.sin(a) * r * 0.7;
    R.disco(Math.round(x), Math.round(y + 1), Math.round(8 * u), cs[0]); }
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + t * 3, r = 16 * u + Math.sin(t * 13 + k) * 2;
    R.disco(Math.round(cx + Math.cos(a) * r * 1.3), Math.round(cy + Math.sin(a) * r * 0.7), Math.round(7 * u), cs[1]);
    R.disco(Math.round(cx + Math.cos(a) * r * 1.3 - 2), Math.round(cy + Math.sin(a) * r * 0.7 - 2), Math.round(3 * u), cs[2]); }
  R.disco(cx, cy, Math.round(14 * u), cs[1]);
  if (u < 0.6) return;
  // lo que asoma de la pelea: un guante amarillo, una bota azul, una garra, estrellitas y un «!»
  const f = Math.floor(t * 8) % 4;
  const brazoP = (x, y, dx, dy, c1, c2) => { R.rect(x - 1, y - 1, x + dx + 1, y + dy + 1, K); R.rect(x, y, x + dx, y + dy, c1); R.rect(x + dx - 2, y, x + dx, y + dy, c2); };
  if (f !== 1) brazoP(cx - 30, cy - 6 + (f % 2), 8, 3, hex('#2a4fa8'), hex('#e8b830'));
  if (f !== 3) brazoP(cx + 22, cy + 6 - (f % 2), 9, 4, hex('#2a4fa8'), hex('#1c1424'));
  if (f === 0 || f === 2) for (const dy of [-3, 0, 3]) { R.linea(cx + 6, cy - 18 + dy, cx + 12, cy - 22 + dy, K); R.linea(cx + 6, cy - 19 + dy, cx + 12, cy - 23 + dy, hex('#e8ecf2')); }
  for (let k = 0; k < 4; k++) { const a = t * 5 + k * 1.6; destello(cx + Math.cos(a) * 26, cy - 14 + Math.sin(a) * 6, 2, hex('#f0d040'), hex('#fff8c0')); }
  R.icono('!', cx - 2 + (f % 2), cy - 30, hex('#e84a4a'), K, 2);
};
const p4 = (t) => {
  T.vacio(R, t, OM);
  const CX = 156, CY = 150, DESHACE = ⟨16.3⟩;
  const nu = t < DESHACE ? tramo(t, S4, S4 + 0.3) : 1 - tramo(t, DESHACE, DESHACE + 0.5);
  // al deshacerse quedan Cíclope y Lobezno, de pie y con cara de pocos amigos
  if (t > DESHACE + 0.15) { R.actor(EL.ciclope, 142, 166, t, { dir: -1, enfado: true }); R.actor(EL.lobezno, 160, 166, t, { dir: -1, enfado: true, sorpresa: t < DESHACE + 0.6 }); }
  // aterrizan Sam y Torres
  const AT1 = ⟨14.12⟩, AT2 = ⟨14.6⟩;
  const baja = (ta, x, k) => { const u = tramo(t, ta - 1.0, ta); return { y: Math.round(lerp(-20, 166, ease(u))), suelo: u >= 1, x: x + Math.round((1 - u) * (k ? 30 : -20)) }; };
  const a = baja(AT1, 78, 0), b = baja(AT2, 50, 1);
  const avanza = tramo(t, ⟨15.1⟩, ⟨16.0⟩), samX = Math.round(lerp(a.x, 104, ease(avanza)));
  for (const [q, ta, def, cM, cS, cA, x] of [[b, AT2, EL.torresQE, hex('#c8303a'), hex('#6a6e7a'), hex('#ff8a7a'), b.x], [a, AT1, EL.sam, hex('#c8ccd8'), hex('#8a8ea0'), hex('#ffffff'), samX]]) {
    if (q.y < -10) continue;
    if (!q.suelo) alas(x, q.y - 25, 1, 1, cM, cS, cA); else sombra(x + 7, 166, 8);
    const r = R.actor(def, x, q.y, t, { dir: 1, anda: def === EL.sam && avanza > 0 && avanza < 1, quieto: !q.suelo, sostiene: def === EL.sam ? [x + 17, q.y - 13] : undefined, sorpresa: t > DESHACE && t < DESHACE + 0.8, enfado: def === EL.sam && t > DESHACE + 0.8 });
    if (def === EL.sam) PIEZAS_DO.escudo(R, r.mano[0] + 3, r.mano[1] - 1, { r: 7, ancho: 0.55 });
    const pu = tramo(t, ta, ta + 0.6); if (pu > 0 && pu < 1) { for (const s of [-1, 1]) for (let k = 0; k < 3; k++) R.disco(Math.round(x + 7 + s * (6 + pu * 14 + k * 3)), 164 - k, Math.round(3 * (1 - pu)) + 1, hex('#d8ccb0')); }
  }
  nubePelea(CX, CY, t, nu);
};

// ═══ 5 · LA ESCALINATA DE LA MANSIÓN (2026): Cíclope le planta cara a Sam; en «grabbing Cyclops by the neck» Sam lo
//     agarra del cuello del traje (sin golpes), en «neck» lo empuja y Cíclope se va dos pasos atrás con su «!»; Torres y
//     Bestia miran; en «comes Shang-Chi» entra Shang-Chi por la izquierda con los anillos de los antebrazos encendidos ═══
const OMC = { encuadre: 'mansion', camara: 'cerca', luz: 'dia' };
const p5 = (t) => {
  T.vacio(R, t, OMC);
  const AGARRA = ⟨17.8⟩, EMPUJA = ⟨19.22⟩, ENTRA = ⟨20.2⟩;
  const sx = Math.round(lerp(100, 120, ease(tramo(t, S5, AGARRA))));
  const em = tramo(t, EMPUJA, EMPUJA + 0.3), cx = Math.round(142 + ease(em) * 20) + (t > AGARRA && t < EMPUJA ? Math.round(Math.sin(t * 30)) : 0);
  R.actor(EL.bestia, 230, 166, t, { dir: -1, sorpresa: t > EMPUJA && t < EMPUJA + 1.2, habla: t > EMPUJA + 1.2 && Math.sin(t * 8) > 0 });
  R.actor(EL.torresQE, 64, 166, t, { dir: 1, sorpresa: t > EMPUJA && t < EMPUJA + 0.9, dedo: t > EMPUJA + 0.9 && t < ENTRA });
  sombra(cx + 7, 166, 7);
  R.actor(EL.ciclope, cx, 166 - (em > 0 && em < 1 ? Math.round(Math.sin(em * Math.PI) * 3) : 0), t, { dir: -1, enfado: t < AGARRA || t > EMPUJA + 0.4, sorpresa: t >= AGARRA && t <= EMPUJA + 0.4 });
  sombra(sx + 7, 166, 7);
  const sost = t >= AGARRA && t < EMPUJA + 0.2 ? [cx + 4, 151] : t < AGARRA ? [sx + 17, 153] : undefined;
  const s = R.actor(EL.sam, sx, 166, t, { dir: 1, anda: t < AGARRA - 0.1, sostiene: sost, enfado: true });
  if (t < AGARRA || t >= EMPUJA + 0.2) { const mx = t < AGARRA ? s.mano[0] + 3 : sx + 2, my = t < AGARRA ? s.mano[1] - 1 : 152; PIEZAS_DO.escudo(R, mx, my, { r: 7, ancho: t < AGARRA ? 0.55 : 0.4 }); }
  else { const [mx, my] = s.mano; R.pset(mx + 2, my - 1, hex('#2a4fa8')); }
  if (em > 0 && em < 1) { for (let k = 0; k < 3; k++) { R.rect(cx - 10 - k * 3, 146 + k * 5, cx - 2 - k * 3, 146 + k * 5, hex('#f2eee2')); R.disco(cx + 3 - k * 6, 165, Math.round(3 * (1 - em)) + 1, hex('#e8dcc0')); } }
  if (t > AGARRA && t < EMPUJA) for (const [a, b] of [[-3, -4], [3, -5]]) R.pset(cx + 7 + a, 136 + b + Math.round(Math.sin(t * 20)), hex('#e84a4a'));
  if (t > EMPUJA && t < EMPUJA + 1.0) R.icono('!', cx + 6, 118, hex('#e84a4a'), K, 2);
  // Shang-Chi entra con los anillos encendidos
  const ue = tramo(t, ENTRA, ENTRA + 0.9), shx = Math.round(lerp(-18, 26, ease(ue)));
  if (ue > 0) { sombra(shx + 7, 166, 7); R.actor(EL.shangchi, shx, 166, t, { dir: 1, anda: ue < 1, sonrisa: ue >= 1 });
    const b = 0.5 + 0.5 * Math.sin(t * 9); for (const ax of [shx + 1, shx + 13]) luz(ax + 1, 158, 6, hex('#8ae8ff'), 0.4 + 0.4 * b, 5); }
};

// ═══ 6 · EL PATIO DEL MONASTERIO (2021): Shang-Chi entrena delante de la puerta roja; en «Ten Rings» los diez anillos
//     salen de sus antebrazos y le giran alrededor de la cintura; en «2021» levanta los brazos y los anillos suben y
//     forman un aro encima de su cabeza que late en «rings»; un novicio cruza al fondo y las palomas se espantan ═══
const OV = { encuadre: 'montana', camara: 'monasterio' };
const p6 = (t) => {
  V45.tibet(R, t, OV);
  const X = 150, SUELO = 150, SALEN = ⟨22.5⟩, SUBEN = ⟨24.22⟩, LATE = ⟨25.44⟩;
  const ua = tramo(t, SALEN, SALEN + 0.6), ub = tramo(t, SUBEN, SUBEN + 0.7), late = Math.max(0, 1 - Math.abs(t - LATE) / 0.4);
  const pos = (k) => { const a = k / 10 * Math.PI * 2 + t * 2.2;
    const h = [X + 7 + Math.cos(a) * 26 * ua, SUELO - 12 + Math.sin(a) * 7 * ua, Math.sin(a)];
    const v = [X + 7 + Math.cos(a) * 17, SUELO - 50 + Math.sin(a) * 17, 1];
    return [lerp(h[0], v[0], ease(ub)), lerp(h[1], v[1], ease(ub)), ub > 0.5 ? 1 : h[2]]; };
  // los de detrás, antes que él
  if (ua > 0) for (let k = 0; k < 10; k++) { const [x, y, z] = pos(k); if (z < 0) anilloLuz(x, y, 0.5); }
  const kata = t < SALEN ? Math.floor((t - S6) * 3) % 2 : 0;
  sombra(X + 7, SUELO, 8);
  R.actor(EL.shangchi, X, SUELO, t, { dir: kata ? -1 : 1, brazos: ub > 0.2, dedo: t < SALEN && kata === 0, salto: t > SALEN - 0.25 && t < SALEN + 0.1 ? 2 : 0, sonrisa: ub > 0.8 });
  if (ub > 0) luz(X + 7, SUELO - 50, 28, hex('#8ae8ff'), (0.25 + 0.5 * late) * ub);
  if (ua > 0) for (let k = 0; k < 10; k++) { const [x, y, z] = pos(k); if (z >= 0) anilloLuz(x, y, Math.min(1, 0.55 + 0.45 * late + (ub > 0 ? 0.2 : 0))); }
  if (ub > 0.9) aros(X + 7, SUELO - 50, ((t - SUBEN) * 0.8) % 1, 20, 46, hex('#bff8ff'), 1);
  // las palomas del suelo que se espantan cuando salen los anillos
  for (let k = 0; k < 3; k++) { const px = 222 + k * 14, u = tramo(t, SALEN + k * 0.12, SALEN + 1.4 + k * 0.12);
    if (u >= 1) continue; const x = Math.round(px + u * 60), y = Math.round(146 - u * 90 - Math.sin(u * 3) * 6);
    if (u === 0) { R.rect(x, y - 3, x + 4, y, hex('#8a8e9a')); R.rect(x + 4, y - 4, x + 5, y - 3, hex('#6a6e7a')); R.pset(x + 6, y - 3, hex('#e8a040')); R.pset(x + 1, y + 1, hex('#c8605a')); }
    else pajaro(x, y, t, k, hex('#5a5e6a')); }
  V45.tibetDelante(R, t, OV);
};

// ═══ 7 · LA SEÑAL (2021): la Tierra desde el espacio; donde están los anillos, un aro de diez luces que late y manda
//     pulsos como un faro en «signal» y «beacon»; los pulsos cruzan el espacio y en «nobody knowing» salen tres «?»; en
//     «calling» el último pulso llega a la otra Tierra, la del «?», que se enciende ═══
const OS = { encuadre: 'espacio', camara: 'general', numeros: [616, '?'], foco: 0, giro: 0.6 };
const PULSOS = [⟨26.6⟩, ⟨27.64⟩, ⟨28.64⟩, ⟨29.44⟩, ⟨30.28⟩];
const p7 = (t) => {
  const g = D19.cosmos(R, t, OS);
  const P0 = g.planetas[0], P1 = g.planetas[1] || { x: 212, y: 82, r: 16 };
  const bx = Math.round(P0.x + P0.r * 0.42), by = Math.round(P0.y - P0.r * 0.34);
  for (const [k, tp] of PULSOS.entries()) { const u = (t - tp) / 2.4; if (u < 0 || u > 1) continue; const r = 10 + u * 190;
    const m = Math.round(r * 4); for (let a = 0; a < m; a++) { if ((a >> 1) % 2) continue; const p = a / m * Math.PI * 2, x = Math.round(bx + Math.cos(p) * r), y = Math.round(by + Math.sin(p) * r * 0.8);
      if (x < 0 || x > 319 || y < 16 || y > 179) continue; if (x > 276 && y < 46) continue; R.pset(x, y, mez(hex('#bff8ff'), hex('#2a6ab0'), u)); } }
  let late = 0; for (const tp of PULSOS) late = Math.max(late, 1 - Math.abs(t - tp) / 0.3);
  luz(bx, by, 20, hex('#8ae8ff'), 0.35 + 0.45 * late);
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + t * 0.8; anilloLuz(bx + Math.cos(a) * 11, by + Math.sin(a) * 9, Math.min(1, 0.45 + late + (Math.floor(t * 6) % 10 === k ? 0.4 : 0)), 0.7); }
  // los «?»: nadie sabe a quién llaman
  for (const [k, [qx, qy]] of [[60, 34], [250, 140], [176, 152]].entries()) { const u = tramo(t, ⟨28.64⟩ + k * 0.3, ⟨28.9⟩ + k * 0.3); if (u <= 0) continue; R.icono('?', qx, qy - Math.round((1 - u) * 6), mez(hex('#5a6a8a'), hex('#e8ecf8'), u), K, 2); }
  const lleg = tramo(t, ⟨30.28⟩ - 0.1, ⟨30.28⟩ + 0.5); if (lleg > 0) { luz(P1.x, P1.y, P1.r + 12, hex('#bff8ff'), 0.6 * Math.sin(lleg * Math.PI) + 0.15); aros(P1.x, P1.y, ((t - ⟨30.28⟩) * 0.9) % 1, P1.r + 2, P1.r + 18, hex('#bff8ff'), 1); }
};

// ═══ 8 · EL REINO CUÁNTICO (2023): Scott y Cassie corren por la plaza de cristal hacia la puerta de luz; en «Ant-Man»
//     Scott señala la puerta y en «got out» salta dentro con un fogonazo; Cassie salta detrás ═══
const OQ = { encuadre: 'cuantico', camara: 'ciudad' };
const p8 = (t) => {
  const g = D19.cosmos(R, t, OQ);
  const [px0, py0, px1, py1] = g.puerta || [146, 104, 174, 152], pc = Math.round((px0 + px1) / 2), suelo = py1;
  const SALTA1 = ⟨33.51⟩, SALTA2 = ⟨33.9⟩;
  const cerca = tramo(t, S8, SALTA1);
  luz(pc, (py0 + py1) / 2, 30, hex('#ffd0f8'), 0.2 + 0.35 * cerca);
  const corre = (def, x0, ta, k) => { const u = tramo(t, S8, ta - 0.25), x = Math.round(lerp(x0, pc - 8, ease(u))), salto = tramo(t, ta - 0.25, ta);
    if (t >= ta) { const f = tramo(t, ta, ta + 0.5); if (f < 1) { luz(pc, (py0 + py1) / 2, 26, hex('#ffffff'), 0.8 * (1 - f)); aros(pc, (py0 + py1) / 2, f, 6, 30, hex('#fff0ff'), 2); } return; }
    sombra(x + 7, suelo, 7);
    R.actor(def, x, suelo - Math.round(Math.sin(salto * Math.PI) * 10), t, { dir: 1, anda: u < 1 && salto === 0, dedo: k === 0 && t > ⟨32.5⟩ && t < SALTA1 - 0.4, sonrisa: k === 1 });
    if (u < 1) for (let i = 1; i <= 3; i++) R.pset(x - i * 3, suelo - 4 - i, hex('#f8d8ff')); };
  corre(EL.cassieQE, 8, SALTA2, 1);
  corre(EL.antman, 40, SALTA1, 0);
};
// ═══ 9 · EL GARAJE-LABORATORIO (2023): la plataforma se enciende; en «Hope» aparece un puntito rojo en el centro y
//     Scott crece de golpe; en «Cassie» crece ella a su lado, con su traje; en «her own suit» Cassie levanta los brazos
//     y Scott la señala, orgulloso ═══
const OL = { encuadre: 'laboratorio', camara: 'general', relojes: [2021, 2022, 2023] };
const p9 = (t) => {
  const CRECE1 = ⟨36.35⟩, CRECE2 = ⟨37.43⟩, TRAJE = ⟨39.31⟩;
  const viaje = Math.min(tramo(t, S9, S9 + 0.4), 1 - tramo(t, ⟨38.0⟩, ⟨38.8⟩));
  const g = D19.lago(R, t, { ...OL, viaje });
  const suelo = 143;
  const aparece = (def, x, tc, op) => {
    const pre = tramo(t, tc - 0.5, tc - 0.45);
    if (t < tc) { if (pre > 0) { const yy = suelo; R.rect(x + 6, yy - 3, x + 8, yy, K); R.pset(x + 7, yy - 2, hex('#c8303a')); R.pset(x + 7, yy - 3, hex('#c8ccd8')); destello(x + 7, yy - 6, 1 + Math.round(Math.sin(t * 20)), hex('#fff0f0')); } return; }
    const f = tramo(t, tc, tc + 0.45);
    if (f < 1) { luz(x + 7, suelo - 12, 22, hex('#ffffff'), 0.6 * (1 - f)); aros(x + 7, suelo - 12, f, 4, 26, hex('#fff6f0'), 2); }
    sombra(x + 7, suelo, 7);
    R.actor(def, x, suelo - (f < 0.3 ? 2 : 0), t, op);
  };
  aparece(EL.antman, 140, CRECE1, { dir: 1, dedo: t > TRAJE - 0.1 });
  aparece(EL.cassieQE, 168, CRECE2, { dir: -1, sorpresa: t < CRECE2 + 0.6, sonrisa: t > CRECE2 + 0.6, brazos: t > TRAJE, salto: t > TRAJE && t < TRAJE + 0.4 ? 3 : 0 });
  if (t > TRAJE) for (let k = 0; k < 3; k++) { const u = ((t - TRAJE) * 1.2 + k * 0.33) % 1; destello(176 + Math.cos(k * 2.1) * 16, 112 - u * 10 + k * 4, Math.round(2 * Math.sin(u * Math.PI)) + 1, hex('#ffd8f0')); }
  D19.lagoDelante(R, t, OL);
};

// ═══ 10 · EL CINE (2026, el tráiler final): en la pantalla, un cielo de tormenta verde sobre un castillo; en «a shot of
//     Cassie», Cassie con su traje levanta los puños delante de la ciudad; en «comes» corte a negro: una flecha morada
//     cruza la pantalla y deja ver la silueta de una arquera; el público se asusta ═══
const pantalla = (R, t, [x0, y0, x1, y1]) => {
  const CASSIE = ⟨42.62⟩, CORTE = ⟨43.73⟩;
  R.recorte([x0, y0, x1, y1]);
  const w = x1 - x0, h = y1 - y0;
  if (t < CASSIE) {
    for (let y = y0; y <= y1; y++) { const v = (y - y0) / h; for (let x = x0; x <= x1; x++) R.pset(x, y, dz(x, y, v) ? hex('#2a3a2a') : hex('#16201c')); }
    for (let k = 0; k < 5; k++) { const cx = x0 + ((k * 61 + t * 12) % (w + 60)) - 30; for (let i = -18; i <= 18; i++) for (let j = -4; j <= 4; j++) if (i * i / 324 + j * j / 16 < 1) R.pset(Math.round(cx + i), y0 + 14 + k * 6 + j, dz(i, j, 0.5) ? hex('#3a4a3a') : hex('#2a3a30')); }
    const rayo = Math.floor(t * 3) % 4 === 0;
    if (rayo) { let x = x0 + 150, y = y0; for (let s = 0; s < 14; s++) { const nx = x + Math.round(Math.sin(s * 2.3 + t) * 5), ny = y + 5; R.linea(x, y, nx, ny, hex('#bfffc0')); R.linea(x + 1, y, nx + 1, ny, hex('#6ae87a')); x = nx; y = ny; } }
    const base = y1 - 6;
    R.poligono([[x0 + 60, y1], [x0 + 60, base - 30], [x0 + 70, base - 40], [x0 + 80, base - 30], [x0 + 80, base - 22], [x0 + 110, base - 22], [x0 + 110, base - 52], [x0 + 118, base - 62], [x0 + 126, base - 52], [x0 + 126, base - 22], [x0 + 156, base - 22], [x0 + 156, base - 34], [x0 + 166, base - 42], [x0 + 176, base - 34], [x0 + 176, y1]], hex('#0a0e0c'));
    for (const [wx, wy] of [[x0 + 116, base - 44], [x0 + 68, base - 26], [x0 + 166, base - 30]]) R.pset(wx, wy, hex('#6ae87a'));
    if (rayo) for (let y = y0; y <= y1; y += 2) for (let x = x0 + (y % 4); x <= x1; x += 4) R.pset(x, y, hex('#3a5a3a'));
  } else if (t < CORTE) {
    for (let y = y0; y <= y1; y++) { const v = (y - y0) / h; for (let x = x0; x <= x1; x++) R.pset(x, y, dz(x, y, v) ? hex('#e8907a') : hex('#8a6aa8')); }
    for (let k = 0; k < 14; k++) { const bx = x0 + k * 16, bh = 20 + Math.round(H(k, 5) * 34); R.rect(bx, y1 - bh, bx + 13, y1, hex('#3a2a4a')); for (let yy = y1 - bh + 3; yy < y1; yy += 4) for (let xx = bx + 2; xx < bx + 12; xx += 3) if (H(xx, yy) > 0.5) R.pset(xx, yy, hex('#f8d88a')); }
    const sube = tramo(t, CASSIE + 0.2, CASSIE + 0.5);
    AT.escalado(R, () => R.actor(EL.cassieQE, 5, 34, t, { dir: 1, brazos: sube > 0.5, sonrisa: true, quieto: true }), 26, 36, x0 + w / 2 - 26, y1 - 72 - Math.round(sube * 3), 2);
  } else {
    R.rect(x0, y0, x1, y1, hex('#0c0814'));
    const u = tramo(t, CORTE + 0.08, CORTE + 0.4), fx = Math.round(lerp(x0 - 10, x1 + 30, u)), fy = y0 + 52;
    for (let x = x0; x < Math.min(fx, x1); x++) if (x % 2 === 0) R.pset(x, fy + (x % 4 === 0 ? 0 : 1), mez(hex('#3a1a5a'), hex('#b87ae8'), (x - x0) / w));
    if (u < 1) flecha(fx, fy, 0, 16);
    const sil = tramo(t, CORTE + 0.3, CORTE + 0.6);
    if (sil > 0) { luz(x0 + w / 2, y0 + h / 2, 70, hex('#8a4ac8'), 0.5 * sil, 40);
      const cx = x0 + w / 2, by = y1;
      R.disco(cx, by - 54, 9, hex('#140c1c')); R.poligono([[cx - 10, by - 56], [cx - 12, by - 34], [cx - 6, by - 40], [cx, by - 64]], hex('#140c1c'));
      R.poligono([[cx - 14, by], [cx - 12, by - 40], [cx + 12, by - 40], [cx + 14, by]], hex('#140c1c'));
      for (let j = -24; j <= 24; j++) R.pset(Math.round(cx + 24 - Math.abs(j) * 0.25), by - 40 + j, hex('#8a4ac8'));
      R.linea(cx + 18, by - 64, cx + 18, by - 16, hex('#d8d0e8')); }
  }
  R.recorte(null);
};
const p10 = (t) => {
  const o = { encuadre: 'cine', camara: 'pantalla', pantalla, publico: t > ⟨43.78⟩ ? 'susto' : 'normal' };
  D19.hoy(R, t, o); D19.hoyDelante(R, t, o);
};

// ═══ 11 · LA AZOTEA AL ATARDECER (2023): Kate mira el sol de espaldas a nosotros; en «a face we hadn't seen» se vuelve;
//     en «Kate Bishop» tensa el arco y suelta: la flecha morada cruza la azotea y se clava en la diana colgada del
//     depósito de agua; las palomas del pretil echan a volar ═══
const ON = { encuadre: 'nyhoy', camara: 'general' };
const p11 = (t) => {
  T.mundo(R, t, ON);
  const GIRA = ⟨44.6⟩, TENSA = ⟨46.9⟩, SUELTA = ⟨47.55⟩;
  // la diana de papel colgada del depósito
  const DX = 258, DY = 116, tiembla = t > SUELTA + 0.25 && t < SUELTA + 0.8 ? Math.round(Math.sin(t * 40)) : 0;
  R.linea(DX - 6, DY - 12, DX, DY - 9, hex('#8a7a5a')); R.linea(DX + 6, DY - 12, DX, DY - 9, hex('#8a7a5a'));
  for (const [r, c] of [[9, K], [8, hex('#f2eee2')], [6, hex('#c8303a')], [4, hex('#f2eee2')], [2, hex('#c8303a')]]) R.disco(DX + tiembla, DY, r, c);
  const X = 118, y = 164;
  sombra(X + 7, y, 8);
  const k = R.actor(EL.kateQE, X, y, t, { dir: t < GIRA ? -1 : 1, arco: t > GIRA, sonrisa: t > SUELTA + 0.3, sorpresa: t > GIRA && t < GIRA + 0.5 });
  const yC = y - 12;
  if (t > TENSA && t < SUELTA) { const tir = tramo(t, TENSA, TENSA + 0.3);
    R.linea(X + 16, yC - 2, X + 16 - Math.round(tir * 6), yC + 4, hex('#d8d0e8')); R.linea(X + 16, yC + 10, X + 16 - Math.round(tir * 6), yC + 4, hex('#d8d0e8'));
    flecha(X + 20, yC + 4, 0, 12 + Math.round(tir * 2)); }
  const vu = tramo(t, SUELTA, SUELTA + 0.25);
  if (vu > 0 && vu < 1) { const fx = lerp(X + 20, DX - 3, vu), fy = lerp(yC + 4, DY, vu); flecha(fx, fy, Math.atan2(DY - yC - 4, DX - X - 23), 12); for (let i = 1; i < 5; i++) R.pset(Math.round(fx - i * 8), Math.round(fy - (DY - yC - 4) / (DX - X) * i * 8), hex('#d8b8f8')); }
  if (vu >= 1) { flecha(DX - 1 + tiembla, DY, Math.atan2(DY - yC - 4, DX - X - 23), 10); if (t < SUELTA + 0.6) destello(DX, DY, 3, hex('#fff6c0')); }
  // palomas en el pretil que se espantan con la flecha
  for (let i = 0; i < 4; i++) { const px = 168 + i * 11, u = tramo(t, SUELTA + 0.05 + i * 0.08, SUELTA + 1.5 + i * 0.08);
    if (u >= 1) continue; const xx = Math.round(px + u * (40 + i * 10)), yy = Math.round(127 - u * 90);
    if (u === 0) { R.rect(xx, yy - 3, xx + 4, yy, hex('#8a8e9a')); R.rect(xx + 4, yy - 4, xx + 5, yy - 3, hex('#6a6e7a')); R.pset(xx + 6, yy - 3, hex('#e8a040')); R.pset(xx + (Math.sin(t * 3 + i) > 0.8 ? 5 : 4), yy - 5, hex('#6a6e7a')); }
    else pajaro(xx, yy, t, i, hex('#4a4e5a')); }
};

// ═══ 12 · EL CUARTO DE UNA FAN (2021): Kate de niña mira el póster de su arquero favorito (el morado de la diana); en
//     «idolizing Hawkeye» le salen corazones; dispara una flecha de ventosa que se pega en la diana del póster en «and
//     ended up»; en «apprentice» da un salto de alegría ═══
const OC = { encuadre: 'cuarto', camara: 'general' };
const poster = () => {   // el póster del arquero: diana y silueta tensando el arco, morado (sin letras)
  const x0 = 133, y0 = 21, x1 = 161, y1 = 65;
  R.rect(x0, y0, x1, y1, K); degradado(x0 + 1, y0 + 1, x1 - 1, y1 - 1, hx('#5a2888', '#6a3a9a', '#7a3ab0', '#8a4ac8'));
  for (const [r, c] of [[10, hex('#f2eee2')], [8, hex('#8a4ac8')], [6, hex('#f2eee2')], [4, hex('#8a4ac8')], [2, hex('#e8b830')]]) R.disco(147, 36, r, c);
  R.disco(141, 50, 3, K); R.rect(139, 53, 143, 63, K); R.linea(143, 55, 151, 52, K); R.linea(139, 55, 134, 52, K);
  for (let j = -7; j <= 7; j++) R.pset(Math.round(153 - Math.abs(j) * 0.3), 52 + j, hex('#e8b830')); R.linea(153, 45, 153, 59, hex('#f2eee2'));
  R.pset(x0 + 2, y0 + 2, hex('#c8303a')); R.pset(x1 - 2, y0 + 2, hex('#c8303a'));
};
const p12 = (t) => {
  D19.hoy(R, t, OC);
  poster();
  const DISPARA = ⟨50.65⟩, PEGA = ⟨50.93⟩, SALTA = ⟨52.03⟩;
  const X = 200, y = 166;
  // la flecha de ventosa: vuela de las manos de Kate a la diana del póster y se queda pegada, temblando
  const vu = tramo(t, DISPARA, PEGA), ang = Math.atan2(36 - (y - 14), 147 - X);
  if (vu > 0 && vu < 1) { const fx = lerp(X - 2, 149, vu), fy = lerp(y - 14, 37, vu) - Math.sin(vu * Math.PI) * 10; flecha(fx, fy, ang, 11); R.disco(Math.round(fx), Math.round(fy), 1, hex('#e84a4a')); }
  if (vu >= 1) { const tb = t < PEGA + 0.5 ? Math.round(Math.sin(t * 50)) : 0; flecha(150, 37 + tb, ang, 11); R.rect(148, 35 + tb, 150, 38 + tb, hex('#e84a4a')); }
  sombra(X + 7, y, 8);
  R.actor(EL.kateQE, X, y, t, { dir: -1, arco: t < DISPARA + 0.2 || t > PEGA + 0.4, sonrisa: t > ⟨49.81⟩, salto: t > SALTA && t < SALTA + 0.45 ? Math.round(Math.sin(tramo(t, SALTA, SALTA + 0.45) * Math.PI) * 8) : 0, brazos: t > SALTA && t < SALTA + 0.9 });
  // corazones que suben mientras mira el póster
  for (let k = 0; k < 4; k++) { const u = tramo(t, ⟨49.81⟩ + k * 0.22, ⟨50.9⟩ + k * 0.22); if (u <= 0 || u >= 1) continue; R.icono('corazon', Math.round(X + 2 - k * 3 + Math.sin(u * 6 + k) * 2), Math.round(y - 32 - u * 22), hex('#e84a8a'), K, 1); }
  if (t > SALTA && t < SALTA + 1.0) for (let k = 0; k < 4; k++) destello(X + 7 + Math.cos(k * 1.6 + t * 4) * 14, y - 30 + Math.sin(k * 1.6 + t * 4) * 6, 2, hex('#e8b830'));
  D19.hoyDelante(R, t, OC);
};
// ═══ 13 · EL RELLANO (2023): Kamala llega con sus puños de luz y llama dos veces a la puerta del 4 en «went» y
//     «looking»; Kate abre en «to form» y sale; en «a team of young heroes» Kamala levanta los puños y Kate sonríe ═══
const Z = { x0: 42, ini: S13, llega: ⟨53.98⟩, toc1: ⟨54.05⟩, toc2: ⟨54.75⟩, abre: ⟨55.3⟩, equipo: ⟨55.91⟩ };
const p13 = (t) => pasillo(t, Z, false);

const efectos = [[⟨0.3⟩, 'puerta'], [⟨1.62⟩, 'brillo'], [⟨6.4⟩, 'golpecito'], [⟨7.9⟩, 'brillo'], [⟨10.6⟩, 'whoosh'],
  [⟨14.1⟩, 'whoosh'], [⟨16.32⟩, 'pop'], [⟨17.82⟩, 'golpecito'], [⟨19.25⟩, 'whoosh'], [⟨20.9⟩, 'brillo'],
  [⟨22.55⟩, 'whoosh'], [⟨24.25⟩, 'brillo'], [⟨26.62⟩, 'bip'], [⟨27.66⟩, 'bip'], [⟨28.66⟩, 'pop'], [⟨33.53⟩, 'whoosh'],
  [⟨36.37⟩, 'pop'], [⟨37.45⟩, 'pop'], [⟨39.33⟩, 'brillo'], [⟨41.2⟩, 'trueno'], [⟨43.82⟩, 'whoosh'], [⟨44.0⟩, 'publico'],
  [⟨47.58⟩, 'whoosh'], [⟨47.82⟩, 'golpecito'], [⟨50.95⟩, 'pop'], [⟨52.05⟩, 'boing'], [⟨54.07⟩, 'toc'], [⟨54.77⟩, 'toc'],
  [⟨55.32⟩, 'puerta'], [⟨55.95⟩, 'brillo']];
const año = (t) => t < S4 ? 2025 : t < S6 ? 2026 : t < S8 ? 2021 : t < S10 ? 2023 : t < S11 ? 2026 : t < S12 ? 2023 : t < S13 ? 2021 : 2023;
T.rodar(E, R, [[0, p1], [S2, p2], [S3, p3], [S4, p4], [S5, p5], [S6, p6], [S7, p7], [S8, p8], [S9, p9], [S10, p10], [S11, p11], [S12, p12], [S13, p13]], { efectos, año });

'''

HORMIGA = r'''
const H2 = ⟨5.80⟩, H3 = ⟨10.54⟩, H4 = ⟨15.90⟩, H5 = ⟨21.84⟩, H6 = ⟨25.96⟩;

// ═══ 1 · PAUSA: el rellano (el último plano de qe-sam) congelado en gris azulado; Atom llega volando y aterriza a la
//     izquierda; en «notice this» señala; en «movies» aparece Ant-Man a color, en «shrinks» se encoge hasta un puntito y
//     en «strength» el puntito levanta unas pesas más grandes que él; Atom se ríe ═══
const ZS = { x0: 42, ini: 53.09, llega: 53.98, toc1: 54.05, toc2: 54.75, abre: 55.3, equipo: 55.91 };   // los mismos instantes del plano 13 de qe-sam
const TF = 57.816 - 1 / 30;   // su último fotograma, en el tiempo de qe-sam
const congelado = capaBuf(() => pasillo(TF, ZS, true));
const pesas = (x, y) => { R.rect(x - 15, y - 1, x + 15, y + 1, K); R.rect(x - 14, y, x + 14, y, hex('#c8ccd8'));
  for (const s of [-1, 1]) for (const [d, h] of [[11, 7], [14, 5]]) { R.rect(x + s * d - 2, y - h, x + s * d + 1, y + h, K); R.rect(x + s * d - 1, y - h + 1, x + s * d, y + h - 1, hex('#4a4e5a')); R.pset(x + s * d - 1, y - h + 1, hex('#8a8e9a')); } };
const h1 = (t) => {
  R.copiar(congelado());
  AT.pausa(R, tramo(t, 0.04, 0.34));
  const VE = ⟨1.22⟩, ENCOGE = ⟨2.66⟩, LEVANTA = ⟨3.98⟩;
  // Ant-Man, a color, en el suelo del rellano
  const X = 112, Y = 174;
  const ap = tramo(t, VE, VE + 0.3), en2 = tramo(t, ENCOGE, ENCOGE + 0.35);
  if (ap > 0 && en2 < 0.5) { sombra(X + 7, Y, 7); R.actor(EL.antman, X, Y, t, { dir: -1, brazos: t > ENCOGE - 0.4 }); if (ap < 1) aros(X + 7, Y - 12, ap, 4, 20, hex('#ffffff'), 1); }
  if (en2 > 0 && en2 < 1) { luz(X + 7, Y - 8, 16, hex('#fff0f0'), 0.6 * (1 - en2)); aros(X + 7, Y - 8, en2, 14, 2, hex('#ffe0e0'), 2); }
  if (en2 >= 0.5) { const lev = tramo(t, LEVANTA, LEVANTA + 0.4), py = Math.round(Y - 4 - lev * 9);
    luz(X + 7, Y - 10, 18, hex('#fff6d0'), 0.45, 14); sombra(X + 7, Y, 5);
    const mini = [[2, 0, 'k'], [3, 0, 'k'], [4, 0, 'k'], [1, 1, 'k'], [2, 1, 'z'], [3, 1, 'z'], [4, 1, 'z'], [5, 1, 'k'], [1, 2, 'k'], [2, 2, 'r'], [3, 2, 'z'], [4, 2, 'r'], [5, 2, 'k'], [1, 3, 'k'], [2, 3, 'z'], [3, 3, 'z'], [4, 3, 'z'], [5, 3, 'k'],
      [1, 4, 'k'], [2, 4, 'R'], [3, 4, 'R'], [4, 4, 'R'], [5, 4, 'k'], [1, 5, 'k'], [2, 5, 'R'], [3, 5, 'n'], [4, 5, 'R'], [5, 5, 'k'], [1, 6, 'k'], [2, 6, 'n'], [3, 6, 'k'], [4, 6, 'n'], [5, 6, 'k'], [1, 7, 'k'], [2, 7, 'k'], [4, 7, 'k'], [5, 7, 'k']];
    const MC = { k: K, z: hex('#c8ccd8'), r: hex('#e8303a'), R: hex('#c8303a'), n: hex('#2a2430') };
    for (const [i, j, c] of mini) R.pset(X + 4 + i, Y - 8 + j, MC[c]);
    if (lev > 0) { R.linea(X + 5, Y - 4, X + 2, py, K); R.linea(X + 9, Y - 4, X + 12, py, K); R.pset(X + 3, py + 1, hex('#c8303a')); R.pset(X + 11, py + 1, hex('#c8303a')); }
    pesas(X + 7, py);
    if (lev >= 1) { const u = ((t - LEVANTA) * 1.5) % 1; destello(X + 18, py - 8 - u * 4, 2, hex('#fff6c0')); }
    luz(X + 7, Y - 4, 7, hex('#ffffff'), 0.25); }
  // Atom: llega volando (luciérnaga) y aterriza a la izquierda
  if (t < 0.6) { const v = tramo(t, 0.05, 0.6); AT.luciernaga(R, lerp(300, 66, v), lerp(60, 128, v) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const cae = t < 0.78 ? (1 - tramo(t, 0.6, 0.78)) * 6 : 0;
  const pose = t < ⟨1.6⟩ ? 'senala' : t < LEVANTA ? 'senala' : t < ⟨4.6⟩ ? 'brazos' : 'senala';
  AT.atom(R, 62, 178 - cae, t, { s: 2, dir: 1, pose, cara: t > LEVANTA ? 'sonrisa' : t > ENCOGE ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 2 · EL ESTUDIO DE GALILEO (1638): Galileo escribe con la pluma en la mesa; en «Galileo» levanta la cabeza, en
//     «realized» se le enciende la idea («!») y en «1638» sube del libro el número del año; Atom, a la derecha, se
//     encoge de hombros en «trick» y señala a Galileo ═══
const OG = { encuadre: 'galileo', camara: 'general', lamina: true };
const h2 = (t) => {
  T.pausas(R, t, OG);
  const LEVANTA = ⟨8.24⟩, IDEA = ⟨8.82⟩, AÑO = ⟨9.44⟩;
  const X = 106, escribe = t < LEVANTA;
  const g = R.actor(EL.galileoQE, X, 156, t, { dir: t > IDEA + 0.4 ? 1 : 1, sostiene: escribe ? [X + 20, 128 + (Math.floor(t * 6) % 2)] : t < IDEA + 0.4 ? [X + 18, 116] : undefined, dedo: t > IDEA + 0.4, sorpresa: t > LEVANTA && t < IDEA, sonrisa: t > IDEA });
  // la pluma en la mano
  { const [mx, my] = escribe || t < IDEA + 0.4 ? g.mano : [X + 18, 116]; if (escribe || t < IDEA + 0.4) { R.linea(mx, my, mx + 4, my - 9, K); R.linea(mx + 1, my - 1, mx + 5, my - 10, hex('#f2eee2')); R.linea(mx + 2, my - 3, mx + 5, my - 8, hex('#d8d4c8')); } }
  if (escribe) for (let k = 0; k < 3; k++) R.pset(X + 22 + k * 2, 130, hex('#3a3046'));
  if (t > IDEA && t < IDEA + 1.2) R.icono('!', X + 5, 98, hex('#e8b830'), K, 2);
  const ua = tramo(t, AÑO, AÑO + 0.5);
  if (ua > 0) { const y = Math.round(lerp(126, 112, ease(ua))); luz(150, y - 8, 34, hex('#fff6c0'), 0.4 * ua); R.numero('1638', 150, y, { tam: 16, centro: true }); }
  AT.atom(R, 262, 156, t, { s: 2, dir: -1, pose: t < ⟨6.5⟩ ? 'piensa' : t < ⟨7.6⟩ ? 'brazos' : 'senala', cara: t > IDEA ? 'sonrisa' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, OG);
};

// ═══ 3 · LA MESA DE GALILEO, DE CERCA: Atom de pie sobre el tablero señala la lámina; en «a body changes size» el
//     cubo pequeño late y una flecha lo lleva al grande; en «weight» el grande se parte en ocho cubitos con su 8 rojo;
//     en «strength of its bones» su cara se parte en cuatro, con su 4 azul, y el hueso grueso se enciende ═══
const OGM = { encuadre: 'galileo', camara: 'mesa', lamina: true };
const h3 = (t) => {
  T.pausas(R, t, OGM);
  const CAMBIA = ⟨11.18⟩, PESO = ⟨12.38⟩, HUESOS = ⟨14.38⟩;
  const u1 = tramo(t, CAMBIA, CAMBIA + 0.6);
  if (u1 > 0) { luz(139, 54, 16, hex('#fff6c0'), 0.4 * Math.sin(Math.min(1, u1 * 2) * Math.PI));
    const ax = Math.round(lerp(150, 164, u1)); R.linea(150, 46, ax, 40, hex('#c8303a')); if (u1 >= 1) { R.linea(160, 38, 164, 40, hex('#c8303a')); R.linea(162, 44, 164, 40, hex('#c8303a')); } }
  const u2 = tramo(t, PESO, PESO + 0.5);
  if (u2 > 0) { // el cubo grande (cara 168–192, 34–58; fondo 11) en ocho
    const c = hex('#c8303a'); R.linea(180, 34, 180, 58, c); R.linea(168, 46, 192, 46, c); R.linea(174, 28, 198, 28, c); R.linea(186, 28, 180, 34, c); R.linea(197, 40, 197, 63, c); R.linea(192, 46, 197, 40, c);
    if (u2 > 0.4) R.numero('8', 214, 44, { tam: 16, centro: true }); R.numero('1', 124, 50, { centro: true }); }
  const u3 = tramo(t, HUESOS, HUESOS + 0.5);
  if (u3 > 0) { for (let y = 35; y <= 57; y += 2) for (let x = 169; x <= 191; x += 2) if ((x + y) % 4 === 0) R.pset(x, y, hex('#5a9ad8'));
    R.linea(180, 34, 180, 58, hex('#2a6ab0')); R.linea(168, 46, 192, 46, hex('#2a6ab0'));
    if (u3 > 0.4) { luz(206, 78, 30, hex('#8ae8ff'), 0.35, 8); R.numero('4', 236, 70, { tam: 16, centro: true, rampa: undefined }); } }
  AT.atom(R, 54, 162, t, { s: 2, dir: 1, pose: t < CAMBIA ? 'quieto' : 'senala', cara: t > HUESOS ? 'sorpresa' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, OGM);
};

// ═══ 4 · LA MACETA EN CORTE, SOBRE LA MESA: una hormiga cruza el tablero con un terrón de azúcar más grande que ella; en
//     «the smaller you are» Atom intenta levantar el suyo, que es de su tamaño, y apenas lo despega (tiembla, gota de
//     sudor); en «for your size» lo deja caer de golpe y mira a la hormiga, que pasa tan tranquila ═══
const OF = { encuadre: 'estudio', camara: 'maceta' };
const azucar = (x, y, l) => { x = Math.round(x); y = Math.round(y); const d = Math.max(2, Math.round(l * 0.35));
  R.poligono([[x, y - l], [x + l, y - l], [x + l + d, y - l - d], [x + d, y - l - d]], hex('#ffffff'));
  R.poligono([[x + l, y - l], [x + l + d, y - l - d], [x + l + d, y - d], [x + l, y]], hex('#c8d0dc'));
  R.rect(x, y - l, x + l, y, hex('#eef2f8')); for (let k = 0; k < l; k += 3) R.pset(x + 1 + (k * 7) % Math.max(1, l - 1), y - l + 1 + k, hex('#d0d8e4'));
  R.linea(x, y, x + l, y, K); R.linea(x, y - l, x, y, K); R.linea(x + l, y, x + l + d, y - d, K); R.linea(x + l + d, y - d, x + l + d, y - l - d, K); R.linea(x + d, y - l - d, x + l + d, y - l - d, K); R.linea(x, y - l, x + d, y - l - d, K); };
const hormiga = (x, y, t, k = 0, s = 1) => { x = Math.round(x); y = Math.round(y); const p = Math.floor(t * 10 + k) % 2, P = (i, j, c) => R.rect(x + i * s, y + j * s, x + i * s + s - 1, y + j * s + s - 1, c);
  for (let i = -1; i <= 9; i++) for (let j = -5; j <= 0; j++) if ((i >= 0 && i <= 2 && j >= -3 && j <= -1) || (i >= 3 && i <= 4 && j >= -3 && j <= -2) || (i >= 5 && i <= 7 && j >= -4 && j <= -2)) { P(i, j - 1, K); P(i, j + 1, K); P(i - 1, j, K); P(i + 1, j, K); }
  for (let i = 0; i <= 2; i++) for (let j = -3; j <= -1; j++) P(i, j, hex('#6a2414')); for (let i = 3; i <= 4; i++) for (let j = -3; j <= -2; j++) P(i, j, hex('#8a3418')); for (let i = 5; i <= 7; i++) for (let j = -4; j <= -2; j++) P(i, j, hex('#6a2414'));
  P(1, -3, hex('#a85a3a')); P(6, -4, hex('#a85a3a')); P(7, -3, hex('#f2eee2'));
  for (const lx of [1, 3, 5]) { P(lx + (p ? 1 : -1) * (lx === 3 ? -1 : 1), 0, K); P(lx, -1, K); }
  P(8, -5, K); P(9, -6, K); };
const h4 = (t) => {
  CF.hoy(R, t, OF);
  // la hormiga con su terrón, por el borde de la mesa
  const hx0 = Math.round(lerp(-12, 190, tramo(t, H4, H5)));
  azucar(hx0 + 1, 158, 15); hormiga(hx0, 170, t, 0, 2);
  // Atom y su terrón, de su tamaño
  const PRUEBA = ⟨18.62⟩, SUELTA = ⟨20.3⟩;
  const tira = t > PRUEBA && t < SUELTA, sube = tira ? Math.max(0, Math.round(Math.sin((t - PRUEBA) * 2.4) * 2)) : 0, cae = tramo(t, SUELTA, SUELTA + 0.15);
  const a = AT.atom(R, 262, 172, t, { s: 2, dir: -1, pose: tira ? 'sostiene' : t > SUELTA + 0.3 ? 'senala' : 'quieto', cara: tira ? 'sorpresa' : t > SUELTA + 0.3 ? 'sonrisa' : 'normal', habla: voz(t) });
  const bx = 196, by = 172 - (tira ? 6 + sube + Math.round(Math.sin(t * 40)) : cae < 1 ? 6 - Math.round(cae * 6) : 0);
  azucar(bx, by, 34);
  if (tira) { R.disco(Math.round(a.centro[0]) - 14, Math.round(a.centro[1]) - 14, 2, hex('#8ad8ff')); R.pset(Math.round(a.centro[0]) - 14, Math.round(a.centro[1]) - 17, hex('#8ad8ff')); }
  if (cae >= 1 && t < SUELTA + 0.5) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) R.pset(bx + 20 + s * (22 + k * 3), 171 - k, hex('#f2eee2'));
  CF.hoyDelante(R, t, OF);
};

// ═══ 5 · LA CORTADORA DE HOJAS, DE CERCA: anda con su trozo de hoja enorme; en «nearly nine times its own weight» a su
//     lado se apilan nueve hormiguitas, una a una, y sale el 9; Atom las cuenta con el dedo ═══
const OHC = { encuadre: 'sendero', camara: 'hormiga' };
const h5 = (t) => {
  T.pausas(R, t, OHC);
  const T0 = ⟨23.1⟩, NUEVE = ⟨23.96⟩;
  const n = Math.min(9, Math.floor(tramo(t, T0, NUEVE) * 9 + (t >= NUEVE ? 9 : 0)));
  for (let k = 0; k < n; k++) { const y = 166 - k * 10; R.rect(190, y - 9, 214, y, K); R.rect(191, y - 8, 213, y - 1, hex('#e8d8a8')); R.rect(191, y - 8, 213, y - 8, hex('#fff4d0')); hormiga(193, y - 2, 0, k, 2); }
  if (t >= NUEVE) { const u = tramo(t, NUEVE, NUEVE + 0.3); luz(234, 90, 20, hex('#fff6c0'), 0.4 * u); R.icono('X', 220, 84, hex('#f2eee2'), K, 2); R.numero('9', 244, 98, { tam: 16, centro: true }); }
  AT.atom(R, 272, 168, t, { s: 2, dir: -1, pose: t > T0 && t < NUEVE + 0.4 ? (Math.floor(t * 4) % 2 ? 'senala' : 'quieto') : t > ⟨25.0⟩ ? 'brazos' : 'senala', cara: t > NUEVE ? 'sorpresa' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, OHC);
};

// ═══ 6 · GAG DE LA VACA (el sendero, con la vaca de cerca): Atom, del tamaño de una hormiga, empuja el morro de la vaca
//     para levantarla («hauling a cow»), tiembla y suda; la vaca mastica tan tranquila y en «on your back» saca la lengua,
//     lo recoge y lo levanta a él ═══
const h6 = (t) => {
  const LENGUA = ⟨29.0⟩;
  const L = tramo(t, LENGUA, LENGUA + 0.5);
  const g = T.pausas(R, t, { encuadre: 'sendero', camara: 'general', vaca: 'cerca', lengua: L });
  const ux = tramo(t, H6, ⟨27.0⟩), x0 = Math.round(lerp(118, 180, ease(ux))), empuja = t > ⟨27.0⟩ && t < LENGUA;
  let x = x0, y = 160;
  if (L > 0 && g.lenguaPunta) { const v = ease(tramo(t, LENGUA + 0.15, LENGUA + 0.5)); x = Math.round(lerp(x0, g.lenguaPunta[0], v)); y = Math.round(lerp(160, g.lenguaPunta[1], v)); }
  AT.atom(R, x + (empuja ? Math.round(Math.sin(t * 40)) : 0), y, t, { dir: 1, pose: empuja ? 'brazos' : L > 0 ? 'brazos' : 'camina', cara: L > 0 ? 'sorpresa' : 'normal' });
  if (empuja) { R.pset(x - 5, y - 18, hex('#8ad8ff')); R.pset(x - 6, y - 17, hex('#8ad8ff')); if (Math.floor(t * 3) % 2) R.icono('!', x + 6, y - 32, hex('#e84a4a'), K, 1); }
  T.pausasDelante(R, t, { encuadre: 'sendero', camara: 'general', vaca: 'cerca', lengua: L });
};

const efectos = [[0.06, 'tapestop'], [⟨1.76⟩, 'pop'], [⟨2.7⟩, 'boing'], [⟨4.0⟩, 'golpecito'], [⟨6.0⟩, 'lapiz'], [⟨8.85⟩, 'brillo'],
  [⟨9.5⟩, 'papel'], [⟨11.2⟩, 'pop'], [⟨12.4⟩, 'pop'], [⟨14.4⟩, 'pop'], [⟨20.32⟩, 'golpecito'], [⟨23.98⟩, 'brillo'], [⟨27.1⟩, 'masca'], [⟨29.05⟩, 'boing']];
T.rodar(E, R, [[0, h1], [H2, h2], [H3, h3], [H4, h4], [H5, h5], [H6, h6]], { efectos, año: (t) => (t < H2 ? 2023 : 2026) });

'''

E = {}
E['qe-sam'] = ('Sam, Shang-Chi, Ant-Man, Kate y Kamala', '''// QE-SAM (frases 9–10): dónde dejamos a Sam, Shang-Chi, Ant-Man, Kate y Kamala. Trece planos:
// 1. el despacho (2025): entra Sam y en «Sam Wilson» levanta el escudo, que destella;  2. la torre: deja el escudo en la
// mesa en «Captain America» y en «back together» se encienden los hologramas de Steve, Thor, Ant-Man y Shang-Chi;
// 3. el cielo sobre el río: Sam vuela y en «Joaquin Torres» se le une Torres, que da una vuelta en «new Falcon»;
// 4. la mansión X (2026): aterrizan en «shows up» junto a una nube de pelea que se deshace en «X-Men's Mansion»;
// 5. la escalinata: Sam agarra a Cíclope del cuello del traje en «grabbing», lo empuja en «neck»; entra Shang-Chi;
// 6. el patio del monasterio (2021): los diez anillos salen en «Ten Rings» y suben en aro en «2021»;  7. el espacio:
// los anillos mandan pulsos como un faro en «signal» y «beacon»; «?» en «nobody knowing»;  8. el reino cuántico (2023):
// Scott y Cassie saltan a la puerta de luz en «got out»;  9. el garaje: crecen de golpe en «Hope» y «Cassie»; Cassie
// luce su traje en «own suit»;  10. el cine (2026): en la pantalla, Cassie en «a shot of Cassie» y una flecha morada en
// «comes»;  11. la azotea (2023): Kate se vuelve en «a face» y dispara en «Kate Bishop»;  12. el cuarto de una fan
// (2021): corazones en «idolizing Hawkeye», la flecha de ventosa al póster y el salto en «apprentice»;  13. el rellano
// (2023): Kamala llama en «went» y «looking», Kate abre en «to form» y celebran en «young heroes».''',
    IMPORTS + W('qe-sam', COMUN + PASILLO + SAM))
E['qe-hormiga'] = ('La fuerza de las hormigas', '''// QE-HORMIGA (frase 11), PAUSA «fíjate»: lo pequeño es más fuerte para su tamaño (Galileo, 1638). Seis planos:
// 1. el rellano de qe-sam congelado en gris azulado: Atom llega, Ant-Man se encoge en «shrinks» y levanta pesas en
// «strength»;  2. el estudio de Galileo: en «realized» la idea y en «1638» el año sube del libro;  3. la mesa: la
// lámina de los cubos: el grande en ocho en «weight» y su cara en cuatro en «bones»;  4. la maceta en corte: la hormiga
// lleva su terrón y Atom no puede con el suyo en «smaller» y lo suelta en «size»;  5. la cortadora de cerca: se apilan
// nueve hormigas y sale el 9 en «nine»;  6. GAG: Atom empuja el morro de la vaca en «hauling a cow» y la vaca lo
// levanta con la lengua en «on your back».''',
    IMPORTS + W('qe-hormiga', COMUN + PASILLO + HORMIGA))
