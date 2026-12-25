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
  const lleva = (def, i, y, xv) => { const t0 = Q[i], v1 = tramo(t, t0 + 0.4, t0 + 1.7), v2 = tramo(t, t0 + 1.95, t0 + 3.1), xb = i ? 180 : 197, x = lerp(lerp(xb, xv, v1), xb, v2), con = t > t0 + 0.25 && v1 < 1, h1 = act(def, x, y, t, { dir: v1 > 0 && v2 === 0 ? -1 : 1, anda: (v1 > 0 && v1 < 1) || (v2 > 0 && v2 < 1), sostiene: (t > t0 - 0.2 && v1 === 0) || con, sonrisa: v1 >= 1 }); if (con) mata(h1.mano[0], h1.mano[1], 6, 11 + i); if (v1 >= 1) { const u = tramo(t, t0 + 1.7, t0 + 2); mata(lerp(xv - 2, xv - 13, u), lerp(y - 11, 147, u) - Math.sin(u * 3) * 6, u < 1 ? 5 : 4, 11 + i); } };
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
  act(EL.vecino6VG, 272, 157, t, { dir: mira ? -1 : -1, triste: true, sorpresa: t > nieve && t < nieve + 0.4 });
  act(EL.vecino2VG, 239, 155, t, { dir: mira ? 1 : -1, triste: true, dedo: mira });
  act(EL.ninoVG, 255, 164, t, { dir: mira ? 1 : -1, triste: true, brazos: false });
  // el padre se agacha, recoge lo que queda y se lo lleva a la vaca
  const v0 = tramo(t, P5 + 0.2, coge - 0.4), v = tramo(t, coge + 0.35, echa - 0.1), x = lerp(lerp(221, 216, v0), 138, v), h1 = act(EL.vecino1VG, x, 162, t, { dir: -1, anda: (v0 > 0 && v0 < 1) || (v > 0 && v < 1), triste: true, sostiene: tiene ? [x - 8, 141] : t > coge - 0.4 && t <= coge ? [214, 158] : false });
  if (tiene) mata(h1.mano[0] - 1, h1.mano[1] - 2, 7, 31);
  if (t >= echa) { const u = tramo(t, echa, echa + 0.45); if (u < 1) mata(lerp(130, 74, u), lerp(142, 128, u) - Math.sin(u * 3.14) * 22, 7, 31, u * 3); pajitas(72, 126, t, echa + 0.42, 10, 32); }
  // la niña rebusca entre las losas y enseña las manos vacías
  const n1 = act(EL.ninaVG, 176, 171, t, { dir: t > coge + 0.7 ? -1 : 1, triste: true, sostiene: t < coge - 0.3 ? [198, 167 + Math.round(Math.sin(t * 8))] : false, brazos: t > coge + 0.2 && t < coge + 1.2 });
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
  // Atom va delante y les alumbra el camino con el farol
  const e = Math.sin(t * 5) * 1.5, ax = 262 - u * 2 + e; for (let y = 112; y < 162; y++) for (let x = 222; x < 284; x++) { const l = clamp(1 - Math.hypot(x - ax + 9, (y - 143) * 1.15) / 30) * (0.5 + 0.08 * Math.sin(t * 11)); if (l > 0) B[y * 320 + x] = mz(B[y * 320 + x], hex('#ffcf7a'), l); }
  const A = atom(ax, 156, t, { dir: -1, pose: 'saluda', cara: Math.sin(u * 2.2) > 0.9 ? 'sorpresa' : 'normal' }); T.c_gagVG(R, A.mano[0] - 3, A.mano[1], t, { pieza: 'farol', mano: true });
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
  const v = suave(tramo(t, cambia, cambia + 1.15)), lx = lerp(76, 90, tramo(t, P9, cambia)) + v * 142, O = { encuadre: 'balsa', camara: 'cerca', lupa: [Math.round(lx), 108] }; T.lago(R, t, O);
  const veT = t < cambia, veA = t >= cambia;
  // él: el termómetro, siempre igual
  doble(EL.cientificoVG, 112, 110, t, { dir: 1, sostiene: [38, 38], habla: veT && Math.sin(t * 9) > 0, sonrisa: !veT }, (r) => { const [x, y] = r.mano; R.rect(x - 1, y - 16, x + 3, y + 1, K); R.rect(x, y - 15, x + 2, y, hex('#f4f8ff')); R.rect(x + 1, y - 8, x + 1, y, hex('#e03a3a')); R.disco(x + 1, y + 2, 2.6, K); R.disco(x + 1, y + 2, 1.8, hex('#e03a3a')); for (let k = 0; k < 4; k++) R.pset(x + 2, y - 13 + k * 3, K); });
  // ella: el frasco de agua, que baja
  const n = 1 - 0.8 * suave(tramo(t, agua9 - 0.2, P10 - 0.15)); doble(EL.cientificaVG, 184, 110, t, { dir: -1, sostiene: [18, 38], habla: veA && Math.sin(t * 9) > 0, sorpresa: false }, (r) => { const [x, y] = r.mano; R.rect(x - 7, y - 11, x + 1, y + 2, K); R.rect(x - 6, y - 10, x, y + 1, hex('#dcecf4')); const h1 = Math.round(11 * n); for (let j = 0; j < h1; j++) R.rect(x - 6, y + 1 - j, x, y + 1 - j, hex(j === h1 - 1 ? '#a8e4ff' : '#3a9ad8')); R.rect(x - 8, y - 12, x + 2, y - 11, K); R.pset(x - 5, y - 8, hex('#ffffff')); });
  const d = T.lagoDelante(R, t, O), m = d?.mango ?? [lx + 30, 138];
  atom(m[0] + 9, 143, t, { dir: -1, pose: v > 0 && v < 1 ? 'camina' : 'sostiene', cara: v >= 0.6 ? 'sorpresa' : 'sonrisa' });
  T.c_gagVG; { const A = m; R.disco(A[0], A[1], 2.4, K); R.disco(A[0], A[1], 1.5, hex('#ffffff')); }
};

// ── 10 ── siglo a siglo: la nube pasa de largo y Atom corre detrás con el cubo
const cubo = (x, y) => { const M = H('#8a5a2c', '#c08a48', '#ecc078'); for (let j = -1; j < 11; j++) { const w = 9 - Math.round(j * 0.25); for (let i = -w; i <= w; i++) R.pset(x + i, y + j, Math.abs(i) === w || j === 10 || j === -1 ? K : j === 0 ? hex('#3a2414') : j === 3 || j === 7 ? hex(i < 0 ? '#dce4ee' : '#9aa4b4') : i % 4 === 0 ? M[0] : M[i < -3 ? 2 : i > 4 ? 0 : 1]); } };
const p10 = (t) => {
  const u = tramo(t, P10 + 0.1, P11 - 0.1), seco = suave(u) * 0.95, O = { encuadre: 'seco', camara: 'general', seco, nube: lerp(0.26, 0.92, u) }, g = T.establo(R, t, O), nx = g.nube[0];
  const lejos = nx > 200; [[EL.vecino2VG, 74, 152], [EL.vecino3VG, 98, 155], [EL.ninaVG, 122, 158]].forEach(([d, x, y], k) => { const pasa = nx > x + 60; act(d, x, y, t, { dir: nx > x + 7 ? 1 : -1, brazos: !pasa && k !== 1, dedo: !pasa && k === 1, sonrisa: !pasa, triste: pasa }); });
  const ax = clamp(nx - 14 + Math.sin(t * 3) * 3, 60, 206), corre = ax < 205, sal = corre ? Math.abs(Math.sin(t * 8)) * 3 : 0, A = atom(ax, 163, t, { dir: 1, pose: 'sostiene', cara: corre ? 'sonrisa' : 'triste', salto: sal });
  T.establoDelante(R, t, O);
  cubo(Math.round(A.mano[0] + 8), Math.round(A.mano[1] - 9));
};

// ── 11 ── la guadaña y el cesto
const corta1 = b(0.867), corta2 = b(0.925), pajaF = b(0.965);
// el cesto de mimbre, grande, que gira (an) alrededor del asa
const cesto = (x, y, an) => { const M = H('#5a3a1c', '#8a5c2c', '#b8864a', '#dcb070', '#f0d098'), ca = Math.cos(an), sa = Math.sin(an); for (let j = -17; j <= 17; j++) for (let i = -19; i <= 19; i++) { const p = ca * i + sa * j, q = -sa * i + ca * j, w = 13.5 - (q + 9) * 0.22; if (q < -9 || q > 9 || Math.abs(p) > w) continue; const bo = Math.abs(p) > w - 1.2 || q > 7.9 || q < -7.9, fi = Math.floor((q + 9) / 3), co = Math.floor((p + 30 + (fi & 1) * 2) / 4); R.pset(Math.round(x + i), Math.round(y + j), bo ? K : q < -4.6 ? M[q < -6.4 ? 3 : 0] : M[((fi + co) & 1 ? 1 : 3) + (p < -5 ? 1 : p > 7 ? -1 : 0)]); } };
const APARTE = R.nuevo();
const p11 = (t) => {
  const seco = 0.25 + 0.75 * suave(tramo(t, P11, corta2)), O = { encuadre: 'seco', camara: 'cerca', seco, escala: 2 }; T.establo(R, t, O);
  const sg = t < corta1 - 0.5 ? 0 : t < corta1 + 0.2 ? suave(tramo(t, corta1 - 0.25, corta1 + 0.15)) : t < corta2 + 0.6 ? 1 - suave(tramo(t, corta1 + 0.35, corta2 - 0.3)) + suave(tramo(t, corta2 - 0.05, corta2 + 0.3)) : 1;
  // el vecino, con su cesto: espera, lo vuelca y no cae más que una paja
  const vu = suave(tramo(t, pajaF - 0.5, pajaF)); sombra(58, 167, 16);
  let me = [0, 0]; doble(EL.vecino5VG, 58, 166, t, { dir: 1, sostiene: [38, 38 - vu * 5], triste: t > corta2 }, (r) => { me = r.mano; });
  cesto(58 - 54 + me[0] * 2 + 9, 66 + me[1] * 2 + 1, vu * 2.75);
  const O2 = { s: 2, dir: -1, pose: 'sostiene', cara: t > corta2 + 0.2 ? 'triste' : 'normal' }, prev = R.usar(APARTE), m = T.AT.atom(R, 148, 167, t, O2).mano; R.usar(prev);
  T.c_gagVG(R, m[0], m[1], t, { pieza: 'guadana', escala: 1.7, dir: -1, siega: 0.2 + 0.8 * sg }); atom(148, 167, t, O2);
  T.establoDelante(R, t, O);
  pajitas(108, 160, t, corta1, 14, 3, 1.4);
  for (let i = 0; i < 12; i++) { const e = (t - corta2) / 0.9; if (e > 0 && e < 1) R.disco(104 + (i - 6) * (2 + e * 5), 164 - Math.sin(e * 3.1) * (4 + hs(i, 1) * 9), 1.4 - e, hex(i % 2 ? '#c8b088' : '#94805c')); }
  // el viento seco se lleva las últimas pajas
  if (t > corta1 + 0.3) for (let i = 0; i < 9; i++) { const e = ((t - corta1) * 0.42 + hs(i, 51)) % 1, X = -10 + e * 345, Y = 128 + hs(i, 52) * 44 - Math.sin(e * 9 + i) * 7, q = t * 7 + i; R.linea(X, Y, X + Math.cos(q) * 4, Y + Math.sin(q) * 3, PAJ[2 + i % 4]); }
  if (t > pajaF) { const e = tramo(t, pajaF, pajaF + 1.3), X = 96 + Math.sin(e * 8) * 9 * (1 - e * 0.5), Y = lerp(148, 171, e), q = Math.sin(e * 8) * 0.8; for (const [o, c] of [[1, K], [0, PAJ[4]]]) for (const w of o ? [-1, 1, 2] : [0]) R.linea(X - Math.cos(q) * 8, Y - Math.sin(q) * 7 + w, X + Math.cos(q) * 8, Y + Math.sin(q) * 7 + w, c); }
};
const año = (t) => t < P6 ? 1300 : t < P7 ? null : t < P8 ? 1350 : t < P10 ? 2018 : t < P11 ? Math.round(lerp(1200, 1400, tramo(t, P10, P11 - 0.2))) : 1400;
const efectos = [[asoma, 'pop'], [cae1, 'papel'], [P2 + 0.4, 'pasos'], [oscuro, 'interruptor'], [vuela, 'boing'], [monta + 0.05, 'golpecito'], [lame, 'chof'], [coge, 'papel'], [nieve, 'viento'], [TIZ[0], 'lapiz'], [TIZ[2], 'lapiz'], [lupa, 'toc'], [P7 + 0.2, 'rafaga'], [P8 + 0.3, 'maquina'], [clava, 'chof'], [arriba + 0.3, 'burbujas'], [cambia, 'brillo'], [P10 + 0.4, 'lluvia'], [corta1, 'whoosh'], [corta2, 'toc'], [pajaF - 0.3, 'golpecito']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { efectos, año });
''')

E['vg-vacia'] = ('La colonia vacía', '''// VG-VACIA (frases 12 y 13), cartela «1350». Nueve planos:
//  1. (1350) una tarde gris en la colonia del sur: un mensajero llega corriendo y los vecinos se juntan a oírlo;
//  2. de noche, en el embarcadero: rumores alrededor del farol; uno señala al norte y allí lejos se apaga una lucecita;
//  3. la proa toca la orilla del norte entre la niebla: Ívar salta a tierra; Atom salta detrás y resbala;
//  4. Ívar llama a las granjas y solo vuelve el eco; en «no one there» se para todo (golpe);
//  5. la sala: la mesa puesta y nadie; el remero abre los brazos y Atom mira dentro del caldero;
//  6. GAG 6: la oveja descorre la cortina, mira a Atom como la dueña de la casa y le cierra en las narices;
//  7. la vuelta: callados, miran atrás; una oveja los despide en la orilla y la niebla se traga las casas;
//  8. (1360→1390) la familia mira el horizonte: un barco se va, pasan las estaciones y no llega ninguno;
//  9. (sin año) el estudio: el barco de papel del rey se hunde en su cuenco y en la maqueta se apaga la luz de arriba.''', COMUN + r'''
const AJ_T = {"ultimos": [[0.0, 0.0], [0.045, 0.0334], [0.064, 0.0574], [0.08, 0.0667], [0.097, 0.0886], [0.113, 0.1262], [0.172, 0.1606], [0.198, 0.1856], [0.208, 0.2044], [0.221, 0.2096], [0.24, 0.2284], [0.254, 0.2639], [0.263, 0.2774], [0.276, 0.2889], [0.309, 0.3035], [0.371, 0.3473], [0.444, 0.4234], [0.531, 0.4808], [0.575, 0.5402], [0.602, 0.558], [0.717, 0.6654], [0.757, 0.7154], [0.776, 0.7655], [0.823, 0.8093], [0.839, 0.8291], [0.883, 0.8959], [0.908, 0.9199], [0.953, 0.9407], [0.984, 0.9699], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const b = (f) => en('nadie', f), c = (f) => en('ultimos', AJ('ultimos', f));
// los cortes, en la palabra: «when word», «They sent», «Ívar», tras «no one there», «cows and sheep», «trip back»,
// «And think», «until the king's»
const P2 = b(0.157), P3 = b(0.437), P4 = b(0.598), P5 = b(0.775), P6 = b(0.93), P7 = c(0.064), P8 = c(0.43), P9 = c(0.757);
// el color de una tarde gris: menos color y un poso azulado
const gris = (q, f) => { const l = (q & 255) * 0.3 + ((q >> 8) & 255) * 0.59 + ((q >> 16) & 255) * 0.11, g = (0xff000000 | (Math.min(255, Math.round(l * 0.86 + 20)) << 16) | (Math.round(l * 0.8 + 10) << 8) | Math.round(l * 0.72 + 6)) >>> 0; return mz(q, g, f); };
// pinta f() y le da el tono gris solo a lo que f ha pintado
const enGris = (f, k) => { const antes = R.buf.slice(); f(); const B = R.buf; for (let i = 0; i < 57600; i++) if (B[i] !== antes[i]) B[i] = gris(B[i], k); };
// pinta f() por detrás de una borda: lo que cae por debajo de y = borda(x) se queda como estaba
const trasBorda = (f, borda, x0, x1, y0, y1) => { const antes = R.buf.slice(), r = f(), B = R.buf; for (let y = y0; y <= y1; y++) for (let x = Math.max(0, x0); x <= x1; x++) if (y >= borda(x)) B[y * 320 + x] = antes[y * 320 + x]; return r; };
const gota = (x, y, r, col = '#bfe8ff') => R.disco(Math.round(x), Math.round(y), r, hex(col));

// ── 1 ── el mensajero
const avisa = b(0.024);
const p1 = (t) => {
  const O = { encuadre: 'granja', camara: 'general' }; enGris(() => T.fiordo(R, t, O), 0.5);
  const u = tramo(t, 0.7, 3.1), mx = lerp(312, 158, u), hab = t > 3.2 && Math.sin(t * 11) > -0.2, corre = u < 1;
  // salen de la casa y de la siega y se juntan; cada uno llega a su hora
  const V = [[EL.vecino2VG, 142, 110, 137, 154, 1.7, 3.0], [EL.vecino3VG, 40, 91, 150, 158, 1.5, 3.3], [EL.ninoVG, 60, 129, 160, 167, 2.0, 3.6]];
  for (const [d, x0, x1, y0, y1, t0, t1] of V) { const v = tramo(t, t0, t1), y = lerp(y0, y1, v); act(d, lerp(x0, x1, v), y, t, { dir: v > 0 && v < 1 && x1 < x0 ? -1 : 1, anda: v > 0 && v < 1, sorpresa: v >= 1 && t < 4.7, triste: t >= 4.7 }); }
  const v4 = tramo(t, 2.2, 3.7); act(EL.vecino6VG, lerp(236, 204, v4), 157, t, { dir: -1, anda: v4 > 0 && v4 < 1, sorpresa: t > 4 });
  const h1 = act(EL.remeroVG, mx, 162, t, { dir: -1, anda: corre, brazos: corre && t < 2.3, habla: hab, dedo: !corre && t > 3.9, salto: corre ? Math.abs(Math.sin(t * 11)) * 3 : 0 });
  if (!corre) { soplo(mx - 1, 151, t, -1, 0.7); for (let i = 0; i < 3; i++) { const e = (t * 1.4 + i / 3) % 1; gota(mx + 15 + e * 6, 140 - Math.sin(e * 3.1) * 5, 0.8); } }
  else for (let i = 0; i < 4; i++) { const e = (t * 2.2 + i / 4) % 1; R.disco(Math.round(mx + 17 + e * 12), Math.round(161 - e * 4), 1.8 - e * 1.4, hex('#b8ac94')); }
  const w = tramo(t, 1.6, 3.2); atom(lerp(20, 72, w), 168, t, { dir: 1, pose: w < 1 ? 'camina' : 'piensa', cara: t > 3.6 ? 'sorpresa' : 'normal' });
  enGris(() => T.fiordoDelante(R, t, O), 0.5);
  for (let k = 0; k < 46; k++) { const x = (hs(k, 61) * 350 + t * 46) % 350 - 15, y = 20 + (hs(k, 62) * 160 + t * (150 + k % 4 * 22)) % 160; if (x > 268 && y < 50) continue; R.linea(x, y, x + 1.4, y + 5, mz(R.pget(clamp(Math.round(x), 0, 319), clamp(Math.round(y), 0, 179)), hex('#dce6f0'), 0.6)); }
};

// ── 2 ── los rumores, alrededor del farol
const senala = b(0.288), apagaN = b(0.383);
const p2 = (t) => {
  const far = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7), O = { encuadre: 'embarcadero', camara: 'cerca', farol: 1, sentados: true }; T.vacia(R, t, O);
  const norte = t > senala, q = Math.floor((t - P2) / 0.85) % 3, hab = Math.sin(t * 10) > 0, mira = (k) => (t > senala + 0.15 + k * 0.12 ? -1 : 1);
  act(EL.ancianoVG, 126, 153, t, { sombra: false, dir: mira(0), habla: q === 0 && hab && !norte, triste: norte });
  act(EL.vecino6VG, 151, 153, t, { sombra: false, dir: mira(1), habla: q === 1 && hab && !norte, sorpresa: norte });
  T.vaciaDelante(R, t, O);
  act(EL.vecino1VG, 104, 162, t, { dir: norte ? -1 : 1, sorpresa: norte && t < senala + 1.2, triste: t >= senala + 1.2 });
  const lle = tramo(t, P2 + 0.1, P2 + 1.1), h1 = act(EL.remeroVG, lerp(191, 178, lle), 164, t, { dir: -1, anda: lle < 1, habla: (q === 2 || norte) && hab, dedo: norte && t < apagaN + 0.5, enfado: norte });
  const ax = 214, A = atom(ax, 169, t, { dir: -1, pose: norte ? 'piensa' : 'quieto', cara: norte ? 'sorpresa' : 'normal' });
  // la noche: todo se oscurece menos el corro del farol
  const B = R.buf, N = hex('#0e1230'), k0 = 0.62 * suave(tramo(t, P2 - 0.6, P2 + 0.4) * 0.4 + 0.6); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 176) / 1.35, y - 138), l = clamp(1.25 - d / 74 * (1.1 - far * 0.15)), i = y * 320 + x; B[i] = l > 0.6 ? mz(mz(B[i], N, k0 * (1 - l)), hex('#ffb860'), (l - 0.6) * 0.22) : mz(B[i], N, k0 * (1 - l)); }
  // allí lejos, en la orilla del norte, una lucecita que tiembla y se apaga
  const f = 1 - tramo(t, apagaN, apagaN + 0.35), tb = f * (t > apagaN - 0.8 ? (Math.sin(t * 31) > -0.3 ? 1 : 0.35) : 1), nx = 47, ny = 77; if (tb > 0) { for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const g = (1 - Math.hypot(x, y) / 11) * tb; if (g > 0) R.pset(nx + x, ny + y, mz(R.pget(nx + x, ny + y), hex('#ffc860'), g * 0.85)); } R.rect(nx - 1, ny - 2, nx + 1, ny, hex('#fff4c0')); R.rect(nx - 1, ny + 1, nx + 1, ny + 7, mz(R.pget(nx, ny + 4), hex('#ffc860'), 0.4 * tb)); }
  else for (let i = 0; i < 4; i++) { const e = clamp((t - apagaN - 0.35) / 1.4 - i * 0.12); if (e > 0 && e < 1) R.pset(Math.round(nx + Math.sin(e * 8 + i) * 2), Math.round(ny - 4 - e * 12), hex('#b8bcd8')); }
  if (t > P2 + 1.2 && t < senala - 0.2) R.bocadillo(ax - 8, 142, { icono: '?' });
};

// ── 3 ── la proa toca tierra; salta Ívar y salta Atom
const G3 = (f) => P3 + (P4 - P3) * f, BOR = (x) => 71 + (118 - x) * 0.34 - Math.max(0, x - 100) * 0.2;
const p3 = (t) => {
  const lle = tramo(t, P3 - 0.5, G3(0.24)), O = { encuadre: 'niebla', camara: 'cerca', llega: lle, aclara: tramo(t, P3, G3(0.8)) }, g = T.vacia(R, t, O), dx = g.roda[0] - 118, dy = g.roda[1] - 71, borda = (x) => BOR(x - dx) + dy;
  const s1 = G3(0.3), c1 = G3(0.46), s2 = G3(0.6), c2 = G3(0.74), j1 = tramo(t, s1, c1), j2 = tramo(t, s2, c2);
  // a bordo: el remero y, hasta que saltan, Ívar y Atom, tapados por la borda
  trasBorda(() => { R.actor(EL.remeroVG, 34 + dx, 110 + dy, t, { dir: 1, sostiene: t < c1, dedo: t > c1, habla: t > c1 && Math.sin(t * 9) > 0 }); if (j1 === 0) R.actor(EL.ivarVG, 82 + dx, 93 + dy, t, { dir: 1, sorpresa: lle < 1 }); if (j2 === 0) atom(66 + dx, 100 + dy, t, { sombra: false, dir: 1, pose: 'quieto', cara: 'sorpresa' }); }, borda, 0, 118, 40, 130);
  const salto = (u, x0, y0, x1, y1, h) => [lerp(x0, x1, u), lerp(y0, y1, u * u) - Math.sin(u * 3.14) * h];
  if (j2 > 0) { const [x, y] = salto(j2, 73, 92, 142, 164, 18), pat = t > c2 && t < c2 + 0.55; atom(j2 < 1 ? x : lerp(142, 156, suave(tramo(t, c2, c2 + 0.5))), y, t, { sombra: j2 >= 1, dir: 1, pose: j2 < 1 || pat ? 'brazos' : 'saluda', cara: j2 < 1 || pat ? 'sorpresa' : 'sonrisa', caida: pat ? 0.8 : 0 }); if (pat) for (let i = 0; i < 6; i++) { const e = (t - c2) / 0.55; R.disco(Math.round(142 + (i - 3) * (2 + e * 4)), Math.round(163 - Math.sin(e * 3.1) * (3 + i % 3 * 3)), 1.3, hex(i % 2 ? '#949c9e' : '#d6d8d2')); } }
  if (j1 > 0) { const w = tramo(t, c1 + 0.25, G3(0.92)), [x, y] = salto(j1, 85, 82, 134, 157, 14); act(EL.ivarVG, j1 < 1 ? x : lerp(134, 196, w), y, t, { sombra: j1 >= 1, dir: 1, anda: w > 0 && w < 1, brazos: j1 < 1, dedo: w >= 1, habla: w >= 1, sorpresa: j1 < 1 }); if (t > c1 && t < c1 + 0.5) for (let i = 0; i < 6; i++) { const e = (t - c1) / 0.5; R.disco(Math.round(141 + (i - 3) * (2 + e * 4)), Math.round(157 - Math.sin(e * 3.1) * (3 + i % 3 * 2)), 1.2, hex(i % 2 ? '#949c9e' : '#d6d8d2')); } }
  T.vaciaDelante(R, t, O);
};

// ── 4 ── la llamada y el eco; en «no one there» se para todo
const golpe = b(0.742), LLAMA = [b(0.61), b(0.665)];
// las ondas de la voz: tres arcos gruesos que salen de la boca, y más finos los que devuelve el monte
const eco = (x, y, t, t0, dir, vuelve) => { const u = (t - t0) / 1.2; if (u <= 0 || u >= 1) return; for (let k = 0; k < 3; k++) { const r = vuelve ? 122 - u * 96 + k * 9 : 16 + u * 96 - k * 9; if (r < 14 || r > 120) continue; const f = vuelve ? 0.75 - Math.abs(u - 0.5) : 1.5 - u * 1.3 - k * 0.1, g = vuelve ? 1 : 2; for (let q = -0.42; q <= 0.42; q += 0.35 / r) for (let e = -1; e <= g; e++) { const X = Math.round(x + dir * Math.cos(q) * (r + e)), Y = Math.round(y + Math.sin(q) * (r + e)); if (X < 0 || X > 319 || Y < 22 || Y > 160) continue; const bo = e < 0 || e === g, al = clamp(f) * (bo ? 0.5 : 1); R.pset(X, Y, mz(ECO[Y * 320 + X], bo ? hex('#2c3a4a') : hex('#ffffff'), al)); } } };
let ECO = null;
const p4 = (t) => {
  const PARA = 0.95, tt = t < golpe ? t : t < golpe + PARA ? golpe : t - PARA, O = { encuadre: 'granjas', camara: 'general' }; T.vacia(R, tt, O);
  const nada = t > golpe, u1 = tramo(t, P4, LLAMA[0]), dir = t < LLAMA[1] - 0.25 ? -1 : 1;
  // los remeros miran por las puertas
  const v = tramo(t, P4 + 0.2, b(0.64)), w = tramo(t, P4 + 0.2, b(0.66)); act(EL.remeroVG, lerp(40, 63, v), lerp(156, 143, v), t, { dir: nada ? 1 : t > b(0.66) ? (Math.sin(t * 2.6) > 0 ? 1 : -1) : 1, anda: v < 1, quieto: nada, sorpresa: nada }); act(EL.remero2VG, lerp(258, 224, w), lerp(158, 143, w), t, { dir: -1, anda: w < 1, dedo: !nada && w >= 1 && t < b(0.72), quieto: nada, sorpresa: nada });
  const gr = (LLAMA.some((q) => t > q && t < q + 0.75)); act(EL.ivarVG, lerp(178, 156, u1), 158, t, { dir: u1 < 1 ? -1 : dir, anda: u1 < 1, brazos: gr, habla: gr, triste: nada, quieto: nada });
  const cx = 163, cy = 141; ECO = R.buf.slice(); eco(cx, cy, t, LLAMA[0], -1, false); eco(cx, cy, t, LLAMA[1], 1, false); if (!nada) { eco(cx, cy, t, LLAMA[0] + 0.75, -1, true); eco(cx, cy, t, LLAMA[1] + 0.75, 1, true); }
  atom(118, 163, t, { dir: 1, pose: nada ? 'quieto' : 'piensa', cara: nada ? 'triste' : 'normal' });
  T.vaciaDelante(R, tt, O);
  // el golpe: un velo frío que baja un instante sobre el prado
  const q = pul(t, golpe, golpe + PARA + 0.5, 0.35); if (q > 0) { const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 143) / 1.6, y - 146), i = y * 320 + x; if (d > 26) B[i] = gris(B[i], q * 0.75 * clamp((d - 26) / 60)); } }
};

// ── 5 ── la sala vacía
const p5 = (t) => {
  const D = P6 - P5, O = { encuadre: 'granjas', camara: 'dentro' }; T.vacia(R, t, O);
  const u = tramo(t, P5 + 0.1, P5 + D * 0.4), x = lerp(240, 186, u), y = lerp(142, 160, clamp(u * 2)), coge = t > P5 + D * 0.46, f = tramo(t, P5 + D * 0.55, P5 + D * 0.72);
  // el remero se queda en el umbral y, en «the others», abre los brazos
  const w = tramo(t, P5 + D * 0.3, P5 + D * 0.6); if (w > 0) act(EL.remeroVG, lerp(241, 250, w), lerp(141, 157, w), t, { dir: -1, anda: w < 1, brazos: t > P5 + D * 0.7, triste: t > P5 + D * 0.7 });
  const h1 = act(EL.ivarVG, x, y, t, { dir: -1, anda: u < 1, sostiene: coge ? [176, 146 - f * 5] : false, triste: f > 0.5, sorpresa: u >= 1 && !coge });
  if (coge) { const [a0, b0] = h1.mano, M = H('#4a2e1c', '#8a5c34', '#c08a50', '#e8b878'); for (let j = 0; j < 7; j++) { const an = 7 - Math.round(j * j * 0.12); for (let i = -an; i <= an; i++) R.pset(a0 - 2 + i, b0 - 4 + j, Math.abs(i) === an || j === 6 ? K : j === 0 ? M[3] : j === 1 ? M[0] : M[i < -2 ? 2 : 1]); } }
  // Atom se asoma al caldero y dentro tampoco hay nadie
  const v = tramo(t, P5 + 0.2, P5 + D * 0.45), no = t > P5 + D * 0.62; atom(lerp(132, 92, v), 164, t, { dir: no ? 1 : -1, pose: v < 1 ? 'camina' : no ? 'brazos' : 'sostiene', cara: no ? 'triste' : 'normal' });
  if (v >= 1 && !no) for (let k = 0; k < 7; k++) { const e = (t * 0.8 + k / 7) % 1; R.pset(Math.round(58 + (hs(k, 71) - 0.5) * 16 + Math.sin(e * 6) * 2), Math.round(122 - e * 18), hex('#a8a0a8')); }
  T.vaciaDelante(R, t, O);
  // la hoja de la puerta deja entrar una racha con hojas secas
  for (let k = 0; k < 8; k++) { const e = (t * 0.5 + hs(k, 72)) % 1, X = 246 - e * 150, Y = 141 + e * 22 - Math.sin(e * 7 + k) * 4; R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y), hex(k % 2 ? '#c89a4a' : '#8a6a34')); }
};

// ── 6 ── GAG 6: la dueña de la casa
const abre = P6 + 0.25, cierra = P7 - 0.75;
const p6 = (t) => {
  const as = tramo(t, abre, abre + 1.0) * (1 - tramo(t, cierra, cierra + 0.3)), O = { encuadre: 'granjas', camara: 'cerca', asoma: as, bala: t > abre + 1.3 && t < abre + 2.1 }; T.vacia(R, t, O);
  // por el prado, una vaca y dos ovejas a su aire
  sombra(70, 164, 20); T.c_vaca(R, 70 + (t - P6) * 2.5, 164, t, { escala: 1.6, dir: 1, pal: 1, come: true });
  T.c_oveja(R, 276 - (t - P6) * 3, 168, t, { escala: 1.4, dir: -1, anda: true });
  // Atom llama al postigo, da un brinco y saluda con mucha educación… y le echan la cortina
  const sal = pul(t, abre + 0.75, abre + 1.15, 0.12), cor = t > cierra + 0.15, saluda = t > abre + 1.2 && !cor; atom(cor ? 218 : 214 + sal * 4, 166, t, { dir: -1, pose: t < abre + 0.6 ? (Math.sin(t * 16) > 0 ? 'senala' : 'sostiene') : sal > 0 ? 'brazos' : saluda ? 'saluda' : 'quieto', cara: sal > 0 || cor ? 'sorpresa' : saluda ? 'sonrisa' : 'normal', salto: sal * 9 });
  T.vaciaDelante(R, t, O);
  if (cor && t < cierra + 0.75) for (let i = 0; i < 8; i++) { const e = (t - cierra - 0.15) / 0.6; R.disco(Math.round(160 + (i - 3.5) * (7 + e * 5)), Math.round(126 - Math.sin(e * 3.1) * (5 + i % 3 * 3)), 1.5 - e, hex(i % 2 ? '#c8b898' : '#ece0c8')); }
};

// ── 7 ── la vuelta, callados
const atras = c(0.1), adios = c(0.27);
const p7 = (t) => {
  const u = tramo(t, P7, P8), O = { encuadre: 'niebla', camara: 'general', vuelta: true, u, vela: 1,
    gente: (R2, [x, y]) => { const vuelve = t > atras; R2.actor(EL.ivarVG, x - 24, y, t, { dir: vuelve && t < adios + 1.6 ? 1 : -1, triste: true }); T.j_atomCapucha(R2, x - 2, y - 1, t, { dir: 1, pose: t > adios && t < adios + 1.8 ? 'saluda' : 'quieto', cara: 'triste' }); R2.actor(EL.remeroVG, x + 9, y, t, { dir: t > atras + 0.5 && t < adios + 2 ? 1 : -1, triste: true, sostiene: true }); },
    gente2: (R2, [x, y]) => { R2.actor(EL.remero2VG, x - 20, y, t, { dir: t > atras + 0.9 ? 1 : -1, triste: true }); R2.actor(EL.vecino3VG, x + 4, y, t, { dir: 1, triste: true }); } }; const g = T.vacia(R, t, O);
  // la oveja que se queda en la orilla y los ve irse; la niebla se va cerrando sobre las casas
  const X = 296 - tramo(t, atras + 0.4, adios) * 18; T.c_oveja(R, X, 95, t, { escala: 0.8, dir: -1, anda: t > atras + 0.4 && t < adios, mira: t >= adios });
  const B = R.buf, nb = hex('#b8aec0'), n = 0.75 * suave(tramo(t, adios + 0.6, P8 - 0.3)); for (let y = 58; y < 104; y++) for (let x = 196; x < 320; x++) { const d = 1 - Math.hypot((x - 292) / 40, (y - 84) / 22) + Math.sin(x * 0.11 + t * 0.9) * 0.14 + Math.sin(y * 0.4 - t * 0.6) * 0.08; if (d > 0) { const i = y * 320 + x; B[i] = mz(B[i], nb, clamp(d * 1.9) * n * (0.86 + by(x, y) * 0.28)); } }
  T.vaciaDelante(R, t, O);
  // los remos, despacio y a la vez
  const bx = g.barcos[0].x, by0 = g.barcos[0].y; for (const k of [-13, 2, 17]) { const q = t * 1.9, a0 = Math.sin(q) * 7, h0 = Math.cos(q) > 0 ? 0 : 4; palo(bx + k, by0 - 13, bx + k + 5 + a0, by0 + 4 - h0, H('#6a4630', '#c49860')); R.linea(bx + k + 4 + a0, by0 + 3 - h0, bx + k + 7 + a0, by0 + 6 - h0, hex('#e0b878')); if (h0 === 0) { R.linea(bx + k + a0, by0 + 7, bx + k + 11 + a0, by0 + 7, hex('#e8e4f4')); } }
};

// ── 8 ── el embarcadero: pasan las estaciones y no llega nadie
const p8 = (t) => {
  const u = tramo(t, P8 + 0.3, P9 - 0.1), O = { encuadre: 'embarcadero', camara: 'general', estacion: u }; T.vacia(R, t, O);
  // un barco se va y ya no viene otro
  const v = tramo(t, P8 - 0.4, P8 + 2.4); if (v < 1) { const s = lerp(0.42, 0.16, v), x = lerp(222, 250, v), a1 = R.buf.slice(); T.c_barcoN(R, x, 95 - v * 2, t, { escala: s, dir: 1, agua: false, balanceo: 0.5, vela: 1, apagado: 0.3 + v * 0.3 }); if (v > 0.65) { const B = R.buf, f = (v - 0.65) / 0.35; for (let y = 50; y < 100; y++) for (let q = 180; q < 290; q++) { const i = y * 320 + q; if (B[i] !== a1[i] && by(q, y) < f) B[i] = a1[i]; } } }
  const frio = pul(t, lerp(P8, P9, 0.5), lerp(P8, P9, 0.86), 0.5), ti = frio > 0.4 ? Math.round(Math.sin(t * 40) * 0.6) : 0, fin = lerp(P8, P9, 0.8), alegra = pul(t, fin, fin + 0.8, 0.12);
  const nieva = (x, y, w = 13) => { if (frio > 0.3) { R.rect(Math.round(x + 1), Math.round(y - 25), Math.round(x + w - 1), Math.round(y - 24), hex('#ffffff')); R.rect(Math.round(x + 2), Math.round(y - 26), Math.round(x + w - 3), Math.round(y - 26), hex('#dce8f4')); } };
  const F = [[EL.ancianoVG, 100, 150, 0], [EL.vecino4VG, 150, 151, 1], [EL.vecino1VG, 172, 153, 2]];
  for (const [d, x0, y, k] of F) { const x = x0 + ti; act(d, x, y, t, { dir: 1, dedo: k === 1 && t < P8 + 1.7, brazos: k === 2 && t < P8 + 1.2, triste: t > P8 + 2 + k * 0.3, habla: k === 0 && u > 0.25 && u < 0.45 && Math.sin(t * 8) > 0 }); nieva(x, y); }
  const n1 = 126 + ti, sal = t < P8 + 1.6 ? Math.abs(Math.sin(t * 7)) * 4 : alegra * 7 * Math.abs(Math.sin(t * 9)); act(EL.ninaVG, n1, 156, t, { dir: 1, brazos: t < P8 + 1.6, dedo: alegra > 0.3, sonrisa: t < P8 + 1.6 || alegra > 0.3, triste: t >= P8 + 1.6 && alegra <= 0.3, salto: sal });
  // Atom rastrea el horizonte con el catalejo y al final lo baja
  const baja = t > fin + 0.7, A = atom(212, 157, t, { dir: 1, pose: baja ? 'quieto' : 'sostiene', cara: baja ? 'triste' : 'normal' }); T.c_gagVG(R, A.mano[0] + (baja ? 0 : 1), A.mano[1] - (baja ? 0 : 6), t, { pieza: 'catalejo', ang: baja ? 0.9 : -0.12 + Math.sin(t * 1.1) * 0.14 });
  T.vaciaDelante(R, t, O);
};

// ── 9 ── el barco del rey, de papel, y las dos luces
const hunde = c(0.843), apaga = c(0.925);
const p9 = (t) => {
  const O = { camara: 'mesa', sin: ['cesta'] }; T.estudio(R, t, O);
  const te = t > apaga - 0.7 && t < apaga ? (Math.sin(t * 37) > -0.2 ? 0.9 : 0.3) : 1, lu = te * (1 - tramo(t, apaga, apaga + 0.3)), g = T.c_groenlandia(R, 162, 170, t, { escala: 1.8, luces: { oeste: lu, este: 1 } });
  T.estudioDelante(R, t, O);
  // el cuenco de cristal con agua
  const X0 = 250, X1 = 314, YB = 172, AG = 136, V = H('#dff2fa', '#a8d4e8', '#5aa8d0', '#3a86b4', '#2a6a98'); for (let i = -36; i <= 36; i++) for (let j = -2; j <= 2; j++) if ((i / 36) ** 2 + (j / 2.5) ** 2 < 1) R.pset(282 + i, YB + j, mz(R.pget(clamp(282 + i, 0, 319), YB + j), K, 0.45));
  const lado = (y) => { const f = (y - 122) / (YB - 122); return Math.round(31 * Math.sqrt(Math.max(0, 1 - Math.pow(clamp(f), 3.2) * 0.62))); };
  for (let y = 122; y <= YB; y++) { const w = lado(y); for (let x = 282 - w; x <= 282 + w; x++) { const bo = Math.abs(x - 282) >= w || y === YB, on = AG + Math.sin(x * 0.22 + t * 3) * (1 + 1.6 * pul(t, hunde, hunde + 1.2, 0.3)); R.pset(x, y, bo ? K : Math.abs(x - 282) >= w - 1 ? V[0] : y < on ? mz(R.pget(x, y), V[0], 0.22) : y < on + 1.2 ? hex('#ffffff') : mz(ton(V, 1.6 + (y - AG) * 0.075 + Math.sin(x * 0.18 + y * 0.12 - t * 1.6) * 0.45, x, y), R.pget(x, y), 0.12)); } } R.rect(251, 120, 313, 122, K); R.rect(252, 121, 312, 121, V[0]);
  // el barquito de papel con su corona: cabecea, se inclina y se va al fondo
  const h1 = suave(tramo(t, hunde - 0.25, hunde + 1.3)), bx = 282 + Math.sin(t * 1.4) * 5 * (1 - h1), byy = AG + 2 + Math.sin(t * 2.6) * 1.4 * (1 - h1) + h1 * 28, an = Math.sin(t * 2.2) * 0.09 * (1 - h1) + Math.sin(h1 * 3.14) * 0.85 + h1 * 0.22, ca = Math.cos(an), sa = Math.sin(an), PT = (p, q) => [bx + ca * p - sa * q, byy + sa * p + ca * q], pol = (L, col) => R.poligono(L.map(([p, q]) => PT(p, q)), col), agua = (col) => (h1 > 0.3 ? mz(col, V[2], 0.28) : col);
  pol([[-18, -7], [18, -7], [11, 6], [-11, 6]], K); pol([[-9, -7], [0, -21], [9, -7]], K); pol([[-7, -7], [0, -18.5], [0, -7]], agua(hex('#ffffff'))); pol([[0, -7], [0, -18.5], [7, -7]], agua(hex('#c8ccdc'))); pol([[-15.5, -5.6], [15.5, -5.6], [10, 4.6], [-10, 4.6]], agua(hex('#f6f2e8'))); pol([[-15.5, -5.6], [0, -5.6], [-3, 4.6], [-10, 4.6]], agua(hex('#ffffff'))); pol([[4, -5.6], [15.5, -5.6], [10, 4.6], [6, 4.6]], agua(hex('#ccd0dc')));
  { const [cx, cy] = PT(0, -23); R.rect(cx - 5, cy - 1, cx + 5, cy + 3, K); for (const d of [-4, 0, 4]) { R.rect(cx + d - 1, cy - 5, cx + d + 1, cy, K); R.rect(cx + d, cy - 4, cx + d, cy, hex('#ffd84a')); } R.rect(cx - 4, cy, cx + 4, cy + 2, hex('#f0b830')); R.rect(cx - 4, cy, cx + 4, cy, hex('#fff0a0')); R.pset(cx, cy + 1, hex('#d0303a')); }
  if (t > hunde - 0.1) for (let k = 0; k < 14; k++) { const e = (t * 1.1 + k / 14) % 1, Y = byy - 4 - e * (byy - AG); if (Y > AG + 2 && t < hunde + 2.4) { const x = bx + (hs(k, 81) - 0.5) * 18 + Math.sin(e * 8 + k) * 2; R.disco(Math.round(x), Math.round(Y), k % 3 === 0 ? 1.4 : 0.6, V[0]); } }
  // Atom señala, ve cómo se hunde y se queda mirando la luz de arriba
  const A = atom(44, 170, t, { s: 2, dir: 1, pose: t < hunde - 0.2 ? 'senala' : t < apaga ? 'brazos' : 'quieto', cara: t < hunde - 0.2 ? 'normal' : t < apaga ? 'sorpresa' : 'triste' });
  // al apagarse, el estudio se oscurece y solo brilla la que queda
  const os = suave(tramo(t, apaga, apaga + 0.7)); if (os > 0) { const B = R.buf, [ex, ey] = g.este, N = hex('#0c0e24'); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - ex, y - ey), i = y * 320 + x, l = clamp(1.15 - d / 70), at = clamp(1 - Math.hypot(x - 44, y - 146) / 52) * 1.2; B[i] = mz(B[i], N, 0.62 * os * (1 - Math.min(1, Math.max(l, at)))); if (d < 26) B[i] = mz(B[i], hex('#ffc860'), os * 0.4 * (1 - d / 26) * (0.85 + 0.15 * Math.sin(t * 5))); } }
  if (t > apaga + 0.3) for (let i = 0; i < 5; i++) { const e = clamp((t - apaga - 0.3) / 1.5 - i * 0.08); if (e > 0 && e < 1) { const x = Math.round(g.oeste[0] + Math.sin(e * 8 + i) * 3), y = Math.round(g.oeste[1] - 6 - e * 20); R.rect(x, y, x + (e < 0.5 ? 1 : 0), y, hex('#c8cce0')); } }
};
const año = (t) => t < P8 ? 1350 : t < P9 ? Math.round(lerp(1360, 1390, tramo(t, P8 + 0.3, P9 - 0.2))) : null;
const efectos = [[1.5, 'pasos'], [avisa + 0.4, 'lluvia'], [P2 + 0.3, 'ola'], [apagaN, 'interruptor'], [G3(0.2), 'ola'], [G3(0.46), 'golpecito'], [G3(0.74), 'boing'], [LLAMA[0], 'viento'], [P5 + 0.1, 'puerta'], [P5 + (P6 - P5) * 0.46, 'toc'], [P6 + 0.1, 'golpecito'], [abre + 0.8, 'pop'], [cierra + 0.05, 'cuelga'], [P7 + 0.4, 'ola'], [c(0.3), 'ola'], [P8 + 0.4, 'pajaros'], [lerp(P8, P9, 0.55), 'viento'], [hunde, 'burbujas'], [apaga, 'interruptor']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '1350', efectos, año });
''')
