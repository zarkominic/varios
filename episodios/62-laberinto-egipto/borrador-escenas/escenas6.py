E = {}
E['lb-cantera'] = ('Los vecinos de la mangosta y la ferretería', '''// LB-CANTERA (frases 13–14), sin cartela y sin barra del año. Diez planos:
//  1. la plaza de Heracleópolis: un vecino cruza con un huevo de cocodrilo y se lo ofrece a la estatua («worship»); en «little animal» sale de la
//     cesta una mangosta de verdad, se lo quita de las manos y lo casca en «eats crocodile eggs»; los vecinos, encantados;
//  2. desde la muralla ven la bandera del cocodrilo sobre el laberinto; uno le tira un huevo, que se estrella en «crocodiles», y los tres y la
//     mangosta le dan la espalda a la vez;
//  3. Plinio escribe («a Roman who wrote»); su secretario lanza un rollo más a lo alto de la torre, que se ladea y se viene abajo en «Strabo»;
//  4. un vecino da mazazos en la esquina («hated the labyrinth»); cae un trozo de cornisa, esconde el mazo a la espalda y se va silbando mientras
//     cae otro («terrible damage»); la vecina compara la nariz del suelo con la cara del coloso;
//  5. la mangosta rueda un huevo por la orilla; en «the crocodiles» asoma uno del agua, y ella se para, se levanta y nos mira («didn't help»);
//  6. el mostrador: el cantero da dos golpes de nudillos en el sillar («very good stone»), lo ata («already cut») y el cliente se lo lleva en la
//     cabeza («ready to go»); la siguiente se adelanta;
//  7. la fila hasta el horizonte: Atom llega con su carretilla; pasan dos con una columna en alto («a column») y otro con un bloque («a block»);
//  8. GAG 4: Atom, subido a un sillar, sujeta la carretilla; la columna baja rodando y cae en el morro («for it»); pausa, cruje, y en «hardware»
//     la carretilla hace palanca y sale volando él; los de la fila dan un paso atrás;
//  9. los siglos: el edificio baja día tras día («haul away»), Atom sigue cruzando el cielo, y encima salen las casitas («settled»);
// 10. el pueblito: Atom cae por fin («houses»), abre el plano de los alemanes («Germans»), mira las casitas y el plano se tacha («labyrinth»).
// Depende de: heracleopolis plaza (cesta x 117–147, borde y 147), plinio (torre x 196–226, g.pluma), ribera (o.x, o.para, o.ojosX), cantera
// esquina (nariz x 100–136, arista x 146), mostrador (o.bloque), fila cerca (g.mango, g.cargador, o.columna, o.palanca), siglos y pueblito.''', r'''
const a = (f) => en('mangosta', f), b = (f) => en('ferreteria', f), FIN = E.duracion;
// s(t): el instante t de la escena (en segundos de la voz medida), escrito como fracción de su frase
const s = (t) => t < 25.6 ? a((t - 0.5) / 24.932) : b((t - 25.832) / 23.651);
const P2 = s(7.1), P3 = s(11.45), P4 = s(16.02), P5 = s(20.86), P6 = s(25.66), P7 = s(31.62), P8 = s(35.56), P9 = s(39.52), P10 = s(44.92);
const C = T.C, K = hex('#1a1424'), RD = Math.round, cl = (v, i = 0, f = 1) => Math.max(i, Math.min(f, v));
const lin = (t, i, f) => cl((t - i) / (f - i)), suave = (t, i, f) => { const u = lin(t, i, f); return u * u * (3 - 2 * u); };
const mez = (p, q, u) => { const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const pon = (x, y, col, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? col : mez(R.pget(x, y), col, u)); };
const azar = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], um = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const sombra = (x, y, w = 7, u = 0.36) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2) pon(x + i, y + j, K, u); };
const charla = (t, v = 7) => Math.sin(t * v) > 0;
// un personaje en su sitio, con la sombra pegada a los pies
const act = (def, x, y, t, o = {}) => { x = RD(x); y = RD(y); if (o.sombra !== false) sombra(x + 7, y, 7, o.salto ? 0.2 : 0.36); return R.actor(def, x, y, t, o); };
const brinco = (t, t0, alto = 5, dur = 0.32) => { const u = (t - t0) / dur; return u > 0 && u < 1 ? RD(Math.sin(u * Math.PI) * alto) : 0; };
// una nube de polvo que se abre a ras de suelo (u 0–1)
const polvo = (x, y, u, r = 12, col = C.arenaL) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < 9; k++) { const g = k / 8 * Math.PI, d = r * (0.35 + u), X = x + Math.cos(g) * d * 1.4, Y = y - Math.sin(g) * d * 0.6 - u * 3, q = r * 0.34 * (1 - u * 0.5); for (let j = -q; j <= q; j++) for (let i = -q; i <= q; i++) if (i * i + j * j <= q * q && um(RD(X + i) & 255, RD(Y + j) & 255) < 1.05 - u) pon(X + i, Y + j, k % 3 ? col : C.piedraL, 0.75); } };
// trocitos de piedra o de cáscara que saltan de (x, y) y caen (u 0–1)
const esquirlas = (x, y, u, n, sem, o = {}) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < n; k++) { const g = (o.a0 ?? -2.9) + azar(k, sem) * (o.da ?? 2.6), v = (o.v ?? 26) * (0.5 + azar(k, sem + 1) * 0.7), X = x + Math.cos(g) * v * u, Y = y + Math.sin(g) * v * u + (o.g ?? 34) * u * u, c = o.c ?? [C.piedraL, C.piedra, C.piedraS]; pon(X, Y, c[k % 3]); pon(X + 1, Y, c[(k + 1) % 3]); if (k % 2) { pon(X, Y + 1, c[2]); pon(X + 1, Y - 1, c[0]); } } };
// una pieza larga girada: de u0 a u1 a lo largo de «ang» desde (x, y), de medio grueso w; col(u, v) da el color; con su contorno
const pieza = (x, y, ang, u0, u1, w, col) => { const ca = Math.cos(ang), sa = Math.sin(ang), L = Math.ceil(Math.max(Math.abs(u0), Math.abs(u1)) + w + 2); for (let j = -L; j <= L; j++) for (let i = -L; i <= L; i++) { const u = i * ca + j * sa, v = -i * sa + j * ca; if (u < u0 - 1 || u > u1 + 1 || Math.abs(v) > w + 1) continue; pon(x + i, y + j, u < u0 || u > u1 || Math.abs(v) > w ? K : col(u, v)); } };
const MAD = (u, v) => (v < -0.4 ? C.maderaL : v > 0.6 ? C.maderaS : C.madera);
// un huevo estrellado: la clara a goterones, el borde oscuro y la yema con su brillo; ab, cuánto se ha abierto; g, cuánto ha goteado
const estrella = (x, y, ab, g) => { const L = [[-1, 0, 4.8], [4, 0, 4.2], [8, -2, 1.6], [-7, -4, 1.2], [10, -5, 0.8], [-5, 5 + g * 5, 1.3], [0, 7 + g * 10, 1.6], [6, 6 + g * 6, 1.3]], D = (i, j, m) => L.some(([p, q, k]) => Math.hypot(i - p * ab, j - q * ab) < k * (0.4 + ab * 0.6) + m) || L.slice(5).some(([p, q]) => Math.abs(i - p * ab) < 0.8 + m && j > 0 && j < q * ab); for (let j = -9; j <= 18; j++) for (let i = -11; i <= 11; i++) if (D(i, j, 0)) pon(x + i, y + j, i + j > 5 ? C.papiro : C.piedraL); else if (D(i, j, 1)) pon(x + i, y + j, K); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) < 3.2) pon(x + 2 + i, y + j, i + j < -2 ? C.oroL : i + j > 2 ? C.fuego : C.oro); for (let j = 2; j < 4 + g * 7; j++) { pon(x + 1, y + j, C.oro); pon(x + 2, y + j, C.fuego); } };
const mazo = (x, y, ang) => { pieza(x, y, ang, -2, 9, 0.7, MAD); pieza(x + Math.cos(ang) * 10, y + Math.sin(ang) * 10, ang + Math.PI / 2, -4.4, 4.4, 2.6, (u, v) => (Math.abs(u) > 3.3 ? C.maderaS : v < -1 ? C.maderaL : RD(u + v) % 3 === 0 ? C.maderaS : C.madera)); };
const rollo = (x, y, ang, L = 20) => { pieza(x, y, ang, -L / 2 - 2, L / 2 + 2, 0.9, () => C.oro); pieza(x, y, ang, -L / 2, L / 2, 2.6, (u, v) => (Math.abs(u) < 1.6 ? C.rojoE : v < -1.2 ? C.piedraL : v > 1.2 ? C.papiroS : C.papiro)); };
// un sillar atado con su cuerda, la base en y (el mismo que despacha el mostrador)
const sillar = (x, y, o = {}) => { const w = o.w ?? 17, h = o.h ?? 13, d = 5; x = RD(x); y = RD(y);
  for (let j = 0; j <= d; j++) for (let i = 0; i <= w; i++) pon(x + i + j, y - h - j, j === d || i === 0 && j ? K : i % 6 === 2 && j === 2 ? C.piedra : C.piedraL);
  for (let i = 0; i <= d; i++) for (let j = 0; j <= h; j++) pon(x + w + i, y - j - i, i === d || j === 0 ? K : (i + j) % 5 === 0 ? C.piedraSS : C.piedraS);
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) pon(x + i, y - j, i === 0 || i === w || j === 0 ? K : j === h ? C.piedraL : azar(i, j + 7) > 0.86 ? C.piedraS : i > w - 3 ? mez(C.piedra, C.piedraS, 0.4) : C.piedra);
  const cx = x + 9, cy = y - 7; for (const [i, j] of [[-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 0], [-3, -1], [3, -1], [0, 2], [-1, 0], [1, 0]]) pon(cx + i, cy + j, C.turquesa);
  if (o.cuerda !== false) for (const X of [x + 4, x + 13]) { for (let j = 1; j <= h; j++) { pon(X, y - j, j % 3 ? C.papiroS : C.maderaS); pon(X + 1, y - j, C.maderaS); } for (let j = 0; j < d; j++) { pon(X + j, y - h - j, C.papiroS); pon(X + j + 1, y - h - j, C.maderaS); } } };
// una columna tumbada, del capitel (izquierda) a la basa, con el eje en y
const columna = (x0, x1, y, r = 5) => { x0 = RD(x0); x1 = RD(x1); y = RD(y); for (let x = x0; x <= x1; x++) { const q = x - x0, rr = q < 10 ? r + 3 - q * 0.32 : q > x1 - x0 - 5 ? r + 1 : r; for (let j = -Math.ceil(rr) - 1; j <= Math.ceil(rr) + 1; j++) { const v = j / rr; if (Math.abs(v) > 1 || q === 0 || x === x1) { if (Math.abs(j) <= rr + 1) pon(x, y + j, K); continue; } let c = v < -0.55 ? C.piedraL : v < 0.2 ? C.piedra : v < 0.7 ? C.piedraS : C.piedraSS; if (q >= 10 && (j + 20) % 3 === 0) c = mez(c, C.piedraS, 0.55); if (q < 10) c = q % 3 === 1 ? mez(C.turquesa, c, 0.25 + Math.max(0, v) * 0.4) : c; else if (q < 13 || (q > 15 && q < 18)) c = mez(C.rojoE, c, 0.2 + Math.max(0, v) * 0.35); else if (q > 12 && q < 16) c = mez(C.ocre, c, 0.2); pon(x, y + j, c); } } };
// la carretilla de Atom, vista de lado: x, la punta del mango; S, el suelo
const carretilla = (x, S, dx = 0) => { x = RD(x); sombra(x + 26, S, 16, 0.32); pieza(x + 15, S - 8, 1.5, 0, dx ? 5 : 7, 0.7, MAD);
  R.poligono([[x + 11, S - 19], [x + 40, S - 16], [x + 35, S - 5], [x + 17, S - 6]], K); R.poligono([[x + 13, S - 18], [x + 38, S - 15], [x + 34, S - 6], [x + 18, S - 7]], (X, Y) => (Y < S - 15 ? C.maderaL : (Y - S + 40) % 4 === 0 ? C.maderaS : (X - x) % 9 === 0 ? C.maderaS : C.madera));
  pieza(x, S - 8, 0.05, 0, 38, 0.8, (u, v) => (v < 0 ? C.maderaL : C.maderaS)); const cx = x + 38, cy = S - 5; R.disco(cx, cy, 5.4, K); R.disco(cx, cy, 4.4, C.maderaL); R.disco(cx, cy, 3, C.maderaS); for (let k = 0; k < 2; k++) { const g = dx / 5 + k * Math.PI / 2; R.linea(cx - Math.cos(g) * 3, cy - Math.sin(g) * 3, cx + Math.cos(g) * 3, cy + Math.sin(g) * 3, C.maderaL); } pon(cx, cy, C.oro); };
const atom = (x, y, t, o = {}) => { if (o.sombra !== false) sombra(x, y, 6, 0.36); return T.AT.atom(R, x, y, t, o); };
// Atom por los aires: se dibuja de pie en un búfer y se pega girado; (cx, cy), el centro
const bufA = R.nuevo();
const atomGira = (cx, cy, ang, t, o = {}) => { bufA.fill(0); const prev = R.usar(bufA); T.AT.atom(R, 160, 100, t, o); R.usar(prev); const ca = Math.cos(ang), sa = Math.sin(ang); for (let j = -17; j <= 17; j++) for (let i = -17; i <= 17; i++) { const u = RD(160 + i * ca + j * sa), v = RD(91 - i * sa + j * ca), c = bufA[v * 320 + u]; if (c) pon(cx + i, cy + j, c); } };
const FRANJA = (p, v) => { const f = azar(RD(p) + 30, RD(v) + 40), n = Math.floor((p + 24) / 4) % 3, u = (p + 24) % 4; if (v < -3.4) return f > 0.5 ? C.piedraL : C.piedra; if (v > 3.4 || u < 1.1) return f > 0.7 ? C.piedraSS : C.piedraS; return f > 0.84 ? C.piedraS : mez([C.turquesa, C.rojoE, C.ocre][n], C.piedra, 0.25 + Math.max(0, v) * 0.05); };
const cornisa = (x, y) => { x = RD(x); y = RD(y); const w = 21, h = 11, d = 5; for (let j = 0; j <= d; j++) for (let i = 0; i <= w; i++) pon(x + i + j, y - h - j, j === d || (i === 0 && j) ? K : azar(i, j) > 0.6 ? C.piedra : i % 7 === 3 ? C.piedraS : C.piedraL); for (let i = 1; i <= d; i++) for (let j = 0; j <= h; j++) pon(x + w + i, y - j - i, i === d || j === 0 ? K : (i * 3 + j) % 5 === 0 ? C.piedraSS : C.piedraS); for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { if (j === h && i > 14 && i < 18) continue; pon(x + i, y - j, i === 0 || i === w || j === 0 ? K : FRANJA(i - 10, 5.5 - j)); } };
const nota = (x, y, u) => { if (u <= 0 || u >= 1) return; const X = x + Math.sin(u * 7) * 3, Y = y - u * 26; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [-1, 1], [0, -1], [1, -1], [1, -2], [1, -3], [1, -4], [1, -5], [2, -5], [3, -4], [3, -3], [4, -3]]) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pon(X + i + p, Y + j + q, C.piedraL); for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [-1, 1], [0, -1], [1, -1], [1, -2], [1, -3], [1, -4], [1, -5], [2, -5], [3, -4], [3, -3], [4, -3]]) pon(X + i, Y + j, K); };
const bufido = (x, y, u, d) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < 3; k++) { const X = x + d * (4 + u * 12 + k * 4), Y = y - k * 2 - u * 5, r = 2.6 * (1 - u * 0.6); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) < r) pon(X + i, Y + j, C.blanco, 0.9 - u * 0.5); } };

// 1 · la plaza: la ofrenda, y la mangosta que sale de la cesta a por el huevo
const llega = s(2.0), adora = s(2.45), asoma = s(4.1), zarpa = s(4.95), come = s(5.5), cascara = s(6.2);
const p1 = (t) => {
  const g = T.heracleopolis(R, t, { encuadre: 'plaza', huevos: 0.55 }), S = g.suelo;
  const xv = lerp(178, 92, lin(t, -0.2, llega)), an = t < llega, yv = S + 1 + RD(cl((xv - 94) / 14) * 7), alza = suave(t, adora, s(2.9));
  const reza = (t > adora && t < s(3.7)) || t > s(5.9);
  act(EL.vecinaHer2LB, 206, S, t, { dir: -1, brazos: reza && charla(t, 5), sonrisa: true, habla: !reza && charla(t) });
  const r3 = act(EL.vecinoHer3LB, lerp(282, 238, suave(t, 0.2, s(1.6))), S + 3, t, { dir: -1, anda: t > 0.2 && t < s(1.6), sostiene: true, sonrisa: t > s(5.6), sorpresa: t > asoma && t < s(5.3) });
  T.e_huevo(R, r3.mano[0] - 2, r3.mano[1] - 4, 5.2, 4.1, -0.7, 5);
  // la de verdad: sale de la cesta, estira las manos y se lo queda
  const sale = suave(t, asoma, s(4.45)), baja = Math.sin(lin(t, zarpa, zarpa + 0.25) * Math.PI) * 4, ms = RD(186 - sale * 32);
  if (sale > 0) { R.recorte([90, 70, 190, 147]); T.e_mangosta(R, 128 - baja, ms, t, { s: 0.82, dir: -1, pose: 'alerta', oy: t > come ? Math.round(Math.sin(t * 15)) * 0.8 : 0, k: 3 }); R.recorte(null); }
  const v1 = act(EL.vecinoHer1LB, xv, yv, t, { dir: an ? -1 : 1, anda: an, sostiene: t < zarpa + 0.05 ? [an ? xv - 8 : xv + 22, yv - 14 - alza * 5] : false, brazos: t > s(5.3) && charla(t, 6), sorpresa: t > asoma + 0.1 && t < s(5.3), sonrisa: t > s(5.3) || t < asoma });
  const h0 = [v1.mano[0] + (an ? -3 : 3), v1.mano[1] - 4], h1 = [119 - baja, ms - 20], q = lin(t, zarpa, zarpa + 0.14);
  if (t < come) T.e_huevo(R, lerp(h0[0], h1[0], q), lerp(h0[1], h1[1], q) - Math.sin(q * Math.PI) * 5, 5.6, 4.5, -0.6 + q * 0.8, 3);
  else if (t < s(6.75)) { const c0 = C.piedraL, cx = 119, cy = ms - 19; for (let j = 0; j < 5; j++) for (let i = -4 + (j > 2 ? j - 2 : 0); i <= 4 - (j > 2 ? j - 2 : 0); i++) pon(cx + i, cy + j, Math.abs(i) === 4 - (j > 2 ? j - 2 : 0) || j === 4 ? K : j === 0 ? (i & 1 ? C.oro : C.oroL) : i > 1 ? C.papiro : c0); }
  for (const [t0, k] of [[come, 3], [cascara, 8]]) esquirlas(118, 132, lin(t, t0, t0 + 0.6), 7, k, { v: 22, c: [C.piedraL, C.papiro, C.piedraS] });
  T.heracleopolisDelante(R, t, { encuadre: 'plaza', huevos: 0.55 });
};
// 2 · desde la muralla: el huevo al cocodrilo de la bandera, y los tres se dan la vuelta a la vez
const senala = s(7.3), enfada = s(8.45), lanza = s(9.0), pega = s(9.5), vuelta = s(10.15);
const p2 = (t) => {
  const o = { encuadre: 'plaza', camara: 'cerca', mangosta: false }, g = T.heracleopolis(R, t, o), S = g.suelo;
  const d = t > vuelta ? -1 : 1, br = (k) => brinco(t, vuelta - 0.06 + k * 0.03, 5, 0.3);
  const hu = lin(t, lanza, pega); if (t >= pega) estrella(208, 45 + Math.sin(t * 3.1) * 1.4, lin(t, pega, pega + 0.12), lin(t, pega + 0.2, P3));
  act(EL.vecinaHer2LB, 48, S, t, { dir: d, enfado: t > enfada, dedo: t > s(8.6) && t < s(9.6), habla: t < vuelta && charla(t, 8), salto: br(0) });
  act(EL.vecinoHer1LB, 86, S, t, { dir: d, enfado: t > enfada + 0.15, sostiene: t < lanza ? [86 + (t > enfada ? -2 : 20), S - 14 - suave(t, enfada, lanza) * 10] : false, dedo: t >= lanza && t < s(9.75), salto: br(1) || brinco(t, lanza - 0.05, 3, 0.25) });
  if (t < lanza) T.e_huevo(R, 86 + lerp(17, -2, suave(t, enfada, enfada + 0.25)), S - 17 - suave(t, enfada, lanza) * 9, 5, 4, -0.6, 3);
  act(EL.vecinoHer3LB, lerp(194, 176, suave(t, P2, s(7.6))), S, t, { dir: t < s(7.6) ? -1 : d, anda: t < s(7.6), enfado: t > enfada + 0.3, dedo: t > s(7.65) && t < s(9.4), habla: t > s(7.65) && t < s(9.2) && charla(t), salto: br(2) });
  T.heracleopolisDelante(R, t, o);
  const mm = lin(t, enfada, enfada + 0.3); T.e_mangosta(R, 117, 140, t, { s: 0.72, pose: 'sentada', colgada: true, mala: mm, mira: t > vuelta + 0.12 ? -1 : 1, k: 2 });
  if (hu > 0 && hu < 1) T.e_huevo(R, lerp(92, 207, hu), lerp(122, 45, hu) - Math.sin(hu * Math.PI) * 22, lerp(5, 2.6, hu), lerp(4, 2.2, hu), hu * 14, 3);
  esquirlas(207, 45, lin(t, pega, pega + 0.5), 8, 21, { v: 20, a0: -3.1, da: 3.1, c: [C.piedraL, C.oro, C.papiro] });
  for (const [x, k] of [[48, 0], [86, 1], [176, 2]]) bufido(x + 1, S - 15, lin(t, vuelta + 0.4 + k * 0.05, vuelta + 1.1 + k * 0.05), -1);
};
// 3 · Plinio: un rollo más encima de la torre, y la torre encima de él
const tira = s(12.95), posa = s(13.5), ladea = s(13.55), cae = s(14.75);
const p3 = (t) => {
  const torre = t < cae ? lin(t, ladea, cae) * 0.34 : 0.34 + lin(t, cae, s(15.7)) * 0.66, o = { encuadre: 'plinio', torre }, g = T.heracleopolis(R, t, o);
  const piensa = t > s(12.7) && t < s(13.4), wx = piensa ? -2 : Math.sin(t * 9) * 2, wy = piensa ? -9 : Math.sin(t * 17) * 0.8 - 1;
  const susto = torre > 0.62;
  const p = R.actor(EL.plinioLB, 150, g.suelo, t, { dir: 1, sostiene: [g.pluma[0] - 1 + wx, g.pluma[1] - 4 + wy], sorpresa: susto && t < s(15.7), habla: piensa && charla(t) });
  T.heracleopolisDelante(R, t, o);
  { const [mx, my] = p.mano; R.linea(mx, my + 2, mx + 5, my - 9, K); R.linea(mx + 1, my + 2, mx + 6, my - 9, C.maderaL); for (let k = 0; k < 6; k++) { pon(mx + 5 + (k >> 1), my - 8 - k, C.blanco); pon(mx + 6 + (k >> 1), my - 8 - k, C.piedraS); } }
  // el secretario
  const xs = t < s(15.35) ? lerp(322, 246, suave(t, P3, s(12.7))) : lerp(246, 330, lin(t, s(15.35), P4 + 0.5)), anda = t < s(12.7) || t > s(15.35), S = 167;
  const q = act(EL.griego1LB, xs, S, t, { dir: t > s(15.35) ? 1 : -1, anda, pal: { A: hex('#f0e8d8'), Q: hex('#c0b49c'), C: hex('#f0e8d8'), c: hex('#c0b49c') }, sostiene: t < tira, dedo: t >= tira && t < s(13.3), sonrisa: t > posa && t < s(14.0), sorpresa: t > s(14.0), brazos: t > s(14.75) && t < s(15.35), salto: brinco(t, tira - 0.05, 4, 0.3) });
  const top = [210, 81], la = suave(torre, 0, 0.34) * 0.16; let X, Y, A = 0;
  if (t < tira) { X = q.mano[0] - 6; Y = q.mano[1] - 4; } else if (t < posa) { const u = lin(t, tira, posa); X = lerp(q.mano[0] - 6, top[0], u); Y = lerp(140, top[1], u) - Math.sin(u * Math.PI) * 26; A = -u * 6.283; } else if (t < cae) { X = top[0] - Math.sin(la) * 125; Y = top[1] + 1; A = -la; } else { const u = lin(t, cae, s(15.45)); X = lerp(190, 118, u); Y = lerp(82, 174, u * u) - Math.sin(u * Math.PI) * 10; A = -u * 7.4; if (u >= 1) { X = lerp(118, 66, suave(t, s(15.45), P4)); Y = 174; A = 0; } }
  if (Y > 173) sombra(X, 177, 11, 0.4); rollo(X, Y, A);
};
// 4 · la esquina: los mazazos, el trozo que cae y el que se va silbando
const golpes = [s(16.42), s(16.92), s(17.44)], cae1 = s(17.6), suelo1 = s(17.95), disimula = s(18.45), cae2 = s(19.4), suelo2 = s(19.78);
const p4 = (t) => {
  const g = T.cantera(R, t, { encuadre: 'esquina' });
  // la vecina que compara la nariz con la cara
  const ve = t > s(18.9); act(EL.vecinaHer2LB, 74, 174, t, { dir: ve ? -1 : 1, dedo: (t > s(19.1) && t < s(20.5)) || (t > s(17.1) && t < s(18.0)), sorpresa: t > suelo1 && t < s(18.8), habla: ve && charla(t), sonrisa: t < s(17.4) });
  // los dos trozos de cornisa que caen
  for (const [t0, t1, x0, x1, k] of [[cae1, suelo1, 160, 147, 1], [cae2, suelo2, 182, 176, 0]]) if (t > t0 - 0.02) { const u = lin(t, t0, t1), Y1 = 165 + k * 8, X = lerp(x0, x1, u), Y = lerp(68, Y1 - 6, u * u); if (u >= 1) { sombra(x1 + 2, Y1 + 1, 15, 0.4); cornisa(x1 - 11, Y1); } else pieza(X, Y, u * 3.14, -10, 10, 5.4, FRANJA); polvo(x1, Y1 + 1, lin(t, t1, t1 + 0.7), 16, C.piedraL); }
  // el del mazo
  const n = golpes.findIndex((q) => t < q + 0.16), q = n < 0 ? 2 : n, u = t < golpes[0] - 0.4 ? 0 : lin(t, golpes[q] - 0.34, golpes[q]), pegando = t < cae1;
  const x = t < disimula ? lerp(162, 171, suave(t, cae1 + 0.05, s(18.0))) : lerp(171, 262, lin(t, s(18.75), P5)), huye = t > s(18.75);
  const ang = pegando ? (u < 0.65 ? lerp(-2.9, -0.6, suave(u, 0, 0.65)) : lerp(-0.6, -3.3, (u - 0.65) / 0.35)) : -1.2, S = 166;
  const sal = brinco(t, cae1 + 0.08, 6, 0.3) || brinco(t, suelo2, 4, 0.26);
  if (t >= disimula) { const X = RD(x) + (huye ? 1 : 13), Y = S - 8 - sal; mazo(X, Y, huye ? -2.3 : -0.8); }   // escondido a la espalda
  const v = act(EL.vecinoHer3LB, x, S, t, { dir: huye ? 1 : -1, anda: huye, salto: sal, enfado: pegando, sorpresa: t > cae1 && t < s(18.35), sonrisa: t > s(18.35), sostiene: t < disimula ? (pegando ? [x + 2 + Math.cos(ang) * 6, S - 11 + Math.sin(ang) * 8] : [x - 3, S - 6]) : false });
  if (t < disimula) mazo(v.mano[0], v.mano[1], ang);
  for (const [k, q2] of golpes.entries()) { esquirlas(148, 140, lin(t, q2, q2 + 0.55), 9, 30 + k, { a0: -2.6, da: 2.2, v: 30 }); polvo(148, 146, lin(t, q2, q2 + 0.4), 8, C.piedraL); }
  for (let k = 0; k < 5; k++) nota(x + 14, S - 20, lin(t, s(18.8) + k * 0.42, s(18.8) + k * 0.42 + 0.9));
  T.canteraDelante(R, t, { encuadre: 'esquina' });
};
// 5 · la ribera: el huevo que rueda y los ojos del agua
const frena = s(23.08);
const p5 = (t) => {
  const x = t < frena ? lerp(66, 152, lin(t, P5 - 0.1, frena)) : 152, ojos = suave(t, s(22.95), s(23.5)), para = lin(t, s(23.3), s(23.75));
  const o = { encuadre: 'ribera', x, para, ojos, ojosX: lerp(240, 230, suave(t, s(23.3), s(24.4))), mala: suave(t, s(23.9), s(24.2)), mira: t > s(24.85) ? 0 : 1 };
  T.heracleopolis(R, t, o);
  if (ojos > 0) for (let k = 0; k < 7; k++) { const u = ((t - s(22.6)) * 0.9 + k * 0.19) % 1, X = 192 + azar(k, 3) * 38, Y = 126 - u * 5; if (u < 0.9) { pon(X, Y, C.blanco); pon(X + 1, Y, C.lago3); pon(X, Y + 1, C.lago3); } }
  T.heracleopolisDelante(R, t, o);
};
// 6 · el mostrador: los nudillos, la cuerda y el sillar que se va en la cabeza
const toca = s(27.7), ata = s(28.95), listo = s(29.95), corre = s(30.1), alza6 = s(30.5);
const p6 = (t) => {
  const golpe = lin(t, toca, toca + 0.8), cuerda = lin(t, ata, listo), bx = lerp(146, 108, suave(t, corre, alza6)), o = { encuadre: 'mostrador', bloque: t < alza6 ? { x: bx, golpe, cuerda } : undefined }, g = T.cantera(R, t, o);
  const nud = golpe > 0 && golpe < 1 ? Math.sin(golpe * Math.PI * 4) * 3 : 0, atando = t > ata && t < listo;
  R.actor(EL.canteroLB, g.cantero.x - (t > corre ? RD(lin(t, corre, alza6) * 10) : 0), g.cantero.suelo, t, { dir: -1, sostiene: t < s(27.4) || t > s(31.0) ? false : [160 - (t > corre ? 12 : 0) + (atando ? Math.sin(t * 14) * 5 : 0), 121 + nud + (atando ? Math.cos(t * 14) * 4 : 0)], habla: (t < s(27.4) || t > s(28.5)) && charla(t), sonrisa: true, dedo: t > s(31.05) });
  T.canteraDelante(R, t, o);
  // la clienta que espera y se adelanta; el cliente que se lleva el sillar por delante del mostrador
  act(EL.clienta2LB, lerp(46, 82, suave(t, s(30.95), P7)), 162, t, { dir: 1, anda: t > s(30.95), habla: t > s(26.6) && t < s(27.4) && charla(t), sonrisa: t > s(28.3), sorpresa: t > alza6 && t < s(30.9) });
  const se = lin(t, s(30.8), P7 + 0.1), xc = t < s(26.5) ? lerp(58, 84, suave(t, P6, s(26.5))) : lerp(84, 156, se), Sc = 166 + RD(suave(t, s(30.8), s(31.1)) * 6), an = t < s(26.5) || se > 0;
  const arriba = lin(t, alza6, s(30.72));
  act(EL.cliente1LB, xc, Sc, t, { dir: 1, anda: an, dedo: t > s(26.5) && t < s(27.4), habla: t > s(26.5) && t < s(27.5) && charla(t, 8), sonrisa: t > s(28.0), brazos: t > alza6 - 0.1, salto: brinco(t, s(28.25), 4) });
  if (t >= alza6) sillar(lerp(108, xc - 3, arriba), lerp(131, Sc - 25 + (an ? Math.floor(t * 5) % 2 : 0), arriba) - Math.sin(arriba * Math.PI) * 8);
  for (const k of [0, 1]) { const u = lin(t, toca + 0.05 + k * 0.4, toca + 0.4 + k * 0.4); if (u > 0 && u < 1) for (const an of [-2.7, -2.1, -1.5]) for (let q = 0; q < 6 * (1 - u) + 1; q++) { const X = 148 + Math.cos(an) * (5 + u * 8 + q), Y = 119 + Math.sin(an) * (5 + u * 8 + q); pon(X, Y, C.piedraL); pon(X + 1, Y, C.piedraL); pon(X, Y + 1, K, 0.5); } }
  for (const [x, y, t0, L] of [[149, 117, s(28.3), 9], [164, 113, s(28.5), 6]]) { const u = lin(t, t0, t0 + 0.5); if (u > 0 && u < 1) { const l = Math.sin(u * Math.PI) * L; for (let q = 0; q <= l; q++) for (const [i, j] of [[q, 0], [-q, 0], [0, q], [0, -q]]) { pon(x + i, y + j, q < l * 0.5 ? C.blanco : C.fuegoL); if (q < 2) pon(x + i + 1, y + j + 1, C.blanco); } } }
  for (const k of [0, 1]) polvo(150, 122, lin(t, toca + 0.05 + k * 0.4, toca + 0.35 + k * 0.4), 5, C.piedraL);
};
// 7 · la fila hasta el horizonte: los que vuelven con lo suyo y Atom, que llega con su carretilla
const p7 = (t) => {
  const o = { encuadre: 'fila', vuelta: 0 }; T.cantera(R, t, o);
  const para = s(33.1), xa = lerp(-34, 46, suave(t, P7 - 0.5, para)), an = t < para;
  T.burro(R, lerp(180, 194, suave(t, P7, s(32.8))), 153, t, { s: 0.92, dir: 1, anda: t < s(32.8), carga: 'vacio', k: 3 });
  act(EL.cliente3LB, lerp(206, 220, suave(t, P7, s(32.8))), 154, t, { dir: t > s(33.2) ? -1 : 1, anda: t < s(32.8), sorpresa: t > s(33.6) && t < s(34.6), sonrisa: t > s(34.6), habla: t > s(32.9) && t < s(33.5) && charla(t) });
  carretilla(xa + 7, 163, an ? xa : 0);
  atom(xa, 163, t, { dir: 1, pose: an ? 'sostiene' : t < s(33.9) ? 'piensa' : 'brazos', cara: t < para ? 'sonrisa' : 'sorpresa' });
  // los que vuelven: dos con una columna al hombro y otro con un bloque en la cabeza
  const x = lerp(326, 92, lin(t, s(31.9), P8 + 0.1)), S = 176, pa = Math.floor(t * 5) % 2;
  act(EL.obreroAntiguo1LB, x, S, t, { dir: -1, anda: true, brazos: true, sonrisa: true }); act(EL.obreroAntiguo2LB, x + 42, S, t, { dir: -1, anda: true, brazos: true }); columna(x - 12, x + 68, S - 29 - pa, 4.4);
  act(EL.cliente1LB, x + 92, S - 1, t, { dir: -1, anda: true, brazos: true, sonrisa: true }); sillar(x + 89, S - 26 - pa);
  T.canteraDelante(R, t, o);
};
// 8 · GAG 4: la columna, la carretilla y Atom por los aires
const rueda = s(35.95), cruje = s(37.65), sale8 = s(38.2);
const p8 = (t) => {
  const col = lin(t, rueda, s(37.35)), pal = lin(t, sale8 - 0.08, sale8 + 0.22), o = { encuadre: 'fila', camara: 'cerca', columna: col, palanca: pal, gira: 0 }, g = T.cantera(R, t, o);
  const S = g.suelo, vu = lin(t, sale8 + 0.04, s(39.15)), fuera = vu > 0;
  act(EL.canteroLB, g.cargador.x - 6, g.cargador.suelo, t, { sombra: false, dir: -1, sostiene: t < rueda + 0.4 ? [g.cargador.x - 14, g.cargador.suelo - 9] : false, enfado: t < rueda + 0.2, sorpresa: t > sale8, brazos: t > s(38.7), sonrisa: t > s(36.9) && t < sale8 });
  const ay = t > sale8 + 0.1, atras = suave(t, s(38.75), s(39.3));
  act(EL.clienta2LB, 34 - atras * 4, 170, t, { dir: 1, sorpresa: ay, sonrisa: !ay, habla: t < s(36.8) && charla(t) });
  act(EL.cliente3LB, 62 - atras * 10, 164, t, { dir: 1, sorpresa: ay, anda: atras > 0 && atras < 1, salto: brinco(t, sale8 + 0.12, 5), dedo: t > s(36.1) && t < s(36.9) });
  // el sillar al que se sube Atom para llegar al mango
  sombra(105, 163, 13, 0.4); sillar(93, 163, { cuerda: false, w: 19, h: 9 });
  const [mx, my] = g.mango, tiembla = t > cruje && t < sale8 ? RD(Math.sin(t * 40)) : 0;
  if (!fuera) T.AT.atom(R, mx - 7 + tiembla, my + 15, t, { dir: 1, pose: 'brazos', cara: t < rueda + 0.3 ? 'normal' : t < cruje ? 'sonrisa' : 'sorpresa' });
  else if (vu < 1) { const X = lerp(108, 226, vu), Y = lerp(110, -22, Math.sin(vu * Math.PI / 2)); for (let k = 1; k < 9; k++) { const w = vu - k * 0.035; if (w > 0) { const q = Math.sin(w * Math.PI / 2); pon(lerp(108, 226, w), lerp(110, -22, q) + 4, C.blanco, 0.8 - k * 0.08); pon(lerp(108, 226, w) - 3, lerp(110, -22, q) + 9, C.blanco, 0.6 - k * 0.06); } } atomGira(X, Y, vu * 9.5, t, { dir: 1, pose: 'brazos', cara: 'sorpresa' }); }
  T.canteraDelante(R, t, o);
};
// 9 · los siglos: baja el edificio, pasan los días, Atom sigue por los aires y encima salen las casitas
const p9 = (t) => {
  const q = t < s(42.0) ? lerp(1, 0.31, lin(t, P9 + 0.62, s(42.0))) : t < s(42.6) ? lerp(0.31, 0.12, lin(t, s(42.0), s(42.6))) : lerp(0.12, 0, lin(t, s(42.6), s(44.1)));
  T.cantera(R, t - P9 + 0.4, { encuadre: 'siglos', queda: q, dias: 3 });   // el reloj del decorado, desde el corte: empieza y acaba de día
  const u = lin(t, s(39.85), s(41.55)); if (u > 0 && u < 1) { const X = lerp(-16, 338, u), Y = 74 - Math.sin(u * 2.7) * 46; for (let k = 1; k < 7; k++) { const w = u - k * 0.022; pon(lerp(-16, 338, w), 74 - Math.sin(w * 2.7) * 46, C.blanco, 0.7 - k * 0.1); } atomGira(X, Y, u * 15, t, { dir: 1, pose: 'brazos', cara: 'sorpresa' }); }
};
// 10 · el pueblito: Atom aterriza, saca el plano de los alemanes y no: eran casas
const toca10 = s(45.6), abre = s(47.05), duda = s(47.75), cruz = s(48.8);
const plano = (x, y, u) => { const w = RD(23 * u), h = 15; if (w < 2) return; x = RD(x); y = RD(y); for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const bo = Math.abs(j) === h || Math.abs(i) === w, ro = Math.abs(i) > w - 3; pon(x + i, y + j, bo ? K : ro ? (Math.abs(i) === w - 1 ? C.papiroS : C.papiro) : i === 0 || j === 0 ? mez(C.piedraL, C.papiroS, 0.35) : Math.abs(i) < 18 && Math.abs(j) < 13 && (Math.floor((i + 18) / 6) * 5 + Math.floor((j + 13) / 5) * 3) % 7 === 1 ? hex('#f0b8b0') : (i * 7 + j * 5) % 23 === 0 ? C.papiro : C.piedraL); }
  // el laberinto en azul: vueltas cuadradas con sus pasos
  const Z = C.lapis; for (const [p, q, hueco] of [[17, 12, [1, -4]], [13, 9, [-1, 3]], [9, 6, [1, 0]], [5, 3, [-1, -1]]]) if (p < w - 3) { for (let i = -p; i <= p; i++) for (const d of [-1, 1]) if (!(d === hueco[0] && Math.abs(i - hueco[1]) < 3)) pon(x + i, y + d * q, Z); for (let j = -q; j <= q; j++) for (const d of [-1, 1]) pon(x + d * p, y + j, Z); } if (w > 9) R.disco(x, y, 1, C.rojoE); };
const equis = (x, y, u) => { if (u <= 0) return; const L = 15 * (1 + (1 - u) * 0.8); for (const g of [Math.PI / 4 - 0.12, -Math.PI / 4 + 0.12]) pieza(x, y, g, -L, L, 1.9, (p, v) => (v < -0.6 ? C.hiloL : v > 1 ? C.hiloS : C.hilo)); };
const p10 = (t) => {
  const o = { encuadre: 'pueblito', carreta: lerp(0.1, 0.5, lin(t, P10 - 0.3, FIN)) }; T.cantera(R, t, o);
  const S = 175, ac = t < toca10 ? lin(t, s(45.15), toca10) : 1, ax = 254;
  act(EL.canteroLB, 206, S, t, { dir: 1, sorpresa: t > s(45.35) && t < s(46.6), habla: t > s(47.9) && charla(t), sonrisa: t > s(46.6), dedo: t > s(48.0), salto: brinco(t, toca10, 5), sostiene: false });
  if (ac > 0 && ac < 1) atomGira(lerp(200, ax, ac), lerp(-14, S - 9, ac * ac), ac * 8, t, { dir: 1, pose: 'brazos', cara: 'sorpresa' });
  if (t >= toca10) { const ab = suave(t, abre, abre + 0.35), mareo = t < s(46.6);
    atom(ax, S, t, { dir: t < abre ? -1 : 1, pose: ab > 0 ? 'brazos' : mareo ? 'quieto' : 'piensa', cara: mareo ? 'sorpresa' : t > cruz ? 'triste' : 'normal' });
    if (mareo) for (let k = 0; k < 3; k++) { const g = t * 6 + k * 2.09, X = ax + Math.cos(g) * 12, Y = S - 23 + Math.sin(g) * 3; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) pon(X + i, Y + j, C.oro); }
    plano(ax, S - 34, ab); equis(ax, S - 34, lin(t, cruz, cruz + 0.12)); polvo(ax, S, lin(t, toca10, toca10 + 0.7), 18); }
  T.canteraDelante(R, t, o);
};
const efectos = [[0.7, 'pasos'], [asoma, 'pop'], [come, 'masca'], [lanza, 'whoosh'], [pega, 'chof'], [vuelta, 'toc'], [posa, 'toc'], [s(14.85), 'avalancha'], [golpes[0], 'golpecito'], [golpes[1], 'golpecito'], [golpes[2], 'golpecito'], [suelo1, 'boom'], [suelo2, 'boom'], [s(23.1), 'burbujas'], [toca + 0.1, 'golpecito'], [toca + 0.5, 'golpecito'], [corre + 0.05, 'toc'], [s(32.6), 'carro'], [rueda + 0.1, 'carro'], [s(37.3), 'toc'], [sale8, 'boing'], [sale8 + 0.3, 'whoosh'], [toca10, 'chof'], [abre, 'papel'], [cruz, 'sello']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año: null });
''')
