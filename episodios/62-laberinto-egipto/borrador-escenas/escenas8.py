E = {}

# lo que comparten los planos: apoyo (sombra pegada), actores y Atom con su sombra, resplandores, destellos y papeles sueltos
COMUN = r'''
const C = T.C, K = hex('#141020'), BL = hex('#ffffff'), clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, lin = (t, p, q) => clamp((t - p) / (q - p));   // tramo() ya va suavizado; lin, a velocidad constante
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
const dentro = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180;
// la sombra de contacto: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && dentro(x + i, y + j)) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const al = o.salto ?? 0, s = o.s ?? 1; if (o.sombra !== false) sombra(x, y, 7 * s, al); return T.AT.atom(R, x, y - al, t, o); };
// el brinco: cuánto se levanta en t un salto que empieza en t0, dura d y sube al
const brinco = (t, t0, d, al) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * al : 0; };
// un resplandor tramado que tiñe lo que hay debajo
const brillo = (x, y, rr, c, k0) => { x = Math.round(x); y = Math.round(y); for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j) / rr, k = (1 - d) * k0, X = x + i, Y = y + j; if (d < 1 && dentro(X, Y) && k > by(X, Y) * 0.3) R.pset(X, Y, mz(R.pget(X, Y), c, k)); } };
// un destello en cruz
const chispa = (x, y, r = 3, c = BL) => { x = Math.round(x); y = Math.round(y); for (let i = -r; i <= r; i++) { if (dentro(x + i, y)) R.pset(x + i, y, mz(R.pget(x + i, y), c, 1 - Math.abs(i) / (r + 1))); if (dentro(x, y + i)) R.pset(x, y + i, mz(R.pget(x, y + i), c, 1 - Math.abs(i) / (r + 1))); } };
// el polvo de un golpe: bolitas que se abren desde (x, y) a partir de t0
const polvo = (x, y, t, t0, n = 9, f = 1, col = H('#f4e4bc', '#d8bc88', '#b8965c')) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.05 + 0.9 * hs(i, n, 5)), v = (6 + hs(i, n, 6) * 9) * f * (1 - (1 - u) ** 2), X = Math.round(x + Math.cos(a) * v * 1.5), Y = Math.round(y + Math.sin(a) * v * 0.6 - u * 3), r = u < 0.5 ? 1 : 0; R.rect(X, Y, X + r, Y + r, col[i % 3]); } };
// un papel suelto que vuela: centro, giro a y vuelta v (de canto se estrecha)
const papel = (x, y, a, v, s = 1, blanco = false) => { const ca = Math.cos(a), sa = Math.sin(a), k = Math.max(0.24, Math.abs(Math.cos(v))), q = (i, j) => [x + (i * ca - j * k * sa) * s, y + (i * sa + j * k * ca) * s], P = [q(-5, -6.5), q(5, -6.5), q(5, 6.5), q(-5, 6.5)]; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.poligono(P.map(([u, w]) => [u + i, w + j]), hex('#1a1c30')); R.poligono(P, Math.cos(v) > 0 ? hex('#fbf7ea') : hex('#d8d2c4')); if (!blanco && k > 0.45) for (const j of [-3.5, -1, 1.5]) { const [u, w] = q(-3, j), [p, z] = q(3, j); R.linea(u, w, p, z, hex('#a8acc0')); } };
'''

E['lb-radar'] = ('El radar, la tapa y el folio en blanco', '''// LB-RADAR (frases 18 y 19), 2008 → 2026, cartela «2008». Once planos:
//  1. (2008) el canal: Atom se asoma al agua y, en «the guards' floor», salen reflejados los dos guardias, sin nadie en la
//     orilla; el barquito de papel pasa por encima y deshace el reflejo («that's where things stood»);
//  2. (2008) el campo: De Cordier baja de la camioneta, le da la mano al científico («teamed up») y en «Egyptian scientists»
//     empujan todos el aparato;
//  3. (2008) en corte: el aparato cruza, las ondas bajan y encienden una línea; Atom va detrás de puntitas;
//  4. (sueño) la losa de Petrie: él está de pie en su hoyo, toca con el bastón y suena a macizo («base»); en «the roof» la
//     losa se levanta como una tapa, con él encima, y debajo hay una sala; Atom lo ve desde abajo;
//  5. (sueño) los muros gruesos y los cuartos cerrados se encienden; en «as deep as» la casa de tres pisos baja boca abajo y
//     Atom baja de pie en el gancho de la cinta métrica;
//  6. (2008) el estudio: De Cordier se lo está contando a Atom; en «stop talking» cierra la carpeta, la mete en el cajón y
//     se queda mirando la lluvia; Atom se tapa la boca;
//  7. (2025) el satélite: con cada destello sale una imagen de colores que se posa a la derecha, y en «satellites» el haz se
//     posa en el Fayún; Atom, montado encima, se rasca la barbilla en «as he explains it»;
//  8. (sueño) la lámina de los salones se dibuja de arriba abajo, y Atom baja volando por el pozo hasta el fondo;
//  9. (2025) la pared de pantallas: cada una, más grande; dos amigos lo comentan con el móvil, Atom va retrocediendo y en la
//     última, la mayor, salta: el objeto de metal, que no estaba en la lámina;
// 10. (2026) el teléfono: el dedo sube la página hasta el objeto; Atom lo quiere medir con su cinta («a hundred and thirty
//     feet long»), se le acaba y la cinta lo devuelve de un tirón contra el teléfono;
// 11. (2026) el escritorio: Atom busca entre los papeles («looked»), en el cajón («proved it») y detrás de la pantalla («other
//     people»); la última hoja le cae en la mano, sonríe, la mira… y está en blanco («couldn't find any»).''', COMUN + r'''
const a = (f) => en('radar', f), b = (f) => en('internet', f);
// los cortes, en la palabra: «when», «who used», «According», «and farther», «Dekordier says», «and in», «that showed», «On the», «about a metal», «but I»
const P2 = a(0.1922), P3 = a(0.3961), P4 = a(0.5389), P5 = a(0.7675), P6 = b(0), P7 = b(0.1404), P8 = b(0.368), P9 = b(0.4954), P10 = b(0.6416), P11 = b(0.7744);

// ── 1 ── el canal: los guardias, solo en el reflejo
const guard1 = a(0.0575), mira1 = a(0.098), BG = R.nuevo();
const xBarco = (t) => lerp(-16, 268, lin(t, 1.3, P2 + 0.3)), borra1 = (cx) => 1.3 + (cx - 14 + 16) / 284 * (P2 - 1);
const p1 = (t) => {
  const xb = xBarco(t), O = { encuadre: 'canal', camara: 'general', barco: (xb + 16) / 352 };
  // los dos guardias, en su búfer: los pies en y 70
  const prev = R.usar(BG); BG.fill(0); const golpe = Math.floor(t * 2.6) % 2; R.actor(EL.guardia1LB, 40, 70, t, { dir: 1, enfado: true, quieto: true }); R.actor(EL.guardia2LB, 100, 70, t, { dir: -1, enfado: true, quieto: true }); R.usar(prev);
  T.hoy(R, t, O);
  const B = R.buf, sal = suave(tramo(t, guard1, guard1 + 0.55)), E1 = 1.72;
  for (const [cx, gx] of [[128, 47], [196, 107]]) {
    const tb = borra1(cx), u = 1 - suave(tramo(t, tb, tb + 0.8)), vis = sal * u; if (vis <= 0) continue;
    for (let y = 101; y < 152; y++) { const d = y - 101, sy = Math.round(70 - d / E1), am = 0.9 + d * 0.012 + (1 - u) * 9 + (1 - sal) * 6, w = Math.round(Math.sin(d * 0.3 + t * 3.4) * am);
      if (sy < 12) break; const raya = d < 18 && Math.sin(d * 0.45 - t * 2.6) > 0.965;
      for (let x = cx - 38; x <= cx + 38; x++) { const sx = Math.round(gx + (x - cx + w) / E1), c = sx > gx - 24 && sx < gx + 24 ? BG[sy * 320 + sx] : 0; if (!c) continue; const i = y * 320 + x; if (vis < 0.98 && by(x, y) > vis) continue; B[i] = raya ? mz(B[i], hex('#fff6dc'), 0.45) : mz(B[i], c, 0.93 - d * 0.002); } } }
  T.hoyDelante(R, t, O);
  // Atom llega, se asoma, da un brinco y mira a la otra orilla: no hay nadie
  const llega = 2.75, xA = t < llega ? lerp(222, 163, tramo(t, 1.3, llega)) : 163, salto = brinco(t, guard1 + 0.3, 0.42, 9), ve = t > guard1 + 0.25, busca = t > mira1, sigue = t > a(0.128);
  atom(xA, 168, t, { salto, pose: t < llega ? 'camina' : salto > 0 ? 'brazos' : ve && !busca ? 'brazos' : sigue ? (t > a(0.155) ? 'saluda' : 'quieto') : busca ? 'piensa' : 'senala', cara: ve && !sigue ? 'sorpresa' : sigue ? 'sonrisa' : 'normal', dir: t < llega ? -1 : busca && !sigue ? (Math.floor((t - mira1) / 0.45) % 2 ? 1 : -1) : sigue ? (xb > 163 ? 1 : -1) : -1 });
};

// ── 2 ── De Cordier y los tres científicos: el apretón de manos y a empujar
const mano2 = a(0.3115), empuja2 = a(0.3446), banderin = (m, t, d) => { R.rect(m[0], m[1] - 13, m[0], m[1] + 2, K); R.rect(m[0] + (d > 0 ? 1 : -1), m[1] - 13, m[0] + (d > 0 ? 1 : -1), m[1] + 2, hex('#e8dcc0')); for (let i = 0; i < 8; i++) { const w = Math.round(Math.sin(t * 9 - i * 0.8) * 1.1), q = Math.round((8 - i) * 0.4); R.rect(m[0] + (i + 2) * d, m[1] - 12 + w - (q >> 1), m[0] + (i + 2) * d, m[1] - 10 + w + q - (q >> 1), i > 5 ? hex('#b83a1a') : hex('#f05a2a')); } };
const p2 = (t) => {
  const v = tramo(t, empuja2 + 0.15, P3 + 0.4), X = Math.round(lerp(118, 153, v * v * (1.6 - 0.6 * v))), O = { encuadre: 'radar', camara: 'general', x: X }, va = t > empuja2 + 0.15;
  T.hoy(R, t, O);
  // el que vigila las pantallas, junto a la mesa: se gira a saludar cuando llega De Cordier
  const sal3 = t > a(0.232) && t < a(0.288); act(EL.cientifico3LB, 221, 151, t, { dir: sal3 ? -1 : 1, dedo: sal3 || (t > empuja2 && Math.floor(t * 2.4) % 2 === 0), sonrisa: sal3, habla: t > empuja2 });
  // De Cordier: de la puerta de la camioneta al aparato
  const u = tramo(t, P2 + 0.25, a(0.293)), lleg = u >= 1, xD = va ? X - 40 : lerp(44, 78, u), yD = lerp(139, 157, suave(u)), apr = t > mano2 && t < empuja2 - 0.08, my = 143 + Math.round(Math.sin((t - mano2) * 13) * 1.6);
  const D = act(EL.deCordierLB, xD, yD, t, { dir: 1, anda: !lleg || va, sonrisa: t > a(0.268), habla: t > a(0.293) && t < mano2, sostiene: va ? [X - 24, 143] : apr ? [97, my] : !lleg ? [xD + 20, yD - 11] : null });
  if (!lleg) { const [x, y] = D.mano; R.rect(x - 1, y - 2, x + 9, y + 2, K); R.rect(x, y - 1, x + 8, y + 1, hex('#f4ead0')); R.rect(x, y + 1, x + 8, y + 1, hex('#c8b890')); R.rect(x + 3, y - 1, x + 4, y + 1, C.rojoE); }   // el plano enrollado
  act(EL.cientifico1LB, va ? X - 17 : 101, 156, t, { dir: t < empuja2 - 0.05 ? -1 : 1, anda: va, sonrisa: t > mano2, dedo: t > a(0.238) && t < a(0.282), sostiene: t >= empuja2 - 0.05 ? [X - 1, 141] : apr ? [97, my] : null });
  // la científica marca el camino con su banderín, andando de espaldas
  const x2 = va ? X + 50 : 168, S = act(EL.cientifica2LB, x2, 160, t, { dir: -1, anda: va, sostiene: [x2 - 7, 144 - (va ? Math.round(Math.abs(Math.sin(t * 7)) * 4) : t > a(0.24) && t < a(0.3) ? Math.round(Math.abs(Math.sin(t * 8)) * 5) : 0)], sonrisa: true, habla: va });
  banderin(S.mano, t, -1);
  T.hoyDelante(R, t, O);
  if (va) for (let k = 0; k < 7; k++) { const q = (t * 1.6 + k / 7) % 1; const x = X + 8 - q * 20 + hs(k, 2) * 8, y = 156 - q * 5 + hs(k, 3) * 3; if (by(k * 3, Math.floor(q * 9)) > q * 0.8) R.rect(x, y, x + 1, y, hex('#f8e4b4')); }
};

// ── 3 ── en corte: el aparato enciende la línea de debajo
const abajo3 = a(0.4723);
const p3 = (t) => {
  const X = Math.round(lerp(30, 196, lin(t, P3 - 0.1, P4 + 0.3))), on = suave(tramo(t, P3 + 0.2, a(0.4187))), O = { encuadre: 'radar', camara: 'cerca', x: X, ondas: on, linea: on };
  T.hoy(R, t, O);
  // De Cordier va por delante con el plano; en «under» se vuelve y señala el suelo
  const xD = X + 72, vu = t > abajo3, D = act(EL.deCordierLB, xD, 84, t, { dir: vu ? -1 : 1, anda: true, sorpresa: vu && t < abajo3 + 0.7, sonrisa: vu && t >= abajo3 + 0.7, habla: t > abajo3 + 0.8, sostiene: vu ? [xD - 4, 80] : [xD + 21, 73] });
  if (!vu) { const [x, y] = D.mano; R.rect(x - 1, y - 6, x + 8, y + 2, K); R.rect(x, y - 5, x + 7, y + 1, hex('#f4ead0')); R.rect(x + 1, y - 3, x + 5, y - 3, C.lapis); R.rect(x + 1, y - 1, x + 6, y - 1, C.rojoE); }
  act(EL.cientifico1LB, X - 17, 84, t, { dir: 1, anda: true, sostiene: [X - 1, 69], sonrisa: vu });
  // Atom, de puntitas: a saltitos, con los brazos en alto
  const pa = (t * 2.6) % 1, xA = X - 42 + Math.sin(pa * Math.PI) * 3; atom(xA, 84, t, { salto: Math.sin(pa * Math.PI) * 5, pose: 'brazos', cara: vu ? 'sorpresa' : 'normal', dir: 1 });
  T.hoyDelante(R, t, O);
};

// ── 4 ── la losa que parecía el piso y era el techo
const toc4 = [a(0.6), a(0.648)], abre4 = a(0.69), techo4 = a(0.7359), HO = R.nuevo(), XH = 214;
{ // el hoyo de Petrie, en corte (fijo): el aire oscuro del fondo, los cortes con sus capas y un filo de luz
  const prev = R.usar(HO); HO.fill(0); const r = H('#32262c', '#463638', '#5e4a42', '#7a6250');
  for (let y = 6; y < 48; y++) { const m = 31 - (y - 6) * 0.2 + (hs(y >> 2, 1, 7) > 0.6 ? 1 : 0); for (let x = Math.round(XH - m); x <= XH + m; x++) { const d = Math.min(x - XH + m, XH + m - x), gl = Math.exp(-Math.hypot(x - XH - 18, y - 40) / 17) * 2.4; R.pset(x, y, d < 1 ? (y < 19 ? C.arenaS : C.astillaS) : d < 2 ? K : d < 4 ? hex('#2a2026') : ton(r, 0.4 + (y < 14 ? 0.5 : 0) + gl + (hs(x >> 1, y >> 1, 3) - 0.5) * 0.9, x, y)); } }
  for (let k = 0; k < 14; k++) { const x = Math.round(XH - 24 + hs(k, 4) * 48), y = Math.round(20 + hs(k, 5) * 22); R.rect(x, y, x + 2, y + 1, hex('#6a5648')); R.pset(x, y, hex('#94806c')); }
  R.usar(prev);
}
const p4 = (t) => {
  const tiem = t > abre4 - 0.35 && t < abre4 + 0.2 ? Math.abs(Math.sin(t * 38)) * 0.03 : 0, w = suave(tramo(t, abre4, techo4 + 0.12)), O = { encuadre: 'tapa', abre: clamp(w + tiem) }, g = T.debajo(R, t, O), B = R.buf;
  for (let x = XH - 33; x <= XH + 33; x++) { const d = g.sube(x); for (let y = 6; y < 48; y++) { const c = HO[y * 320 + x]; if (c && y - d >= 0) B[(y - d) * 320 + x] = c; } }
  const d = g.sube(XH), S = 48 - d, abre = t > abre4;
  // el farol de Petrie, en el piso del hoyo
  { const x = XH + 18, y = 48 - g.sube(XH + 18); brillo(x, y - 5, 15 + Math.round(Math.sin(t * 9)), C.fuegoL, 0.42); R.rect(x - 3, y - 9, x + 3, y - 1, K); R.rect(x - 2, y - 7, x + 2, y - 2, C.fuegoL); R.pset(x + (Math.sin(t * 11) > 0 ? 1 : 0), y - 5, BL); R.rect(x - 2, y - 9, x + 2, y - 8, C.oroS); R.pset(x, y - 11, C.oroS); }
  // Petrie toca la losa con el bastón: suena a macizo; luego la losa se lo lleva para arriba
  const pega = toc4.map((q) => Math.max(0, 1 - Math.abs(t - q) / 0.2)).reduce((p, q) => p + q, 0), sube4 = brinco(t % 0.4, 0, 0.4, 1), M = act(EL.petrieLB, XH - 11 + (abre ? Math.round(Math.sin(t * 11) * (1 - w) * 1.5) : 0), S, t, { dir: 1, sorpresa: abre, brazos: abre, sonrisa: !abre && t > toc4[1] + 0.15, habla: t > P4 + 0.5 && t < toc4[0] - 0.2, sostiene: abre ? null : [XH + 11, S - 13 - Math.round((1 - clamp(pega)) * 4)] });
  if (!abre) { const [x, y] = M.mano; const y1 = Math.min(S - 1, y + 13); R.rect(x - 1, y - 4, x + 1, y1, K); R.rect(x, y - 3, x, y1 - 1, hex('#c08a50')); R.rect(x, y - 3, x, y - 2, C.oroL); } else { const u = clamp((t - abre4) / 0.4), x = XH - 14 - u * 3, S2 = 48 - g.sube(XH - 20); R.linea(x, S2 - 2, x - 9 * u - 1, S2 - 1 - (1 - u) * 11, K); R.linea(x, S2 - 3, x - 9 * u - 1, S2 - 2 - (1 - u) * 11, hex('#c08a50')); }
  for (const q of toc4) { polvo(XH + 11, S - 1, t, q, 8, 0.8, H('#ffffff', '#f4ecd8', '#d8c8a4')); const u = (t - q) / 0.7; if (u > 0 && u < 1) for (let x = Math.round(XH + 11 - u * 120); x <= XH + 11 + u * 90; x++) if (x > 44 && x < 306) { const f = (1 - u) * (1 - Math.min(1, Math.abs(Math.abs(x - XH - 11) - u * 105) / 26)); if (f > 0.05) for (const y of [48, 49, 50]) R.pset(x, y, mz(R.pget(x, y), C.oro, f * 0.9)); } }   // el golpe corre por la losa: maciza
  // el polvo que cae abajo con cada golpe, y Atom, que mira para arriba
  for (const q of toc4) for (let k = 0; k < 9; k++) { const u = (t - q - 0.1 - hs(k, 8) * 0.15) / 0.8; if (u > 0 && u < 1) R.rect(150 + hs(k, 9) * 22, 63 + u * u * 84, 151 + hs(k, 9) * 22, 64 + u * u * 84, C.astilla); }
  const ent = P4 + 1.15, xA = t < ent ? lerp(190, 160, tramo(t, P4 - 0.2, ent)) : 160, sustoA = toc4.reduce((p, q) => p + brinco(t, q + 0.55, 0.3, 5), 0);
  atom(xA, 166, t, { salto: sustoA + (t > techo4 ? Math.abs(Math.sin((t - techo4) * 8)) * 5 : 0), pose: t < ent ? 'camina' : t > abre4 ? 'brazos' : sustoA > 0 ? 'brazos' : 'quieto', cara: t > abre4 || sustoA > 0 ? 'sorpresa' : 'normal', dir: t < ent ? -1 : t < abre4 ? 1 : -1 });
  T.sueno_(R, t, 0.85);
};

// ── 5 ── los muros gruesos, los cuartos cerrados y la casa de tres pisos boca abajo
const TIE = R.nuevo(), pul5 = [a(0.7755), a(0.8035), a(0.8345), a(0.8595)];
{ // la tierra que tapa el hueco hasta que hace falta: capas, vetas y piedras
  const prev = R.usar(TIE); TIE.fill(0); const r0 = H('#6a4424', '#8a5c30', '#a87840', '#c49454'), r1 = H('#4a3024', '#64422e', '#7e563a', '#966a48'), r2 = H('#2e2026', '#40302e', '#54403a', '#6a5248'), nv = (u, v) => { const i = Math.floor(u), j = Math.floor(v), p = u - i, q = v - j, P = p * p * (3 - 2 * p), Q = q * q * (3 - 2 * q); return lerp(lerp(hs(i, j, 21), hs(i + 1, j, 21), P), lerp(hs(i, j + 1, 21), hs(i + 1, j + 1, 21), P), Q); };
  for (let y = 28; y < 167; y++) for (let x = 13; x < 110; x++) { const w = 1.4 * Math.sin(y * 0.2) + (y > 158 ? (y - 158) * 0.9 : 0); if (x < 16 + w || x > 107 - w) continue; const yy = y + (nv(x / 14, 3) - 0.5) * 9, rr = yy < 50 ? r0 : yy < 108 ? r1 : r2, veta = Math.sin(yy * 0.42 + nv(x / 22, y / 12) * 5); R.pset(x, y, ton(rr, 1.3 + (nv(x / 9, y / 4) - 0.5) * 2.2 + veta * 0.45 + (hs(x, y, 22) - 0.5) * 0.5, x, y)); }
  for (let k = 0; k < 34; k++) { const x = Math.round(24 + hs(k, 23) * 74), y = Math.round(38 + hs(k, 24) * 118), w = 4 + Math.floor(hs(k, 25) * 4), h1 = 2 + Math.floor(hs(k, 26) * 2), q = y < 50 ? H('#7a5a38', '#b08a58', '#dcb880') : y < 108 ? H('#5a4a48', '#8a7a74', '#b8a89c') : H('#443a48', '#6a5e6e', '#9488a0'); R.rect(x + 1, y + h1 + 1, x + w, y + h1 + 1, hex('#241a20')); R.rect(x, y + 1, x + w, y + h1, q[1]); R.rect(x + 1, y, x + w - 1, y, q[2]); R.pset(x, y + 1, q[2]); R.rect(x + 1, y + h1, x + w, y + h1, q[0]); R.rect(x + w, y + 1, x + w, y + h1, q[0]); }
  R.usar(prev);
}
// el aparato en pequeño, arriba: naranja, con la antena y la pantallita
const carro5 = (x, y, t, dir) => { x = Math.round(x); const p = (i, j, k, l, c) => R.rect(x + (dir > 0 ? i : -k), y + j, x + (dir > 0 ? k : -i), y + l, c); p(-9, -10, 9, -3, K); p(-8, -9, 8, -4, hex('#e86a1e')); p(-8, -9, 8, -9, hex('#ffa24a')); p(-8, -4, 8, -4, hex('#a8420e')); p(-3, -7, 4, -6, hex('#3a3a4c')); p(-13, -13, -8, -8, K); p(-12, -12, -9, -9, hex('#123a40')); p(-12, -10 - (Math.floor(t * 6) % 2), -9, -10 - (Math.floor(t * 6) % 2), hex('#7af0e0')); p(2, -14, 2, -11, K); p(-1, -16, 5, -14, K); p(0, -15, 4, -15, hex('#e8ecf4')); for (const c of [-6, 6]) { p(c - 3, -4, c + 3, 0, K); p(c - 2, -5, c + 2, 1, K); p(c - 1, -3, c + 1, -1, hex('#8a90a0')); const f = Math.floor(t * 9) % 2; p(c, f ? -3 : -2, c, f ? -1 : -2, hex('#e8ecf4')); } };
const luz5 = [a(0.7935), a(0.878)], baja5 = a(0.8895), fondo5 = a(0.9415), pisos5 = [a(0.9445), a(0.9565), a(0.9685)];
const p5 = (t) => {
  const u = tramo(t, baja5, fondo5), O = { encuadre: 'cuartos', cuelga: u, enciende: lin(t, luz5[0], luz5[1]) };
  T.debajo(R, t, O);
  // al principio es tierra maciza: el aparato cruza por arriba y sus ondas bajan y llegan a los muros; luego se abre el hueco
  const B = R.buf, fr5 = 28 + lin(t, baja5 - 0.3, baja5 + 0.85) * 142;
  if (fr5 < 168) { for (let y = 28; y < 167; y++) for (let x = 13; x < 110; x++) { const c = TIE[y * 320 + x]; if (!c || y < fr5 + (fr5 > 28 ? Math.sin(x * 0.5) * 2 + hs(x >> 2, 3) * 7 - 4 : 0)) continue; R.pset(x, y, c); if (fr5 > 28 && y < fr5 + Math.sin(x * 0.5) * 2 + hs(x >> 2, 3) * 7 - 2) R.pset(x, y, hex('#c89c68')); }
    if (fr5 > 29) for (let k = 0; k < 22; k++) { const q = (t * 1.7 + hs(k, 31)) % 1, x = 22 + hs(k, 32) * 80, y = fr5 - 18 + q * 26 + hs(k, 33) * 5; if (y > 29 && y < 164) { const m = hs(k, 34) > 0.6 ? 2 : 1; R.rect(x, y, x + m + 1, y + m + 1, hex('#241a20')); R.rect(x, y, x + m, y + m, hs(k, 35) > 0.5 ? hex('#b48a5a') : hex('#9a8a84')); R.pset(x, y, hex('#dcc098')); } } }
  const ida = lin(t, P5 - 0.3, a(0.862)), sale = lin(t, a(0.866), a(0.884)), xC = lerp(20, 90, ida) - sale * sale * 130;
  pul5.forEach((q, k) => { const w = (t - q) / 1.25; if (w <= 0 || w >= 1) return; const cx = lerp(20, 90, lin(q, P5 - 0.3, a(0.862))), rad = 6 + w * 190; for (let j = 0; j < 3; j++) { const rr = rad - j * 9; if (rr < 5) continue; const n = Math.ceil(rr * 2.4); for (let i = 0; i <= n; i++) { const an = Math.PI * (0.06 + 0.88 * i / n), X = Math.round(cx + Math.cos(an) * rr), Y = Math.round(29 + Math.sin(an) * rr); if (X < 10 || X > 312 || Y < 30 || Y > 167) continue; const f = (1 - w) * (1 - j * 0.28) * (X > 120 ? 0.55 : 1); R.pset(X, Y, mz(R.pget(X, Y), C.luz, f)); if (Y > 31) R.pset(X, Y - 1, mz(R.pget(X, Y - 1), C.luz, f * 0.45)); } } });
  if (xC > -16) { if (pul5.some((q) => t > q && t < q + 0.2)) brillo(xC, 28, 11, C.luz, 0.7); carro5(xC, 26, t, 1); }
  // Atom espera arriba, salta al gancho de la cinta y baja con ella de pie, como en un ascensor
  const cu = suave(suave(u)), gan = Math.min(158, 28 + 126 - Math.round((1 - suave(u)) * 130) + 2), sube = baja5 - 0.05, cerca = tramo(t, sube - 0.35, sube), en5 = t > sube, bote = brinco(t, fondo5, 0.3, 4) + brinco(t, fondo5 + 0.3, 0.2, 2);
  if (!en5) { const xA = lerp(146, 113, cerca); atom(xA, 28, t, { sombra: cerca === 0, salto: Math.sin(cerca * Math.PI) * 5, pose: cerca > 0 ? 'brazos' : 'senala', cara: t > luz5[0] ? 'sorpresa' : 'normal', dir: t > luz5[0] && cerca === 0 ? 1 : -1 }); }
  else atom(113, Math.max(29, gan) - 1, t, { sombra: false, salto: bote, pose: t < fondo5 ? 'brazos' : t < a(0.981) ? 'senala' : 'brazos', cara: t < fondo5 ? 'sorpresa' : 'sonrisa', dir: t < fondo5 ? 1 : -1 });
  // «three-story … is tall»: los tres pisos de la casa se encienden uno a uno, de arriba abajo
  pisos5.forEach((q, k) => { const f = tramo(t, q, q + 0.12) * (1 - 0.55 * tramo(t, q + 0.2, q + 0.7)); if (f <= 0) return; const [y0, y1] = [[35, 65], [66, 93], [94, 117]][k]; for (let y = y0; y <= y1; y++) for (let x = 27; x <= 72; x++) R.pset(x, y, mz(R.pget(x, y), C.fuegoL, 0.42 * f)); for (let x = 25; x <= 74; x++) for (const y of [y0, y1]) R.pset(x, y, mz(R.pget(x, y), BL, 0.8 * f)); for (let y = y0; y <= y1; y++) for (const x of [25, 74]) R.pset(x, y, mz(R.pget(x, y), BL, 0.8 * f)); });
  T.sueno_(R, t, 0.8);
};

// ── 6 ── el estudio: la carpeta, al cajón
const cierra6 = b(0.0765), saca6 = b(0.084), mete6 = b(0.0955), guarda6 = b(0.114);
const p6 = (t) => {
  const O = { encuadre: 'estudio', carpeta: suave(tramo(t, cierra6, cierra6 + 0.42)), cajon: suave(tramo(t, saca6, saca6 + 0.35)) - suave(tramo(t, guarda6, guarda6 + 0.3)), dentro: tramo(t, mete6, mete6 + 0.42) };
  T.gabinete(R, t, O);
  const cuenta = t < b(0.0472), manos = t > cierra6 - 0.15 && t < guarda6 + 0.32, mira = t > guarda6 + 0.36, xD = 165 + (manos ? Math.round(lerp(0, 14, tramo(t, mete6 - 0.1, mete6 + 0.35))) : mira ? Math.round(lerp(14, 4, tramo(t, guarda6 + 0.36, guarda6 + 0.6))) : 0);
  act(EL.deCordierLB, xD, 138, t, { sombra: false, dir: mira ? -1 : 1, habla: cuenta, dedo: cuenta && Math.floor(t * 2.4) % 2 === 0, triste: !cuenta, sostiene: manos ? [xD + 21, lerp(127, 133, tramo(t, cierra6, cierra6 + 0.3))] : null });
  T.gabineteDelante(R, t, O);
  // Atom, sentado… de pie frente a él: escucha y apunta; en «stop talking» se tapa la boca
  const calla = t > b(0.09), xA = 274, r = atom(xA, 170, t, { pose: calla ? 'piensa' : 'sostiene', dir: -1, cara: calla ? (t > guarda6 + 0.2 ? 'triste' : 'sorpresa') : 'sonrisa', salto: brinco(t, b(0.0895), 0.3, 4) });
  if (!calla) { const [x, y] = r.mano.map(Math.round), q = Math.floor(t * 7) % 3; R.rect(x - 7, y - 6, x + 1, y + 4, K); R.rect(x - 6, y - 5, x, y + 3, hex('#f4ead0')); for (let j = 0; j < 3; j++) R.rect(x - 5, y - 3 + j * 2, x - 2 + (j < 2 ? 1 : q - 1), y - 3 + j * 2, hex('#7a86a8')); R.linea(x - 1 + q, y, x + 4 + q, y - 6, hex('#f0b020')); R.pset(x - 1 + q, y, K); }   // la libreta y el lápiz
};

// ── 7 ── el satélite y las tres imágenes de colores
const foto7 = [b(0.2147), b(0.2405), b(0.2631)], sat7 = b(0.2789), VF = H('#1c2a7a', '#2458b8', '#2aa0c0', '#3ac08a', '#8ad048', '#f0e040', '#f09830', '#d83a2a');
const FOTOS = [[205, 104, 40, 30], [254, 100, 42, 32], [222, 132, 58, 40]].map(([x, y, w, h0], k) => { const px = []; const nv = (u, v, s) => { const i = Math.floor(u / s), j = Math.floor(v / s), p = u / s - i, q = v / s - j, P = p * p * (3 - 2 * p), Q = q * q * (3 - 2 * q), g = (m, n) => hs(m, n, 40 + k); return lerp(lerp(g(i, j), g(i + 1, j), P), lerp(g(i, j + 1), g(i + 1, j + 1), P), Q); };
  const F = [[[0.3, 0.36, 0.2, 0.12], [0.68, 0.62, 0.12, 0.2]], [[0.5, 0.3, 0.32, 0.1], [0.3, 0.7, 0.1, 0.18], [0.7, 0.7, 0.1, 0.18]], [[0.5, 0.24, 0.36, 0.09], [0.22, 0.62, 0.06, 0.24], [0.41, 0.62, 0.06, 0.24], [0.6, 0.62, 0.06, 0.24], [0.79, 0.62, 0.06, 0.24]]][k];
  for (let j = 0; j < h0; j++) for (let i = 0; i < w; i++) { let v = nv(i, j, 7) * 0.5 + nv(i + 30, j, 3) * 0.14; for (const [cx, cy, rx, ry] of F) { const d = Math.max(Math.abs(i / w - cx) / rx, Math.abs(j / h0 - cy) / ry); v += 0.62 * clamp(1.35 - d) / 1.35 * (d < 1.35 ? 1.25 : 0); } px.push(ton(VF, clamp(v) * 7.4, i, j)); } return { x, y, w, h: h0, px }; });
const p7 = (t) => {
  const O = { encuadre: 'satelite', sat: tramo(t, P7 - 0.3, P8 + 0.4), haz: t < P7 + 0.5 ? 0 : clamp(0.82 * lin(t, P7 + 0.5, sat7) + 0.18 * lin(t, sat7, sat7 + 0.5)) }, g = T.internet(R, t, O);
  // Atom, montado en la caja del satélite: se agarra, señala y al final se rasca la barbilla
  const duda = t > b(0.31), sus = foto7.reduce((p, q) => p + brinco(t, q, 0.28, 4), 0); atom(g.lomo[0], g.lomo[1] + 1, t, { sombra: false, salto: sus, pose: sus > 0 ? 'brazos' : duda ? 'piensa' : t > foto7[0] ? 'senala' : t > P7 + 0.5 ? 'senala' : 'brazos', cara: duda ? 'normal' : sus > 0 ? 'sorpresa' : 'sonrisa', dir: 1 });
  // cada destello suelta una imagen, que vuela hasta su sitio abriéndose
  foto7.forEach((q, k) => { const u = (t - q) / 0.75; if (u <= 0) return; const F = FOTOS[k], v = suave(u), [ex, ey] = g.emisor, s = lerp(0.12, 1, v), w = Math.max(3, Math.round(F.w * s)), al = Math.max(3, Math.round(F.h * s)), cx = lerp(ex, F.x + F.w / 2, v), cy = lerp(ey, F.y + F.h / 2, v) - Math.sin(clamp(u) * Math.PI) * 26 + (u >= 1 ? Math.sin(t * 1.6 + k * 2) * 1.2 : 0), x0 = Math.round(cx - w / 2), y0 = Math.round(cy - al / 2);
    if (u < 0.35) { const f = 1 - u / 0.35; brillo(ex, ey, 26, BL, f * 0.9); chispa(ex, ey, 14, BL); }
    for (let j = -1; j < al + 5; j++) for (let i = 2; i < w + 5; i++) { const X = x0 + i, Y = y0 + j; if ((i >= w + 2 || j >= al + 2) && dentro(X, Y)) R.pset(X, Y, mz(R.pget(X, Y), K, 0.5)); }   // su sombra
    R.rect(x0 - 3, y0 - 3, x0 + w + 2, y0 + al + 2, K); R.rect(x0 - 2, y0 - 2, x0 + w + 1, y0 + al + 1, hex('#f4f0e4')); for (let j = 0; j < al; j++) { const y = Math.min(F.h - 1, Math.floor(j / s)); for (let i = 0; i < w; i++) { const c = F.px[y * F.w + Math.min(F.w - 1, Math.floor(i / s))]; R.pset(x0 + i, y0 + j, c); } }
    if (u >= 1) { const bar = ((t * 0.55 + k * 0.33) % 1.4) * al; if (bar < al) for (let i = 0; i < w; i++) { R.pset(x0 + i, y0 + Math.floor(bar), mz(R.pget(x0 + i, y0 + Math.floor(bar)), BL, 0.75)); if (bar > 1) R.pset(x0 + i, y0 + Math.floor(bar) - 1, mz(R.pget(x0 + i, y0 + Math.floor(bar) - 1), BL, 0.35)); } } });
};

// ── 8 ── la lámina de los salones: Atom baja por el pozo
const p8 = (t) => {
  const dib = lin(t, P8 - 0.25, b(0.4095)), fr = 12 + dib * 157; T.debajo(R, t, { encuadre: 'salones', baja: dib });
  const u = tramo(t, P8 + 0.25, b(0.426)), v = suave(tramo(t, b(0.426), b(0.462))), x = lerp(160, 186, v), y = Math.min(lerp(32, 92, u * u * 0.6 + u * 0.4), fr - 8) + v * 44, esp = t > b(0.462);
  for (let k = 1; k < 9; k++) { const yy = y - k * 6 * (1 - v * 0.6), xx = x - v * k * 2.6; if (yy > 26) R.pset(Math.round(xx + Math.sin(k + t * 9)), Math.round(yy), k % 2 ? C.oroL : C.fuegoL); }   // la estela
  const cru = tramo(t, b(0.458), P9 + 0.1), x8 = x - cru * 74, y8 = y - Math.sin(cru * Math.PI) * 26;   // cruza la sala de lado a lado
  if (cru > 0) for (let k = 1; k < 12; k++) { const c2 = Math.max(0, cru - k * 0.035), X = x - c2 * 74, Y = y - Math.sin(c2 * Math.PI) * 26; if (c2 > 0) R.rect(X, Y, X + (k < 5 ? 1 : 0), Y + (k < 5 ? 1 : 0), k % 2 ? C.oroL : C.fuegoL); }
  T.AT.luciernaga(R, x8, y8 + Math.sin(t * 5) * 1.2, t, { cara: v > 0.1 ? 'sorpresa' : 'normal', dir: cru > 0.02 ? -1 : 1, brillo: 1 });
  if (v > 0) brillo(x8, 163, Math.round(8 + v * 18), C.oroL, 0.3 * v);
  T.sueno_(R, t, 0.8);
};

// ── 9 ── la pared de pantallas
const gran9 = b(0.619), movil = (m, d, t, k) => { const [x, y] = m; R.rect(x - 2, y - 7, x + 3, y + 1, K); R.rect(x - 1, y - 6, x + 2, y, Math.floor(t * 3 + k) % 2 ? hex('#8ae8ff') : hex('#c8a0ff')); R.rect(x - 1, y - 3, x + 2, y - 2, C.oro); };
const p9 = (t) => {
  const u = lin(t, P9 + 0.2, gran9), O = { encuadre: 'pantallas', camara: 'general', crece: u >= 1 ? 1 : lerp(0.095, 0.9995, u) }, g = T.internet(R, t, O);
  // la última, la mayor, se abre desde una raya
  { const [x0, y0, x1, y1] = g.ultima, q = suave(tramo(t, gran9, gran9 + 0.3)), m = (y1 - y0) / 2 * q, cy = (y0 + y1) / 2; if (u >= 1 && q < 1) for (let y = y0; y <= y1; y++) if (Math.abs(y - cy) >= m) R.rect(x0, y, x1, y, Math.abs(Math.abs(y - cy) - m) < 1 ? BL : hex('#0a0c1a')); if (q > 0) { brillo(255, 94, 50, C.oroL, 0.24 * (1 - tramo(t, gran9 + 0.3, gran9 + 0.9))); } }
  // dos amigos con el móvil: miran la pared y en «people even talk» se lo cuentan el uno al otro
  const hab = t > b(0.6), m1 = act(EL.chicaHoy, 42, 169, t, { dir: 1, sostiene: [62, 158 - (hab ? Math.round(Math.abs(Math.sin(t * 6)) * 3) : 0)], habla: hab && Math.floor(t * 1.6) % 2 === 0, sorpresa: t > b(0.54) && !hab, sonrisa: hab }).mano, m2 = act(EL.chicoHoy, 82, 171, t, { dir: hab ? -1 : 1, sostiene: hab ? [75, 160] : [102, 160], habla: hab && Math.floor(t * 1.6) % 2 === 1, sonrisa: true }).mano; movil(m1, 1, t, 0); movil(m2, 1, t, 1);
  // Atom va retrocediendo según crecen; con la última, brinco y media vuelta
  const sal = brinco(t, gran9 + 0.1, 0.45, 13), x = lerp(120, 196, suave(tramo(t, P9 + 0.4, gran9 - 0.1))), anda = t > P9 + 0.4 && t < gran9 - 0.1;
  atom(x, 170, t, { salto: sal, pose: sal > 0 || t > gran9 + 0.1 ? 'brazos' : anda ? 'camina' : 'quieto', cara: t > b(0.53) ? 'sorpresa' : 'normal', dir: t > gran9 + 0.05 ? 1 : -1 });
};

// ── 10 ── el objeto en el teléfono y la cinta que no alcanza
const obj10 = b(0.685), mide10 = b(0.697), tope10 = b(0.742), suelta10 = b(0.7475);
const p10 = (t) => {
  const O = { encuadre: 'pantallas', camara: 'cerca', sube: lerp(0.3, 1, lin(t, P10 + 0.05, obj10)) }, g = T.internet(R, t, O);
  // la mano que sube la página y se va por abajo
  const q = suave(tramo(t, obj10 + 0.1, obj10 + 0.5)); if (q < 1) { const m = ([x, y]) => [x + q * 22, y + q * 62]; T.brazo(R, ...m(g.hombro), ...m(g.dedo), '#7a4a8a', -1, { codo: m(g.codo), sombra: false }); }
  // el objeto destella
  if (t > obj10) { const [ox, oy] = g.objeto; for (let k = 0; k < 4; k++) { const f = ((t - obj10) * 1.3 + k * 0.25) % 1; chispa(ox - 26 + hs(k, Math.floor((t - obj10) * 1.3 + k * 0.25), 7) * 52, oy - 9 + hs(k, 3, 8) * 16, Math.round(Math.sin(f * Math.PI) * 5), hex('#fffbe0')); } }
  // Atom engancha la cinta en el teléfono, se aleja midiendo, se acaba… y la cinta lo devuelve
  const v = tramo(t, mide10, tope10), vu = tramo(t, suelta10, suelta10 + 0.24), gol = suelta10 + 0.24, x = t < mide10 ? 90 : t < suelta10 ? lerp(90, 34, v) + (t > tope10 ? Math.sin(t * 45) * 1 : 0) : lerp(34, 95, vu) - Math.sin(tramo(t, gol, gol + 0.3) * Math.PI) * 9;
  const mid = t >= mide10 && t < gol, S = 174, al = brinco(t, obj10, 0.4, 8) + (vu > 0 && vu < 1 ? Math.sin(vu * Math.PI) * 12 : 0);
  if (mid) { const y = 163, xm = Math.round(x + 9), tz = t > tope10 ? Math.round(Math.sin(t * 50) * 0.8) : 0; R.rect(xm, y - 2 + tz, 110, y + 1 + tz, K); R.rect(xm, y - 1 + tz, 110, y + tz, hex('#f8d048')); for (let i = 110; i > xm; i--) if ((110 - i) % 4 === 0) R.rect(i, y - 1 + tz, i, y - ((110 - i) % 12 === 0 ? 0 : 1) + tz, (110 - i) % 24 === 0 ? C.rojoE : K); R.rect(108, y - 4, 111, y + 3, K); R.rect(109, y - 3, 110, y + 2, hex('#b0b8c8')); }
  const r = atom(x, S, t, { salto: al, pose: t < obj10 ? 'quieto' : t < mide10 - 0.1 ? 'brazos' : t < gol ? (vu > 0 ? 'brazos' : 'sostiene') : 'brazos', cara: t > obj10 && t < mide10 ? 'sorpresa' : t < obj10 ? 'normal' : t < tope10 ? 'sonrisa' : 'sorpresa', dir: 1 });
  if (t >= mide10 - 0.1) { const cx = Math.round(r.mano[0]), cy = Math.round(mid && !vu ? 163 : r.mano[1]); R.rect(cx - 5, cy - 5, cx + 4, cy + 4, K); R.rect(cx - 4, cy - 4, cx + 3, cy + 3, hex('#e0343c')); R.rect(cx - 4, cy - 4, cx + 3, cy - 4, hex('#ff7a74')); R.rect(cx - 1, cy - 1, cx, cy, BL); }   // la cajita roja de la cinta
  if (t > gol) for (let i = 0; i < 4; i++) { const an = t * 7 + i * 1.57, X = Math.round(x + Math.cos(an) * 11), Y = Math.round(S - 23 + Math.sin(an) * 3.4); R.rect(X - 1, Y, X + 1, Y, C.oro); R.rect(X, Y - 1, X, Y + 1, C.oro); R.pset(X, Y, BL); }
};

// ── 11 ── el escritorio: buscar, buscar y un folio en blanco
const caj11 = b(0.832), tras11 = b(0.876), vuelve11 = b(0.923), coge11 = b(0.9435), blanco11 = b(0.9589), nada11 = b(0.973);
const p11 = (t) => {
  const O = { encuadre: 'escritorio', papeles: 0.62 * tramo(t, P11 + 0.15, caj11 + 0.5) + 0.38 * tramo(t, caj11 + 0.5, tras11 + 1), cajon: suave(tramo(t, caj11, caj11 + 0.3)) };
  const g = T.internet(R, t, O);
  const salto1 = caj11 - 0.12, piso1 = caj11 + 0.2, sube2 = tras11 - 0.05, llega2 = tras11 + 0.33;
  // detrás de la pantalla: asoma por arriba y luego por un lado
  const pos2 = () => { const u = t - llega2; if (u < 0.04) return null; if (u < 0.6) return [238, 122 - Math.round(suave(u < 0.48 ? (u - 0.04) / 0.13 : (0.6 - u) / 0.12) * 39), u < 0.32 ? -1 : 1]; return [lerp(222, 203, suave((u - 0.62) / 0.16)), 121, -1]; };
  if (t >= llega2 && t < vuelve11) { const p = pos2(); if (p) atom(p[0], p[1], t, { sombra: false, pose: 'quieto', cara: 'normal', dir: p[2] }); }
  if (t >= sube2 + 0.19 && t < llega2) { const u = (t - sube2) / (llega2 - sube2); atom(lerp(196, 238, u), lerp(172, 124, u) - Math.sin(u * Math.PI) * 58, t, { sombra: false, pose: 'brazos', cara: 'normal', dir: 1 }); }
  T.internetDelante(R, t, { ...O, capa: 'mesa' });
  // encima de la mesa: revuelve el montón y lanza las hojas
  if (t < salto1) { const r = Math.floor((t - P11) * 6) % 2, st = t > b(0.8087); const m = atom(134, 128, t, { salto: r ? 2 : 0, pose: st ? 'sostiene' : r ? 'brazos' : 'sostiene', cara: 'normal', dir: -1 }).mano; if (st) papel(m[0] - 3, m[1] - 3, Math.sin(t * 9) * 0.15, 0, 0.9); }
  // y al final, con la última hoja en la mano
  let fol = null;
  if (t >= vuelve11) { const u = tramo(t, vuelve11, coge11 - 0.08), x = lerp(203, 158, u), triste = t > nada11, s = atom(x, 127, t, { pose: t < coge11 - 0.1 ? (u < 1 ? 'camina' : 'brazos') : 'sostiene', cara: triste ? 'triste' : t > blanco11 + 0.1 ? 'normal' : t > coge11 - 0.35 ? 'sonrisa' : 'normal', dir: u < 1 ? -1 : 1 }); fol = s.mano; }
  // el cajón: medio cuerpo dentro, y los papeles que saltan
  if (t >= salto1 && t < sube2 + 0.19) { const u = tramo(t, salto1, piso1), v = clamp((t - sube2) / (llega2 - sube2)), fu = t > piso1 && t < sube2, y = v > 0 ? lerp(172, 124, v) - Math.sin(v * Math.PI) * 58 : lerp(128, 172, u) - Math.sin(u * Math.PI) * 14, x = v > 0 ? lerp(196, 238, v) : lerp(134, 196, u);
    atom(x, y, t, { sombra: fu, pose: fu ? (Math.floor(t * 7) % 2 ? 'sostiene' : 'senala') : 'brazos', cara: 'normal', dir: 1, salto: fu ? Math.floor(t * 7) % 2 * 2 : 0 }); }
  T.internetDelante(R, t, { ...O, capa: 'cosas' });
  for (let k = 0; k < 6; k++) { const q = (t - piso1 - 0.05 - k * 0.17) / 0.85; if (q > 0 && q < 1) papel(218 + k * 5 + (hs(k, 11) - 0.35) * 60 * q, 146 - Math.sin(q * Math.PI * 0.86) * (46 + hs(k, 12) * 26) + q * 24, Math.sin(q * 8 + k) * 0.9, q * 9 + k, 0.9); }
  // la última hoja baja meciéndose hasta su mano; está en blanco por los dos lados
  if (t > coge11 - 0.95 && t < coge11) { const u = 1 - (coge11 - t) / 0.95; papel(lerp(200, 172, u) + Math.sin(u * 9) * 13 * (1 - u), lerp(26, 104, u), Math.sin(u * 9) * 0.7 * (1 - u), 0.7 * (1 - u), lerp(0.9, 1.3, u), true); }
  if (fol && t >= coge11) { const gi = tramo(t, blanco11 - 0.05, blanco11 + 0.3), w = Math.abs(Math.cos(gi * Math.PI)), cae = suave(tramo(t, nada11 + 0.05, nada11 + 0.35)) * 3; if (gi > 0 && gi < 1 && w < 0.8) { const x = Math.round(fol[0] - 1), y = Math.round(fol[1] + 2), n = Math.max(1, Math.round(19 * w)); R.rect(x + 9 - (n >> 1) - 1, y - 24, x + 9 + (n >> 1) + 1, y, K); R.rect(x + 9 - (n >> 1), y - 23, x + 9 + (n >> 1), y - 1, hex('#e4dece')); } else T.m_folio(R, fol[0] - 1, fol[1] + 2 + cae, t, { s: 1.6 }); }
  // el suspiro: tres bolitas que se le escapan hacia la izquierda y bajan
  if (fol) for (let k = 0; k < 3; k++) { const q = (t - nada11 - 0.22 - k * 0.1) / 0.75; if (q > 0 && q < 1) { const x = Math.round(150 - q * 13 - k * 2), y = Math.round(118 + q * 4 - k), rr = q < 0.3 ? 1 : 2; for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) if (Math.hypot(i, j) <= rr && by(x + i, y + j) > q * 0.9 - 0.1) R.pset(x + i, y + j, j < 0 ? hex('#f4f6ff') : hex('#b8c4e0')); } }
  // el foco se cierra sobre él
  const osc = suave(tramo(t, blanco11, nada11 + 0.3)); if (osc > 0) { const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 166) / 1.25, y - 106), k = clamp((d - 34) / 58) * 0.62 * osc; if (k > 0.02) { const i = y * 320 + x; B[i] = mz(B[i], hex('#070a18'), k + (by(x, y) - 0.5) * 0.06); } } }
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], {
  cartela: '2008', año: (t) => (t < P4 ? 2008 : t < P6 ? null : t < P7 ? 2008 : t < P8 ? 2025 : t < P9 ? null : t < P10 ? 2025 : 2026),
  efectos: [[guard1, 'burbujas'], [a(0.12), 'ola'],
    [P2 + 0.15, 'puerta'], [mano2 + 0.05, 'palmada'], [empuja2 + 0.2, 'motor'],
    [a(0.4187), 'bip'], [a(0.45), 'bip'], [abajo3 + 0.1, 'bip'],
    [toc4[0], 'toc'], [toc4[1], 'toc'], [abre4, 'avalancha'], [techo4, 'brillo'],
    [pul5[0], 'bip'], [luz5[0] + 0.35, 'interruptor'], [luz5[0] + 1.35, 'interruptor'], [baja5, 'whoosh'], [fondo5, 'golpecito'], [pisos5[2] + 0.1, 'tic'],
    [P6 + 0.2, 'lluvia'], [cierra6 + 0.3, 'papel'], [guarda6 + 0.25, 'golpecito'],
    [foto7[0], 'flash'], [foto7[1], 'flash'], [foto7[2], 'flash'], [sat7 + 0.1, 'zumbido'],
    [P8 + 0.1, 'lapiz'], [b(0.426), 'whoosh'],
    [P9 + 0.8, 'pop'], [P9 + 2, 'pop'], [gran9, 'campana'],
    [P10 + 0.2, 'tic'], [obj10, 'brillo'], [suelta10 + 0.2, 'boing'],
    [P11 + 0.25, 'papel'], [caj11, 'cerrojo'], [piso1Ef(), 'papel'], [tras11 + 0.05, 'whoosh'], [coge11, 'papel'], [nada11, 'tapestop']] });
function piso1Ef() { return caj11 + 0.6; }
''')
