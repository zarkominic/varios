E = {}

# lo que comparten las dos escenas: apoyo (sombra pegada), destellos, agua, polvo y personajes de espaldas
COMUN = r'''
import { figura } from '/atomo/plato/escenas/mini-chibi.js';
const K = hex('#1a1424'), BL = hex('#ffffff'), bi = Math.round, H = (...v) => v.map((q) => hex(q)), lim = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v));
const li = (t, p, q) => lim((t - p) / Math.max(1e-6, q - p)), su = (t, p, q) => { const u = li(t, p, q); return u * u * (3 - 2 * u); }, bum = (t, p, d) => (t > p && t < p + d ? Math.sin((t - p) / d * Math.PI) : 0), entre = (t, p, q) => t >= p && t < q;
const mz = (p, q, u) => { u = lim(u); const f = (d) => bi(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const pon = (x, y, c, u = 1) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mz(R.pget(x, y), c, u)); };
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = bi(x); y = bi(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) pon(x + i, y + j, K, 0.42 / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = bi(x); y = bi(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1, al = o.salto ?? 0; if (o.sombra !== false) sombra(x, y, bi(7 * s), al); return T.AT.atom(R, bi(x), bi(y - al), t, { ...o, s }); };
// el mismo personaje de espaldas: el pelo le tapa la cara (el sombrero se queda)
const ES = new Map(), espaldas = (d) => { if (!ES.has(d)) ES.set(d, { ...d, cab: d.cab.map((f) => f.replace(/[Ss]/g, 'H')), sinCara: true, mejillas: null, delante: null }); return ES.get(d); };
// un trazo con contorno (cañas, mangos)
const palo = (x0, y0, x1, y1, C2 = H('#d8a868', '#8a5a34'), g = 1) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(1, Math.ceil(L * 1.5)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; for (const bo of [1, 0]) for (let i = 0; i <= n; i++) for (let w = -bo; w <= g + bo; w++) pon(x0 + (x1 - x0) * i / n + nx * w, y0 + (y1 - y0) * i / n + ny * w, bo ? K : C2[w > 0 ? 1 : 0]); };
// un resplandor tramado, un destello de cuatro puntas y el polvo de un golpe
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > by(x, y) * 0.9) R.pset(x, y, mz(R.pget(x, y), c, Math.min(0.62, g * f))); } };
const chispa = (x, y, r = 3, c = hex('#fff6c8')) => { r = bi(r); if (r <= 0) return; for (let i = -r; i <= r; i++) { const u = 1 - Math.abs(i) / (r + 1); pon(x + i, y, c, u); pon(x, y + i, c, u); } pon(x, y, BL); };
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f2e4bc', '#d0ba8c']) => { const u = (t - t0) / 0.7; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (6 + hs(i, k, 4) * 14) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 2; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b <= r * r) pon(X + a, Y + b, hex(col[i & 1])); } };
const sudor = (x, y, t, t0, dir = 1, s = 1) => { const u = (t - t0) / 0.5; if (u <= 0 || u >= 1) return; for (let i = 0; i < 3; i++) { const X = x + dir * (4 + i * 3) * u * 2 * s, Y = y + (-(6 + i * 3) * u * 1.6 + 16 * u * u) * s; R.rect(bi(X), bi(Y), bi(X) + s - 1, bi(Y) + s - 1, BL); R.rect(bi(X), bi(Y) + s, bi(X) + s - 1, bi(Y) + 2 * s - 1, hex('#7ac4ea')); } };
// una exclamación con contorno sobre la cabeza de alguien; (x, y), su pie
const excl = (x, y, u = 1) => { if (u <= 0) return; x = bi(x); y = bi(y - bum(u, 0, 1) * 4); R.rect(x - 2, y - 12, x + 2, y + 1, K); R.rect(x - 1, y - 11, x + 1, y - 4, hex('#ffd34a')); R.rect(x - 1, y - 11, x - 1, y - 5, hex('#fff2b0')); R.rect(x - 1, y - 2, x + 1, y, hex('#ffd34a')); };
// el agua que salta donde cae algo: corona de gotas y dos aros que se abren (dura 0.9 s)
const GOTA = H('#ffffff', '#c8f0f0', '#6cc0c4');
const chapuzon = (x, y, t, t0, f = 1, n = 14) => { const u = (t - t0) / 0.9; if (u <= 0 || u >= 1) return;
  for (let k = 0; k < 2; k++) { const q = lim(u * 1.25 - k * 0.22); if (q <= 0 || q >= 1) continue; const rx = (4 + q * 26) * f, ry = rx * 0.24; for (let a = 0; a < 90; a++) { const p = a / 90 * 6.283; if (Math.sin(a * 0.9 + k) > -0.5) pon(x + Math.cos(p) * rx, y + Math.sin(p) * ry, GOTA[1], 0.85 * (1 - q)); } }
  for (let i = 0; i < n; i++) { const v = u * 1.5 - hs(i, 7, 2) * 0.2; if (v <= 0 || v >= 1) continue; const X = x + (hs(i, 7, 3) - 0.5) * 44 * f * v, Y = y - (26 + hs(i, 7, 4) * 34) * f * v + 62 * f * v * v; if (Y > y + 2) continue; const g = f > 1.4 && i % 3 === 0 ? 1 : 0; R.rect(bi(X), bi(Y), bi(X) + g, bi(Y) + g + 1, GOTA[i % 3 ? 0 : 1]); pon(X, Y + g + 2, GOTA[2]); } };
'''

E['mz-estanque'] = ('El símbolo de la laguna', '''// MZ-ESTANQUE (frase 19). Siete planos, en los años de Brandt Child (barra: 1990; sin barra en lo que solo contaban los buzos):
//  1. la pared desde abajo: Child llega por la orilla y tira una piedrita al agua, que despierta a Atom en su flotador; el reflejo sube
//     por la roca y en «symbol» el símbolo se enciende para él: se queda con la boca abierta y lo señala;
//  2. la laguna en corte: sentado en su silla baja un plomo con la caña; en «hidden» toca el fondo y la tierra se abre: el oro entero
//     (sueño, solo de la mitad para abajo); Atom, buceando detrás del plomo, se lo encuentra debajo de los pies;
//  3. la orilla: un buzo sale del agua y lo cuenta con los brazos; el otro tirita en su manta y Atom le trae el café; Child escucha;
//  4. (sueño) la boca del túnel: el agua lo jala hacia atrás por más que patalea, se agarra al borde y se asoman las figuras de luz;
//  5. (sueño) más adentro: barre la arena con el detector; en «go off» se pone verde y pita, y debajo aparece algo redondo y dorado;
//  6. el terreno es suyo: Child clava el último poste a mazazos; Atom trae el alambre y acaba enredado; la vaca lo ve todo;
//  7. la bomba: Child arrastra la manguera y la echa al agua; Atom trepa al remolque, se frota las manos y se estira hacia la palanca.''', COMUN + r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const s = (x) => en('estanque', (x - 0.2) / 27.021);
const P2 = s(5.44), P3 = s(9.95), P4 = s(13.45), P5 = s(16.95), P6 = s(20.45), P7 = s(23.95);

// ── 1 · la piedrita y el símbolo ──
const tira1 = s(2.2), cae1 = s(2.85), ve1 = s(3.55), CAE1 = [206, 167];
// el flotador de Atom, una cámara de rueda: la mitad de atrás antes que él, y la de delante, después
const GOMA = H('#15131f', '#2c2b3c', '#4a4a62', '#8c90ac');
const flotador = (x, y, rx, ry, delante) => { for (let a = 0; a < 240; a++) { const p = a / 240 * 6.283; if ((Math.sin(p) > 0) !== delante) continue; for (let q = -3; q <= 3; q++) { const u = q / 3; pon(x + Math.cos(p) * (rx + u * 2.6), y + Math.sin(p) * (ry + u * 1.2) + (Math.abs(u) > 0.8 ? 0 : -1) + (delante ? u * 1.6 : 0), Math.abs(q) === 3 ? GOMA[0] : GOMA[u < -0.2 ? 2 : u > 0.5 ? 0 : a % 40 < 4 ? 3 : 1]); } } };
const p1 = (t) => {
  const luz = su(t, s(3.45), s(3.95)) * (0.88 + 0.12 * Math.sin(t * 5)), O = { encuadre: 'roca', camara: 'cerca', luz }; T.estanque(R, t, O);
  // el reflejo del agua removida sube por la pared hasta el símbolo
  const sube = li(t, cae1, s(3.75)), queda = 1 - 0.55 * li(t, s(4.2), s(5.2));
  if (sube > 0) for (let k = 0; k < 7; k++) { const y0 = 148 - k * 13, a = lim(sube * 8 - k) * queda; if (a <= 0) continue; for (let x = 156; x < 258; x++) { const w = Math.sin(x * 0.13 + k * 1.9 + t * 3.2) + Math.sin(x * 0.053 - t * 2.1 + k), borde = 1 - Math.abs(x - 206) / 54; const y = y0 + w * 3.4; if (borde > 0 && w > -0.9) { pon(x, y, hex('#fff2c4'), 0.62 * a * borde); pon(x, y + 1, hex('#f8c890'), 0.42 * a * borde); } } }
  // Atom flota dormido; la salpicadura lo despierta
  const ax = 240 + Math.sin(t * 0.8) * 2 + su(t, cae1, s(3.6)) * 5, ay = 171 + bi(Math.sin(t * 2.1) * 0.8 - bum(t, cae1 + 0.12, 0.5) * 3), sus = entre(t, cae1 + 0.05, s(3.6));
  flotador(ax, ay, 23, 6, false);
  T.AT.atom(R, bi(ax), bi(ay) + 5, t, { s: 2, dir: -1, pose: t > s(3.75) ? 'brazos' : 'quieto', cara: sus ? 'sorpresa' : t > s(3.6) ? 'sonrisa' : 'normal' });
  flotador(ax, ay, 23, 6, true);
  // el símbolo encendido: el resplandor en la roca y destellos por el trazo
  if (luz > 0) { brilla(206, 64, 62, 46, hex('#b8ffec'), 0.42 * luz); for (let k = 0; k < 7; k++) { const q = (t * 0.8 + k / 7) % 1, p = k * 0.9 + 0.5; chispa(206 + Math.cos(p) * 25, 64 + Math.sin(p) * 27, 4 * Math.sin(q * Math.PI) * luz, hex('#e8fff8')); } }
  // la piedrita, en parábola, con su rebote en aros
  const v = li(t, tira1, cae1); if (v > 0 && v < 1) { const x = lerp(96, CAE1[0], v), y = lerp(132, CAE1[1], v) - Math.sin(v * Math.PI) * 34; R.disco(bi(x), bi(y), 3, K); R.disco(bi(x), bi(y), 2, hex('#f0d0a8')); R.pset(bi(x) - 1, bi(y) - 1, BL); }
  chapuzon(...CAE1, t, cae1, 1.5, 18); chapuzon(...CAE1, t, cae1 + 0.35, 1.2, 0);
  // Child: llega, se agacha a por la piedra, la tira, y se queda mirando arriba
  const an = li(t, 0, s(1.35)), x = lerp(-34, 58, an), coge = bum(t, s(1.45), 0.55), arma = entre(t, s(1.9), tira1), lanza = entre(t, tira1, s(2.55));
  sombra(x + 15, 178, 15);
  figura(R, EL.childMZ, bi(x), 178, t, { quieto: false, dir: 1, anda: an < 1, sorpresa: entre(t, ve1, s(4.35)), sonrisa: t > s(4.35), brazos: entre(t, ve1, s(4.0)), dedo: t > s(4.3),
    sostiene: coge > 0 ? [80, bi(80 + coge * 9)] : arma ? [66, 66] : lanza ? [86, 74] : undefined,
    cosa: (Q, m) => { if (coge > 0.5 || arma) { Q.disco(bi(m[0]) + (arma ? 0 : 1), bi(m[1]) - (arma ? 1 : 0), 1, K); Q.pset(bi(m[0]) + (arma ? 0 : 1), bi(m[1]) - (arma ? 1 : 0), hex('#e8a878')); } } }, 2);
  T.estanqueDelante(R, t, O);
};

// ── 2 · la laguna en corte ──
const toca2 = s(7.6), FONDO2 = 99;
const p2 = (t) => {
  const im = su(t, toca2, s(8.75)), O = { encuadre: 'corte', imagina: im }, g = T.estanque(R, t, O);
  // detrás de las cifras del año, la roca se apaga un poco (tiene muchas vetas)
  for (let y = 5; y < 24; y++) for (let x = 132; x < 182; x++) { const e = 1 - Math.max(Math.abs(x - 157) / 25, Math.abs(y - 14) / 10); if (e > 0) R.pset(x, y, mz(R.pget(x, y), hex('#8a3a28'), Math.min(0.72, e * 2.2))); }
  // la caña y su plomo: se balancea, cae al agua y baja hasta tocar la arena
  const lz = su(t, P2 + 0.15, s(5.95)), baja = li(t, s(6.15), toca2), tira = bum(t, s(8.8), 0.5) + bum(t, s(9.4), 0.5), PX = 152, py = baja > 0 ? lerp(40, FONDO2, baja) : lerp(30, 40, lz);
  const px = PX - (1 - lz) * 40 + (baja > 0 ? Math.sin(t * 5) * (1 - baja) * 1.5 : 0), pu = [lerp(104, PX, lz), 26 + tira * 3];
  // Atom salta al agua detrás del plomo y bucea con él
  const zam = s(6.35), hu = li(t, s(6.0), zam), nu = su(t, zam, s(7.7));
  if (t > s(6.0)) { const ax = nu > 0 ? lerp(122, 184, nu) : lerp(100, 122, hu), ay = nu > 0 ? lerp(70, 92, nu) + Math.sin(t * 3) * 1.4 : lerp(62, 70, hu) - Math.sin(hu * Math.PI) * 14, ve = t > s(7.95);
    if (nu > 0) for (let k = 0; k < 5; k++) { const q = (t * 0.9 + k / 5) % 1; const by0 = ay - 20 - q * (ay - 88 + 24); if (by0 > 67) { pon(ax - 2 + Math.sin(q * 9 + k) * 3, by0, BL, 0.8); pon(ax - 1 + Math.sin(q * 9 + k) * 3, by0, GOTA[1], 0.7); } }
    T.AT.atom(R, bi(ax), bi(ay), t, { dir: 1, pose: ve ? 'brazos' : 'camina', cara: ve ? 'sorpresa' : 'normal' }); chapuzon(122, 65, t, zam - 0.02, 0.8, 9); }
  // Child, sentado con la caña
  const m = R.actor(EL.childMZ, ...g.asiento, t, { dir: 1, quieto: true, sostiene: [88, 46 + bi(tira * 2)], sorpresa: entre(t, toca2 + 0.1, s(8.3)), sonrisa: t > s(8.3) || t < s(6.2) }).mano;
  T.estanqueDelante(R, t, O);
  { const [ux, uy] = pu, n = 60; for (const bo of [1, 0]) for (let i = 0; i <= n; i++) { const q = i / n, x = lerp(m[0] - 3, ux, q), y = lerp(m[1] + 2, uy, q) - Math.sin(q * Math.PI) * (3 - tira * 3); if (bo) { for (const [a, b] of [[0, -1], [0, 1], [0, 2]]) pon(x + a, y + b, K); } else { pon(x, y, hex(q > 0.86 ? '#f4e8d0' : i % 12 < 2 ? '#c84a3a' : '#e0b070')); pon(x, y + 1, hex('#9a6438')); } }
    for (let y = bi(uy) + 1; y < py - 4; y++) { const q = (y - uy) / Math.max(1, py - uy); pon(lerp(ux, px, q), y, hex(y > 64 ? '#d8fff4' : '#ffffff'), y > 64 ? 0.75 : 0.95); } }
  { const x = bi(px), y = bi(py); for (const [j, w] of [[-4, 1], [-3, 2], [-2, 2], [-1, 3], [0, 3], [1, 3], [2, 2]]) { R.rect(x - w, y + j, x + w, y + j, K); if (w > 1) R.rect(x - w + 1, y + j, x + w - 1, y + j, hex(j < -1 ? '#c8ccd8' : '#8a90a4')); } R.pset(x - 1, y - 2, BL); R.pset(x - 1, y - 1, hex('#e4e8f0')); }
  chapuzon(PX, 65, t, s(6.15) + 0.9 * 25 / 59 * (toca2 - s(6.15)) / 0.9, 0.7, 8); polvo(PX, FONDO2 + 3, t, toca2, 12, 2, 0.8, ['#f4e0b0', '#c8a06a']);
  // el oro, desde el golpe del plomo: un aro de luz que baja hasta la cámara
  const o = li(t, toca2, s(8.2)); if (o > 0 && o < 1) for (let a = 0; a < 130; a++) { const p = a / 130 * 3.1416, r = 6 + o * 62, x = PX + Math.cos(p) * r, y = 102 + Math.sin(p) * r; if (a % 3) pon(x, y, hex('#ffe08a'), 0.9 * (1 - o)); }
  // el borde de sueño, solo en la mitad de abajo: lo de arriba es de verdad
  if (im > 0) { const c = R.buf.slice(0, 320 * 122); T.sueno_(R, t, im); for (let y = 0; y < 122; y++) for (let x = 0; x < 320; x++) if (y < 106 || (y - 106) / 16 < by(x, y)) R.buf[y * 320 + x] = c[y * 320 + x]; }
};

// ── 3 · los buzos lo cuentan ──
const p3 = (t) => {
  const O = { encuadre: 'orilla' }, g = T.estanque(R, t, O), sale = su(t, P3 - 0.3, s(10.75)), anda = li(t, s(10.75), s(11.6)), cu = s(12.55);
  // el segundo buzo sale del agua: primero la cabeza, luego entero, y llega andando
  const bx = lerp(194, 187, anda), bs = anda > 0 ? lerp(146, 161, anda) : lerp(166, 146, sale);
  if (anda <= 0) { R.recorte([0, 0, 319, 133]); R.actor(EL.buzo1MZ, bi(bx), bi(bs), t, { dir: -1, quieto: true }); R.recorte(null); chapuzon(201, 133, t, P3 - 0.1, 1, 12); chapuzon(201, 133, t, P3 + 0.45, 0.9, 8); }
  // Child, en la caja de la camioneta
  R.actor(EL.childMZ, ...g.asiento, t, { dir: 1, quieto: true, habla: hab(t, s(10.35), s(11.7)), dedo: entre(t, s(10.4), s(11.6)), sorpresa: t > s(13.0), sostiene: undefined });
  // el que ya salió, con su manta, tiritando
  const bebe = t > s(12.0); act(EL.buzo2MZ, 146, 160, t, { dir: 1, quieto: true, habla: hab(t, cu + 0.3, P4), sostiene: true }); T.m_manta(R, 146, 160, t, { dir: 1, c: 'roja' });
  if (anda > 0) { act(EL.buzo1MZ, bx, bs, t, { dir: -1, anda: anda < 1, habla: hab(t, cu, P4 + 0.3), brazos: t > cu && Math.sin((t - cu) * 7) > -0.35, dedo: t > cu, sorpresa: entre(t, s(11.7), cu) });
    for (let k = 0; k < 6; k++) { const q = (t * 1.6 + hs(k, 1)) % 1; pon(bx + 2 + k * 2.2, bs - 14 + q * 14, GOTA[k % 2], 1 - q * 0.6); } }
  // lo que cuenta, dibujado en el aire: un remolino que se traga unas burbujas
  { const u = li(t, cu, s(13.05)); if (u > 0) for (const bo of [1, 0]) for (let i = 0; i < 150 * u; i++) { const q = i / 150, p = q * 15 - t * 5, rr = 15 * (1 - q) + 1, X = 196 + Math.cos(p) * rr, Y = 107 + Math.sin(p) * rr * 0.8; if (bo) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pon(X + a, Y + b, K, 0.75); else pon(X, Y, hex(i % 10 < 3 ? '#ffffff' : '#a8f0f0')); } }
  // Atom trae el café, que echa humo
  const ca = li(t, P3 + 0.1, s(12.0)), ax = lerp(222, 176, ca), asus = t > s(13.0), r = atom(ax, 172, t, { dir: -1, pose: ca < 1 ? 'sostiene' : 'brazos', cara: asus ? 'sorpresa' : 'sonrisa' });
  const tx = bebe ? 163 : bi(r.mano[0]) - 3, ty = bebe ? 148 : bi(r.mano[1]) - 2; { R.rect(tx - 3, ty - 4, tx + 3, ty + 2, K); R.rect(tx - 2, ty - 3, tx + 2, ty + 1, hex('#e04a3a')); R.rect(tx - 2, ty - 3, tx + 2, ty - 3, hex('#5a3018')); R.rect(tx - 2, ty - 2, tx - 2, ty + 1, hex('#ff9a80')); for (let k = 0; k < 7; k++) pon(tx + Math.sin(t * 4 + k * 0.9) * 1.6, ty - 6 - k, BL, 0.8 - k * 0.1); }
  T.estanqueDelante(R, t, O);
};

// ── 4 · el túnel que jalaba ──
let aparte = null;
const p4 = (t) => {
  const j0 = s(14.0), ag = s(14.95), fi = lerp(0, 0.36, su(t, s(15.0), s(15.75))) + 0.34 * su(t, s(16.1), s(16.95));
  const j = li(t, j0, ag), tira = lerp(0.35, 1, su(t, s(13.7), s(14.2))) - 0.4 * su(t, s(15.2), s(16)), atras = entre(t, j0, ag);
  const x = 84 + su(t, P4 - 0.3, j0) * 14 + j * j * 62 + Math.sin(t * 1.6) * 1.5, y = 100 + Math.sin(t * 2.2) * 2 + (atras ? Math.sin(t * 17) * 1.5 : 0) - j * 6, d = atras ? -1 : 1;
  // el buzo se pinta antes en un búfer aparte, para saber dónde queda la linterna: el haz sale de ella
  const buzo = () => T.i_nada(R, EL.buzo1MZ, bi(x), bi(y), t, { dir: d, ang: atras ? Math.sin(t * 9) * 0.18 : t > ag ? -0.35 : 0.04, mascara: true, linterna: true, prisa: atras ? 26 : 6, sorpresa: t > j0, brazos: atras ? [bi(x) - 18, bi(y + Math.sin(t * 15) * 7)] : [bi(x) + 18, bi(y) + 5] });
  aparte ??= R.nuevo(); const prev = R.usar(aparte), m = buzo().mano; R.usar(prev);
  const foco = [bi(m[0]) + d, bi(m[1])], mira = atras ? [bi(x) - 90, bi(y + Math.sin(t * 13) * 34)] : [238 + Math.sin(t * 1.4) * 12, 88 + Math.sin(t * 2) * 7];
  const O = { encuadre: 'figuras', tira, figuras: fi, foco, mira, luz: 1, buzo: { x: bi(x), y: bi(y) } }; T.tunel(R, t, O); buzo();
  if (atras) for (let k = 0; k < 9; k++) { const q = (t * 2.6 + k / 9) % 1, X = x - 34 + q * 60, Y = y - 15 + (k * 37 % 34) + Math.sin(q * 6 + k) * 2; for (let i = 0; i < 9; i++) pon(X + i, Y + Math.sin(i * 0.5 + k) * 0.8, GOTA[1], 0.6 * Math.sin(q * Math.PI)); }
  T.tunelDelante(R, t, O); T.sueno_(R, t, 1);
};

// ── 5 · el detector ──
const p5 = (t) => {
  const pi1 = s(18.45), pi2 = s(19.24), tt = t + 0.75 - (pi2 % 0.75), pasa = su(t, P5 - 0.3, s(18.2)), pita = 0.45 * li(t, pi1 - 0.05, pi1 + 0.05) + 0.55 * li(t, pi2 - 0.05, pi2 + 0.03);
  const barre = t < s(18.3) ? Math.sin(t * 5) * 5 : 0, bx = lerp(86, 134, pasa), salto = bi(bum(t, pi2 + 0.05, 0.4) * 9), atras = su(t, pi2 + 0.05, pi2 + 0.4) * 12;
  const D = [bi(lerp(102, 150, pasa) + barre * 0.6), 137], O = { encuadre: 'detector', pita, detector: D, buzo: { x: bi(bx - atras), suelo: 140 } }; T.tunel(R, tt, O);
  act(EL.buzo2MZ, bx + barre * 0.4 - atras, 140, t, { dir: 1, anda: pasa < 0.97 && t < s(18.1), salto, sorpresa: t > pi2, quieto: t > s(18.2) && t < pi2 });
  polvo(bx + 6, 141, t, pi2 + 0.42, 10, 4, 0.9, ['#a8d0dc', '#6c98ac']);
  T.tunelDelante(R, tt, O); T.sueno_(R, t, 1);
};

// ── 6 · el terreno es suyo ──
const p6 = (t) => {
  const c0 = P6 - 0.05, c1 = s(22.3), cl = lerp(0.2, 1, li(t, c0, c1)), al = 0.5 * su(t, s(21.1), s(22.6)), O = { encuadre: 'cerca', clava: cl, alambre: al }, g = T.estanque(R, t, O);
  // Child: levanta el mazo y lo deja caer en el 0,55 de cada golpe; al acabar se apoya en él
  const q = (cl * 5) % 1, fin = t > c1, su1 = q < 0.4 ? su(q, 0, 0.4) : 1 - lim((q - 0.4) / 0.15), ang = fin ? 1.45 : lerp(-0.75, -2.4, q > 0.55 ? su(q, 0.72, 1) * 0.35 : 0.35 + su1 * 0.65 - (q > 0.4 ? 0.35 * (1 - su1) : 0));
  const enr = su(t, s(22.75), s(23.3)), mira = t > s(22.9);
  const m = act(EL.childMZ, 98, 160, t, { dir: 1, sostiene: fin ? [115, 146] : [114, 140], sorpresa: mira, sonrisa: fin && !mira, enfado: !fin, quieto: !fin }).mano; T.m_mazo(R, m[0], m[1], ang, fin ? 11 : 13);
  for (let k = 1; k < 5; k++) { const tk = c0 + (c1 - c0) * ((k + 0.55) / 5 - 0.2) / 0.8; polvo(127, 161, t, tk, 8, k, 0.8, ['#f0cc98', '#c8905c']); if (entre(t, tk, tk + 0.12)) chispa(127, g.poste[1] - 1, 6, hex('#fff2b0')); }
  // Atom viene desde el cartel con el rollo; al llegar, se enreda
  const ax = lerp(196, 150, su(t, s(21.0), s(22.6))), an = entre(t, s(21.0), s(22.55)), br = enr > 0.15, sal = br ? Math.abs(Math.sin(t * 13)) * 3 : 0, AY = 168;
  const aro = (cy, rx, ry, inc, u, det) => { for (let i = 0; i < 90 * u; i++) { const p = i / 90 * 6.283 + 0.6, q = Math.sin(p); if ((q < 0) !== det) continue; const X = ax + Math.cos(p) * rx, Y = cy + q * ry + Math.cos(p) * inc; pon(X, Y + 1, K, 0.8); pon(X, Y, hex(i % 6 < 3 ? '#f4f8ff' : '#98a2b8')); if (i % 11 === 0) { pon(X - 1, Y - 1, hex('#f4f8ff')); pon(X + 1, Y + 1, hex('#f4f8ff')); } } };
  const AROS = [[-3, 12, 3, 2], [-6, 14, 4, -3], [-17, 11, 3, 3], [-19, 8, 2, -1]];
  if (br) for (const [k, [y, rx, ry, inc]] of AROS.entries()) aro(AY + y - sal, rx, ry, inc, lim(enr * 4.6 - k), true);
  const r = atom(ax, AY, t, { dir: br && Math.sin(t * 6) > 0 ? 1 : -1, pose: br ? 'brazos' : an ? 'camina' : 'sostiene', cara: br ? 'sorpresa' : 'sonrisa', salto: sal });
  if (!br) T.m_rollo(R, r.mano[0] - 3, r.mano[1] - 1, t * 6); else { for (const [k, [y, rx, ry, inc]] of AROS.entries()) aro(AY + y - sal, rx, ry, inc, lim(enr * 4.6 - k), false); for (let i = 0; i <= 26; i++) { const q = i / 26, X = lerp(ax + 11, 181, q), Y = lerp(AY - 9 - sal, 146, q) + Math.sin(q * Math.PI) * 6; pon(X, Y + 1, K, 0.7); pon(X, Y, hex(i % 5 < 2 ? '#f4f8ff' : '#98a2b8')); } T.m_rollo(R, ax + 19, AY - 5, t); R.base(bi(ax) + 12, AY - 12, bi(ax) + 26, AY, 'el rollo de alambre'); excl(ax, AY - 26 - sal, li(t, s(22.85), s(23.15))); }
  T.estanqueDelante(R, t, O);
};

// ── 7 · la manguera al agua ──
const p7 = (t) => {
  const lleva = su(t, P7 - 0.35, s(25.05)), jx = lerp(134, 87, lleva), sup = bum(t, s(25.0), 0.4), ec = s(25.3), O = { encuadre: 'bomba', palanca: 0.12 * li(t, s(26.55), s(26.7)) + (t > s(26.7) ? 0.05 * Math.sin(t * 9) : 0), jala: [bi(jx), bi(150 - sup * 8 + su(t, s(25.6), s(25.85)) * 9)] }, g = T.estanque(R, t, O);
  if (t > ec) for (let k = 0; k < 6; k++) { const q = (t * 1.3 + k / 6) % 1; T.i_burbuja(R, g.punta[0] - 6 + (k * 23 % 16), 134 - q * 5, k % 3, GOTA[1], 1 - q); }
  chapuzon(g.punta[0] + 1, 136, t, ec, 1.3, 16);
  // Child arrastra la manguera de espaldas a la bomba, la suelta y se vuelve hacia Atom
  const vu = t > s(25.65), va = li(t, s(26.55), s(27.3));
  act(EL.childMZ, jx + 3 + va * 22, 160 + li(t, s(25.7), s(26.0)) * 7, t, { dir: vu ? 1 : -1, anda: lleva < 0.98 || (va > 0 && va < 1), sostiene: vu ? undefined : [bi(jx), bi(150 - sup * 8)], enfado: lleva < 0.9, sonrisa: lleva >= 0.9, dedo: entre(t, s(25.9), s(26.7)), habla: hab(t, s(25.85), s(26.7)) });
  // Atom: carrera, salto al remolque, se frota las manos, salta y se queda colgado de la palanca, que todavía no cede
  const pv = g.palanca, c = li(t, P7 - 0.2, s(24.6)), v = li(t, s(24.6), s(24.98)), w = li(t, s(26.3), s(26.6)), col = w >= 1, fr = entre(t, s(25.15), s(26.15)), bal = col ? Math.sin((t - s(26.6)) * 9) * 2.4 : 0;
  const ax = w > 0 ? lerp(236, pv[0] - 8, w) + bal : v > 0 ? lerp(212, 236, v) : lerp(150, 212, c), ay = w > 0 ? lerp(132, pv[1] + 14, w) - Math.sin(w * Math.PI) * 6 : v > 0 ? lerp(168, 132, v) - Math.sin(v * Math.PI) * 12 : 168;
  const r = atom(ax, ay, t, { dir: 1, sombra: w === 0 && (v === 0 || v >= 1), pose: c < 1 || v > 0 && v < 1 ? 'camina' : w > 0 ? 'brazos' : fr ? 'sostiene' : 'quieto', cara: col ? 'guino' : 'sonrisa' });
  if (fr && Math.sin(t * 26) > 0) { chispa(r.mano[0] + 2, r.mano[1] - 3, 3, hex('#ffe98a')); chispa(r.mano[0] + 6, r.mano[1], 2, hex('#ffe98a')); }
  if (col) sudor(ax - 4, ay - 14, t, s(26.75), -1);
  polvo(200, 168, t, P7 + 0.1, 8, 3, 0.7); polvo(212, 168, t, s(24.62), 8, 5, 0.8);
  T.estanqueDelante(R, t, O);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], {
  año: (t) => (t >= P4 && t < P6 ? null : 1990),
  efectos: [[s(0.4), 'pasos', { dur: 0.9 }], [cae1, 'chof'], [s(3.7), 'brillo'],
    [s(6.4), 'chof'], [toca2, 'toc'], [s(8.1), 'brillo'],
    [P3 + 0.1, 'burbujas', { dur: 0.8 }], [s(12.7), 'golpecito'],
    [s(14.0), 'whoosh'], [s(15.3), 'zumbido'],
    [s(18.45), 'bip'], [s(19.24), 'bip'], [s(19.99), 'bip'],
    [s(20.8), 'toc'], [s(21.25), 'toc'], [s(21.7), 'toc'], [s(22.15), 'toc'], [s(22.95), 'boing'],
    [s(25.3), 'chof'], [s(26.45), 'golpecito']] });
''')

E['mz-caracol'] = ('El caracol que paró la bomba', '''// MZ-CARACOL (frase 20). Siete planos (barra: 1990; 2021 desde «In 2021»):
//  1. la yema de un dedo: el caracol sale de la concha en «snail» y camina hasta la uña; Atom, pequeñito, lo mide y le pone la medida
//     encima de la uña: es igual («fingernail»);
//  2. GAG 5: el caracol cruza la manguera despacísimo; Atom, con el pie en el aire sobre el pedal, tiembla; le cae una gota de sudor y
//     todos se quedan helados;
//  3. la bióloga le enseña el papel a Child; en «cost» empiezan a caer fajos sobre el cofre y suben hasta más arriba de su sombrero;
//     él abre la cartera: vacía;
//  4. la tarde, en el tronco: Child se encoge de hombros y se ríe, tira una piedra que rebota y, en «treasure», algo dorado guiña debajo
//     del símbolo reflejado; Atom le dice adiós con la mano;
//  5. (2021) la lupa recorre los caracolitos; en «same» toda la bandeja se enciende a la vez;
//  6. (2021) el cuidador arranca el aviso y se lo lleva al hombro; en «animal» asoman orejas y los perros saltan la loma;
//  7. (2021) el dálmata corre por la rampa, vuela y cae: el agua empapa a Atom y al cuidador, que se ríen.''', COMUN + r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const s = (x) => en('caracol', (x - 0.2) / 32.941);
const P2 = s(4.37), P3 = s(7.9), P4 = s(13.0), P5 = s(18.0), P6 = s(23.5), P7 = s(29.5);

// ── 1 · del tamaño de una uña ──
// la medida: una regla de latón con dos topes, de ancho w, inclinada como el dedo
const LATON = H('#6a3e10', '#c8862a', '#f8d060', '#fff4b8');
const medida = (x, y, w, an, u = 1) => { const c = Math.cos(an), q = Math.sin(an), P = (a, b) => [x + a * c - b * q, y + a * q + b * c]; for (const bo of [1, 0]) { for (let a = -w / 2 * u; a <= w / 2 * u; a += 0.5) for (let b = -bo; b <= 2 + bo; b++) { const [X, Y] = P(a, b); pon(X, Y, bo ? K : LATON[b === 0 ? 3 : b === 1 ? 2 : 1]); } for (const e of [-1, 1]) for (let b = -1 - bo; b <= 9 + bo; b++) for (let a = -1 - bo; a <= 1 + bo; a++) { const [X, Y] = P(e * w / 2 * u + a, b); pon(X, Y, bo ? K : LATON[a < 0 ? 3 : a > 0 ? 1 : 2]); } } };
const p1 = (t) => {
  const sale = su(t, s(0.7), s(1.75)), av = su(t, s(1.9), s(3.6)), g = T.inserto(R, t, { encuadre: 'caracol', sale, avanza: av });
  // Atom, pequeño, con su medida: se la pone al caracol y luego a la uña
  const lle = su(t, s(1.0), s(1.9)), pa = su(t, s(2.55), s(3.05)), An = -0.22, U = g.una, cx = g.concha?.[0] ?? g.caracol[0], cy = (g.concha?.[1] ?? g.caracol[1]) - 24;
  const mx = lerp(cx + 8, U[0], pa), my = lerp(cy, U[1] - 21, pa) - bum(t, s(2.55), 0.5) * 12, x0 = lerp(330, mx, lle), y0 = lerp(40, my, lle), enc = t > s(3.05);
  medida(x0, y0, 47, An, 1); if (enc) { const q = li(t, s(3.05), s(3.6)); if (q < 1) { chispa(U[0] - 23, U[1] - 8, 5 * (1 - q)); chispa(U[0] + 23, U[1] - 18, 5 * (1 - q)); } }
  T.AT.luciernaga(R, x0 + 2, y0 - 14 + Math.sin(t * 4) * 1.5, t, { dir: -1, cara: enc ? 'guino' : t > s(1.6) ? 'sonrisa' : 'normal', brillo: 0.8 });
};

// ── 2 · la manguera ──
const p2 = (t) => {
  const gota = s(5.75), plic = gota + 0.42, sus = su(t, plic, plic + 0.12) * (1 - su(t, s(6.75), s(7.0))), cruza = 0.16 + 0.24 * li(t, P2 - 0.3, plic) + 0.3 * li(t, s(6.9), P3 + 0.3), O = { encuadre: 'bomba', camara: 'cerca', cruza, esconde: sus, palanca: 0 }, g = T.estanque(R, t, O), helado = entre(t, plic, s(6.8));
  act(EL.biologaMZ, g.biologa - 6, 112, t, { dir: 1, brazos: helado || t < s(5.2), dedo: true, sorpresa: helado, habla: hab(t, P2 + 0.2, s(5.6)), enfado: !helado && t < s(5.6) });
  act(EL.childMZ, g.child + 8, 113, t, { dir: 1, sorpresa: helado, dedo: t > s(6.95), triste: !helado });
  // Atom, plantado al borde, con el pie en el aire sobre el pedal
  const te = Math.sin(t * 31) > 0 ? 1 : 0, ax = 254, ay = 114, bajo = R.buf.slice(320 * 60, 320 * 122); sombra(ax, ay, 7);
  T.AT.atom(R, ax, ay, t, { dir: 1, pose: 'brazos', cara: helado ? 'sorpresa' : 'triste' });
  for (let y = 109; y <= 114; y++) for (let x = ax + 1; x <= ax + 7; x++) R.pset(x, y, bajo[(y - 60) * 320 + x]);
  const pie = [268, 95 + te], rod = [264, 103 + te]; for (const bo of [1, 0]) for (const [a, b] of [[[ax + 3, 108], rod], [rod, [pie[0] + 1, pie[1]]]]) { const n = 14; for (let i = 0; i <= n; i++) { const X = bi(lerp(a[0], b[0], i / n)), Y = bi(lerp(a[1], b[1], i / n)); R.rect(X - bo, Y - bo, X + bo, Y + bo, bo ? K : hex('#f4e6c8')); } }
  R.rect(pie[0] - 1, pie[1] - 2, pie[0] + 6, pie[1] + 2, K); R.rect(pie[0], pie[1] - 1, pie[0] + 5, pie[1] + 1, hex('#ff5a4a')); R.rect(pie[0], pie[1] - 1, pie[0] + 2, pie[1] - 1, BL);
  for (const [x, y] of [[277, 93], [279, 96], [264, 92]]) if (te) R.rect(x, y, x + 1, y, BL);
  sudor(ax - 6, 98, t, s(4.9), -1, 1); sudor(ax - 6, 98, t, s(7.1), -1, 1);
  // la gota gorda: cuelga, cae y da en la manguera
  { const q = li(t, gota, plic), cu = li(t, s(5.3), gota), X = 246, Y = q > 0 ? 99 + 20 * q * q : 99; if (cu > 0 && q < 1) { const rr = q > 0 ? 2 : 1 + cu; R.disco(X, bi(Y), bi(rr) + 1, K); R.disco(X, bi(Y), bi(rr), hex('#8adcf4')); R.pset(X - 1, bi(Y) - 1, BL); } }
  T.estanqueDelante(R, t, O); chapuzon(246, 121, t, plic, 0.7, 10);
  if (helado) for (const [k, x] of [41, 81, 254].entries()) excl(x, k === 2 ? 87 : 81, li(t, plic + 0.05 + k * 0.05, plic + 0.3 + k * 0.05));
};

// ── 3 · la multa por matar uno ──
const VER = H('#1c4a30', '#3a8a54', '#6cc07c', '#c4ecb4');
// un fajo de billetes con su faja de papel
const fajo = (x, y, k) => { x = bi(x + (hs(k, 3) - 0.5) * 5); y = bi(y); R.rect(x - 14, y - 7, x + 14, y, K); R.rect(x - 13, y - 6, x + 13, y - 1, VER[1]); R.rect(x - 13, y - 6, x + 13, y - 5, VER[2]); for (let i = -12; i <= 12; i += 3) R.pset(x + i, y - 3, VER[0]); R.rect(x - 13, y - 6, x - 13, y - 1, VER[3]); R.rect(x - 4, y - 6, x + 4, y - 1, hex('#f4ecd0')); R.rect(x + 3, y - 6, x + 4, y - 1, hex('#c8b890')); R.disco(x, y - 3, 1, VER[0]); };
// el papel que enseña: el caracol y el sello rojo
const papel3 = (Q, x, y) => { x = bi(x); y = bi(y); Q.rect(x - 12, y - 16, x + 1, y + 2, K); Q.rect(x - 11, y - 15, x, y + 1, hex('#fffaf0')); Q.disco(x - 7, y - 10, 3, hex('#8a4412')); Q.disco(x - 7, y - 10, 2, hex('#ee9c26')); Q.pset(x - 8, y - 11, hex('#fff0a8')); Q.rect(x - 9, y - 7, x - 2, y - 7, hex('#c89c84')); for (const j of [-4, -2]) Q.rect(x - 10, y + j, x - 1, y + j, hex('#b8b0a4')); Q.disco(x - 3, y, 1, hex('#d0342c')); };
const p3 = (t) => {
  const O = { encuadre: 'papel' }; T.refugio(R, t, O); const co = s(9.74), N = 9, ens = su(t, s(8.1), s(8.7)) - su(t, s(9.55), s(9.95)), ca = t > s(11.75);
  const pal = entre(t, s(10.9), s(11.75));
  figura(R, EL.biologaMZ, 200, 154, t, { quieto: false, dir: -1, habla: hab(t, P3 + 0.1, s(12.3)), sostiene: ens > 0.05 ? [bi(lerp(58, 51, ens)), bi(lerp(84, 74, ens))] : undefined, dedo: entre(t, s(10.1), s(12.0)), cosa: (Q, m) => { if (ens > 0.05) papel3(Q, m[0] + 1, m[1] + 4); } }, 2);
  figura(R, EL.childMZ, 104, 154, t, { quieto: false, dir: 1, sorpresa: entre(t, co + 0.5, s(11.75)), triste: ca || t < co + 0.5, brazos: false,
    sostiene: ca ? [82, 70 + bi(Math.abs(Math.sin(t * 7)) * (t < s(12.5) ? 2 : 0))] : pal ? [bi(74 + Math.sin(t * 15) * 3), 84] : undefined,
    cosa: (Q, m) => { if (!ca) return; const x = bi(m[0]) + 2, y = bi(m[1]) - 1; Q.rect(x - 6, y - 6, x + 6, y + 1, K); Q.rect(x - 5, y - 5, x - 1, y, hex('#9a5a30')); Q.rect(x + 1, y - 5, x + 5, y, hex('#9a5a30')); Q.rect(x - 4, y - 4, x - 2, y - 1, hex('#e8c89a')); Q.rect(x + 2, y - 4, x + 4, y - 1, hex('#e8c89a')); } }, 2);
  T.refugioDelante(R, t, O);
  // los fajos caen sobre el cofre, uno encima de otro
  for (let k = 0; k < N; k++) { const tk = co + k * 0.23, q = li(t, tk, tk + 0.2); if (q <= 0) continue; const y1 = 147 - k * 7; fajo(177, lerp(y1 - 60, y1, q * q), k); const z = li(t, tk + 0.2, tk + 0.42); if (z > 0 && z < 1) for (const d of [-1, 1]) for (const j of [-5, -1]) R.linea(bi(177 + d * (18 + z * 4)), y1 + j, bi(177 + d * (21 + z * 5)), y1 + j + (j < -3 ? -2 : 1), BL); }
};

// ── 4 · que se lo queden ──
const p4 = (t) => {
  const O = { encuadre: 'tarde' }; T.refugio(R, t, O);
  const la = s(15.95), REB = [[la, 150, 138], [la + 0.3, 170, 130], [la + 0.55, 188, 128], [la + 0.78, 206, 128]], te = s(16.7), oro = su(t, te, te + 0.35) * (0.75 + 0.25 * Math.sin(t * 6)) * (1 - 0.35 * su(t, s(17.6), P5));
  // algo dorado guiña debajo del reflejo
  if (oro > 0) { brilla(206, 134, 42, 16, hex('#ffd45a'), 0.8 * oro);
    { const c = R.buf.slice(320 * 118, 320 * 150); T.solOro(R, 206, 134, 12, t); for (let y = 118; y < 150; y++) for (let x = 188; x < 225; x++) { const o0 = c[(y - 118) * 320 + x], n = R.buf[y * 320 + x]; if (o0 === n) continue; const on = Math.sin(y * 1.7 + t * 5 + Math.sin(x * 0.2 + t * 2)); R.buf[y * 320 + x] = mz(o0, n, y > 145 ? 0 : (on > 0.55 ? 0.25 : 0.85) * lim(oro * 1.15)); } } for (let k = 0; k < 9; k++) { const q = (t * 0.7 + k / 9) % 1; chispa(206 + (hs(k, 2) - 0.5) * 60, 140 - q * 14, 3 * Math.sin(q * Math.PI) * oro); } }
  for (const [k, [tk, x, y]] of REB.entries()) if (k) chapuzon(x, y, t, tk, k === 3 ? 0.9 : 0.6, k === 3 ? 12 : 6);
  for (let k = 0; k < 3; k++) if (t >= REB[k][0] && t < REB[k + 1][0]) { const q = li(t, REB[k][0], REB[k + 1][0]), x = lerp(REB[k][1], REB[k + 1][1], q), y = lerp(REB[k][2], REB[k + 1][2], q) - Math.sin(q * Math.PI) * (k ? 9 - k * 2 : 7); R.disco(bi(x), bi(y), 1, K); R.pset(bi(x), bi(y), hex('#ffd8b0')); }
  // Child y Atom, en el tronco: se miran para hablar, y si no, miran el agua
  const ha = entre(t, s(13.3), s(15.7)), en1 = entre(t, s(14.5), s(15.35)), rie = t > s(17.0), bo = rie ? (Math.sin(t * 24) > 0 ? 1 : 0) : 0, lanza = entre(t, s(15.75), la + 0.2);
  R.actor(ha || rie ? EL.childMZ : espaldas(EL.childMZ), 134, 152 - bo, t, { dir: 1, habla: hab(t, s(13.4), s(15.6)), sonrisa: rie || en1, brazos: en1, sostiene: lanza ? (t < la ? [128, 128] : [156, 130]) : undefined, quieto: rie });
  T.AT.atom(R, 168, 147 - bo, t, { dir: ha || rie ? -1 : 1, pose: t > te + 0.3 ? 'saluda' : 'quieto', cara: rie ? 'sonrisa' : en1 ? 'sorpresa' : 'normal' });
  T.refugioDelante(R, t, O);
};

// ── 5 · todos iguales ──
const p5 = (t) => {
  const pasa = li(t, s(18.4), s(22.4)), g = T.inserto(R, t, { encuadre: 'conchas', pasa }), ig = s(21.64);
  T.brazo(R, g.mango[0] + 62, 184, g.mango[0] + 9, g.mango[1] + 5, '#3a8c9c', -1, { codo: [g.mango[0] + 42, g.mango[1] + 24] });
  // «the same»: la bandeja entera se enciende de izquierda a derecha
  if (t > ig) for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const x = 52 + i * 27, y = 68 + j * 24, q = li(t, ig + i * 0.06 + j * 0.04, ig + 0.25 + i * 0.06 + j * 0.04); if (q <= 0 || Math.hypot(x - g.lupa[0], y - g.lupa[1]) < g.lupa[2] + 9) continue; if (x > g.mango[0] - 12 && y > g.mango[1] - 14) continue; for (let a = 0; a < 44 * q; a++) { const p = a / 44 * 6.283; pon(x + Math.cos(p) * 10, y + Math.sin(p) * 8, hex('#6af0a0')); } if (q < 1) chispa(x + 7, y - 6, 3 * (1 - q), hex('#c8ffd8')); }
  // Atom, encima del cuaderno, sigue la lupa y da un salto al verlo
  atom(30, 156, t, { dir: 1, pose: t > ig ? 'brazos' : t > s(20.2) ? 'senala' : 'piensa', cara: t > ig ? 'sonrisa' : t > s(20.2) ? 'sorpresa' : 'normal', salto: t > ig ? Math.abs(Math.sin((t - ig) * 8)) * 5 : 0 });
};

// ── 6 · fuera el aviso ──
const p6 = (t) => {
  const q = 0.3 * li(t, s(23.75), s(24.6)) + 0.16 * su(t, s(24.6), s(25.2)) + 0.54 * li(t, s(25.2), s(27.5)), v = su(t, s(26.7), s(28.3)), O = { encuadre: 'quitan', quita: q, vienen: v }, g = T.refugio(R, t, O), an = q > 0.46;
  const cu = () => act(EL.cuidadorMZ, g.quien, 160, t, { dir: 1, anda: an, sostiene: g.mano, enfado: q > 0 && q < 0.3, sonrisa: q >= 0.3 });
  if (g.quien < 330) cu();
  if (q > 0.02 && q < 0.4) polvo(150, 160, t, s(24.55), 12, 6, 1);
  // Atom lo celebra, le abre paso y se vuelve hacia la loma
  const pe = [['dorado', s(28.05), 1], ['corgi', s(28.35), 0.95], ['husky', s(28.6), 1.05]], susto = t > s(28.0);
  atom(288, 168, t, { dir: t > s(26.2) || t < s(25.9) ? -1 : 1, pose: entre(t, s(24.6), s(26.1)) || susto ? 'brazos' : 'saluda', cara: susto ? 'sorpresa' : 'sonrisa', salto: entre(t, s(24.6), s(25.8)) ? Math.abs(Math.sin((t - s(24.6)) * 9)) * 6 : 0 });
  T.refugioDelante(R, t, O);
  // los perros saltan la loma y cruzan hacia el agua
  for (const [k, [raza, t0, e]] of pe.entries()) { const w = li(t, t0, t0 + 0.45), c = Math.max(0, t - t0 - 0.45); if (t < t0) continue; const y1 = 168 + k * 4, x = w < 1 ? lerp(40 + k * 8, 118, w) : 118 + c * 190, y = w < 1 ? lerp(120, y1, w * w) - Math.sin(w * Math.PI) * 20 : y1; if (x > 350) continue; if (w >= 1) sombra(x, y1, 12); T.n_perro(R, bi(x), bi(y), t, { raza, pose: w < 1 ? 'salta' : 'corre', dir: 1, s: e * 1.1, fase: k }); if (w >= 1) polvo(118, y1, t, t0 + 0.45, 9, k, 0.9, ['#f4d8a8', '#d0a470']); }
};

// ── 7 · los que se meten al agua ──
const p7 = (t) => {
  const cae = s(31.66), t0 = s(30.35), sa = t < cae ? 0.6 * li(t, t0, cae) : 0.6 + 0.4 * li(t, cae, cae + 1.2), O = { encuadre: 'perros', salta: sa }; T.refugio(R, t, O);
  const moja = cae + 0.45, emp = t > moja, ay = t > t0 + 0.2;
  act(EL.cuidadorMZ, 30, 162, t, { dir: 1, sorpresa: entre(t, cae, s(32.5)), sonrisa: t > s(32.5) || !ay, brazos: entre(t, t0 + 0.4, cae) || entre(t, moja, moja + 0.35), dedo: !ay, habla: false });
  atom(78, 164, t, { dir: 1, pose: ay && !emp ? 'senala' : t > s(32.5) ? 'brazos' : 'quieto', cara: entre(t, cae, s(32.5)) ? 'sorpresa' : 'sonrisa', salto: bum(t, moja, 0.3) * 5 });
  // la ola que levanta el dálmata les cae encima
  const u = (t - cae - 0.05) / 0.95; if (u > 0 && u < 1) for (let k = 0; k < 46; k++) { const v = u * 1.45 - hs(k, 3, 5) * 0.35; if (v <= 0 || v >= 1) continue; const x = lerp(176 - hs(k, 3, 6) * 20, 26 + hs(k, 3, 7) * 72, v), y = lerp(126, 162, v) - Math.sin(v * Math.PI) * (46 + hs(k, 3, 8) * 26), g = k % 3 ? 1 : 2; R.rect(bi(x) - 1, bi(y) - 1, bi(x) + g + 1, bi(y) + g + 2, hex('#2a7a86')); R.rect(bi(x), bi(y), bi(x) + g, bi(y) + g + 1, GOTA[k % 3 ? 1 : 0]); }
  if (emp) { for (let k = 0; k < 12; k++) { const q = (t * 1.7 + hs(k, 9)) % 1, X = k < 7 ? 31 + k * 2.2 : 68 + (k - 7) * 5, Y0 = k < 7 ? 138 : 146; pon(X, Y0 + q * 22, GOTA[0], 1 - q * 0.5); pon(X, Y0 + 1 + q * 22, GOTA[2], 1 - q * 0.5); } for (const [x, w] of [[38, 15], [78, 13]]) for (let i = -w; i <= w; i++) { const a = Math.sqrt(1 - (i / w) ** 2) * 2.4; for (let j = 1; j <= a + 1; j++) pon(x + i, 163 + j, hex('#5aa0a8'), 0.5 * li(t, moja, moja + 0.4)); } }
  T.refugioDelante(R, t, O);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], {
  año: (t) => (t < P5 ? 1990 : 2021),
  efectos: [[s(1.6), 'pop'], [s(3.05), 'golpecito'],
    [s(5.75) + 0.42, 'chof'], [s(8.4), 'papel'], [s(9.95), 'toc'], [s(10.65), 'toc'], [s(11.35), 'toc'], [s(11.85), 'papel'],
    [s(16.25), 'golpecito'], [s(16.73), 'chof'], [s(16.95), 'brillo'],
    [s(19.4), 'tic'], [s(20.4), 'tic'], [s(21.64), 'brillo'],
    [s(24.55), 'chof'], [s(28.05), 'guau'], [s(28.7), 'pasos', { dur: 0.8 }],
    [s(30.4), 'guau'], [s(31.66), 'chof'], [s(32.1), 'ola', { dur: 0.9 }]] });
''')
