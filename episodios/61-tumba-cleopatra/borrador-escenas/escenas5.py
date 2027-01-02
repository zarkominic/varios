E = {}
E['cl-mar'] = ('El barrio bajo el agua', '''// CL-MAR (frases 14 y 15), cartela «365». Diez planos; la barra dice el año de cada uno:
// 1. (270) el muelle vivo: un vecino riega una maceta roja y otra vecina charla con su niño; con «disappeared» algo retumba y corren; con «war»
//    una piedra cae en las columnas y el polvo, al pasar, deja las ruinas; el vecino vuelve y pone de pie la maceta;
// 2. (365) la azotea: Atom, en un taburete, tiende la ropa; con «tsunami» ve la pared de agua, se le cae la pinza y se va corriendo con toda la
//    cuerda detrás;  3. (365) el barco encima del tejado: el dueño sale de su casa, mira hacia arriba y da un salto; la vecina aparta de su
//    ventana el ancla, que vuelve;  4. (365) GAG 4: con «earthquakes» tiembla todo, saltan tejas y rueda un ánfora, y el gato sigue dormido con una
//    teja encima; Atom, agarrado al mástil;  5. (400 a 700) el agua sube escalón a escalón: Atom la devuelve al mar a cubos, hasta que flota;
// 6. (1996) Goddio se ajusta la máscara en el barco, saluda y se deja caer de espaldas; la salpicadura moja a Atom;  7. (1996) mitad y mitad: baja
//    entre los rayos, el banco de peces se abre a su paso y su linterna encuentra las ruinas;  8. (1998) limpia con la mano la cara de la esfinge;
//    la nube de arena espanta al pulpo, que se cambia de sitio;  9. (1998) la isla del templo de Isis: las linternas la recorren; con «only a
//    matter of time» la tumba se dibuja en luz sobre el hueco vacío, y se apaga;
// 10. (2026) Atom, con el casco de buzo antiguo, levanta la jarra y mira dentro: sale el pulpo y se le sienta en el casco.''', r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const a = (s) => en('ola', (s - 1.5) / 19.942), b = (s) => en('buzo', (s - 21.842) / 22.639);
const P2 = a(6.85), P3 = a(11.06), P4 = a(14.6), P5 = a(18.12), P6 = b(21.72), P7 = b(25.7), P8 = b(30.86), P9 = b(34.42), P10 = b(40.4);

// ── piezas de la escena ──
const cl = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), su = (u) => { u = cl(u); return u * u * (3 - 2 * u); }, bi = Math.round, li = (t, p, q) => cl((t - p) / Math.max(1e-6, q - p));
const az = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const K = hex('#1c1420'), BL = hex('#ffffff'), ESP = hex('#e8fbff'), B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (p, q, k) => (0xff000000 | (bi(((p >> 16) & 255) * (1 - k) + ((q >> 16) & 255) * k) << 16) | (bi(((p >> 8) & 255) * (1 - k) + ((q >> 8) & 255) * k) << 8) | bi((p & 255) * (1 - k) + (q & 255) * k)) >>> 0;
const ramas = (...c) => c.map((x) => hex(x));
const TELA = { rojo: ramas('#7e2620', '#b8402e', '#dc6a46', '#f09a70'), crema: ramas('#a8987a', '#d8caa6', '#f2e8cc', '#fffaf0'), azul: ramas('#274a78', '#3c70a8', '#64a0d0', '#a0cce8'), oro: ramas('#9a6a20', '#d09a34', '#f0c860', '#fff0a8') };
const BARRO = ramas('#6e2c1a', '#a44a28', '#cc6e3c', '#ec9a62', '#ffc890'), HIERRO = ramas('#2c2a34', '#4c4e5c', '#747a8a', '#a8b0bc');
const sombra = (x, y, w, f = 0.45) => { for (let j = -2; j <= 2; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / 2.4) ** 2 < 1 && dit(bi(x + i), bi(y + j)) < f + 0.2) R.pset(bi(x + i), bi(y + j), mez(R.pget(bi(x + i), bi(y + j)), K, 0.6)); };
const habla = (t, v = 7, f = 0) => Math.sin(t * v + f) > 0;
const atom = (x, s, t, o = {}) => T.AT.atom(R, x, s, t, o);
// un sprite de letras girado alrededor de (px, py), sus coordenadas dentro del dibujo, que va a parar a (X, Y)
const dib = (F, PAL, X, Y, ang = 0, px = F[0].length / 2, py = F.length, s = 1) => {
  const co = Math.cos(ang), si = Math.sin(ang), r = Math.ceil((F.length + F[0].length) * s);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const u = Math.floor((i * co + j * si) / s + px), v = Math.floor((-i * si + j * co) / s + py), c = F[v]?.[u]; if (c && c !== '.') R.pset(bi(X + i), bi(Y + j), PAL[c]); }
};
// un personaje girado: pinta(px, py) lo dibuja con su punto de apoyo en (160, 100) y aquí se copia girado en (X, Y); devuelve cómo pasar un punto
const AUX = R.nuevo(), HUE = 0x01020304;
const gira = (pinta, X, Y, ang) => {
  AUX.fill(HUE); const prev = R.usar(AUX), g = pinta(160, 100); R.usar(prev); const co = Math.cos(ang), si = Math.sin(ang);
  for (let j = -46; j <= 46; j++) for (let i = -46; i <= 46; i++) { const u = bi(i * co + j * si) + 160, v = bi(-i * si + j * co) + 100, c = AUX[v * 320 + u]; if (c !== HUE) R.pset(bi(X + i), bi(Y + j), c); }
  return { g, en: ([x, y]) => [X + (x - 160) * co - (y - 100) * si, Y + (x - 160) * si + (y - 100) * co] };
};
// una burbuja y una gota
const burb = (x, y, r) => { x = bi(x); y = bi(y); if (r < 1) { R.pset(x, y, ESP); return; } for (let q = 0; q < 6.28; q += 0.7 / r) R.pset(bi(x + Math.cos(q) * r), bi(y + Math.sin(q) * r), hex('#a8e4f0')); R.pset(bi(x - r * 0.4), bi(y - r * 0.4), BL); };
const salpica = (x, y, t, t0, n = 26, al = 26, an = 20, sem = 1) => { const v = t - t0; if (v < 0 || v > 1.1) return; for (let k = 0; k < n; k++) { const vx = (az(k, 1, sem) - 0.5) * 2 * an * 1.7, vy = al * (1.5 + az(k, 2, sem) * 1.9), X = x + vx * v, Y = y - vy * v + 95 * v * v; if (Y > y + 2) continue; const g = az(k, 3, sem) > 0.6; R.pset(bi(X), bi(Y), g ? BL : hex('#a8dcee')); R.pset(bi(X), bi(Y) + 1, hex('#5aa8cc')); if (g) R.pset(bi(X) + 1, bi(Y), ESP); } };
// una nube de polvo o de arena: un disco tramado con luz arriba a la izquierda (a 0–1: cuánto tapa)
const nube = (x, y, r, k, C) => { if (k <= 0.02 || r < 1) return; for (let j = -bi(r); j <= r; j++) for (let i = -bi(r); i <= r; i++) { const d = (i * i + j * j) / (r * r); if (d > 1) continue; const X = bi(x + i), Y = bi(y + j); if (k * 1.35 * (1 - d * d) < dit(X, Y)) continue; const lu = 1.6 - (i * 0.6 + j) / r * 1.3 + (dit(X, Y) - 0.5) * 0.9; R.pset(X, Y, C[cl(Math.floor(lu), 0, C.length - 1)]); } };
const POLVO = ramas('#8e7c66', '#b8a688', '#dccdac', '#f6ecd2'), ARENA = ramas('#5c7a72', '#8a9c84', '#b8bc98', '#dcd8b0');
// la pantalla entera, que tiembla dx, dy px (los bordes se repiten: no queda ni un píxel sin pintar)
const sacude = (dx, dy) => { dx = bi(dx); dy = bi(dy); if (!dx && !dy) return; const B = R.buf, c = B.slice(); for (let y = 0; y < 180; y++) { const v = cl(y - dy, 0, 179) * 320; for (let x = 0; x < 320; x++) B[y * 320 + x] = c[v + cl(x - dx, 0, 319)]; } };
const cuerda = (P, c0 = '#e0c080', c1 = '#8a6434') => { const A = hex(c0), B = hex(c1); let n = 0; for (let k = 1; k < P.length; k++) { const [x0, y0] = P[k - 1], [x1, y1] = P[k], m = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i < m; i++, n++) { const x = bi(x0 + (x1 - x0) * i / m), y = bi(y0 + (y1 - y0) * i / m); R.pset(x, y + 1, K); R.pset(x, y, n % 4 < 2 ? A : B); } } };

// ── 1 · el muelle, antes y después de la guerra (270) ──
const huye = a(3.72), piedra = a(4.42), cae = a(4.96), vuelve = a(5.58), alza = a(6.2);
const MACETA = ['......r..r.......', '...rr.rR.rr..r...', '..rRRrrrrRRrrRr..', '..rRRr.v.rRRrrr..', '.r.rr.vv.vrr.v.r.', 'rRr.v.vv.v.v.vrRr', '.rv.vv.vvv.vvv.r.', '.vvv.vvvvvvvv.vv.', '...vvVvVvvVvvv...', '....kvvvVvvvk....', '.kkkkkkkkkkkkkkk.', '.kLLbbbbbbbbbddk.', '.kLbbbbbbbbbbddk.', '.kkkkkkkkkkkkkkk.', '..kLLbbbbbbbddk..', '..kLbbwwbwwbbdk..', '..kLbwbbwbbwbdk..', '...kLbbbbbbbdk...', '...kLbbbbbbddk...', '...kkLbbbbbdkk...', '....kbbbbbddk....', '....kkkkkkkkk....'];
const PMAC = { r: hex('#d83a34'), R: hex('#ff8a6a'), v: hex('#3f8a44'), V: hex('#7ac05a'), w: hex('#fff0c0'), k: K, L: BARRO[4], b: BARRO[2], d: BARRO[1] };
const M0 = R.nuevo(), M1 = R.nuevo();
const jarrita = (x, y, ang) => dib(['.kkkk..', 'kLbbdkk', '.kbbk.k', 'kLbbdkk', 'kLbbbdk', 'kLbbbdk', '.kbbdk.', '..kkk..'], PMAC, x, y, ang, 3.5, 4);
const p1 = (t) => {
  const O0 = { encuadre: 'muelle', epoca: 0 }, O1 = { encuadre: 'muelle', epoca: 1 }, rf = 268 * Math.pow(li(t, cae, cae + 1.0), 0.8), d = (x, y) => Math.hypot(x - 116, (y - 62) * 1.25), roto = t > cae + 1.05;
  const tb = t > huye - 0.12 && t < huye + 0.35 ? Math.sin(t * 50) * 1.1 : t > cae && t < cae + 0.6 ? Math.sin(t * 46) * 2.6 * (1 - li(t, cae, cae + 0.6)) : 0;
  const antes = () => {
    T.muelle(R, t, O0);
    // la vecina y su niño charlan; con el temblor se vuelven y salen corriendo hacia la derecha
    const asusta = t > huye, h1 = li(t, huye + 0.42, huye + 1.75), h2 = li(t, huye + 0.2, huye + 1.35), juega = 128 + (Math.sin(t * 2.2 - 1.2) * 0.5 + 0.5) * 15;
    const vx = lerp(152, 330, h1 * h1 * 0.4 + h1 * 0.6), rx = lerp(180, 334, h2 * h2 * 0.4 + h2 * 0.6), nx = asusta ? lerp(132, vx - 17, su(li(t, huye + 0.2, huye + 0.6))) : juega - 4, hn = h1;
    sombra(vx + 7, 150, 7); R.actor(EL.vecina2CL, bi(vx), 150, t, { dir: h1 > 0 ? 1 : asusta ? -1 : -1, anda: h1 > 0, habla: !asusta && habla(t), sorpresa: asusta, dedo: !asusta && t > 2.1 && t < 3.1 });
    sombra(rx + 7, 152, 7); const riega = !asusta, r = R.actor(EL.vecino1CL, bi(rx), 152, t, { dir: 1, anda: h2 > 0, sonrisa: riega, sorpresa: asusta, sostiene: riega ? [bi(rx) + 20, 135 + bi(Math.sin(t * 2) * 1)] : undefined });
    if (riega) { const [mx, my] = r.mano; jarrita(mx + 3, my - 2, 0.75 + Math.sin(t * 2) * 0.1); for (let k = 0; k < 7; k++) { const f = (t * 2.2 + k / 7) % 1; R.pset(bi(mx + 7 + f * 3), bi(my + 1 + f * 9), k & 1 ? hex('#4a9ad8') : ESP); } }
    else { const f = li(t, huye, huye + 0.4); jarrita(lerp(200, 193, f), lerp(132, 150, f * f), 0.7 + f * 2.2); }
    sombra(209, 154, 9, 0.4); dib(MACETA, PMAC, 209, 155);
    sombra(nx + 7, 157, 6); R.actor(EL.ninoCL, bi(nx), 157, t, { dir: asusta ? (hn > 0 ? 1 : -1) : Math.cos(t * 2.2 - 1.2) > 0 ? 1 : -1, anda: !asusta || hn > 0, sonrisa: !asusta, sorpresa: asusta });
    T.muelleDelante(R, t, O0);
  };
  const despues = () => {
    T.muelle(R, t, O1);
    // el vecino vuelve, encuentra la maceta tumbada y la pone de pie
    const v = su(li(t, vuelve, vuelve + 0.62)), x = lerp(312, 225, v), u = su(li(t, alza, alza + 0.42)), ang = lerp(-1.62, 0, u) + (t > alza + 0.42 ? Math.sin((t - alza) * 16) * 0.13 * (1 - li(t, alza + 0.42, alza + 0.9)) : 0), llega = t > vuelve + 0.62;
    sombra(207 - (1 - u) * 8, 155, 11, 0.4); for (const [i, j] of [[-25, 1], [-21, 2], [-29, 0], [-18, 1], [-32, 2]]) { R.pset(209 + i, 154 + j, PMAC.r); R.pset(210 + i, 154 + j, PMAC.R); }
    sombra(x + 7, 153, 7); R.actor(EL.vecino1CL, bi(x), 153, t, { dir: -1, anda: v > 0 && v < 1, triste: t < alza + 0.3, sonrisa: t > alza + 0.3, sostiene: llega && t < alza + 0.62 ? [bi(209 + Math.sin(ang) * 10 + 6), bi(150 - Math.cos(ang) * 10)] : undefined });
    dib(MACETA, PMAC, 209 + (1 - u) * 5, 155 - Math.abs(Math.sin(ang)) * 7, ang);
    T.muelleDelante(R, t, O1);
  };
  if (rf <= 0) antes(); else if (roto) despues(); else { const prev = R.usar(M0); antes(); R.usar(M1); despues(); R.usar(prev); const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; B[i] = d(x, y) + (az(x >> 2, y >> 2, 5) - 0.5) * 14 < rf ? M1[i] : M0[i]; } }
  // la piedra, y el polvo que levanta: un anillo de nubes que avanza y se deshace
  if (t > piedra && t < cae) { const u = li(t, piedra, cae), PY = (q) => 68 - Math.sin(q * 2.83) * 35 - q * 1, x = lerp(-10, 116, u), y = PY(u); for (let k = 1; k < 7; k++) { const q = Math.max(0, u - k * 0.035); R.disco(lerp(-10, 116, q), PY(q), 2.4 - k * 0.3, POLVO[1 + k % 2]); } dib(['....kkkkkk....', '..kkWWWggkkk..', '.kWWWWgggGGGk.', '.kWWWggSGGGGk.', 'kWWWgggGSGGGGk', 'kWWgggggGSGGSk', 'kWgggGgGGGSGSk', 'kgggGGGGGGGSSk', '.kgGGWGGGGSSSk', '.kkGGGGGGSSSk.', '..kkGGSSSSkk..', '....kkkkkk....'], { k: K, W: hex('#f4ecd8'), g: hex('#c8bca0'), G: hex('#9c8e76'), S: hex('#6e6252') }, x, y, t * 9, 7, 6, 1.15); }
  if (t > cae && t < cae + 1.75) for (let k = 0; k < 64; k++) { const an = az(k, 1, 7) * 6.28, r0 = rf * (0.62 + az(k, 2, 7) * 0.42), x = 116 + Math.cos(an) * r0, y = 62 + Math.sin(an) * r0 * 0.8 + az(k, 3, 7) * 6; if (y < 30 && x < 180 || x > 270 && y < 48) continue; if (y > 176 || x < -10 || x > 330) continue; const q = li(t, cae, cae + 1.75); nube(x, y - q * 6, 9 + az(k, 4, 7) * 11 + q * 6, (1 - q) * 1.05, POLVO); }
  if (t > cae && t < cae + 1.1) for (let k = 0; k < 16; k++) { const v = t - cae, x = 116 + (az(k, 1, 8) - 0.4) * 130 * v, y = 58 - (20 + az(k, 2, 8) * 60) * v + 170 * v * v; if (y < 156) { const s = az(k, 3, 8) > 0.5 ? 2 : 1; R.rect(bi(x), bi(y), bi(x) + s + 1, bi(y) + s, K); R.rect(bi(x), bi(y), bi(x) + s, bi(y) + s - 1, POLVO[3]); } }
  if (tb) sacude(Math.abs(tb) > 1.2 ? tb * 0.6 : 0, tb);
};

// ── 2 · la azotea, el día del maremoto (365) ──
const ve = a(7.72), baja = a(8.35), coge = a(8.95), corre = a(9.35), sale = a(10.75), CX = (t) => { const u = li(t, corre, sale); return lerp(178, 356, u * u * 0.45 + u * 0.55); };
const CESTA = ['..RRccc.aa..', '.RRrCccaaAa.', 'kRrrCCcaAAak', 'kkkkkkkkkkkk', 'kmMmMmMmMmMk', 'kMmMmMmMmMmk', 'kmMmMmMmMmMk', '.kMmMmMmMmk.', '.kmMmMmMmMk.', '..kkkkkkkk..'], PCES = { k: K, R: TELA.rojo[2], r: TELA.rojo[1], c: TELA.crema[3], C: TELA.crema[1], a: TELA.azul[3], A: TELA.azul[1], m: hex('#c89a54'), M: hex('#8a5e2a') };
// las prendas cuelgan de la cuerda (P(u) da el punto u 0–1), tendidas con dos pinzas; ti: lo que tira hacia atrás al correr
const prenda = (P, u0, u1, alt, C, t, k, ti = 0, manga = false) => {
  const [ax, ay] = P(u0), [bx, by] = P(u1), n = Math.max(2, bi(Math.abs(bx - ax)));
  for (let i = 0; i <= n; i++) { const f = i / n, x0 = ax + (bx - ax) * f, y0 = ay + (by - ay) * f + 1, L = bi(alt * (manga && (f < 0.24 || f > 0.76) ? 0.42 : 1) + Math.sin(t * 2.4 + f * 3 + k) * 1.4); for (let j = 0; j <= L; j++) { const q = j / alt, x = bi(x0 - ti * q * q * 10 + Math.sin(t * (2.6 + ti * 6) + q * 3 + k) * q * (1.2 + ti * 3)), y = bi(y0 + j - ti * q * 4), bo = i === 0 || i === n || j === L; R.pset(x, y, bo ? K : C[cl(Math.floor(1.9 + Math.sin(f * 7 + t * 1.8 + k + q) * 1.1 + (dit(x, y) - 0.5) * 0.8 - (j > L - 3 ? 0.8 : 0)), 0, 3)]); } }
  for (const f of [0.14, 0.86]) { const x = bi(ax + (bx - ax) * f), y = bi(ay + (by - ay) * f); R.rect(x, y - 2, x, y + 2, hex('#e8c078')); R.pset(x + 1, y + 1, K); R.pset(x + 1, y, hex('#8a5e2a')); }
};
const p2 = (t) => {
  const O = { encuadre: 'ola', ola: lerp(0.1, 1, su(li(t, a(7.1), a(10.7)))) }; T.plaza(R, t, O);
  const corriendo = t > corre, X = CX(t), suelta = a(9.72), en0 = [68, 101], fin = corriendo ? [X - 6, 142 - Math.abs(Math.sin(t * 14)) * 2] : t > coge ? [lerp(168, 172, li(t, coge, corre)), lerp(101, 141, su(li(t, coge, corre)))] : [168, 101];
  const ini = t > suelta ? [Math.max(68, CX(t - 0.5) - 106), lerp(101, 128, su(li(t, suelta, suelta + 0.35)))] : en0, tenso = corriendo && t < suelta ? li(t, corre, suelta) : 0, ti = corriendo ? cl((t - corre) * 2) : 0;
  // el palo de la derecha, su piedra y la cuerda con la ropa
  for (let y = 98; y < 157; y++) { R.pset(167, y, K); R.pset(168, y, hex('#c08a4a')); R.pset(169, y, hex('#8a5a2c')); R.pset(170, y, K); } R.rect(163, 154, 174, 159, K); R.rect(164, 155, 173, 158, hex('#c8b490')); R.rect(164, 155, 173, 155, hex('#ece0c4')); sombra(172, 160, 9);
  const P = (u) => [ini[0] + (fin[0] - ini[0]) * u, ini[1] + (fin[1] - ini[1]) * u + Math.sin(u * 3.1416) * (6 * (1 - tenso)) + (ti > 0 ? Math.sin(u * 9 - t * 16) * 1.6 : 0)];
  const L = []; for (let k = 0; k <= 24; k++) L.push(P(k / 24)); cuerda(L);
  prenda(P, 0.08, 0.25, 27, TELA.rojo, t, 1, ti, true); prenda(P, 0.32, 0.46, 20, TELA.azul, t, 3, ti); prenda(P, 0.5, 0.64, 24, TELA.oro, t, 5, ti);
  // la camisa que está tendiendo: al ver la ola se queda colgando de una punta
  if (t < coge) { const g = su(li(t, ve + 0.12, ve + 0.4)); if (g <= 0) prenda(P, 0.7, 0.88, 24, TELA.crema, t, 7, 0, true); else { const [hx, hy] = P(0.7); for (let j = 0; j < 27; j++) for (let i = -4; i <= 4; i++) { const w = 1.5 + Math.min(3, j * 0.35), x = bi(hx + i + Math.sin(t * 5 + j * 0.2) * (1 - g * 0.4) * j * 0.16); if (Math.abs(i) <= w) R.pset(x, bi(hy + 1 + j), Math.abs(i) > w - 1 || j > 25 ? K : TELA.crema[cl(2 - Math.floor(i / 3), 0, 3)]); } R.rect(bi(hx), bi(hy) - 2, bi(hx), bi(hy) + 2, hex('#e8c078')); } }
  // el taburete, que se vuelca al bajar de un salto
  const vu = su(li(t, baja, baja + 0.35)); if (vu <= 0) { sombra(151, 163, 9); T.c_gagCL(R, 151, 163, t, { pieza: 'taburete' }); } else { sombra(139, 164, 9); T.c_gagCL(R, lerp(151, 143, vu), 163 - Math.sin(vu * 3.14) * 5 - vu * 5, t, { pieza: 'taburete', ang: -vu * 1.57, sinSombra: true }); }
  // la cesta, en el suelo hasta que la coge
  if (t < coge + 0.12) { sombra(190, 164, 11); dib(CESTA, PCES, 190, 164, 0, 6, 10, 1.7); }
  // la camisa, arrancada de la cuerda, cae en la cesta
  { const w = li(t, coge, coge + 0.24); if (t >= coge && w < 1) dib(['.kkk..kk.', 'kccCkkcck', 'kcCcccCck', '.kccCcck.', '.kcCccCk.', '..kkkkk..'], PCES, lerp(146, 189, w), lerp(118, 150, w) - Math.sin(w * 3.14) * 16, w * 5, 4.5, 3, 1.4); }
  // Atom: de puntillas en el taburete; mira; salta al suelo; coge la cesta y se va con la cuerda detrás
  const sB = li(t, baja, baja + 0.36), ax = corriendo ? X : t < baja ? 151 : lerp(lerp(151, 164, sB), 178, su(li(t, baja + 0.36, coge))), ay = t < baja ? 149 : lerp(149, 165, sB) - Math.sin(sB * 3.14) * 9;
  if (t >= baja) sombra(ax, 165, 9);
  const r = atom(ax, ay, t, { s: 1.5, dir: t < ve ? 1 : t < baja ? -1 : 1, pose: t < ve ? 'brazos' : t < baja ? 'quieto' : corriendo || (sB >= 1 && t < coge) ? 'camina' : t < coge ? 'brazos' : 'sostiene', cara: t < ve ? 'sonrisa' : 'sorpresa' });
  if (t >= coge + 0.12) dib(CESTA, PCES, r.centro[0] + 1, r.centro[1] - 5 - Math.abs(Math.sin(t * 14)) * (corriendo ? 2 : 0), corriendo ? -0.08 + Math.sin(t * 14) * 0.07 : 0, 6, 10, 1.7);
  // la pinza que se le cae y rebota; y la que pierde al correr
  { const v = t - ve - 0.05; if (v > 0 && v < 1.5) { const y0 = 126, c1 = Math.sqrt((162 - y0) / 150), y = v < c1 ? y0 + 150 * v * v : 162 - Math.abs(Math.sin((v - c1) * 7)) * 10 * Math.max(0, 1 - (v - c1) * 1.6), x = 140 - Math.min(v, 0.9) * 14; dib(['kkkk', 'koOk', 'koOk', 'kOOk', 'koOk', 'koOk', 'kkkk'], { k: K, o: hex('#fff0b8'), O: hex('#d8a050') }, x, y, v < 1 ? v * 11 : 1.57, 2, 3.5, 1.2); } }
  T.plazaDelante(R, t, O);
};

// ── 3 · el barco encima del tejado (365) ──
const mira3 = a(12.72), empuja = a(12.05), entra3 = P3 + 0.1;
const ANCLA = ['.....kkk.....', '....kLhdk....', '.....kkk.....', 'kkkkkkkkkkkkk', 'kwWWwWWwWWwwk', 'kkkkkkkkkkkkk', '.....khk.....', '.....khk.....', '.....khk.....', '.....khk.....', 'k....khk....k', 'kk...khk...kk', 'khk..khk..kdk', 'kLhk.khk.khdk', '.kLhhhhhhhdk.', '..kkLhhhdkk..', '....kkhkk....', '......k......'], PANC = { k: K, L: HIERRO[3], h: HIERRO[2], d: HIERRO[1], w: hex('#7a4e26'), W: hex('#b8803e') };
const p3 = (t) => {
  const O = { encuadre: 'techo' }; T.muelle(R, t, O);
  // la vecina se asoma, empuja el ancla que cuelga delante de su ventana, y el ancla vuelve: se agacha y vuelve a asomarse
  const v = t - empuja, osc = v < 0 ? Math.sin(t * 1.6) * 0.03 : -Math.sin(v * 3.4) * 0.62 * Math.exp(-v * 0.32), ag = su(li(v, 0.98, 1.12)) - su(li(v, 1.75, 1.95)), alto = su(li(t, P3 + 0.25, P3 + 0.6)) - ag;
  const em = v > -0.34 && v < 0.26, qe = em ? 1 - Math.abs(li(v, -0.34, 0.26) * 2 - 1) : 0;   // al empujar, el brazo sale de la ventana
  R.recorte([em ? 94 : 108, 99, 121, 115]); R.actor(EL.vecina2CL, 107, bi(lerp(142, 124, alto)), t, { dir: -1, sorpresa: v > 0.55 && v < 1.1, enfado: v < 0.2 && v > -0.7, habla: v > 1.95 && habla(t, 9), quieto: true, sostiene: em ? [bi(106 - qe * 8), 109] : undefined }); R.recorte(null);
  R.rect(106, 115, 123, 117, K); R.rect(106, 115, 123, 116, hex('#fffaf0'));   // el alféizar, delante de ella
  { const px = 101, py = 66, L = 33, ex = px + Math.sin(osc) * L, ey = py + Math.cos(osc) * L; cuerda([[px, py], [ex, ey]]); dib(ANCLA, PANC, ex, ey - 1, -osc, 6.5, 0, 1.15); }
  // los vecinos de la calle: una señala y el niño salta; el dueño sale por su puerta tan tranquilo, se vuelve, mira y da un salto
  const s = su(li(t, P3 + 0.15, mira3 - 0.35)), dx = lerp(151, 126, s), dy = lerp(158, 168, s), ha = t > mira3, br = ha ? Math.max(0, Math.sin(li(t, mira3, mira3 + 0.42) * 3.1416)) * 11 : 0;
  sombra(60, 164, 7); R.actor(EL.vecina4CL, 53, 164, t, { dir: 1, dedo: Math.sin(t * 2.4) > -0.5, habla: habla(t, 8) });
  { const j = Math.abs(Math.sin(t * 5.2)) * 6; sombra(90, 169, 6); R.actor(EL.ninoCL, 83, 169, t, { dir: 1, salto: bi(j), sonrisa: true, brazos: j > 2.4 }); }
  if (s > 0.12) sombra(dx + 7, dy, 7); if (s < 0.12) R.recorte([147, 128, 164, 158]); R.actor(EL.vecino3CL, bi(dx), bi(dy), t, { dir: ha ? 1 : s > 0 ? -1 : -1, anda: s > 0 && s < 1, salto: bi(br), sorpresa: ha, brazos: ha && t < mira3 + 1.1, sonrisa: !ha }); R.recorte(null);
  // Atom llega con la cesta de la ropa, frena y la cuerda le adelanta
  const e = li(t, entra3, a(12.15)), ax = lerp(338, 232, 1 - (1 - e) * (1 - e)), llega = e >= 1; sombra(ax, 169, 9);
  const r = atom(ax, 169, t, { s: 1.5, dir: -1, pose: llega ? 'sostiene' : 'camina', cara: 'sorpresa' }); dib(CESTA, PCES, r.centro[0], r.centro[1] - 5 - (llega ? 0 : Math.abs(Math.sin(t * 14)) * 2), llega ? 0 : 0.08, 6, 10, 1.7);
  T.muelleDelante(R, t, O);
  // el primer temblor: los charcos se rizan y cae polvo del barco
  if (t > a(14.15) && t < P4 - 0.04) { const q = Math.sin(t * 52) > 0 ? 1 : 0; sacude(0, q); }
};

// ── 4 · el gato del barco (365): GAG 4 ──
const tiembla = P4 + 0.2, para = a(17.32), golpe = a(16.55);
const TEJA = ['.kkkkkkk.', 'kLbbbbbdk', 'kLbbbbddk', 'kbbbbbddk', 'kkbbbddkk', '..kkkkk..'];
const ANF = ['...kkkkkkkkk......', '..kLLLLLLLbbkk.kk.', 'kkLLoobbbbbbbbkkLk', 'kbbbOObbbbbbbbbbbk', 'kkbbOObbbbbbbddkdk', '..kbddddddddbkk.kk', '...kkkkkkkkkk.....'];
const p4 = (t) => {
  const O = { encuadre: 'techo', camara: 'cerca', gato: true }, f = li(t, tiembla, tiembla + 0.2) * (1 - su(li(t, para - 0.25, para + 0.1))), dy0 = f * (Math.sin(t * 47) * 2 + Math.sin(t * 31) * 1.2) + (t > golpe && t < golpe + 0.3 ? 4 * (1 - li(t, golpe, golpe + 0.3)) : 0), dx0 = f * Math.sin(t * 39) * 2.2;
  T.muelle(R, t, O);
  // el agua que salta del cubo, la nube de los tejados del fondo
  if (f > 0.1) { for (let k = 0; k < 12; k++) { const q = (t * 1.7 + az(k, 1, 21)) % 1; R.pset(bi(243 + (az(k, 2, 21) - 0.5) * 26 * q * 1.4), bi(100 - Math.sin(q * 3.14) * (7 + az(k, 3, 21) * 10)), k & 1 ? ESP : hex('#5aa8d8')); } for (let k = 0; k < 7; k++) { const q = (t * 0.9 + az(k, 4, 21)) % 1; nube(56 + k * 33 + az(k, 5, 21) * 8, 90 - q * 9, 3 + q * 6, (1 - q) * 0.75 * f, POLVO); } }
  // la burbuja de su nariz: crece y mengua, a su ritmo, pase lo que pase
  { const u = 0.5 + 0.5 * Math.sin(t * 2.3), r = 2 + u * 3.4, x = 138 - r * 0.7, y = 110 - r * 0.3; R.disco(x, y, r + 1, K); R.disco(x, y, r, hex('#9adcf0')); R.disco(x + r * 0.2, y + r * 0.25, r * 0.6, hex('#c8f0fa')); R.pset(bi(x - r * 0.4), bi(y - r * 0.4), BL); R.pset(bi(x - r * 0.4) + 1, bi(y - r * 0.4), BL); }
  // el ánfora que rueda de un lado a otro y choca con el mástil
  { const w = t - tiembla, x = w < 0.9 ? lerp(104, 212, li(w, 0, 0.9)) : w < 1.7 ? lerp(212, 128, su(li(w, 0.9, 1.7))) : w < 2.4 ? lerp(128, 176, su(li(w, 1.7, 2.4))) : 176 - su(li(w, 2.4, 2.9)) * 6, gi = x * 0.35; sombra(x, 134, 11); const F = ANF.map((l, j) => l.replace(/o|O/g, () => ((j + Math.floor(gi)) % 3 ? 'o' : 'O'))); dib(F, { k: K, L: BARRO[4], b: BARRO[2], d: BARRO[1], o: hex('#fff0c0'), O: hex('#e8b850') }, x, 134 - Math.abs(Math.sin(gi)) * 1.4, 0, 9, 7, 1.35); }
  // Atom, agarrado al mástil: ondea como una bandera; al parar, cae de pie y mira al gato
  const fin = t > para, cu = su(li(t, tiembla, tiembla + 0.3)) * (1 - su(li(t, para - 0.05, para + 0.25)));
  if (cu > 0.02) { sombra(214, 122, 12, 0.2); gira((px, py) => atom(px, py + 20, t, { s: 1.5, dir: -1, pose: 'brazos', cara: 'sorpresa' }), lerp(206, 200, cu), lerp(101, 88, cu) + Math.sin(t * 21) * 2 * f, (-1.42 + Math.sin(t * 13) * 0.3) * cu); }
  else { const q = li(t, para + 0.2, para + 0.5); sombra(210, 121, 9); atom(lerp(207, 211, q), 121, t, { s: 1.5, dir: -1, pose: !fin ? 'sostiene' : q >= 1 ? 'piensa' : 'quieto', cara: 'normal' }); }
  // las tejas que saltan del alero; una le cae encima al gato, y ahí se queda
  const PT = { k: K, L: BARRO[4], b: hex('#d8583a'), d: BARRO[1] };
  for (let k = 0; k < 9; k++) { const t0 = tiembla + 0.1 + az(k, 1, 23) * 1.9, w = t - t0; if (w < 0 || w > 1.2) continue; const x = 34 + k * 31 + (az(k, 2, 23) - 0.5) * 26 * w, y = 158 - (70 + az(k, 3, 23) * 55) * w + 120 * w * w; if (y < 184) dib(TEJA, PT, x, y, w * (6 + az(k, 4, 23) * 6) * (k & 1 ? 1 : -1), 4.5, 3, 1.3); }
  { const w = li(t, a(15.55), a(16.2)), x = lerp(120, 157, w), y = lerp(158, 101, w) - Math.sin(w * 3.1416) * 44; if (w > 0) dib(TEJA, PT, x, w < 1 ? y : 101 + (Math.sin(t * 2.6) > 0.6 ? 0 : 0), w < 1 ? w * 12.566 : 0.12, 4.5, 3, 1.5); }
  T.muelleDelante(R, t, O); sacude(dx0, dy0);
};

// ── 5 · el agua que sube, siglo a siglo (400 a 700) ──
const S0 = P5 + 0.12, S1 = a(21.15), subeEn = (t) => { const u = li(t, S0, S1), n = 5, k = Math.min(n - 1, Math.floor(u * n)); return 0.1 + 0.9 * (k + su(cl((u * n - k) * 1.35))) / n; };
const CUBO = ['.kkkkkkk.', 'kwWwwwwdk', 'kkkkkkkkk', 'kLbbbbbdk', 'kkkkkkkkk', '.kLbbbdk.', '.kLbbbdk.', '.kkkkkkk.'], PCUB = { k: K, w: hex('#8ad0ec'), W: BL, L: hex('#d8a05c'), b: hex('#a8702e'), d: hex('#744a1c') };
const GATO = ['..k...k.......', '.kOk.kOk......', '.kOOkOOk......', 'kOOSOOOOk.....', 'kGOOGOOOk.....', 'kWWOOOOSk.....', 'kpWWOOOk......', '.kWWOOOk......', '..kOOOOOk.....', '..kWOSOOOk....', '..kWOOOSOOk...', '..kWWOOOSOk...', '..kWWOOOOOOk..', '..kWOkOOSOOk..', '..kWOkWOOOOk..', '..kkkkkkkkkk..'], PGAT = { k: K, O: hex('#f0a848'), S: hex('#c87828'), W: hex('#fff6e4'), G: hex('#4a9a3a'), p: hex('#e87a8a') };
const gatito = (x, y, t) => { const C = 0.5 + 0.5 * Math.sin(t * 2.1); for (const [c, g] of [[K, 1], [PGAT.O, 0]]) for (let i = 0; i <= 14; i++) { const q = i / 14, X = x + 5 + q * 7, Y = y - 2 - Math.sin(q * 2.4) * (3 + C * 7); R.rect(bi(X) - g, bi(Y) - g, bi(X) + 1 + g, bi(Y) + g, c === K ? K : q > 0.75 ? PGAT.S : c); } dib(GATO, (t * 0.4) % 1 < 0.06 ? { ...PGAT, G: K } : PGAT, x, y, 0, 6, 16); };
const p5 = (t) => {
  const u = subeEn(t), O = { encuadre: 'muelle', camara: 'cerca', epoca: 3, sube: u }, W = 172 - 72 * u; T.muelle(R, t, O);
  gatito(262, 85, t);   // el gato, ahora en la cabeza del león: ve llegar a los peces
  // Atom saca agua con el cubo y la tira al mar, una vez y otra, hasta que le llega y lo levanta
  const flota = W < 124, ciclo = (t - P5) / 0.86, c = ciclo % 1, tira = !flota && c > 0.45 && c < 0.8, y = Math.min(128, W + 5 + Math.sin(t * 3) * 1.2), x = flota ? 86 + Math.sin(t * 1.6) * 3 : 88;
  if (!flota) sombra(x, 128, 9);
  const r = atom(x, y, t, { s: 1.5, dir: 1, pose: flota ? 'brazos' : tira ? 'senala' : 'sostiene', cara: flota ? 'sorpresa' : 'normal' });
  if (!flota) { dib(CUBO, PCUB, r.mano[0] + (tira ? 5 : 3), r.mano[1] + 4, tira ? 1.25 : c > 0.8 || c < 0.15 ? 0.35 : 0, 4.5, 4, 1.25); }
  for (let q = 0; q < 3; q++) { const w = t - (P5 + (q + 0.5) * 0.86); if (w > 0 && w < 0.7 && P5 + (q + 0.5) * 0.86 < S1 && 172 - 72 * subeEn(P5 + (q + 0.5) * 0.86) >= 124) for (let k = 0; k < 26; k++) { const X = 108 + (34 + az(k, 1, 31) * 50) * w, Y = 112 - (26 + az(k, 2, 31) * 40) * w + 150 * w * w; if (Y < W) { R.pset(bi(X), bi(Y), k % 3 ? hex('#8ad0ec') : BL); R.pset(bi(X) + 1, bi(Y), hex('#4a9ac8')); R.pset(bi(X), bi(Y) + 1, hex('#4a9ac8')); } } }
  if (flota) { const cx = 118 + Math.sin(t * 1.1) * 3; dib(CUBO, { ...PCUB, w: PCUB.d, W: PCUB.b }, cx, W + 3 + Math.sin(t * 2.4) * 1.4, Math.sin(t * 2) * 0.16, 4.5, 8, 1.5); const kx = bi(cx), ky = bi(W - 10 + Math.sin(t * 2.4) * 1.4); R.rect(kx - 3, ky, kx + 3, ky + 2, hex('#d8443a')); R.rect(kx - 2, ky - 1, kx + 2, ky - 1, hex('#ff8a6a')); R.pset(kx - 1, ky - 2, K); R.pset(kx + 1, ky - 2, K); const g = Math.sin(t * 7) > 0 ? 1 : 0; R.rect(kx - 6, ky - 2 - g, kx - 5, ky - g, hex('#d8443a')); R.rect(kx + 5, ky - 3 + g, kx + 6, ky - 1 + g, hex('#d8443a')); }
  T.muelleDelante(R, t, O);
};

// ── 6 · Goddio, en el barco (1996) ──
const sube6 = b(22.95), cae6 = b(24.35), agua6 = b(24.98);
const p6 = (t) => {
  const O = { encuadre: 'superficie' }; T.fondo(R, t, O);
  // detrás de la borda: el patrón, Atom y Goddio, que se ajusta la máscara
  R.actor(EL.vecinoHoy2CL, 136, 112, t, { dir: 1, sonrisa: true, habla: t > sube6 && t < cae6 && habla(t, 8), dedo: t > b(23.6) && t < agua6 });
  const moja = t > agua6 + 0.12; atom(167, 110, t, { s: 1.25, dir: 1, pose: t > sube6 && t < cae6 ? 'saluda' : 'quieto', cara: moja ? 'sorpresa' : 'sonrisa' });
  const antes = t < sube6, x0 = 184; if (antes) { const m = t < b(22.7) ? 1 : 0; R.actor(EL.goddioCL, x0, 112, t, { dir: -1, quieto: true, sostiene: m ? [x0 - 1, 97 + (Math.sin(t * 9) > 0 ? 1 : 0)] : undefined, sonrisa: true }); }
  T.fondoDelante(R, t, O);
  // sube a la borda, saluda y se deja caer de espaldas: una vuelta entera hasta el agua
  if (!antes && t < agua6) {
    const s = su(li(t, sube6, sube6 + 0.3)), u = li(t, cae6, agua6), an = 2.7 * u * (0.5 + 0.5 * u), X = lerp(x0 + 7, x0 + 26, u), Y = lerp(112, 104, s) - Math.sin(s * 3.14) * 4 - Math.sin(Math.min(1, u * 1.6) * 3.1416) * 7 + u * u * 34, sal = t > sube6 + 0.35 && t < cae6 - 0.25 && Math.sin(t * 13) > -0.35;
    if (u <= 0) { R.actor(EL.goddioCL, x0, bi(Y), t, { dir: -1, dedo: sal, sonrisa: true, habla: false }); aleta(x0 + 7, bi(Y), 0); }
    else gira((px, py) => { R.actor(EL.goddioCL, px - 7, py + 12, t, { dir: -1, quieto: true, sonrisa: true }); aleta(px, py + 12, Math.sin(t * 20) * 2); }, X, Y - 12, an);
  }
  // la salpicadura, los aros y las burbujas que quedan
  const sx = 211; if (t > agua6 - 0.03 && t < agua6 + 0.62) { const q = li(t, agua6 - 0.03, agua6 + 0.62), al = Math.sin(q * 3.1416) * 34; for (let k = 0; k < 11; k++) nube(sx + (k - 5) * 3.2 + (k - 5) * q * 3, 137 - al * (1 - Math.abs(k - 5) / 6.5) * (0.75 + az(k, 1, 43) * 0.4), 6 - q * 2, 1.2 - q * 0.9, ramas('#6ab4d8', '#a8dcee', '#e8fbff', '#ffffff')); }
  salpica(sx, 134, t, agua6, 70, 36, 26, 3); salpica(sx, 134, t, agua6 + 0.06, 60, 24, 44, 4);
  if (t > agua6) { const v = t - agua6; for (let k = 0; k < 3; k++) { const r = (v - k * 0.14) * 44; if (r > 1 && r < 44) for (let q = 0; q < 6.28; q += 0.04) if (Math.floor(q * 9 + k) % 3) { const X = bi(sx + Math.cos(q) * r), Y = bi(139 + Math.sin(q) * r * 0.26); if (Y > 134) { R.pset(X, Y, ESP); R.pset(X, Y + 1, hex('#8ccce4')); } } } for (let k = 0; k < 18; k++) { const q = (t * 1.6 + az(k, 1, 41)) % 1; burb(sx + (az(k, 2, 41) - 0.5) * 26, 141 - q * 4, k % 3 ? 1 : 0); } }
};
const AMA = hex('#f0c030'), AMAS = hex('#a87c18'); function aleta(x, y, g) { for (const [s, c, d] of [[-1, AMA, g], [1, AMAS, -g]]) for (let k = 0; k < 5; k++) { R.rect(x + s * 3 - 1 + bi(d * k / 5), y + k, x + s * 3 + 1 + bi(d * k / 5), y + k, k === 4 ? K : c); } }

// ── 7 · mitad y mitad: baja entre los rayos (1996) ──
const ANF7 = ['...kkkkk...', '...kLbdk...', '.kkkkkkkkk.', 'kbk.kLdk.kbk', 'kbk.kLdk.kbk', '.kbkkLdkkbk.', '..kkLbbdkk..', '..kLbbbbdk..', '.kLbbbbbbdk.', '.kLwbwbwbdk.', '.kwbwbwbwdk.', '.kLbbbbbbdk.', '.kLbbbbbbdk.', '..kLbbbbdk..', '..kLbbbbdk..', '...kLbbdk...', '...kLbbdk...', '....kbdk....', '....kkkk....'].map((l) => l.padEnd(12, '.'));
const DUNA = ramas('#4a6a68', '#668478', '#86a088', '#aabe9c');
const halla = b(28.75), POS7 = (t) => { const u = li(t, P7 + 0.1, b(30.0)), q = 1 - Math.pow(1 - u, 1.7); return [lerp(170, 222, q) + Math.sin(u * 7) * 5, lerp(76, 128, q)]; };
const PECES = Array.from({ length: 34 }, (_, k) => { const an = az(k, 1, 51) * 6.28, r = Math.sqrt(az(k, 2, 51)); return [Math.cos(an) * r * 50, Math.sin(an) * r * 25, k]; });
const pececito = (x, y, d, k, t) => { x = bi(x); y = bi(y); const C = k % 5 === 0 ? ['#fff4c0', '#f0c040', '#b07818'] : ['#ffffff', '#a8dcec', '#4a8cb0'], [c0, c1, c2] = C.map((c) => hex(c)), g = Math.sin(t * 12 + k) > 0 ? 1 : 0; for (let i = -3; i <= 3; i++) for (let j = -1; j <= 1; j++) if (Math.abs(i) < 3 || j === 0) R.pset(x + i, y + j, j < 0 ? c0 : j ? c2 : c1); R.pset(x + d * 2, y, K); R.pset(x - d * 4, y - 1 + g, c1); R.pset(x - d * 4, y + g, c2); R.pset(x - d * 5, y - 1 + g * 2, c1); };
const p7 = (t) => {
  const [x, y] = POS7(t), u = li(t, P7 + 0.1, b(30.0)), luz = su(li(t, b(27.4), halla)), foco = [252, 164], O = { encuadre: 'superficie', camara: 'cerca', ...(luz > 0 ? { foco, luz, desde: [x + 14, y + 7], radio: 30 } : {}) };
  T.fondo(R, t, O);
  // el ánfora medio enterrada: azul de lejos, y con su barro de verdad cuando le da la linterna
  { const f = (c) => mez(hex('#2a6a80'), c, luz), PA = { k: mez(hex('#123a50'), K, luz), L: f(BARRO[4]), b: f(BARRO[2]), d: f(BARRO[1]), w: f(hex('#fff0c0')) }; dib(ANF7, PA, 262, 178, -0.42, 6, 19, 1.7); for (let x = 236; x <= 280; x++) { const h0 = 174 - 6 * (1 - ((x - 258) / 23) ** 2) + Math.sin(x * 0.9) * 0.7; for (let y = Math.round(h0); y < 180; y++) { const v = 1.9 - (y - h0) * 0.22 - (x - 258) * 0.02 + (dit(x, y) - 0.5) * 1.1; R.pset(x, y, mez(DUNA[cl(Math.floor(v), 0, 3)], hex('#fff0c0'), luz * 0.16)); } } if (luz > 0.05) T.a_linterna(R, x + 14, y + 6, Math.atan2(158 - y - 6, 254 - x - 14), Math.hypot(158 - y - 6, 254 - x - 14) + 18, 0.34, 0.5 * luz, t); }
  // en la cubierta, la técnica se asoma y saluda; el compañero baja por el cabo
  R.actor(EL.tecnicaCL, 74, 48, t, { dir: 1, dedo: Math.sin(t * 3) > -0.2 && t < b(28.4), habla: habla(t, 6) && t > b(28.4), sonrisa: true });
  { const cy = lerp(88, 134, su(li(t, b(26.4), b(30.6)))), cx = 142 + Math.sin(cy * 0.03 + t * 0.5) * 1.6; nada(EL.buzoCL, cx - 13, cy, t, { dir: 1, sostiene: (p) => [p + 18, 90], ang: 0.1 }); }
  // el banco de peces, que se abre en dos cuando él pasa y se vuelve a cerrar
  const cb = [214 + Math.sin(t * 0.7) * 5, 108]; for (const [px, py, k] of PECES) { let X = cb[0] + px + Math.sin(t * 1.3 + k) * 2, Y = cb[1] + py + Math.sin(t * 1.9 + k * 2) * 1.5; const dx = X - (x - 4), dy = Y - y, d = Math.hypot(dx, dy * 1.2), q = cl(1 - d / 44); const e = q * 34; X += dx / (d + 1) * e; Y += (dy / (d + 1) || 1) * e * 0.9; if (Y > 80) pececito(X, Y, q > 0.12 ? (dx > 0 ? 1 : -1) : Math.sin(k * 1.7 + t * 0.4) > 0 ? 1 : -1, k, t); }
  T.a_buzoNada(R, EL.goddioCL, x, y, t, { dir: 1, cae: lerp(-0.55, -0.3, u), sonrisa: t > halla, sorpresa: t > halla - 0.15 && t < halla + 0.6 });
  R.recorte([0, 73, 319, 179]); T.burbujas(R, 170, 116, t, li(t, P7 - 0.2, P7 + 1.9), 60); T.burbujas(R, 176, 98, t, li(t, P7 - 0.2, P7 + 1.2), 40); R.recorte(null);
  if (t > halla) { const q = t - halla; for (const [i, j, f] of [[2, -12, 0], [-10, 2, 0.3], [14, 0, 0.55]]) { const w = Math.sin((q - f) * 4); if (q > f && w > 0) { const n = bi(w * 4); for (let m = -n; m <= n; m++) { R.pset(252 + i + m, 160 + j, BL); R.pset(252 + i, 160 + j + m, BL); } } } }
  T.fondoDelante(R, t, O);
};
// un buzo derecho en el agua: el cuerpo se mece, las aletas baten y le salen burbujas. (x, y): el centro del cuerpo; o.sostiene(px) da la
// mano en coordenadas del dibujo (el pecho en 160, 100). Devuelve la mano y la cabeza en la pantalla
function nada(def, x, y, t, o = {}) {
  const dir = o.dir ?? 1, { ang = 0, sostiene, dir: _, ...re } = o, w = gira((px, py) => { const r = R.actor(def, px - 7, py + 12, t, { dir, quieto: true, ...re, sostiene: sostiene ? sostiene(px) : undefined }); aleta(px, py + 12, Math.sin(t * 7) * 2.4); return r; }, x + Math.sin(t * 1.1) * 1.2, y + Math.sin(t * 1.7 + x) * 1.6, ang + Math.sin(t * 1.3 + x) * 0.05);
  for (let k = 0; k < 4; k++) { const f = (t * 0.55 + k * 0.27) % 1; if ((Math.floor(t * 0.55 + k * 0.27) + k) % 3) burb(x + dir * 7 + Math.sin(t * 5 + k) * 2, y - 14 - f * 36, k % 3); }
  return { mano: w.en(w.g.mano), cabeza: [x, y - 10] };
}

// ── 8 · la cara de la esfinge (1998) ──
const L0 = b(31.45), L1 = b(33.62), MANO8 = (t) => { const u = li(t, L0, L1), v = u * 3.5; return [146 + v * 5 + Math.sin(v * 3.1416) * 2, 94 + Math.sin(v * 3.1416 * 2) * 16]; };
const rui = (x, y, k) => { const X = Math.floor(x), Y = Math.floor(y), u = su(x - X), v = su(y - Y); return lerp(lerp(az(X, Y, k), az(X + 1, Y, k), u), lerp(az(X, Y + 1, k), az(X + 1, Y + 1, k), u), v); };
// la costra que le tapa la cara: cada píxel, con lo espesa que es y cuándo pasa la mano por encima
const COSTRA = (() => { const l = []; for (let y = 70; y < 122; y++) for (let x = 134; x < 174; x++) { const e = 1.08 - Math.hypot((x - 153) / 15.5, (y - 93) / (y > 93 ? 24 : 19)) + (rui(x / 5, y / 5, 61) - 0.5) * 0.55 + (y > 100 ? (rui(x / 1.6, 3, 67) - 0.5) * 0.7 : 0); if (e <= 0 || x > 167 + (y > 87 && y < 96 ? 2 : 0)) continue; let q = 1; for (let k = 0; k <= 60; k++) { const [mx, my] = MANO8(L0 + (L1 - L0) * k / 60); if (Math.hypot(mx - 1 - x, my - y) < 6 + rui(x / 3, y / 3, 68) * 3) { q = k / 60; break; } } l.push([x, y, q, e]); } return l; })();
const ESTRELLA = ['....k....', '...kok...', '...kOk...', 'kkkOOokkk', 'koOOOOOok', '.kkOOOkk.', '..kOkOk..', '.kok.kok.', '.kk...kk.'], PEST = { k: K, o: hex('#ffc07a'), O: hex('#e8743a') };
const p8 = (t) => {
  // la mano y Goddio, que flota detrás de ella
  const [mx, my] = t < L0 ? [lerp(184, 146, su(li(t, P8 - 0.1, L0))), 94] : t < L1 ? MANO8(t) : [lerp(163.5, 184, su(li(t, L1, L1 + 0.35))), lerp(94, 88, li(t, L1, L1 + 0.35))], gx = mx + 17, gy = my * 0.55 + 46;
  const salta = b(32.35), salto = li(t, salta, salta + 0.85), O = { encuadre: 'columnas', camara: 'cerca', pulpo: t < salta ? 0.62 + 0.3 * Math.sin((t - P8) * 3) : salto <= 0.02 ? 0.9 : false, foco: [154, 95], luz: 0.55 + 0.45 * su(li(t, L0, L1)), desde: [gx - 8, gy - 13], radio: 34 };
  T.fondo(R, t, O);
  // la costra de algas y lapas: la mano la va quitando por donde pasa
  const u = (t - L0) / (L1 - L0), V = ramas('#143c44', '#1f5a54', '#34785c', '#5a9a68', '#96c488');
  for (const [x, y, q, e] of COSTRA) { if (u > q || e < 0.14 && e * 6 < dit(x, y)) continue; const w = Math.sin(t * 1.4 + y * 0.12) * (y - 70) * 0.03, v = 1.7 + Math.sin((x + w) * 1.15 + Math.sin(y * 0.16 + x * 0.3) * 1.6) * 1.1 + (rui(x / 4, y / 7, 62) - 0.5) * 1.8 + (90 - y) * 0.02 + (dit(x, y) - 0.5) * 0.7; R.pset(x, y, V[cl(Math.floor(v), 0, 4)]); }
  for (const [x, y, r] of [[146, 100, 2], [158, 82, 2], [160, 104, 1.4], [144, 86, 1.4], [152, 108, 1.6]]) { const c = COSTRA.find((k) => k[0] === x && k[1] === y); if (!c || u > c[2]) continue; R.disco(x + 0.5, y + 0.5, r + 0.8, V[0]); R.disco(x + 0.5, y + 0.5, r, hex('#d8e0c8')); R.pset(x, y, hex('#5a7a78')); }
  { const c = 0.24, w = t - (L0 + c * (L1 - L0)); if (w < 0) dib(ESTRELLA, PEST, 150, 91, 0.3, 4.5, 4.5); else if (w < 3) { const y = Math.min(141, 91 + w * 30); dib(ESTRELLA, PEST, 150 - Math.sin(Math.min(w, 1.6) * 4) * 5 + Math.min(w, 1.6) * 6, y, 0.3 + Math.min(w, 1.66) * 1.4, 4.5, 4.5); } }
  // el pulpo: se espanta con la arena, sale a chorro de detrás del lomo y se sienta en la cabeza de la esfinge
  if (salto > 0.02) { const q = su(salto), PX = (z) => lerp(114, 150, z), PYY = (z) => lerp(121, 74, z) - Math.sin(z * 3.1416) * 16, fi = salto >= 1, x = PX(q), y = PYY(q) + (fi ? Math.sin(li(t, salta + 0.85, salta + 1.1) * 3.14) * 3 : 0); if (!fi) for (let k = 1; k < 7; k++) { const z = Math.max(0, q - k * 0.07); burb(PX(z) - 3, PYY(z) + 6, k % 3); } T.c_gagCL(R, bi(x), bi(y), t, { pieza: 'pulpo', escala: lerp(1.3, 1, q), dir: 1, abre: fi ? 0.7 : Math.abs(Math.sin(t * 9)), sorpresa: !fi, saluda: t > L1, sinSombra: true }); }
  // Goddio frota con la mano; al acabar, se aparta y mira la cara limpia y al pulpo
  nada(EL.goddioCL, gx, gy, t, { dir: -1, ang: 0.22, sostiene: () => [150, 92 + bi((my - gy) * 0.4)], sonrisa: t > L1 - 0.1 });
  // la nube de arena que levanta, que se va con la corriente
  for (let k = 0; k < 26; k++) { const t0 = L0 + k * (L1 - L0) / 26, w = t - t0; if (w < 0 || w > 1.1) continue; const [x, y] = MANO8(t0), q = w / 1.1; nube(x - 4 + (az(k, 1, 64) - 0.7) * 34 * q, y + (az(k, 2, 64) - 0.4) * 22 * q, 3 + q * 8, (1 - q) * 0.5, ARENA); for (let j = 0; j < 4; j++) R.pset(bi(x + (az(k, j, 65) - 0.6) * 60 * q), bi(y + (az(k, j, 66) - 0.3) * 44 * q), j & 1 ? hex('#e8dca8') : hex('#5a9a68')); }
  T.fondoDelante(R, t, O);
};

// ── 9 · la isla del templo de Isis, y el hueco (1998) ──
const isis = b(36.1), tiempo = b(38.0), apaga = b(39.75);
const p9 = (t) => {
  const v1 = su(li(t, P9 + 0.2, isis)), v2 = su(li(t, b(37.0), tiempo)), foco = [lerp(lerp(272, 160, v1), 164, v2), lerp(lerp(136, 66, v1), 124, v2)], gx = lerp(lerp(322, 226, su(li(t, P9 - 0.2, isis))), 206, v2), gy = lerp(lerp(66, 82, v1), 102, v2), quieto = t > tiempo - 0.1;
  const si = su(li(t, tiempo, tiempo + 1.0)) * (1 - su(li(t, apaga, apaga + 0.45))), O = { encuadre: 'isla', foco, luz: 0.95 * (1 - 0.5 * si), desde: [gx - (quieto ? 9 : 14), gy + (quieto ? -1 : 6)], radio: 30, silueta: si, hueco: Math.max(si, 0.35 * v2) };
  T.fondo(R, t, O);
  if (si > 0) { const lat = 0.13 + 0.04 * Math.sin(t * 5); for (let y = 72; y < 140; y++) { const m = 33 + (y - 72) / 68 * 5; for (let x = bi(164 - m); x <= 164 + m; x++) if (si * lat * 2.6 > dit(x, y)) R.pset(x, y, mez(R.pget(x, y), hex('#ffe890'), 0.34)); } }   // la tumba que imaginan, llena de luz
  // el compañero cruza desde la izquierda con su luz y se queda mirando el hueco
  { const u = su(li(t, P9 - 0.3, b(37.9))), x = lerp(-16, 92, u), y = lerp(52, 92, u) + Math.sin(t * 1.4) * 2; T.a_linterna(R, x + 14, y + 6, 0.45, 62, 0.24, 0.42, t); if (u < 1) T.a_buzoNada(R, EL.buzoCL, x, y, t, { dir: 1, cae: -0.15 }); else nada(EL.buzoCL, x, y + 4, t, { dir: 1, dedo: false, sonrisa: si > 0.3, triste: t > apaga + 0.2, sostiene: () => [178, 100] }); }
  // Goddio: nada hacia el templo, baja hasta el hueco y abre los brazos; cuando la luz se apaga, los baja
  if (!quieto) T.a_buzoNada(R, EL.goddioCL, gx, gy, t, { dir: -1, cae: -0.12, sonrisa: v1 > 0.8 });
  else nada(EL.goddioCL, gx, gy + 2, t, { dir: -1, brazos: t > b(38.55) && t < apaga + 0.3, sonrisa: t < apaga, triste: t > apaga + 0.3 });
  // las motas de luz que se sueltan de la tumba dibujada al apagarse
  if (t > apaga) for (let k = 0; k < 40; k++) { const w = (t - apaga) * (0.8 + az(k, 1, 71) * 0.6); if (w < 1) R.pset(bi(126 + az(k, 2, 71) * 76 + Math.sin(t * 4 + k) * 2), bi(70 + az(k, 3, 71) * 70 - w * 26), k & 1 ? hex('#fff0a8') : hex('#e8c060')); }
  T.fondoDelante(R, t, O);
};

// ── 10 · la jarra y el pulpo (2026) ──
const alza10 = b(41.45), dentro = b(42.05), sale10 = b(42.82), vuela = b(43.3), sienta = b(43.72);
const p10 = (t) => {
  const lev = su(li(t, alza10, alza10 + 0.4)) * (1 - su(li(t, vuela + 0.1, vuela + 0.4))), fuera = su(li(t, sale10, sale10 + 0.32)), asoma = t > dentro ? 0.16 * su(li(t, dentro, dentro + 0.3)) : 0, enJarra = t < vuela, O = { encuadre: 'isla', camara: 'cerca', levanta: lev, pulpo: enJarra ? Math.max(asoma, fuera) : 0 };
  const g = T.fondo(R, t, O);
  // al fondo, Goddio lo cuenta: niega y se encoge de hombros
  nada(EL.goddioCL, 250, 86, t, { dir: Math.sin(t * 5) > 0 && t < b(42.2) ? 1 : -1, habla: t < b(42.6) && habla(t, 9), brazos: t > b(42.5) && t < b(44.0), triste: t >= b(42.6) });
  // Atom llega andando por la arena, a saltos lentos; coge la jarra, mira dentro, y el pulpo le salta al casco
  const u = su(li(t, P10 - 0.1, alza10 - 0.1)), x = lerp(98, 168, u), sus = t > sale10, y = 161 - Math.abs(Math.sin(u * 9.42)) * 5 - (sus && t < sale10 + 0.4 ? Math.sin(li(t, sale10, sale10 + 0.4) * 3.14) * 6 : 0), pose = u < 1 ? 'camina' : 'quieto';
  sombra(x, 161, 12); const r = atom(x, y, t * (u < 1 ? 0.7 : 1), { s: 2, dir: 1, pose, cara: sus ? 'sorpresa' : 'normal' }), cx = r.centro[0], cy = r.centro[1] - 16;
  T.c_gagCL(R, cx, cy, t, { pieza: 'cascoBuzo', escala: 2, dir: 1, burbujas: true });
  const bra = (x0, y0, x1, y1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2)); for (const c of [K, hex('#f4e6c8')]) for (let i = 0; i <= n; i++) { const X = bi(x0 + (x1 - x0) * i / n), Y = bi(y0 + (y1 - y0) * i / n), q = c === K ? 2 : 0; R.rect(X - q, Y - q, X + 1 + q, Y + 1 + q, c); } const X = bi(x1), Y = bi(y1); R.rect(X - 4, Y - 4, X + 4, Y + 4, K); R.rect(X - 2, Y - 2, X + 2, Y + 2, BL); };   // el brazo de Atom a escala 2, por delante del cuello del casco
  if (u >= 1) { const c1 = cy + 32, m = su(li(t, alza10 - 0.1, alza10 + 0.05)); if (t < vuela + 0.1) { bra(cx + 15, c1 + 1, lerp(cx + 18, 195, m), lerp(c1 + 7, 161 - lev * 14, m)); } else { const w = Math.sin(t * 15) * 3; bra(cx + 16, c1, cx + 27, c1 - 17 + w); bra(cx - 16, c1, cx - 27, c1 - 17 - w); } }
  // el pulpo, por el aire (por el agua) y sentado en el casco, con los brazos por delante del cristal
  if (!enJarra) { const w = li(t, vuela, sienta), ap = t > sienta ? Math.sin(li(t, sienta, sienta + 0.25) * 3.14) * 3 : 0, bx = lerp(g.boca[0], cx + 1, w), by = lerp(g.boca[1] - 1, cy + 1, w) - Math.sin(w * 3.1416) * 20 + ap; T.c_gagCL(R, bi(bx), bi(by), t, { pieza: 'pulpo', escala: 1.25, dir: w < 1 ? -1 : 1, abre: w < 1 ? 1 : 0.55, sorpresa: w < 1, saluda: t > sienta + 0.25, sinSombra: true }); }
  if (t > sale10) T.burbujas(R, 198, 112, t, li(t, sale10, sale10 + 1.6), 26);
  T.fondoDelante(R, t, O);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], {
  cartela: '365',
  año: (t) => t < P2 ? 270 : t < P5 ? 365 : t < P6 ? bi(lerp(400, 700, li(t, S0, S1)) / 10) * 10 : t < P8 ? 1996 : t < P10 ? 1998 : 2026,
  efectos: [[piedra, 'whoosh'], [cae, 'boom'], [alza + 0.4, 'toc'], [ve + 0.5, 'toc'], [a(8.5), 'ola'], [corre + 0.1, 'pasos'], [empuja, 'cerrojo'], [mira3, 'boing'], [tiembla, 'avalancha'], [a(16.2), 'golpecito'], [P5 + 0.45, 'chof'], [P5 + 1.3, 'chof'], [a(20.3), 'burbujas'], [agua6, 'chof'], [P7 + 0.1, 'burbujas'], [halla, 'brillo'], [L0 + 0.2, 'rafaga'], [b(32.4), 'burbujas'], [b(33.2), 'pop'], [b(38.0), 'brillo'], [alza10 + 0.1, 'golpecito'], [sale10, 'pop'], [sienta, 'chof']],
});
''')
