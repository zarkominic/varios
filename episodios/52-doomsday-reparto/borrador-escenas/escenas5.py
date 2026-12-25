import json
import os
import re

# Borrador de escenas del ep52, grupo 5: qe-fantasticos (los 4 Fantásticos, frases 16–17) y qe-invisible (la PAUSA de
# la capa de Duke, frase 18). Los instantes se escriben ⟨s⟩ (segundos de la escena, de la voz inglesa, sacados de
# linea.json) y se pasan a en('marca', fracción). Además de qe-comun.js usa del 19 (do-comun.js) el espacio (cosmos),
# el cine (hoy) y el confeti. Fondos locales: la valla de la granja (qe-fantasticos 5), la cocina de 828
# (qe-fantasticos 11), el banco de los anillos (qe-invisible 2) y el analizador (qe-invisible 4).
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
'''

COMUN = r'''
const AT = T.AT, K = hex('#1a1424'), QE = T.QE;
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;   // trama ordenada
const mez = (c1, c2, a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const hx = (...a) => a.map(hex);
const ease = (u) => u * u * (3 - 2 * u);
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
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
// un destello de cuatro puntas
const destello = (x, y, r, c, c2 = hex('#ffffff')) => { x = Math.round(x); y = Math.round(y); for (let k = -r; k <= r; k++) { R.pset(x + k, y, Math.abs(k) < r / 2 ? c2 : c); R.pset(x, y + k, Math.abs(k) < r / 2 ? c2 : c); } if (r > 3) { R.pset(x - 1, y - 1, c); R.pset(x + 1, y + 1, c); R.pset(x + 1, y - 1, c); R.pset(x - 1, y + 1, c); } };
// aros punteados que se abren desde (x, y): u 0–1
const aros = (x, y, u, r0, r1, col, n = 2, ry = 0.9) => { for (let k = 0; k < n; k++) { const v = u - k * 0.18; if (v <= 0 || v >= 1) continue; const r = r0 + (r1 - r0) * v, m = Math.round(r * 6.3); for (let a = 0; a < m; a++) if ((a + k) % 2 === 0) { const p = a / m * Math.PI * 2; R.pset(Math.round(x + Math.cos(p) * r), Math.round(y + Math.sin(p) * r * ry), col); } } };
// un corazón de 7 × 6 (símbolo)
const corazon = (x, y, c = hex('#e8405a')) => { const F = ['.kk.kk.', 'kRRkRRk', 'kRRRRRk', '.kRRRk.', '..kRk..', '...k...']; R.dibujo(F, Math.round(x - 3), Math.round(y - 3), 1, { k: K, R: c }); R.pset(Math.round(x - 2), Math.round(y - 2), hex('#ffd0d8')); };
// la burbuja de un pensamiento: óvalo blanco con contorno y tres bolitas hacia (bx, by)
const burbuja = (x0, y0, x1, y1, bx, by) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
  for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) { const d = ((x - cx) / (rx + 1)) ** 2 + ((y - cy) / (ry + 1)) ** 2; if (d <= 1) R.pset(x, y, d > 0.84 ? K : hex('#f8f4ea')); }
  for (let k = 0; k < 3; k++) { const u = (k + 1) / 4, x = Math.round(cx + (bx - cx) * (0.55 + u * 0.45)), y = Math.round(y1 + (by - y1) * u); R.disco(x, y, 3 - k, K); R.disco(x, y, 2 - k, hex('#f8f4ea')); } };

// ── piezas propias ─────────────────────────────────────────────────────────────────────────────────────────────
// lo que se pinta aparte: en un búfer limpio (TMP) que luego se pega entero, con trama (a) o girado
const TMP = R.nuevo();
const aparte = (f) => { TMP.fill(0); const prev = R.usar(TMP); const r = f(); R.usar(prev); return r; };
// pega TMP: a (0–1) cuánto se ve (trama ordenada); mientras a < 1 el contorno titila en azul claro (lo invisible)
const pegarTMP = (a, t, x0 = 1, y0 = 1, x1 = 318, y1 = 178) => {
  const AZ = hex('#d8f4ff'), AZ2 = hex('#7ac8f0');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = TMP[y * 320 + x]; if (!c) continue;
    if (a >= 1 || dz(x, y, a)) { R.pset(x, y, c); continue; }
    const borde = !TMP[y * 320 + x - 1] || !TMP[y * 320 + x + 1] || !TMP[(y - 1) * 320 + x] || !TMP[(y + 1) * 320 + x];
    if (borde && H(x, y, Math.floor(t * 10)) < 0.7) R.pset(x, y, H(x, y, 3) < 0.5 ? AZ : AZ2); } };
// copia TMP girado ang alrededor de (cx, cy) y lo pone centrado en (X, Y)
const girarTMP = (cx, cy, r, ang, X, Y) => { const ca = Math.cos(ang), sa = Math.sin(ang);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const sx = Math.round(cx + i * ca + j * sa), sy = Math.round(cy - i * sa + j * ca);
    if (sx < 0 || sx > 319 || sy < 0 || sy > 179) continue; const c = TMP[sy * 320 + sx]; if (c) R.pset(Math.round(X + i), Math.round(Y + j), c); } };
// un personaje sentado en el suelo: se pinta aparte y se pega sin las piernas, con las piernas cruzadas de su color
const sentado = (def, x, suelo, t, o, pierna) => { aparte(() => R.actor(def, 100, 100, t, o));
  for (let y = 60; y <= 95; y++) for (let i = 0; i < 24; i++) { const c = TMP[y * 320 + 96 + i]; if (c) R.pset(x - 4 + i, suelo - 100 + y + 5, c); }
  R.rect(x + 1, suelo - 4, x + 14, suelo, K); R.rect(x + 2, suelo - 3, x + 13, suelo - 1, pierna); R.rect(x + 2, suelo - 3, x + 13, suelo - 3, mez(pierna, hex('#ffffff'), 0.3)); R.pset(x + 7, suelo - 2, K); R.rect(x + 1, suelo - 2, x + 2, suelo - 1, hex('#f6c290')); R.rect(x + 13, suelo - 2, x + 14, suelo - 1, hex('#f6c290')); };
// un perro pequeño de perfil (canela, pecho blanco): x centro del lomo; o.dir, o.salto, o.anda, o.lengua, o.cola (vel.)
const perro = (x, suelo, t, o = {}) => {
  const d = o.dir ?? 1, y = Math.round(suelo - (o.salto ?? 0)), M = hex('#c8843c'), MS = hex('#8a5424'), ML = hex('#e8b070'), B = hex('#f4ead8'), X = (i) => Math.round(x + i * d);
  const cola = Math.sin(t * (o.cola ?? 16)) > 0 ? 1 : 0;
  for (const [px, f] of [[-5, 0], [-3, 1], [3, 0], [5, 1]]) { const al = o.anda && ((Math.floor(t * 8) + f) & 1) ? 1 : 0; R.rect(X(px), y - 5 - al, X(px), y - 1 - al, K); R.pset(X(px) + d, y - 4 - al, MS); R.pset(X(px), y - al, K); }
  R.rect(Math.min(X(-7), X(7)), y - 10, Math.max(X(-7), X(7)), y - 4, K); R.rect(Math.min(X(-6), X(6)), y - 9, Math.max(X(-6), X(6)), y - 5, M);
  R.rect(Math.min(X(-6), X(5)), y - 9, Math.max(X(-6), X(5)), y - 9, ML); R.rect(Math.min(X(-5), X(4)), y - 5, Math.max(X(-5), X(4)), y - 5, MS);
  R.rect(Math.min(X(3), X(6)), y - 7, Math.max(X(3), X(6)), y - 5, B);
  R.linea(X(-7), y - 9, X(-10), y - 12 - cola * 2, K); R.linea(X(-8), y - 9, X(-10), y - 11 - cola * 2, M);
  const hx0 = X(9), hy = y - 12; R.disco(hx0, hy, 4, K); R.disco(hx0, hy, 3, M); R.pset(hx0 - d, hy - 2, ML); R.pset(hx0 + d, hy - 2, ML);
  R.rect(Math.min(hx0 + 2 * d, hx0 + 5 * d), hy, Math.max(hx0 + 2 * d, hx0 + 5 * d), hy + 2, K); R.rect(Math.min(hx0 + 2 * d, hx0 + 4 * d), hy + 1, Math.max(hx0 + 2 * d, hx0 + 4 * d), hy + 1, B); R.pset(hx0 + 5 * d, hy, K);
  R.pset(hx0 + d, hy - 1, K); R.rect(Math.min(hx0 - 3 * d, hx0 - d), hy - 4, Math.max(hx0 - 3 * d, hx0 - d), hy - 3, MS); R.pset(hx0 - 3 * d, hy - 2, MS);
  if (o.lengua) { R.pset(hx0 + 3 * d, hy + 3, hex('#e8607a')); R.pset(hx0 + 3 * d, hy + 4, hex('#c8405a')); } };
// la silueta de la capa verde, SENTADA Y DE ESPALDAS (sin cara): capucha, hombros anchos y la capa que se extiende por el
// suelo; la luz del pasillo (de delante de ella) le pone un filo claro arriba. x centro, suelo la base
const capaVerde = (x, suelo, t, o = {}) => {
  const G = hx('#081a0e', '#14402a', '#22643a', '#348a4a', '#7ae08a'), r = Math.sin(t * 1.7) > 0.4 ? 1 : 0, top = suelo - 32 + r, ola = (k) => Math.round(Math.sin(t * 2.2 + k) * 1);
  const P = [[x - 8, top + 12], [x + 8, top + 12], [x + 12, top + 18], [x + 15, suelo - 3 + ola(1)], [x + 17, suelo], [x - 17, suelo], [x - 15, suelo - 3 + ola(2)], [x - 12, top + 18]];
  R.poligono(P.map(([a, b]) => [a + (a < x ? -1 : 1), b + (b > top + 14 ? 1 : -1)]), K); R.poligono(P, G[2]);
  // sombra de la capa (abajo y a la izquierda, lejos de la luz) y los pliegues
  for (let y = top + 13; y <= suelo; y++) for (let xx = x - 17; xx <= x + 17; xx++) { if (R.pget(xx, y) !== G[2]) continue; const f = (y - top) / 32 * 0.5 + (x - xx) / 34; if (dz(xx, y, f)) R.pset(xx, y, G[1]); }
  for (const fx of [-9, -4, 2, 7]) for (let y = top + 16; y < suelo; y++) { const xx = Math.round(x + fx + (fx * (y - top - 16)) / 26 + Math.sin(y * 0.4 + fx + t) * 0.6); R.pset(xx, y, G[0]); R.pset(xx + 1, y, G[3]); }
  // la capucha (de espaldas: solo tela, sin cara), con su pico
  R.disco(x, top + 7, 8, K); R.disco(x, top + 7, 7, G[2]); R.poligono([[x - 4, top + 1], [x + 1, top - 4], [x + 4, top + 1]], K); R.poligono([[x - 3, top + 1], [x + 1, top - 3], [x + 3, top + 1]], G[2]);
  for (let y = top + 2; y < top + 14; y++) R.pset(x - 1 + (y % 5 === 0 ? 1 : 0), y, G[1]);
  for (let y = top + 1; y <= top + 12; y++) for (let xx = x - 7; xx < x; xx++) if (R.pget(xx, y) === G[2] && dz(xx, y, 0.5)) R.pset(xx, y, G[1]);
  // el filo de luz del pasillo (por la derecha): el borde derecho de cada fila
  for (let y = top - 4; y <= suelo; y++) { let m = -1; for (let xx = x + 18; xx >= x - 2; xx--) { const c = R.pget(xx, y); if (c === G[1] || c === G[2] || c === G[3]) { m = xx; break; } } if (m > 0) { R.pset(m, y, G[4]); R.pset(m - 1, y, G[3]); } }
  R.linea(x - 11, top + 17, x - 8, top + 13, G[3]);
  R.pset(x + 8, top + 14, hex('#e8c040')); R.pset(x + 9, top + 14, hex('#a87a20'));
  // el borde de la capa en el suelo, con la luz
  for (let xx = x - 16; xx <= x + 16; xx++) if ((xx + Math.floor(t * 3)) % 4 !== 0) R.pset(xx, suelo, xx > x ? G[3] : G[1]); };
// el brazo de goma de Reed: sale del hombro (x0, y0), sube en curva por c1/c2 hasta (x1, y1), manga azul de 3 px con su
// luz y su sombra, aros de estiramiento, y la mano redonda (como la de sostener) al final; o.ola: el temblor de la goma
const brazoGoma = (x0, y0, c1, c2, x1, y1, t, o = {}) => {
  const n = Math.max(12, Math.round(Math.hypot(x1 - x0, y1 - y0) * 1.6)), M = hex('#2a5ab0'), ML = hex('#6a9ae0'), MS = hex('#1a3a78'), S = hex('#f6c290'), SS = hex('#d48a5a');
  const pt = (u) => { const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3, w = Math.sin(u * 14 - t * 18) * (o.ola ?? 0) * Math.sin(u * Math.PI);
    return [a * x0 + b * c1[0] + c * c2[0] + d * x1, a * y0 + b * c1[1] + c * c2[1] + d * y1 + w]; };
  for (const capa of [0, 1]) for (let i = 0; i <= n; i++) { const [x, y] = pt(i / n), X = Math.round(x), Y = Math.round(y);
    if (capa === 0) { R.rect(X - 2, Y - 2, X + 2, Y + 2, K); continue; }
    R.rect(X - 1, Y - 1, X + 1, Y + 1, M); R.pset(X - 1, Y - 1, ML); R.pset(X, Y - 1, ML); R.pset(X + 1, Y + 1, MS); }
  for (let k = 1; k < 6; k++) { const [x, y] = pt(k / 6), X = Math.round(x), Y = Math.round(y); R.pset(X, Y, MS); R.pset(X + 1, Y, MS); }
  const [hx0, hy] = pt(1); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const r = Math.hypot(a, b); if (r <= 2.4) R.pset(Math.round(hx0) + a, Math.round(hy) + b, r > 1.5 ? K : a + b > 0 ? SS : S); }
  return [Math.round(hx0), Math.round(hy)]; };
// la Antorcha que vuela: estela de fuego detrás (lista de puntos) y la llama que chisporrotea
const estela = (pts, t) => { const F = hx('#fff4b0', '#ffc040', '#f07020', '#b03010');
  pts.forEach(([x, y], k) => { const u = k / pts.length, r = 1 + u * 3; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && H(x + i, y + j, Math.floor(t * 12) + k) < 0.75) R.pset(Math.round(x + i), Math.round(y + j), F[Math.min(3, Math.floor((1 - u) * 3 + (H(i, j, k) < 0.3 ? 1 : 0)))]); }); };
// el bebé envuelto (para que alguien lo sostenga): mantita azul con su carita
const bebe = (x, y, t, brillo = 0) => { if (brillo > 0) { luz(x, y, 16, hex('#c8f0ff'), 0.55 * brillo); aros(x, y, (t * 0.9) % 1, 3, 15, hex('#e8fcff'), 2); }
  R.rect(x - 4, y - 3, x + 4, y + 3, K); R.rect(x - 3, y - 2, x + 3, y + 2, hex('#8ac0f0')); R.rect(x - 3, y + 2, x + 3, y + 2, hex('#5a90c8'));
  R.rect(x - 2, y - 2, x + 1, y, hex('#f6c290')); R.pset(x - 1, y - 1, K); R.pset(x + 1, y - 1, K); R.pset(x, y, hex('#d48a5a')); R.rect(x - 2, y - 3, x + 1, y - 3, hex('#e8c060')); };
'''

# ═══════════════════════════════════════════════ qe-fantasticos ═══════════════════════════════════════════════════════
# el plano 12 (el cuarto de Franklin, cuatro años después) se comparte con qe-invisible, que lo congela: va en su
# propio bloque con sus instantes en Z (aquí con en(); en qe-invisible, los mismos números)
CUARTO = r'''
// ═══ 12 · EL CUARTO DE FRANKLIN, CUATRO AÑOS DESPUÉS (la escena de mitad de los créditos): la puerta se abre en
//     «walks» con la luz del pasillo; Sue entra en «room»; en «finds him» se para y se lleva la sorpresa; Franklin,
//     sentado en la alfombra con sus cubos, se vuelve y le saluda; a su lado, la silueta de capa verde, de espaldas y
//     sin cara, le alarga un cubo que flota con un brillo verde en «stranger»; la capa ondea en «green cloak» ═══
const OC = { encuadre: 'cuarto', camara: 'puerta' };
const cuarto12 = (t, Z) => {
  const abre = ease(tramo(t, Z.abre - 0.1, Z.abre + 0.8)), o = { ...OC, puerta: abre };
  T.casa4(R, t, o);
  // Sue: aparece en el umbral y da dos pasos hacia dentro; se para al verlos
  const entra = ease(tramo(t, Z.abre + 0.5, Z.halla - 0.2)), sx = 141, sy = Math.round(lerp(145, 153, entra));
  if (abre > 0.35) { if (entra > 0) sombra(sx + 7, sy, 6, 0.25); R.actor(QE.sueCasaQE, sx, sy, t, { dir: 1, anda: entra > 0 && entra < 1, sorpresa: t > Z.halla && t < Z.halla + 1.6, habla: t > Z.halla + 1.8 && voz(t) > 0.3 && t < Z.cara, sostiene: t > Z.cara ? [sx - 2, sy - 20] : undefined }); }
  // la alfombra: Franklin sentado con sus cubos; se vuelve hacia su madre en «finds him» y la saluda
  const fx = 150, fy = 170, mira = t > Z.halla + 0.4;
  sombra(fx + 7, fy + 1, 9, 0.25);
  for (const [bx, by, c, k] of [[fx + 20, fy - 1, '#e8484a', 0], [fx + 25, fy - 1, '#4a8ae8', 1], [fx + 22, fy - 6, '#f0c040', 2]]) { R.rect(bx - 2, by - 4, bx + 2, by, K); R.rect(bx - 1, by - 3, bx + 1, by - 1, hex(c)); R.pset(bx - 1, by - 3, hex('#ffffff')); }
  sentado(QE.franklinQE, fx, fy, t, { dir: mira ? 1 : -1, sonrisa: true, dedo: mira && t < Z.halla + 2.2 && Math.floor(t * 4) % 2 === 0 }, hex('#7aa0d8'));
  // la capa verde, de espaldas, a su izquierda; el cubo que le da flota con un brillo verde
  const cx = 126, cy = 171;
  capaVerde(cx, cy, t);
  const cubo = tramo(t, Z.extrano - 0.2, Z.extrano + 1.2), bx = Math.round(lerp(cx + 6, fx + 4, ease(cubo))), by = Math.round(lerp(cy - 14, fy - 18, ease(cubo)) - Math.sin(cubo * Math.PI) * 10 + Math.sin(t * 3) * 1);
  if (cubo > 0) { luz(bx, by, 10, hex('#8af0a0'), 0.5 * (1 - cubo * 0.5)); R.rect(bx - 3, by - 3, bx + 3, by + 3, K); R.rect(bx - 2, by - 2, bx + 2, by + 2, hex('#3ac86a')); R.rect(bx - 2, by - 2, bx + 2, by - 2, hex('#9af0b0')); R.pset(bx, by, hex('#ffffff'));
    if (cubo < 1) for (let k = 0; k < 4; k++) { const a = t * 5 + k * 1.6; R.pset(Math.round(bx + Math.cos(a) * 6), Math.round(by + Math.sin(a) * 6), hex('#bafcc8')); } }
  // el destello verde de la capa en «green cloak»
  const vd = tramo(t, Z.verde - 0.1, Z.verde + 0.9); if (vd > 0 && vd < 1) aros(cx, cy - 12, vd, 6, 26, hex('#8af0a0'), 2, 0.7);
  T.casa4Delante(R, t, o);
};
'''

FANT = r'''
const ZF = { abre: ⟨53.28⟩, halla: ⟨55.44⟩, extrano: ⟨56.74⟩, verde: ⟨57.58⟩, cara: ⟨58.58⟩ };
const P2 = ⟨5.84⟩, P3 = ⟨9.82⟩, P4 = ⟨13.62⟩, P5 = ⟨18.24⟩, P6 = ⟨23.30⟩, P7 = ⟨28.02⟩, P8 = ⟨32.40⟩, P9 = ⟨38.48⟩, P10 = ⟨42.14⟩, P11 = ⟨48.12⟩, P12 = ⟨53.12⟩;

// ═══ 1 · EL DESFILE DE 828: los cuatro en la cubierta de la carroza saludan; en «flash» un fotógrafo del público
//     dispara; en «Fantastic Four» la estrella del 4 se enciende y los cuatro levantan los brazos; Johnny se enciende en
//     llamas; en «another universe» se abre una espiral azul en el cielo y Reed la señala ═══
const f1 = (t) => {
  const o = { encuadre: 'ciudad', camara: 'desfile', carroza: 150, avance: 5 }, g = T.sesenta(R, t, o), x0 = g.carroza.x0, dk = g.carroza.cubierta;
  const FL = ⟨1.18⟩, FF = ⟨2.42⟩, LLAMA = ⟨3.0⟩, UNI = ⟨4.46⟩;
  // la estrella del 4 se enciende
  const e4 = tramo(t, FF, FF + 0.4); if (e4 > 0) { const sx = x0 + 31, sy = 103; luz(sx, sy, 26, hex('#fff4b0'), 0.6 * (0.6 + 0.4 * Math.sin(t * 8))); aros(sx, sy, (t - FF) * 0.8 % 1, 8, 26, hex('#fff8d0'), 2); }
  // los cuatro en la cubierta
  const arriba = t > FF && t < FF + 1.1;
  const quien = [[EL.reed, 54, 0], [EL.sue, 78, 1], [t > LLAMA ? EL.antorcha : EL.johnny, 102, 2], [EL.cosa, 128, 3]];
  for (const [def, dx, k] of quien) { const ola = Math.floor(t * 3 + k) % 2 === 0 && t < FF;
    R.actor(def, x0 + dx, dk, t, { dir: k < 2 ? 1 : -1, brazos: arriba || (k === 3 && ola), dedo: !arriba && (k === 0 ? t > UNI : ola), sonrisa: true, habla: k === 0 && t > UNI && voz(t) > 0.3 }); }
  if (t > LLAMA && t < LLAMA + 0.5) aros(x0 + 109, dk - 14, tramo(t, LLAMA, LLAMA + 0.5), 4, 22, hex('#ffb040'), 2);
  // el flash del fotógrafo del público
  const fl = tramo(t, FL, FL + 0.35); if (fl > 0 && fl < 1) { tinta(0, 0, 319, 179, hex('#ffffff'), 0.35 * (1 - fl)); destello(250, 150, Math.round(10 * (1 - fl)) + 3, hex('#fff8d0')); }
  // la espiral del otro universo, arriba
  const es = tramo(t, UNI - 0.2, UNI + 0.6); if (es > 0) { const cx = 236, cy = 26, r = 11 * ease(es);
    for (let k = 0; k < 90; k++) { const u = k / 90, a = u * 12 + t * 4, rr = r * u; R.pset(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr * 0.8), u > 0.7 ? hex('#3a6ae8') : hex('#8ad8ff')); }
    luz(cx, cy, r + 6, hex('#bfe8ff'), 0.35); }
  D19.h_confeti(R, t, { n: 46 });
};

// ═══ 2 · LA AVENIDA DE 828: «Earth 828»: una avioneta cruza el cielo con la pancarta 828; la gente de la carroza la
//     señala; en «1960s» el descapotable con aletas pita detrás del desfile ═══
const f2 = (t) => {
  const g = T.sesenta(R, t, { encuadre: 'ciudad', camara: 'general', carroza: 168, avance: 6 }), x0 = g.carroza.x0, dk = g.carroza.cubierta;
  const N = ⟨6.04⟩, SES = ⟨8.10⟩;
  for (const [def, dx, k] of [[EL.reed, 22, 0], [EL.sue, 42, 1], [EL.antorcha, 62, 2], [EL.cosa, 84, 3]]) R.actor(def, x0 + dx, dk, t, { dir: 1, dedo: t > N + 0.3 && (k === 0 || k === 1), brazos: k === 2 && t > N + 0.6, sonrisa: true });
  // la avioneta con la pancarta: entra por la derecha y cruza hacia la izquierda
  const u = tramo(t, P2 - 0.1, P3 + 0.2), ax = Math.round(lerp(372, -110, u)), ay = Math.round(36 + Math.sin(t * 2) * 2);
  // la pancarta (detrás de la avioneta) con la cuerda
  const px0 = ax + 22, pw = 50, ok = t > N;
  R.linea(ax + 12, ay + 1, px0, ay + 2, K);
  for (let i = 0; i < pw; i++) { const yy = ay - 6 + Math.round(Math.sin(i * 0.25 - t * 9) * 1.5); R.rect(px0 + i, yy, px0 + i, yy + 13, i === 0 || i === pw - 1 ? K : (i % 9 === 0 ? hex('#e8e0d0') : hex('#fbf6ea'))); R.pset(px0 + i, yy - 1, K); R.pset(px0 + i, yy + 14, K); R.pset(px0 + i, yy + 12, hex('#d8cdb8')); }
  if (ok) R.numero('828', px0 + pw / 2 + 1, ay + 6, { tam: 8, centro: true, color: hex('#d8402a') });
  // la avioneta (morro a la izquierda), con su hélice
  R.rect(ax - 1, ay - 3, ax + 14, ay + 2, K); R.rect(ax, ay - 2, ax + 13, ay + 1, hex('#f0c040')); R.rect(ax, ay - 2, ax + 13, ay - 2, hex('#fff0a0'));
  R.rect(ax + 4, ay - 7, ax + 8, ay - 3, K); R.rect(ax + 5, ay - 6, ax + 7, ay - 3, hex('#8ad8ff')); R.rect(ax + 3, ay + 1, ax + 10, ay + 3, K); R.rect(ax + 4, ay + 2, ax + 9, ay + 2, hex('#d8402a'));
  R.rect(ax + 12, ay - 6, ax + 14, ay - 1, K); R.pset(ax + 13, ay - 5, hex('#d8402a'));
  const h = Math.floor(t * 20) % 2; R.rect(ax - 2, ay - 4 + h, ax - 2, ay + 3 - h, hex('#c8c8d4'));
  // el claxon del descapotable en «1960s»: dos notitas
  const cl = tramo(t, SES, SES + 0.8); if (cl > 0 && cl < 1) for (let k = 0; k < 2; k++) { const yy = Math.round(118 - cl * 12 - k * 6), xx = 38 + k * 6; R.rect(xx, yy, xx + 1, yy + 1, K); R.rect(xx + 1, yy - 4, xx + 1, yy, K); R.pset(xx + 2, yy - 4, K); }
  D19.h_confeti(R, t, { n: 22 });
};

// ═══ 3 · EL CINE, 2025: en la pantalla la ciudad de los sesenta al atardecer con el cohete de los cuatro; en «2025»
//     sale el número; los cuatro caminan hasta el cohete y en «first steps» despega; el público de espaldas mira ═══
const pantalla3 = (R2, t, [x0, y0, x1, y1]) => {
  const N = ⟨10.68⟩, PASOS = ⟨12.22⟩;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / (y1 - y0); for (let x = x0; x <= x1; x++) R.pset(x, y, u < 0.3 ? (dz(x, y, u / 0.3) ? hex('#f0b080') : hex('#5ab8c8')) : u < 0.62 ? (dz(x, y, (u - 0.3) / 0.32) ? hex('#f8d8a0') : hex('#f0b080')) : hex('#3a5a6a')); }
  R.disco(x0 + 150, y0 + 58, 12, hex('#fff0c0'));
  for (let k = 0; k < 9; k++) { const bx = x0 + 6 + k * 24, bh = 18 + Math.round(H(k, 1, 31) * 26), by = y0 + 70 - bh; R.poligono([[bx, y0 + 72], [bx, by + 4], [bx + 4, by], [bx + 14, by], [bx + 18, by + 4], [bx + 18, y0 + 72]], hex('#2a4252'));
    for (let j = by + 6; j < y0 + 70; j += 5) for (let i = bx + 4; i < bx + 16; i += 4) if (H(i, j, 32) < 0.4) R.pset(i, j, hex('#f8e0a0')); }
  R.linea(x0, y0 + 50, x1, y0 + 50, hex('#2a4252')); R.linea(x0, y0 + 51, x1, y0 + 51, hex('#2a4252'));
  R.rect(x0, y0 + 72, x1, y1, hex('#2a3a44'));
  // el cohete sobre su plataforma; despega en «first steps»
  const sube = tramo(t, PASOS + 0.15, P4 + 0.3), rx = x0 + 168, ry = Math.round(y0 + 72 - ease(sube) * 80);
  R.rect(rx - 14, y0 + 70, rx + 14, y0 + 73, hex('#5a6a74'));
  if (sube > 0) for (let k = 0; k < 14; k++) { const u = H(k, Math.floor(t * 10), 33); R.disco(Math.round(rx - 10 + k * 1.6 + (u - 0.5) * 6), Math.round(y0 + 72 - u * 6), 3 + Math.round(u * 3), u < 0.5 ? hex('#e8e0d8') : hex('#c8c0b8')); }
  R.poligono([[rx - 5, ry], [rx - 5, ry - 22], [rx, ry - 32], [rx + 5, ry - 22], [rx + 5, ry]], K); R.poligono([[rx - 4, ry - 1], [rx - 4, ry - 22], [rx, ry - 30], [rx + 4, ry - 22], [rx + 4, ry - 1]], hex('#f4f0f0'));
  R.poligono([[rx - 4, ry - 22], [rx, ry - 30], [rx + 4, ry - 22]], hex('#e87aa0')); R.disco(rx, ry - 14, 2, hex('#5ac8e8')); R.poligono([[rx - 5, ry - 6], [rx - 9, ry + 1], [rx - 5, ry]], hex('#e87aa0')); R.poligono([[rx + 5, ry - 6], [rx + 9, ry + 1], [rx + 5, ry]], hex('#e87aa0'));
  if (sube > 0) for (let k = 0; k < 6; k++) R.pset(rx - 2 + (k % 3) * 2, ry + 1 + (k >> 1) + Math.floor(t * 20 + k) % 2, k < 3 ? hex('#fff0a0') : hex('#f08030'));
  // los cuatro, en silueta, caminan hasta el cohete
  const ca = tramo(t, P3 + 0.4, PASOS);
  if (sube <= 0.05) for (let k = 0; k < 4; k++) { const fx = Math.round(lerp(x0 + 40 + k * 14, x0 + 128 + k * 9, ca)), fy = y0 + 72, paso = ca > 0 && ca < 1 && (Math.floor(t * 6) + k) % 2;
    const ancho = k === 3 ? 4 : 3; R.rect(fx - ancho, fy - 12, fx + ancho, fy - 4, K); R.disco(fx, fy - 15, k === 3 ? 3 : 2, K); R.rect(fx - 2, fy - 4, fx - 1, fy - paso, K); R.rect(fx + 1, fy - 4, fx + 2, fy - 1 + paso, K);
    if (k === 2) R.pset(fx, fy - 18, hex('#ffb040')); }
  // el número del año
  const n = tramo(t, N, N + 0.35); if (n > 0) R.numero('2025', (x0 + x1) / 2, Math.round(y0 + 30 - (1 - ease(n)) * 6), { tam: 16, centro: true });
  R.recorte(null);
};
const f3 = (t) => {
  const o = { encuadre: 'cine', camara: 'pantalla', pantalla: pantalla3, publico: t > ⟨12.6⟩ ? 'rie' : 'normal' };
  D19.hoy(R, t, o);
  D19.hoyDelante(R, t, o);
};

// ═══ 4 · EL ESPACIO: el planeta 828 y Galactus que se inclina sobre él; en «saved» el cohete de los cuatro llega
//     dando vueltas; en «Galactus» los ojos se le encienden; en «eats worlds» su sombra tapa medio planeta; se abre un
//     portal y el cohete lo empuja dentro ═══
const f4 = (t) => {
  const g = D19.cosmos(R, t, { encuadre: 'espacio', camara: 'general', numeros: [828], suelo: false, giro: 0.6 });
  const SALVA = ⟨14.00⟩, GAL = ⟨15.28⟩, COME = ⟨17.06⟩, PORTAL = ⟨16.80⟩;
  const pl = g.planetas[0], inc = ease(tramo(t, P4, COME));
  // la sombra de Galactus sobre el planeta
  const so = tramo(t, ⟨16.26⟩, COME + 0.3) * (1 - tramo(t, PORTAL + 0.6, P5));
  if (so > 0) for (let y = pl.y - pl.r; y <= pl.y + pl.r; y++) for (let x = pl.x - pl.r; x <= pl.x + pl.r; x++) { const d = Math.hypot(x - pl.x, y - pl.y); if (d < pl.r && x > pl.x + pl.r * (1 - 1.6 * so) && dz(x, y, 0.75)) R.pset(x, y, mez(R.pget(x, y), hex('#1a0a2a'), 0.7)); }
  // el portal azul abajo a la derecha
  const po = tramo(t, PORTAL, PORTAL + 0.5), PX = 270, PY = 140;
  if (po > 0) { const r = 22 * ease(po); luz(PX, PY, r + 10, hex('#8ad8ff'), 0.5);
    for (let k = 0; k < 160; k++) { const u = k / 160, a = u * 16 - t * 6, rr = r * u; R.pset(Math.round(PX + Math.cos(a) * rr), Math.round(PY + Math.sin(a) * rr * 0.75), u > 0.75 ? hex('#3a6ae8') : u > 0.4 ? hex('#8ad8ff') : hex('#ffffff')); } }
  const ex = tramo(t, PORTAL + 0.3, P5 - 0.1);
  const gx = Math.round(lerp(240, 214, inc)), gy = 74;
  T.galactusGrande(R, gx, gy, t, { s: 4, aura: t > GAL ? 1 : 0.5, expulsa: ex, hacia: [PX, PY] });
  if (t > GAL && t < GAL + 0.6 && ex < 0.2) { destello(gx - 4, gy + 1, 4, hex('#fff4b0')); destello(gx + 4, gy + 1, 4, hex('#fff4b0')); }
  // el cohete de los cuatro: llega en «saved», rodea el planeta y empuja con su rayo
  const c = tramo(t, SALVA - 0.2, PORTAL), a = -2.2 + c * 4.2;
  const cx = c < 1 ? Math.round(lerp(-20, pl.x + Math.cos(a) * (pl.r + 14), Math.min(1, c * 3))) : Math.round(lerp(pl.x + Math.cos(a) * (pl.r + 14), 190, tramo(t, PORTAL, PORTAL + 0.6)));
  const cy = c < 1 ? Math.round(lerp(150, pl.y + Math.sin(a) * (pl.r + 10), Math.min(1, c * 3))) : Math.round(lerp(pl.y + Math.sin(a) * (pl.r + 10), 120, tramo(t, PORTAL, PORTAL + 0.6)));
  if (c > 0) { R.rect(cx - 3, cy - 2, cx + 3, cy + 2, K); R.rect(cx - 2, cy - 1, cx + 2, cy + 1, hex('#f4f0f0')); R.pset(cx + 2, cy, hex('#5ac8e8')); R.pset(cx - 4, cy, hex('#ffb040')); R.pset(cx - 5, cy, hex('#f07020'));
    if (t > PORTAL && ex < 0.95) { for (let k = 0; k < 40; k++) { const u = k / 40, x = Math.round(lerp(cx + 4, gx, u)), y = Math.round(lerp(cy, gy + 10, u)); if ((k + Math.floor(t * 20)) % 3) R.pset(x, y, hex('#bfe8ff')); } } }
};
'''

FANT2 = r'''
// ═══ 5 · LA VALLA DE LA GRANJA DE LOS ROGERS (fondo local): Reed, en el trigal, le habla a Steve por encima de la valla
//     en «asks Steve»; Steve se acerca; en «stretches like rubber» el brazo de Reed se estira por encima de la valla y en
//     «rubber» se dan la mano; el chico se asoma tras el poste del porche ═══
const granja = capaBuf(() => {
  degradado(0, 0, 319, 92, hx('#7ab8e8', '#9acaf0', '#bcdcf4', '#dceaf0'));
  // colinas, arboleda y campos
  for (let x = 0; x < 320; x++) { const y = Math.round(84 + Math.sin(x * 0.03) * 4 + Math.sin(x * 0.11) * 2); for (let j = y; j <= 96; j++) R.pset(x, j, j - y < 2 ? hex('#8ab07a') : hex('#7aa06a')); }
  for (let k = 0; k < 26; k++) { const x = Math.round(H(k, 1, 41) * 200), y = 86 + Math.round(H(k, 2, 41) * 4), r = 4 + Math.round(H(k, 3, 41) * 4); R.disco(x, y, r + 1, hex('#3a6a3a')); R.disco(x, y - 1, r, hex('#4a7e44')); R.disco(x - 1, y - 2, r - 2, hex('#6a9a56')); }
  // el granero rojo, el silo y el molino (lejos)
  R.poligono([[22, 92], [22, 72], [34, 62], [46, 72], [46, 92]], K); R.poligono([[23, 91], [23, 72], [34, 63], [45, 72], [45, 91]], hex('#b83a2a'));
  for (let x = 24; x < 45; x += 3) R.linea(x, 74, x, 91, hex('#982a1e')); R.rect(30, 80, 38, 91, hex('#f4ead8')); R.linea(30, 80, 38, 91, hex('#b83a2a')); R.linea(38, 80, 30, 91, hex('#b83a2a'));
  R.linea(22, 72, 34, 62, hex('#f4ead8')); R.linea(34, 62, 46, 72, hex('#f4ead8'));
  R.rect(48, 64, 55, 92, K); R.rect(49, 65, 54, 92, hex('#c8c8d0')); R.rect(49, 65, 50, 92, hex('#e8e8f0')); R.disco(51, 64, 3, hex('#a8a8b4'));
  R.linea(74, 92, 78, 62, K); R.linea(82, 92, 78, 62, K); R.linea(75, 84, 81, 84, K);
  // el césped de los Rogers, con las franjas de la segadora y matas
  for (let y = 93; y <= 150; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((x + y * 1.4) / 18) % 2; R.pset(x, y, H(x, y, 42) < 0.08 ? hex('#4a8a3a') : f ? hex('#6ab04a') : hex('#62a444')); }
  for (let k = 0; k < 70; k++) { const x = Math.round(H(k, 1, 43) * 318), y = 96 + Math.round(H(k, 2, 43) * 50); R.pset(x, y, hex('#3e7a32')); R.pset(x + 1, y - 1, hex('#4a8a3a')); R.pset(x - 1, y - 1, hex('#8ac86a')); }
  // el árbol del medio (copa por debajo de la barra del año)
  R.rect(126, 70, 133, 118, K); R.rect(127, 70, 132, 118, hex('#6a4a2e')); R.rect(127, 70, 128, 118, hex('#8a6a46'));
  for (const [x, y, r] of [[118, 58, 16], [142, 56, 17], [130, 44, 16], [110, 70, 12], [150, 70, 12]]) { R.disco(x, y + 1, r + 1, hex('#2a5a2a')); }
  for (const [x, y, r] of [[118, 58, 16], [142, 56, 17], [130, 44, 16], [110, 70, 12], [150, 70, 12]]) { R.disco(x, y, r, hex('#3e7a36')); R.disco(x - 3, y - 4, Math.round(r * 0.6), hex('#5a9a46')); R.disco(x - 5, y - 6, Math.round(r * 0.3), hex('#7aba5a')); }
  for (let k = 0; k < 60; k++) { const x = 100 + Math.round(H(k, 1, 44) * 66), y = 30 + Math.round(H(k, 2, 44) * 50); if (R.pget(x, y) === hex('#3e7a36')) R.pset(x, y, hex('#2e6a2e')); }
  // la casa de tablas blancas (a la derecha, el tejado por debajo de la zona de Atom)
  R.poligono([[190, 74], [214, 54], [320, 54], [320, 74]], K); R.poligono([[192, 73], [215, 56], [320, 56], [320, 73]], hex('#5a5a6a'));
  for (let y = 58; y < 73; y += 3) R.linea(Math.round(214 - (y - 56) * 1.3), y, 319, y, hex('#46465a'));
  for (let y = 74; y <= 128; y++) for (let x = 196; x < 320; x++) R.pset(x, y, (y - 74) % 5 === 0 ? hex('#c8c4bc') : (y - 74) % 5 === 1 ? hex('#fcfaf4') : hex('#f0ece2'));
  R.rect(196, 74, 197, 128, hex('#a8a49c'));
  // la ventana con cortinas y la jardinera
  caja(272, 84, 304, 112, hex('#9ac8e8')); R.rect(273, 85, 303, 111, hex('#bcdcf0')); R.rect(273, 85, 279, 111, hex('#f4d8e0')); R.rect(297, 85, 303, 111, hex('#f4d8e0')); R.linea(288, 85, 288, 111, K); R.linea(273, 98, 303, 98, K);
  caja(268, 113, 308, 119, hex('#8a5a3a')); for (let k = 0; k < 9; k++) { R.disco(271 + k * 4, 111, 2, k % 2 ? hex('#e8405a') : hex('#f0c040')); R.pset(271 + k * 4, 112, hex('#3a7a2a')); }
  // el porche: suelo, postes, barandilla, puerta mosquitera y escalones
  R.rect(196, 126, 319, 134, K); R.rect(196, 127, 319, 132, hex('#b8a890')); for (let x = 198; x < 320; x += 6) R.pset(x, 129, hex('#9a8a72'));
  caja(236, 88, 254, 126, hex('#7a5a3a')); R.rect(238, 90, 252, 124, hex('#3a4a4a')); for (let y = 91; y < 124; y += 2) R.linea(238, y, 252, y, hex('#4a5a5a')); R.pset(250, 108, hex('#e8c040'));
  for (const px of [204, 260, 316]) { R.rect(px - 2, 74, px + 2, 126, K); R.rect(px - 1, 74, px + 1, 126, hex('#fcfaf4')); R.rect(px + 1, 74, px + 1, 126, hex('#c8c4bc')); }
  for (let x = 262; x < 316; x += 4) R.rect(x, 116, x + 1, 126, hex('#e8e4da')); R.rect(260, 115, 316, 116, K);
  for (let k = 0; k < 3; k++) { const y = 134 + k * 4, x0 = 198 - k * 2, x1 = 232 + k * 2; R.rect(x0, y, x1, y + 4, K); R.rect(x0 + 1, y + 1, x1 - 1, y + 3, hex('#c8b898')); R.rect(x0 + 1, y + 1, x1 - 1, y + 1, hex('#e8dcc0')); }
  // el campo de este lado de la valla: tierra, trigo y flores
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 150) / 30; R.pset(x, y, H(x, y, 45) < 0.1 ? hex('#a88a4a') : dz(x, y, u) ? hex('#c8a85a') : hex('#d8b868')); }
  for (let k = 0; k < 40; k++) { const x = Math.round(H(k, 1, 46) * 318), y = 154 + Math.round(H(k, 2, 46) * 22); R.pset(x, y, hex('#8a6a3a')); R.pset(x + 1, y, hex('#e8d090')); }
});
// la valla de tablas blancas (delante de Steve y del césped): postes con veta y dos largueros
const valla = (t) => { for (let px = 6; px < 320; px += 14) { R.rect(px - 2, 136, px + 2, 157, K); R.rect(px - 1, 137, px + 1, 157, hex('#f4f0e6')); R.rect(px + 1, 137, px + 1, 157, hex('#c8c2b4')); R.pset(px, 146, hex('#d8d2c4')); R.poligono([[px - 2, 137], [px, 133], [px + 2, 137]], K); R.pset(px, 135, hex('#f4f0e6')); }
  for (const y of [143, 152]) { R.rect(0, y - 2, 319, y + 2, K); R.rect(0, y - 1, 319, y + 1, hex('#f4f0e6')); R.rect(0, y + 1, 319, y + 1, hex('#d0cabc')); for (let x = 4; x < 320; x += 23) R.pset(x, y, hex('#d8d2c4')); } };
const f5 = (t) => {
  R.copiar(granja());
  const PREG = ⟨18.86⟩, REED = ⟨20.06⟩, ESTIRA = ⟨21.94⟩, MANO = ⟨22.60⟩;
  // nubes a tres velocidades, pájaros, el molino y un tractor lejos con su polvo
  for (const [x0, y, w, v, k] of [[30, 20, 40, 1.2, 0], [190, 30, 34, 2, 1], [120, 12, 26, 0.7, 2], [260, 62, 22, 2.6, 3]]) { const x = ((x0 + t * v * 3) % 400) - 40; if (x > 250 && y < 50) continue; nube3(x, y, w, k % 2 ? hx('#c8d4e0', '#e8eef4', '#ffffff') : hx('#b8c8d8', '#dce6f0', '#f8fbff')); }
  for (let k = 0; k < 3; k++) pajaro(((t * 18 + k * 30) % 360) - 20, 46 + k * 5 + Math.sin(t + k) * 2, t, k, hex('#3a3a4a'));
  const a = t * 3; for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2; R.linea(78, 62, Math.round(78 + Math.cos(b) * 7), Math.round(62 + Math.sin(b) * 7), hex('#5a5a6a')); }
  const tx = Math.round(((t * 6) % 150) + 70); R.rect(tx, 86, tx + 6, 89, hex('#3a8a3a')); R.disco(tx + 1, 90, 2, K); R.disco(tx + 5, 90, 1, K); for (let k = 0; k < 4; k++) R.pset(tx - 2 - k * 2, 88 - (k & 1), hex('#e8dcc0'));
  // dos gallinas que picotean en el césped
  for (const [gx, k] of [[60, 0], [84, 1]]) { const p = Math.sin(t * 5 + k * 2) > 0.5 ? 2 : 0, x = Math.round(gx + Math.sin(t * 0.6 + k) * 6), y = 112;
    R.rect(x - 3, y - 4, x + 3, y, K); R.rect(x - 2, y - 3, x + 2, y - 1, hex('#f4f0e6')); R.rect(x + 2, y - 6 + p, x + 4, y - 3 + p, K); R.pset(x + 3, y - 5 + p, hex('#f4f0e6')); R.pset(x + 3, y - 7 + p, hex('#d8302a')); R.pset(x + 5, y - 4 + p, hex('#e8a020')); R.pset(x - 1, y + 1, hex('#e8a020')); R.pset(x + 1, y + 1, hex('#e8a020')); }
  // el chico se asoma tras el poste del porche en «Steve»
  const as = tramo(t, ⟨19.08⟩, ⟨19.6⟩); R.actor(QE.hijoRogersQE, Math.round(lerp(214, 206, as)), 126, t, { dir: -1, sorpresa: t > ESTIRA, sonrisa: t > MANO + 0.3 });
  R.rect(202, 74, 206, 126, K); R.rect(203, 74, 205, 126, hex('#fcfaf4'));
  // Steve baja del porche hasta la valla
  const sb = ease(tramo(t, P5 + 0.2, PREG + 0.6)), sx = Math.round(lerp(214, 184, sb)), sy = Math.round(lerp(134, 149, sb));
  const reach = ease(tramo(t, ESTIRA - 0.1, MANO)), sacude = t > MANO ? Math.round(Math.sin((t - MANO) * 16) * 2) : 0;
  sombra(sx + 7, sy, 6, 0.25);
  R.actor(QE.steveCasaQE, sx, sy, t, { dir: -1, anda: sb > 0 && sb < 1, sorpresa: t > ESTIRA && t < MANO, sonrisa: t > MANO + 0.2, habla: t > PREG + 0.7 && t < ESTIRA && voz(t) > 0.35, sostiene: t > MANO - 0.15 ? [sx - 4, sy - 16 + sacude] : undefined });
  valla(t);
  // Reed en el trigal, junto a la valla: habla en «asks Steve»; en «stretches» el brazo se estira por encima de la valla
  const rx = 120, ry = 172; sombra(rx + 7, ry, 6, 0.25);
  R.actor(EL.reed, rx, ry, t, { dir: 1, habla: t > PREG - 0.4 && t < ESTIRA && voz(t) > 0.3, dedo: t > REED && t < ESTIRA - 0.2, sonrisa: t > MANO });
  if (reach > 0) { const fin = [Math.round(lerp(rx + 18, sx - 3, reach)), Math.round(lerp(156, sy - 16, reach)) + sacude];
    const m = brazoGoma(rx + 12, ry - 11, [rx + 22, Math.round(lerp(150, 104, reach))], [Math.round(lerp(rx + 24, sx - 22, reach)), Math.round(lerp(150, 100, reach))], fin[0], fin[1], t, { ola: (1 - tramo(t, MANO, MANO + 0.6)) * 2 });
    if (t > MANO && t < MANO + 0.4) destello(m[0], m[1] - 6, 3, hex('#fff4b0')); }
  // el trigo de delante, que se mece
  for (let k = 0; k < 46; k++) { const x = Math.round(H(k, 1, 47) * 318), b = 168 + Math.round(H(k, 2, 47) * 12), h = 10 + Math.round(H(k, 3, 47) * 10), w = Math.round(Math.sin(t * 2 + x * 0.05) * 2);
    if (x > rx - 2 && x < rx + 16 && b < 176) continue;
    R.linea(x, b, x + w, b - h, hex('#a8883a')); R.rect(x + w - 1, b - h - 3, x + w, b - h, hex('#e8c860')); R.pset(x + w, b - h - 4, hex('#f8e8a0')); }
  for (let k = 0; k < 8; k++) { const x = Math.round(H(k, 1, 48) * 318), y = 160 + Math.round(H(k, 2, 48) * 14); R.pset(x, y, hex('#3a6ae8')); R.pset(x + 1, y, hex('#5a8af8')); R.pset(x, y + 1, hex('#4a7a2a')); }
};

// ═══ 6 · LA PIZARRA DE LA UNIVERSIDAD: los jóvenes Victor y Reed escriben juntos; en «close friends» chocan la mano y
//     se ríen; caen motas de tiza ═══
const OP = { encuadre: 'laboratorio', camara: 'pizarra' };
const f6 = (t) => {
  const g = T.universidad(R, t, OP), AMI = ⟨25.82⟩, DOOM = ⟨26.42⟩;
  const vx = 104, rx = 150, su = g.suelo;
  const choca = t > AMI - 0.1 && t < AMI + 0.6, escribe = t < AMI - 0.5;
  // la tiza nueva que escribe Victor: rayitas que aparecen bajo la fórmula
  const n = Math.floor(tramo(t, P6 + 0.2, AMI - 0.5) * 14);
  for (let k = 0; k < n; k++) { const x = 86 + k * 3, y = 116 + (k % 3 === 0 ? 0 : 1); R.pset(x, y, hex('#f0f0e8')); R.pset(x + 1, y + (k & 1), hex('#d8d8d0')); }
  if (escribe) for (let k = 0; k < 4; k++) { const u = ((t * 1.4 + k * 0.25) % 1); R.pset(Math.round(86 + n * 3 + k), Math.round(118 + u * 20), hex('#e8e8e0')); }
  const v = R.actor(EL.victorJovenVD, vx, su, t, { dir: escribe ? -1 : 1, sostiene: escribe ? [86 + n * 3, 118] : choca ? [vx + 22, su - 26] : undefined, sonrisa: t > AMI, habla: !escribe && !choca && voz(t) > 0.3 && t > DOOM });
  if (escribe) { const [mx, my] = v.mano; R.rect(mx - 1, my - 3, mx, my, hex('#f8f8f0')); }
  R.actor(EL.reedJovenVD, rx, su, t, { dir: -1, dedo: t > P6 + 0.6 && t < AMI - 0.3, sostiene: choca ? [rx - 6, su - 26] : undefined, sonrisa: true, habla: t < AMI - 0.3 && voz(t) > 0.3 });
  if (t > AMI && t < AMI + 0.5) { destello(vx + 22 + 1, su - 30, 5, hex('#fff4b0')); aros(vx + 23, su - 30, tramo(t, AMI, AMI + 0.5), 3, 14, hex('#ffffff'), 2); }
  if (t > AMI + 0.6) { const u = ((t - AMI) * 2) % 1; corazon(126, Math.round(su - 40 - u * 8)); }
  T.universidadDelante(R, t, OP);
};

// ═══ 7 · LAS VIÑETAS DEL CÓMIC (1962): en «comics» entran las tres viñetas viejas; en la rampa, Doom en la puerta y
//     Reed que sube; en «rivals» se plantan cara, con chispas entre los dos y un «!» ═══
const OV = { encuadre: 'castillo', camara: 'vinetas' };
const f7 = (t) => {
  const COM = ⟨28.82⟩, RIV = ⟨30.56⟩;
  const g = T.casa4(R, t, { ...OV, vinetas: tramo(t, COM - 0.6, RIV + 0.2) });
  const sube = ease(tramo(t, P7 + 0.2, RIV - 0.3)), rx = Math.round(lerp(150, 176, sube)), ry = Math.round(lerp(176, 164, sube));
  sombra(207 + 7, 154, 6, 0.3); sombra(rx + 7, ry, 6, 0.3);
  R.actor(EL.doom, 207, 154, t, { dir: -1, enfado: t > RIV - 0.2, brazos: t > RIV && t < RIV + 0.5 });
  R.actor(EL.reed, rx, ry, t, { dir: 1, anda: sube > 0 && sube < 1, enfado: t > RIV - 0.2, dedo: t > RIV + 0.1 });
  if (t > RIV) { for (let k = 0; k < 5; k++) { const u = ((t - RIV) * 3 + k * 0.2) % 1, x = Math.round(lerp(rx + 16, 205, 0.5) + Math.cos(k * 1.3) * u * 8), y = Math.round(140 + Math.sin(k * 1.3) * u * 8); R.pset(x, y, hex('#fff4b0')); R.pset(x + 1, y, hex('#f0a020')); }
    if (Math.floor(t * 4) % 2) R.icono('!', 192, 118, hex('#e84a4a'), K, 2); }
};

// ═══ 8 · LA TERRAZA (2025): Reed los presenta; en «Johnny Storm» la Antorcha entra volando con su estela, da una
//     voltereta en «Human Torch» y aterriza; en «Ben Grimm» llega corriendo un perro y la Cosa lo acaricia; en «Orange
//     Rock» el perro salta y le lame, y sale un corazón ═══
const OF = { encuadre: 'cielo', camara: 'familia' };
const f8 = (t) => {
  const g = T.sesenta(R, t, OF), su = g.suelo, JO = ⟨33.12⟩, VU = ⟨34.20⟩, AT0 = ⟨34.80⟩, BEN = ⟨35.26⟩, COSA = ⟨36.20⟩, ROCA = ⟨36.88⟩;
  // Reed presenta (en la tumbona no: de pie junto a ella)
  sombra(84 + 7, su, 6, 0.25); R.actor(EL.reed, 84, su, t, { dir: 1, dedo: t < JO + 0.4 || (t > BEN - 0.3 && t < BEN + 0.4), sonrisa: true, habla: t < JO && voz(t) > 0.3, sorpresa: t > VU && t < AT0 });
  // la Cosa y el perro
  const bx = 196; sombra(bx + 7, su, 9, 0.3);
  const pd = ease(tramo(t, BEN - 0.4, COSA - 0.1)), px = Math.round(lerp(340, bx + 30, pd)), salta = t > ROCA ? Math.max(0, Math.sin((t - ROCA) * 9)) * 8 : 0;
  const acaricia = t > COSA && t < ROCA + 0.2, palmea = acaricia ? Math.round(Math.abs(Math.sin((t - COSA) * 10)) * 2) : 0;
  R.actor(EL.cosa, bx, su, t, { dir: 1, sonrisa: t > COSA, sostiene: acaricia ? [bx + 24, su - 15 + palmea] : undefined, sorpresa: t > BEN - 0.2 && t < COSA - 0.2 });
  if (pd > 0) { sombra(px, su, 7, 0.25); perro(px, su, t, { dir: -1, anda: pd > 0 && pd < 1, salto: salta, lengua: t > COSA, cola: t > COSA ? 22 : 12 }); }
  if (t > ROCA + 0.3) { const u = ((t - ROCA - 0.3) * 1.2) % 1; corazon(bx + 24, Math.round(su - 34 - u * 12)); }
  // la Antorcha: entra por arriba a la izquierda dejando estela, voltereta y aterriza junto a Reed
  const vu = tramo(t, JO - 0.2, AT0), bez = (u) => [lerp(lerp(-20, 150, u), lerp(150, 140, u), u), lerp(lerp(40, 10, u), lerp(10, su - 13, u), u)];
  if (vu > 0) {
    if (vu < 1) { const pts = []; for (let k = 0; k < 16; k++) { const u = Math.max(0, vu - (16 - k) * 0.025); pts.push(bez(u)); } estela(pts, t); }
    const [jx, jy] = bez(vu);
    if (vu < 1) { const ang = tramo(t, VU, AT0 - 0.1) * Math.PI * 2; aparte(() => R.actor(EL.antorcha, 100, 100, t, { dir: 1, brazos: true }));
      girarTMP(107, 88, 16, ang, Math.round(jx), Math.round(jy)); }
    else { sombra(137 + 7, su, 6, 0.3); R.actor(EL.antorcha, 133, su, t, { dir: -1, brazos: t < AT0 + 0.5, sonrisa: true }); if (t < AT0 + 0.4) aros(140, su - 2, tramo(t, AT0, AT0 + 0.4), 4, 18, hex('#ffb040'), 2, 0.4); }
  }
};

// ═══ 9 · EL CUARTO DE FRANKLIN, DE DÍA (2025): Sue juega a esconderse: es invisible (solo su contorno titila) y en
//     «Invisible Woman» aparece de golpe con los brazos arriba; el bebé se ríe; en «Mother of Franklin» se inclina sobre
//     la cuna y le hace cosquillas; salen corazones ═══
const OCG = { encuadre: 'cuarto', camara: 'general' };
const f9 = (t) => {
  const g = T.casa4(R, t, OCG), APA = ⟨39.88⟩, MADRE = ⟨40.98⟩;
  const sx = 96, sy = g.suelo, ve = tramo(t, APA - 0.1, APA + 0.25);
  const ri = t > APA + 0.2, salta = ri && Math.floor(t * 5) % 2 ? 1 : 0;
  PIEZAS_DO.franklin(R, g.franklin[0], g.franklin[1] - salta);
  if (ri && t < MADRE) R.icono('!', g.franklin[0] + 10, g.franklin[1] - 20, hex('#e8b830'), K, 1);
  const o = { dir: 1, brazos: t > APA && t < APA + 0.9, sonrisa: true, sostiene: t > MADRE ? [g.franklin[0] - 1, g.franklin[1] - 8 + (Math.floor(t * 6) % 2)] : undefined };
  sombra(sx + 7, sy, 6, 0.2 * ve);
  aparte(() => R.actor(QE.sueCasaQE, sx, sy, t, o)); pegarTMP(ve, t, sx - 6, sy - 40, sx + 30, sy + 1);
  if (t > MADRE + 0.3) for (let k = 0; k < 2; k++) { const u = ((t - MADRE) * 0.9 + k * 0.5) % 1; corazon(g.franklin[0] + 4 + k * 8, Math.round(g.franklin[1] - 22 - u * 16)); }
  T.casa4Delante(R, t, OCG);
};

// ═══ 10 · LA AZOTEA Y GALACTUS (2025): Sue sostiene a Franklin y el bebé brilla en «a power so vast»; Galactus asoma
//     tras la ciudad, en «Galactus offered» le salen sobre la cabeza el planeta y el bebé con las flechas del trueque;
//     en «taking him» Sue levanta su campo de fuerza y Reed se pone delante; una X tacha el trueque ═══
const OG = { encuadre: 'cielo', camara: 'general' };
const f10 = (t) => {
  const PODER = ⟨42.78⟩, GAL = ⟨44.08⟩, PERD = ⟨45.48⟩, LLEVA = ⟨47.16⟩;
  const g = T.sesenta(R, t, { ...OG, gigante: ease(tramo(t, P10 - 0.4, GAL)) }), su = g.suelo;
  const sx = 150, rx = Math.round(lerp(122, 170, ease(tramo(t, LLEVA - 0.2, LLEVA + 0.5))));
  sombra(sx + 7, su, 6, 0.25);
  const s = R.actor(EL.sue, sx, su, t, { dir: 1, sostiene: [sx + 16, su - 14], sorpresa: t > GAL && t < LLEVA, enfado: t > LLEVA });
  bebe(s.mano[0] + 2, s.mano[1] - 1, t, tramo(t, PODER - 0.3, PODER + 0.4) * (0.6 + 0.4 * Math.sin(t * 5)));
  sombra(rx + 7, su, 6, 0.25); R.actor(EL.reed, rx, su, t, { dir: 1, brazos: t > LLEVA + 0.4, sorpresa: t > GAL && t < LLEVA });
  // el trueque sobre la cabeza de Galactus: el planeta ⇄ el bebé
  const tr = tramo(t, ⟨44.88⟩, ⟨45.3⟩);
  if (tr > 0 && g.galactus) { const cx = 200, cy = 112, a = ease(tr);
    R.rect(cx - 30, cy - 10, cx + 30, cy + 10, K); R.rect(cx - 29, cy - 9, cx + 29, cy + 9, hex('#2a1a4a')); R.rect(cx - 29, cy - 9, cx + 29, cy - 9, hex('#5a3a8a'));
    R.disco(cx - 18, cy, 6, K); R.disco(cx - 18, cy, 5, hex('#5ab8c8')); R.rect(cx - 21, cy - 2, cx - 16, cy + 1, hex('#f0b080')); R.pset(cx - 20, cy - 3, hex('#ffffff'));
    if (t > PERD) luz(cx - 18, cy, 9, hex('#bfe8ff'), 0.4);
    for (let i = -6; i <= 6; i++) { R.pset(cx + i, cy - 3, hex('#f8e0a0')); R.pset(cx + i, cy + 3, hex('#f8e0a0')); } R.pset(cx + 5, cy - 4, hex('#f8e0a0')); R.pset(cx + 5, cy - 2, hex('#f8e0a0')); R.pset(cx - 5, cy + 4, hex('#f8e0a0')); R.pset(cx - 5, cy + 2, hex('#f8e0a0'));
    bebe(cx + 18, cy, t, 0.3);
    if (a < 1) tinta(cx - 30, cy - 10, cx + 30, cy + 10, hex('#000000'), 0);
    if (t > LLEVA + 0.3) { const xx = tramo(t, LLEVA + 0.3, LLEVA + 0.6); for (let k = -11; k <= Math.round(-11 + 22 * xx); k++) { R.rect(cx + k - 1, cy + k - 1, cx + k + 1, cy + k + 1, hex('#e84a4a')); R.rect(cx + k - 1, cy - k - 1, cx + k + 1, cy - k + 1, hex('#e84a4a')); } } }
  // el campo de fuerza de Sue
  const cf = tramo(t, LLEVA, LLEVA + 0.4);
  if (cf > 0) { const cx = sx + 10, cy = su - 6, r = Math.round(26 * ease(cf));
    for (let y = cy - r; y <= cy; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x - cx, (y - cy) * 1.1); if (d > r) continue; if (d > r - 1.5) R.pset(x, y, hex('#bfe8ff')); else if (dz(x, y, 0.25)) R.pset(x, y, mez(R.pget(x, y), hex('#8ad8ff'), 0.5)); }
    R.pset(cx - Math.round(r * 0.5), cy - Math.round(r * 0.7), hex('#ffffff')); }
};

// ═══ 11 · LA COCINA DE 828 (fondo local): Sue cruza con el cesto de la ropa en «remember how we left her»; se para
//     ante el calendario; en «four years later» las hojas del calendario vuelan (2026, 2027, 2028, 2029), el reloj da
//     vueltas, la ventana pasa del día a la noche y la planta del alféizar crece; Sue sigue hacia el pasillo ═══
const cocina = capaBuf(() => {
  // techo con moldura y la pared menta lisa con luz suave
  R.rect(0, 0, 319, 7, hex('#f4ecd8')); R.rect(0, 8, 319, 9, hex('#c8bca0')); R.rect(0, 10, 319, 10, hex('#e8dcc0'));
  degradado(0, 11, 319, 104, hx('#bfe8dc', '#b0dcd0', '#a4d2c6'));
  for (let x = 0; x < 320; x++) for (let y = 11; y < 104; y++) if (H(x >> 2, y >> 2, 51) < 0.05 && R.pget(x, y) !== 0) R.pset(x, y, mez(R.pget(x, y), hex('#ffffff'), 0.15));
  // azulejos de la pared baja (rosa y crema) y la encimera
  for (let y = 104; y <= 124; y++) for (let x = 0; x < 320; x++) { const i = Math.floor(x / 8), j = Math.floor((y - 104) / 8), b = (x % 8 === 0 || (y - 104) % 8 === 0); R.pset(x, y, b ? hex('#d8c8b8') : (i + j) % 2 ? hex('#f8d8d8') : hex('#fbf2e4')); }
  R.rect(0, 124, 319, 129, K); R.rect(0, 125, 319, 127, hex('#e8e4dc')); R.rect(0, 125, 319, 125, hex('#ffffff')); R.rect(0, 128, 319, 129, hex('#b8b0a8'));
  // armarios bajos pastel con tiradores de cromo
  for (let k = 0; k < 8; k++) { const x0 = k * 40; caja(x0, 130, x0 + 39, 156, k % 2 ? hex('#f0b8c8') : hex('#f4c8d4')); R.rect(x0 + 2, 132, x0 + 37, 132, hex('#fadce4')); R.rect(x0 + 17, 140, x0 + 22, 141, K); R.rect(x0 + 18, 140, x0 + 21, 140, hex('#e8e8f0')); }
  // el suelo a cuadros
  for (let y = 157; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 157) / 23, w = 10 + u * 8, i = Math.floor((x - 160) / w + 100), j = Math.floor((y - 157) / (3 + u * 4)); R.pset(x, y, (i + j) % 2 ? hex('#3a8a8a') : hex('#f4ecd8')); }
  // la ventana (el hueco lo pinta la escena) con su marco, el alféizar y las cortinas de lunares
  caja(16, 26, 92, 96, hex('#f4f0e8')); R.rect(18, 28, 90, 94, 0); R.rect(14, 96, 94, 100, K); R.rect(15, 97, 93, 99, hex('#f4f0e8'));
  // la balda con tarros y la radio
  R.rect(102, 66, 150, 69, K); R.rect(103, 67, 149, 68, hex('#c8986a'));
  for (let k = 0; k < 4; k++) { const x = 105 + k * 11, h = 10 + (k % 2) * 3; caja(x, 66 - h, x + 8, 66, [hex('#f0c040'), hex('#e87a5a'), hex('#8ac8e8'), hex('#a8d878')][k]); R.rect(x + 1, 66 - h - 2, x + 7, 66 - h, hex('#d84a4a')); R.pset(x + 2, 66 - h + 3, hex('#ffffff')); }
  // la nevera redondeada (rosa), por debajo de la zona de Atom
  R.rect(262, 52, 312, 156, K); R.rect(263, 53, 311, 155, hex('#f4b8c8')); R.rect(263, 53, 311, 55, hex('#fcdce4')); R.rect(263, 96, 311, 97, K); R.rect(302, 64, 304, 90, hex('#e8e8f0')); R.rect(302, 104, 304, 128, hex('#e8e8f0')); R.rect(264, 56, 266, 150, hex('#fcdce4'));
  R.rect(270, 60, 280, 66, hex('#f8f0d8')); R.pset(272, 62, hex('#d84a4a'));
  // la tostadora de cromo y el frutero en la encimera
  caja(112, 110, 136, 124, hex('#c8ccd8')); R.rect(113, 111, 135, 112, hex('#f0f0f8')); R.rect(116, 108, 122, 110, K); R.rect(126, 108, 132, 110, K);
  R.poligono([[150, 124], [154, 116], [174, 116], [178, 124]], K); R.poligono([[151, 123], [155, 117], [173, 117], [177, 123]], hex('#f0e0c0'));
  for (const [x, y, c] of [[158, 114, '#e84a3a'], [164, 113, '#f0c040'], [170, 114, '#8ac84a']]) { R.disco(x, y, 3, K); R.disco(x, y, 2, hex(c)); }
  // el marco del calendario y el reloj
  caja(168, 34, 212, 94, hex('#fbf8f0')); R.rect(186, 30, 194, 34, K);
  caja(222, 34, 248, 60, hex('#f4f0e8')); R.disco(235, 47, 11, K); R.disco(235, 47, 10, hex('#fbf8f0'));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(235 + Math.cos(a) * 8), Math.round(47 + Math.sin(a) * 8), K); }
});
const hojaCal = (x0, y0, año, c = hex('#fbf8f0')) => { R.rect(x0, y0, x0 + 42, y0 + 58, K); R.rect(x0 + 1, y0 + 1, x0 + 41, y0 + 57, c); R.rect(x0 + 1, y0 + 1, x0 + 41, y0 + 14, hex('#e8484a'));
  R.numero(String(año), x0 + 22, y0 + 11, { tam: 8, centro: true, color: hex('#ffffff') });
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) R.rect(x0 + 4 + i * 6, y0 + 19 + j * 7, x0 + 7 + i * 6, y0 + 23 + j * 7, hex('#c8c0b0')); };
const f11 = (t) => {
  const CUAT = ⟨51.86⟩, LATER = ⟨52.32⟩, MIRA = ⟨49.06⟩;
  const lapso = tramo(t, CUAT - 0.1, LATER + 0.5), vuel = lapso * 4;
  // por la ventana: el cielo (del día a la noche y vuelta mientras pasan los años), la ciudad y el monorraíl
  const noche = lapso > 0 && lapso < 1 ? (Math.sin(lapso * Math.PI * 8) * 0.5 + 0.5) : 0;
  R.copiar(cocina());
  for (let y = 28; y <= 94; y++) for (let x = 18; x <= 90; x++) { const u = (y - 28) / 66; R.pset(x, y, mez(dz(x, y, u) ? hex('#bfe4f4') : hex('#8ac8ec'), hex('#1a2048'), noche)); }
  for (let k = 0; k < 6; k++) { const bx = 20 + k * 12, bh = 16 + Math.round(H(k, 1, 52) * 24); R.rect(bx, 94 - bh, bx + 9, 94, mez([hex('#f4b8c8'), hex('#bfe8dc'), hex('#f8e0a0')][k % 3], hex('#2a2a4a'), noche * 0.7));
    for (let j = 94 - bh + 3; j < 92; j += 4) for (let i = bx + 2; i < bx + 8; i += 3) R.pset(i, j, noche > 0.5 ? hex('#f8e8a0') : hex('#5a7a9a')); }
  const mo = Math.round(((t * 40) % 200) - 60); R.rect(18, 60, 90, 61, hex('#8a8e9a')); R.rect(Math.max(18, mo), 54, Math.min(90, mo + 30), 59, hex('#e8e8f0')); for (let i = mo + 3; i < mo + 30; i += 5) if (i > 18 && i < 90) R.pset(i, 56, hex('#5ac8e8'));
  R.rect(53, 28, 54, 94, hex('#f4f0e8')); R.rect(18, 60, 90, 60, hex('#f4f0e8'));
  for (const [x0, x1] of [[16, 28], [80, 92]]) for (let y = 24; y < 92; y++) { const w = Math.round(Math.sin(y * 0.2 + t * 2) * 1); for (let x = x0 + w; x <= x1 + w; x++) R.pset(x, y, (x + y) % 6 === 0 ? hex('#ffffff') : hex('#f4a8b8')); }
  // la planta del alféizar que crece
  const pl = 6 + Math.round(ease(lapso) * 14); R.rect(48, 90, 58, 97, K); R.rect(49, 91, 57, 96, hex('#d87a4a'));
  for (let k = 0; k < pl; k++) { const y = 90 - k, x = 53 + Math.round(Math.sin(k * 0.5) * 1.5); R.pset(x, y, hex('#3a8a3a')); if (k % 3 === 2) { R.pset(x - 2, y, hex('#5aaa4a')); R.pset(x + 2, y - 1, hex('#5aaa4a')); R.pset(x - 1, y, hex('#5aaa4a')); R.pset(x + 1, y - 1, hex('#5aaa4a')); } }
  if (lapso >= 1) { R.disco(53, 90 - pl, 2, hex('#e8405a')); R.pset(53, 90 - pl, hex('#f0c040')); }
  // el calendario: las hojas vuelan en «four years later»
  const año = 2025 + Math.min(4, Math.floor(vuel + 0.001));
  hojaCal(169, 35, Math.min(2029, año + (vuel < 4 ? 1 : 0)));
  if (vuel < 4) { const f = vuel % 1, a = Math.floor(vuel);
    if (lapso <= 0) hojaCal(169, 35, 2025); else { const x = Math.round(169 + f * 40), y = Math.round(35 - f * 18 + f * f * 40); if (f < 0.95) hojaCal(x, y, 2025 + a, hex('#f4ecd8')); } }
  if (lapso > 0 && lapso < 1) for (let k = 0; k < 4; k++) { const u = (vuel - k) ; if (u < 0 || u > 1.6) continue; const x = Math.round(214 + u * 50 + k * 6), y = Math.round(40 + u * 70 + Math.sin(u * 9) * 4); R.rect(x, y, x + 6, y + 8, K); R.rect(x + 1, y + 1, x + 5, y + 7, hex('#fbf8f0')); R.rect(x + 1, y + 1, x + 5, y + 2, hex('#e8484a')); }
  // el reloj: las agujas dan vueltas
  const ang = t * 0.4 + ease(lapso) * 60, angH = t * 0.03 + ease(lapso) * 5;
  R.linea(235, 47, Math.round(235 + Math.cos(ang) * 8), Math.round(47 + Math.sin(ang) * 8), K); R.linea(235, 47, Math.round(235 + Math.cos(angH) * 5), Math.round(47 + Math.sin(angH) * 5), hex('#d84a4a')); R.pset(235, 47, K);
  // la radio de la balda con su luz
  if (Math.floor(t * 2) % 2) R.pset(148, 60, hex('#f0c040'));
  // la aspiradora robot que cruza el suelo
  const ax = Math.round(((t * 22) % 420) - 50); R.disco(ax, 172, 6, K); R.disco(ax, 171, 5, hex('#c8ccd8')); R.disco(ax, 170, 2, hex('#e84a4a')); R.rect(ax - 6, 173, ax + 6, 173, hex('#5a5e6a'));
  // Sue con el cesto de la ropa: entra, se para ante el calendario y sigue hacia el pasillo
  const en1 = ease(tramo(t, P11, MIRA)), sale = ease(tramo(t, LATER + 0.5, P12 + 0.2)), sx = Math.round(lerp(-20, 176, en1) + sale * 160), sy = 171;
  sombra(sx + 7, sy, 6, 0.25);
  const s = R.actor(QE.sueCasaQE, sx, sy, t, { dir: en1 >= 1 && sale <= 0 ? (t > CUAT - 0.3 ? -1 : 1) : 1, anda: (en1 > 0 && en1 < 1) || (sale > 0 && sale < 1), sostiene: [sx + 18, sy - 12], sorpresa: t > CUAT && t < LATER + 0.6 });
  const [mx, my] = s.mano, cd = s.mano[0] > sx + 7 ? 1 : -1;
  R.rect(mx - 6, my - 2, mx + 6, my + 6, K); R.rect(mx - 5, my - 1, mx + 5, my + 5, hex('#d8b878')); for (let i = mx - 4; i <= mx + 4; i += 2) R.linea(i, my, i, my + 4, hex('#b8945a'));
  R.rect(mx - 4, my - 4, mx + 3, my - 1, hex('#8ac8e8')); R.rect(mx - 1, my - 5, mx + 4, my - 2, hex('#f4f0e8')); R.pset(mx - 3, my - 4, hex('#bfe4f4'));
};

// ═══ 12 · el cuarto (ver cuarto12) ═══
const f12 = (t) => cuarto12(t, ZF);

const efectos = [[⟨0.5⟩, 'publico'], [⟨1.2⟩, 'flash'], [⟨2.45⟩, 'brillo'], [⟨3.0⟩, 'whoosh'],
  [⟨6.0⟩, 'motor'], [⟨8.15⟩, 'claxon'],
  [⟨10.7⟩, 'pop'], [⟨12.4⟩, 'jet'],
  [⟨14.0⟩, 'jet'], [⟨15.3⟩, 'trueno'], [⟨17.0⟩, 'whoosh'],
  [⟨21.95⟩, 'boing'], [⟨22.62⟩, 'palmada'],
  [⟨23.6⟩, 'lapiz'], [⟨25.82⟩, 'palmada'],
  [⟨28.85⟩, 'papel'], [⟨29.7⟩, 'papel'], [⟨30.58⟩, 'trueno'],
  [⟨33.1⟩, 'whoosh'], [⟨35.3⟩, 'guau'], [⟨36.9⟩, 'guau'],
  [⟨39.9⟩, 'brillo'], [⟨41.2⟩, 'pop'],
  [⟨42.8⟩, 'brillo'], [⟨44.1⟩, 'trueno'], [⟨47.2⟩, 'zumbido'],
  [⟨48.4⟩, 'pasos'], [⟨51.9⟩, 'papel'], [⟨52.3⟩, 'tic'],
  [⟨53.3⟩, 'puerta'], [⟨56.8⟩, 'brillo']];
const año = (t) => (t < P5 ? 2025 : t < P7 ? 2026 : t < P8 ? 1962 : 2025);
T.rodar(E, R, [[0, f1], [P2, f2], [P3, f3], [P4, f4], [P5, f5], [P6, f6], [P7, f7], [P8, f8], [P9, f9], [P10, f10], [P11, f11], [P12, f12]], { efectos, año });
'''

# ═══════════════════════════════════════════════ qe-invisible ═════════════════════════════════════════════════════════
INVIS = r'''
const I2 = ⟨4.12⟩, I3 = ⟨10.60⟩, I4 = ⟨16.80⟩, I5 = ⟨20.66⟩, I6 = ⟨24.40⟩, I7 = ⟨28.44⟩;
// los instantes del plano 12 de qe-fantasticos (en su tiempo), para congelar su último fotograma
const ZF = { abre: 53.28, halla: 55.44, extrano: 56.74, verde: 57.58, cara: 58.58 };
const TF = 60.239 - 1 / 30;
const congelado = capaBuf(() => cuarto12(TF, ZF));

// ═══ 1 · PAUSA: el cuarto de Franklin congelado en gris azulado; Atom llega volando y aterriza; en «invisible» toca a
//     Sue y se le queda solo el contorno que titila; en «comic book» salta una estrella de cómic con «!»; Atom se
//     encoge de hombros en «sounds» ═══
const i1 = (t) => {
  R.copiar(congelado());
  AT.pausa(R, tramo(t, 0.04, 0.34));
  const INV = ⟨1.28⟩, COM = ⟨2.38⟩, SUENA = ⟨3.24⟩;
  // Sue (la del umbral, x 141–156, y 123–153) se vuelve invisible: se tapa con el fondo y queda su contorno
  const v = tramo(t, INV, INV + 0.5);
  if (v > 0) { aparte(() => R.actor(QE.sueCasaQE, 141, 153, TF, { dir: 1, sostiene: [139, 133] }));
    const PU = hex('#5a6a7a'); for (let y = 118; y <= 154; y++) for (let x = 136; x <= 166; x++) if (TMP[y * 320 + x] && dz(x, y, v)) R.pset(x, y, mez(R.pget(x + 18 < 320 ? x + 18 : x, y), PU, 0.4));
    pegarTMP(0, t, 134, 116, 168, 156); }
  // la estrella de cómic
  const c = tramo(t, COM, COM + 0.25); if (c > 0 && t < SUENA + 0.6) { const cx = 214, cy = 72, r = Math.round(16 * ease(c));
    const P = []; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, rr = k % 2 ? r * 0.55 : r; P.push([Math.round(cx + Math.cos(a) * rr * 1.2), Math.round(cy + Math.sin(a) * rr)]); }
    R.poligono(P.map(([x, y]) => [x + (x > cx ? 1 : -1), y + (y > cy ? 1 : -1)]), K); R.poligono(P, hex('#f8d040')); if (r > 8) { R.poligono(P.map(([x, y]) => [Math.round(cx + (x - cx) * 0.6), Math.round(cy + (y - cy) * 0.6)]), hex('#e84a3a')); R.icono('!', cx - 2, cy - 7, hex('#ffffff'), K, 2); } }
  // Atom: llega volando y aterriza a la derecha
  if (t < 0.6) { const u = tramo(t, 0.05, 0.6); AT.luciernaga(R, lerp(300, 236, u), lerp(60, 120, u) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const cae = t < 0.78 ? (1 - tramo(t, 0.6, 0.78)) * 6 : 0;
  const pose = t < INV - 0.3 ? 'quieto' : t < COM ? 'senala' : t < SUENA ? 'saluda' : 'brazos';
  AT.atom(R, 236, 176 - cae, t, { s: 2, dir: -1, pose, cara: t > SUENA ? 'guino' : t > INV ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 2 · EL BANCO DE DUKE (fondo local, 2006): sobre la alfombrilla de corte, los anillos concéntricos de fibra; una
//     mano con pinzas va pegando piezas diminutas de cobre (una a cada golpecito) desde «engineers»; en «rings» Atom,
//     de pie en el banco, los señala; en «tiny pieces of copper» acerca la lupa y en el círculo se ven de cerca ═══
const banco = capaBuf(() => {
  // la pared de bloques pintados, con la ventana (el hueco lo pinta la escena) y el tablero de herramientas
  for (let y = 0; y < 104; y++) for (let x = 0; x < 320; x++) { const j = Math.floor(y / 8), off = j % 2 ? 8 : 0, b = y % 8 === 0 || (x + off) % 16 === 0; R.pset(x, y, b ? hex('#d8d4c8') : H(x >> 1, y >> 1, 61) < 0.06 ? hex('#ece8dc') : hex('#f2eee4')); }
  caja(14, 14, 94, 76, hex('#e8e4d8')); R.rect(17, 17, 91, 73, 0); R.rect(12, 76, 96, 80, K); R.rect(13, 77, 95, 79, hex('#c8c4b8'));
  // el tablero de agujeros con herramientas
  caja(156, 24, 248, 78, hex('#c8a878')); for (let y = 28; y < 76; y += 4) for (let x = 160; x < 246; x += 4) R.pset(x, y, hex('#8a6a46'));
  R.linea(166, 34, 172, 60, K); R.linea(172, 34, 166, 60, K); R.disco(166, 62, 2, hex('#e84a4a')); R.disco(172, 62, 2, hex('#e84a4a'));
  caja(184, 32, 200, 60, hex('#f0c040')); R.rect(187, 35, 197, 42, hex('#2a3a2a')); R.numero('20', 192, 41, { tam: 8, centro: true, color: hex('#8af0a0') }); R.disco(192, 52, 4, K); R.disco(192, 52, 3, hex('#5a5a6a'));
  R.linea(210, 32, 210, 66, K); R.rect(208, 30, 212, 34, hex('#5a5a6a')); R.linea(222, 30, 228, 66, K); R.linea(226, 30, 222, 66, K); R.disco(225, 30, 3, K);
  R.rect(234, 36, 244, 40, K); R.rect(235, 37, 243, 39, hex('#3a7ae8')); R.rect(236, 40, 242, 64, K); R.rect(237, 40, 241, 63, hex('#c8c8d4'));
  // la estantería con carretes de coaxial
  R.rect(100, 54, 146, 57, K); R.rect(101, 55, 145, 56, hex('#a8a8b4'));
  for (let k = 0; k < 3; k++) { const x = 108 + k * 15; R.disco(x, 46, 7, K); R.disco(x, 46, 6, [hex('#3a3a4a'), hex('#d87a3a'), hex('#4a8ae8')][k]); R.disco(x, 46, 2, hex('#c8c8d4')); }
  // el banco: tablero en perspectiva con la alfombrilla verde de corte
  for (let y = 104; y <= 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x >> 2, y, 62) < 0.1 ? hex('#5a4a3a') : hex('#6a5a46'));
  for (let y = 108; y <= 148; y++) { const u = (y - 108) / 40, xa = Math.round(70 - u * 14), xb = Math.round(250 + u * 14); for (let x = xa; x <= xb; x++) { const gx = (x - 160) / (1 + u * 0.35), lin = Math.abs(gx % 10) < 0.6 || (y - 108) % 6 === 0; R.pset(x, y, lin ? hex('#5aa86a') : hex('#3a8a5a')); } R.pset(xa, y, K); R.pset(xb, y, K); }
  R.rect(0, 150, 319, 156, K); R.rect(0, 151, 319, 154, hex('#8a7456')); R.rect(0, 151, 319, 151, hex('#a89070'));
  for (let k = 0; k < 4; k++) { const x0 = k * 80; caja(x0 + 2, 157, x0 + 77, 179, hex('#5a5e6a')); R.rect(x0 + 32, 166, x0 + 47, 168, K); R.rect(x0 + 33, 166, x0 + 46, 166, hex('#c8ccd8')); }
  // en el banco: el soldador en su soporte, la bobina de estaño, la taza y el cuaderno con un dibujo de anillos
  R.linea(262, 140, 286, 118, K); R.linea(263, 140, 287, 118, hex('#c8c8d4')); caja(256, 138, 276, 146, hex('#3a3a4a')); R.rect(286, 114, 292, 120, K); R.rect(287, 115, 291, 119, hex('#e84a3a'));
  R.disco(40, 136, 8, K); R.disco(40, 136, 7, hex('#c8c8d4')); R.disco(40, 136, 3, hex('#5a5a6a'));
  caja(14, 112, 30, 130, hex('#f4f0e8')); R.rect(30, 116, 33, 124, K); R.rect(15, 113, 29, 115, hex('#5a3a2a'));
  R.poligono([[276, 124], [314, 120], [318, 146], [280, 148]], K); R.poligono([[277, 125], [313, 121], [317, 145], [281, 147]], hex('#fbf6e8'));
  for (let k = 0; k < 3; k++) { for (let a = 0; a < 40; a++) { const p = a / 40 * Math.PI * 2; R.pset(Math.round(298 + Math.cos(p) * (4 + k * 4)), Math.round(134 + Math.sin(p) * (2 + k * 2)), hex('#5a6aa8')); } }
});
// los anillos (vista oblicua): centro (cx, cy); n piezas de cobre pegadas
const ANI = [[64, 18], [50, 14], [36, 10]];
const PZ = (cx, cy) => { const L = []; for (const [rx, ry] of ANI) { const m = Math.round(rx / 4); for (let i = 0; i < m; i++) { const p = 0.15 + i / (m - 1) * (Math.PI - 0.3); L.push([Math.round(cx + Math.cos(p) * rx), Math.round(cy + Math.sin(p) * ry) - 5]); } } return L.sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const anillos = (cx, cy, t, n) => {
  // la base de espuma azul
  for (let y = cy - 24; y <= cy + 24; y++) for (let x = cx - 72; x <= cx + 72; x++) { const d = ((x - cx) / 72) ** 2 + ((y - cy) / 24) ** 2; if (d <= 1) R.pset(x, y, d > 0.92 ? K : H(x, y, 63) < 0.2 ? hex('#4a6ac8') : hex('#5a7ad8')); }
  let k = 0;
  for (const [rx, ry] of ANI) {
    // la pared del anillo: banda de fibra de 9 px de alto, de atrás hacia delante
    for (let a = 0; a < 360; a += 1) { const p = a / 180 * Math.PI, x = Math.round(cx + Math.cos(p) * rx), y0 = Math.round(cy + Math.sin(p) * ry), del = Math.sin(p) > 0;
      if (!del) for (let j = 0; j < 9; j++) R.pset(x, y0 - j, j === 8 ? hex('#f4e8b0') : hex('#c8b870')); }
    for (let a = 0; a < 360; a += 1) { const p = a / 180 * Math.PI, x = Math.round(cx + Math.cos(p) * rx), y0 = Math.round(cy + Math.sin(p) * ry), del = Math.sin(p) > 0;
      if (del) for (let j = 0; j < 9; j++) R.pset(x, y0 - j, j === 8 ? hex('#f4e8b0') : j === 0 ? hex('#8a7a40') : hex('#d8c880')); }
  }
  // las piezas de cobre por delante, de izquierda a derecha (las últimas, a la derecha, las pega la mano)
  for (const [x, y] of PZ(cx, cy)) { if (k++ >= n) break; R.rect(x - 1, y - 1, x + 1, y + 1, hex('#a85a20')); R.pset(x, y, hex('#f0a060')); R.pset(x - 1, y - 1, hex('#ffd0a0')); }
  // el cilindro de cobre del centro
  R.rect(cx - 13, cy - 22, cx + 13, cy, K); R.rect(cx - 12, cy - 22, cx + 12, cy, hex('#c87a3a')); R.rect(cx - 12, cy - 22, cx - 8, cy, hex('#e8a060')); R.rect(cx + 8, cy - 22, cx + 12, cy, hex('#984a20'));
  for (let x = cx - 13; x <= cx + 13; x++) { const d = Math.sqrt(Math.max(0, 1 - ((x - cx) / 13) ** 2)) * 4; R.pset(x, Math.round(cy - 22 - d), K); R.pset(x, Math.round(cy - 22 + d), K); R.pset(x, Math.round(cy + d), K); for (let y = Math.round(cy - 22 - d) + 1; y < cy - 22 + d; y++) R.pset(x, y, hex('#f0b070')); }
  return k;
};
const i2 = (t) => {
  R.copiar(banco());
  const RINGS = ⟨7.22⟩, TINY = ⟨9.46⟩, ING = ⟨5.18⟩;
  // por la ventana: el edificio de piedra gótico del campus, árboles y nubes que pasan
  R.recorte([17, 17, 91, 73]);
  degradado(17, 17, 91, 73, hx('#8ac8ec', '#a8d8f0', '#c8e4f0'));
  for (const [x0, y, w, v] of [[10, 26, 24, 2], [60, 22, 18, 3.4], [40, 36, 14, 1.4]]) nube3(((x0 + t * v) % 110) + 4, y, w, hx('#c8d4e0', '#e8eef4', '#ffffff'));
  R.poligono([[30, 74], [30, 46], [40, 38], [50, 46], [50, 74]], hex('#a89878')); R.poligono([[52, 74], [52, 30], [58, 20], [64, 30], [64, 74]], hex('#b8a888')); R.poligono([[66, 74], [66, 48], [80, 48], [80, 74]], hex('#a89878'));
  for (const [x, y] of [[38, 52], [44, 52], [56, 36], [60, 36], [56, 50], [60, 50], [70, 54], [76, 54]]) { R.disco(x, y, 2, hex('#3a3a4a')); R.pset(x, y - 2, hex('#5a5a6a')); }
  for (const [x, r] of [[22, 9], [86, 10]]) { const w = Math.round(Math.sin(t * 1.5 + x) * 1); R.disco(x + w, 62, r, hex('#3a7a36')); R.disco(x + w - 2, 59, r - 4, hex('#5a9a46')); }
  R.recorte(null);
  // el humo del soldador
  for (let k = 0; k < 6; k++) { const u = (t * 0.5 + k / 6) % 1; R.pset(Math.round(289 + Math.sin(u * 8 + k) * 3), Math.round(112 - u * 30), u < 0.5 ? hex('#e8e8f0') : hex('#c8ccd8')); }
  // el vapor de la taza
  for (let k = 0; k < 3; k++) { const u = (t * 0.6 + k / 3) % 1; R.pset(Math.round(22 + Math.sin(u * 7 + k) * 2), Math.round(110 - u * 14), hex('#ffffff')); }
  // los anillos y las piezas que se van pegando
  const cx = 162, cy = 132, L = PZ(cx, cy), N = L.length, n = N - 8 + Math.min(8, Math.floor(tramo(t, ING, TINY + 0.6) * 8));
  anillos(cx, cy, t, n);
  // la mano con las pinzas (de alguien fuera de cuadro, abajo a la derecha): pega la pieza siguiente
  if (n < N) { const [px, py] = L[n], fase = (tramo(t, ING, TINY + 0.6) * 8) % 1, ba = Math.round(Math.max(0, Math.cos(fase * Math.PI * 2)) * 5), wx = px + 24, wy = py - 10 - ba;
    T.brazo(R, 336, 178, wx, wy, '#3a5a8a', -1, { codo: [Math.round((336 + wx) / 2 + 6), Math.round(Math.max(178, wy) - 14)] });
    R.linea(wx - 10, wy + 2, px + 1, py - 1 - ba, K); R.linea(wx - 10, wy + 4, px + 2, py - ba, hex('#c8ccd8')); R.linea(wx - 9, wy + 1, px + 1, py - 2 - ba, hex('#e8e8f0'));
    R.rect(px, py - 2 - ba, px + 2, py - ba, hex('#a85a20'));
    if (ba < 1) destello(px + 1, py - 1, 2, hex('#ffd0a0')); }
  // Atom, de pie en el banco a la izquierda: señala en «rings» y acerca la lupa en «tiny»
  const pose = t < RINGS - 0.2 ? 'quieto' : t < TINY - 0.3 ? 'senala' : 'sostiene';
  const a = AT.atom(R, 62, 150, t, { s: 2, dir: 1, pose, cara: t > TINY ? 'sorpresa' : 'normal', habla: voz(t) });
  if (pose === 'sostiene') { const [mx, my] = a.mano; AT.lupa(R, mx, my, 2, 1);
    const z = tramo(t, TINY, TINY + 0.4), zx = 112, zy = 58, zr = Math.round(26 * ease(z));
    if (zr > 2) { for (let y = zy - zr - 1; y <= zy + zr + 1; y++) for (let x = zx - zr - 1; x <= zx + zr + 1; x++) { const d = Math.hypot(x - zx, y - zy); if (d <= zr + 1) R.pset(x, y, d > zr ? K : hex('#d8c880')); }
      R.recorte([zx - zr, zy - zr, zx + zr, zy + zr]);
      for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) { const x = zx + i * 11 - 4, y = zy + j * 13 - 4;
        for (let q = 0; q < 9; q++) { R.pset(x + q, y, hex('#e88a3a')); R.pset(x + q, y + 8, hex('#e88a3a')); R.pset(x, y + q, hex('#e88a3a')); if (q < 3 || q > 5) R.pset(x + 8, y + q, hex('#e88a3a')); }
        R.pset(x + 1, y + 1, hex('#ffd0a0')); }
      R.recorte(null); R.linea(zx - 14, zy + zr + 2, mx - 2, my - 8, K);
      for (let a2 = 0; a2 < 100; a2++) { const p = a2 / 100 * Math.PI * 2; R.pset(Math.round(zx + Math.cos(p) * (zr + 1)), Math.round(zy + Math.sin(p) * (zr + 1)), K); if (p > 3.6 && p < 4.6) R.pset(Math.round(zx + Math.cos(p) * (zr - 2)), Math.round(zy + Math.sin(p) * (zr - 2)), hex('#ffffff')); } } }
};

// ═══ 3 · LAS ONDAS (desde arriba): desde «bent microwaves» las ondas avanzan desde la bocina, rodean el cilindro y se
//     juntan detrás; en «river's water» a Atom se le ocurre el río que rodea la piedra (burbuja); en «joined them back
//     together» un brillo marca dónde se vuelven a juntar ═══
const OD = { encuadre: 'duke', camara: 'ondas' };
const i3 = (t) => {
  const BENT = ⟨11.22⟩, RIO = ⟨13.94⟩, JUNTA = ⟨15.86⟩;
  T.pausas(R, t, { ...OD, ondas: tramo(t, BENT - 0.3, RIO + 0.4) });
  const j = tramo(t, JUNTA, JUNTA + 0.8); if (j > 0) { luz(214, 96, 18, hex('#ffffff'), 0.5 * (1 - j * 0.5)); aros(214, 96, j, 4, 24, hex('#ffffff'), 2, 1); destello(214, 96, 4, hex('#fff4b0')); }
  const a = AT.atom(R, 268, 174, t, { s: 2, dir: -1, pose: t < BENT ? 'quieto' : t < RIO - 0.2 ? 'senala' : t < JUNTA ? 'piensa' : 'senala', cara: t > JUNTA ? 'sonrisa' : 'normal', habla: voz(t) });
  // la burbuja del río y la piedra
  const b = tramo(t, RIO - 0.15, RIO + 0.2) * (1 - tramo(t, JUNTA + 0.3, JUNTA + 0.6));
  if (b > 0.05) { const x0 = 200, y0 = 34, x1 = 266, y1 = 80; burbuja(x0, y0, x1, y1, a.centro[0] - 10, a.centro[1] - 18);
    R.recorte([x0 + 6, y0 + 6, x1 - 6, y1 - 6]);
    for (let y = y0 + 6; y <= y1 - 6; y++) for (let x = x0 + 6; x <= x1 - 6; x++) { const dx = x - 233, dy = (y - 57) * 1.4, d = Math.hypot(dx, dy), ph = (x - t * 30) * 0.4 + Math.atan2(dy, dx) * (d < 18 ? 2 : 0) * Math.exp(-d / 14); if (((x - x0) / (x1 - x0)) ** 2 * 0 + 0 === 0) R.pset(x, y, Math.sin(ph + y * 0.6 * (1 - Math.exp(-d / 10))) > 0.75 ? hex('#e8f8ff') : hex('#5aa8e8')); }
    R.disco(233, 57, 7, K); R.disco(233, 57, 6, hex('#8a8a96')); R.disco(231, 55, 3, hex('#b8b8c4'));
    R.recorte(null); }
  T.pausasDelante(R, t, OD);
};

// ═══ 4 · EL ANALIZADOR (fondo local): en la pantalla, la señal que rebota en el cilindro es un pico alto; una mano
//     pulsa el botón de los anillos en «reflected» y en «far less» el pico se encoge (queda el fantasma del de antes);
//     Atom, de pie en el banco, lo señala y sonríe ═══
const analizador = capaBuf(() => {
  for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x >> 1, y >> 1, 71) < 0.05 ? hex('#c4c8cc') : y < 6 ? hex('#a8acb4') : hex('#cfd3d6'));
  R.rect(0, 6, 319, 7, hex('#9a9ea8'));
  // el corcho con gráficas clavadas, el reloj de pared y la tubería
  caja(6, 20, 70, 44, hex('#c8985a')); for (let k = 0; k < 40; k++) R.pset(8 + Math.round(H(k, 1, 73) * 60), 22 + Math.round(H(k, 2, 73) * 20), hex('#a8784a'));
  caja(10, 23, 34, 41, hex('#fbf8f0')); for (let x = 12; x < 33; x++) R.pset(x, Math.round(36 - Math.exp(-(((x - 22) / 3) ** 2)) * 10), hex('#3a5aa8')); R.pset(22, 23, hex('#e84a4a'));
  caja(40, 25, 66, 42, hex('#f4f0d8')); for (let j = 0; j < 4; j++) R.rect(43, 29 + j * 3, 43 + 6 + j * 4, 30 + j * 3, hex('#5a8a5a')); R.pset(53, 25, hex('#3a8ae8'));
  R.disco(250, 28, 9, K); R.disco(250, 28, 8, hex('#fbf8f0')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(250 + Math.cos(a) * 6), Math.round(28 + Math.sin(a) * 6), K); } R.linea(250, 28, 250, 23, K); R.linea(250, 28, 254, 30, K);
  R.rect(308, 48, 313, 131, K); R.rect(309, 48, 312, 131, hex('#b8bcc4')); R.rect(309, 48, 309, 131, hex('#dcdfe4')); for (const y of [70, 110]) R.rect(306, y, 315, y + 3, hex('#8a8e98'));
  // el aparato (por debajo de la zona de Atom): carcasa beige, pantalla, botonera, rejilla
  R.rect(80, 48, 306, 130, K); R.rect(81, 49, 305, 129, hex('#d8d0bc')); R.rect(81, 49, 305, 51, hex('#f0eadc')); R.rect(81, 126, 305, 129, hex('#b8b09c'));
  R.rect(92, 56, 222, 122, K); R.rect(94, 58, 220, 120, hex('#0e2a1e'));
  for (let x = 96; x < 220; x += 14) for (let y = 60; y < 120; y += 2) R.pset(x, y, hex('#1e4a32'));
  for (let y = 60; y < 120; y += 12) for (let x = 96; x < 220; x += 2) R.pset(x, y, hex('#1e4a32'));
  for (let k = 0; k < 4; k++) for (let i = 0; i < 3; i++) { const x = 236 + i * 20, y = 62 + k * 15; R.disco(x, y, 5, K); R.disco(x, y, 4, i === 1 && k === 3 ? hex('#3a8ae8') : hex('#5a5a66')); R.pset(x - 1, y - 2, hex('#a8a8b4')); }
  for (let k = 0; k < 6; k++) { caja(232 + k * 12, 118, 240 + k * 12, 124, hex('#3a3a4a')); }
  R.rect(84, 100, 89, 122, hex('#b8b09c')); for (let y = 102; y < 122; y += 2) R.linea(84, y, 89, y, hex('#9a927e'));
  // los coaxiales que salen por arriba y la bocina de cobre sobre su soporte
  R.linea(150, 48, 140, 20, K); R.linea(151, 48, 141, 20, hex('#3a3a4a')); R.linea(200, 48, 230, 24, K); R.linea(201, 48, 231, 24, hex('#3a3a4a'));
  // el banco
  for (let y = 130; y <= 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x >> 2, y, 72) < 0.1 ? hex('#3a3430') : hex('#4a4440'));
  R.rect(0, 150, 319, 156, K); R.rect(0, 151, 319, 154, hex('#5a524a')); R.rect(0, 151, 319, 151, hex('#7a7068'));
  for (let k = 0; k < 4; k++) { const x0 = k * 80; caja(x0 + 2, 157, x0 + 77, 179, hex('#4a4e5a')); R.rect(x0 + 32, 166, x0 + 47, 168, K); R.rect(x0 + 33, 166, x0 + 46, 166, hex('#a8acb8')); }
  // en el banco: el cilindro con sus anillos (maqueta), el cuaderno, el bolígrafo y conectores
  caja(14, 128, 46, 146, hex('#fbf6e8')); for (let k = 0; k < 4; k++) R.rect(18, 132 + k * 3, 42, 132 + k * 3, hex('#c8c0b0')); R.linea(18, 142, 40, 136, hex('#3a5aa8'));
  R.linea(50, 146, 66, 140, K); R.linea(50, 145, 66, 139, hex('#3a5aa8'));
  for (let k = 0; k < 3; k++) { const x = 286 + k * 8; R.rect(x, 140, x + 4, 146, K); R.rect(x + 1, 141, x + 3, 145, hex('#e8c040')); }
});
const i4 = (t) => {
  R.copiar(analizador());
  const BOTON = ⟨18.64⟩, MENOS = ⟨19.72⟩;
  const baja = ease(tramo(t, MENOS - 0.1, MENOS + 0.6));
  // la traza: ruido de fondo y el pico del reflejo en la frecuencia de los anillos (x ≈ 158)
  R.recorte([94, 58, 220, 120]);
  const pico = lerp(52, 9, baja), fan = baja > 0 ? 52 : 0;
  for (let x = 96; x < 220; x++) { const g = Math.exp(-(((x - 158) / 7) ** 2)), ru = Math.sin(x * 1.7 + t * 20) * 1.2 + Math.sin(x * 0.5 - t * 7) * 1.2;
    if (fan) { const yf = Math.round(114 - fan * g + ru * 0.5); if (x % 2) R.pset(x, yf, hex('#2a6a4a')); }
    const y = Math.round(114 - pico * g + ru); R.pset(x, y, hex('#6af0a0')); R.pset(x, y + 1, hex('#2aa86a')); }
  // la marca que sigue el pico
  const my = Math.round(114 - pico - 6); R.poligono([[154, my - 5], [162, my - 5], [158, my]], hex('#f0e060'));
  if (baja > 0) R.numero('-' + Math.round(baja * 20), 196, 72, { tam: 8, centro: true, color: hex('#6af0a0') });
  R.recorte(null);
  // el piloto del botón que se enciende
  if (t > BOTON) { R.disco(256, 107, 4, hex('#3ae880')); luz(256, 107, 8, hex('#aaffcc'), 0.5); }
  // la mano que pulsa el botón de los anillos
  const p = ease(tramo(t, BOTON - 0.6, BOTON)) - ease(tramo(t, BOTON + 0.3, BOTON + 0.9)) * 0.6;
  if (p > 0) T.brazo(R, 336, 178, Math.round(lerp(326, 264, p)), Math.round(lerp(170, 112, p)), '#7a5a8a', -1, { codo: [Math.round(lerp(338, 300, p)), Math.round(lerp(186, 152, p))] });
  // Atom, de pie en el banco a la izquierda
  AT.atom(R, 46, 150, t, { s: 2, dir: 1, pose: t < BOTON ? 'senala' : t < MENOS + 0.6 ? 'brazos' : 'senala', cara: t > MENOS ? 'sonrisa' : 'normal', habla: voz(t) });
};

// ═══ 5 · GAG, EN EL ESTUDIO DE ATOM: en «Though» le cae encima una capa de anillos de cobre; en «only for those
//     waves» presume, muy ufano, de invisible; en «your eyes could still see it» solo le desaparecen los zapatos: se
//     mira los pies y sale una «?» ═══
const OE = { encuadre: 'estudio', camara: 'general' };
const capaCobre = (cx, su, t, cae) => { const y0 = Math.round(su - 29 - (1 - cae) * 100), w = Math.round(Math.sin(t * 3) * 1), hb = 22;
  const P = [[cx - 10, y0], [cx + 10, y0], [cx + 20 + w, y0 + hb], [cx - 20 + w, y0 + hb]];
  R.poligono(P.map(([a, b]) => [a + (a < cx ? -1 : 1), b + (b > y0 ? 1 : -1)]), K); R.poligono(P, hex('#7a3a14'));
  // la malla de anillitos partidos de cobre
  for (let j = 0; j < 6; j++) { const yy = y0 + 2 + j * 4, hw = 9 + j * 2; for (let i = -hw; i <= hw - 2; i += 4) { const x = cx + i + w * (j > 2 ? 1 : 0); R.rect(x, yy, x + 2, yy + 2, hex('#e88a3a')); R.pset(x + 1, yy + 1, hex('#7a3a14')); R.pset(x, yy, hex('#ffc890')); } }
  for (let y = y0 + 1; y < y0 + hb; y++) R.pset(Math.round(cx - 10 - (y - y0) * 10 / hb) + w, y, hex('#ffb070')); };
const cuelloCobre = (cx, su, cae) => { if (cae < 1) return; R.rect(cx - 9, su - 30, cx + 9, su - 28, K); R.rect(cx - 8, su - 29, cx + 8, su - 29, hex('#e88a3a')); R.pset(cx, su - 29, hex('#f0d040')); R.pset(cx - 1, su - 29, hex('#ffffff')); };
const i5 = (t) => {
  const g = T.estudio(R, t, OE);
  const CAE = ⟨20.66⟩, PRES = ⟨21.22⟩, OJOS = ⟨22.96⟩, SIN = ⟨23.36⟩;
  const x = 168, su = g.suelo + 10;
  const fondo = R.buf.slice();
  const cae = ease(tramo(t, CAE - 0.1, CAE + 0.3));
  // la capa por detrás del cuerpo de Atom
  if (cae > 0) capaCobre(x, su, t, cae);
  const pose = t < CAE + 0.3 ? 'quieto' : t < OJOS ? 'brazos' : t < SIN + 0.5 ? 'quieto' : 'brazos';
  AT.atom(R, x, su, t, { s: 2, dir: t > SIN && t < SIN + 1.2 ? 1 : -1, pose, cara: t < PRES ? 'sorpresa' : t < SIN ? 'guino' : t < SIN + 1.2 ? 'sorpresa' : 'triste', habla: voz(t) });
  cuelloCobre(x, su, cae);
  // los zapatos desaparecen (se vuelve a poner el fondo en su sitio)
  const z = tramo(t, SIN - 0.05, SIN + 0.25);
  if (z > 0) for (let y = su - 4; y <= su + 1; y++) for (let xx = x - 14; xx <= x + 14; xx++) if (dz(xx, y, z) && y >= 0 && y < 180) R.pset(xx, y, fondo[y * 320 + xx]);
  if (t > SIN && t < SIN + 0.3) aros(x, su - 2, tramo(t, SIN, SIN + 0.3), 4, 20, hex('#ffffff'), 2, 0.4);
  // presume: destellos alrededor
  if (t > PRES && t < OJOS) for (let k = 0; k < 3; k++) { const u = ((t - PRES) * 1.5 + k / 3) % 1; destello(x - 30 + k * 30, su - 70 + Math.round(Math.sin(k * 2) * 10), u < 0.5 ? 3 : 2, hex('#fff4b0')); }
  if (t > SIN + 0.3) R.icono('?', x + 20, su - 82, hex('#e8b830'), K, 2);
  T.estudioDelante(R, t, OE);
};

// ═══ 6 · EL LABORATORIO DE DUKE (2006): un ingeniero ajusta las placas; una estudiante toma notas; en «David Smith»
//     el científico se vuelve, en «warned» levanta el dedo y en «far from clear» le sale una «?»; la estudiante baja la
//     libreta; Atom asiente con la mano en la barbilla ═══
const ODG = { encuadre: 'duke', camara: 'general' };
const i6 = (t) => {
  const g = T.pausas(R, t, ODG), su = g.suelo, DAV = ⟨25.52⟩, AVISA = ⟨26.48⟩, LEJOS = ⟨27.20⟩;
  const ajusta = t < DAV;
  // los dos están DETRÁS del banco: se pintan aparte y se pegan solo por encima del tablero (y < 118)
  aparte(() => { R.actor(EL.cientifico, 148, 128, t, { dir: ajusta ? -1 : 1, sostiene: ajusta ? [140, 111 + Math.round(Math.sin(t * 6))] : undefined, dedo: t > AVISA, habla: t > DAV && voz(t) > 0.3 });
    R.actor(EL.estudiante, 198, 128, t, { dir: -1, sonrisa: t < AVISA, triste: t > LEJOS, sorpresa: t > AVISA && t < LEJOS }); });
  pegarTMP(1, t, 130, 80, 230, 117);
  if (ajusta) for (let k = 0; k < 2; k++) if (Math.sin(t * 6 + k * 3) > 0.6) destello(132 + k * 6, 108, 2, hex('#fff4b0'));
  if (t > LEJOS) R.icono('?', 152, 70 - Math.round(Math.sin((t - LEJOS) * 4) * 2), hex('#e8b830'), K, 2);
  AT.atom(R, 252, su + 2, t, { s: 2, dir: -1, pose: t < AVISA ? 'senala' : 'piensa', cara: t > LEJOS ? 'triste' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, ODG);
};

// ═══ 7 · EL CAMPUS: una capa de luz plateada flota sobre el paseo; en «reach» Atom salta a por ella y no llega; en
//     «invisibility» la capa se vuelve transparente; en «cloak» se aleja volando hacia la izquierda; Atom se encoge de
//     hombros y le dice adiós con la mano ═══
const OCA = { encuadre: 'campus' };
const capaLuz = (x, y, t, a) => aparte(() => {
  const w = (k) => Math.round(Math.sin(t * 3 + k) * 2), P = [[x - 6, y - 14], [x + 6, y - 14], [x + 12 + w(1), y + 10], [x + 18 + w(2), y + 24], [x + 4, y + 20 + w(3)], [x - 6, y + 26 + w(4)], [x - 18 + w(5), y + 22], [x - 12 + w(6), y + 8]];
  R.poligono(P.map(([a1, b]) => [a1 + (a1 < x ? -1 : 1), b + 1]), K); R.poligono(P, hex('#c8ccd8'));
  for (let k = 0; k < 4; k++) R.linea(x - 6 + k * 4, y - 10, x - 12 + k * 8 + w(k), y + 22, hex('#a8acc0'));
  R.rect(x - 7, y - 16, x + 7, y - 14, K); R.rect(x - 6, y - 15, x + 6, y - 15, hex('#eef0f8')); R.rect(x - 1, y - 16, x + 1, y - 14, hex('#e8c040')); R.pset(x, y - 15, hex('#fff4b0'));
  for (let k = 0; k < 6; k++) { const px = x - 10 + Math.round(H(k, 1, 81) * 20), py = y - 8 + Math.round(H(k, 2, 81) * 28); if (Math.sin(t * 6 + k) > 0) R.pset(px, py, hex('#ffffff')); } });
const i7 = (t) => {
  const g = T.universidad(R, t, OCA), REACH = ⟨29.10⟩, INVI = ⟨29.60⟩, CAPA = ⟨31.26⟩;
  // la capa: flota, se vuelve transparente en «invisibility» y se va en «cloak»
  const va = ease(tramo(t, CAPA - 0.3, CAPA + 2.4)), cx = Math.round(lerp(150, -40, va) + Math.sin(t * 1.3) * 4), cy = Math.round(lerp(66, 44, va) - ease(tramo(t, REACH, REACH + 0.3)) * 6 + Math.sin(t * 2) * 2);
  const vis = 1 - tramo(t, INVI, INVI + 0.4) * 0.85 + tramo(t, ⟨30.46⟩, CAPA) * 0.85;
  if (va < 1) { luz(cx, cy, 22, hex('#e8f0ff'), 0.25); capaLuz(cx, cy, t, vis); pegarTMP(Math.min(1, vis), t, Math.max(1, cx - 26), Math.max(1, cy - 26), Math.min(318, cx + 26), Math.min(178, cy + 32)); }
  // Atom: salta en «reach», cae; se encoge de hombros y dice adiós
  const s1 = tramo(t, REACH - 0.05, REACH + 0.55), s2 = tramo(t, ⟨30.5⟩, ⟨31.0⟩), sal = Math.sin(s1 * Math.PI) * 26 + Math.sin(s2 * Math.PI) * 14;
  const pose = sal > 2 ? 'brazos' : t < REACH - 0.3 ? 'senala' : t < CAPA + 0.5 ? 'quieto' : t < CAPA + 2.4 ? 'brazos' : 'saluda';
  sombra(150, 160, 10, 0.25 * (1 - sal / 30));
  AT.atom(R, 150, 160 - sal, t, { s: 2, dir: va > 0.1 ? -1 : 1, pose, cara: sal > 2 ? 'sorpresa' : t > CAPA + 0.5 ? 'triste' : 'normal', habla: voz(t) });
  if (t > CAPA + 0.6 && t < CAPA + 2.4) R.icono('?', 172, 74, hex('#e8b830'), K, 2);
  T.universidadDelante(R, t, OCA);
};

const efectos = [[0.06, 'tapestop'], [⟨1.3⟩, 'brillo'], [⟨2.42⟩, 'pop'],
  [⟨5.3⟩, 'golpecito'], [⟨6.6⟩, 'golpecito'], [⟨7.9⟩, 'golpecito'], [⟨9.5⟩, 'brillo'],
  [⟨11.25⟩, 'zumbido'], [⟨14.0⟩, 'burbujas'], [⟨15.9⟩, 'brillo'],
  [⟨18.66⟩, 'interruptor'], [⟨19.75⟩, 'bip'],
  [⟨20.66⟩, 'whoosh'], [⟨21.3⟩, 'brillo'], [⟨23.38⟩, 'pop'],
  [⟨26.5⟩, 'aviso'],
  [⟨29.1⟩, 'boing'], [⟨30.5⟩, 'boing'], [⟨31.3⟩, 'whoosh']];
T.rodar(E, R, [[0, i1], [I2, i2], [I3, i3], [I4, i4], [I5, i5], [I6, i6], [I7, i7]], { efectos, año: (t) => (t < I2 ? 2025 : 2006) });
'''

E = {}
E['qe-fantasticos'] = ('Los 4 Fantásticos', '''// QE-FANTASTICOS (frases 16–17): los 4 Fantásticos y dónde los dejamos. Doce planos:
// 1. el desfile de 828: los cuatro en la carroza saludan; «flash» del fotógrafo; la estrella del 4 en «Fantastic Four»;
// Johnny se enciende; la espiral azul en «another universe»;  2. la avenida: la avioneta con la pancarta 828 en «Earth
// 828»; el descapotable pita en «1960s»;  3. el cine (2025): en la pantalla, «2025» y el cohete que despega en «first
// steps»;  4. el espacio: Galactus se inclina sobre el planeta 828; el cohete llega en «saved»; los ojos en «Galactus»;
// su sombra en «eats worlds»; el portal se lo traga;  5. la valla de la granja: Reed habla a Steve en «asks Steve» y en
// «stretches like rubber» el brazo se estira por encima de la valla y se dan la mano;  6. la pizarra de la universidad:
// el joven Victor escribe y en «close friends» choca la mano con el joven Reed;  7. las viñetas (1962): entran en
// «comics» y Reed y Doom se plantan cara en «rivals»;  8. la terraza: la Antorcha entra volando en «Johnny Storm» y da la
// voltereta; el perro llega en «Ben Grimm» y la Cosa lo acaricia; salta en «Orange Rock»;  9. el cuarto de día: Sue,
// invisible, aparece en «Invisible Woman» y hace cosquillas a Franklin en «Mother»;  10. la azotea: el bebé brilla en
// «power»; Galactus asoma y ofrece el trueque en «offered»; Sue levanta su campo en «taking him»;  11. la cocina: las
// hojas del calendario vuelan en «four years later»;  12. el cuarto: Sue abre la puerta en «walks» y encuentra a
// Franklin con la silueta de capa verde, de espaldas y sin cara, que le pasa un cubo en «stranger».''',
    IMPORTS + W('qe-fantasticos', COMUN + CUARTO + FANT + FANT2))
E['qe-invisible'] = ('La capa de Duke', '''// QE-INVISIBLE (frase 18), PAUSA «fíjate»: la capa de anillos de Duke (2006) solo funciona con las microondas. Siete
// planos:  1. el cuarto de Franklin congelado en gris azulado: Atom llega; Sue se vuelve contorno en «invisible»; la
// estrella de cómic en «comic book»;  2. el banco de Duke: una mano pega piezas de cobre en los anillos; Atom los señala
// en «rings» y en «tiny pieces» la lupa;  3. las ondas desde arriba: rodean el cilindro desde «bent»; la burbuja del río
// en «river's»; el brillo donde se juntan en «joined»;  4. el analizador: la mano pulsa el botón en «reflected» y el
// pico del reflejo se encoge en «far less»;  5. GAG: a Atom le cae la capa de anillos en «Though», presume en «only for
// those waves» y en «still see it» solo le desaparecen los zapatos;  6. el laboratorio: el científico avisa con el dedo
// en «warned» y la «?» en «far from clear»;  7. el campus: Atom salta a por la capa de luz en «reach», se vuelve
// transparente en «invisibility» y se va en «cloak».''',
    IMPORTS + W('qe-invisible', COMUN + CUARTO + INVIS))
