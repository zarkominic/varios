E = {}
E['in-cierre'] = ('Cierre: el río que espera', '''// IN-CIERRE (frases 21–24). Trece planos:
// 1. Capadocia: Atom sale por la trampilla a la luz con su farol y saca la pregunta que guardaba («question»): el «?»;
// 2. el manantial al amanecer: una mujer de Teotihuacán llega con su cántaro; el agua brota con fuerza («water came out»);
// 3. la tierra en corte: la misma mujer deja caer el grano, lo tapa («buried») y vuelve hecho planta («came back»);
// 4. el lago: el sol se hunde («sank»), una pareja se calienta en la hoguera y el sol vuelve («rise»): los dos lo saludan;
// 5. el campo: Atom busca la razón en un libro en blanco («in writing») y ve brotar lo sembrado («comes back»);
// 6. el mundo en corte: el sol pasa por debajo y despierta a una semilla y a una gota que esperan («wait»); Atom lo sigue;
// 7. Teotihuacán viva, 250: el sacerdote se inclina y coge un puñado de su tierra;
// 8. China, −210: el emperador hace el mismo gesto; la tierra se le escurre entre los dedos («everything ends»);
// 9. EL MOMENTO: la gruta de cerca: los dos se inclinan a la vez y sus reflejos se tocan en el metal («the same metal»);
// 10. la colina al atardecer: paseantes, una granada que cae; se baja por la tierra («beneath it»), hasta lo oscuro;
// 11. el río a oscuras; una lucecita baja a lo lejos («waiting for someone») y la plata brilla un instante («light»);
// 12. el estudio: Atom entra con el farol; sale el «?» en la pizarra y señala la maqueta entera («if the decision were yours»);
// 13. la mesa: la puertecita se entreabre («open») y se cierra («closed»); Atom deja el farol y mira a cámara.''', r'''
const a = (f) => en('acuerdas', f), b = (f) => en('conocieran', f), c = (f) => en('colina', f), d = (f) => en('pregunta', f);
// los cortes, en su palabra: «Think» · «a seed» · «and every evening» · «No one» · «it's easy» · «Maybe» · «and in China» · «a river» · «And while» · «in the dark» · «And now» · «would you open»
const P2 = a(0.116), P3 = a(0.308), P4 = a(0.4435), P5 = a(0.637), P6 = a(0.832), P7 = b(-0.004), P8 = b(0.249), P9 = b(0.634), P10 = c(-0.008), P11 = c(0.543), P12 = d(-0.018), P13 = d(0.434);
const SAC = EL.sacerdoteIN, EMP = EL.emperadorIN, NADA = hex('#010203');
const suave = (u) => u * u * (3 - 2 * u), h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const mz = (p, q, u) => { const r = (p & 255) + ((q & 255) - (p & 255)) * u, g = ((p >> 8) & 255) + (((q >> 8) & 255) - ((p >> 8) & 255)) * u, l = ((p >> 16) & 255) + (((q >> 16) & 255) - ((p >> 16) & 255)) * u; return (0xff000000 | (Math.round(l) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// INCLINARSE: el personaje dobla el cuerpo desde la cadera. pinta() lo dibuja de pie en un búfer aparte; aquí el tronco se
// acorta y se va hacia delante fila a fila, y la cabeza (con su tocado) baja entera, sin deformarse. k 0–1. Devuelve la
// función que lleva un punto del personaje de pie al sitio donde queda inclinado (la mano, la antorcha).
const inclina = (suelo, dir, k, pinta, o = {}) => {
  const yC = suelo - 13, cad = suelo - 4, baja = Math.round((o.baja ?? 4) * k), ade = Math.round((o.ade ?? 7) * k) * dir;
  const a0 = yC + baja, alto = Math.max(1, cad - a0), sh = (y) => y < a0 ? ade : y >= cad ? 0 : Math.round(ade * (cad - y) / alto);
  if (k <= 0.01) { pinta(); return (p) => p; }
  const tmp = R.nuevo().fill(NADA), prev = R.usar(tmp); try { pinta(); } finally { R.usar(prev); }
  const B = R.buf;
  for (let y = 179; y >= 0; y--) { const sy = y >= cad ? y : y < a0 ? y - baja : Math.min(cad - 1, Math.round(yC + (y - a0) * (cad - yC) / alto)), s = sh(y); if (sy < 0) continue;
    for (let x = 0; x < 320; x++) { const sx = x - s; if (sx < 0 || sx > 319) continue; const q = tmp[sy * 320 + sx]; if (q !== NADA) B[y * 320 + x] = q; } }
  return ([x, y]) => { const y2 = y >= cad ? y : y < yC ? y + baja : a0 + (y - yC) * alto / (cad - yC); return [Math.round(x + sh(y2)), Math.round(y2)]; };
};
// un puñado de tierra en la mano (x, y); n 0–1 cuánto queda; cae: los granos que se escurren hasta suelo
const PUNADO = [hex('#2e1810'), hex('#5e3420'), hex('#7a482c'), hex('#c08a58')];
const punado = (x, y, n, t, cae, suelo, viento = 0) => {
  const w = Math.round(1 + 3 * n), al = Math.round(1 + 3 * n);
  if (cae > 0) { for (let k = 0; k < 22 * cae; k++) { const f = (t * 1.5 + h(k, 1, 7)) % 1, X = Math.round(x + (h(k, 2, 7) - 0.5) * (2 + f * 9)), Y = Math.round(y + 1 + (suelo - y) * f * f); R.pset(X, Y, PUNADO[k % 3]); R.pset(X + 1, Y, PUNADO[0]); if (k % 2) R.pset(X, Y - 1, hex('#f4d09a')); }
    if (viento > 0) for (let k = 0; k < 44; k++) { const f = (t * 0.8 + h(k, 4, 7)) % 1; if (h(k, 5, 7) > viento) continue; const X = Math.round(x - f * (30 + 26 * h(k, 6, 7))), Y = Math.round(y + 2 + (h(k, 7, 7) * 10 - 2) * f + Math.sin(f * 7 + k) * 2.5); R.rect(X, Y, X + 1, Y, k % 3 ? hex('#f4d09a') : PUNADO[0]); if (f < 0.6) R.pset(X, Y + 1, PUNADO[1]); }
    const m = 1 - n; for (let i = -8; i <= 8; i++) { const q = Math.round((1 - Math.abs(i) / 9) * 5 * m); if (q > 0) { R.rect(x + i, suelo - q, x + i, suelo, PUNADO[0]); R.rect(x + i, suelo - q + 1, x + i, suelo, PUNADO[1 + (i & 1)]); R.pset(x + i, suelo - q + 1, PUNADO[3]); } } }
  if (n > 0.03) for (let i = -w - 1; i <= w + 1; i++) { const q = Math.round(Math.sqrt(Math.max(0, 1 - (i / (w + 1.2)) ** 2)) * al); R.rect(x + i, y - q - 1, x + i, y + 1, PUNADO[0]); if (Math.abs(i) <= w) { R.rect(x + i, y - q, x + i, y, PUNADO[(i & 1) ? 1 : 2]); R.pset(x + i, y - q, PUNADO[3]); } }
};
// el farol de Atom en su mano (la del canon del episodio, T.c_gagIN), colgado del asa
const farolAtom = (m, t, e = 0.6, o = {}) => T.c_gagIN(R, m[0], m[1] - 1, t, { tipo: 'farol', cuelga: true, escala: e, ...o });
// el cántaro de la mujer, con su greca roja; (x, y): la base
const cantaro = (x, y, lleno) => { const K = hex('#2a1810'), A = hex('#c87a48'), L = hex('#e8a870'), S = hex('#8a4a2c');
  R.disco(x, y - 4, 5, K); R.disco(x, y - 4, 4, A); R.disco(x - 1, y - 5, 2, L); R.rect(x + 2, y - 5, x + 3, y - 2, S); R.rect(x - 4, y - 4, x + 4, y - 4, hex('#a83a2a')); R.rect(x - 3, y - 11, x + 3, y - 8, K); R.rect(x - 2, y - 10, x + 2, y - 8, A); R.rect(x - 2, y - 10, x + 2, y - 10, lleno ? hex('#a8e4ff') : S); };
// el «?» que Atom guardaba: sale del farol y sube, dorado, con su contorno
const pregunta = (x, y, esc) => { const K = hex('#2a1810'); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [2, 1]]) R.icono('?', Math.round(x + i), Math.round(y + j), K, K, esc); R.icono('?', Math.round(x), Math.round(y), hex('#ffd34a'), hex('#e08a20'), esc); };

// un ciervo que bebe (abajo) y levanta la cabeza (arriba)
const CIERVO = [['.............k..k...', '.............kk.k...', '..............kkkk..', '..............kAAAk.', '..............kAkAAk', '..............kAAAk.', '.............kAAkk..', '.kkkkkkkkkkkkAAAk...', 'kWAAAAAAAAAAAAAk....', 'kAAAaAAaAAAAAAAk....', '.kAAAAAAAAAAAAk.....', '.kAAAAWWWWAAAk......', '.kAAkkkkkkkAAk......', '.kAk.kk..kAkAk......', '.kAk.kak.kAkak......', '.kk..kk..kk.kk......'],
  ['.kkkkkkkkkkkk.......', 'kWAAAAAAAAAAAkk.....', 'kAAAaAAaAAAAAAAk....', '.kAAAAAAAAAAAAAAk...', '.kAAAAWWWWAAAkAAAk..', '.kAAkkkkkkkAAkkAAkk.', '.kAk.kk..kAkAk.kAAAk', '.kAk.kak.kAkak.kAkAk', '.kk..kk..kk.kk.kkkk.']];
const ciervo = (x, y, dir, bebe) => { const g = CIERVO[bebe ? 1 : 0]; for (let i = 1; i < 14; i++) R.pset(x + (dir > 0 ? i : 19 - i), y, hex('#2c5a2c')); R.dibujo(g, x, y - g.length, dir, { k: hex('#2a1810'), A: hex('#b8743c'), a: hex('#f0dcb0'), W: hex('#fff4dc') }); };
// un brote que sale del surco (x, y) y abre las hojas: u 0–1
const brotecito = (x, y, u, t) => { if (u <= 0) return; const H = Math.round(15 * Math.min(1, u * 1.4)), K = hex('#1c3a1c'), V = hex('#74b048'), L = hex('#c8f078'), v = Math.sin(t * 2 + x) * 0.8;
  R.rect(x - 4, y - 1, x + 4, y + 1, hex('#4a2a1c')); R.rect(x - 3, y - 2, x + 3, y - 1, hex('#8a5836'));
  for (let j = 0; j < H; j++) { const X = Math.round(x + v * (j / 15) ** 2); R.rect(X - 1, y - 2 - j, X + 1, y - 2 - j, K); } for (let j = 0; j < H; j++) R.pset(Math.round(x + v * (j / 15) ** 2), y - 2 - j, V);
  const o = tramo(u, 0.35, 1); for (const [j0, z, M] of [[5, -1, 8], [7, 1, 9], [11, -1, 6], [12, 1, 6]]) if (j0 < H) for (let q = 1; q <= M * o; q++) { const X = Math.round(x + v + z * q), Y = Math.round(y - 2 - j0 - Math.sin(q / M * 2.2) * 5); R.rect(X, Y - 1, X, Y + 1, K); R.pset(X, Y, q < 3 ? V : L); } };
// una cesta de mimbre llena de tierra; (x, y): el centro de la base
const cesta = (x, y, n = 1) => { const K = hex('#2a1810'); for (let i = -9; i <= 9; i++) { const q = Math.round(Math.sqrt(1 - (i / 9.6) ** 2) * (3 + 2 * n)); R.rect(x + i, y - 9 - q, x + i, y - 8, K); if (Math.abs(i) < 9) R.rect(x + i, y - 8 - q, x + i, y - 8, PUNADO[(i * 7 + 70) % 3 === 0 ? 1 : 0]); if (i % 3 === 0 && Math.abs(i) < 8) R.pset(x + i, y - 8 - q, PUNADO[2]); }
  R.poligono([[x - 11, y - 9], [x + 11, y - 9], [x + 8, y], [x - 8, y]], K); for (let j = 0; j < 8; j++) for (let i = -9 + (j >> 2); i <= 9 - (j >> 2); i++) R.pset(x + i, y - 8 + j, j === 0 ? hex('#f0d090') : ((i >> 1) + (j >> 1)) & 1 ? hex('#d8a858') : hex('#a87434')); };
// una figurita lejana con su luz: silueta de alto H con el farol delante; (x, y): los pies
const lejano = (x, y, H, t) => { const K = hex('#0c0a18'), w = Math.max(1, Math.round(H * 0.22)); if (H > 4) { R.rect(x - w, y - Math.round(H * 0.62), x + w, y - 1, K); R.disco(x, y - Math.round(H * 0.8), Math.max(1, Math.round(H * 0.26)), K); if (Math.floor(t * 4) % 2) R.pset(x - w, y, K); else R.pset(x + w, y, K); } };

// 1 · Capadocia: Atom sale por la trampilla con su farol; se planta al sol y saca la pregunta que se guardaba
const p1 = (t) => {
  const q = { encuadre: 'llanura', camara: 'cerca', ejercito: 0 }, g = T.derinkuyu(R, t, q);
  const u = tramo(t, 0, 1.15), cx = lerp(170, 131, u), dentro = cx > 138, y = dentro ? g.baja(cx) : lerp(160, 171, tramo(138 - cx, 0, 7));
  const sale = tramo(t, 1.2, 1.75), coge = tramo(t, a(0.066), a(0.08));   // «hold on to»: la abraza con las dos manos
  const pinta = () => { const r = T.AT.atom(R, cx, y, t, { s: 1.4, dir: u < 1 ? -1 : 1, pose: u < 1 ? 'sostiene' : coge > 0 ? 'brazos' : 'saluda', cara: u < 1 ? 'normal' : 'sonrisa' }); if (u < 1) farolAtom(r.mano, t, 0.8); return r; };
  if (dentro) { pinta(); T.derinkuyuDelante(R, t, q); } else { T.derinkuyuDelante(R, t, q); T.c_gagIN(R, 106, 172, t, { tipo: 'farol', escala: 1.1 }); if (u < 1) pinta(); }
  if (u >= 1) { if (sale > 0) { const s = suave(sale), X = lerp(lerp(98, 150, s), 129, suave(coge)), Y = lerp(lerp(150, 104, s), 112, suave(coge)) + Math.sin(t * 3) * 1.5; pregunta(X, Y, 3); if (sale < 1) for (let k = 0; k < 8; k++) R.pset(X + 7 + Math.cos(k + t * 6) * 15, Y + 10 + Math.sin(k + t * 6) * 14, hex('#ffe890')); } pinta(); }
};
// 2 · el manantial: la mujer llega con su cántaro, se agacha y lo llena: el agua sale de la tierra («water came out»)
const CAUCE = [[214, 92], [212, 104], [205, 114], [196, 122], [186, 130], [176, 138], [164, 145], [146, 150]];
const cauce = (u) => { const q = Math.min(0.999, Math.max(0, u)) * (CAUCE.length - 1), k = Math.floor(q), f = q - k; return [lerp(CAUCE[k][0], CAUCE[k + 1][0], f), lerp(CAUCE[k][1], CAUCE[k + 1][1], f)]; };
const p2 = (t) => {
  const q = { encuadre: 'manantial', camara: 'general' }; T.gruta(R, t, q);
  const brota = tramo(t, a(0.236), a(0.262)), u = tramo(t, P2, P2 + 2), x = Math.round(lerp(22, 92, u)), k = suave(tramo(t, a(0.2), a(0.222))) * (1 - suave(tramo(t, a(0.268), a(0.288)))), lleno = t > a(0.25);
  // el golpe de agua que baja de la grieta a la poza, con su cresta blanca y la salpicadura
  if (brota > 0) { for (let j = 0; j < 34; j++) { const v = (t * 0.85 + j / 34) % 1, [X, Y] = cauce(v), w = 1 + v * 5; const z = (h(j, 4) - 0.5) * 2 * w; R.rect(X + z - 1 - v * 2, Y, X + z + 1 + v * 2, Y, j % 3 ? hex('#ffffff') : hex('#b8ecff')); }
    for (let j = 0; j < 14; j++) { const e = (t * 1.7 + h(j, 5)) % 1, an = -0.5 - h(j, 6) * 2.2; R.rect(214 + Math.cos(an) * e * 14, 93 + Math.sin(an) * e * 13 + e * e * 12, 215 + Math.cos(an) * e * 14, 93 + Math.sin(an) * e * 13 + e * e * 12, hex('#e8f8ff')); } }
  ciervo(186, 152, -1, !(brota > 0 && t < a(0.29)) && Math.sin(t * 1.3) > -0.7);
  let m = null; const f = inclina(160, 1, k, () => { m = R.actor(EL.teotihuacanaIN, x, 160, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [x + 20, lleno && k < 0.3 ? 146 : 154], sonrisa: brota > 0.3, sorpresa: brota > 0 && brota <= 0.3 }); });
  const M2 = f(m.mano); cantaro(M2[0] + 5, M2[1] + 7, lleno); if (lleno && t < a(0.3)) for (let j = 0; j < 9; j++) { const e = (t * 2 + j / 9) % 1; R.pset(M2[0] + 3 + (j % 3) * 3, M2[1] + 7 + e * 9, hex('#a8e4ff')); }
  T.grutaDelante(R, t, q);
};
// 3 · la semilla: cae, se tapa y vuelve hecha planta
const p3 = (t) => {
  const cae = tramo(t, P3 + 0.12, a(0.334)), tapa = tramo(t, a(0.336), a(0.36)), br = tramo(t, a(0.37), a(0.44));
  T.gruta(R, t, { encuadre: 'semilla', camara: 'cerca', brote: br });
  if (cae < 1) { const B = R.buf; for (let y = 110; y < 142; y++) for (let x = 140; x < 180; x++) { const e = Math.hypot((x - 160) / 19, (y - 126) / 15); if (e < 1) B[y * 320 + x] = B[y * 320 + x + 40]; } }
  if (tapa < 1) { for (let y = 85; y < 124; y++) { const w = 3 + Math.round(h(y, 1) * 1.4), ab = y > 85 + 39 * tapa; if (ab) { R.rect(160 - w, y, 160 + w, y, hex('#241410')); R.pset(160 - w, y, hex('#a06a42')); } } }
  if (cae < 1) { const y = 78 + 48 * cae * cae, K = hex('#1a1424'); R.poligono([[153, y - 2], [155, y - 7], [165, y - 7], [167, y - 2], [164, y + 5], [160, y + 8], [156, y + 5]], K); R.poligono([[154, y - 2], [156, y - 6], [164, y - 6], [166, y - 2], [163, y + 4], [160, y + 7], [157, y + 4]], hex('#f8c838')); R.poligono([[157, y + 1], [163, y + 1], [160, y + 7]], hex('#fff0c4')); }
  const k = (1 - tramo(t, a(0.334), a(0.35))) * 0.8 + 0.8 * tramo(t, a(0.337), a(0.35)) * (1 - tramo(t, a(0.36), a(0.37))), x = Math.round(lerp(130, 100, suave(tramo(t, a(0.385), a(0.42)))));
  inclina(84, 1, k, () => R.actor(EL.teotihuacanaIN, x, 84, t, { dir: 1, sostiene: br > 0 ? undefined : [x + 24, 80], sorpresa: br > 0.3 && br < 0.7, sonrisa: br >= 0.7 }));
};
// 4 · el sol se hunde y vuelve
const p4 = (t) => {
  const dia = t < a(0.53) ? lerp(0.12, 0.42, tramo(t, P4, a(0.53))) : lerp(0.42, 0.98, tramo(t, a(0.53), a(0.625)));
  const q = { encuadre: 'ocaso', camara: 'general', dia }; T.gruta(R, t, q);
  const noche = dia > 0.36 && dia < 0.62, sale = dia >= 0.62;
  // la hoguera que encienden cuando se va el sol y que por la mañana solo humea
  const fu = tramo(dia, 0.3, 0.38) * (1 - tramo(dia, 0.62, 0.72)), X = 150, Y = 165, K = hex('#1c1014'); if (fu > 0.05) for (let j = -20; j <= 16; j++) for (let i = -40; i <= 40; i++) { const e = Math.hypot(i / 40, j / (j < 0 ? 20 : 16)), px = X + i, py = Y - 2 + j; if (e < 1 && py < 180) R.pset(px, py, mz(R.pget(px, py), hex('#ff9a3a'), fu * (1 - e) * (0.42 + 0.06 * Math.sin(t * 9)) + (h(px, py) - 0.5) * 0.06 * fu)); }
  for (const [i, j] of [[-7, 0], [-4, 1], [0, 2], [4, 1], [7, 0]]) { R.disco(X + i, Y + j, 2, K); R.disco(X + i, Y + j - 1, 1, hex('#8a8090')); } R.linea(X - 5, Y - 1, X + 5, Y - 4, hex('#5a3420')); R.linea(X + 5, Y - 1, X - 5, Y - 4, hex('#7a4a2a')); if (fu > 0.05) T.a_llama(R, X, Y - 2, t, 1.5 * fu); else if (dia > 0.6) for (let k = 0; k < 12; k++) { const e = (t * 0.5 + k / 12) % 1; R.pset(X + Math.sin(e * 6 + k) * 3, Y - 5 - e * 24, hex('#c8ccd8')); }
  R.actor(EL.neoliticoIN, 92, 162, t, { dir: sale ? 1 : -1, dedo: !noche && !sale, brazos: sale && dia > 0.7, sonrisa: sale });
  R.actor(EL.neoliticaIN, 116, 165, t, { dir: sale ? 1 : -1, sostiene: noche && fu > 0.3 ? [138, 154] : undefined, sonrisa: sale || noche, brazos: sale && dia > 0.76 });
  T.grutaDelante(R, t, q);
};
// un libro abierto con las páginas en blanco, y una hoja que pasa (k 0–1); (x, y): el centro de la base
const enBlanco = (x, y, k) => { const K = hex('#2a1810'), T1 = hex('#8a3a2a'), P = hex('#fffaf0'), S = hex('#d8ccb0'), M = hex('#f0e6d0');
  R.poligono([[x - 15, y - 13], [x, y - 11], [x + 15, y - 13], [x + 16, y + 1], [x, y + 2], [x - 16, y + 1]], K); R.poligono([[x - 14, y - 12], [x, y - 10], [x + 14, y - 12], [x + 15, y], [x, y + 1], [x - 15, y]], T1);
  R.poligono([[x - 13, y - 14], [x - 1, y - 12], [x - 1, y - 1], [x - 13, y - 2]], P); R.poligono([[x + 13, y - 14], [x + 1, y - 12], [x + 1, y - 1], [x + 13, y - 2]], P); R.linea(x - 13, y - 2, x - 1, y - 1, S); R.linea(x + 13, y - 2, x + 1, y - 1, S); R.rect(x - 1, y - 12, x + 1, y, S); R.rect(x - 3, y - 11, x - 2, y - 2, M); R.rect(x + 2, y - 11, x + 3, y - 2, M);
  if (k > 0 && k < 1) { const c = Math.cos(k * Math.PI), al = Math.sin(k * Math.PI) * 8; R.poligono([[x, y - 12], [x + c * 13, y - 14 - al], [x + c * 13, y - 2 - al], [x, y - 1]], K); R.poligono([[x, y - 11], [x + c * 12, y - 13 - al], [x + c * 12, y - 3 - al], [x, y - 2]], c > 0 ? P : M); } };
// 5 · el campo: Atom busca la razón en un libro en blanco («in writing»); la sembradora pasa y lo sembrado vuelve («comes back»)
const p5 = (t) => {
  const q = { encuadre: 'semilla', camara: 'general' }; T.gruta(R, t, q);
  const mira = t > a(0.735), br = t - a(0.79), v = tramo(t, P5, P6 + 0.4), sx = Math.round(lerp(146, 236, v));
  { const g = Math.sin(t * 4) > 0 ? 1 : 0; R.actor(EL.mexica2IN, 58, 146, t, { dir: 1, sostiene: [76, 132 + g * 3] }); R.linea(77, 118 + g * 3, 78, 145 + g * 2, hex('#5a3420')); R.linea(76, 118 + g * 3, 77, 145 + g * 2, hex('#b8844a')); if (g) for (let k = 0; k < 5; k++) R.pset(74 + k * 2, 143 - k % 3, PUNADO[2]); }
  const r0 = R.actor(EL.teotihuacanaIN, sx, 152, t, { dir: 1, anda: true, sostiene: [sx + 20, 142 + Math.round(Math.sin(t * 5) * 3)] });
  for (let k = 0; k < 4; k++) { const e = (t * 1.1 + k * 0.25) % 1, X = Math.round(r0.mano[0] + 3 + e * (12 + k * 4)), Y = Math.round(r0.mano[1] - Math.sin(e * 3.1) * (7 + k) + e * e * 15); if (e < 0.72) { R.rect(X - 1, Y - 1, X + 2, Y + 2, hex('#2e1810')); R.rect(X, Y, X + 1, Y + 1, hex('#f8c838')); R.pset(X, Y, hex('#fff0c4')); } }
  for (let k = 0; k < 8; k++) { const X = 142 + k * 13, Y = 166 + (k % 2) * 4, u = tramo(br, k * 0.065, k * 0.065 + 0.5); if (u > 0) brotecito(X, Y, u, t); else if (sx > X - 12) { R.rect(X - 3, Y - 1, X + 3, Y + 1, PUNADO[0]); R.rect(X - 2, Y - 2, X + 2, Y, PUNADO[1]); R.pset(X, Y - 2, hex('#f8c838')); } }
  const r = T.AT.atom(R, 100, 170, t, { s: 1.4, dir: 1, pose: mira ? (br > 0.1 ? 'brazos' : 'piensa') : 'sostiene', cara: br > 0.1 ? 'sonrisa' : mira ? 'normal' : 'triste' });
  if (!mira) enBlanco(Math.round(r.mano[0] + 15), Math.round(r.mano[1] + 7), 1 - ((t - P5) * 0.9) % 1.25); else enBlanco(72, 178, 0);
  T.grutaDelante(R, t, q);
};
// 6 · el mundo en corte: el sol pasa por debajo y despierta a lo que espera: la semilla y la gota («where things wait»)
const nicho = (x, y, l, que, t) => {
  const K = hex('#120c1c'); for (let j = -11; j <= 9; j++) for (let i = -15; i <= 15; i++) { const e = Math.hypot(i / 14.5, j / (j < 0 ? 10.5 : 8.5)) + (h((x + i) >> 2, (y + j) >> 1, 3) - 0.5) * 0.2; if (e < 1) R.pset(x + i, y + j, e > 0.84 ? (j < 0 ? K : mz(hex('#5a4878'), hex('#f0a860'), l * 0.8)) : mz(hex('#1c1430'), hex('#a8562a'), l * (1 - e * 0.5))); }
  const b = Math.round(Math.abs(Math.sin(t * 5)) * 3 * l);
  if (que === 'semilla') { const s = l; R.rect(x - 9, y + 5, x + 9, y + 7, hex('#3a2430')); R.poligono([[x - 6, y - 1 - b], [x - 4, y - 5 - b], [x + 4, y - 5 - b], [x + 6, y - 1 - b], [x, y + 6 - b]], K); R.poligono([[x - 5, y - 1 - b], [x - 3, y - 4 - b], [x + 3, y - 4 - b], [x + 5, y - 1 - b], [x, y + 5 - b]], mz(hex('#8a6a30'), hex('#ffd848'), s)); R.rect(x - 3, y - 3 - b, x - 1, y - 2 - b, mz(hex('#a88850'), hex('#fff6c0'), s)); if (s > 0.4) { R.linea(x, y - 5 - b, x + 1, y - 9 - b, hex('#a8e060')); R.pset(x + 3, y - 9 - b, hex('#a8e060')); R.pset(x + 2, y - 10 - b, hex('#d8ff90')); R.pset(x - 1, y - 9 - b, hex('#a8e060')); } }
  else { for (let j = -7; j <= 5; j++) { const w = j < 0 ? Math.round((j + 7) * 0.62) : Math.round(Math.sqrt(Math.max(0, 25 - j * j))); R.rect(x - w - 1, y + j - b, x + w + 1, y + j - b, K); if (j > -7) R.rect(x - w, y + j - b, x + w, y + j - b, mz(hex('#2a4a70'), hex('#6ad0ff'), l)); } R.disco(x - 2, y - b, 1.6, mz(hex('#5a7aa0'), hex('#ffffff'), l)); R.rect(x + 2, y + 2 - b, x + 3, y + 3 - b, mz(hex('#3a5a80'), hex('#c8f0ff'), l)); }
};
const p6 = (t) => {
  const dia = lerp(0.1, 0.84, tramo(t, P6 - 0.1, P7 + 0.3)), g = T.gruta(R, t, { encuadre: 'ocaso', camara: 'cerca', dia }), [sx] = g.sol;
  nicho(116, 92, 1 - tramo(Math.abs(sx - 118), 18, 66), 'semilla', t); nicho(208, 92, 1 - tramo(Math.abs(sx - 206), 18, 66), 'gota', t + 0.3);
  const x = lerp(128, 178, tramo(t, P6 + 0.3, a(0.985))); T.AT.atom(R, x, 57, t, { dir: 1, pose: 'camina', cara: 'sonrisa' });
};
// 7 · Teotihuacán, 250: el sacerdote se inclina sobre una cesta de los albañiles y coge un puñado de su tierra
const p7 = (t) => {
  const q = { encuadre: 'calzada', camara: 'general', epoca: 'viva' }; T.teotihuacan(R, t, q);
  const u = tramo(t, P7, b(0.07)), x = Math.round(lerp(92, 134, u)), k = suave(tramo(t, b(0.075), b(0.11))) * (1 - suave(tramo(t, b(0.15), b(0.185)))), tiene = t > b(0.13);
  const w = tramo(t, P7, P8 + 0.4), mx = Math.round(lerp(262, 208, w)); { const r = R.actor(EL.teotihuacanaIN, mx, 152, t, { dir: -1, anda: true, sostiene: [mx - 6, 142] }); cantaro(r.mano[0] - 4, r.mano[1] + 6, true); }
  cesta(163, 166, tiene ? 0.5 : 1);
  let m; const f = inclina(164, 1, k, () => { m = R.actor(SAC, x, 164, t, { dir: 1, anda: u < 1 && u > 0, sostiene: u >= 1 ? (tiene && k < 0.5 ? [x + 21, 147] : [x + 21, 156]) : undefined, sonrisa: t > b(0.19) }); });
  if (tiene) { const p = f(m.mano); punado(p[0] + 1, p[1] - 3, 1, t, 0.35, 152); }
  T.teotihuacanDelante(R, t, q);
};
// 8 · China, −210: el mismo gesto; la tierra se escurre entre los dedos («everything ends»); el consejero se inclina
const p8 = (t) => {
  const q = { encuadre: 'obras', camara: 'general', hora: 'dia', crece: 0.8 }; T.qin(R, t, q);
  const x = 146, k = suave(tramo(t, P8 + 0.6, b(0.31))) * (1 - suave(tramo(t, b(0.335), b(0.37)))), tiene = t > b(0.325), n = 1 - tramo(t, b(0.41), b(0.51)), vuelve = t > b(0.585);
  inclina(173, -1, suave(tramo(t, b(0.55), b(0.58))), () => R.actor(EL.medicoQin2IN, 204, 173, t, { dir: -1, triste: n < 0.4 }));
  let m; const f = inclina(176, -1, k, () => { m = R.actor(EMP, x, 176, t, { dir: vuelve ? 1 : -1, sostiene: vuelve ? undefined : tiene && k < 0.5 ? [x - 7, 161] : [x - 7, 169], triste: n < 0.7 && !vuelve }); });
  if (tiene) { const p = f(m.mano), P = vuelve ? [x - 7, 162] : p; punado(P[0] - 2, P[1] - 3, n, t, n < 1 ? (n > 0.02 ? 1 : 0.01) : 0, 177, n < 0.98 && n > 0.02 ? 0.9 : 0); }
  T.qinDelante(R, t, q);
};
// 9 · EL MOMENTO: los dos se inclinan a la vez y sus reflejos se tocan
const p9 = (t) => {
  const u = tramo(t, P9, P9 + 1.5), xs = Math.round(lerp(92, 114, u)), xe = Math.round(lerp(213, 191, u)), an = u > 0 && u < 1, k = suave(tramo(t, b(0.775), b(0.845))), toca = tramo(t, b(0.835), b(0.90)), oj = { sonrisa: toca > 0.2 };
  const sac = () => { let m; const f = inclina(104, 1, k, () => { m = R.actor(SAC, xs, 104, t, { dir: 1, anda: an, sostiene: [xs + 18, 91], ...oj }); }); const p = f([xs + 18, 91]); return T.a_antorchaMano(R, p[0], p[1], t); };
  const emp = () => { let m; const f = inclina(104, -1, k, () => { m = R.actor(EMP, xe, 104, t, { dir: -1, anda: an, sostiene: [xe - 4, 89], ...oj }); }); const p = f([xe - 4, 89]); return T.a_farolMano(R, p[0], p[1], t); };
  const q = { encuadre: 'rio', camara: 'cerca', antorcha: [xs + 19 + 7 * k, 74 + 4 * k], farol: [xe - 5 - 7 * k, 97 + 3 * k] }; T.gruta(R, t, q);
  T.reflejar(R, 98, 166, 112, t, sac, { estira: 1.25, inclina: lerp(0.12, 0.40, k), onda: 0.5 }); T.reflejar(R, 160, 224, 112, t, emp, { estira: 1.4, inclina: -lerp(0.12, 0.47, k), onda: 0.5 });
  // donde se tocan, la plata se enciende: un anillo que se abre y unas chispas
  if (toca > 0) { const X = 160, Y = 152; for (let z = 0; z < 2; z++) { const e = toca * 1.5 - z * 0.35; if (e > 0 && e < 1.2) for (let k = 0; k < 220; k++) { const an = k / 220 * 6.283, px = Math.round(X + Math.cos(an) * e * 70), py = Math.round(Y + Math.sin(an) * e * 16); if (py > 113 && py < 180) R.pset(px, py, mz(R.pget(px, py), hex('#ffffff'), Math.max(0, 1 - e * 0.75))); } }
    for (let k = 0; k < 7; k++) { const p = Math.sin(t * 4 + k * 1.9); if (p > 0.2) { const px = X + (h(k, 1, 9) - 0.5) * 30, py = Y + (h(k, 2, 9) - 0.5) * 16; R.pset(px, py, hex('#ffffff')); if (p > 0.7) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(px + i, py + j, hex('#fff0b0')); } } }
  sac(); emp();
  T.grutaDelante(R, t, q);
};
// 10 · la colina al atardecer: los paseantes, la granada que cae; Atom señala la tierra y se baja por ella
const p10 = (t) => {
  const baja = suave(tramo(t, c(0.30), c(0.53))), q = { encuadre: 'hoy', camara: 'cerca', hora: 'ocaso', baja, brillo: 0.12 * tramo(t, c(0.49), c(0.54)) }, g = T.colina(R, t, q), cam = g.cam ?? 360 * baja;
  // a oscuras, los reflejos del río no son rayas blancas (parecían las de una carretera): plata apagada que ondula
  { const B = R.buf, y0 = Math.max(0, Math.round(466 - cam)); for (let y = y0; y < 180; y++) for (let x = 90; x < 300; x++) { const k = y * 320 + x, q = B[k], lu = (q & 255) + ((q >> 8) & 255) + ((q >> 16) & 255); if (lu > 640) { B[k] = B[k - 320]; const Y = y + Math.round(Math.sin(x * 0.35 + t * 2.5) * 1.4); if (Y < 180 && Y > y0) B[Y * 320 + x] = hex('#8494b2'); } } }
  if (cam < 190) { const v = tramo(t, P10, c(0.42)), y = 160 - cam;
    R.actor(EL.paseanteIN, Math.round(lerp(76, 140, v)), y, t, { dir: 1, anda: true, habla: Math.sin(t * 7) > 0.2 }); R.actor(EL.paseante2IN, Math.round(lerp(54, 118, v)), y + 2, t, { dir: 1, anda: true, sonrisa: true });
    const f0 = c(0.10), e = t - f0, bote = e < 0.45 ? 0 : tramo(e, 0.45, 1.1), fx = e < 0 ? 244 : lerp(244, 224, bote), fy = e < 0 ? 113 : e < 0.45 ? 113 + 48 * (e / 0.45) ** 2 : 161 - Math.abs(Math.sin(bote * 9.4)) * 9 * (1 - bote);
    if (e > 0) { R.disco(fx, fy - cam - 1, 3, hex('#3a0c14')); R.disco(fx, fy - cam - 1, 2, hex('#e0303a')); R.pset(fx - 1, fy - cam - 2, hex('#ffb0a0')); R.pset(fx, fy - cam - 5, hex('#5a8a3a')); }
    T.AT.atom(R, 206, y + 3, t, { s: 1.4, dir: t < c(0.24) ? 1 : -1, pose: t < c(0.24) ? (e > 0 && e < 1.2 ? 'brazos' : 'quieto') : 'senala', cara: e > 0 && e < 0.9 ? 'sorpresa' : 'normal' }); }
  T.colinaDelante(R, t, q);
};
// 11 · el río a oscuras: un filo de brillo lo recorre («the silver rivers») y, a lo lejos, baja alguien con una luz; al llegar
// a la orilla («light»), toda la plata brilla un instante
let claro = null;
const p11 = (t) => {
  const q = { encuadre: 'sala', camara: 'cerca' };
  claro ??= R.nuevo(); const prev = R.usar(claro); try { T.qin(R, t, { ...q, oscuro: 0 }); } finally { R.usar(prev); }
  T.qin(R, t, { ...q, oscuro: 0.86 });
  // el filo del río a oscuras: del blanco del decorado a una plata apagada que respira y corre
  { const B = R.buf; for (const [y0, y1] of [[119, 124], [154, 160]]) for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const k = y * 320 + x, c0 = B[k], lu = (c0 & 255) + ((c0 >> 8) & 255) + ((c0 >> 16) & 255); if (lu > 520 && x > 26 && x < 292) B[k] = mz(hex('#26304e'), hex('#a8bcd8'), 0.35 + 0.35 * Math.sin(x * 0.05 - t * 2.2 + y)); } }
  const v = tramo(t, c(0.70), c(0.955)), lx = Math.round(lerp(196, 168, v) + Math.sin(v * 9) * 4), ly = Math.round(lerp(96, 119, v)), H = lerp(3, 13, v), en = tramo(t, c(0.70), c(0.74)), rl = lerp(12, 62, v) * en;
  const br = tramo(t, c(0.60), c(0.80)), bx = lerp(-40, 360, br), fl = suave(tramo(t, c(0.945), c(0.985))) * (1 - 0.45 * tramo(t, c(1), P12 + 0.35)), B = R.buf, D = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const rio = y > 120 && y < 158 ? 1 : 0; let w = rl > 1 ? Math.max(0, 1 - Math.hypot(x - lx, (y - ly + H * 0.4) * 1.25) / rl) * 1.1 : 0; if (rio) { w = Math.max(w, Math.max(0, 1 - Math.abs(x - bx - (y - 138) * 0.8) / 34) * 0.85, rl > 1 ? Math.max(0, 1 - Math.abs(x - lx - Math.sin(y * 0.9 + t * 3) * (1 + (y - 120) * 0.08)) / (4 + v * 9 + (y - 120) * 0.1)) * (0.55 + 0.35 * Math.sin(y * 1.3 - t * 5)) * en : 0, fl); } else w = Math.max(w, fl * 0.42); if (w <= 0.02) continue; const k = y * 320 + x; w = Math.min(1, Math.round((w + (D[((y & 3) << 2) | (x & 3)] / 16 - 0.5) * 0.16) * 8) / 8); if (w > 0) B[k] = mz(B[k], claro[k], w); }
  if (en > 0) { lejano(lx + 2, ly, Math.round(H), t); const gx = lx - Math.round(H * 0.35), gy = ly - Math.round(H * 0.45), r = 1.4 + v * 2; R.disco(gx, gy, r + 1, hex('#e8902a')); R.disco(gx, gy, r, hex('#fff0a0')); for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283 + t, L = r + 3 + Math.sin(t * 9 + k) * 1; R.pset(gx + Math.cos(an) * L, gy + Math.sin(an) * L, hex('#ffc860')); } }
  if (fl > 0.2) for (let k = 0; k < 16; k++) { const p = Math.sin(t * 6 + k * 2.3); if (p < 0.3) continue; const X = Math.round(h(k, 1, 11) * 300 + 10), Y = Math.round(124 + h(k, 2, 11) * 30); for (let z = -3; z <= 3; z++) { R.pset(X + z, Y, hex('#ffffff')); if (Math.abs(z) < 3) R.pset(X, Y + z, hex('#ffffff')); } }
  T.qinDelante(R, t, { ...q, oscuro: 1 });
};
// 12 · el estudio: Atom entra con el farol, y la pregunta que guardaba sale en la pizarra, para quien mira
const TIZA_Q = ['.####.', '##..##', '....##', '...##.', '..##..', '......', '..##..'];
const p12 = (t) => {
  const esc = tramo(t, d(0.03), d(0.13)), q = { encuadre: 'estudio', camara: 'general', sin: ['cerebro', 'reloj', 'cesta', 'lupa'], pizarra: () => {
    const n = 7 * 6 * esc; for (let j = 0; j < 42; j++) for (let i = 0; i < 36; i++) { if (j > n || TIZA_Q[Math.floor(j / 6)][Math.floor(i / 6)] !== '#') continue; const g = h(i, j, 21); if (g > 0.07) R.pset(121 + i, 38 + j, g > 0.35 ? hex('#fff4c8') : hex('#d8d8b8')); }
    if (esc > 0 && esc < 1) for (let k = 0; k < 14; k++) R.pset(124 + h(k, 1, 22) * 30, 40 + n + ((t * 30 + k * 7) % 22), hex('#d8d8b8')); } };
  T.estudio(R, t, q); const m = T.c_tierra(R, 212, 134, t, { pisos: 4, puertecita: 1 });
  const u = tramo(t, P12, d(0.10)), x = lerp(78, 128, u), tuya = t > d(0.27);
  const r = T.AT.atom(R, x, 162, t, { s: 1.4, dir: 1, pose: u < 1 ? 'camina' : tuya ? 'senala' : 'sostiene', cara: 'sonrisa', habla: t > d(0) && t < d(0.33) ? 1 : 0 });
  if (!tuya) farolAtom(r.mano, t, 1, { halo: true }); else T.c_gagIN(R, 108, 164, t, { tipo: 'farol', escala: 1 });
  T.estudioDelante(R, t, q);
};
// 13 · la mesa: la puertecita se abre («open») y se cierra («closed»); Atom deja el farol al lado, encendido, y mira a cámara
const p13 = (t) => {
  const q = { encuadre: 'estudio', camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] }; T.estudio(R, t, q);
  T.c_tierra(R, 165, 152, t, { escala: 1.6, pisos: 4, puertecita: 1 });
  const ab = suave(tramo(t, d(0.46), d(0.56))) * (1 - suave(tramo(t, d(0.62), d(0.69)))), deja = tramo(t, d(0.71), d(0.79));
  if (ab > 0.02) { const K = hex('#1a1020'); for (let y = 126; y <= 140; y++) { const w = y < 130 ? 5 - (130 - y) : 5; for (let i = -w; i <= w; i++) R.pset(107 + i, y, y > 133 && (y - 133) % 3 === 0 ? hex('#c87a30') : mz(hex('#ffb040'), hex('#fff6c8'), Math.min(1, (y - 125) / 12))); }
    const L = Math.max(2, Math.round(11 * (1 - ab * 0.72))); for (let i = 0; i < L; i++) for (let y = 126 - Math.round(ab * 1); y <= 141 + Math.round(ab * 2); y++) if (i > 1 || y > 128) R.pset(102 + i, y, i === L - 1 ? K : i % 3 === 0 ? hex('#4a2a18') : hex('#8a5230'));
    for (let j = 0; j < 20; j++) { const w = 5 + j * 0.9; for (let i = -w; i <= w; i++) { const X = Math.round(107 + i - j * 0.8), Y = 142 + j, c0 = R.pget(X, Y); R.pset(X, Y, mz(c0, hex('#ffd878'), ab * 0.6 * (1 - j / 20))); } } }
  if (deja >= 1) T.c_gagIN(R, 86, 163, t, { tipo: 'farol', escala: 1.6, radio: 30 });
  const x = lerp(30, 48, tramo(t, P13 - 0.35, P13 + 0.5));
  const r = T.AT.atom(R, x, 168, t, { s: 2, dir: 1, pose: t < P13 + 0.5 ? 'camina' : deja < 1 ? 'sostiene' : t < d(0.95) ? 'saluda' : 'quieto', cara: ab > 0.3 ? 'sorpresa' : 'sonrisa', habla: t > d(0.8) && t < d(0.99) ? 1 : 0 });
  if (deja < 1) { const e = suave(deja); T.c_gagIN(R, lerp(r.mano[0] + 3, 86, e), lerp(r.mano[1] + 20, 163, e), t, { tipo: 'farol', escala: 1.6, radio: 30 }); }
  T.estudioDelante(R, t, q);
};
const año = (t) => t >= P7 && t < P8 ? 250 : t >= P8 && t < P9 ? -210 : t >= P10 && t < P11 ? 2020 : null;
const efectos = [
  [0.15, 'pasos', { n: 3 }], [1.25, 'pop'], [a(0.066), 'aldea', { k: 2 }],
  [P2 + 0.2, 'pajaros', { n: 3 }], [a(0.236), 'burbujas', { dur: 1.6 }],
  [a(0.334), 'chof'], [a(0.375), 'aldea', { k: 0 }], [a(0.42), 'aldea', { k: 4 }],
  [a(0.507), 'rafaga'], [a(0.60), 'pajaros', { n: 4 }],
  [P5 + 0.4, 'papel'], [P5 + 1.7, 'papel'], [a(0.79), 'aldea', { k: 1 }], [a(0.812), 'aldea', { k: 3 }],
  [P6 + 1.9, 'aldea', { k: 2 }], [a(0.965), 'aldea', { k: 5 }],
  [P7 + 0.2, 'pasos', { n: 4 }], [b(0.125), 'golpecito'],
  [b(0.32), 'golpecito'], [b(0.42), 'lluvia', { dur: 1.6 }], [b(0.55), 'viento', { dur: 1.5 }],
  [P9 + 0.1, 'pasos', { n: 4 }], [b(0.838), 'campana'], [b(0.90), 'brillo'],
  [c(0.135), 'toc'], [c(0.33), 'viento', { dur: 2.5 }],
  [c(0.61), 'ola'], [c(0.80), 'pasos', { n: 5 }], [c(0.95), 'brillo'],
  [d(0.03), 'lapiz'], [d(0.27), 'toc'],
  [d(0.46), 'puerta'], [d(0.67), 'cerrojo'], [d(0.785), 'toc'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { efectos, año });
''')
