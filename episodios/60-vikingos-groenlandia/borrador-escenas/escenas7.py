E = {}

COMUN = r'''
const K = T.C.k, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, pul = (t, p, q, d = 0.2) => tramo(t, p, p + d) - tramo(t, q - d, q);
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.36)); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1, al = o.salto ?? 0; if (o.sombra !== false) sombra(x, y, 8 * s, al); return T.j_atomCapucha(R, x, y - al, t, o); };
const palo = (x0, y0, x1, y1, C2 = H('#7a5230', '#c89a5e')) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (const bo of [1, 0]) for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); if (bo) { for (const [a, b] of [[-1, 0], [2, 0], [0, -1], [1, 2], [0, 2], [1, -1], [-1, 1], [2, 1]]) R.pset(x + a, y + b, K); } else { R.pset(x, y, C2[1]); R.pset(x + 1, y, C2[0]); R.pset(x, y + 1, C2[1]); R.pset(x + 1, y + 1, C2[0]); } } };
// polvo o arena que salta de (x, y) en t0 y se posa: n granos de la rampa C2
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.9, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = ((hs(i, k, 3) - 0.5) * (o.ancho ?? 40) + (o.vx ?? 0)), vy = (o.alto ?? 16) * (0.5 + hs(i, k, 4) * 0.7), X = x + vx * u, Y = y - vy * 4 * u * (1 - u) + (o.cae ?? 0) * u * u; if (by(i, k) > u - 0.55) R.pset(Math.round(X), Math.round(Y), C2[i % C2.length]); } };
// una nube de polvo tramada
const nube = (x, y, r, a, c) => { for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const e = 1 - Math.hypot(i, j * 1.25) / r; if (e > 0 && e * 1.5 * a > by(Math.round(x + i), Math.round(y + j))) R.pset(Math.round(x + i), Math.round(y + j), mz(R.pget(Math.round(x + i), Math.round(y + j)), c, 0.6)); } };
'''

E['vg-granja'] = ('La granja bajo la arena', '''// VG-GRANJA (frases 20 y 21). Diez planos:
//  1. (sin año) de noche, con aurora, la iglesia vacía: Atom llega con su farol, lo mete por la portezuela y la ventana
//     se enciende un momento; dentro no hay nadie;
//  2. (1991) la excavación: el compañero saca la arena a paladas, Jette limpia la puerta y llama; Atom baja a mirar;
//  3. (1380, imaginado) el último día: la mujer barre y deja el cuenco boca abajo; los niños doblan la manta;
//  4. (1992) la mano de Jette, con el pincel, saca el umbral de la arena; Atom y el compañero miran desde el borde;
//  5. (1380, imaginado) EL MOMENTO: la mujer cierra la puerta despacio, se queda con la mano en ella, coge su hatillo y se
//     va por el sendero; a medio camino se vuelve;
//  6. (1400→1440) barco a barca, los jóvenes se van; en el prado queda el viejo con su guadaña y la hierba crece;
//  7. (1440) la guadaña sola: Atom tira de ella, no puede y se cae sentado;
//  8. (sin año) el estudio: Atom abre un arcón, busca dentro y no hay ningún papel; en la pizarra, la ruta acaba en «?»;
//  9. (sin año, imaginado) la tormenta: la barca se pierde detrás de una ola;
// 10. (sin año, imaginado) la orilla: la lámpara de la ventana se apaga despacio.''', COMUN + r'''
const AJ_T = {"puerta": [[0.0, 0.0], [0.065, 0.0411], [0.16, 0.1494], [0.197, 0.183], [0.204, 0.1948], [0.238, 0.2141], [0.27, 0.2527], [0.314, 0.298], [0.335, 0.3274], [0.379, 0.366], [0.424, 0.4156], [0.487, 0.5046], [0.5, 0.5113], [0.525, 0.539], [0.541, 0.5499], [0.577, 0.5843], [0.593, 0.5902], [0.618, 0.6112], [0.65, 0.649], [0.687, 0.6767], [0.723, 0.717], [0.741, 0.7472], [0.748, 0.7497], [0.755, 0.7606], [0.802, 0.8068], [0.833, 0.8295], [0.853, 0.8631], [0.895, 0.8841], [0.939, 0.9336], [0.972, 0.9579], [0.983, 0.9714], [1.0, 1.0]], "marcharon": [[0.0, -0.0], [0.032, 0.0243], [0.056, 0.0487], [0.086, 0.0938], [0.097, 0.1001], [0.126, 0.1326], [0.166, 0.1542], [0.2, 0.1786], [0.228, 0.2074], [0.242, 0.2137], [0.279, 0.2516], [0.353, 0.2913], [0.383, 0.3274], [0.391, 0.3445], [0.413, 0.3625], [0.449, 0.4293], [0.459, 0.4536], [0.493, 0.4762], [0.524, 0.5177], [0.545, 0.5294], [0.553, 0.5465], [0.618, 0.6024], [0.636, 0.6295], [0.665, 0.6484], [0.696, 0.6899], [0.748, 0.726], [0.8, 0.7774], [0.816, 0.7846], [0.879, 0.8369], [0.901, 0.8703], [0.91, 0.8991], [0.932, 0.9109], [0.949, 0.9271], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('puerta', AJ('puerta', f)), b = (f) => en('marcharon', AJ('marcharon', f));
// los cortes, en la palabra: «The best clue», «There was no sign», «and one of», «took what», «but many», «until there»,
// «But I have», «and some believe», «of the men»
const P2 = a(0.16), P3 = a(0.468), P4 = a(0.65), P5 = a(0.853), P6 = b(0.086), P7 = b(0.279), P8 = b(0.449), P9 = b(0.696), P10 = b(0.862);
const ARE = H('#8a7048', '#b89660', '#d8b87c', '#f0d8a0');
// un hatillo de lana atado, colgado de la mano (x, y)
const hatillo = (x, y, c = '#a84a34', w = 5) => { x = Math.round(x); y = Math.round(y); const L = mz(hex(c), hex('#ffe8b8'), 0.35), S = mz(hex(c), K, 0.35); R.rect(x - 1, y - 2, x + 1, y + 1, K); R.pset(x, y - 1, L); for (let j = 0; j <= w * 2; j++) { const n = Math.round(w * Math.sqrt(Math.max(0, 1 - ((j - w) / (w + 0.6)) ** 2))); R.rect(x - n - 1, y + 1 + j, x + n + 1, y + 1 + j, K); if (j > 0 && j < w * 2) for (let i = -n; i <= n; i++) R.pset(x + i, y + 1 + j, i + (j - w) < -w * 0.5 ? L : i + (j - w) > w * 0.6 ? S : j % 4 === 2 ? hex('#ecd8a4') : hex(c)); } };
// pinta con f y oscurece lo pintado (la noche sobre un personaje): k 0–1
const noche = (f, k, c = '#121c38') => { if (k <= 0.01) return f(); const A = R.buf.slice(), r = f(), B = R.buf, C2 = hex(c); for (let i = 0; i < B.length; i++) if (B[i] !== A[i] && B[i] !== K) B[i] = mz(B[i], C2, k); return r; };
// una guadaña o un rastrillo de siega en la mano (x, y), que gira: el astil baja hacia delante y la hoja barre el suelo
const siega = (m, dir, t, k = 0) => { const q = Math.sin(t * 4.4 + k), X = m[0] + dir * (12 + q * 5), Y = m[1] + 9; palo(m[0] - dir * 4, m[1] - 8, X, Y); for (let i = 0; i < 9; i++) { const xx = Math.round(X + dir * (i - 1)), yy = Math.round(Y + 1 + (i > 5 ? (i - 5) * -0.6 : 0)); R.pset(xx, yy - 1, K); R.pset(xx, yy, hex(i % 3 ? '#c8d4dc' : '#f4fafc')); R.pset(xx, yy + 1, K); } };

// ── 1 ── la iglesia vacía: el farol por la portezuela
const llega = a(0.05), mete = a(0.062), saca = a(0.118);
const p1 = (t) => {
  const L = pul(t, mete, saca + 0.25, 0.3); T.iglesia(R, t, { encuadre: 'hielo', camara: 'general', luz: L * 0.95, nieve: 0.35, aurora: 1 });
  const u = tramo(t, 0, llega), v = suave(tramo(t, saca + 0.1, P2 + 0.1)), x = lerp(lerp(98, 184, u), 160, v), y = lerp(lerp(168, 144, u), 152, v), anda = u < 1 || (v > 0.03 && v < 0.9), d = v > 0.02 ? -1 : 1, dentro = suave(tramo(t, mete - 0.15, mete + 0.1)) - suave(tramo(t, saca - 0.1, saca + 0.1));
  // las huellas que va dejando en la nieve
  for (let i = 0; i < 24; i++) { const q = i / 24; if (q < u - 0.05) { const X = Math.round(lerp(98, 184, q)), Y = Math.round(lerp(168, 144, q)) + (i % 2 ? 1 : -1); R.pset(X, Y, hex('#4a6484')); R.pset(X + 1, Y, hex('#3a5474')); R.pset(X, Y + 1, hex('#c8dcec')); } }
  // la mancha de luz del farol en la nieve
  const fx = x + d * 14, k = 1 - dentro * 0.75; for (let j = -7; j <= 7; j++) for (let i = -26; i <= 26; i++) { const e = 1 - Math.hypot(i / 26, j / 7); if (e > 0 && e * 1.1 * k > by(Math.round(fx + i), Math.round(y + j))) { const X = Math.round(fx + i), Y = Math.round(y + j); R.pset(X, Y, mz(R.pget(X, Y), hex('#ffb858'), 0.42)); } }
  // el farol cuelga de una vara: se mete por el hueco, así que lo de dentro va detrás de la jamba
  const bo = anda ? Math.floor(t * 6) % 2 : 0, pinta = () => { const Y = y - 8 - bo; palo(x + d * 5, Y + 2, x + d * 15 + dentro * 6, Y - 9); T.c_gagVG(R, x + d * 16 + dentro * 7, Y - 9, t, { pieza: 'farol', mano: true, dir: d, escala: 0.8 }); };
  pinta(); atom(x + dentro * 3, y, t, { dir: d, pose: anda ? 'camina' : 'sostiene', cara: v > 0.02 ? 'triste' : t > llega ? 'sorpresa' : 'normal' });
};

// ── 2 ── la excavación: paladas, la puerta que sale y Atom que baja a llamar
const seca = a(0.3), baja = a(0.31), llama = a(0.372), nadie = a(0.41);
const p2 = (t) => {
  const O = { encuadre: 'excavacion', camara: 'general' }; T.arena(R, t, O);
  const per = 1.25, w = Math.min(t, llama) - P2, q = (w % per) / per, n = Math.floor(w / per), para = t > llama, sube = para ? 0 : suave(tramo(q, 0.3, 0.55)) - suave(tramo(q, 0.75, 0.98));
  // el compañero, con la pala: carga, sube y lanza hacia el montón
  const h = act(EL.arqueologo2VG, 118, 153, t, { dir: para ? 1 : -1, sostiene: para ? true : [112, lerp(148, 139, sube)], sorpresa: t > nadie });
  if (para) { palo(h.mano[0] + 1, h.mano[1] - 6, h.mano[0] + 1, 149); R.rect(h.mano[0] - 2, 147, h.mano[0] + 4, 153, K); R.rect(h.mano[0] - 1, 148, h.mano[0] + 3, 152, hex('#9aa4b0')); }
  else { palo(h.mano[0] + 7, h.mano[1] - 5 + sube * 6, h.mano[0] - 9, h.mano[1] + lerp(6, -4, sube)); const X = h.mano[0] - 12, Y = Math.round(h.mano[1] + lerp(7, -5, sube)); if (q > 0.2 && q < 0.6) { R.disco(X, Y - 3, 4, ARE[1]); R.disco(X - 1, Y - 4, 3, ARE[2]); } R.rect(X - 4, Y - 2, X + 3, Y + 3, K); R.rect(X - 3, Y - 1, X + 2, Y + 2, hex('#9aa4b0')); R.rect(X - 3, Y - 1, X + 2, Y - 1, hex('#dce4ec')); }
  for (let k = Math.max(0, n - 1); k <= n; k++) salta(98, 132, t, P2 + (k + 0.56) * per, 46, ARE, k, { vx: -54, ancho: 26, alto: 24, cae: -14, dura: 0.95 });
  // los terrones de cada palada, con su contorno oscuro para que se vean sobre la arena: salen del hoyo por la izquierda
  for (let k = Math.max(0, n - 1); k <= n; k++) for (let i = 0; i < 26; i++) { const v = (t - P2 - (k + 0.54) * per - hs(i, k, 6) * 0.16) / 0.8; if (v <= 0 || v >= 1) continue; const X = Math.round(lerp(98, 48 + hs(i, k, 7) * 34, v)), Y = Math.round(lerp(134, 124 + hs(i, k, 9) * 4, v) - Math.sin(v * Math.PI) * (16 + hs(i, k, 8) * 20)), c = hex('#6a4c2c'); if (i % 3) { R.pset(X, Y, ARE[2]); R.pset(X, Y + 1, c); R.pset(X + 1, Y, c); } else { R.pset(X, Y - 1, ARE[3]); R.rect(X - 1, Y, X + 1, Y, ARE[1]); R.pset(X, Y + 1, c); R.pset(X + 1, Y + 1, c); R.pset(X - 1, Y + 1, c); R.pset(X + 2, Y, c); } }
  // Jette quita arena de la puerta con el cepillo; luego mira a Atom
  const ya = t > seca, j = act(EL.arqueologaVG, 155, 154, t, { dir: 1, sostiene: ya ? null : [171 + Math.sin(t * 9) * 3, 143 + Math.sin(t * 2.3) * 3], habla: ya && t < llama, sonrisa: ya && t < nadie, sorpresa: t > nadie, dedo: ya && t < baja + 0.7 });
  if (!ya) { const [X, Y] = j.mano; R.rect(X + 1, Y - 3, X + 7, Y + 2, K); R.rect(X + 2, Y - 2, X + 4, Y - 1, hex('#c89a5e')); R.rect(X + 5, Y - 2, X + 6, Y + 1, hex('#f0e0b8')); const k = Math.floor((t - P2) / 0.35); salta(178, 141, t, P2 + k * 0.35, 10, ARE, k, { ancho: 16, alto: 5, cae: 14, dura: 0.6 }); }
  // Atom: junto a la mesa de los hallazgos, salta al hoyo, llama a la puerta (tres golpes) y no contesta nadie
  const z = tramo(t, baja, baja + 0.55), X = z < 1 ? lerp(240, 210, z) : lerp(210, 204, tramo(t, baja + 0.7, baja + 1)), ll = t > llama && t < nadie, g = ll ? Math.max(0, Math.sin((t - llama) / (nadie - llama) * Math.PI * 6)) : 0;
  atom(X - g * 2, lerp(156, 155, z), t, { dir: -1, salto: Math.sin(z * Math.PI) * 15, pose: z > 0 && z < 1 ? 'brazos' : ll ? 'senala' : t > nadie ? 'brazos' : z <= 0 ? (t - P2) % 2 < 1 ? 'saluda' : 'piensa' : 'camina', cara: t > nadie ? 'sorpresa' : 'sonrisa' });
  if (g > 0.6) for (const [i, jj] of [[-3, -3], [-4, 0], [-3, 3]]) R.linea(193 + i, 143 + jj, 191 + i * 1.6, 143 + jj * 2, hex('#fff6d8'));
  salta(210, 155, t, baja + 0.52, 16, ARE, 9, { ancho: 30, alto: 6, dura: 0.5 });
  if (t > nadie + 0.1) { const Y = 116 - Math.round(suave(tramo(t, nadie + 0.1, nadie + 0.3)) * 4); R.disco(204, Y, 8, K); R.disco(204, Y, 7, hex('#f8f4e8')); R.icono('?', 202, Y - 3, K, hex('#f8f4e8')); }
  T.arenaDelante(R, t, O);
};

// ── 3 ── el último día: barrer, doblar la manta, el cuenco boca abajo
const deja = a(0.545), gira = a(0.588);
const p3 = (t) => {
  const O = { encuadre: 'ultimo', camara: 'general', puerta: 1 }; T.arena(R, t, O);
  const barre = t < deja, u = tramo(t, P3, deja), va = suave(tramo(t, deja, deja + 0.3)), x = barre ? lerp(74, 100, u) : lerp(100, 109, va), y = lerp(157, 160, barre ? u : 1), g = suave(tramo(t, gira - 0.1, gira + 0.45)), sube = Math.sin(clamp(g) * Math.PI) * 6;
  // la escoba, apoyada en el poste; ella coge el cuenco del borde del hogar, le da la vuelta y lo deja
  if (!barre) T.c_gagVG(R, 98, 153, t, { pieza: 'escoba', suelo: true });
  const cuenco = () => T.c_gagVG(R, 131, 163 - sube, t, { pieza: 'cuenco', boca: g > 0.5 ? 'abajo' : null, escala: 1.15 });
  cuenco();
  const m = act(EL.ultimaVG, x, y, t, { dir: 1, anda: barre || (va > 0 && va < 1), sostiene: barre ? [x + 19, 151 + Math.sin(t * 8) * 2] : va < 1 ? true : t > gira + 0.6 ? null : [130, 156 - sube] });
  if (barre) { T.c_gagVG(R, m.mano[0], m.mano[1], t, { pieza: 'escoba', barre: true, dir: 1 }); for (let k = 0; k < 3; k++) nube(x + 28 + k * 5 + Math.sin(t * 8 + k) * 3, 158 - k * 2, 7 - k, 0.8 - k * 0.15, ARE[3]); }
  // los niños juntan las puntas de la manta y se la llevan hacia la puerta
  const d = suave(tramo(t, P3 + 0.35, P3 + 1.35)), sale = tramo(t, P3 + 1.75, P4 + 0.3), x0 = lerp(140, 176, sale), x1 = sale > 0 ? lerp(162, 206, sale) : lerp(196, 162, d), yN = 156;
  const n2 = act(EL.ninoVG, x1, yN - sale * 6, t, { dir: sale > 0 ? 1 : -1, anda: (d > 0 && d < 1) || sale > 0, sostiene: sale > 0 ? null : [x1 - 2, 143] });
  const n1 = act(EL.ninaVG, x0, yN - sale * 3, t, { dir: 1, anda: sale > 0, sostiene: [x0 + 16, 144], sonrisa: true });
  if (sale <= 0) for (let X = n1.mano[0]; X <= n2.mano[0]; X++) { const q = (X - n1.mano[0]) / Math.max(1, n2.mano[0] - n1.mano[0]), sag = Math.sin(q * Math.PI) * 5 * (1 - d), al = Math.round(lerp(10, 8, d)); for (let j = -1; j <= al; j++) R.pset(X, Math.round(n1.mano[1] + sag + j), j === -1 || j === al ? K : hex(j % 4 === 2 ? '#f0dca8' : j > al - 3 ? '#7e3026' : '#b8523a')); }
  else { const [X, Y] = n1.mano; R.rect(X - 4, Y - 4, X + 6, Y + 4, K); for (let j = -3; j <= 3; j++) R.rect(X - 3, Y + j, X + 5, Y + j, hex(j === 0 ? '#7e3026' : j % 3 === 2 || j === -1 ? '#f0dca8' : '#b8523a')); R.rect(X - 1, Y - 1, X + 1, Y + 1, hex('#f6c290')); }
  T.arenaDelante(R, t, O); T.sueno(R, t, 1);
};

// ── 4 ── el umbral sale de la arena a golpe de pincel
const limpio = a(0.825);
const p4 = (t) => {
  const O = { encuadre: 'excavacion', camara: 'cerca', limpia: lerp(0.67, 1, suave(tramo(t, P4 - 0.2, limpio))) }, g = T.arena(R, t, O), alegre = t > limpio - 0.3;
  act(EL.arqueologo2VG, 240, 34, t, { dir: -1, dedo: alegre, sonrisa: alegre, habla: alegre });
  atom(lerp(222, 206, suave(tramo(t, P4 + 0.6, P4 + 1.4))), 34, t, { dir: -1, pose: t > P4 + 0.6 && t < P4 + 1.4 ? 'camina' : alegre ? 'brazos' : 'piensa', cara: alegre ? 'sonrisa' : 'sorpresa', salto: alegre ? Math.abs(Math.sin((t - limpio + 0.3) * 8)) * 4 : 0 });
  const w = (t - P4) * 5.4, x = 158 + Math.sin(w) * 18, y = Math.min(150, g.arenaEn(x) + 1), gi = Math.round(Math.cos(w) * 2);
  for (let k = 0; k < 2; k++) { const n = Math.floor((t - P4) / 0.3) - k; if (n >= 0) salta(158 + Math.sin(n * 0.3 * 5.4) * 18 - 8, y + 3, t, P4 + n * 0.3, 22, ARE, n, { ancho: 34, alto: 7, cae: 20, dura: 0.6 }); }
  T.brazo(R, x + 50, 186, x + 12, y + 3, '#2a9a9a', -1, { codo: [x + 42, y + 26] });
  // el pincel, entre los dedos: mango, virola y cerdas que se doblan
  palo(x + 8, y - 4, x - 6, y + 1, H('#8a3a24', '#e0704a')); R.rect(x - 11, y - 2, x - 6, y + 5, K); R.rect(x - 10, y - 1, x - 7, y + 1, hex('#d8dce4')); for (let j = 0; j < 7; j++) { const X = Math.round(x - 12 + gi * j * 0.35); R.rect(X - 2, y + 2 + j, X + 6, y + 2 + j, K); R.rect(X - 1, y + 2 + j, X + 5, y + 2 + j, hex(j < 2 ? '#a87a44' : '#f0dcae')); if (j > 1) { R.pset(X + 1, y + 2 + j, hex('#c8a468')); R.pset(X + 4, y + 2 + j, hex('#c8a468')); } }
  // el umbral, ya limpio, brilla un momento
  if (alegre) { const q = tramo(t, limpio - 0.3, limpio + 0.5); for (let j = 0; j < 6; j++) { const X = Math.round(lerp(108, 212, q)) - j; if (q < 1) for (let i = 0; i < 3; i++) R.pset(X + i, 149 + j, mz(R.pget(X + i, 149 + j), hex('#fffae0'), 0.75)); } }
  T.arenaDelante(R, t, O);
};

// ── 5 ── EL MOMENTO: sale con su hatillo, lo deja en el banco, cierra despacio, la mano en la puerta, y se va
const sale5 = P5 + 0.75, cierra0 = a(0.898), cierra1 = a(0.975), suelta = cierra1 + 0.55, coge = suelta + 0.45;
const p5 = (t) => {
  const te = t - P5 + 8, O = { encuadre: 'ultimo', camara: 'cerca', puerta: 1 - suave(tramo(t, cierra0, cierra1)) }, g = T.arena(R, te, O);
  const hx = 172, hy = 137, enBanco = t > sale5 && t < coge;
  if (enBanco) { hatillo(hx, hy); }
  let x, y = 160, d = 1, o = {};
  if (t < sale5) { const u = tramo(t, P5, sale5); x = lerp(133, 154, u); y = lerp(158, 161, u); o = { anda: true, sostiene: true }; }
  else if (t < cierra0) { const u = suave(tramo(t, sale5 + 0.1, cierra0)); x = lerp(154, 151, u); d = -1; y = 161; o = { anda: u > 0 && u < 1, sostiene: u > 0.7 ? g.tirador : null }; }
  else if (t < suelta) { x = clamp(g.canto + 4, 130, 152); d = -1; y = 161; o = { sostiene: g.tirador, triste: t > cierra1 }; }
  else if (t < coge) { const u = tramo(t, suelta, coge); x = lerp(clamp(g.canto + 4, 130, 152), 155, u); y = 161; o = { anda: true, sostiene: [168, 146] }; }
  else { const u = tramo(t, coge, P6 - 0.95), q = u * 2; x = q < 1 ? lerp(155, 170, q) : lerp(170, 192, q - 1); y = q < 1 ? lerp(161, 168, q) : lerp(168, 169, q - 1); d = u >= 1 ? -1 : 1; o = { anda: u < 1, sostiene: true, triste: u >= 1 }; }
  const m = act(EL.ultimaVG, x, y, t, { dir: d, ...o });
  if (!enBanco) hatillo(m.mano[0], m.mano[1]);
  T.arenaDelante(R, te, O); T.sueno(R, t, 1);
};

// ── 6 ── barco a barco: los años pasan y los jóvenes se van
const p6 = (t) => {
  const O = { encuadre: 'siega', camara: 'general', manos: lerp(1, 0.1, suave(tramo(t, P6 + 0.5, P7 - 0.3))), barca: tramo(t, P6 + 1.5, P7 + 1.4) }; T.arena(R, t, O);
  // los dos barcos que salieron antes, cada uno más lejos
  { const q = tramo(t, P6, P7); for (const [x0, y0, e0, x1, y1, e1, k] of [[148, 81, 0.25, 122, 77, 0.13, 1], [182, 86, 0.36, 142, 79, 0.18, 2]]) T.c_barcoN(R, lerp(x0, x1, q), lerp(y0, y1, q), t + k * 2, { escala: lerp(e0, e1, q), dir: -1, apagado: 0.06 * k + q * 0.12 }); }
  // el viejo siega solo; los ve irse y levanta la mano
  const dice = pul(t, P6 + 1.0, P6 + 2.3, 0.1), v = act(EL.ancianaVG, 62, 146, t, { dir: 1, brazos: dice > 0.5 && Math.sin(t * 9) > -0.3 });
  // los jóvenes, en fila de atrás adelante: siegan, sueltan la guadaña, cogen el hatillo y salen por la derecha
  [[EL.vecino5VG, 236, 138, 0.15, '#4a6a8a'], [EL.vecino4VG, 196, 147, 0.85, '#a84a34'], [EL.remero2VG, 150, 155, 1.6, '#7a8a4a']].forEach(([def, x0, y, t0, c], i) => {
    const s = P6 + t0, u = Math.max(0, t - s), x = x0 + u * 62; if (x > 322) return; const m = act(def, x, y, t, { dir: 1, anda: u > 0, sostiene: u > 0 ? true : [x + 17, y - 12 + Math.sin(t * 4.4 + i) * 2], sonrisa: u > 0 });
    if (u > 0) hatillo(m.mano[0], m.mano[1], c, 4); else siega(m.mano, 1, t, i); });
  const an = act(EL.vecino3VG, 100, 156, t, { dir: 1, sostiene: [117, 144 + Math.sin(t * 3.2) * 2], triste: t > P6 + 2 }); siega(an.mano, 1, t * 0.72, 3);
  T.arenaDelante(R, t, O);
};

// ── 7 ── la guadaña sola: tres tirones y Atom al suelo
const cae7 = b(0.378);
const p7 = (t) => {
  const O = { encuadre: 'siega', camara: 'cerca', barca: lerp(0.35, 1, tramo(t, P7, P8)) }; T.arena(R, t, O);
  const w = (t - P7) / (cae7 - P7), tira = w < 1 && w > 0.12 ? Math.max(0, Math.sin((w - 0.12) / 0.88 * Math.PI * 5.5)) : 0, u = tramo(t, cae7, cae7 + 0.4), rie = t > cae7 + 0.95;
  const x = w < 1 ? 161 + tira * 3 : lerp(164, 252, u), y = w < 1 ? 160 - tira * 2 : 160 - Math.sin(u * Math.PI) * 26 + u * 7, A = R.buf.slice();
  const r = atom(x, y, t, { s: 2, dir: -1, sombra: w < 1, pose: w < 1 ? 'senala' : u < 1 ? 'brazos' : rie ? 'piensa' : 'brazos', cara: w < 1 ? (tira > 0.3 ? 'triste' : 'normal') : rie ? 'triste' : 'sorpresa' });
  // el astil va por delante del cuerpo, y la mano que tira, por delante del astil
  if (w < 1) for (let Y = 100; Y < 157; Y++) { const c = 132 + (156 - Y) * 70 / 116; for (let X = Math.floor(c - 6); X <= c + 6; X++) if (Math.hypot(X - r.mano[0], Y - r.mano[1]) > 5) R.pset(X, Y, A[Y * 320 + X]); }
  // las gotas del esfuerzo, el temblor de la hierba y la nube del culetazo
  if (tira > 0.4) for (let i = 0; i < 4; i++) { const q = (t * 2.4 + i / 4) % 1, X = x + 10 + (i - 1.5) * 9 * (0.5 + q), Y = 115 - q * 13; R.pset(X, Y, hex('#e8f8ff')); R.pset(X, Y + 1, hex('#7ac8f0')); R.pset(X + 1, Y + 1, hex('#7ac8f0')); }
  salta(256, 166, t, cae7 + 0.36, 46, H('#8aa040', '#c8b860', '#f0dc94', '#fff4d0'), 5, { ancho: 90, alto: 24, dura: 0.95 });
  T.arenaDelante(R, t, O);
};

// ── 8 ── el arcón de los papeles, vacío
const abre = P8 + 0.35, entra = b(0.495), arriba = b(0.578), traza0 = b(0.592), traza1 = b(0.64), sopla = b(0.665);
const MADA = H('#2e1a10', '#5a3820', '#7e5230', '#a06c40', '#c48c56', '#e4b47a');
const arcon = (parte, u) => { const x0 = 100, x1 = 168, y0 = 140, y1 = 167, veta = (x, y, l) => ton(MADA, l + Math.sin(x * 0.16 + Math.sin(y * 0.9) * 1.2) * 0.5 + (hs(x >> 2, y) - 0.5) * 0.8, x, y);
  if (parte === 'fondo') { // el hueco oscuro y la tapa, que se levanta hacia atrás
    const al = Math.round(lerp(9, 25, u)); for (let j = 0; j <= al; j++) { const y = y0 - 1 - j, n = j > al - 4 ? j - al + 4 : 0; R.rect(x0 - 1 + n, y, x1 + 1 - n, y, K); if (j < al) for (let x = x0 + n; x <= x1 - n; x++) R.pset(x, y, u > 0.5 ? (x < x0 + 4 || x > x1 - 4 || j > al - 4 ? veta(x, y, 3.6) : ((x + j) % 10 === 0 || (x - j + 300) % 10 === 0 ? hex('#8aa8b4') : by(x, y) < 0.25 + j / al * 0.5 ? hex('#54788c') : hex('#42627a'))) : veta(x, y, 3.4 - (j < 2 ? 1 : 0))); for (const bx of [x0 + 11, x1 - 14]) if (j < al) { R.pset(bx, y, K); R.rect(bx + 1, y, bx + 3, y, hex('#7a8290')); R.pset(bx + 1, y, hex('#b8c0cc')); R.pset(bx + 4, y, K); } }
    if (u > 0.5) { R.rect(x0 + 2, y0 - 4, x1 - 2, y0 + 3, hex('#140c10')); for (let x = x0 + 3; x < x1 - 2; x += 2) R.pset(x, y0 - 4, hex('#3a2418')); } return; }
  for (let i = -5; i <= 5; i++) for (let x = x0 - 6; x <= x1 + 6; x++) if (i > -2 && i < 4 && ((x + i) & 1)) R.pset(x, y1 + 1 + i, mz(R.pget(x, y1 + 1 + i), K, 0.5));
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = (y - y0) % 9; R.pset(x, y, f === 8 ? MADA[0] : f === 0 ? veta(x, y, 4) : veta(x, y, 2.9 - (x > x1 - 8 ? 0.8 : 0) - (y > y1 - 4 ? 0.7 : 0))); }
  for (const bx of [x0 + 10, x1 - 15]) { R.rect(bx, y0 - 1, bx + 5, y1 + 1, K); R.rect(bx + 1, y0, bx + 4, y1, hex('#6a7280')); R.rect(bx + 1, y0, bx + 1, y1, hex('#aab2c0')); for (const yy of [y0 + 3, y0 + 13, y0 + 23]) { R.rect(bx + 2, yy, bx + 3, yy + 1, hex('#e4e8f0')); R.pset(bx + 3, yy + 1, K); } }
  R.rect(129, y0 - 2, 139, y0 + 10, K); R.rect(130, y0 - 1, 138, y0 + 9, hex('#c89a40')); R.rect(130, y0 - 1, 138, y0, hex('#f4d880')); R.rect(133, y0 + 3, 135, y0 + 4, K); R.rect(134, y0 + 5, 134, y0 + 7, K); };
const p8 = (t) => {
  const TZ = hex('#e8eee0'), TS = hex('#9aaa9a');
  T.estudio(R, t, { camara: 'general', pizarra: (R2, t2, r) => {
    // la costa, a la izquierda, con la casita; el barco se aleja y su ruta de tiza acaba en una interrogación
    const pol = [[119, 38], [131, 34], [140, 40], [142, 51], [137, 58], [140, 68], [135, 80], [127, 88], [121, 76], [117, 62], [119, 38]]; for (let i = 0; i + 1 < pol.length; i++) { R.linea(...pol[i], ...pol[i + 1], TZ); R.linea(pol[i][0] + 1, pol[i][1], pol[i + 1][0] + 1, pol[i + 1][1], TS); }
    for (const [p, q2, r2, s2] of [[123, 76, 123, 71], [131, 76, 131, 71], [123, 76, 131, 76], [122, 71, 127, 66], [127, 66, 132, 71]]) R.linea(p, q2, r2, s2, TZ);
    const u = tramo(t, traza0, traza1), F = (q) => [lerp(152, 180, q), 74 - Math.sin(q * 2.2) * 18]; for (let i = 0; i < 26 * u; i++) if (i % 3 !== 2) { const [X, Y] = F(i / 26); R.pset(X, Y, TZ); R.pset(X, Y + 1, TS); }
    const [bx, by0] = F(u); if (u < 1) { R.linea(bx - 6, by0 - 1, bx + 6, by0 - 1, TZ); R.linea(bx - 6, by0 - 1, bx - 3, by0 + 3, TZ); R.linea(bx + 6, by0 - 1, bx + 3, by0 + 3, TZ); R.linea(bx - 3, by0 + 3, bx + 3, by0 + 3, TZ); R.linea(bx, by0 - 1, bx, by0 - 11, TZ); R.linea(bx, by0 - 11, bx + 6, by0 - 4, TZ); R.linea(bx, by0 - 4, bx + 6, by0 - 4, TZ); }
    else { const Q = ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'], n = tramo(t, traza1, traza1 + 0.3) * 7; Q.forEach((f, j) => { if (j < n) [...f].forEach((c, i) => { if (c === '#') for (let p = 0; p < 9; p++) R.pset(180 + i * 3 + p % 3, 38 + j * 3 + Math.floor(p / 3), hs(i * 3 + p, j, 5) < 0.12 ? TS : TZ); }); }); }
  } });
  const u = suave(tramo(t, abre, abre + 0.35)); arcon('fondo', u);
  const S = 1.5; let x, y, o = { s: S, dir: -1 };
  const sal = tramo(t, entra, entra + 0.4), hond = suave(tramo(t, entra + 0.4, entra + 0.6)) - suave(tramo(t, arriba - 0.2, arriba)), dentro = sal >= 0.6;
  if (sal <= 0) { x = 188; y = 163; o.pose = t < abre + 0.35 ? 'sostiene' : 'brazos'; o.cara = t > abre + 0.3 ? 'sorpresa' : 'normal'; o.habla = t > abre + 0.4 ? 1 : 0; }
  else { x = lerp(188, 134, sal) + (hond > 0.6 ? Math.sin(t * 17) * 12 : 0); y = lerp(163, 143, sal) + hond * 17; o.salto = sal < 1 ? Math.sin(sal * Math.PI) * 22 : 0; o.pose = t > traza0 + 0.35 ? (t < sopla ? 'saluda' : 'brazos') : 'brazos'; o.dir = t > traza0 + 0.35 ? 1 : -1; o.cara = t > arriba ? (t > traza1 ? 'triste' : 'normal') : 'sonrisa'; o.habla = t > arriba && t < traza0 ? 1 : 0; o.sombra = false; }
  const guarda = dentro ? R.buf.slice(158 * 320) : null; if (!dentro) arcon('frente', u); atom(x, y, t, o); if (dentro) { R.buf.set(guarda, 158 * 320); arcon('frente', u); }
  // lo que sale del arcón al rebuscar: polvo y un par de trastos, ni un papel
  if (hond > 0.3) for (let k = 0; k < 4; k++) nube(114 + k * 14 + Math.sin(t * 9 + k * 2) * 5, 134 - k % 2 * 5 - Math.sin(t * 6 + k) * 3, 8, 0.7, hex('#d8c8a8'));
  salta(134, 138, t, abre + 0.2, 40, H('#c8b490', '#e8dcc0', '#a08c68'), 3, { ancho: 90, alto: 26, dura: 1.1 }); salta(136, 134, t, arriba - 0.1, 40, H('#c8b490', '#e8dcc0', '#a08c68'), 4, { ancho: 80, alto: 22, dura: 0.9 });
  [[0.75, 78, 0], [1.15, 214, 1]].forEach(([dt, xf, k]) => { const q = tramo(t, entra + dt, entra + dt + 0.7); if (q <= 0) return; const X = Math.round(lerp(134, xf, q)), Y = Math.round(lerp(134, 170, q) - Math.sin(q * Math.PI) * 48), gi = q < 1 ? Math.floor(t * 9) % 2 : 0; if (q >= 1) sombra(X, 172, 6);
    if (k === 0) { R.disco(X, Y - 3, 5, K); R.disco(X, Y - 3, 4, hex('#a84a5a')); for (let i = -3; i <= 3; i++) { R.pset(X + i, Y - 3 + (gi ? i : -i) / 2, hex('#e08a90')); R.pset(X + i, Y - 5 + (gi ? -i : i) / 3, hex('#7a2e40')); } if (q >= 1) R.linea(X + 4, Y + 1, X + 14, Y + 2, hex('#e08a90')); }   // el ovillo
    else { R.rect(X - 7, Y - 4, X + 4, Y + 1, K); R.rect(X - 6, Y - 3, X + 3, Y, hex('#a87a4a')); R.rect(X - 6, Y - 3, X + 3, Y - 3, hex('#dcb07a')); R.rect(X - 7, Y - 8, X - 2, Y - 3, K); R.rect(X - 6, Y - 7, X - 3, Y - 1, hex('#8a5e34')); R.rect(X + 4, Y - 2, X + 6, Y + 1, K); R.pset(X + 5, Y - 1, hex('#dcb07a')); } });   // el zapato viejo
  // la polilla que vivía dentro sale volando hacia la lámpara
  if (t > abre + 0.4) { const q = tramo(t, abre + 0.4, P9 + 0.4), X = Math.round(lerp(134, 262, q) + Math.sin(t * 3.1) * 9), Y = Math.round(lerp(132, 108, q) - Math.sin(q * 3) * 14 + Math.sin(t * 5.3) * 5), al = Math.sin(t * 24) > 0 ? 4 : 2; for (const d of [-1, 1]) { R.rect(Math.min(X + d, X + d * al), Y - 3, Math.max(X + d, X + d * al), Y + 1, K); R.rect(Math.min(X + d, X + d * (al - 1)), Y - 2, Math.max(X + d, X + d * (al - 1)), Y, hex('#f0e4c4')); } R.rect(X, Y - 2, X, Y + 2, hex('#8a7450')); }
  T.estudioDelante(R, t, { camara: 'general' });
};

// ── 9 ── la tormenta: el rayo en «storm» y la ola que lo tapa todo
const rayo9 = b(0.766);
const p9 = (t) => {
  const q = t - rayo9, ray = q > 0 && q < 0.55 ? (q < 0.12 ? 1 : q < 0.2 ? 0.2 : q < 0.34 ? 0.9 : 0.5 * (1 - (q - 0.34) / 0.21)) : 0;
  T.arena(R, t, { encuadre: 'tormenta', camara: 'general', u: tramo(t, P9 - 0.1, P10 - 0.25), rayo: ray }); T.sueno(R, t, 1);
};

// ── 10 ── la orilla: ella espera, se vuelve hacia la ventana y la lámpara se apaga
const mira10 = b(0.915), apaga0 = b(0.925), apaga1 = b(0.995);
const p10 = (t) => {
  const l = 1 - suave(tramo(t, apaga0, apaga1)), ti = l > 0.05 ? 1 - 0.12 * Math.max(0, Math.sin(t * 13)) * (1 - l) : 1, O = { encuadre: 'tormenta', camara: 'cerca', lampara: l * ti }; T.arena(R, t, O);
  const u = tramo(t, P10 - 0.2, mira10 - 0.35), x = lerp(168, 138, u), vuelve = t > mira10;
  noche(() => act(EL.ultimaVG, x, 158, t, { dir: vuelve ? 1 : -1, anda: u < 1, triste: vuelve }), lerp(0.14, 0.5, 1 - l));
  T.arenaDelante(R, t, O); T.sueno(R, t, 1);
};

const año = (t) => t < P2 ? null : t < P3 ? 1991 : t < P4 ? 1380 : t < P5 ? 1992 : t < P6 ? 1380 : t < P7 ? Math.round(lerp(1400, 1440, tramo(t, P6 + 0.2, P7 - 0.3)) / 5) * 5 : t < P8 ? 1440 : null;
const efectos = [[0.2, 'viento'], [mete, 'puerta'], [P2 + 0.7, 'maquina'], [baja + 0.5, 'golpecito'], [llama + 0.05, 'toc'], [P3 + 0.2, 'papel'], [gira + 0.4, 'golpecito'], [P4 + 0.3, 'lapiz'], [limpio - 0.3, 'brillo'], [P5 + 0.2, 'pajaros'], [cierra1 - 0.1, 'puerta'], [coge + 0.2, 'pasos'], [P6 + 0.4, 'ola'], [cae7, 'boing'], [cae7 + 0.38, 'golpecito'], [abre, 'cerrojo'], [entra + 0.35, 'golpecito'], [traza0, 'lapiz'], [P9 + 0.1, 'lluvia'], [rayo9 + 0.15, 'trueno'], [P10 + 0.2, 'ola']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año });
''')
