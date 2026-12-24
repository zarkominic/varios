E = {}

# lo que comparten las dos escenas: apoyo (sombra pegada), Atom con su capucha, el heno y las luces
COMUN = r'''
const K = T.C.k, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, pul = (t, p, q, d = 0.2) => tramo(t, p, p + d) - tramo(t, q - d, q);
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// Atom, siempre con la capucha de lana
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1, al = o.salto ?? 0; if (o.sombra !== false) sombra(x, y, 8 * s, al); return T.j_atomCapucha(R, x, y - al, t, o); };
// un trazo grueso con contorno (mangos, palos, horcas): grosor g, colores [sombra, luz]
const palo = (x0, y0, x1, y1, C2 = H('#7a5230', '#c89a5e'), g = 1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), nx = -(y1 - y0) / (n / 1.5), ny = (x1 - x0) / (n / 1.5); for (const bo of [1, 0]) for (let i = 0; i <= n; i++) for (let w = -bo; w <= g + bo; w++) { const X = Math.round(x0 + (x1 - x0) * i / n + nx * w), Y = Math.round(y0 + (y1 - y0) * i / n + ny * w); R.pset(X, Y, bo ? K : C2[w > 0 ? 0 : 1]); } };
const PAJ = H('#6a4a1e', '#8a642a', '#b48838', '#d4ac50', '#ecca70', '#fae8a0');
// un puñado de heno suelto, con pajas que asoman: (x, y) el centro; r, el radio
const mata = (x, y, r, k = 0, giro = 0) => { x = Math.round(x); y = Math.round(y); for (let i = 0; i < 12; i++) { const a = hs(i, k, 1) * 6.28 + giro, l = r * (1.1 + hs(i, k, 2) * 0.5); R.linea(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l * 0.75, PAJ[i % 3 === 0 ? 0 : 2 + i % 3]); } for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i / (r + 1), j / (r * 0.75)); if (d < 1) R.pset(x + i, y + j, d > 0.82 && j > 0 ? PAJ[0] : ton(PAJ, 3 - j * 0.35 - i * 0.12 + (hs(x + i + j, j, k) - 0.5) * 2.2, x + i, y + j)); } };
const pajitas = (x, y, t, t0, n = 8, k = 0, f = 1) => { const u = (t - t0) / 0.8; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const X = x + (hs(i, k, 3) - 0.5) * 46 * u * f, Y = y - (10 + hs(i, k, 4) * 16) * u * f + 34 * u * u, a = u * 6 + i; R.linea(X, Y, X + Math.cos(a) * 2.5, Y + Math.sin(a) * 2, PAJ[2 + i % 4]); } };
// el vaho del que resopla: nubecillas que salen de (x, y) hacia dir
const soplo = (x, y, t, dir, per = 0.9, k = 0) => { const u = (t / per + k) % 1; if (u > 0.75) return; for (let i = 0; i < 3; i++) { const r = 1 + u * 3.2 - i * 0.5; if (r > 0.5) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (a * a + b * b <= r * r && by(Math.round(x + a), Math.round(y + b)) > u * 1.1) R.pset(Math.round(x + dir * (3 + u * 9 + i * 3) + a), Math.round(y - u * 3 - i + b), hex('#ffffff')); } };
'''

E['vg-invierno'] = ('El invierno y el heno', '''// VG-INVIERNO (frases 8 y 9). Once planos (el 1 es añadido: «a pile of hay» y el establo juntos pasaban de 9 s):
//  1. (1300) la siega de verano: los vecinos echan heno con las horcas a un montón enorme y Atom asoma por arriba;
//     en «a pile of hay» una horcada le cae en la cabeza;
//  2. (1300) el establo en invierno: la vecina y el niño se llevan brazadas a las vacas y el montón baja; en «in the dark»
//     se apaga el candil y solo queda el farol de Atom;
//  3. GAG 4: cuatro vecinos sacan una vaca flaca en brazos al prado; Atom empuja desde abajo y acaba encima de la vaca;
//  4. la vaca come en la hierba y le da un lametón a Atom, que resopla; la familia, feliz;
//  5. la misma familia, seria: el padre recoge el último puñado y se lo da a la vaca, y fuera sigue nevando;
//  6. (sin año) el estudio: Atom señala en la pizarra montones cada vez más bajos, levanta el dedo y coge la lupa;
//  7. (1350) lo que se ha dicho siempre: los vecinos se van con sus mantas por el embarcadero, en plena ventisca;
//  8. (2018) la balsa: el tubo baja hasta el barro del lago y sube lleno de capas; Atom bucea a su lado;
//  9. (2018) el tubo abierto: Atom lleva la lupa del verde al ocre; el termómetro no se mueve y el frasco se vacía;
// 10. (1200→1400) el prado que se seca: Atom corre con un cubo detrás de la nube, que pasa de largo;
// 11. (1400) la guadaña no encuentra qué cortar: del cesto solo cae una paja.''', COMUN + r'''
const a = (f) => en('heno', f), b = (f) => en('fijate', f);
// los cortes, en la palabra: «The cows», «and when spring», tras «meadow», «been a bad one», «And that must»,
// «People have always», «but notice», «the temperature», «the water», «and without water»
const P2 = a(0.183), P3 = a(0.445), P4 = a(0.642), P5 = a(0.82), P6 = b(-0.012), P7 = b(0.21), P8 = b(0.348), P9 = b(0.53), P10 = b(0.674), P11 = b(0.818);

// una horca de madera de tres púas: el puño en (x, y), hacia ang; devuelve la punta
const horca = (x, y, ang, l = 17, at = 9) => { const dx = Math.cos(ang), dy = Math.sin(ang), X = x + dx * l, Y = y + dy * l; palo(x - dx * at, y - dy * at, X, Y); for (const q of [-3.5, 0, 3.5]) { R.linea(X, Y, X + dx * 3 - dy * q, Y + dy * 3 + dx * q, K); R.linea(X + dx * 3 - dy * q, Y + dy * 3 + dx * q, X + dx * 9 - dy * q, Y + dy * 9 + dx * q, hex('#e0b878')); } return [X + dx * 7, Y + dy * 7]; };
// el montón grande: centro cx, base y, medio ancho w, alto al (pajas cruzadas, luz a la izquierda y su sombra)
let PJ = null; const pajas = () => { if (PJ) return PJ; PJ = new Float32Array(160 * 120); for (let i = 0; i < 4200; i++) { const x = hs(i, 1, 61) * 160, y = hs(i, 2, 61) * 120, q = (hs(i, 3, 61) - 0.5) * 2.4, l = 4 + hs(i, 4, 61) * 7, v = (hs(i, 5, 61) - 0.5) * 2.6; for (let j = 0; j < l; j++) { const X = Math.round(x + j * Math.cos(q)), Y = Math.round(y + j * Math.sin(q)); if (X >= 0 && X < 160 && Y >= 0 && Y < 120) PJ[Y * 160 + X] = v; } } return PJ; };
const monton = (cx, y, w, al, t) => { const P = pajas(); for (let i = -w - 6; i <= w + 10; i++) for (let j = -2; j <= 4; j++) { const d = ((i - 3) / (w + 8)) ** 2 + (j / 4.4) ** 2; if (d < 1) R.pset(cx + i, y + j, mz(R.pget(cx + i, y + j), hex('#24402c'), 0.55)); }
  for (let i = -w; i <= w; i++) { const u = Math.abs(i) / w, top = Math.round(al * Math.pow(1 - Math.pow(u, 2), 0.72) * (0.95 + 0.05 * Math.sin(i * 0.5) + (hs(i >> 1, 7) - 0.5) * 0.07)); if (top < 1) { continue; }
    for (let j = 0; j < top; j++) { const v = 2.7 - (i / w) * 1.1 + P[(j % 120) * 160 + ((i + 80) % 160)] + (j > top - 4 ? 0.9 : 0) - (j < 5 ? 1.1 : 0) - (u > 0.9 ? 0.6 : 0); R.pset(cx + i, y - j, ton(PAJ, v, cx + i, y - j)); } R.pset(cx + i, y - top, K);
    if (hs(i, 9) < 0.4) R.linea(cx + i, y - top, cx + i + (hs(i, 10) - 0.5) * 6 + Math.sin(t * 1.5 + i) * 0.7, y - top - 2 - hs(i, 11) * 3, PAJ[3 + (i & 1)]); } return y - al; };

// ── 1 ── la siega: el montón sube a horcadas y Atom sale por arriba
const asoma = a(0.03), cae1 = a(0.103);
const p1 = (t) => {
  const O = { encuadre: 'siega', camara: 'general', manos: 1, barca: 0 }; T.arena(R, t, O);
  // los de detrás: una rastrilla y otro llega con su brazada
  const v = tramo(t, 0.2, P2); const h0 = act(EL.vecino4VG, 268 + Math.sin(t * 1.6) * 3, 146, t, { dir: -1, sostiene: [262 + Math.sin(t * 3.2) * 4, 140] });
  { const m = h0.mano, q = Math.sin(t * 3.2) * 4; palo(m[0] + 4, m[1] - 7, m[0] - 13 + q, 147); R.linea(m[0] - 17 + q, 147, m[0] - 9 + q, 149, K); for (let i = 0; i < 4; i++) R.linea(m[0] - 16 + q + i * 2, 148, m[0] - 16 + q + i * 2, 150, PAJ[1]); mata(m[0] - 20 + q, 149, 4, 3); }
  const al = 54 + 14 * suave(tramo(t, 0, cae1)), top = 162 - al, sale = suave(tramo(t, asoma, asoma + 0.3)), tiem = pul(t, 0.7, asoma, 0.3) * Math.sin(t * 34) * 1.2;
  // Atom, dentro del montón: primero se mueve la paja, luego sale con los brazos en alto
  if (sale > 0) atom(174, lerp(top + 26, top + 3, sale) + (t > asoma + 0.3 && t < cae1 ? -Math.abs(Math.sin((t - asoma) * 6)) * 2 : 0), t, { sombra: false, dir: 1, pose: t < cae1 - 0.5 ? 'brazos' : t < cae1 ? 'saluda' : 'sostiene', cara: t > cae1 ? 'sorpresa' : 'sonrisa', caida: tramo(t, cae1, cae1 + 0.12) - tramo(t, cae1 + 0.55, cae1 + 0.8) });
  monton(174 + tiem, 162, 50, al, t); pajitas(174, top, t, asoma, 16, 1, 1.5);
  if (sale > 0 && t > cae1) { const r = 9; mata(174, top - 23, 9, 4); pajitas(174, top - 20, t, cae1, 14, 2, 1.3); }
  // los dos de las horcas: cargan, suben y lanzan
  const per = 1.42, lanza = (def, x, dir, fase, y, k) => { const q = (t + fase) % per / per, sube = suave(tramo(q, 0.12, 0.42)) - suave(tramo(q, 0.62, 0.95)), ang = lerp(0.42, -1.05, sube), hx = x + (dir > 0 ? 21 : -7), hy = y - 9 - sube * 5; const h1 = act(def, x, y, t, { dir, sostiene: [hx, hy], enfado: sube > 0.1 && q < 0.5, sonrisa: q > 0.6 }); const m = h1.mano, p = horca(m[0], m[1], dir > 0 ? ang : Math.PI - ang, 13); if (q > 0.05 && q < 0.42) mata(p[0], p[1] - 2, 5, k); else if (q >= 0.42 && q < 0.78) { const u = (q - 0.42) / 0.36, x0 = x + dir * 28 + 7, X = lerp(x0, 174 - dir * 8, u), Y = lerp(y - 34, top + 5, u) - Math.sin(u * 3.14) * 18; mata(X, Y, 5, k, u * 4 * dir); } if (q > 0.78) pajitas(174 - dir * 8, top + 4, t, t - (q - 0.78) * per, 6, k); };
  lanza(EL.vecino5VG, 96, 1, per - (cae1 % per) + per * 0.78, 166, 5); lanza(EL.vecino3VG, 238, -1, 0.5, 168, 6);
  // la niña llega corriendo con su brazada y la deja al pie
  const w = tramo(t, 1.2, 3.1), nx = lerp(4, 74, w); const n1 = act(EL.ninaVG, nx, 174, t, { dir: 1, anda: w > 0 && w < 1, sostiene: w < 1, brazos: w >= 1, sonrisa: true, salto: w >= 1 ? Math.abs(Math.sin(t * 8)) * 3 : 0 }); if (w < 1) mata(n1.mano[0] + 1, n1.mano[1], 5, 8); else mata(98, 171, 5, 8);
  T.arenaDelante(R, t, O);
};

// ── 2 ── el establo: el montón baja brazada a brazada; «in the dark», se apaga el candil
const oscuro = a(0.392), Q = [0.35, 1.75, 3.2].map((q) => P2 + q);
const p2 = (t) => {
  const heno = 1 - 0.2 * Q.reduce((s, q) => s + suave(tramo(t, q, q + 0.45)), 0), O = { encuadre: 'dentro', camara: 'general', heno }, g = T.establo(R, t, O);
  const lleva = (def, i, y, xv) => { const t0 = Q[i], v1 = tramo(t, t0 + 0.4, t0 + 1.7), v2 = tramo(t, t0 + 1.95, t0 + 3.1), x = lerp(lerp(196, xv, v1), 196, v2), con = t > t0 + 0.25 && v1 < 1, h1 = act(def, x, y, t, { dir: v1 > 0 && v2 === 0 ? -1 : 1, anda: (v1 > 0 && v1 < 1) || (v2 > 0 && v2 < 1), sostiene: (t > t0 - 0.2 && v1 === 0) || con, sonrisa: v1 >= 1 }); if (con) mata(h1.mano[0], h1.mano[1], 6, 11 + i); if (v1 >= 1) { const u = tramo(t, t0 + 1.7, t0 + 2); mata(lerp(xv - 2, xv - 13, u), lerp(y - 11, 147, u) - Math.sin(u * 3) * 6, u < 1 ? 5 : 4, 11 + i); } };
  // el tercero apura lo que queda con la horca
  const h3 = act(EL.vecino1VG, 248, 156, t, { dir: -1, sostiene: [240, 146 + Math.sin(t * 5) * 2], triste: t > Q[2] }); horca(h3.mano[0], h3.mano[1], Math.PI - 0.5 + Math.sin(t * 5) * 0.14, 9);
  lleva(EL.vecino4VG, 0, 160, 146); lleva(EL.ninoVG, 1, 165, 104);
  // Atom mira cuánto queda y, a oscuras, levanta el farol
  const osc = suave(tramo(t, oscuro - 0.1, oscuro + 0.35)), x = lerp(306, 276, suave(tramo(t, P2 + 0.2, P2 + 1.2))), A = atom(x, 162, t, { dir: -1, pose: t < P2 + 1.2 ? 'camina' : osc > 0 ? 'saluda' : 'sostiene', cara: osc > 0.2 ? 'sorpresa' : 'normal' });
  T.establoDelante(R, t, O);
  if (osc > 0) { const B = R.buf, N = hex('#0c1024'), lx = A.mano[0], ly = A.mano[1] + 8; for (let y = 56; y < 180; y++) for (let q = 0; q < 320; q++) { const d = Math.hypot(q - lx, (y - ly) * 1.15), l = clamp(1.3 - d / 108), v = q > 108 && q < 131 && y > 89 && y < 106 ? 0.8 : 0, i = y * 320 + q; B[i] = mz(B[i], N, 0.74 * osc * (1 - Math.max(l, v)) * (0.92 + by(q, y) * 0.16)); } }
  T.c_gagVG(R, A.mano[0], A.mano[1], t, { pieza: 'farol', mano: true, dir: -1 });
  if (osc > 0 && osc < 1 || (t > oscuro && t < oscuro + 1.1)) for (let k = 0; k < 5; k++) { const u = clamp((t - oscuro) / 1.1 - k * 0.09); if (u > 0) R.pset(Math.round(g.candil[0] + Math.sin(u * 9 + k) * 2), Math.round(g.candil[1] - 3 - u * 16), hex('#b8bcd0')); }
};

// ── 3 ── GAG 4: la vaca en brazos y Atom, que acaba encima
const G = (f) => P3 + (P4 - P3) * f, empuja = a(0.503), vuela = a(0.54), monta = a(0.57);
const p3 = (t) => {
  const O = { encuadre: 'prado', camara: 'general' }; T.establo(R, t, O);
  const u = tramo(t, P3, P4), c = 112 + u * 92, hund = t > monta ? Math.round(Math.abs(Math.sin((t - monta) * 9)) * 3 * Math.max(0, 1 - (t - monta) * 1.1)) + 1 : 0, sube = pul(t, empuja, vuela, 0.12) * 5;
  const cara = t > monta ? (t < monta + 0.6 ? { sorpresa: true } : { enfado: true }) : t > vuela ? { sorpresa: true } : { habla: Math.sin(t * 8) > 0.2 };
  const lleva = (def, x, y, dir) => act(def, x, y + (hund > 1 ? 1 : 0), t, { dir, anda: t < monta || t > monta + 0.35, sostiene: [dir > 0 ? c - 22 : c + 22, 128], ...cara });
  lleva(EL.vecino5VG, c - 40, 151, 1); lleva(EL.vecino4VG, c + 26, 151, -1);
  sombra(c, 155, 30); const V = T.c_vaca(R, c, 141 + hund - sube, t, { escala: 1.7, dir: 1, pal: 0, flaca: t < monta, enbrazos: true, mira: t > monta, mastica: t > monta }), lomo = V.lomo ?? [c, 115];
  lleva(EL.vecino1VG, c - 50, 158, 1); lleva(EL.vecino3VG, c + 36, 158, -1);
  // Atom llega corriendo, se mete debajo, empuja… y sale volando hasta el lomo
  const llega = tramo(t, P3 + 0.15, empuja), fl = tramo(t, vuela, monta), x = lerp(300, c + 2, llega);
  if (fl <= 0) atom(x, 164, t, { dir: -1, pose: llega < 1 && t < empuja ? 'camina' : 'brazos', cara: t < empuja ? 'sonrisa' : 'enfado', salto: t > empuja ? Math.abs(Math.sin((t - empuja) * 16)) * 5 : 0 });
  else { const y = fl < 1 ? lerp(160, lomo[1] + 3, fl) - Math.sin(fl * 3.14) * 40 : lomo[1] + 3, X = fl < 1 ? c + 2 + Math.sin(fl * 3.14) * 16 : c - 3; atom(X, y, t, { sombra: false, dir: 1, pose: fl < 1 ? 'brazos' : t < monta + 0.5 ? 'brazos' : 'saluda', cara: fl < 1 || t < monta + 0.35 ? 'sorpresa' : 'sonrisa' }); }
  // el esfuerzo: gotas de sudor de los que cargan
  for (const [k, X] of [c - 44, c + 44].entries()) for (let i = 0; i < 3; i++) { const e = (t * 1.5 + i * 0.33 + k * 0.2) % 1; if (t > monta) R.rect(Math.round(X + (k ? 1 : -1) * e * 7), Math.round(131 - Math.sin(e * 3.1) * 6 + i), Math.round(X + (k ? 1 : -1) * e * 7), Math.round(132 - Math.sin(e * 3.1) * 6 + i), hex('#bfe8ff')); }
  T.establoDelante(R, t, O);
};

// ── 4 ── la vaca en la hierba; el lametón; la familia, feliz
const lame = P4 + (P5 - P4) * 0.5;
const p4 = (t) => {
  const tt = t - P4 + 4.05 - (lame - P4), O = { encuadre: 'prado', camara: 'cerca', vacaX: 164 }, g = T.establo(R, tt, O), cab = g.cabeza ?? [206, 142];
  const F = [[EL.vecino1VG, 34, 158], [EL.vecino2VG, 56, 161], [EL.ninoVG, 78, 163]]; F.forEach(([d, x, y], k) => act(d, x, y, t, { dir: 1, sonrisa: true, brazos: k === 2 || (k === 0 && t > lame), dedo: k === 1 && t < lame + 0.4, salto: k === 2 ? Math.abs(Math.sin(t * 7)) * 4 : 0 }));
  // Atom, sin aliento, junto a la cabeza; la vaca la levanta y le da un lametón
  const l = pul(t, lame, lame + 0.7, 0.15), X = 222 + l * 3, A = atom(X, 165, t, { dir: -1, pose: t < lame ? 'piensa' : l > 0 ? 'brazos' : 'saluda', cara: t < lame ? 'triste' : l > 0 ? 'sorpresa' : 'sonrisa', caida: l * 0.6 });
  if (t < lame) { soplo(X - 7, 157, t, -1, 0.75); for (let i = 0; i < 3; i++) { const e = (t * 1.3 + i / 3) % 1; R.rect(Math.round(X + 7 + e * 6), Math.round(148 - Math.sin(e * 3.1) * 5), Math.round(X + 7 + e * 6), Math.round(149 - Math.sin(e * 3.1) * 5), hex('#bfe8ff')); } }
  if (l > 0) { const x0 = cab[0] + 4, y0 = cab[1] + 3, x1 = X - 5, y1 = A.centro[1] + 1 - Math.sin((t - lame) * 9) * 4; for (const [w, q] of [[2.2, K], [1.2, hex('#e87a8a')]]) for (let i = 0; i <= 20; i++) { const e = i / 20 * Math.max(0.2, l); R.disco(Math.round(lerp(x0, x1, e)), Math.round(lerp(y0, y1, e) + Math.sin(e * 3) * 2), w, q); } }
  T.establoDelante(R, tt, O);
};

// ── 5 ── el último puñado
const coge = a(0.9), echa = a(0.942), nieve = a(0.965);
const p5 = (t) => {
  const tiene = t > coge && t < echa, O = { encuadre: 'dentro', camara: 'cerca', heno: 0.16 * (1 - suave(tramo(t, coge - 0.15, coge + 0.15))) }, g = T.establo(R, t, O);
  // la nieve que entra por el ventanuco y cae al suelo
  for (let k = 0; k < 26; k++) { const e = (t * 0.55 + hs(k, 21)) % 1; if (k > 8 + 18 * tramo(t, nieve - 0.4, nieve + 0.3)) continue; const X = 249 + (hs(k, 22) - 0.5) * 18 - e * e * (18 + hs(k, 23) * 22) + Math.sin(t * 3 + k) * 2, Y = 74 + e * 84; R.pset(Math.round(X), Math.round(Y), hex('#ffffff')); if (k % 3 === 0) R.pset(Math.round(X) + 1, Math.round(Y), hex('#c8dcf0')); }
  const mira = t > nieve;
  act(EL.vecino6VG, 262, 157, t, { dir: mira ? -1 : -1, triste: true, sorpresa: t > nieve && t < nieve + 0.4 });
  act(EL.vecino2VG, 166, 156, t, { dir: 1, triste: true, dedo: mira });
  act(EL.ninoVG, 243, 164, t, { dir: mira ? 1 : -1, triste: true, brazos: false });
  // el padre se agacha, recoge lo que queda y se lo lleva a la vaca
  const v0 = tramo(t, P5 + 0.2, coge - 0.4), v = tramo(t, coge + 0.35, echa - 0.1), x = lerp(lerp(236, 222, v0), 134, v), h1 = act(EL.vecino1VG, x, 162, t, { dir: -1, anda: (v0 > 0 && v0 < 1) || (v > 0 && v < 1), triste: true, sostiene: tiene ? true : t > coge - 0.4 && t <= coge ? [214, 158] : false });
  if (tiene) mata(h1.mano[0], h1.mano[1], 5, 31);
  if (t >= echa) { const u = tramo(t, echa, echa + 0.45); if (u < 1) mata(lerp(130, 74, u), lerp(150, 128, u) - Math.sin(u * 3.14) * 24, 5, 31, u * 3); pajitas(72, 126, t, echa + 0.42, 10, 32); }
  // la niña rebusca entre las losas y enseña las manos vacías
  const n1 = act(EL.ninaVG, 188, 171, t, { dir: 1, triste: true, sostiene: t < coge - 0.3 ? [208, 167 + Math.round(Math.sin(t * 8))] : false, brazos: t > coge + 0.2 && t < coge + 1.2 });
  T.establoDelante(R, t, O);
};

// ── 6 ── el estudio: los montones de tiza, el dedo y la lupa
const dedo = b(0.115), lupa = b(0.163), TIZ = [0.012, 0.03, 0.048, 0.066].map(b), MH = [34, 24, 15, 7];
const p6 = (t) => {
  const xs = [128, 148, 168, 188], pizarra = (R2) => { const W = H('#e8f0e4', '#a8c0b0');
      for (const [k, x] of xs.entries()) { const u = tramo(t, TIZ[k] - 0.15, TIZ[k] + 0.3); if (u <= 0) continue; const w = 8, al = MH[k], n = 60; for (let i = 0; i <= n * u; i++) { const q = i / n * 2 - 1, X = x + q * w, Y = 84 - al * Math.pow(1 - Math.abs(q) ** 2.4, 0.6); R2.pset(Math.round(X), Math.round(Y), W[0]); R2.pset(Math.round(X), Math.round(Y) + 1, W[i % 3 ? 0 : 1]); } if (u >= 1) { for (let i = 0; i < al * 0.8; i++) { const X = x + (hs(i, k, 5) - 0.5) * 11, Y = 83 - hs(i, k, 6) * al * 0.8; R2.linea(X, Y, X + 2, Y - 1.5, hex(i % 2 ? '#e8cc78' : '#c8a850')); } R2.linea(x - w - 1, 85, x + w + 1, 85, W[1]); } }
      const f = tramo(t, TIZ[3], TIZ[3] + 0.5); if (f > 0) { for (let i = 0; i <= 62 * f; i++) { const X = 126 + i, Y = 42 + i * 0.5; for (const j of [0, 1]) R2.pset(X, Math.round(Y) + j, hex('#f0a090')); } if (f >= 1) { R2.linea(188, 73, 181, 73, hex('#f0a090')); R2.linea(188, 73, 187, 66, hex('#f0a090')); } } };
  const O = { pizarra, sin: t > lupa ? ['lupa'] : [] }; T.estudio(R, t, O);
  // la mano con el puntero: toca cada montón; luego el dedo; luego la lupa de la mesa
  const k = TIZ.filter((q) => t > q - 0.35).length, idx = clamp(k - 1, 0, 3), apunta = t < dedo - 0.15, an = tramo(t, dedo + 1.2, lupa), x = lerp(82 + (apunta ? idx * 4 : 12), 226, suave(an)), con = t > lupa, dir = 1;
  const A = atom(x, 160, t, { s: 2, dir, pose: an > 0 && an < 1 ? 'camina' : apunta ? 'senala' : con ? 'sostiene' : 'saluda', cara: apunta ? 'triste' : con ? 'sonrisa' : 'guino', habla: 0 });
  if (apunta) { const px = xs[idx] + 1, py = 88 + Math.round(Math.sin(t * 9)); palo(A.mano[0] - 6, A.mano[1] + 5, px, py, H('#8a5a30', '#d8a868'), 1); R.disco(px, py, 1.6, K); R.disco(px, py, 0.8, hex('#ffffff')); }
  if (con) { T.AT.lupa(R, Math.round(A.mano[0]), Math.round(A.mano[1]), 2, 1); }
  T.estudioDelante(R, t, O);
};

// ── 7 ── «the cold drove them out»: la ventisca y las mantas
const p7 = (t) => {
  const O = { encuadre: 'embarcadero', camara: 'general', estacion: 0.67 }; T.vacia(R, t, O);
  // la ventisca: rachas largas a tres velocidades detrás de la gente
  const B = R.buf, q0 = 0.16 + 0.14 * Math.sin(t * 1.7); for (let y = 60; y < 180; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.021 - t * 3.4 + Math.sin(y * 0.05 + t) * 1.6 + y * 0.03); if (v > 0.55 && by(x, y) < (v - 0.55) * 1.2 + q0 * 0.4) B[y * 320 + x] = mz(B[y * 320 + x], hex('#e8f0f8'), 0.55); }
  const u = (t - P7), F = [[EL.vecino1VG, 176, 150, '#7a3a44', 0], [EL.vecino2VG, 148, 153, '#c8963a', 1], [EL.ninaVG, 124, 156, '#4a6a90', 2], [EL.ancianoVG, 96, 151, '#6a7a3a', 3], [EL.vecino4VG, 66, 154, '#a05a3a', 4]];
  for (const [d, x0, y, col, k] of F) { const x = x0 + u * 13, pa = Math.sin(u * 2.2 + k) > 0.9, raf = Math.sin(t * 7 + k * 1.7); act(d, x, y, t, { dir: 1, anda: !pa, triste: true, enfado: k === 0 });
    // la manta sobre los hombros, ceñida delante; solo el pico de abajo se lo lleva el viento
    const C3 = [mz(hex(col), K, 0.35), hex(col), mz(hex(col), hex('#ffffff'), 0.35)], X = Math.round(x), n = d === EL.ninaVG ? 7 : 9; for (let j = 0; j <= n; j++) { const Y = y - n - 2 + j, w0 = 2 - Math.round(j * 0.3), w1 = 11 + Math.round(j * 0.2), cola = j > n - 5 ? Math.round((j - n + 5) * (1.1 + 0.35 * raf)) : 0; for (let i = w0 - cola; i <= w1; i++) { const bo = i === w0 - cola || i === w1 || j === 0 || j === n, dy = i < w0 ? -Math.round((w0 - i) * 0.35 + Math.sin(t * 9 + i * 0.8 + k) * 0.5) : 0; R.pset(X + i, Y + dy, bo ? K : j === n - 2 ? C3[2] : i === 8 ? C3[0] : i < 4 ? C3[0] : C3[1]); } }
    // el hatillo a la espalda
    if (k % 2 === 0) { const Y = y - 13; R.disco(X - 2, Y, 5, K); R.disco(X - 2, Y, 4, (p, q) => ton(H('#8a7a5a', '#b8a47c', '#dcccA4'.toLowerCase()), 1.4 - (q - Y) * 0.3, p, q)); R.linea(X - 5, Y + 1, X + 1, Y - 2, hex('#6a4a30')); } }
  // Atom, a contracorriente: el viento lo empuja y se agarra la capucha
  const e = Math.sin(t * 5) * 2, A = atom(246 - u * 3 + e, 156, t, { dir: -1, pose: 'brazos', cara: 'sorpresa' });
  // la ventisca, a tres velocidades, por delante de todos
  const W = hex('#ffffff');
  for (let k = 0; k < 90; k++) { const vel = 150 + (k % 3) * 70, x = (hs(k, 41) * 360 + t * vel) % 360 - 20, y = 24 + (hs(k, 42) * 156 + t * (28 + k % 5 * 8)) % 156, l = 3 + (k % 3) * 3; if (y < 48 && x > 270) continue; R.linea(x, y, x + l, y + l * 0.22, k % 4 ? W : hex('#c8d8ec')); }
};

// ── 8 ── la balsa: el tubo baja, se clava en el barro y sube lleno
const clava = b(0.405), arriba = b(0.455);
const p8 = (t) => {
  const baj = suave(tramo(t, P8 - 0.4, clava)), sub = suave(tramo(t, arriba, P9 - 0.35)), O = { encuadre: 'balsa', camara: 'general', baja: baj * (1 - sub), corte: 1, ...(t > clava ? { lleno: 1 } : {}) }, g = T.lago(R, t, O);
  act(EL.cientificoVG, 118, 122, t, { dir: 1, sostiene: [135, 111 + Math.round(Math.sin(t * 9) * 3)], enfado: sub > 0 && sub < 0.6, sonrisa: sub >= 0.8 });
  act(EL.cientificaVG, 194, 122, t, { dir: -1, dedo: t > clava && sub < 0.5, sonrisa: sub > 0.4, habla: t < clava && Math.sin(t * 9) > 0, brazos: sub >= 0.9 });
  T.lagoDelante(R, t, O);
  // Atom bucea junto al tubo, con burbujas, y sigue el barro que sube
  const x = 184 + Math.sin(t * 1.3) * 3, y = lerp(lerp(142, 147, baj), 143, sub) + Math.sin(t * 2.1) * 1.2; T.AT.luciernaga(R, x, y, t, { brillo: 0.7, dir: -1, cara: t > clava && t < clava + 0.9 ? 'sorpresa' : 'sonrisa' }); T.c_gagVG(R, x, y - 6, t, { pieza: 'capucha', dir: -1 });
  for (let k = 0; k < 7; k++) { const e = (t * 0.8 + k / 7) % 1, X = x + 9 + Math.sin(e * 9 + k) * 2, Y = y - 2 - e * (y - 136); if (Y > 135) { R.pset(Math.round(X), Math.round(Y), hex('#e8f8ff')); if (k % 2) R.pset(Math.round(X) + 1, Math.round(Y), hex('#a8d8ec')); } }
};

// ── 9 ── el tubo abierto: del verde al ocre; el termómetro quieto y el frasco que se vacía
const cambia = b(0.612), agua9 = b(0.635);
const doble = (def, x, y, t, o, extra) => T.AT.escalado(R, () => { const r = R.actor(def, 20, 50, t, o); extra?.(r); }, 60, 56, x - 27 * 2, y - 50 * 2, 2);
const p9 = (t) => {
  const v = suave(tramo(t, cambia, cambia + 1.15)), lx = lerp(84, 104, tramo(t, P9, cambia)) + v * 120, O = { encuadre: 'balsa', camara: 'cerca', lupa: [Math.round(lx), 108] }; T.lago(R, t, O);
  const veT = t < cambia, veA = t >= cambia;
  // él: el termómetro, siempre igual
  doble(EL.cientificoVG, 118, 110, t, { dir: 1, sostiene: [38, 38], habla: veT && Math.sin(t * 9) > 0, sonrisa: !veT }, (r) => { const [x, y] = r.mano; R.rect(x - 1, y - 16, x + 3, y + 1, K); R.rect(x, y - 15, x + 2, y, hex('#f4f8ff')); R.rect(x + 1, y - 8, x + 1, y, hex('#e03a3a')); R.disco(x + 1, y + 2, 2.6, K); R.disco(x + 1, y + 2, 1.8, hex('#e03a3a')); for (let k = 0; k < 4; k++) R.pset(x + 2, y - 13 + k * 3, K); });
  // ella: el frasco de agua, que baja
  const n = 1 - 0.8 * suave(tramo(t, agua9 - 0.2, P10 - 0.15)); doble(EL.cientificaVG, 214, 110, t, { dir: -1, sostiene: [18, 38], habla: veA && Math.sin(t * 9) > 0, sorpresa: false }, (r) => { const [x, y] = r.mano; R.rect(x - 7, y - 11, x + 1, y + 2, K); R.rect(x - 6, y - 10, x, y + 1, hex('#dcecf4')); const h1 = Math.round(11 * n); for (let j = 0; j < h1; j++) R.rect(x - 6, y + 1 - j, x, y + 1 - j, hex(j === h1 - 1 ? '#a8e4ff' : '#3a9ad8')); R.rect(x - 8, y - 12, x + 2, y - 11, K); R.pset(x - 5, y - 8, hex('#ffffff')); });
  const d = T.lagoDelante(R, t, O), m = d?.mango ?? [lx + 30, 138];
  atom(m[0] + 9, 143, t, { dir: -1, pose: v > 0 && v < 1 ? 'camina' : 'sostiene', cara: v >= 0.6 ? 'sorpresa' : 'sonrisa' });
  T.c_gagVG; { const A = m; R.disco(A[0], A[1], 2.4, K); R.disco(A[0], A[1], 1.5, hex('#ffffff')); }
};

// ── 10 ── siglo a siglo: la nube pasa de largo y Atom corre detrás con el cubo
const cubo = (x, y) => { const M = H('#5a3a1c', '#9a6c34', '#cc9c54'); for (let j = 0; j < 8; j++) { const w = 6 - Math.round(j * 0.25); for (let i = -w; i <= w; i++) R.pset(x + i, y + j, Math.abs(i) === w || j === 7 ? K : j === 0 ? hex('#2a1c14') : j === 2 || j === 5 ? hex('#8a8a94') : M[i < -2 ? 2 : i > 2 ? 0 : 1]); } };
const p10 = (t) => {
  const u = tramo(t, P10 + 0.1, P11 - 0.1), seco = suave(u) * 0.95, O = { encuadre: 'seco', camara: 'general', seco, nube: lerp(0.26, 0.92, u) }, g = T.establo(R, t, O), nx = g.nube[0];
  const lejos = nx > 200; [[EL.vecino2VG, 74, 152], [EL.vecino3VG, 98, 155], [EL.ninaVG, 122, 158]].forEach(([d, x, y], k) => { const pasa = nx > x + 60; act(d, x, y, t, { dir: nx > x + 7 ? 1 : -1, brazos: !pasa && k !== 1, dedo: !pasa && k === 1, sonrisa: !pasa, triste: pasa }); });
  const ax = clamp(nx - 14 + Math.sin(t * 3) * 3, 60, 206), corre = ax < 205, sal = corre ? Math.abs(Math.sin(t * 8)) * 3 : 0, A = atom(ax, 163, t, { dir: 1, pose: 'sostiene', cara: corre ? 'sonrisa' : 'triste', salto: sal });
  T.establoDelante(R, t, O);
  cubo(Math.round(A.mano[0] + 5), Math.round(A.mano[1] - 5));
};

// ── 11 ── la guadaña y el cesto
const corta1 = b(0.867), corta2 = b(0.925), pajaF = b(0.965);
// el cesto de mimbre, grande, que gira (an) alrededor del asa
const cesto = (x, y, an) => { const M = H('#5a3a1c', '#8a5c2c', '#b8864a', '#dcb070', '#f0d098'), ca = Math.cos(an), sa = Math.sin(an); for (let j = -17; j <= 17; j++) for (let i = -19; i <= 19; i++) { const p = ca * i + sa * j, q = -sa * i + ca * j, w = 13.5 - (q + 9) * 0.22; if (q < -9 || q > 9 || Math.abs(p) > w) continue; const bo = Math.abs(p) > w - 1.2 || q > 7.9 || q < -7.9, fi = Math.floor((q + 9) / 3), co = Math.floor((p + 30 + (fi & 1) * 2) / 4); R.pset(Math.round(x + i), Math.round(y + j), bo ? K : q < -4.6 ? M[q < -6.4 ? 3 : 0] : M[((fi + co) & 1 ? 1 : 3) + (p < -5 ? 1 : p > 7 ? -1 : 0)]); } };
const p11 = (t) => {
  const seco = 0.25 + 0.75 * suave(tramo(t, P11, corta2)), O = { encuadre: 'seco', camara: 'cerca', seco, escala: 2 }; T.establo(R, t, O);
  const sg = t < corta1 - 0.5 ? 0 : t < corta1 + 0.2 ? suave(tramo(t, corta1 - 0.25, corta1 + 0.15)) : t < corta2 + 0.6 ? 1 - suave(tramo(t, corta1 + 0.35, corta2 - 0.3)) + suave(tramo(t, corta2 - 0.05, corta2 + 0.3)) : 1;
  // el vecino, con su cesto: espera, lo vuelca y no cae más que una paja
  const vu = suave(tramo(t, pajaF - 0.5, pajaF)); sombra(58, 167, 16);
  let me = [0, 0]; doble(EL.vecino5VG, 58, 166, t, { dir: 1, sostiene: [38, 38 - vu * 5], triste: t > corta2 }, (r) => { me = r.mano; });
  cesto(58 - 54 + me[0] * 2 + 9, 66 + me[1] * 2 + 1, vu * 2.75);
  const A = atom(148, 167, t, { s: 2, dir: -1, pose: 'sostiene', cara: t > corta2 + 0.2 ? 'triste' : 'normal' });
  T.c_gagVG(R, A.mano[0], A.mano[1], t, { pieza: 'guadana', escala: 1.7, dir: -1, siega: 0.38 + 0.62 * sg });
  T.establoDelante(R, t, O);
  pajitas(108, 160, t, corta1, 14, 3, 1.4);
  for (let i = 0; i < 12; i++) { const e = (t - corta2) / 0.9; if (e > 0 && e < 1) R.disco(104 + (i - 6) * (2 + e * 5), 164 - Math.sin(e * 3.1) * (4 + hs(i, 1) * 9), 1.4 - e, hex(i % 2 ? '#c8b088' : '#94805c')); }
  if (t > pajaF) { const e = tramo(t, pajaF, pajaF + 1.3), X = 96 + Math.sin(e * 8) * 9 * (1 - e * 0.5), Y = lerp(148, 171, e), q = Math.sin(e * 8) * 0.8; for (const [o, c] of [[1, K], [0, PAJ[4]]]) for (const w of o ? [-1, 1, 2] : [0]) R.linea(X - Math.cos(q) * 5, Y - Math.sin(q) * 5 + w, X + Math.cos(q) * 5, Y + Math.sin(q) * 5 + w, c); }
};
const año = (t) => t < P6 ? 1300 : t < P7 ? null : t < P8 ? 1350 : t < P10 ? 2018 : t < P11 ? Math.round(lerp(1200, 1400, tramo(t, P10, P11 - 0.2))) : 1400;
const efectos = [[asoma, 'pop'], [cae1, 'papel'], [P2 + 0.4, 'pasos'], [oscuro, 'interruptor'], [vuela, 'boing'], [monta + 0.05, 'golpecito'], [lame, 'chof'], [coge, 'papel'], [nieve, 'viento'], [TIZ[0], 'lapiz'], [TIZ[2], 'lapiz'], [lupa, 'toc'], [P7 + 0.2, 'rafaga'], [P8 + 0.3, 'maquina'], [clava, 'chof'], [arriba + 0.3, 'burbujas'], [cambia, 'brillo'], [P10 + 0.4, 'lluvia'], [corta1, 'whoosh'], [corta2, 'toc'], [pajaF - 0.3, 'golpecito']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { efectos, año });
''')
