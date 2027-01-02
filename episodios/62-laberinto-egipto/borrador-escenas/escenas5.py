E = {}

# las piezas que usan las dos escenas (utilidades, sombras, lascas de piedra blanca)
PIEZAS = r'''
// ── utilidades ──
const cl = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), li = (t, p, q) => cl((t - p) / Math.max(1e-6, q - p)), su = (u) => { u = cl(u); return u * u * (3 - 2 * u); }, bi = Math.round;
const az = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (p, q, k) => (0xff000000 | (bi(((p >> 16) & 255) * (1 - k) + ((q >> 16) & 255) * k) << 16) | (bi(((p >> 8) & 255) * (1 - k) + ((q >> 8) & 255) * k) << 8) | bi((p & 255) * (1 - k) + (q & 255) * k)) >>> 0;
const ramas = (...c) => c.map((x) => hex(x)), K = hex('#1c1420'), BL = hex('#ffffff');
const BLANCA = ramas('#7c6c66', '#b4a692', '#dcd0ba', '#f4ecd8', '#fffcf2'), MAD = ramas('#4a2e1c', '#8a5a34', '#c08a54', '#ecc48c');
const habla = (t, v = 7, f = 0) => Math.sin(t * v + f) > 0;
// la sombra tramada, pegada a los pies
const sombra = (x, y, w, f = 0.5, c = K) => { for (let j = -1; j <= 2; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + ((j - 0.4) / 2.2) ** 2 < 1 && dit(bi(x + i), bi(y + j)) < f + 0.25) R.pset(bi(x + i), bi(y + j), mez(R.pget(bi(x + i), bi(y + j)), c, 0.55)); };
// un personaje con su sombra
const act = (k, x, s, t, o = {}) => { if (!o.sinSombra) sombra(x + 7, s, o.salto ? 6 : 9, o.salto ? 0.25 : 0.5); return R.actor(EL[k], bi(x), bi(s), t, o); };
// un paseo por puntos [instante, x]: dónde está, si anda y hacia dónde
const paseo = (t, P) => { if (t <= P[0][0]) return { x: P[0][1], anda: false, dir: 0 }; for (let k = 1; k < P.length; k++) if (t < P[k][0]) { const [t0, x0] = P[k - 1], [t1, x1] = P[k]; return { x: lerp(x0, x1, (t - t0) / (t1 - t0)), anda: x0 !== x1, dir: Math.sign(x1 - x0) }; } return { x: P[P.length - 1][1], anda: false, dir: 0 }; };
// saltitos de alegría: alto h, uno cada p segundos, desde t0
const brinca = (t, t0, t1, h = 4, p = 0.36) => (t < t0 || t > t1 ? 0 : bi(Math.abs(Math.sin((t - t0) / p * Math.PI)) * h));
// una lasca de piedra blanca de largo s, girada an: cara al sol, cara en sombra y filo oscuro
const lasca = (x, y, s, an, borde = K) => {
  if (s < 2.4) { R.pset(bi(x), bi(y), BL); R.pset(bi(x) + 1, bi(y), BLANCA[3]); R.pset(bi(x), bi(y) + 1, BLANCA[1]); R.pset(bi(x) + 1, bi(y) + 1, BLANCA[0]); return; }
  const c = Math.cos(an), q = Math.sin(an), G = (k) => [[-0.62, 0.06], [-0.1, -0.4], [0.66, -0.12], [0.2, 0.38]].map(([u, v]) => [x + (u * c - v * q) * k, y + (u * q + v * c) * k]);
  R.poligono(G(s + 2.4), borde); R.poligono(G(s), (i, j) => ((i - x) * -q + (j - y) * c > 0.08 * s ? BLANCA[1] : BLANCA[4]));
};
// una nubecita de polvo que se abre (u 0–1)
const polvo = (x, y, u, r, C = ramas('#c8a878', '#ecd4a4', '#fff2d4')) => { if (u <= 0 || u >= 1) return; const k = r * (0.35 + u * 0.75); for (let j = -bi(k * 0.7); j <= k * 0.45; j++) for (let i = -bi(k); i <= k; i++) { const d = (i * i) / (k * k) + (j * j) / (k * k * 0.5); if (d < 1 && dit(bi(x + i), bi(y + j)) > u * 0.95 + d * 0.25) R.pset(bi(x + i), bi(y + j - u * 3), C[cl(bi(1 - j / k * 1.4), 0, 2)]); } };
// un brillo en cruz
const brillo = (x, y, r = 2, c = BL) => { x = bi(x); y = bi(y); R.pset(x, y, BL); for (let q = 1; q <= r; q++) for (const [i, j] of [[q, 0], [-q, 0], [0, q], [0, -q]]) R.pset(x + i, y + j, q === 1 ? BL : c); };
'''

E['lb-petrie'] = ('Petrie y las piedritas', '''// LB-PETRIE (frases 10 y 11), cartela «1888». Nueve planos:
// 1. (sin año) el mapa viejo: Atom, subido al trapo como si patinara, borra el laberinto en zigzag mientras la vela se consume; se vuelve y
//    ve el hueco vacío;  2. (1888) la caravana llega a Hawara; con «1888» Petrie se para y señala la cima, y el muchacho salta;
// 3. (1888) Petrie sube la loma y mira con el catalejo: lomas con paredes de ladrillo; lo baja, desilusionado;  4. (recuerdo, sin año) los dos
//    alemanes, en sepia, señalan las paredes y el plano; Petrie entra en color, mira el plano y dice que no con la cabeza;
// 5. (1888) toca a la vez las dos paredes del cuartito, saca la olla y la huele; los obreros se miran: «unusual»;  6. (1888) pasa de largo ante
//    la estatuilla dorada, un obrero tira una cesta de tiestos al montón y Petrie recoge uno;  7. (1888) baja a la zanja, pica tres veces y con
//    «little stones» se le viene encima la lluvia de piedritas; levanta una;  8. (1888) la capa cortada, igual de alta que Petrie (la tabla del
//    muchacho le toca el sombrero), y los jalones con banderín que se plantan hasta el horizonte;  9. (1888) enseña la astilla a las visitas,
//    que golpean la alfombra con el bastón y se ríen.''', r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const a = (s) => en('petrie', (s - 1.5) / 23.592), b = (s) => en('piedritas', (s - 25.492) / 23.77);
const P2 = a(4.84), P3 = a(10.45), P4 = a(16.3), P5 = a(22.25), P6 = b(28.95), P7 = b(35.2), P8 = b(40.93), P9 = b(45.28);
''' + PIEZAS + r'''
// ── 1 · el mapa viejo: Atom patina sobre el trapo y borra el laberinto ──
const b0 = a(1.95), b1 = a(4.2);
const p1 = (t) => {
  const u = li(t, b0, b1), O = (v) => ({ encuadre: 'viejo', borra: v, siglos: su(li(t, 1.2, 4.7)) });
  const g = T.mapa(R, t, O(u)); let [x, y] = g.trapo, dir = 1;
  if (t < b0) { const e = su(li(t, 1.1, b0)); x = lerp(286, 212, e); y = lerp(146, 133, e); dir = -1; }
  else if (t > b1) { const e = 1 - (1 - li(t, b1, b1 + 0.35)) ** 2; x = 196 + e * 34; y = 85 + e * 9; }
  else dir = [-1, 1, -1, 1, -1, 1][[131, 118, 113, 101, 95, 85].findIndex((v) => y >= v)] ?? 1;
  const fin = t > b1 + 0.22;
  T.m_trapo(R, x, y, t); for (let q = 1; q < 5 && t < b1 + 0.2; q++) { const X = bi(x - dir * (17 + q * 4)); R.rect(Math.min(X, X - dir * 3), bi(y - 6 + q * 3), Math.max(X, X - dir * 3), bi(y - 6 + q * 3), hex('#fff2d0')); }
  T.AT.atom(R, bi(x) - dir * 2, bi(y) - 1, t, { pose: fin ? 'quieto' : 'brazos', dir: fin ? -1 : dir, cara: fin ? 'sorpresa' : 'sonrisa' });
  if (fin && t > b1 + 0.3) for (const [i, j] of [[-12, -21], [-14, -15], [11, -22], [13, -16]]) { R.rect(bi(x) - 2 + i, bi(y) - 1 + j, bi(x) - 1 + i, bi(y) + j, K); }
};

// ── 2 · la caravana llega ──
const para = a(8.98);
// el papel doblado que lleva Petrie, con su cruz roja
const papel = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 5, y - 8, x + 5, y, K); R.rect(x - 4, y - 7, x + 4, y - 1, hex('#f4e6bc')); R.linea(x, y - 7, x, y - 1, hex('#d0b880')); R.linea(x - 3, y - 5, x - 1, y - 3, hex('#8a6a44')); R.linea(x + 1, y - 5, x + 3, y - 3, hex('#c8342c')); R.linea(x + 3, y - 5, x + 1, y - 3, hex('#c8342c')); };
const p2 = (t) => {
  const q = lerp(90, 196, li(t, P2 - 0.2, para)), anda = t < para, O = { encuadre: 'llegada', x: q, anda }; T.hawara(R, t, O);
  const X = q + 50, mira = t > para + 0.15, m = act('petrieLB', X, 160, t, { dir: mira ? -1 : 1, anda, sostiene: anda ? true : undefined, dedo: mira, sonrisa: mira, habla: mira && habla(t) }).mano;
  if (anda) papel(m[0] + 4, m[1] + 2);
  // el obrero que lleva el ramal, y el muchacho: con «Hawara» sale corriendo hacia la pirámide y salta
  act('obrero1LB', q - 15, 169, t, { dir: 1, anda, sonrisa: t > para + 0.5, brazos: t > para + 0.7 && t < para + 1.2 });
  const c = a(8.05), w = paseo(t, [[P2 - 0.2, 178], [c, 258], [c + 0.6, 287]]), llega = t > c + 0.6; act('muchachoLB', w.x, 168, t, { dir: llega ? -1 : 1, anda: w.anda, brazos: llega, sonrisa: llega, salto: brinca(t, c + 0.65, 11, 6, 0.38) });
  if (w.anda && t > c) polvo(w.x - 2, 168, (t * 4) % 1, 6);
  T.hawaraDelante(R, t, O);
};

// ── 3 · las lomas, desde lo alto de una ──
const baul = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 8, y - 11, x + 8, y, K); for (let j = 1; j < 11; j++) for (let i = -7; i <= 7; i++) R.pset(x + i, y - j, j === 10 ? MAD[3] : j === 7 ? MAD[0] : Math.abs(i) === 5 ? hex('#e0b040') : az(i >> 2, j, 3) > 0.7 ? MAD[2] : MAD[1]); R.rect(x - 1, y - 8, x + 1, y - 5, hex('#f0c860')); };
const catalejo = ([mx, my], d) => { for (let i = -5; i <= 11; i++) { const r = i < 1 ? 1 : i < 6 ? 2 : 3; for (let j = -r; j <= r; j++) R.pset(mx + i * d, my - 1 + j, Math.abs(j) === r || i === 11 || i === -5 ? K : i === 5 || i === 10 || i === 0 ? hex('#fff0a8') : j < 0 ? hex('#f0c860') : hex('#b07c28')); } };
const sube0 = a(10.3), arriba = a(12.75), saca = a(12.98), baja = a(15.1), suelta = a(14.5);
const p3 = (t) => {
  const O = { encuadre: 'lomas' }, g = T.hawara(R, t, O), u = li(t, sube0, arriba), [x, s] = g.sube(u), ve = t > saca && t < baja;
  // el obrero sube detrás con el baúl en la cabeza y lo planta en la arena
  const v = 0.5 * li(t, a(12.1), suelta - 0.25), [ox, os] = g.sube(v), deja = t > suelta;
  if (t > a(12.1)) { if (deja) { sombra(ox + 25, os + 3, 10); baul(ox + 25, os + 3); polvo(ox + 25, os + 3, li(t, suelta, suelta + 0.6), 13); }
    const m = act('obrero1LB', ox, os, t, { dir: deja ? 1 : -1, anda: t < suelta - 0.25, brazos: !deja, triste: t > baja, sonrisa: deja && t < baja }); if (!deja) baul(ox + 7, m[1] ?? os - 27 - bi(li(t, suelta - 0.25, suelta) * -4)); }
  if (u > 0 && u < 1) polvo(x + 12, s, (t * 3) % 1, 5);
  const dx = ve ? bi(Math.sin((t - saca) * 1.9) * 1.4) : 0, m = act('petrieLB', x, s, t, { dir: u < 1 ? -1 : 1, anda: u < 1, sostiene: ve ? [x + 20, s - 15 + dx] : t > baja ? [x + 16, s - 8] : undefined, sonrisa: ve && t < a(13.9), triste: t > baja, habla: t > baja && habla(t, 6) }).mano;
  if (ve) catalejo([m[0] + 1, m[1] - 3], 1); else if (t > baja) catalejo([m[0], m[1] + 3], 1);
  if (ve && Math.sin(t * 5) > 0.5) brillo(m[0] + 13, m[1] - 5, 2, hex('#fff0a8'));
  T.hawaraDelante(R, t, O);
};

// ── 4 · los alemanes, de recuerdo, y Petrie que no se lo cree ──
const senala = a(18.06), cuartos = a(19.28), pero = a(20.84), niega = a(21.3);
const COLOR = R.nuevo();
const p4 = (t) => {
  const O = { encuadre: 'lomas', camara: 'cerca', sepia: 1 }; T.hawara(R, t, O);
  const pared = t > senala && t < cuartos, plano = t >= cuartos && t < pero, uy = t > pero + 0.35;
  act('aleman1LB', 137, 145, t, { dir: pared ? -1 : 1, dedo: pared, sostiene: plano || t < senala - 0.5 ? [150, 143] : undefined, sonrisa: !uy, sorpresa: uy, habla: !uy && habla(t, 8), salto: brinca(t, cuartos + 0.2, pero, 3, 0.4), sinSombra: true });
  act('aleman2LB', 175, 145, t, { dir: pared ? 1 : -1, dedo: pared && t > senala + 0.35, brazos: plano && t > cuartos + 0.35, sonrisa: !uy, sorpresa: uy, habla: !uy && !pared && habla(t, 7, 2), salto: brinca(t, cuartos + 0.4, pero, 3, 0.4), sinSombra: true });
  // Petrie entra en el recuerdo y trae consigo el color de 1888: un corro de luz de verdad a su alrededor; mira el plano y dice que no
  const w = paseo(t, [[a(18.7), -18], [a(20.9), 98]]), no = t > niega, cx = bi(w.x) + 7, hay = cx > -30;
  if (hay) { T.hawaraDelante(R, t, { ...O, sepia: 0 }); COLOR.set(R.buf); }
  T.hawaraDelante(R, t, O);
  if (hay) { const B = R.buf, rr = 42 + Math.sin(t * 2.2) * 1.5; for (let y = 108; y < 180; y++) for (let x = Math.max(0, cx - 45); x < Math.min(320, cx + 46); x++) if (1 - Math.hypot(x - cx, (y - 157) * 1.05) / rr > dit(x, y) * 0.3) B[y * 320 + x] = COLOR[y * 320 + x]; } act('petrieLB', w.x, 171, t, { dir: no ? (Math.floor((t - niega) / 0.17) % 2 ? -1 : 1) : 1, anda: w.anda, enfado: t > pero, dedo: no, quieto: no });
};

// ── 5 · el cuartito: toca las dos paredes, saca la olla y la huele ──
const toca = a(22.45), agacha = a(24.55), saco = a(25.05), huele = b(25.95), raro = b(26.33), alza5 = b(27.85);
const vaho = (x, y, t) => { for (let q = 0; q < 5; q++) { const f = (t * 0.9 + q / 5) % 1; const X = bi(x + Math.sin(f * 6 + q) * 2), Y = bi(y - f * 9); R.pset(X, Y, hex('#fff6e0')); if (f < 0.6) R.pset(X + 1, Y, hex('#f0d8b0')); } };
const p5 = (t) => {
  const O = { encuadre: 'cuartito', olla: t < agacha ? 0 : 0.49 * su(li(t, agacha, saco)) + (t >= saco ? 0.4 : 0) }; T.hawara(R, t, O);
  // toca una pared y otra: un pasito y un golpe de polvo en cada una; luego las dos a la vez
  const dx = t < agacha - 0.3 ? bi(Math.sin((t - toca) * 5.2) * 1.4) : 0, nariz = t > huele && t < alza5, al = su(li(t, alza5, alza5 + 0.25));
  const m = act('petrieLB', 153 + dx, 158, t, { dir: 1, brazos: t < agacha - 0.25, sostiene: t < agacha - 0.25 ? undefined : t < saco ? [172, 160] : nariz ? [169, 145] : t >= alza5 ? [169, bi(lerp(145, 136, al))] : [170, 150], sonrisa: t > toca, habla: t > toca + 0.5 && t < agacha - 0.3 && habla(t), quieto: t < agacha - 0.25, salto: brinca(t, alza5 + 0.2, alza5 + 0.9, 3, 0.35) }).mano;
  if (t > toca && t < agacha - 0.3) for (const [k, X] of [[0, 150], [1, 171]]) polvo(X, 141, li((t - toca + k * 0.6) % 1.2, 0, 0.7), 5);
  if (t >= saco) { T.g_enMano(R, 'olla', m[0] + 5, m[1] + (nariz ? 5 : 3), t); if (nariz) vaho(m[0] + 4, m[1] - 8, t); if (t > alza5 + 0.15) brillo(m[0] + 9, m[1] - 9, 2 + (Math.floor(t * 6) & 1), hex('#fff0a8')); }
  T.hawaraDelante(R, t, O);
  // los dos obreros, delante de la casita: se quedan mirando, se miran entre ellos y se encogen de hombros
  const w = paseo(t, [[P5 - 0.2, 66], [a(23.7), 104]]), se = t > raro, enc = t > raro + 0.55 && t < raro + 1.15;
  const c = act('obrero1LB', w.x, 175, t, { dir: 1, anda: w.anda, sostiene: enc ? undefined : true, brazos: enc, sorpresa: se && !enc }).mano; if (!enc) T.g_enMano(R, 'cesta', c[0] + 3, c[1] + 4, t, { lleno: 'arena' });
  act('obrero2LB', 214, 174, t, { dir: -1, sorpresa: t > huele && !(t > raro + 0.7), brazos: t > raro + 0.85 && t < raro + 1.45, habla: se && habla(t, 8), dedo: t > agacha && t < saco + 0.3 });
};

// ── 6 · la estatuilla de oro, no; el tiesto de la basura, sí ──
const ofrece = b(29.29), pasa = b(30.35), tira = b(32.6), coge = b(33.25), alto6 = b(33.6);
// el tiesto que vale más que el oro: de barro rojo, con su banda pintada y un resplandor detrás cuando lo levanta (u 0–1)
const tesoro = (x, y, t, u) => {
  if (u > 0) for (let j = -15; j <= 15; j++) for (let i = -15; i <= 15; i++) { const d = Math.hypot(i, j), ray = Math.cos(Math.atan2(j, i) * 8 + t * 2.4) * 2.4; if (d < 11 * u + ray * u && dit(bi(x + i), bi(y + j)) < 1.15 - d / 15) R.pset(bi(x + i), bi(y + j), d < 8 ? hex('#fffbe0') : hex('#ffe890')); }
  const G = (g) => [[-7 - g, -4], [-2, -7 - g], [6 + g, -5 - g], [7 + g, 1], [2, 5 + g], [-5 - g, 4 + g]].map(([i, j]) => [x + i, y + j]);
  R.poligono(G(1), K); R.poligono(G(0), (i, j) => { const v = j - y + (i - x) * 0.18; return v > -2.4 && v < -0.2 ? hex('#fbeac0') : v > 0.6 && v < 1.7 && (i & 2) ? hex('#5a2a1c') : i > x + 3 || j > y + 3 ? hex('#a8482a') : j < y - 4 ? hex('#ffb07a') : hex('#d86a3a'); });
};
const tiestos = ramas('#a8502e', '#d8804a', '#caa878', '#c06a36');
const p6 = (t) => {
  const O = { encuadre: 'campamento' }; T.hawara(R, t, O);
  // un obrero vuelca una cesta de tiestos en el montón: lo que nadie quiere
  const w = paseo(t, [[b(30.6), -18], [tira - 0.25, 24], [tira + 0.75, 24], [b(35.1), -14]]), v = li(t, tira, tira + 0.5), vac = t > tira + 0.5;
  // el muchacho enseña la estatuilla: Petrie ni la mira; él lo sigue dos pasos y se queda con ella en la mano
  const q = paseo(t, [[pasa + 0.8, 204], [pasa + 1.75, 172]]), solo = t > alto6 + 0.2, mu = act('muchachoLB', q.x, 172, t, { dir: t < pasa + 0.1 ? 1 : -1, anda: q.anda, sostiene: [q.x + (t < pasa + 0.1 ? 22 : -7), 160], sonrisa: t < pasa, sorpresa: t > pasa && !solo, triste: solo, habla: t < pasa && habla(t, 9) }).mano;
  T.g_enMano(R, 'estatuilla', mu[0] + (t < pasa + 0.1 ? 1 : -1), mu[1] + 1, t); if (Math.sin(t * 6) > 0.3) brillo(mu[0] + (t < pasa + 0.1 ? 3 : -3), mu[1] - 13, 2, hex('#ffe27a'));
  const p = paseo(t, [[P6 - 0.3, 290], [b(32.75), 93]]), ya = t > coge, m = act('petrieLB', p.x, bi(lerp(159, 163, li(t, P6, b(32.75)))), t, { dir: t > alto6 + 0.75 ? 1 : -1, anda: p.anda, sostiene: t < coge - 0.3 ? undefined : t < alto6 ? [84, 158] : t > alto6 + 0.75 ? [p.x + 19, 138] : [84, 138], sonrisa: t > coge - 0.4, habla: t > alto6 + 0.5 && habla(t), salto: brinca(t, alto6 + 0.15, alto6 + 0.75, 3, 0.3) }).mano;
  if (ya) { const d = t > alto6 + 0.75 ? 1 : -1; tesoro(m[0] + d * 6, m[1] - 3, t, li(t, alto6, alto6 + 0.3)); }
  if (t > b(30.6)) { const vu = w.dir < 0, o2 = act('obrero2LB', w.x, 171, t, { dir: vu ? -1 : 1, anda: w.anda, sostiene: v > 0 && !vac ? [w.x + 22, 150] : true, habla: t > tira && habla(t, 8) }).mano; T.g_enMano(R, 'cesta', o2[0] + (vu ? -3 : 4), o2[1] + 4, t, { lleno: vac ? null : 'arena' });
    if (t > tira && t < tira + 1.1) for (let k = 0; k < 22; k++) { const e = t - tira - k * 0.022; if (e < 0) continue; const X = w.x + 24 + (az(k, 1) * 30 - 2) * Math.min(e, 0.55) * 1.6, Y = Math.min(158 + az(k, 2) * 5, 152 - 26 * e + 130 * e * e); R.rect(bi(X) - 2, bi(Y) - 1, bi(X) + 2, bi(Y) + 2, K); R.rect(bi(X) - 1, bi(Y), bi(X) + 1, bi(Y) + 1, tiestos[k % 4]); R.pset(bi(X) - 1, bi(Y), hex('#f0c090')); }
    polvo(w.x + 38, 160, li(t, tira + 0.25, tira + 1), 15); }
  T.hawaraDelante(R, t, O);
};

// ── 7 · la zanja en corte: pica, y con «little stones» se le vienen encima ──
const cava0 = b(36.45), CIC = 0.72, lluvia = b(38.61), coge7 = b(39.75), alza7 = b(40.15);
// el pico: el mango desde la mano y la cabeza de hierro, curva; an, hacia dónde apunta (0, delante; −1,6, arriba)
const pico = ([mx, my], an, d) => {
  const ca = Math.cos(an) * d, sa = Math.sin(an), P = (u, v) => [bi(mx + ca * u - sa * v * d), bi(my + sa * u + ca * v * d)];
  const L = (u0, v0, u1, v1, g, c) => { const n = 24; for (let k = 0; k <= n; k++) { const [x, y] = P(lerp(u0, u1, k / n), lerp(v0, v1, k / n)); for (let i = 0; i < g; i++) for (let j = 0; j < g; j++) R.pset(x + i, y + j, c); } };
  L(-6, 0, 15, 0, 4, K); for (const s of [-1, 1]) { L(15, 0, 13, s * 5, 5, K); L(13, s * 5, 9, s * 9, 4, K); }
  for (const s of [-1, 1]) { const q = (u, v) => { const [x, y] = P(u, v); return [x + 1, y + 1]; }; for (const [u0, v0, u1, v1, g] of [[15, 0, 13, s * 5, 3], [13, s * 5, 9, s * 9, 2]]) for (let k = 0; k <= 16; k++) { const [x, y] = q(lerp(u0, u1, k / 16), lerp(v0, v1, k / 16)); for (let i = 0; i < g; i++) for (let j = 0; j < g; j++) R.pset(x + i, y + j, i + j === 0 ? hex('#eef2f6') : hex('#8a94a4')); } }
  for (let k = 0; k <= 30; k++) { const [x, y] = P(lerp(-5, 12, k / 30), 0); R.pset(x + 1, y + 1, MAD[2]); R.pset(x + 2, y + 1, MAD[2]); R.pset(x + 1, y + 2, MAD[1]); R.pset(x + 2, y + 2, MAD[1]); }
};
const p7 = (t) => {
  const O = { encuadre: 'zanja', cesta: 0.696 - 0.16 * (b(39.4) - 39.4), caen: t < lluvia ? 0.25 : 1 }, g = T.hawara(R, t, O);
  // arriba: los dos que jalan la cuerda de la polea y el muchacho que se asoma al borde
  const tira7 = g.cesta.sube ? 1 : -1, j = Math.sin(t * 3) * 1.5; for (const [k, x, f] of [['obrero1LB', 222, 0], ['obrero2LB', 241, 1]]) { const m = act(k, x + j * tira7 + f, 63, t + f, { dir: -1, anda: true, sostiene: true }).mano; R.linea(f ? 226 : 208, f ? 52 : 60, m[0], m[1], hex('#e8d8b0')); }
  act('muchachoLB', 97, 63, t, { dir: 1, sorpresa: t > lluvia, dedo: t > lluvia + 0.3, salto: brinca(t, lluvia, lluvia + 0.5, 5, 0.5) });
  const u = li(t, P7 - 0.2, cava0 - 0.25), abajo = u >= 1;
  if (!abajo) act('petrieLB', lerp(121, 134, u), lerp(84, 150, u), t, { dir: 1, anda: true, sostiene: [lerp(121, 134, u) + 20, lerp(84, 150, u) - 14], sinSombra: true });
  else {
    const c = (t - cava0) / CIC, f = c - Math.floor(c), pega = t < lluvia + 0.05, an = t < cava0 ? 0.3 : f < 0.62 ? lerp(0.35, -1.25, su(f / 0.62)) : lerp(-1.25, 0.35, ((f - 0.62) / 0.38) ** 2), hx = 146, atras = t > lluvia && t < coge7;
    if (pega) { const m = act('petrieLB', hx, 151, t, { dir: 1, quieto: true, enfado: f > 0.5, sostiene: [hx + 13 + Math.cos(an) * 8, 141 + Math.sin(an) * 9] }).mano; pico(m, an, 1); }
    else { // el pico cae al suelo; él se cubre y, cuando escampa, levanta una
      sombra(180, 154, 9); pico([174, 151], 0.06, 1);
      const m = act('petrieLB', hx - 4, 151, t, { dir: 1, sorpresa: atras, brazos: atras && t > lluvia + 0.12 && t < lluvia + 0.75, sonrisa: t > alza7, quieto: atras, sostiene: t > coge7 ? (t < alza7 ? [158, 150] : [161, 128]) : undefined, habla: t > alza7 && habla(t) }).mano;
      if (t > coge7) { T.g_enMano(R, 'astilla', m[0] + 5, m[1] + 1, t); if (t > alza7) brillo(m[0] + 9, m[1] - 9, 3, hex('#fff0a8')); } }
    // cada golpe: chispa y lascas; y con «little stones», la lluvia
    for (let n = 0; n < 3; n++) { const e = t - cava0 - CIC * (n + 1); if (e > 0 && e < 0.7) { for (let k = 0; k < 9; k++) lasca(180 - (8 + az(k, n) * 40) * e, Math.min(149 + az(k, n, 5) * 4, 143 - (30 + az(k, n, 2) * 60) * e + 190 * e * e), 3 + az(k, n, 3) * 3, k + e * 9); polvo(181, 146, e / 0.7, 9); } }
    const e = t - lluvia; if (e > 0 && e < 2.6) for (let k = 0; k < 46; k++) { const ti = e - k * 0.018; if (ti < 0) continue; const y0 = 88 + az(k, 4) * 40, fin = 149 + az(k, 5) * 6, dur = Math.sqrt((fin - y0) / 130), v = 14 + az(k, 6) * 52, q = Math.min(ti, dur), re = cl((ti - dur) / 0.3), X = 197 - v * (q + re * 0.12), Y = y0 + 130 * q * q - Math.sin(re * Math.PI) * 6; if (X < 128) continue; lasca(X, Y, 4 + az(k, 7) * 6, k * 2 + (re < 1 ? ti * 8 : dur * 8)); }
    if (e > 0) for (const [x, y, d] of [[190, 120, 0], [176, 150, 0.25], [160, 154, 0.35]]) polvo(x, y, li(e, d, d + 0.9), 18, ramas('#c8beb4', '#ece4d6', '#ffffff'));
  }
  T.hawaraDelante(R, t, O);
};

// ── 8 · la capa, tan alta como él, y el campo que sigue y sigue ──
const TOPE = 133, tabla = b(41.25), mide = b(41.9), quita = b(42.35), HITOS = [42.47, 42.99, 43.49, 43.87, 44.19, 44.43, 44.65].map(b);
const MURO = R.nuevo(); let hayMuro = false;
// el corte de la capa: una pared de astillas en sombra, de la altura de una persona, a la izquierda
const muro = () => {
  const prev = R.usar(MURO), S = ramas('#4e4450', '#7a6e78', '#a09498', '#beb2ae', '#d8ccc0', '#eee4d4');
  for (let y = TOPE - 3; y <= 164; y++) { const x1 = 96 + (y - TOPE) * 0.28 + Math.sin(y * 0.9) * 1.6 + (az(y >> 2, 3) - 0.5) * 4; for (let x = 0; x < x1; x++) { if (y < TOPE + (az(x >> 2, 5) - 0.5) * 3) continue; R.pset(x, y, S[1 + ((az(x >> 1, y, 7) > 0.6) ? 1 : 0)]); } }
  for (let q = 0; q < 190; q++) { const y = TOPE + 4 + (q / 190) * 29, w = 7 + az(q, 1) * 11, x = az(q, 2) * 102 - 4, aa = 4 + az(q, 3) * 4, x1 = 97 + (y - TOPE) * 0.28; if (x + w > x1 + 2) continue; const luz = 1 - (y - TOPE) / 46, c = (k) => S[cl(bi(k * luz + 0.4 + az(q, 4) * 0.8), 0, 5)], p = [[x, y - aa * 0.4], [x + w * 0.25, y - aa], [x + w * 0.8, y - aa * 0.95], [x + w, y - aa * 0.35], [x + w * 0.7, y], [x + w * 0.15, y - 0.5]]; R.poligono(p.map(([i, j]) => [i + (i > x + w / 2 ? 1 : -1), j + (j > y - aa / 2 ? 1 : -1)]), S[0]); R.poligono(p, (i, j) => (j < y - aa * 0.62 ? c(5) : i > x + w * 0.72 ? c(2.6) : c(3.8))); }
  // el borde de arriba, al sol, con lascas que sobresalen
  for (let q = 0; q < 26; q++) { const x = q * 3.9 - 3 + az(q, 8) * 2, w = 6 + az(q, 9) * 7, y = TOPE + 2 + (az(q, 10) - 0.5) * 2; if (x + w > 99) continue; R.poligono([[x - 1, y + 1], [x + w * 0.3, y - 5], [x + w * 0.85, y - 5], [x + w + 1, y + 1]], S[0]); R.poligono([[x, y], [x + w * 0.3, y - 4], [x + w * 0.85, y - 4], [x + w, y]], (i, j) => (j < y - 2 ? hex('#fffaee') : hex('#e8dcc8'))); }
  for (let x = 0; x < 108; x++) for (let y = 160; y < 167; y++) if (x < 104 - (y - 160) * 1.2 && dit(x, y) < 0.8 - (y - 160) * 0.1) R.pset(x, y, S[1]);
  R.usar(prev); hayMuro = true;
};
// un jalón: la vara a franjas rojas y blancas con su banderín, de alto h y con el pie en (x, y)
const jalon = (x, y, h, t, k) => { x = bi(x); y = bi(y); h = bi(h); const g = h > 24 ? 1 : 0; R.rect(x - 1 - g, y - h - 1, x + 1 + g, y, K); for (let j = 0; j < h; j++) { const c = Math.floor(j / Math.max(2, h / 6)) & 1 ? hex('#fff6e8') : hex('#e03a30'); R.rect(x - g, y - j, x + (g ? 1 : 0), y - j, c); } const L = Math.max(3, h * 0.52), H = Math.max(2, h * 0.3); for (let i = 0; i <= L; i++) { const o = Math.sin(t * 7 + k - i * 0.5) * (i / L) * Math.min(2, h / 12), a0 = H * (1 - i / L * 0.75); for (let j = -1; j <= a0 + 1; j++) R.pset(x + 1 + g + i, bi(y - h + j + o), j < 0 || j > a0 || i >= L - 0.5 ? K : j < a0 * 0.4 ? hex('#ff6a50') : hex('#d02c28')); } };
const p8 = (t) => {
  const O = { encuadre: 'zanja', camara: 'cerca' }; T.hawara(R, t, O); if (!hayMuro) muro();
  // los jalones, de lejos a cerca: cada uno se clava con su palabra
  for (let k = 6; k >= 1; k--) { const u = li(t, HITOS[k], HITOS[k] + 0.18), z = 1 + k * 0.72, e = 1 / z; if (u <= 0) continue; const x = 246 - 104 * e, y = 88 + 74 * e; jalon(x, y - (1 - u) * 16 * e - (u >= 1 ? 0 : 1), 40 * e + 3, t, k); polvo(x, y, li(t, HITOS[k] + 0.1, HITOS[k] + 0.6), 14 * e + 3, ramas('#a89888', '#d8ccb8', '#ffffff')); }
  { const B = R.buf; for (let i = 126 * 320; i < 168 * 320; i++) if (MURO[i]) B[i] = MURO[i]; }
  // el muchacho, encima de la capa, baja la tabla hasta que le toca el sombrero a Petrie
  const saleT = su(li(t, tabla - 0.35, tabla)), v = su(li(t, tabla, mide)), qu = su(li(t, quita, quita + 0.3)), tx = lerp(18, 48, saleT) - qu * 34; act('muchachoLB', 28, TOPE, t, { dir: 1, sostiene: true, sonrisa: t > mide, habla: t > mide && habla(t) });
  const w = paseo(t, [[b(42.6), 62], [b(43.9), 98]]); act('petrieLB', w.x, 161, t, { dir: 1, anda: w.anda, quieto: t < b(42.5), sonrisa: t > mide, sorpresa: t < tabla + 0.2, dedo: t > b(43.95), habla: t > b(43.95) && habla(t) });
  if (qu < 1) { const y = TOPE - 4 - (1 - v) * 9; R.rect(bi(tx), bi(y) - 1, bi(tx) + 34, bi(y) + 2, K); R.rect(bi(tx) + 1, bi(y), bi(tx) + 33, bi(y), MAD[3]); R.rect(bi(tx) + 1, bi(y) + 1, bi(tx) + 33, bi(y) + 1, MAD[2]); for (const i of [6, 15, 25]) R.pset(bi(tx) + i, bi(y) + 1, MAD[1]); if (t > mide && t < mide + 0.4) for (const [i, j] of [[-3, -5], [4, -7], [11, -5]]) R.linea(69 + i, y + j, 69 + i * 1.7, y + j * 1.7, K); }
  // el obrero que clava el primer jalón, a dos manos
  { const u = li(t, HITOS[0] - 0.12, HITOS[0]), y = 162 - (1 - u) * 7, x = 142; sombra(x, 162, 5); jalon(x, y, 43, t, 0); act('obrero1LB', 149, 163, t, { dir: -1, sostiene: [x + 1, bi(y) - 17], sonrisa: t > HITOS[2], enfado: u > 0 && u < 1, dedo: false }); polvo(x, 162, li(t, HITOS[0], HITOS[0] + 0.5), 12, ramas('#a89888', '#d8ccb8', '#ffffff')); }
  T.hawaraDelante(R, t, O);
};

// ── 9 · las visitas no se lo creen ──
const hecho = b(46.15), visita = b(47.65), rie = b(48.09);
// el bastón, de la mano al suelo
const baston = ([mx, my], pie) => { R.rect(mx - 1, my - 2, mx + 1, pie, K); R.rect(mx, my - 1, mx, pie - 1, hex('#c88a4a')); R.rect(mx - 2, my - 6, mx + 2, my - 2, K); R.rect(mx - 1, my - 5, mx + 1, my - 3, hex('#ffd860')); R.pset(mx - 1, my - 5, hex('#fff6c8')); };
const p9 = (t) => {
  const O = { encuadre: 'visitas' }; T.hawara(R, t, O);
  // Petrie levanta la astilla y le da con un cincel imaginario: «la hizo la gente»; al final se le cae el gesto
  const da = t > hecho && t < visita - 0.2, tris = t > rie + 0.55, m = act('petrieLB', 108, 160, t, { dir: 1, sostiene: tris ? [128, 150] : [bi(124 + (da ? Math.sin((t - hecho) * 13) * 1.6 : 0)), 132], sonrisa: t < rie, triste: tris, sorpresa: t > rie && !tris, habla: t < visita && habla(t, 8) }).mano;
  T.g_enMano(R, 'astilla', m[0] + 5, m[1] + 1, t); if (!tris) { brillo(m[0] + 2, m[1] - 10, 3, hex('#fff0a8')); if (da) for (let k = 0; k < 4; k++) { const f = ((t - hecho) * 2.1 + k / 4) % 1; lasca(m[0] + 10 + f * (6 + k * 3), m[1] - 5 + f * f * 16 - k, 2.5, 0); } }
  // las visitas: golpean con el bastón y la sombrilla cerrada, y se ríen
  const g1 = t > visita && t < visita + 1.7 ? Math.max(0, Math.sin((t - visita) * 10.5 + 1.57)) * 6 : 0, r = t > rie;
  const s1 = r ? brinca(t, rie, 60, 2, 0.24) : 0, s2 = r ? brinca(t, rie + 0.12, 60, 2, 0.24) : 0;
  const d2 = act('visita2LB', 232, 159, t, { dir: -1, sostiene: [226, bi(147 - g1 - s1)], sonrisa: r, habla: r && habla(t, 13), enfado: t < visita, salto: s1 }).mano; baston([d2[0] - 1, d2[1]], bi(161 - g1 - s1 * 0.6));
  act('visita1LB', 202, 161, t, { dir: r && Math.sin(t * 4) > 0.2 ? 1 : -1, sostiene: undefined, dedo: t > visita - 0.9 && t < visita, sonrisa: r, habla: r && habla(t, 14, 1), sorpresa: t > hecho && t < visita - 0.9, salto: s2 });
  if (t > visita) for (let n = 0; n < 3; n++) polvo(225, 161, li(t, visita + n * 0.6, visita + n * 0.6 + 0.4), 7);
  if (r) for (const [x, y, k] of [[196, 131, -1], [221, 130, -1], [250, 131, 1]]) { const f = Math.floor(t * 8) & 1; for (const [i, j] of [[0, 0], [k * (3 + f), -3], [k * (4 + f), 2]]) R.linea(x + i, y + j, x + i + k * 2, y + j - (j < 0 ? 2 : 0), K); }
  T.hawaraDelante(R, t, O);
};

const año = (t) => (t < P2 || (t >= P4 && t < P5) ? null : 1888);
const efectos = [[b0, 'papel'], [a(3.1), 'whoosh'], [P2 + 0.3, 'pasos'], [para + 0.2, 'brillo'], [P3 + 0.5, 'viento'], [suelta, 'toc'], [cuartos + 0.4, 'palmada'], [toca + 0.2, 'golpecito'], [saco, 'pop'], [alza5 + 0.2, 'brillo'],
  [pasa - 0.6, 'pasos'], [tira + 0.1, 'avalancha'], [alto6, 'brillo'], [cava0 + CIC, 'toc'], [cava0 + 2 * CIC, 'toc'], [lluvia, 'avalancha'], [mide, 'toc'], [HITOS[0], 'golpecito'], [HITOS[1], 'golpecito'], [HITOS[2], 'golpecito'], [visita, 'golpecito'], [visita + 0.6, 'golpecito'], [rie + 0.2, 'publico']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, cartela: '1888', año });
''')

E['lb-base'] = ('El piso liso', '''// LB-BASE (frase 12). Seis planos:
// 1. (1888) los obreros barren las astillas y el piso liso aparece; el muchacho patina por él; Petrie entra y abre los brazos: no se acaba;
// 2. (1888) desde arriba, Petrie cuenta pasos y dos obreros cuchichean; se para, da un pisotón y con «labyrinth» el dibujo del laberinto se
//    enciende en las losas alrededor de sus pies y todo se va a la noche;  3. (1888, sueño) hace cuentas en la libreta; la planta se traza y el
//    laberinto se levanta en líneas de luz; se le cae la libreta;  4. (sin año, sueño) desde el aire, Luxor y Karnak bajan y encajan con «fit» y
//    «together»; en el rincón que sobra, Atom le hace señas a su burro, que entra marcha atrás, como quien estaciona;
// 5. (sin año) hace siglos: los canteros parten el bloque con «off» y dos cargadores se llevan una pieza; las astillas tapan el suelo;
// 6. (1888) la mano abierta de Petrie: le cae una astilla y otra más grande, con las marcas del cincel.''', r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const a = (s) => en('base', (s - 0.2) / 29.282);
const P2 = a(4.95), P3 = a(11.55), P4 = a(15.5), P5 = a(22.3), P6 = a(26.02);
''' + PIEZAS + r'''
// ── 1 · barren, y el piso liso aparece ──
const patina = a(1.3), para1 = a(2.6), entra = a(1.75), ve1 = a(3.32), abre = a(3.8);
const p1 = (t) => {
  const O = { encuadre: 'piso', barrido: lerp(0.26, 0.8, li(t, 0, P2)) }, g = T.hawara(R, t, O);
  const barre = (k, s, d, f) => { const x = Math.min(292, g.frente(s) - d), m = act(k, x, s, t + f, { dir: 1, anda: true, sostiene: true }).mano; T.g_enMano(R, 'escoba', m[0], m[1], t + f, { suelo: s, dir: 1 }); };
  barre('obrero2LB', 136, 47, 0.4); barre('obrero1LB', 150, 14, 0);
  // el muchacho toma carrera y se desliza con los brazos abiertos: así de liso está
  const w = paseo(t, [[0.1, -30], [patina, 12]]), e = 1 - (1 - li(t, patina, para1)) ** 2, x = t < patina ? w.x : lerp(12, 101, e), des = t >= patina && t < para1;
  if (des) for (let q = 0; q < 5; q++) { const X = bi(x - 6 - q * 7 - az(q, 1) * 5); R.rect(X - bi(7 * (1 - e)), 153 + (q % 3) * 2, X, 153 + (q % 3) * 2, BL); }
  act('muchachoLB', x, 156, t, { dir: t > para1 + 0.25 ? -1 : 1, anda: t < patina, brazos: des || (t > para1 + 0.3 && t < para1 + 1), sonrisa: true, salto: brinca(t, para1 + 0.3, para1 + 1, 4, 0.35), quieto: des });
  
  // Petrie entra por lo ya barrido, lo ve y abre los brazos hacia los dos lados
  const p = paseo(t, [[entra, -18], [ve1, 64]]), ab = t > abre; barre('obrero2LB', 166, 44, 0.8); act('petrieLB', p.x, 167, t, { dir: ab && Math.floor((t - abre) / 0.42) % 2 ? -1 : 1, anda: p.anda, sorpresa: t > ve1 && !ab, brazos: ab, sonrisa: ab, habla: ab && habla(t) });
  T.hawaraDelante(R, t, O);
};

// ── 2 · cuenta pasos, se para y el laberinto se enciende bajo sus pies ──
const alto2 = a(8.98), pisa = a(9.5), luz2 = a(10.3);
// el dibujo del laberinto sobre las losas, en la perspectiva de los cordeles: tramos [x0, z0, x1, z1] en coordenadas del suelo
const LOSA = (X, Z) => [167 + X * (83 + Z * 19), 60 + Z * 80];
const CESTAS = [[42, 48, 57, 60], [58, 42, 71, 54], [34, 80, 50, 92], [38, 116, 56, 128], [36, 134, 53, 146]];   // las cestas del borde: la luz pasa por debajo
const TRAMOS = []; { const N = 5, cx = 0.01, cz = 0.55; for (let k = 1; k <= N; k++) { const rx = k * 0.27, rz = k * 0.26, g = 0.09, A = [cx - rx, cz - rz], B = [cx + rx, cz + rz], lado = k % 4; const L = [[A[0], A[1], B[0], A[1]], [B[0], A[1], B[0], B[1]], [B[0], B[1], A[0], B[1]], [A[0], B[1], A[0], A[1]]]; L.forEach(([x0, z0, x1, z1], n) => { if (n === lado) { const u0 = 0.5 - g / (n % 2 ? 2 * rz : 2 * rx), u1 = 1 - u0; TRAMOS.push([x0, z0, lerp(x0, x1, u0), lerp(z0, z1, u0)], [lerp(x0, x1, u1), lerp(z0, z1, u1), x1, z1]); } else TRAMOS.push([x0, z0, x1, z1]); }); if (k < N) { const s = k % 2 ? 1 : -1; TRAMOS.push([cx + s * rx, cz - rz * 0.4 * s, cx + s * (rx + 0.27), cz - rz * 0.4 * s], [cx - rx * 0.35 * s, cz + s * rz, cx - rx * 0.35 * s, cz + s * (rz + 0.26)]); } } }
const p2 = (t) => {
  const O = { encuadre: 'piso', camara: 'cerca', pasos: li(t, P2 + 0.1, alto2) }, g = T.hawara(R, t, O), r = li(t, luz2, luz2 + 0.95), [px, ps] = g.petrie;
  // anochece y las líneas de luz salen de sus pies hacia fuera
  if (r > 0) {
    const B = R.buf, N = hex('#101a58'), n = 0.72 * su(r); for (let i = 0; i < 57600; i++) B[i] = mez(B[i], N, n);
    const D = r * 230, L0 = hex('#1e9ab0'), L1 = hex('#7af0f0'), L2 = hex('#eaffff');
    const PT = [];
    for (const [x0, z0, x1, z1] of TRAMOS) { const [ax, ay] = LOSA(x0, z0), [bx, by] = LOSA(x1, z1), m = Math.max(1, Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)))); for (let i = 0; i <= m; i++) { const x = bi(lerp(ax, bx, i / m)), y = bi(lerp(ay, by, i / m)), d = Math.hypot(x - px, (y - ps) * 1.5); if (d > D || y < 24 || (x > 270 && y < 46) || CESTAS.some(([p, q, u, v]) => x > p - 3 && x < u + 4 && y > q - 3 && y < v + 3)) continue; PT.push([x, y, d > D - 16 || ((x + y - Math.floor(t * 34)) % 46 + 46) % 46 < 5]); } }
    for (const [x, y] of PT) for (const [p, q] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) R.pset(x + p, y + q, mez(R.pget(x + p, y + q), L0, 0.3));
    for (const [x, y] of PT) for (const [p, q] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.pset(x + p, y + q, L0);
    for (const [x, y, f] of PT) R.pset(x, y, f ? L2 : L1);
  }
  // los dos obreros que lo sospechaban: cuchichean y, cuando se enciende, saltan
  const sus = t > a(6.5) && t < alto2, ay = t > luz2 + 0.3;
  act('obrero1LB', 96, 84, t, { dir: 1, habla: sus && habla(t, 8), sonrisa: sus, dedo: sus && t > a(7.3), sorpresa: ay, salto: brinca(t, luz2 + 0.35, luz2 + 1.1, 5, 0.36) });
  act('obrero2LB', 116, 86, t, { dir: sus ? -1 : 1, habla: sus && habla(t, 7, 3), sonrisa: sus, sorpresa: ay, salto: brinca(t, luz2 + 0.45, luz2 + 1.2, 5, 0.36) });
  // Petrie: anda contando, se para, mira a sus pies, da un pisotón y salta de alegría
  const anda = t < alto2, fe = t > luz2, sa = fe ? brinca(t, luz2 + 0.05, 20, 7, 0.42) : t > pisa - 0.28 && t < pisa ? bi(Math.sin((t - pisa + 0.28) / 0.28 * Math.PI) * 5) : 0;
  act('petrieLB', px - 7, ps, t, { dir: anda || t < alto2 + 0.3 ? -1 : t < pisa ? 1 : -1, anda, habla: anda && Math.floor((t - P2) * 2.5) % 2 === 0, dedo: anda && Math.floor((t - P2) * 1.25) % 2 === 0, sorpresa: t > alto2 && !fe, brazos: fe, sonrisa: fe, salto: sa });
  polvo(px, ps + 1, li(t, pisa, pisa + 0.5), 12);
  T.hawaraDelante(R, t, O);
};

// ── 3 · las cuentas, y el laberinto entero en líneas de luz ──
const sube3 = a(13.6), cae3 = a(14.0);
const libreta = (x, y, ang = 0) => { x = bi(x); y = bi(y); if (ang) { R.rect(x - 6, y - 3, x + 6, y, K); R.rect(x - 5, y - 2, x + 5, y - 1, hex('#fff2d0')); R.rect(x, y - 2, x, y - 1, hex('#b89c6a')); return; } R.rect(x - 5, y - 8, x + 5, y + 1, K); R.rect(x - 4, y - 7, x + 4, y, hex('#fff2d0')); R.rect(x - 4, y - 7, x + 4, y - 6, hex('#b8483a')); for (const j of [-4, -2]) R.rect(x - 3, y + j, x + 2, y + j, hex('#8a7a9a')); };
const p3 = (t) => {
  const O = { encuadre: 'lineas', alza: t < sube3 ? 0.14 * li(t, P3 + 0.15, sube3) : lerp(0.14, 1, 1 - (1 - li(t, sube3, a(15.0))) ** 2) }; T.fuera(R, t, O);
  const es = t < sube3 + 0.1, x = 153, m = act('petrieLB', x, 160, t, { dir: es || t < cae3 + 0.35 ? -1 : t < cae3 + 0.8 ? 1 : -1, sostiene: t < cae3 ? [x - 5, 148] : undefined, habla: es && habla(t, 8), sorpresa: !es && t < a(14.8), brazos: t > a(14.6), sonrisa: t > a(14.8) }).mano;
  if (t < cae3) { libreta(m[0] - 4, m[1] + 1); if (es) { const q = Math.sin(t * 17) * 2; R.linea(m[0] - 3 + q, m[1] - 3, m[0] + 3 + q, m[1] - 9, K); R.linea(m[0] - 2 + q, m[1] - 3, m[0] + 4 + q, m[1] - 9, hex('#ffd860')); } }
  else { const f = li(t, cae3, cae3 + 0.32); libreta(lerp(143, 138, f), lerp(147, 163, f * f), f >= 1 ? 1 : 0); polvo(138, 163, li(t, cae3 + 0.3, cae3 + 0.7), 8, ramas('#5a68b0', '#8a9ad8', '#c8d4ff')); }
  T.fueraDelante(R, t, O);
};

// ── 4 · Karnak y Luxor caben juntos, y sobra para el burro ──
const TE = [[15.6, 0.14], [17.0, 0.42], [19.5, 0.6], [20.3, 0.67], [20.9, 0.93], [21.2, 1]], cabe = a(20.3), juntos = a(20.86), mete = a(20.0), fin4 = a(21.55);
const templos = (t) => { for (let k = 1; k < TE.length; k++) if (t < a(TE[k][0])) return lerp(TE[k - 1][1], TE[k][1], li(t, a(TE[k - 1][0]), a(TE[k][0]))); return 1; };
const p4 = (t) => {
  const O = { encuadre: 'lineas', camara: 'cerca', templos: templos(t) };
  T.fuera(R, t, O);
  // el burro entra marcha atrás hasta el rincón y Atom, delante, le hace señas con los dos brazos
  const w = paseo(t, [[a(18.2), 332], [a(19.75), 214]]), bx = bi(lerp(330, 232, su(li(t, mete, fin4)))), listo = t > fin4, bru = t > mete && !listo;
  if (t > mete) { sombra(bx + 14, 140, 15); T.burroViaje(R, bx, 140, t, { dir: 1, anda: bru, carga: 'cestas', P: { k: '#1c1428', a: '#c4b4a4', s: '#8e7e78', l: '#eadcc6', m: '#fff6e6', n: '#6a5650', h: '#2a2028' } }); }
  if (t > a(18.2)) { const cae = t > cabe && t < cabe + 0.2 || (t > juntos && t < juntos + 0.2); sombra(bi(w.x), 146, 7); T.AT.atom(R, bi(w.x), 146 - (cae ? 3 : 0) - (listo ? brinca(t, fin4, 60, 4, 0.36) : 0), t, { pose: w.anda ? 'camina' : listo ? 'brazos' : Math.floor(t * 5) % 2 ? 'brazos' : 'saluda', dir: w.anda ? -1 : 1, cara: listo ? 'sonrisa' : cae ? 'sorpresa' : 'normal' }); }
  if (listo) brillo(228, 114, 3, hex('#fff0a8'));
};

// ── 5 · hace siglos: lo hicieron pedazos ──
const parte = a(24.06), GO = 1.1;
// la pieza que se llevan entre dos, colgada de un palo: un trozo de relieve pintado
const pieza = (x, y) => { x = bi(x); y = bi(y); R.poligono([[x - 15, y - 21], [x + 12, y - 22], [x + 17, y - 9], [x + 12, y + 1], [x - 13, y + 1], [x - 18, y - 9]], K); R.poligono([[x - 14, y - 20], [x + 11, y - 21], [x + 16, y - 9], [x + 11, y], [x - 12, y], [x - 17, y - 9]], (i, j) => (j < y - 18 ? BLANCA[4] : i > x + 12 ? BLANCA[1] : az(i >> 1, j >> 1, 5) > 0.82 ? BLANCA[1] : BLANCA[2]));
  // el ojo pintado de una estatua: ceja azul, párpado y pupila
  const T0 = hex('#1c8c94'), T1 = hex('#38c0b8'); for (let i = -11; i <= 9; i++) { const c = bi((i / 10) ** 2 * 4); R.rect(x + i, y - 16 + c, x + i, y - 15 + c, i < 0 ? T1 : T0); const o = bi((1 - (i / 11) ** 2) * 4); if (o > 0) { R.rect(x + i, y - 7 - o, x + i, y - 7 + o, K); R.rect(x + i, y - 6 - o, x + i, y - 8 + o, hex('#fffaf0')); } } R.disco(x - 1, y - 7, 2.6, K); R.pset(x - 2, y - 9, BL); R.linea(x + 9, y - 6, x + 13, y - 4, T0); R.linea(x - 2, y - 3, x - 5, y - 1, T0); };
const p5 = (t) => {
  const O = { encuadre: 'cincel', golpe: (((t - parte) / GO + 0.85) % 1 + 1) % 1, dura: GO, raja: t < parte ? lerp(0.25, 0.78, li(t, P5, parte)) : lerp(0.8, 1, 1 - (1 - li(t, parte, parte + 0.3)) ** 2), capa: lerp(0.15, 1, su(li(t, P5 + 0.2, P6 - 0.3))) };
  const g = T.cantera(R, t, O);
  const c = g.canteros; act('canteroLB', c[0].x, c[0].suelo, t, { dir: 1, sostiene: c[0].mano, quieto: true, enfado: t < parte, sonrisa: t >= parte }); act('obreroAntiguo2LB', c[1].x + (t > parte ? 4 : 0), c[1].suelo, t, { dir: -1, sostiene: c[1].mano, quieto: true, enfado: t < parte, sonrisa: t >= parte });
  T.canteraDelante(R, t, O);
  // los dos cargadores se llevan una pieza por delante; otro vuelve a por más
  const x = lerp(88, 256, li(t, P5 - 0.2, P6 + 0.2)), bo = Math.floor(t * 5) % 2, s = 174;
  act('obreroAntiguo1LB', x + 54, s, t, { dir: 1, anda: true, sostiene: [x + 66, s - 14] }); pieza(x + 35, s + bo); act('vecinoHer3LB', x, s, t, { dir: 1, anda: true, sostiene: [x + 14, s - 14] });
  R.rect(bi(x) + 6, s - 25 + bo, bi(x) + 68, s - 22 + bo, K); R.rect(bi(x) + 7, s - 24 + bo, bi(x) + 67, s - 23 + bo, MAD[2]); for (const i of [25, 45]) R.rect(bi(x) + i, s - 25 + bo, bi(x) + i + 1, s - 19 + bo, hex('#e8d8b0'));
  const v = lerp(58, 4, li(t, P5 - 0.2, P6 + 0.2)); { const o = act('cliente1LB', v, 172, t, { dir: -1, anda: true, brazos: true }), q = bi(v) + 7, y = o.cabeza[1] - 1; R.poligono([[q - 13, y - 9], [q + 9, y - 11], [q + 14, y - 3], [q + 11, y + 1], [q - 12, y + 1]], K); R.poligono([[q - 12, y - 8], [q + 8, y - 10], [q + 12, y - 3], [q + 10, y], [q - 11, y]], (i, j) => (j < y - 6 ? BLANCA[4] : i > q + 7 ? BLANCA[1] : BLANCA[3])); for (let i = -8; i < 6; i += 4) R.linea(q + i, y - 2, q + i + 2, y - 5, BLANCA[1]); }
};

// ── 6 · la astilla en la mano ──
const CAE = [[26.02, 0], [26.55, 0.14], [27.15, 0.39], [28.1, 0.62], [28.78, 0.88], [29.3, 1]];
const cesta = (x, y, w, h) => {
  for (let i = -w; i <= w; i++) for (let j = 0; j <= 3; j++) if (dit(x + i, y + j) < 0.7) R.pset(x + i + 3, y + j, mez(R.pget(x + i + 3, y + j), K, 0.5));
  for (let q = 0; q < 34; q++) { const f = q / 34, X = x + (az(q, 1, 9) * 2 - 1) * (w - 4) * (1 - f * 0.5), Y = y - h - 1 - f * 9 + Math.abs(az(q, 2, 9)) * 3; lasca(X, Y + 2, 9 + az(q, 3, 9) * 6, (az(q, 4, 9) - 0.5) * 1.1); }
  for (let j = 0; j <= h; j++) { const q = bi(w - 5 * (1 - j / h) ** 1.4 + (j > h - 4 ? 1 : 0)); for (let i = -q; i <= q; i++) { const bo = Math.abs(i) === q || j === 0 || j === h || j === h - 4, tr = ((i + 60) >> 2) + ((j >> 1) % 2), lu = i < -q * 0.4 ? 1 : i > q * 0.45 ? -1 : 0; R.pset(x + i, y - j, bo ? hex('#3a2214') : j > h - 4 ? [hex('#c8944e'), hex('#ecc07c')][(i + 60) % 5 < 2 ? 0 : 1] : [hex('#6e4422'), hex('#94642e'), hex('#c8944e'), hex('#f0c884')][cl((tr & 1 ? 2 : 1) + lu, 0, 3)]); } }
};
const p6 = (t) => {
  let c = 1; for (let k = 1; k < CAE.length; k++) if (t < a(CAE[k][0])) { c = lerp(CAE[k - 1][1], CAE[k][1], li(t, a(CAE[k - 1][0]), a(CAE[k][0]))); break; }
  const g = T.inserto(R, t, { encuadre: 'astilla', astillas: 4, cae: c });
  // la mano sube de la cesta a tiempo para la primera, y el brazo cede un poco cuando le cae la grande
  const k = su(li(t, P6 - 0.15, a(26.42))), ce = Math.sin(li(t, a(27.15), a(27.5)) * Math.PI) * 3;
  T.brazo(R, ...g.hombro, bi(lerp(124, g.palma[0] - 3, k)), bi(lerp(140, g.palma[1], k) + ce * 0.4), '#a88a5a', 1, { codo: [g.codo[0], g.codo[1] + ce], sombra: false });
  cesta(102, 179, 25, 24);
};

const año = (t) => ((t >= P4 && t < P6) ? null : 1888);
const efectos = [[0.4, 'papel'], [patina, 'whoosh'], [P2 + 0.3, 'pasos'], [pisa, 'golpecito'], [luz2, 'brillo'], [P3 + 0.4, 'lapiz'], [sube3, 'zumbido'], [cabe, 'boom'], [juntos, 'boom'], [mete + 0.35, 'bip'], [fin4 - 0.15, 'bip'], [parte - GO, 'toc'], [parte - GO / 2, 'toc'], [parte, 'avalancha'], [a(26.6), 'golpecito'], [a(27.15), 'toc'], [a(28.78), 'toc']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], { efectos, año });
''')
