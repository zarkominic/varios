E = {}

# lo que comparten los planos: apoyo (sombra pegada), ruido suave, piezas guardadas en su búfer, Atom con el casco de buzo
COMUN = r'''
const C = T.C, K = hex('#141020'), BL = hex('#ffffff'), ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, lin = (t, p, q) => clamp((t - p) / Math.max(1e-6, q - p));
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y, k = 0) => { const p = Math.floor(x), q = Math.floor(y), u = x - p, v = y - q, f = u * u * (3 - 2 * u), g = v * v * (3 - 2 * v), A = hs(p, q, k), B = hs(p + 1, q, k), D = hs(p, q + 1, k), F = hs(p + 1, q + 1, k); return (A + (B - A) * f) * (1 - g) + (D + (F - D) * f) * g; };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
// la sombra de contacto: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const al = o.salto ?? 0, s = o.s ?? 1; if (o.sombra !== false) sombra(x, y, 7 * s, al); const r = T.AT.atom(R, x, y - al, t, o); if (o.buzo) T.c_gagCL(R, r.centro[0], r.centro[1] - 8 * s, t, { pieza: 'cascoBuzo', escala: s, sinSombra: true, burbujas: true }); return r; };
// una pieza que no se mueve: se pinta una vez en su búfer y luego se pega desplazada (dir −1, volteada sobre x = 160)
const PZ = {}, pieza = (k, f) => { if (!PZ[k]) { const bf = R.nuevo(), prev = R.usar(bf); R.recorte(null); f(); R.usar(prev); const l = []; for (let i = 0; i < 57600; i++) if (bf[i]) l.push(i % 320, Math.floor(i / 320), bf[i]); PZ[k] = l; } return PZ[k]; };
const pon = (l, dx = 0, dy = 0, f = null) => { dx = ri(dx); dy = ri(dy); for (let i = 0; i < l.length; i += 3) { const x = l[i] + dx, y = l[i + 1] + dy; const c = f ? f(l[i + 2], x, y) : l[i + 2]; if (c) R.pset(x, y, c); } };
// pinta con f y luego retoca solo los píxeles que ha cambiado: g(color nuevo, color de antes, x, y)
const retoca = (f, g) => { const B = R.buf, a = B.slice(), r = f(); for (let i = 0; i < 57600; i++) if (B[i] !== a[i]) B[i] = g(B[i], a[i], i % 320, Math.floor(i / 320)); return r; };
// un resplandor tramado que tiñe lo que hay debajo
const brillo = (x, y, rr, c, k0) => { x = ri(x); y = ri(y); for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j) / rr, k = (1 - d) * k0, X = x + i, Y = y + j; if (d < 1 && X >= 0 && X < 320 && Y >= 0 && Y < 180 && k > by(X, Y) * 0.3) R.pset(X, Y, mz(R.pget(X, Y), c, k)); } };
const chispa = (x, y, r = 3, c = BL) => { x = ri(x); y = ri(y); for (let i = -r; i <= r; i++) { R.pset(x + i, y, mz(R.pget(x + i, y), c, 1 - Math.abs(i) / (r + 1))); R.pset(x, y + i, mz(R.pget(x, y + i), c, 1 - Math.abs(i) / (r + 1))); } R.pset(x, y, BL); };
const mareo = (x, y, t, n = 4) => { for (let i = 0; i < n; i++) { const a = t * 7 + i * 6.283 / n, X = ri(x + Math.cos(a) * 11), Y = ri(y + Math.sin(a) * 3.4); R.rect(X - 1, Y, X + 1, Y, C.oro); R.rect(X, Y - 1, X, Y + 1, C.oro); R.pset(X, Y, BL); } };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.8, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); R.pset(X, Y, C2[i % C2.length]); if (i % 3 === 0) R.pset(X + 1, Y, C2[i % C2.length]); } };
// un pez de 13 × 8: la cola colea; esc, la escala; pal, sus colores
const PEZ = ['....kkkkk....', 'k..kLLLLLkk..', 'kkkOOaOOOOOk.', 'kOOOOaOOaEkOk', 'kOOOOaOOaOOOk', 'kkkOOaOOOOOk.', 'k..kSSSSSkk..', '....kkkkk....'];
const PEZN = { k: K, O: hex('#f08a30'), L: hex('#ffc060'), S: hex('#b8501c'), a: hex('#fff2d8'), E: BL }, PEZA = { k: K, O: hex('#5ab8d8'), L: hex('#c0f0f4'), S: hex('#2a6a9a'), a: hex('#ffe070'), E: BL }, PEZR = { k: K, O: hex('#e85a6a'), L: hex('#ffa0a0'), S: hex('#8e2a4a'), a: hex('#ffe8e0'), E: BL };
const pez = (x, y, dir, t, pal = PEZN, esc = 1) => { x = ri(x); y = ri(y); const c = Math.sin(t * 11 + x * 0.05) > 0 ? 1 : 0; PEZ.forEach((f, j) => { for (let i = 0; i < 13; i++) { const q = pal[f[i]]; if (!q) continue; const X = (dir > 0 ? i - 6 : 6 - i) * esc, Y = (j - 4 + (i < 3 ? c : 0)) * esc; for (let m = 0; m < esc; m++) for (let n = 0; n < esc; n++) R.pset(x + X + m, y + Y + n, q); } }); };
// el pez grande, que se dibuja a su tamaño: cuerpo redondo con sus franjas, aletas y la cola que colea
const pezG = (x, y, dir, t, V, o = {}) => { x = ri(x); y = ri(y); const rx = o.rx ?? 10, ry = rx * 0.62, ca = Math.sin(t * 12), al = Math.sin(t * 9) * 1.2; const f = (i, j) => { const e = (i / rx) ** 2 + (j / ry) ** 2; if (e < 1) { if (Math.hypot(i - rx * 0.52, j + ry * 0.2) < 1.3) return i > rx * 0.5 ? K : BL; const fr = Math.abs(i - rx * 0.2 - j * j * 0.03) < 1.3 || Math.abs(i + rx * 0.42 - j * j * 0.03) < 1.2; return fr ? hex('#fff6e0') : ton(V, 2.5 - j / ry * 1.5 - (i < -rx * 0.6 ? 0.5 : 0), x + i, y + j); } const d = -rx * 0.86 - i; if (d > 0 && d < rx * 0.75 && Math.abs(j - ca * d * 0.42) < 1.4 + d * 0.62 && !(d > rx * 0.55 && Math.abs(j - ca * d * 0.42) < 1.3)) return ton(V, 1.6 + (j % 2 ? 0.7 : 0), x + i, y + j); if (j < 0 && i > -rx * 0.55 && i < rx * 0.35 && j > -ry - 3.4 + Math.abs(i + 1) * 0.5) return ton(V, i % 2 ? 1.2 : 2, x + i, y + j); if (j > 0 && i > -rx * 0.3 && i < rx * 0.25 && j < ry + 2.4 + al - Math.abs(i) * 0.6) return V[1]; return 0; }; for (let j = -Math.ceil(ry) - 5; j <= ry + 5; j++) for (let i = -Math.ceil(rx * 1.7); i <= rx + 1; i++) { const c = f(i, j) || (f(i + 1, j) || f(i - 1, j) || f(i, j + 1) || f(i, j - 1) ? K : 0); if (c) R.pset(x + i * dir, y + j, c); } };
const NARANJA = H('#8e3a18', '#c85a20', '#f08a30', '#ffb850', '#ffe090'), AZUL = H('#1e4a78', '#2e74a4', '#5ab4d4', '#9ce0ec', '#d8f8f8'), ROSA = H('#8a2848', '#c8466a', '#f07a90', '#ffaab0', '#ffdcd8');
// levanta (m = 1) o baja (m = −1) la mirada de un personaje de borde x: la cara sube o baja un píxel y el pelo se va hacia atrás o hacia delante
const cabeceo = (g, x, suelo, dir, m) => { if (!m) return g(); x = ri(x); suelo = ri(suelo); const bf = PZ.cabe ?? (PZ.cabe = R.nuevo()); bf.fill(0); const prev = R.usar(bf), r = g(); R.usar(prev); const cy = suelo - 13, q = (X, Y) => (X < 0 || X > 319 || Y < 0 ? 0 : bf[Y * 320 + X]); for (let y = Math.max(0, suelo - 34); y < Math.min(180, suelo + 3); y++) for (let X = Math.max(0, x - 24); X < Math.min(320, x + 40); X++) { let v = 0; const i = dir > 0 ? X - x : x + 14 - X; if (y > cy || i < -3 || i > 17) v = q(X, y); else { const Y = Math.min(cy, i >= 5 ? y + m : y), X2 = Y < suelo - 20 ? X + m * dir : X; v = q(X2, Y); } if (v) R.pset(X, y, v); } if (m < 0) for (let i = 5; i <= 15; i++) { const X = dir > 0 ? x + i : x + 14 - i, v = q(X, cy); if (v) R.pset(X, cy + 1, v); } return r; };
const burb = (x, y, r) => { x = ri(x); y = ri(y); if (r < 1) { R.pset(x, y, C.burbuja); return; } R.anillo(x + 0.5, y + 0.5, r, C.burbuja); R.pset(x - (r > 1 ? 1 : 0), y - (r > 1 ? 1 : 0), BL); };
'''

E['cl-falta'] = ('Lo que falta', '''// CL-FALTA (frases 23 y 24), 2025 y 2026. Lo que dicen los que no la creen, y lo que contesta ella. Once planos:
//  1. (2025) «Now, I have to tell you»: el puerto hundido, vacío: Atom, con su casco de buzo, se sube a un sillar, mira detrás,
//     solo sale un pez, y se encoge de hombros («a port is not a tomb»);
//  2. (2025) «The people who don't believe»: los expertos desenrollan un papiro larguísimo que se cae de la mesa y rueda
//     hacia nosotros («no ancient text»); Atom lo recorre con el dedo: al lado del templo no hay nadie («puts Cleopatra»);
//  3. (2025) «in that temple»: la mesa de las dos tumbitas: la figurita de Cleopatra quiere pasar de una a otra a saltitos,
//     pero le ponen una lupa delante a la de Octavio y sus ojos enormes la pillan («hard to hide»);
//  4. (−30) «from Octavian»: él a contraluz deja la segunda corona, sale, y las hojas se cierran («buried her»);
//  5. (sin año, sueño) «although Kathleen's answer»: los sacerdotes meten las dos coronas por la puertecita del templo
//     mientras Atom vigila, y la puerta se cierra detrás («they moved her later»);
//  6. (2026) «And Hawass»: el plató, LA MISMA ALFOMBRA CON LAS CUATRO MARCAS de cl-minutos: el tramoyista empuja la silla, que
//     cae justo en ellas, y él se agarra a los brazos («grabbed his chair»: GAG 5 otra vez);
//  7. (2026) «now says they'll never find it»: dice que no con el dedo y señala hacia abajo; la pantalla se sumerge y enseña
//     la tumba en el fondo («underwater»), y los peces se salen de la pantalla;
//  8. (sin año, sueño) «To win this case»: el cojín de la prueba, vacío: Atom, subido a los libros de leyes, le levanta la
//     esquina («piece of evidence»): sale una polilla;
//  9. (sin año) «Cleopatra's name»: delante de la puerta se dibuja, en luz, una placa con su cartucho; el cangrejo la
//     atraviesa y se deshace («hasn't turned up»);
// 10. (2026) «But she's still there»: Kathleen deja de cepillar el muro, se sienta y contesta en la entrevista;
// 11. (2026) «she doesn't know if she went looking»: cepilla la piedra, levanta la vista, y en lo alto del muro Cleopatra la
//     está mirando («or if Cleopatra came looking for her»). Sin gags y sin prisa.''', COMUN + r'''
// los instantes, en segundos de la escena con la voz de hoy, pasados a fracciones de su frase
const a = (s) => en('dudas', (s - 0.5) / 27.586), b = (s) => en('prueba', (s - 28.486) / 21.196);
// los cortes, en la palabra: «The people», «in that temple», «from Octavian», «although», la pausa tras «later», la pausa tras
// «chair», «To win», «Cleopatra's name», la pausa tras «turned up», «that she doesn't know»
const P2 = a(4.42), P3 = a(10.02), P4 = a(14.3), P5 = a(17.82), P6 = a(21.38), P7 = a(24.95), P8 = b(28.48), P9 = b(32.2), P10 = b(38.72), P11 = b(43.5);

// ── 1 ── el puerto vacío: detrás del sillar no hay nada
const pul1 = (t, p, q, d = 0.13) => suave(lin(t, p, p + d)) - suave(lin(t, q - d, q));
const agacha = a(1.1), huye = a(1.45), alza = a(1.95), no1 = a(2.42), no2 = a(2.86), marcha = a(3.35);
const sillarMar = () => pieza('sillarMar', () => {
  const x0 = 176, y0 = 156, w = 58, h = 17, pr = 8, ba = (x) => (hs(x >> 2, 3, 9) > 0.72 ? 1 : 0), PI = H('#2a3c44', '#485e60', '#6c847c', '#94a894', '#bccab0', '#dfe6cc');   // la cara y la tapa, que se va hacia el fondo; los cantos, mellados
  R.poligono([[x0 - 1, y0], [x0 + 8, y0 - pr - 1], [x0 + w + 6, y0 - pr - 1], [x0 + w + 1, y0], [x0 + w + 1, y0 + h], [x0 - 1, y0 + h]], K);
  for (let j = 0; j < pr; j++) { const d = ri(9 * (pr - j) / pr), e = ri(5 * (pr - j) / pr); for (let x = x0 + d; x < x0 + w + e; x++) if (j > ba(x + 7) - 1) R.pset(x, y0 - pr + j, ton(PI, 3.7 + (vn(x / 5, j / 2, 5) - 0.5) * 2 - (vn(x / 9, j / 3, 6) > 0.66 ? 1.3 : 0), x, j)); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = vn(i / 6, j / 4, 1) - 0.5, g = vn(i / 2, j / 2, 2) - 0.5, r = Math.abs(vn(i / 9 + 4, j / 7, 3) - 0.5) < 0.03 && i > 40 ? 1.6 : 0; R.pset(x0 + i, y0 + j, ton(PI, 2.5 + n * 1.9 + g * 1.1 - j / h * 1.1 - (i > w - 5 ? 0.9 : 0) + (i < 1 || j < 1 + ba(i) ? 1.4 : 0) - r, x0 + i, y0 + j)); }
  // la flor de loto tallada, y las algas y percebes que le han salido
  for (const [a0, L] of [[-1.05, 11], [-0.55, 12], [0, 12.5], [0.55, 12], [1.05, 11]]) for (let k = 2; k < L; k += 0.5) { const m = Math.sin(k / L * 3.14) * 1.5; for (const q of [-1, 1]) { const X = ri(x0 + 27 + Math.sin(a0) * k + q * m * Math.cos(a0)), Y = ri(y0 + 15 - Math.cos(a0) * k + q * m * Math.sin(a0) * 0.6); if (Y > y0) { R.pset(X, Y, PI[0]); if (Y + 1 < y0 + h) R.pset(X, Y + 1, mz(R.pget(X, Y + 1), PI[5], 0.5)); } } }
  for (let i = 0; i < 58; i++) { const m = Math.max(1 - Math.abs(i - 6) / 9, 1 - Math.abs(i - 51) / 11), L = m > 0 ? 1 + m * 7 * (0.55 + hs(i, 2, 6) * 0.6) : 0; for (let j = -2; j < L; j++) R.pset(x0 + i, y0 + j, hex(j > L - 2 ? '#7ad0a0' : (i + (j >> 1)) % 3 ? '#2e7a5e' : '#1e5a4a')); }
  for (const [i, j, q] of [[47, 11, '#e8c8a0'], [51, 13, '#f4e4c4'], [44, 14, '#d8a880'], [6, 13, '#f08a9a']]) { R.disco(x0 + i, y0 + j, 2.4, K); R.disco(x0 + i, y0 + j, 1.6, hex(q)); R.pset(x0 + i, y0 + j, K); }
});
const anforaMar = () => pieza('anforaMar', () => {
  const O = H('#3a2a34', '#6a4a44', '#9a6a54', '#c4906c', '#e4bc94');
  for (let i = -20; i <= 21; i++) { const u = (i + 20) / 41, r = i > 12 ? (i > 18 ? 4.4 : 2.8) : 9.6 * Math.pow(Math.sin(Math.min(1, u * 1.22 + 0.06) * Math.PI), 0.62); for (let j = -Math.ceil(r) - 1; j <= r + 1; j++) { const X = 88 + i, Y = ri(163 - i * 0.16) + j; if (Math.abs(j) > r) { R.pset(X, Y, K); continue; } R.pset(X, Y, ton(O, 2.6 - j / r * 1.5 + (vn(i / 4, j / 3, 7) - 0.5) * 1.4 - ((i + 40) % 13 === 0 ? 1.1 : 0), X, Y)); } }
  R.disco(110, 159.5, 2.4, K); for (const s of [-1, 1]) for (let k = 0; k <= 9; k++) { const z = k / 9 * Math.PI, X = ri(99 + k), Y = ri(162 + s * (4.6 + Math.sin(z) * 3.6)); R.rect(X, Y, X + 1, Y + 1, K); R.pset(X, Y, O[3]); }
  for (let x = 66; x < 108; x++) for (let j = 0; j < 4; j++) if (by(x, j) < 0.9 - Math.abs(x - 87) / 26) R.pset(x, 171 + j - (Math.abs(x - 87) < 12 ? 1 : 0), hex(j ? '#3f7c86' : '#7ab4aa'));
});
const p1 = (t) => {
  const O = { encuadre: 'boca', camara: 'cerca', vacio: true, pez: 0 }; T.hundido(R, t, O);
  // los peces, que son los únicos vecinos
  for (let k = 0; k < 3; k++) { const x = ((t * (15 + k * 6) + 90 + k * 95) % 330) - 20; pez(x, 84 + k * 17 + Math.sin(t * 1.6 + k * 2) * 3, 1, t + k, [PEZA, PEZR, PEZA][k]); }
  sombra(206, 173, 33); sombra(88, 173, 24); pon(anforaMar());
  const sube = lin(t, agacha - 0.42, agacha - 0.08), v0 = lin(t, -0.45, agacha - 0.42), v1 = lin(t, marcha + 0.28, marcha + 1.35), baja = lin(t, marcha - 0.06, marcha + 0.28), susto = lin(t, huye, huye + 0.24), mira = suave(lin(t, agacha, agacha + 0.18)) - suave(susto);
  const x = baja > 0 ? lerp(lerp(203, 164, baja), 142, v1) : sube > 0 ? lerp(166, 203, suave(sube)) + mira * 15 : lerp(112, 166, v0), y = baja > 0 ? lerp(153, 173, baja * baja) : lerp(172, 153, suave(sube));
  // el pez que estaba detrás, y que sale disparado
  { const u = lin(t, huye - 0.1, huye + 1.3); if (u > 0 && u < 1) pezG(lerp(238, 340, u), 150 - Math.sin(Math.min(1, u * 1.7) * 1.57) * 48 + Math.sin(t * 9) * 1.5, 1, t * 1.6, NARANJA, { rx: 11 }); }
  pon(sillarMar());
  const hombros = (t > no1 - 0.1 && t < no1 + 0.28) || (t > no2 - 0.12 && t < marcha - 0.1), aire = (sube > 0 && sube < 1 ? Math.sin(sube * 3.14) * 9 : 0) + (susto > 0 && susto < 1 ? Math.sin(susto * 3.14) * 8 : 0) + (baja > 0 && baja < 1 ? Math.sin(baja * 3.14) * 6 : 0);
  const al1 = aire + (hombros ? 2 : 0), brz = pul1(t, no1 - 0.1, no1 + 0.3) + pul1(t, no2 - 0.12, marcha - 0.08) + (aire > 1 ? 0.5 : 0);
  atom(x, y, t, { s: 1.7, buzo: true, dir: baja > 0 || (t > no1 + 0.3 && t < marcha) ? -1 : 1, salto: al1, pose: (v0 > 0 && v0 < 1) || (v1 > 0 && v1 < 1) ? 'camina' : 'quieto', cara: t > alza && t < marcha + 0.3 ? 'triste' : t > huye - 0.05 && t < alza ? 'sorpresa' : 'normal' });
  // los brazos, por fuera del casco: al encogerse de hombros suben las dos manoplas con la palma hacia arriba
  for (const q of [-1, 1]) { const hx = x + q * (17 + brz * 7), hy = y - al1 - 9 - brz * 11, ex = x + q * (19 + brz * 3), ey = y - al1 - 7; for (const [m, n, e] of [[0, 0, 2], [0, 0, 0]]) for (let i = -e; i <= e; i++) for (let j = -e; j <= e; j++) if (Math.abs(i) + Math.abs(j) < 4) { R.linea(x + q * 14 + i, y - al1 - 11 + j, ex + i, ey + j, e ? K : hex('#2a2a3a')); R.linea(ex + i, ey + j, hx + i, hy + j, e ? K : hex('#2a2a3a')); } R.disco(hx + 0.5, hy + 0.5, 4.3, K); R.disco(hx + 0.5, hy + 0.5, 3.3, (X, Y) => (Y > hy + 1 ? hex('#c8d0e0') : BL)); if (brz > 0.5) { R.rect(hx + q * 2 - 1, hy - 5, hx + q * 2 + 1, hy - 2, K); R.pset(hx + q * 2, hy - 4, BL); R.pset(hx + q * 2, hy - 3, BL); } }
  if (t > agacha) for (let k = 0; k < 7; k++) { const q = (t - agacha - k * 0.11) / 1.3; if (q > 0 && q < 1) burb(214 + (hs(k, 1, 8) - 0.5) * 24 + Math.sin(t * 6 + k) * 2, 138 - q * 62, k % 3); }
  salta(218, 149, t, huye - 0.1, 14, H('#a8d8d0', '#5a9aa0', '#e0f4ea'), 2, { alto: 7, ancho: 46, dura: 1 });
  T.hundidoDelante(R, t, O);
};

// ── 2 ── el papiro que no se acaba: ni un renglón pone a Cleopatra en ese templo
const cae2 = a(6.9), toca2 = a(7.28), sal2 = a(8.2), llega2 = a(8.45), dedo2 = a(8.62), falta2 = a(9.2);
const PAP = H('#6e5230', '#a07e4c', '#c8a870', '#e2cc98', '#f2e4bc', '#fcf4da');
const TEMPLO = ['.rrrr.....rrrr.', 'rrrrrr...rrrrrr', '.nnnn.....nnnn.', '.nrrn.....nrrn.', '.nrrnnnnnnnrrn.', '.nrrn.nnn.nrrn.', '.nrrn.nan.nrrn.', '.nrrn.nan.nrrn.', '.nnnnnnannnnnn.', 'nnnnnnnnnnnnnnn'];
const BARCO = ['.....n.......', '.....nrr.....', '.....nrrrr...', 'n....nrrrrr.n', '.n...n.....n.', '..nnnnnnnnn..', '...nnnnnnn...', 'a.a.a.a.a.a.a'], PALMA = ['.v.v.v.', 'vvvvvvv', 'v..n..v', '...n...', '...n...', '..nn...'], GENTE = ['.n.', 'rrr', '.r.', 'n.n'], AVE = ['.nn...', 'nnn...', '..nnn.', '..nnnn', '...n..', '..nn..'];
const TINTA = { n: hex('#5a3420'), r: hex('#a8432a'), a: hex('#2a6a9a'), v: hex('#3a7a4a') };
const p2 = (t) => {
  const O = { encuadre: 'expertos', camara: 'general' }, g = T.oficina(R, t, O);
  // el rodillo: el dedo de la experta lo empuja por la mesa, se asoma al borde, cae y se va rodando
  const yr = t < cae2 ? lerp(139, 148, suave(tramo(t, P2 - 0.2, cae2 - 0.3))) : t < toca2 ? lerp(148, 171, tramo(t, cae2, toca2) ** 2) : t < toca2 + 0.22 ? 171 - Math.sin(tramo(t, toca2, toca2 + 0.22) * 3.14) * 3 : lerp(171, 196, tramo(t, toca2 + 0.22, sal2) ** 1.3);
  const tras = t > cae2 + 0.1, niega = (k) => (t > falta2 - 0.1 + k * 0.12 && t < falta2 + 0.62 ? (Math.floor((t - falta2) * 6 + k) & 1 ? 1 : -1) : 0);
  act(EL.experto1CL, 86, 138 + (tras ? 2 : 0), t, { sombra: false, dir: niega(0) || 1, habla: t < a(7.1), dedo: t > a(4.8) && t < a(6.5), sorpresa: tras && t < cae2 + 1.1, sostiene: t > a(9.15) ? [102, 126] : false });
  act(EL.experta2CL, 152, 138 + (tras ? 1 : 0), t, { sombra: false, dir: niega(1) || (t > dedo2 + 0.2 ? -1 : 1), sostiene: t < cae2 + 0.05 ? [160 + ri(Math.sin(t * 7) * 3), 135] : false, brazos: tras && t < cae2 + 0.75, sorpresa: tras && t < cae2 + 0.95, triste: t > falta2 });
  act(EL.experto3CL, 222, 138 + (tras ? 2 : 0), t, { sombra: false, dir: niega(2) || -1, sonrisa: t < cae2, sorpresa: tras && t < cae2 + 1, dedo: t > a(5.7) && t < a(6.6), habla: t > a(8) && t < a(8.9) });
  T.oficinaDelante(R, t, O);
  for (let y = 134; y < 154; y++) for (let x = 145; x < 179; x++) R.buf[y * 320 + x] = R.buf[y * 320 + x + (x < 162 ? 34 : 20)];   // la mesa, sin el rollito del decorado
  // el papiro: tumbado en la mesa, colgando por delante y por el suelo
  const hw = (y) => 17 + (y - 134) * 0.2, fin = Math.min(179, Math.floor(yr)), dx = (y) => (y > 149 && y < 170 ? Math.sin(t * 2.4 + y * 0.12) * (0.3 + Math.max(0, 1 - (t - toca2)) * 1.4) : 0);
  for (let y = 134; y <= fin; y++) { const w = hw(y), m = 160 + dx(y), x0 = ri(m - w), x1 = ri(m + w), cuelga = y > 149 && y < 170; for (let x = x1 + 2; x < x1 + 5; x++) R.pset(x, y, mz(R.pget(x, y), K, 0.4)); for (let x = x0 - 1; x <= x1 + 1; x++) { if (x < x0 || x > x1 || y === 134) { R.pset(x, y, K); continue; } const e = Math.abs(x - m) / w; R.pset(x, y, ton(PAP, (cuelga ? 3.1 - (y - 150) * 0.035 : 3.9) + (vn(x / 5, y / 1.2, 11) - 0.5) * 1.1 + (vn(x / 1.2, y / 6, 12) - 0.5) * 0.5 - (e > 0.9 ? 0.9 : 0) - (y === 149 || y === 170 ? 1.2 : 0) + (y === 148 || y === 171 ? 0.8 : 0), x, y)); } }
  const pic = (d, x, y, alt = d.length) => { for (let j = 0; j < alt; j++) { const f = d[Math.floor(j * d.length / alt)]; if (y + j > fin - 2) return; for (let i = 0; i < f.length; i++) if (TINTA[f[i]]) R.pset(ri(x + i + dx(y + j)), y + j, TINTA[f[i]]); } };
  pic(AVE, 146, 137, 4); pic(GENTE, 155, 137, 4); pic(GENTE, 160, 137, 4); pic(BARCO, 165, 136, 5); pic(PALMA, 144, 142, 5); pic(BARCO, 154, 142, 5); pic(AVE, 170, 143, 4);
  pic(TEMPLO, 142, 154); pic(PALMA, 159, 157, 7);
  pic(GENTE, 143, 173, 4); pic(GENTE, 148, 173, 4); pic(AVE, 155, 172, 6); pic(BARCO, 163, 172, 7); pic(GENTE, 178, 173, 4);
  // el sitio vacío al lado del templo, donde tendría que estar ella
  if (fin > 166) { const X = ri(173 + dx(160)), on = t > dedo2, c = on && Math.floor(t * 5) % 2 ? hex('#d8302a') : hex('#8a5a3a'); for (let k = 0; k < 34; k++) { const z = k / 34 * 6.283; if (Math.floor(k / 2) % 2) R.pset(ri(X + Math.cos(z) * 6), ri(160 + Math.sin(z) * 6.6), c); } if (t > falta2 - 0.12) R.icono('?', X - 3, 157, hex('#d8302a'), hex('#f2e4bc')); }
  if (yr < 180) { const w = ri(hw(yr) + 3), y = ri(yr); R.rect(160 - w - 4, y - 1, 160 + w + 4, y + 2, K); R.rect(160 - w - 3, y, 160 + w + 3, y + 1, hex('#8a5a34')); R.rect(160 - w, y - 4, 160 + w, y + 4, K); for (let j = -3; j <= 3; j++) for (let i = 1 - w; i < w; i++) R.pset(160 + i, y + j, ton(PAP, 3.8 - Math.abs(j + 1) * 0.8 + (((j * 3 + Math.floor(yr * 2)) % 7) === 0 ? -1 : 0), 160 + i, y + j)); }
  salta(160, 172, t, toca2, 16, H('#f2e4bc', '#c8a870', '#a07e4c'), 4, { alto: 8, ancho: 70, dura: 0.7 });
  // Atom se acerca corriendo, lo recorre con el dedo hasta el hueco y se encoge de hombros
  const v = tramo(t, a(7.35), llega2), hombros = t > falta2 + 0.12;
  if (v > 0) atom(lerp(346, 203, suave(v)), 178, t, { s: 1.5, dir: -1, pose: v < 1 ? 'camina' : hombros ? 'brazos' : 'senala', cara: hombros ? 'triste' : v < 1 ? 'sonrisa' : 'sorpresa', salto: hombros ? Math.abs(Math.sin((t - falta2) * 7)) * 2 : 0 });
};

// ── 3 ── la figurita de Octavio, con la lupa delante, no le quita el ojo a la de Cleopatra
const lupa3 = a(11.3), llega3 = a(11.85), pilla1 = a(12.93), otra3 = a(13.36), pilla2 = a(13.72);
const SALTOS = [[a(10.12), 104, 118], [a(10.55), 118, 132], [a(10.98), 132, 144], [a(12.15), 144, 158], [a(12.55), 158, 172], [otra3, 172, 190]];
const LENTE = 24;
const p3 = (t) => {
  T.oficina(R, t, { encuadre: 'expertos', camara: 'cerca', brilla: t > pilla2 - 0.1 ? 'templo' : undefined });
  // Cleopatra, a saltitos por el fondo de la mesa; cuando la miran, se queda de piedra
  let x = 104, s = 0; for (const [q, x0, x1] of SALTOS) { const u = tramo(t, q, q + 0.34); if (u > 0) { x = lerp(x0, x1, u); s = u < 1 ? u : 0; } }
  const pillada = (t > pilla1 && t < otra3) || t > pilla2, y = 124 - Math.sin(s * Math.PI) * 9; sombra(x + 1, 125, 9);
  T.c_figurita(R, x, y, t, { pieza: 'cleopatra', escala: 1.45, sinSombra: true, ang: pillada ? Math.sin(t * 40) * 0.05 * clamp(1 - (t - (t > pilla2 ? pilla2 : pilla1)) * 2) - 0.12 : s > 0 ? 0.16 : 0 });
  if (s > 0.8) R.rect(ri(x) - 8, 125, ri(x) - 6, 125, C.calizaL);
  // Octavio, delante, en el centro
  const ox = 150; sombra(ox + 2, 176, 17); T.c_figurita(R, ox, 176, t, { pieza: 'octavio', escala: 2 });
  // la lupa entra con la mano del experto y se para delante de su cabeza
  const v = suave(tramo(t, lupa3, llega3)), cx = lerp(238, ox + 1, v), cy = lerp(214, 134, v) + (v >= 1 ? Math.sin(t * 2.2) * 1 : 0);
  if (v > 0) {
    const cara = pieza('octaCara', () => T.c_figurita(R, 160, 178, 0, { pieza: 'octavio', escala: 4.6, sinSombra: true })), src = R.buf.slice(), bf = PZ.lente ?? (PZ.lente = R.nuevo()), prev = R.usar(bf);
    for (let j = -LENTE; j <= LENTE; j++) for (let i = -LENTE; i <= LENTE; i++) { const X = ri(cx) + i, Y = ri(cy) + j; if (X >= 0 && X < 320 && Y >= 0 && Y < 180) R.pset(X, Y, mz(src[clamp(ri(cy + j / 3 - 6), 0, 179) * 320 + clamp(ri(cx + i / 3), 0, 319)], hex('#cfe6d8'), 0.22)); }
    pon(cara, cx - 160, cy + 3 - (178 - 18.4 * 4.6));
    // los ojos: barren la mesa y se clavan en ella
    const mira = t < llega3 + 0.1 ? [0, 0] : t < a(12.12) ? [-1, 0.2] : t < a(12.86) ? [-1, 0.4] : t < otra3 - 0.12 ? [0.75, -0.8] : t < pilla2 - 0.08 ? [-1, 0.3] : [1, -0.55], ab = pillada ? 1.25 : 1, par = (t * 0.7) % 1 < 0.04;
    for (const q of [-1, 1]) { const ex = ri(cx + q * 7.4), ey = ri(cy + 2); for (let j = -8; j <= 8; j++) for (let i = -7; i <= 7; i++) { const d = Math.hypot(i / 5.6, j / (6 * ab)); if (d < 1.16) R.pset(ex + i, ey + j, d > 0.94 ? K : par ? hex('#c89050') : BL); } if (!par) { const px = ri(ex + mira[0] * 2.4), py = ri(ey + mira[1] * 3); R.disco(px + 0.5, py + 0.5, 3.2, hex('#3a6ab8')); R.disco(px + 0.5, py + 0.5, 1.9, K); R.pset(px - 1, py - 1, BL); } const cj = ri(cy - 8 * ab - (pillada ? 1 : 0)); for (let i = -6; i <= 6; i++) { const Y = cj + ri(i * q * (pillada ? -0.05 : -0.32)); R.rect(ex + i, Y - 1, ex + i, Y + 1, hex('#5a3418')); } }
    R.usar(prev);
    // el cristal en su aro de latón, con su brillo, y el mango
    const mg = [cx + LENTE * 0.72, cy + LENTE * 0.72], fm = [cx + LENTE + 9, cy + LENTE + 9];
    for (let i = -2; i <= 2; i++) R.linea(mg[0] + i, mg[1] - i, fm[0] + i, fm[1] - i, K); for (let i = -1; i <= 1; i++) { R.linea(mg[0] + i, mg[1] - i, fm[0] + i, fm[1] - i, H('#4a2414', '#8a4a28', '#c87a48')[i + 1]); R.linea(mg[0] + i, mg[1] - i + 1, fm[0] + i, fm[1] - i + 1, H('#4a2414', '#8a4a28', '#c87a48')[i + 1]); }
    R.disco(cx, cy, LENTE + 3.4, K); R.disco(cx, cy, LENTE + 2.4, (X, Y) => ton(H('#7a4a14', '#b47c24', '#e4ac3a', '#fcd870', '#fff6c4'), 2.4 - ((X - cx) + (Y - cy)) / LENTE * 1.3, X, Y)); R.disco(cx, cy, LENTE + 0.4, K);
    R.disco(cx, cy, LENTE - 0.4, (X, Y, d) => { const c = bf[Y * 320 + X], i = X - cx, j = Y - cy, gl = d > 0.7 && d < 0.88 && i + j * 1.2 < -14; return gl ? mz(c, BL, 0.6) : d > 0.9 ? mz(c, hex('#1a4a5a'), 0.3) : c; });
    T.brazo(R, fm[0] + 44, fm[1] + 28, fm[0] + 7, fm[1] + 1, '#8a5a3a', -1, { codo: [fm[0] + 30, fm[1] + 14] });
  }
  for (const [q, k] of [[pilla1, 0], [pilla2, 1]]) { const u = (t - q) / 0.55; if (u > 0 && u < 1) R.icono('!', ox - 11, ri(86 - Math.sin(Math.min(1, u * 3) * 1.57) * 7), hex('#f04a3a'), K, 2); }
};

// ── 4 ── Octavio deja la segunda corona, sale, y las hojas se cierran
const posa4 = a(14.95), sale4 = a(15.25), fuera4 = a(16.1), cierra4 = a(17.12);
const p4 = (t) => {
  const c = lerp(0.06, 1, suave(tramo(t, a(15.95), cierra4))), O = { encuadre: 'entrada', camara: 'general', cierra: c, tranca: 0 }, g = T.camara(R, t, O), [xi, xd] = g.hojas ?? [lerp(118, 160, c), lerp(202, 160, c)];
  // fuera, los suyos con las antorchas, a contraluz
  const contra = (n, q) => mz(n, hex('#3a1c34'), 0.5), hueco = (f) => { if (xd - xi < 4) return; R.recorte([xi + 1, 44, xd - 1, 141]); f(); R.recorte(null); };
  hueco(() => { retoca(() => { act(EL.legionarioCL, 124, 138, t, { dir: 1, sombra: false }); act(EL.legionarioCL, 182, 138, t + 1, { dir: -1, sombra: false }); }, contra); });
  // la luz de la calle, que entra en cuña y se estrecha
  { const w0 = (xd - xi) / 2; if (w0 > 1) for (let y = 142; y < 180; y++) { const q = (y - 141) / 38, w = w0 * (1 + q * 0.9); for (let x = ri(160 - w); x <= 160 + w; x++) if (by(x, y) < 0.72 - q * 0.3) R.pset(x, y, mz(R.pget(x, y), hex('#ffe8b0'), 0.42)); } }
  const v = suave(tramo(t, sale4, fuera4)), x = lerp(170, 152, v), y = lerp(165, 140, v), baja = suave(tramo(t, P4 + 0.1, posa4)), lleva = t < posa4 + 0.12, cor = [199, lerp(157, 170, baja)];
  T.c_corona(R, 121, 170, t, { escala: 1.4 });
  if (!lleva) T.c_corona(R, 199, 170, t, { escala: 1.4 });
  const oct = () => retoca(() => act(EL.octavioCL, x, y, t, { dir: v > 0 && v < 1 ? -1 : 1, anda: v > 0 && v < 1, sombra: v < 0.6, triste: true, sostiene: lleva ? [188, lerp(151, 159, baja)] : false }), (n) => mz(n, hex('#3a1c34'), 0.12 + 0.34 * v));
  if (v > 0.85) hueco(oct); else oct();
  if (lleva) T.c_corona(R, cor[0], cor[1], t, { escala: 1.4, sinSombra: baja < 0.9 });
  T.camaraDelante(R, t, O);
  // al cerrarse: el golpe levanta polvo, cae arenilla del dintel y se queda un hilo de luz que se apaga
  for (const [X, k] of [[132, 1], [160, 2], [188, 3]]) salta(X, 143, t, cierra4 - 0.04, 12, H('#f2dca8', '#c8a870', '#a8885a'), k, { alto: 6, ancho: 46, dura: 0.7 });
  if (t > cierra4 - 0.05) { const u = tramo(t, cierra4, P5 + 0.2); for (let yy = 48; yy < 142; yy++) { R.pset(160, yy, mz(R.pget(160, yy), hex('#fff2c0'), 0.95 * (1 - u))); if (by(160, yy) > u) for (const i of [-1, 1]) R.pset(160 + i, yy, mz(R.pget(160 + i, yy), hex('#ffd878'), 0.55 * (1 - u))); } }
  if (t > cierra4) for (let k = 0; k < 26; k++) { const q = (t - cierra4 - hs(k, 1, 21) * 0.3) / 0.6; if (q > 0 && q < 1) R.pset(ri(114 + hs(k, 2, 21) * 92), ri(46 + q * q * 90), C.calizaL); }
};

// ── 5 ── «they moved her later»: las dos coronas entran por la puertecita del templo
const abre5 = a(18.05), pasa5 = a(18.9);
const bandeja = (x, y, t) => { x = ri(x); y = ri(y); R.rect(x - 19, y - 1, x + 19, y + 3, K); for (let i = -18; i <= 18; i++) { R.pset(x + i, y, C.oroL); R.pset(x + i, y + 1, C.oro); R.pset(x + i, y + 2, i % 4 ? C.oroS : C.oro); } for (let i = -15; i <= 15; i++) { const h = 6 + ri(Math.sin(i * 0.8 + t * 3) * 1.2); for (let j = 0; j < h; j++) R.pset(x + i, y + 3 + j, j === h - 1 ? C.oro : ton(H('#3a1650', '#6a2a7a', '#9a4aa8'), 1.2 + Math.sin(i * 0.8) * 0.8, x + i, y + j)); } for (const q of [-9, 9]) T.c_corona(R, x + q, y - 1, t, { escala: 1, sinSombra: true }); };
const p5 = (t) => {
  const O = { encuadre: 'andas', camara: 'cerca', abre: suave(lin(t, abre5, abre5 + 0.6)) - suave(lin(t, a(20.72), a(21.12))) }; T.sueno(R, t, O);
  // el que guarda la puerta: empuja la hoja, alza el farol y les hace sitio
  brillo(122, 148, 19, hex('#ffd890'), 0.5);
  const f = act(EL.sacerdote2CL, 106, 161, t, { dir: 1, sostiene: t < abre5 + 0.5 || (t > a(20.6) && t < a(21.15)) ? [124, 146] : [120, 136], habla: t > pasa5 - 0.1 && t < pasa5 + 0.7, sonrisa: t > pasa5 + 0.7 }), [mx, my] = f.mano;
  R.linea(mx, my, mx, my + 3, K); R.rect(mx - 3, my + 3, mx + 3, my + 11, K); R.rect(mx - 2, my + 4, mx + 2, my + 10, hex('#ffd878')); R.rect(mx - 1, my + 5, mx + 1, my + 9, hex('#fffbe0')); R.rect(mx - 2, my + 2, mx + 2, my + 3, hex('#8a6a4a'));
  // los que llegan con la bandeja, y se los traga la luz de la puerta
  const xm = lerp(258, 124, lin(t, P5 - 0.35, a(20.6))), luz = (xc) => clamp((172 - xc) / 20), pasa = (xc, h) => { const e = luz(xc); if (e >= 1) return; R.recorte([141, 0, 319, 179]); retoca(() => h(ri(-5 * suave(e))), (n, q) => mz(mz(n, hex('#ffd868'), Math.min(1, e * 1.5)), q, Math.max(0, e * 2 - 1))); R.recorte(null); };
  const punt = Math.abs(Math.sin(t * 9)) * 1.4;
  pasa(xm + 25, (d) => act(EL.sacerdote1CL, xm + 18, 164 + d, t, { dir: -1, anda: true, sombra: luz(xm + 25) < 0.3, sostiene: [xm + 17, 148 + d], salto: punt }));
  pasa(xm, (d) => bandeja(xm, 147 + d - punt * 0.6, t));
  pasa(xm - 25, (d) => act(EL.sacerdotisaCL, xm - 32, 164 + d, t + 0.3, { dir: -1, anda: true, sombra: luz(xm - 25) < 0.3, brazos: false, salto: punt }));
  // Atom vigila: mira a un lado, mira al otro, y les hace señas de que pasen
  const dir = t < pasa5 - 0.1 ? (Math.floor((t - P5 + 0.35) / 0.42) & 1 ? 1 : -1) : 1, listo = t > a(20.95);
  atom(86, 175, t, { s: 1.35, dir: listo ? -1 : dir, pose: listo ? 'quieto' : t > pasa5 - 0.1 ? 'saluda' : 'quieto', salto: t < pasa5 - 0.1 ? Math.abs(Math.sin((t - P5) * 7.5)) * 1.5 : 0, cara: listo ? 'guino' : t > pasa5 ? 'sonrisa' : 'sorpresa' });
  T.suenoDelante(R, t, O); T.sueno_(R, t, 0.85);
};

// ── 6 ── GAG 5 otra vez: la silla vuelve a caer en sus cuatro marcas
// La silla del decorado está fija: se saca su dibujo del despacho (con la silla en sus marcas y apartada 45 px) para poder moverla, y
// el plató se pinta a través de un R que se salta esos píxeles (y las otras cuatro marcas, para que solo haya cuatro)
let SILLA = null;
const saca = () => {
  if (SILLA) return SILLA;
  const o = { encuadre: 'despacho', camara: 'cerca', marcas: 0 }, A = R.nuevo(), B = R.nuevo(), D = R.nuevo(), prev = R.usar(A); T.oficina(R, 1, { ...o, corre: 0 }); D.set(A); R.usar(D); T.oficinaDelante(R, 1, { ...o, corre: 0 }); R.usar(B); T.oficina(R, 1, { ...o, corre: 1 }); R.usar(prev);
  const tras = [], del = [], mapa = new Map(), patas = [[-10, -9], [19, -9], [-15, 0], [14, 0]];
  for (let y = 102; y <= 161; y++) for (let x = 172; x <= 222; x++) { const i = x - 196, j = y - 160, n = y * 320 + x; if (A[n] !== B[n] && A[n] === B[n + 45] && (j < -9 || patas.some(([p, q]) => Math.abs(i - p) < 5 && j <= q && j > q - 14))) { tras.push(i, j, A[n]); mapa.set(i * 1000 + j, A[n]); } if (D[n] !== A[n]) del.push(i, j, D[n]); }
  return (SILLA = { tras, del, mapa });
};
const ponSilla = (l, x, y, dir) => { x = ri(x); y = ri(y); for (let i = 0; i < l.length; i += 3) R.pset(x + l[i] * dir, y + l[i + 1], l[i + 2]); };
const PATAS = [[10, -9], [-19, -9], [15, 0], [-14, 0]];
const sinSilla = (t) => {
  const { mapa } = saca(); let tras = false;
  const R2 = Object.create(R, { linea: { value: (...q) => { if (q[0] === 18 && q[1] === 96) tras = true; return R.linea(...q); } }, pset: { value: (x, y, c) => {
    if (y > 100 && y < 166 && x > 94 && x < 152) { if (mapa.get((124 - x) * 1000 + (y - 157)) === c) return; if (tras && y > 151 && Math.hypot((x - 121) / 26, (y - 158) / 6) < 1 && lum(c) < lum(R.pget(x, y)) - 3) return; }
    if (!tras && y > 150 && x < 96 && PATAS.some(([i, j]) => Math.hypot((x - 68 - i) / 4.6, (y - 167 - j) / 2.6) < 2.1)) return;
    R.pset(x, y, c); } } });
  return T.oficina(R2, t, { encuadre: 'plato', camara: 'cerca' });
};
const empuja = a(22.02), calza = a(22.74), brinca = a(22.98), sienta = a(23.36), agarra = a(23.9), suelta = a(24.5);
const p6 = (t) => {
  if (!SILLA) { saca(); const prev = R.usar(R.nuevo()); T.oficina(R, t, { encuadre: 'plato', camara: 'cerca' }); R.usar(prev); }
  const g = sinSilla(t), v = lin(t, empuja, calza), hundida = suave(tramo(t, agarra, agarra + 0.22)), bota = t > calza && t < calza + 0.3 ? Math.sin((t - calza) / 0.3 * 3.14) * 3 : 0;
  const xs = lerp(36, 124, v * (0.45 + 0.55 * v)) - (v <= 0 ? Math.max(0, Math.sin(t * 9)) * 1.4 : 0), ys = v <= 0 ? 157 : v < 1 ? 155 + (Math.floor(t * 14) & 1) : 157 - ri(bota) + ri(hundida * 2), S = SILLA;
  for (let j = -5; j <= 5; j++) for (let i = -25; i <= 25; i++) if ((i / 25) ** 2 + (j / 5) ** 2 < 1 && ((i / 25) ** 2 + (j / 5) ** 2 < 0.62 || (i + j) & 1)) { const X = ri(xs - 3) + i, Y = 158 + j; if (X >= 0) R.pset(X, Y, mz(R.pget(X, Y), hex('#0c0a18'), 0.42)); }
  // Hawass espera de pie y señala dónde va; cuando calza, se sienta de un brinco
  const sube = tramo(t, brinca, sienta), sentado = t >= sienta, tem = t > agarra && t < suelta ? (Math.floor(t * 24) & 1) : 0;
  ponSilla(S.tras, xs, ys, -1);
  const hx = lerp(158, g.sentado[0], suave(sube)), hy = lerp(162, g.sentado[1], suave(sube)) + (sentado ? ri(hundida * 2) : 0);
  const hw = () => act(EL.hawassTeleCL, hx + tem, hy, t, { dir: sentado ? 1 : -1, sombra: !sentado && sube < 0.2, salto: sube > 0 && sube < 1 ? Math.sin(sube * Math.PI) * 11 : 0, habla: t < calza - 0.3 || t > suelta + 0.1, sorpresa: t > agarra - 0.04 && t < suelta, sonrisa: t > calza && t < agarra, sostiene: sentado ? (t > agarra - 0.1 ? [g.brazoSilla[0], g.brazoSilla[1] + ri(hundida * 2)] : false) : t < calza ? [152, 158 + ri(Math.sin(t * 9))] : false });
  if (sentado || sube > 0.5) hw();
  // lo de delante: las piernas y el brazo de la silla, hundidos con ella
  if (sentado) { const dy = ri(hundida * 2) - ri(bota), R3 = Object.create(R, { pset: { value: (x, y, c) => R.pset(x, y + dy, c) }, rect: { value: (x0, y0, x1, y1, c) => R.rect(x0, y0 + dy, x1, y1 + dy, c) } }); T.oficinaDelante(R3, t, { encuadre: 'plato', camara: 'cerca', sentado: { pantalon: '#c8b48a', bota: '#2a2430' } }); }
  else ponSilla(S.del, xs, ys, -1);
  // las cuatro marcas, vacías, piden silla: un destello corre de una a otra
  if (v < 0.25) PATAS.forEach(([i, j], k) => { const u = lin(t, P6 + 0.22 + k * 0.1, P6 + 0.52 + k * 0.1); if (u > 0 && u < 1) chispa(124 + i, 157 + j, ri(Math.sin(u * 3.14) * 4), hex('#ffe9a0')); });
  // el tramoyista, que empuja del respaldo y se da en la nariz cuando la silla se para en seco
  const vase = tramo(t, a(23.35), a(24.8)), tx = v < 1 ? xs - 40 : vase > 0 ? lerp(80, -20, vase) : 84 - suave(tramo(t, calza + 0.1, calza + 0.4)) * 4;
  const tr = act(EL.camarografo ?? EL.tecnicoEgipcio, tx, 161, t, { dir: vase > 0 ? -1 : 1, anda: (v > 0 && v < 1) || (vase > 0 && vase < 1), sorpresa: v >= 1 && vase === 0, sostiene: v < 1 ? [tx + 18, 143] : false });
  if (v >= 1 && t < a(23.6)) mareo(tr.cabeza[0] + 1, tr.cabeza[1] - 2, t, 3);
  if (!(sentado || sube > 0.5)) hw();
  // las patas encajan en las cuatro marcas: el polvo salta de cada una; y al agarrarse, las rayas de fuerza
  for (const [i, j] of PATAS) { salta(124 + i, 158 + j, t, calza, 10, H('#f07a60', '#c8443e', '#ffd0a0'), i, { alto: 9, ancho: 34, dura: 0.55 }); salta(124 + i, 159 + j, t, agarra + 0.05, 9, H('#f07a60', '#c8443e', '#ffd0a0'), i + 7, { alto: 8, ancho: 34, dura: 0.55 }); }
  if (t > calza && t < calza + 0.26) for (const [i, j] of PATAS) R.linea(124 + i * 1.35, 158 + j * 1.35 + 4, 124 + i * 1.75, 158 + j * 1.75 + 8, hex('#fff4c0'));
  if (t > agarra && t < agarra + 0.32) for (const [i, j] of [[7, -6], [9, 0], [1, -9]]) R.linea(g.brazoSilla[0] + i, g.brazoSilla[1] + j, g.brazoSilla[0] + i * 1.7, g.brazoSilla[1] + j * 1.7, hex('#fff4c0'));
};

// ── 7 ── «they'll never find it, because it's underwater»: la pantalla se sumerge
const nunca = a(25.72), porque = a(26.78), abajo = a(27.36);
const HON = H('#0a2440', '#103a62', '#1a547e', '#2a7898', '#4a9eb4', '#8ad0d4');
let SOLIDO = null;   // lo que tapa la silla en la pantalla: lo que no cambia mientras el mar se mueve
const solido = (O) => { if (SOLIDO) return SOLIDO; const prev = R.buf, l = []; for (let k = 0; k < 12; k++) { const bf = R.nuevo(); R.usar(bf); T.oficina(R, 60 + k * 3.73, O); l.push(bf); } R.usar(prev); const m = new Uint8Array(57600); for (let y = 94; y < 114; y++) for (let x = 200; x < 238; x++) { const n = y * 320 + x; if (l.every((q) => q[n] === l[0][n])) m[n] = 1; } const lim = m.slice(); for (let y = 95; y < 113; y++) for (let x = 201; x < 237; x++) { const n = y * 320 + x, v = m[n - 1] + m[n + 1] + m[n - 320] + m[n + 320]; if (m[n] && v < 2) lim[n] = 0; if (!m[n] && v > 2) lim[n] = 1; } return (SOLIDO = lim); };
const EXC = (x, y) => (SOLIDO && SOLIDO[y * 320 + ri(x)]) || y > 109;
const tumbaFondo = () => pieza('tumbaFondo', () => {
  const M = H('#1a3a4e', '#2f5e6e', '#558a90', '#8cb8ac', '#cfe4c8'), x0 = 104, y1 = 105;
  // la peana, el cuerpo con sus columnas, la cornisa y la puerta con el disco
  R.rect(x0 - 5, y1 - 4, x0 + 49, y1, K); for (let x = x0 - 4; x < x0 + 49; x++) for (let y = y1 - 3; y < y1; y++) R.pset(x, y, ton(M, 3 - (y - y1 + 3) * 0.8, x, y));
  R.rect(x0 - 1, y1 - 44, x0 + 45, y1 - 4, K); for (let y = y1 - 43; y < y1 - 4; y++) for (let x = x0; x < x0 + 45; x++) { const i = x - x0, col = i % 11 < 5; R.pset(x, y, ton(M, (col ? 3.2 - (i % 11) * 0.5 : 1.3) + (vn(x / 4, y / 4, 31) - 0.5) * 1.2, x, y)); }
  for (let k = 0; k < 6; k++) { const e = Math.max(0, 4 - k); R.rect(x0 - 2 - e, y1 - 50 + k, x0 + 46 + e, y1 - 50 + k, K); for (let x = x0 - 1 - e; x < x0 + 46 + e; x++) R.pset(x, y1 - 50 + k, k === 0 ? M[4] : x % 4 === 0 ? M[1] : M[3]); }
  R.rect(x0 + 10, y1 - 34, x0 + 34, y1 - 4, K); for (let y = y1 - 33; y < y1 - 4; y++) for (let x = x0 + 11; x < x0 + 34; x++) R.pset(x, y, ton(M, 3.1 + (vn(x / 3, y / 3, 32) - 0.5) * 1.3 - (y < y1 - 31 ? 1.4 : 0), x, y));
  R.disco(x0 + 22.5, y1 - 21.5, 7, K); R.disco(x0 + 22.5, y1 - 21.5, 6, (x, y, d) => (d > 0.72 ? C.oroS : x + y < x0 + 22 + y1 - 22 ? C.oroL : C.oro));
  for (const s of [-1, 1]) for (let k = 0; k < 13; k++) { const u = k / 12; R.pset(ri(x0 + 22 + s * (3 + Math.sin(u * 1.9) * 7)), ri(y1 - 13 - u * 16), C.oroL); }
});
const p7 = (t) => {
  const O = { encuadre: 'plato', camara: 'general', marcas: false, sentados: { periodista: { pantalon: '#4a5a7a', bota: '#3a2a1a' }, hawass: { pantalon: '#c8b48a', bota: '#2a2430' } } }, so = solido(O), g = T.oficina(R, t, O), [xa, ya, xb, yb] = g.pantalla;
  // la pantalla se sumerge: la línea del agua sube y, debajo, aparece el fondo con la tumba
  const u = suave(tramo(t, porque - 0.05, abajo + 0.12)), nv = lerp(yb + 6, ya + 13, u), sup = (x) => nv + Math.sin(x * 0.16 + t * 4) * 1.7 + Math.sin(x * 0.05 - t * 2.2) * 1.6;
  if (u > 0) {
    const tum = tumbaFondo(), dy = lerp(56, 0, suave(tramo(t, porque + 0.05, abajo + 0.3)));
    R.recorte([xa, ya + 11, xb, yb - 1]);
    for (let x = xa; x <= xb; x++) { const s = ri(sup(x)); for (let y = Math.max(ya + 11, s); y < yb; y++) { if (so[y * 320 + x]) continue; const p = (y - ya) / (yb - ya), ra = vn((x + y * 0.6) / 10 + Math.sin(t * 0.5) * 0.8, t * 0.3, 33), f = yb - 9 + (vn(x / 13, 1, 34) - 0.5) * 5 + dy; R.pset(x, y, y < s + 2 ? hex('#f0fffa') : y < s + 3 ? HON[5] : y > f ? ton(H('#1f4e5e', '#3f7c86', '#74a8a0', '#b4d4bc'), 2.4 - (y - f) * 0.2 + (vn(x / 3, y / 2, 35) - 0.5) * 1.6, x, y) : ton(HON, 4 - p * 3.4 + (ra > 0.55 ? (1 - p) * 1.6 : 0) + (vn(x / 12 + t * 0.3, y / 5, 36) - 0.5) * 0.8, x, y)); } }
    // las columnas caídas y las algas del fondo, la tumba con su hilo de luz
    for (const [x, al] of [[76, 24], [92, 13], [172, 18], [246, 30]]) for (let y = yb - 6 - al + ri(dy); y < yb - 4 + ri(dy); y++) for (let i = -4; i <= 4; i++) if (y > sup(x) + 2 && !EXC(x + i, y)) R.pset(x + i, y, Math.abs(i) === 4 ? K : y < yb - 3 - al + dy ? hex('#a4ccc0') : ton(H('#1c4a5e', '#356e7c', '#6aa0a0', '#a4ccc0'), 2.7 - i * 0.26 - ((i + 9) % 3 === 0 ? 0.8 : 0), x + i, y));
    pon(tum, 0, dy, (c, x, y) => (y > sup(x) + 2 ? c : 0));
    const lz = 0.65 + 0.35 * Math.sin(t * 5); if (dy < 6) { for (let y = 72; y < 101; y++) R.pset(126, y + ri(dy), mz(C.oro, C.oroL, lz)); brillo(126, 88 + ri(dy), 24, C.oroL, 0.36 * lz); }
    for (let k = 0; k < 12; k++) { const x = xa + 6 + hs(k, 1, 37) * (xb - xa - 12); for (let j = 0; j < 7 + k % 5; j++) { const X = ri(x + Math.sin(t * 1.7 + j * 0.5 + k) * j * 0.2), Y = yb - 6 - j + ri(dy); if (Y > sup(X) + 2 && !EXC(X, Y)) R.pset(X, Y, hex(j % 3 ? '#2e8a6a' : '#58b48a')); } }
    for (let k = 0; k < 16; k++) { const q = (t * 0.5 + k / 16) % 1, X = ri(xa + 8 + hs(k, 2, 38) * (xb - xa - 16) + Math.sin(q * 9 + k) * 2), Y = ri(yb - 6 - q * (yb - nv)); if (Y > sup(X) + 3 && !EXC(X, Y)) burb(X, Y, k % 3 ? 0 : 1); }
    for (let k = 0; k < 4; k++) { const X = xa + 10 + ((t * (16 + k * 5) + k * 61) % (xb - xa - 20)), Y = 48 + k * 11 + Math.sin(t * 2 + k) * 2; if (Y > sup(X) + 5) pez(X, Y, 1, t + k, k & 1 ? PEZA : PEZR); }
    R.recorte(null);
    // la jirafa del micrófono va por delante de la pantalla
    const m = Math.sin(t * 0.8) * 1.6; R.linea(319, 70 + m, 178, 88 + m, K); R.linea(319, 71 + m, 178, 89 + m, hex('#6474a4')); R.linea(319, 72 + m, 178, 90 + m, K); R.poligono([[166, 88 + m], [180, 86 + m], [181, 93 + m], [167, 95 + m]], K); for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) R.pset(168 + i, ri(89 + j - i * 0.14 + m), hs(i, j, 283) < 0.4 ? hex('#8a8e9c') : hex('#5a5e6e'));
  }
  // el reflejo del agua que tiembla en el plató entero
  if (u > 0.4) { const f = (u - 0.4) / 0.6; for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const n = Math.min(Math.abs(vn(x / 17 + Math.sin(t * 0.9 + y * 0.05) * 0.8, y / 6 - t * 0.9, 39) - 0.5), Math.abs(vn(x / 15 - t * 0.5, y / 6.5 + 4 + Math.sin(t * 0.7), 40) - 0.5)); if (n < 0.06) R.pset(x, y, mz(R.pget(x, y), hex('#8af0f0'), f * (n < 0.026 ? 0.34 : by(x, y) < 0.5 ? 0.16 : 0))); } }
  for (let y = 8; y < 22; y++) for (let x = 138; x < 198; x++) { const q = Math.min(1, (30 - Math.abs(x - 168)) / 9) * Math.min(1, (22 - y) / 3); if (y < 19 || q > by(x, y)) R.pset(x, y, mz(R.pget(x, y), hex('#141a34'), 0.92 * clamp(q))); }
  // la periodista pregunta, y luego se vuelve a mirar la pantalla
  const vio = t > abajo; act(EL.periodista1CL, g.sentados.periodista[0], g.sentados.periodista[1], t, { dir: vio ? -1 : 1, sombra: false, sorpresa: vio, sonrisa: !vio, sostiene: vio ? false : [124, 126] });
  // Hawass: que no, que no, con el dedo; y luego, hacia abajo
  const [hx, hy] = g.sentados.hawass, wag = Math.sin((t - nunca) * 15), niega = t < porque - 0.12, dd = niega ? [188 + ri(wag * 4), 120 + ri(Math.abs(wag))] : null;
  const hawass = () => { const r = act(EL.hawassTeleCL, hx, hy, t, { dir: -1, sombra: false, habla: t < abajo + 0.45, enfado: niega && t > nunca - 0.1, sonrisa: t > abajo + 0.45, sostiene: t > P7 + 0.12 && niega ? dd : false }); if (t > P7 + 0.12 && niega) { const [mx, my] = r.mano, d = niega ? -1 : 1; for (let k = 2; k < 6; k++) { R.pset(mx - 1 + ri(niega ? wag * k * 0.3 : -k * 0.3), my + d * k, K); R.pset(mx + 1 + ri(niega ? wag * k * 0.3 : -k * 0.3), my + d * k, K); R.pset(mx + ri(niega ? wag * k * 0.3 : -k * 0.3), my + d * k, k < 5 ? hex('#d8a06a') : K); } } return r; };
  hawass(); T.oficinaDelante(R, t, O);
  if (niega) { R.recorte([178, 112, 195, 129]); hawass(); R.recorte(null); }
  else { const v = suave(lin(t, porque - 0.12, porque + 0.08)), gp = ri(Math.max(0, Math.sin((t - porque) * 9)) * 3), mx = ri(lerp(190, 178, v)), my = ri(lerp(122, 131, v)) + gp, M = hex('#3a4a78'), P = hex('#d8a06a'); for (const [e, q] of [[2, K], [1, M]]) for (let j = -e; j <= e; j++) for (let i = -e; i <= e; i++) if (Math.abs(i) + Math.abs(j) <= e) R.linea(200 + i, 130 + j, mx + 3 + i, my - 1 + j, q); R.linea(199, 129, mx + 4, my - 2, hex('#5a6ca4')); R.rect(mx - 3, my - 3, mx + 2, my + 3, K); R.rect(mx - 2, my + 3, mx + 1, my + 8, K); R.rect(mx - 2, my - 2, mx + 1, my + 2, P); R.rect(mx - 1, my + 3, mx, my + 7, P); R.pset(mx - 2, my - 2, hex('#f0c08c')); R.pset(mx - 1, my - 2, hex('#f0c08c')); }
  // y los peces, que se salen de la pantalla
  for (const [q, x0, y0, x1, y1, d, pal] of [[abajo + 0.05, 92, 92, -24, 66, -1, NARANJA], [abajo + 0.3, 232, 60, 344, 84, 1, ROSA]]) { const v = tramo(t, q, q + 1.5); if (v > 0 && v < 1) { const X = lerp(x0, x1, v), Y = lerp(y0, y1, v) + Math.sin(t * 7) * 2.4; pezG(X, Y, d, t, pal, { rx: 12 }); for (let k = 1; k < 4; k++) burb(X - d * (14 + k * 7), Y - 3 - k * 3 + Math.sin(t * 8 + k) * 2, k % 2 + 1); } }
};

// ── 8 ── el cojín de la prueba, vacío: Atom mira hasta debajo
const sube8 = b(28.95), asoma8 = b(29.5), alza8 = b(30.1), poli = b(30.62), cae8 = b(31.42);
const LIBROS = [[203, 157, 47, 12, '#a8302e'], [207, 145, 42, 12, '#2a5a9a'], [204, 133, 44, 12, '#2e7a4a'], [208, 121, 38, 12, '#8a5a2a']];
const libros8 = () => pieza('libros8', () => { for (const [x, y, w, h, c0] of LIBROS) { const c = hex(c0), l = mz(c, BL, 0.3), s = mz(c, K, 0.4), P2 = H('#a89878', '#d8ccac', '#f4ecd4'); R.rect(x, y, x + w, y + h, K); for (let j = 1; j < h; j++) for (let i = 1; i < w; i++) { const lomo = i < 8; R.pset(x + i, y + j, lomo ? (i === 1 ? l : i > 6 ? s : j === 3 || j === h - 3 ? C.oro : ton([s, c, l], 1.4 - j / h * 0.8, x + i, y + j)) : j === 1 ? l : j === h - 1 ? s : i > w - 2 ? s : P2[j % 2 ? 2 : hs(i >> 2, j, 41) > 0.4 ? 1 : 0]); } R.rect(x + 3, y + 5, x + 5, y + h - 5, C.oroL); } });
const p8 = (t) => {
  const O = { encuadre: 'tribunal', camara: 'cerca' }; T.sueno(R, t, O);
  // la esquina del cojín, que se levanta: cada columna sube y debajo queda el hueco, vacío
  const L0 = 19 * (suave(lin(t, alza8, alza8 + 0.35)) - lin(t, cae8, cae8 + 0.13) ** 2) + (t > alza8 + 0.35 && t < cae8 ? Math.sin(t * 13) * 0.7 : 0), B = R.buf;
  if (L0 > 0.4) for (let x = 142; x <= 215; x++) {
    const i = x - 160, L = ri(L0 * Math.pow(clamp((x - 142) / 66), 1.35)); if (L < 1) continue;
    const r = Math.pow(Math.max(0.02, 1.02 - Math.pow(Math.min(1, Math.abs(i) / 50.4), 3.2)), 1 / 2.1) * 13.9, top = Math.floor(92 - r) - 1, bot = i > 46 ? 113 : Math.ceil(92 + r) + 1;
    for (let y = top; y <= bot; y++) B[(y - L) * 320 + x] = B[y * 320 + x];
    for (let y = bot - L + 1; y <= bot; y++) { if (y > 106 && x > 203) { B[y * 320 + x] = B[y * 320 + Math.min(319, x + 14)]; continue; } if (x > 204) { B[y * 320 + x] = ton(H('#2a1a48', '#4a2a68', '#6a4484'), 1.2 + (vn(x / 6, y / 6, 42) - 0.5), x, y); continue; } B[y * 320 + x] = y > 103 ? hex(y > 105 ? '#dcc8bc' : '#a890a0') : ton(H('#140a26', '#24143e', '#3c2258'), (y - bot + L) / L * 1.6 - 0.3, x, y); }
  }
  sombra(226, 170, 24); pon(libros8());
  // Atom sube a los libros de un brinco, se asoma al hueco, levanta la esquina y mira debajo
  const v = tramo(t, sube8 - 0.42, sube8), x = v < 1 ? lerp(262, 230, v) : lerp(230, 225, suave(tramo(t, asoma8 - 0.2, asoma8))), y = v < 1 ? lerp(170, 121, suave(v)) : 121, alz = L0 > 1, chasco = t > cae8 + 0.1;
  atom(x, y, t, { s: 1.5, dir: -1, sombra: v >= 1, salto: v > 0 && v < 1 ? Math.sin(v * Math.PI) * 14 : chasco ? Math.abs(Math.sin((t - cae8) * 7)) * 2 : 0, pose: v < 1 || alz || chasco ? 'brazos' : 'sostiene', cara: chasco ? 'triste' : t > asoma8 ? 'sorpresa' : 'sonrisa' });
  salta(196, 102, t, cae8 + 0.12, 16, H('#f4ecd4', '#c8a8e0', '#8a68b0'), 5, { alto: 8, ancho: 60, dura: 0.7 });
  // lo único que había: una polilla
  { const u = tramo(t, poli, P9 + 0.4); if (u > 0) { const X = ri(lerp(190, 128, u) + Math.sin(t * 5) * 9), Y = ri(lerp(98, 40, u) + Math.sin(t * 8.3) * 4), ab = Math.sin(t * 34) > 0; const p = H('#f4e4c4', '#c8a47c', '#7a5a44'); for (const s of [-1, 1]) { const w = ab ? 6 : 3; for (let i = 1; i <= w; i++) for (let j = -4 + (i >> 1); j <= 3 - (i >> 1); j++) R.pset(X + s * i, Y + j, i === w || j === -4 + (i >> 1) || j === 3 - (i >> 1) ? K : j < 0 ? p[0] : i === 2 ? p[2] : p[1]); R.pset(X + s, Y - 6, K); } R.rect(X, Y - 4, X, Y + 4, K); brillo(X, Y, 12, hex('#fff0c0'), 0.24); } }
  T.suenoDelante(R, t, O); T.sueno_(R, t, 0.85);
};

// ── 9 ── la placa con su nombre, que solo es de luz
const nombre = b(33.05), entera = b(34.1), choca = b(36.45), deshecha = b(37.75);
const CR = H('#6a1e18', '#a8341e', '#dc5c34', '#f88a58', '#ffc090');
const cangrejo = (x, y, t, o = {}) => { x = ri(x); y = ri(y); const an = o.anda ? 1 : 0, al = o.alza ?? 0, by0 = y - 9 + (an ? ri(Math.abs(Math.sin(t * 11))) : ri(-al * 1.5));
  for (let i = -17; i <= 17; i++) for (let j = -1; j <= 1; j++) if (Math.abs(i) < 17 - Math.abs(j) * 4) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42));
  const tr = (x0, y0, x1, y1, q) => { for (const [m, n] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) R.linea(x0 + m, y0 + n, x1 + m, y1 + n, K); R.linea(x0, y0, x1, y1, q); };
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const f = an ? Math.sin(t * 16 + k * 2.1 + (s > 0 ? 1.5 : 0)) : 0, rx = x + s * (13 + k * 2.6), ry = by0 - 1 + k * 1.5 - Math.max(0, f) * 2; tr(x + s * (8 + k), by0 + 3 + k * 0.6, rx, ry + 1, CR[1]); tr(rx, ry + 1, x + s * (15 + k * 2.4) + f * 2, y - 1 + (k === 2 ? 0 : 1) - Math.max(0, f) * 2, CR[2]); }
  for (const s of [-1, 1]) { const cx = x + s * (17 - al * 1.5), cy = by0 - 5 - al * 9, ab = 0.35 + 0.35 * Math.abs(Math.sin(t * (al > 0.1 ? 9 : 5) + s)); tr(x + s * 9, by0 - 1, x + s * 15, by0 - 1 - al * 3, CR[1]); tr(x + s * 15, by0 - 1 - al * 3, cx, cy + 3, CR[2]); R.disco(cx + 0.5, cy + 0.5, 5.6, K); R.disco(cx + 0.5, cy + 0.5, 4.6, (X, Y) => { const i = X - cx, j = Y - cy; return j < 1 && Math.abs(Math.atan2(i - s * 1, -(j - 1))) < ab ? (Math.abs(Math.atan2(i - s * 1, -(j - 1))) > ab - 0.3 ? K : R.pget(x, y - 40)) : ton(CR, 2.5 - (i * 0.5 + j) * 0.32, X, Y); }); }
  for (const s of [-1, 1]) { tr(x + s * 4, by0 - 5, x + s * 5, by0 - 9, CR[2]); }
  R.poligono([[x - 12, by0 - 1], [x - 8, by0 - 7], [x + 8, by0 - 7], [x + 12, by0 - 1], [x + 9, by0 + 6], [x - 9, by0 + 6]], K);
  R.poligono([[x - 11, by0 - 1], [x - 7, by0 - 6], [x + 7, by0 - 6], [x + 11, by0 - 1], [x + 8, by0 + 5], [x - 8, by0 + 5]], (X, Y) => ton(CR, 2.4 - (Y - by0) * 0.3 - (X - x) * 0.03 + (hs(X, Y, 71) > 0.93 ? 1 : 0), X, Y));
  R.linea(x - 5, by0 - 5, x + 3, by0 - 5, CR[4]); for (let i = -2; i <= 2; i++) R.pset(x + i, by0 + 2 + (al > 0.2 && Math.abs(i) < 2 ? 0 : Math.abs(i) > 1 ? -1 : 0) + (al > 0.2 ? 0 : 0), K);
  for (const s of [-1, 1]) { R.disco(x + s * 5 + 0.5, by0 - 10.5, 2.8, K); R.disco(x + s * 5 + 0.5, by0 - 10.5, 1.9, BL); R.pset(x + s * 5 + (al > 0.2 ? 0 : -1), by0 - 11 - (al > 0.2 ? 1 : 0), K); R.pset(x + s * 5 + (al > 0.2 ? 0 : -1), by0 - 10 - (al > 0.2 ? 1 : 0), K); } };
const placa = () => pieza('placa', () => {
  // la placa redondeada, el cartucho con su nudo y, dentro, la corona, el ave, el loto y el agua (dibujos sueltos, ni una letra)
  const g = (f) => { for (let y = 108; y <= 160; y++) for (let x = 136; x <= 184; x++) { const c = f(x, y); if (c) R.pset(x, y, c); } };
  const den = (x, y, m) => { const i = Math.abs(x - 160), w = 21 - m; if (i > w || y > 159 - m) return false; return y > 126 + m * 0.4 || Math.hypot(i / w, (y - 126) / (17 - m)) < 1; };
  g((x, y) => (den(x, y, 0) ? (den(x, y, 1.6) ? (den(x, y, 3) ? hex(vn(x / 5, y / 4, 51) > 0.5 ? '#e8b850' : '#d8a040') : hex('#a8741e')) : hex('#fff6c0')) : 0));
  const el = (x, y, m) => Math.pow(Math.abs(x - 160) / (11 - m), 4) + Math.pow(Math.abs(y - 134) / (19 - m), 4) < 1; g((x, y) => (el(x, y, 0) ? (el(x, y, 1.6) ? (el(x, y, 2.6) ? hex('#fff0b0') : hex('#8a5a1c')) : hex('#fffbe0')) : 0)); R.rect(149, 154, 171, 156, hex('#fffbe0')); R.rect(149, 156, 171, 156, hex('#8a5a1c'));
  const n = hex('#7a4a18'); for (const [d, x, y] of [[['#...#...#', '##..#..##', '#########', '#########', '.#######.'], 156, 119], [['.##.....', '####....', '.######.', '..######', '...###..', '...#.#..'], 156, 127], [['#..#..#', '##.#.##', '.#####.', '...#...', '...#...'], 157, 136], [['.#...#...', '#.#.#.#.#', '...#...#.'], 156, 143], [['.#...#...', '#.#.#.#.#', '...#...#.'], 156, 147]]) d.forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] === '#') R.pset(x + i, y + j, n); });
});
const p9 = (t) => {
  const ren = 0.12 + 0.7 * suave(tramo(t, P9, b(33.4))) - 0.55 * suave(tramo(t, choca, deshecha + 0.3)), O = { encuadre: 'mar', camara: 'cerca', rendija: ren, cangrejo: false }; T.puerta(R, t, O);
  // la luz que sube por la junta, de abajo arriba
  { const u = tramo(t, P9 + 0.1, nombre + 0.25); if (u > 0 && u < 1) { const y = lerp(146, 14, u); brillo(160, y, 15, C.oroL, 0.75); chispa(160, y, 6, C.oroL); } }
  // la placa se dibuja en puntos de luz de abajo arriba; cuando el cangrejo la atraviesa, se va en motas
  const hace = tramo(t, nombre, entera), se = tramo(t, choca, deshecha), l = placa(), lat = 0.8 + 0.12 * Math.sin(t * 4);
  if (hace > 0 && se < 1) { brillo(160, 136, 40, C.oroL, 0.4 * hace * (1 - se)); pon(l, 0, Math.sin(t * 1.8) * 1.2 - 2, (c, x, y) => { const q = (160 - y) / 52, f = hs(x, y, 52); if (q > hace * 1.15 + (f - 0.5) * 0.12) return 0; if (se > 0 && f < se * 1.5 - Math.hypot(x - 160, (y - 142) * 0.7) / 60) return 0; return mz(R.pget(x, y), c, q > hace * 1.15 - 0.08 ? 1 : lat); }); }
  if (hace > 0 && hace < 1) for (let k = 0; k < 9; k++) chispa(140 + hs(k, Math.floor(t * 9), 53) * 40, 160 - 52 * hace * 1.1 + (hs(k, Math.floor(t * 9), 54) - 0.5) * 6, 1 + k % 2, C.oroL);
  if (se > 0) for (let k = 0; k < 70; k++) { const q = (t - choca - hs(k, 1, 55) * 0.8) / 1.7; if (q <= 0 || q >= 1) continue; const X = 140 + hs(k, 2, 55) * 40 + Math.sin(t * 2 + k) * 5 + (hs(k, 3, 55) - 0.5) * 60 * q, Y = 112 + hs(k, 4, 55) * 46 - q * (30 + hs(k, 5, 55) * 60), c = mz(C.oroL, R.pget(ri(X), ri(Y)), q); R.pset(ri(X), ri(Y), c); if (k % 3 === 0) { R.pset(ri(X) + 1, ri(Y), c); R.pset(ri(X), ri(Y) + 1, c); } }
  // el pez que viene a mirarla, y se asusta
  { const v = suave(tramo(t, b(34.2), b(35.2))), h = tramo(t, choca + 0.05, choca + 1); if (v > 0 && h < 1) pezG(h > 0 ? lerp(112, -30, h) : lerp(-20, 112, v), 132 + Math.sin(t * 2.4) * 3 - h * 24, h > 0 ? -1 : 1, t, AZUL, { rx: 11 }); }
  // el cangrejo cruza, la atraviesa, se para donde estaba y levanta las pinzas: nada
  const w = t < b(37) ? lerp(300, 166, tramo(t, b(35.05), b(37))) : lerp(166, 150, tramo(t, b(38.35), b(38.9))), para = t > b(37) && t < b(38.35);
  if (t > b(35.05)) cangrejo(w, 171, t, { anda: !para, alza: para ? Math.abs(Math.sin((t - b(37)) * 5.4)) : 0 });
  T.puertaDelante(R, t, O); T.sueno_(R, t, 0.6);
};

// ── 10 ── ella sigue ahí: deja el muro, se sienta y contesta
const llama = b(39.15), baja10 = b(39.95), senta10 = b(40.8), micro = b(41), habla10 = b(42.1);
const p10 = (t) => {
  const O = { encuadre: 'entrevista', camara: 'general' }, g = T.templo(R, t, O);
  // un excavador con su espuerta, al pie del muro
  { const x = lerp(312, 284, lin(t, P10 - 0.4, b(41.6))), q = act(EL.excavador1CL, x, 143, t, { dir: -1, anda: t < b(41.6), sostiene: [x - 4, 133] }), [mx, my] = q.mano; R.poligono([[mx - 7, my - 3], [mx + 5, my - 3], [mx + 3, my + 4], [mx - 5, my + 4]], K); R.poligono([[mx - 6, my - 2], [mx + 4, my - 2], [mx + 2, my + 3], [mx - 4, my + 3]], hex('#b88050')); R.rect(mx - 5, my - 4, mx + 3, my - 3, hex('#e8c890')); }
  // Kathleen: cepilla el muro, oye que la llaman, baja y se sienta
  const v = suave(tramo(t, baja10, senta10)), sentada = v >= 1, x = lerp(204, g.sentados[1][0], v), y = lerp(144, g.sentados[1][1], v) - (v > 0.8 && v < 1 ? Math.sin((v - 0.8) / 0.2 * 3.14) * 4 : 0), cep = t < llama + 0.2;
  const gesto = t > habla10 + 0.35 && t < habla10 + 1.1;
  const kk = act(EL.kathleenHoyCL, x, y, t, { dir: cep ? 1 : -1, anda: v > 0 && v < 1, sombra: !sentada, sostiene: cep ? [222, 131 + ri(Math.sin(t * 13) * 3)] : gesto ? false : sentada ? [176, 147] : [x - 1, y - 8], dedo: sentada && gesto, habla: t > habla10, sonrisa: t > llama + 0.2 && t < habla10 });
  if (!gesto) T.c_gagCL(R, kk.mano[0], kk.mano[1], t, { pieza: 'brocha', dir: cep ? 1 : -1, barre: cep, ang: cep ? -0.1 : 0.7 }); if (cep) for (let k = 0; k < 3; k++) salta(232, 132, t, P10 - 0.4 + k * 0.42, 9, H('#ffe0b0', '#e8a878', '#c87a58'), k, { alto: 4, ancho: 22, dura: 0.6 });
  // el entrevistador: la llama con la mano, le acerca el micrófono y asiente
  const mic = suave(tramo(t, micro - 0.1, micro + 0.4)), pp = act(EL.periodista2CL, g.sentados[0][0], g.sentados[0][1], t, { dir: 1, sombra: false, brazos: false, dedo: t < baja10 + 0.1 && t > llama - 0.35, habla: t > llama - 0.35 && t < habla10 - 0.2, sonrisa: t > habla10, sostiene: t > baja10 + 0.1 ? [lerp(134, 146, mic), lerp(152, 145, mic)] : false });
  T.temploDelante(R, t, O);
  if (t > baja10 + 0.1) T.c_gagCL(R, pp.mano[0] + 1, pp.mano[1], t, { pieza: 'microfono', dir: 1, ang: lerp(0.1, 0.8, mic) });
  // el camarógrafo, detrás de su cámara
  act(EL.camarografo ?? EL.tecnicoEgipcio, 268, 172, t, { dir: -1, sostiene: [262, 158 + ri(Math.sin(t * 2))] });
};

// ── 11 ── se miran
const para11 = b(46.95), mira11 = b(47.3), aparece = b(47.2), mano11 = b(48.6);
const p11 = (t) => {
  const O = { encuadre: 'entrevista', camara: 'cerca', limpia: lerp(0.3, 0.98, tramo(t, P11, para11)) }; T.templo(R, t, O);
  const u = suave(tramo(t, aparece, aparece + 0.95)), cx = 207, cy = 60;
  // el sueño, solo alrededor de ella: un cerco violeta que respira y, dentro, luz de oro
  if (u > 0) for (let y = 16; y < 84; y++) for (let x = cx - 58; x <= cx + 58; x++) { const d = Math.hypot((x - cx) / 50, (y - cy) / 40) + (vn(x / 14 + t * 0.25, y / 12 - t * 0.2, 60) - 0.5) * 0.24, q = by(x, y); if (d > 1 || (y > 74 - (x - 200) * 0.28 && x > 176)) continue; const f = Math.pow(1 - d, 0.9) * u; if (f * 1.25 > q) R.pset(x, y, mz(R.pget(x, y), d < 0.3 ? hex('#fff0c0') : d < 0.5 ? hex('#f0c8e0') : d < 0.74 ? hex('#a884e0') : hex('#7454c0'), 0.34 + 0.3 * (1 - d))); }
  // Kathleen cepilla la piedra; se para, da un paso atrás y levanta la vista
  const atras = suave(tramo(t, mira11, mira11 + 0.5)), cep = t < para11, x = 67 - atras * 9, baja = suave(tramo(t, para11, para11 + 0.35));
  sombra(x + 7, 168, 8); const kk = cabeceo(() => R.actor(EL.kathleenHoyCL, ri(x), 168, t, { dir: 1, anda: atras > 0 && atras < 1, sostiene: [ri(x) + 21, cep ? 156 + ri(Math.sin(t * 10) * 2) : lerp(156, 164, baja)], sorpresa: t > mira11 && t < b(48.45), sonrisa: t > b(48.9) }), x, 168, 1, t > mira11 ? 1 : cep ? -1 : 0);
  T.c_gagCL(R, kk.mano[0], kk.mano[1], t, { pieza: 'brocha', dir: 1, barre: cep, ang: lerp(-0.05, 0.9, baja) });
  if (cep) for (let k = 0; k < 8; k++) salta(104, 156, t, P11 - 0.3 + k * 0.45, 9, H('#ffe0b0', '#e8a878', '#c87a58'), k, { alto: 5, ancho: 34, dura: 0.7 });
  // Cleopatra, en lo alto del muro
  if (u > 0) { const g = () => cabeceo(() => R.actor(EL.cleopatraCL, 200, 74, t, { dir: -1, sostiene: t > mano11 ? [193, lerp(67, 62, suave(lin(t, mano11, mano11 + 0.6)))] : false }), 200, 74, -1, -1); if (u >= 1) g(); else retoca(g, (n, q, X, Y) => (by(X, Y) < u ? mz(q, n, 0.4 + 0.6 * u) : q)); }
  // las motas que bajan despacio de una a otra
  if (u > 0) { for (let k = 0; k < 26; k++) { const q = (t * 0.24 + hs(k, 1, 61)) % 1, r = 24 + hs(k, 2, 61) * 18, z = hs(k, 3, 61) * 6.283 + t * 0.3, X = cx + Math.cos(z) * r, Y = cy + Math.sin(z) * r * 0.78; if (Y < 76 && Math.sin(t * 2.4 + k * 2) > -0.2 && hs(k, 4, 61) < u) { R.pset(ri(X), ri(Y), k % 3 ? C.oro : C.oroL); if (k % 5 === 0) chispa(X, Y, 2, C.oroL); } }
    for (let k = 0; k < 22; k++) { const q = (t - aparece - 0.35 - k * 0.085) / 1.9; if (q <= 0 || q >= 1) continue; const e = suave(q), X = lerp(192, 80, e) + Math.sin(q * 8 + k) * 4, Y = lerp(62, 140, e) - Math.sin(q * 3.14) * 16; R.pset(ri(X), ri(Y), k % 2 ? C.oroL : C.oro); if (k % 3 === 0) { R.pset(ri(X) + 1, ri(Y), C.oro); R.pset(ri(X), ri(Y) + 1, C.oro); } if (k % 7 === 0) chispa(X, Y, 2, C.oroL); } }
  T.temploDelante(R, t, O);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], {
  año: (t) => (t < P4 ? 2025 : t < P5 ? -30 : t < P6 ? null : t < P8 ? 2026 : t < P10 ? null : 2026),
  efectos: [[agacha, 'burbujas'], [no1, 'boing'],
    [a(4.9), 'papel'], [cae2, 'whoosh'], [toca2, 'golpecito'],
    [a(10.55), 'toc'], [pilla1, 'aviso'], [pilla2, 'pop'],
    [posa4, 'campana'], [cierra4 - 0.7, 'puerta'], [cierra4, 'boom'],
    [abre5, 'puerta'], [a(19.2), 'pasos'],
    [empuja, 'carro'], [calza, 'golpecito'], [agarra, 'cerrojo'],
    [porque, 'ola'], [abajo + 0.1, 'burbujas'],
    [sube8, 'toc'], [cae8 + 0.12, 'golpecito'],
    [nombre, 'brillo'], [choca, 'whoosh'],
    [P10 + 0.2, 'pajaros'],
    [P11 + 0.3, 'viento'], [aparece + 0.3, 'campana']] });
''')
