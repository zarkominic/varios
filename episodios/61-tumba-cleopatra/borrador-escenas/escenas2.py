E = {}

# lo que comparten las dos escenas: apoyo (sombra pegada), piezas giradas, telas, destellos, polvo y personajes a ×2
COMUN = r'''
const K = hex('#1a1424'), BL = hex('#ffffff'), bi = Math.round, H = (...v) => v.map((q) => hex(q)), lim = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v));
const su = (t, p, q) => { const u = tramo(t, p, q); return u * u * (3 - 2 * u); }, bum = (t, p, d) => (t > p && t < p + d ? Math.sin((t - p) / d * Math.PI) : 0), entre = (t, p, q) => t >= p && t < q;
const mz = (p, q, u) => { u = lim(u); const f = (d) => bi(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const ton = (r, v, x, y) => r[lim(Math.floor(v + by(x, y)), 0, r.length - 1)];
const pon = (x, y, c, u = 1) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mz(R.pget(x, y), c, u)); };
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = bi(x); y = bi(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) pon(x + i, y + j, K, 0.42 / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = bi(x); y = bi(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1.5, al = o.salto ?? 0; if (o.sombra !== false) sombra(x, y, bi(7 * s), al); return T.AT.atom(R, bi(x), bi(y - al), t, { ...o, s }); };
// el mismo personaje con la cabeza n píxeles más hundida (reverencia, mirar al suelo) y de espaldas (el pelo tapa la cara)
const GA = new Map(), gacha = (def, n = 2) => { if (!GA.has(def)) GA.set(def, {}); return (GA.get(def)[n] ??= { ...def, altoCab: def.altoCab - n }); };
const ES = new Map(), espaldas = (d, capa) => { if (!ES.has(d)) ES.set(d, { ...d, cab: d.cab.map((f) => f.replace(/[Ss]/g, 'H')), sinCara: true, tocado: null, mejillas: null, delante: null, cuerpo: capa ? d.cuerpo.map((f, j) => (j < 10 ? [...f].map((c, i) => (c === '.' || c === 'k' ? c : i % 4 === 1 ? 'm' : 'M')).join('') : f)) : d.cuerpo }); return ES.get(d); };
// un chibi a ×s detrás de una mesa de cerca: x es su CENTRO; sostiene va en coordenadas de la pantalla; devuelve la mano
const grande = (def, x, y, t, o = {}, s = 2) => { const ox = bi(x) - 28 * s, oy = bi(y) - 46 * s, g = globalThis.__actores, q = { ...o }; if (Array.isArray(o.sostiene)) q.sostiene = [bi((o.sostiene[0] - ox) / s), bi((o.sostiene[1] - oy) / s)]; let r; globalThis.__actores = null; T.AT.escalado(R, () => { r = R.actor(def, 20, 46, t, q); }, 56, 50, ox, oy, s); globalThis.__actores = g; return { mano: [ox + r.mano[0] * s + s / 2, oy + r.mano[1] * s + s / 2], cabeza: [bi(x), oy + r.cabeza[1] * s] }; };
// una rejilla girada (ang), a escala s, centrada en (cx, cy)
const gira = (G, Q, cx, cy, ang = 0, s = 1, dir = 1) => { const w = G[0].length, h = G.length, r = Math.ceil(Math.hypot(w, h) / 2 * s) + 1, c = Math.cos(ang), q = Math.sin(ang); cx = bi(cx); cy = bi(cy); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const u = Math.floor(((i * c + j * q) / s) * dir + w / 2), v = Math.floor((-i * q + j * c) / s + h / 2), ch = G[v]?.[u]; if (ch && ch !== '.') pon(cx + i, cy + j, Q[ch]); } };
// un trazo grueso con contorno (varas, mangos, astas)
const palo = (x0, y0, x1, y1, C2 = H('#c89a5e', '#7a5230'), g = 1) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(1, Math.ceil(L * 1.5)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; for (const bo of [1, 0]) for (let i = 0; i <= n; i++) for (let w = -bo; w <= g + bo; w++) pon(x0 + (x1 - x0) * i / n + nx * w, y0 + (y1 - y0) * i / n + ny * w, bo ? K : C2[w > 0 ? 1 : 0]); };
// un resplandor tramado, un destello de cuatro puntas y el polvo de un golpe
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > by(x, y) * 0.9) R.pset(x, y, mz(R.pget(x, y), c, Math.min(0.62, g * f))); } };
const chispa = (x, y, r = 3, c = hex('#fff6c8')) => { r = bi(r); if (r <= 0) return; for (let i = -r; i <= r; i++) { const u = 1 - Math.abs(i) / (r + 1); pon(x + i, y, c, u); pon(x, y + i, c, u); } pon(x, y, BL); };
// una llamita: (x, y) el pie, al el alto, w el medio ancho
const llama = (x, y, al, w, t) => { for (let v = 0; v < al; v++) { const u = v / al, an = w * (u < 0.25 ? 0.6 + u * 1.6 : (1 - u) * 1.34), dx = Math.sin(t * 13 + v * 0.5) * u * 1.6; for (let i = -Math.ceil(an); i <= an; i++) pon(x + i + dx, y - v, hex(Math.abs(i) < an * 0.45 && u < 0.6 ? '#fff4b0' : u < 0.7 && Math.abs(i) < an * 0.8 ? '#ffb83a' : '#f0602a')); } };
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f2e4bc', '#d0ba8c']) => { const u = (t - t0) / 0.7; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (6 + hs(i, k, 4) * 14) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 2; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b <= r * r) pon(X + a, Y + b, hex(col[i & 1])); } };
const sudor = (x, y, t, t0, dir = 1, s = 1) => { const u = (t - t0) / 0.5; if (u <= 0 || u >= 1) return; for (let i = 0; i < 3; i++) { const X = x + dir * (4 + i * 3) * u * 2 * s, Y = y + (-(6 + i * 3) * u * 1.6 + 16 * u * u) * s; R.rect(bi(X), bi(Y), bi(X) + s - 1, bi(Y) + s - 1, BL); R.rect(bi(X), bi(Y) + s, bi(X) + s - 1, bi(Y) + 2 * s - 1, hex('#7ac4ea')); } };
'''

E['cl-tumba'] = ('La tumba y el tesoro', '''// CL-TUMBA (frases 4 y 5), cartela «30». Nueve planos, todos en el año −30:
//  1. el muelle de Alejandría: Cleopatra pasa con sus dos sirvientas y su abanico de plumas, y la gente le abre paso; en
//     «Alexandria» señala la ciudad; un estibador se queda mirándola, tropieza y caza el ánfora en el aire;
//  2. la terraza, al caer la tarde: brindan («Antony»), el horizonte se llena de velas romanas («luck»), se vuelven a mirar y a
//     Antonio se le cae la copa, que rueda («ran out»);
//  3. el mapa: Atom planta la figura de Octavio en Roma («Octavian»); su flota alcanza a los barcos púrpuras («beaten») y
//     estos huyen a Alejandría, donde la luz tiembla («war»);
//  4. las puertas: los últimos vecinos entran corriendo y el portón se cierra; Octavio llega en su caballo con sus filas,
//     levanta la mano («right») y se paran todas a la vez; en «outside» señala la puerta;
//  5. la tumba en obra: Cleopatra, con el plano; en «tomb» señala la ventana de arriba, en «tall» el cantero jala la cuerda y
//     la lona cae, y en «beautiful» brilla la Isis de la fachada;
//  6. la estatua de Isis: uno tras otro le echan flores al pedestal; en «beloved» se le enciende el disco y al niño, que no
//     llegaba, le entra la suya de un brinco («goddess»); detrás, los criados meten cofres;
//  7. la sala del tesoro: dos criados dejan un cofre y se abre («gold»), Iras saca un collar que no se acaba («pearls») y
//     Cleopatra levanta una esmeralda («emeralds»);
//  8. GAG 1: una llama asoma detrás de los troncos: es Atom con una vela; mira la leña que lo rodea («plenty of things»), le
//     salta una chispa, sopla en «fire» y se va de puntillas;
//  9. Octavio, a oscuras de nervios: se come las uñas, acaricia el cofre dibujado («treasure») y el criado que le alumbra le
//     prende el papiro con la vela («burn»); la apaga de un soplido y suda.''', COMUN + r'''
// A(s) y B(s): el segundo s de la escena, escrito como fracción de su frase (sigue a la voz si cambia)
const A = (s) => en('alejandria', (s - 1.5) / 18.504), B = (s) => en('tesoro', (s - 20.404) / 21.731);
// los cortes, en la palabra: «and that's», «Rome», «and in the year», «She», «near», «She packed», «and also», «Octavian»
const P2 = A(6.3), P3 = A(10.56), P4 = A(14.64), P5 = B(20.22), P6 = B(24.44), P7 = B(29.32), P8 = B(32.94), P9 = B(36.54);

// ── 1 ── el muelle: la reina pasa
const ANF = ['..kkkkk..', '..kLAak..', '.kkkakkk.', 'k..kak..k', 'k.kLAak.k', '.kLAAaak.', 'kLAAAAaak', 'kLACCCaak', 'kLAAAAaak', 'kLAAAAaak', '.kLAAaak.', '.kLAAaak.', '..kLAak..', '..kLaak..', '...kak...', '....k....'], ANQ = { k: K, L: hex('#f0a878'), A: hex('#c8683c'), a: hex('#8e4226'), C: hex('#3a2430') };
const PLU = H('#f6f0e2', '#d6cab8'), TUR = H('#38c0b0', '#1f8a86'), LAP = H('#3a6ad0', '#26458e'), ORO3 = H('#a8741e', '#f0b838', '#ffe890');
// el abanico de plumas: (mx, my) la mano; (cx, cy) el centro del abanico
const abanico = (mx, my, cx, cy, t) => {
  palo(mx, my + 5, cx, cy, H('#f0b838', '#a8741e')); const ba = Math.sin(t * 2.3) * 0.12; cx = bi(cx); cy = bi(cy);
  for (let j = -18; j <= 6; j++) for (let i = -19; i <= 19; i++) { const d = Math.hypot(i, j), an = (Math.atan2(-j, i) + 0.35) / (Math.PI + 0.7); if (an < 0 || an > 1) { if (d < 4.2) pon(cx + i, cy + j, d > 3.2 ? K : ORO3[1]); continue; } const f = (an + ba * (1 - Math.abs(an - 0.5))) * 9, fr = f - Math.floor(f), li = 14.5 + 2.6 * Math.sin(fr * Math.PI); if (d > li + 1) continue; const L = fr < 0.5 ? 0 : 1; pon(cx + i, cy + j, d > li ? K : d < 3.4 ? ORO3[1 + (i < 0 ? 1 : 0)] : d < 4.4 ? K : fr < 0.09 && d > 6 ? hex('#6a5a70') : d < 7.5 ? ORO3[L ? 0 : 1] : d < 9.5 ? TUR[L] : d < 13 ? PLU[L] : LAP[L]); }
};
const ALE = A(2.46), trop = A(3.62), caza = A(4.98);
const p1 = (t) => {
  T.puerto(R, t, { encuadre: 'bahia', camara: 'cerca' });
  // la gente del borde: le abre paso y baja la cabeza cuando llega a su altura
  const xC = lerp(240, 178, tramo(t, 0.9, A(4.4))), an = t < A(4.4);
  const ab = su(t, A(2.0), A(2.7)); act(ab === 1 && xC < 226 ? gacha(EL.vecina2CL) : EL.vecina2CL, 230, 152, t, { dir: -1, sonrisa: true });
  act(ab === 1 && t < A(4.7) ? gacha(EL.vecino1CL) : EL.vecino1CL, lerp(180, 156, ab), lerp(163, 151, ab), t, { dir: ab > 0 && ab < 1 ? -1 : 1, anda: ab > 0 && ab < 1, sorpresa: entre(t, A(1.7), A(2.0)) || entre(t, caza - 0.5, caza + 0.3) });
  // el estibador: baja por la pasarela mirándola, tropieza con el cabo y el ánfora se le va por delante
  const ba = tramo(t, 0.7, A(2.9)), an1 = tramo(t, A(2.9), trop), lan = tramo(t, trop + 0.45, caza), xE = ba < 1 ? lerp(58, 102, ba) : t < trop + 0.45 ? lerp(102, 114, an1) : lerp(114, 134, lan * lan), yE = lerp(131, 158, ba), ce = t > caza, vai = Math.sin((t - trop) * 13) * 0.34 * bum(t, trop, 0.5);
  if (t < trop + 0.45) gira(ANF, ANQ, xE + 7 + vai * 14, yE - 33 - bum(t, trop, 0.4) * 2, vai);
  act(EL.criado2CL, xE, yE, t, { dir: 1, anda: (ba > 0 && ba < 1) || (an1 > 0 && an1 < 1) || (lan > 0 && lan < 1), brazos: !ce, sorpresa: entre(t, trop, caza + 0.1), sostiene: ce ? [xE + 18, yE - 7] : false, sonrisa: t > caza + 0.45, salto: bum(t, caza, 0.25) * 2 });
  if (t >= trop + 0.45) { const v = lan; gira(ANF, ANQ, ce ? xE + 17 : lerp(121 + vai * 14, 151, v), ce ? yE - 9 - bum(t, caza, 0.3) * 2 : yE - 33 - Math.sin(v * Math.PI) * 9 + v * v * 24, ce ? 0.12 * Math.sin(t * 9) * (1 - tramo(t, caza, caza + 0.6)) : v * 6.283 + 0.1); }
  if (t > caza + 0.1) sudor(xE + 8, yE - 24, t, caza + 0.15, -1);
  // Iras, Carmión con el abanico y la reina
  const ve = t > A(4.1), ri = t > caza + 0.25;
  const ir = act(EL.irasCL, xC + 46, 164, t + 0.4, { dir: -1, anda: an, sostiene: [xC + 38, 152], sorpresa: entre(t, trop + 0.5, caza + 0.2), sonrisa: ri }); T.c_gagCL(R, ir.mano[0] - 2, ir.mano[1] + 9, t, { pieza: 'higos', sinSombra: true, escala: 0.7 });
  const ca = act(EL.carmionCL, xC + 24, 163, t, { dir: -1, anda: an, sostiene: [xC + 16, 150] });
  act(EL.cleopatraCL, xC, 165, t, { dir: -1, anda: an, dedo: entre(t, ALE, A(3.4)), sonrisa: t < trop + 0.6 || ri, sorpresa: entre(t, trop + 0.6, caza + 0.2), habla: false, brazos: false, sostiene: ri && ve ? [xC - 6, 144] : false });
  abanico(ca.mano[0], ca.mano[1], xC + 13 + Math.sin(t * 2.3) * 1.5, 131, t);
  // el niño, al pie de la pasarela: salta para verla y la saluda
  const br = Math.abs(Math.sin(t * 5.2)) * 5 * (t < A(4.6) ? 1 : 0.2); act(EL.ninoCL, 76, 174, t, { dir: 1, brazos: true, sonrisa: true, salto: br });
};

// ── 2 ── la terraza: el brindis y las velas
const COPA = ['kkkkkkk', 'kYOOOok', 'kYOOOok', '.kOOok.', '..kOk..', '..kok..', '.kYOok.', '.kkkkk.'], COQ = { k: K, Y: hex('#fff0a0'), O: hex('#f0b838'), o: hex('#a8741e') };
const chin = A(7.62), vue = A(8.5), cae = A(8.86);
const p2 = (t) => {
  const O = { encuadre: 'terraza', hora: 'velas', velas: su(t, A(7.3), A(9.7)) }; T.puerto(R, t, O);
  const mira = entre(t, vue, A(9.62)), jun = su(t, A(9.62), A(9.95)), u = tramo(t, P2, chin), dA = bum(t, cae - 0.12, 0.3) * 2;
  const xC = lerp(138, 143, jun), xA = 164, y0 = 158;
  // Iras llega corriendo por la izquierda, ve las velas y se tapa la boca
  const ll = tramo(t, A(8.75), A(9.6)); if (ll > 0) act(EL.irasCL, lerp(62, 104, ll), 160, t, { dir: 1, anda: ll < 1, sorpresa: true, sostiene: ll === 1 ? [118, 146] : false });
  // la mancha de vino, debajo de todo
  const vi = tramo(t, cae + 0.32, cae + 1.1); if (vi > 0) for (let j = -2; j <= 2; j++) for (let i = -14; i <= 14; i++) if ((i / (13 * vi)) ** 2 + (j / 2.4) ** 2 < 1 - hs(i, j, 9) * 0.3) pon(194 + i, 166 + j, hex(i % 5 === 0 ? '#a83048' : '#7a1c34'), 0.85);
  const cC = act(mira ? espaldas(EL.cleopatraCL) : EL.cleopatraCL, xC, y0, t, { dir: 1, sonrisa: t < A(8.1), sorpresa: entre(t, A(8.1), vue), triste: t > A(9.6), habla: hab(t, P2 + 0.2, A(7.2)), sostiene: t < vue ? [xC + 18, y0 - 20 - bum(t, chin - 0.3, 0.6) * 5] : t < cae + 0.25 ? [xC + 14, y0 - 6] : jun > 0 ? [158, 149] : false });
  const cA = act(mira ? espaldas(EL.antonioCL, true) : EL.antonioCL, xA, y0, t, { dir: t > vue && t < A(9.62) ? 1 : -1, sonrisa: t < A(8.1), sorpresa: entre(t, A(8.1), vue), triste: t > A(9.6), salto: dA, sostiene: t < cae && !mira ? [xA - 4, y0 - 20 - bum(t, chin - 0.3, 0.6) * 5] : jun > 0 ? [160, 149] : false });
  if (t < vue) { gira(COPA, COQ, cC.mano[0] + 1, cC.mano[1] - 4); gira(COPA, COQ, cA.mano[0] - 1, cA.mano[1] - 4); }
  else if (t < cae + 0.25) gira(COPA, COQ, cC.mano[0], cC.mano[1] - 3);
  else { const v = lim((t - cae - 0.25) / 0.28), r = lim((t - cae - 0.53) / 0.6); gira(COPA, COQ, lerp(150, 146, v) - (1 - (1 - r) ** 2) * 22, lerp(150, 164, v * v) - Math.sin(r * Math.PI) * (r < 0.5 ? 2 : 0), v < 1 ? -v : -1.571 - (r < 1 ? r * 9 : 6.283)); }   // la de ella cae un poco después y rueda al otro lado
  chispa(161, 134, bum(t, chin, 0.35) * 6);
  // la copa de Antonio: se le escurre, bota dos veces y rueda
  if (t >= vue) { const v = t - cae, c1 = lim(v / 0.32), c2 = lim((v - 0.32) / 0.28), r = lim((v - 0.6) / 0.9), x = v < 0 ? xA + 13 : lerp(178, 186, c1) + c2 * 8 + (1 - (1 - r) ** 2) * 20, y = v < 0 ? 148 : v < 0.32 ? lerp(148, 165, c1 * c1) : 165 - Math.sin(c2 * Math.PI) * 6; gira(COPA, COQ, x, y, v < 0 ? 0.3 : v * 7 * (1 - r * 0.6) * (r < 1 ? 1 : 0) + (r >= 1 ? 1.571 : 0)); if (v > 0.32 && v < 0.6) for (let i = 0; i < 7; i++) { const q = (v - 0.32) / 0.28; pon(188 + (i - 3) * 3 * q, 164 - Math.sin(q * Math.PI) * (4 + hs(i) * 7), hex('#a83048')); } }
  T.puertoDelante(R, t, O);
};

// ── 3 ── el mapa: Octavio en Roma, la batalla y la huida
const NAV = ['......k......', '...kkkkkkk...', '..kPPPPPPPk..', '..kPPYYYPPk..', '..kPPYYYpPk..', '..kPPPPPppk..', '..kpPPPpppk..', '...kkkkkkk...', 'k.....k....kk', 'kMk..kkk..kMk', 'kMMMMMMMMMMMk', '.kmMmmMmmMmk.', '..kkkkkkkkk..'], NAQ = { k: K, P: hex('#9a4ab8'), p: hex('#6a2a7a'), Y: hex('#ffd76a'), M: hex('#a86a3a'), m: hex('#6e4022') };
const plan = A(11.56), pega = A(12.86), huye = A(13.3), llega = A(14.25);
const p3 = (t) => {
  const ru = 0.02 + 0.6 * su(t, A(11.7), pega) + 0.03 * tramo(t, pega, huye) + 0.35 * su(t, huye, A(14.6)), tie = t > huye, g = T.mapa(R, t, { vista: 'mediterraneo', ruta: t > A(11.65) ? ru : 0, roma: su(t, plan, plan + 0.4) * (1 - tramo(t, A(13), A(13.6))), alejandria: 0.75 + (tie ? Math.sin(t * 17) * 0.3 + Math.sin(t * 29) * 0.2 - 0.1 : 0) });
  // la tira de cuero que sujeta la esquina del mapa (deja limpio el sitio del año)
  { const CU = H('#2c1620', '#3e2028', '#522c30', '#6e4038'); R.poligono([[9, 13], [43, 13], [40, 25], [12, 25]], K); for (let y = 13; y < 25; y++) for (let x = 10; x < 43; x++) if (x > 10 + (y - 13) * 0.25 && x < 42 - (y - 13) * 0.25) R.pset(x, y, y === 24 ? CU[0] : ton(CU, 1.3 - (y - 13) * 0.05, x, y)); for (let x = 14; x < 40; x += 3) pon(x, 23, hex('#c89a5a')); }
  // los barcos púrpuras: esperan, los sacuden y huyen con las velas ladeadas
  const go = su(t, huye, llega), nav = (x0, y0, x1, y1, k, s) => { const x = lerp(x0, x1, go), y = lerp(y0, y1, go) - Math.sin(go * Math.PI) * 5 * (k & 1 ? 1 : -1) + Math.sin(t * 2.4 + k) * 0.8, sac = entre(t, pega, huye + 0.2) ? Math.sin(t * 24 + k) * 0.22 : 0; if (go > 0 && go < 1) for (let i = 1; i < 9; i++) if (hs(i, k, bi(t * 8)) > 0.3) pon(x - i * 3 - 5, y + 6 + (i & 1), hex('#d8f2f6')); gira(NAV, NAQ, x, y, sac + (go > 0 ? 0.12 : 0), s, go > 0 ? 1 : -1); };
  nav(176, 112, 214, 124, 1, 1.4); nav(196, 124, 247, 122, 2, 1.25); nav(174, 134, 205, 146, 3, 1.6);
  // el choque: espuma y astillas
  for (let k = 0; k < 4; k++) { const t0 = pega + k * 0.13, u = (t - t0) / 0.45; if (u > 0 && u < 1) for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + k, r = 3 + u * 11, X = 158 + (k % 2) * 9 - 3 + Math.cos(an) * r, Y = 114 + (k >> 1) * 12 + Math.sin(an) * r * 0.7; pon(X, Y, i % 3 ? BL : hex('#8a5a34')); if (u < 0.6) pon(X + 1, Y, hex('#c8ecf2')); } }
  // Atom llega por tierra con la figura de Octavio en alto y la planta junto a Roma
  const v = tramo(t, P3 - 0.3, plan - 0.18), xA = lerp(204, 131, v), yA = lerp(52, 62, v), ya = t > plan, su1 = t > pega && t < A(14);
  if (ya) T.c_figurita(R, 113, 62 - bum(t, plan, 0.2) * 3, t, { pieza: 'octavio', escala: 1.25 });
  const a = atom(xA + su(t, plan + 0.1, plan + 0.4) * 6, yA, t, { s: 1.2, dir: ya && t > A(12.4) ? 1 : -1, pose: !ya ? 'sostiene' : su1 ? 'piensa' : 'quieto', cara: su1 ? 'sorpresa' : t > A(14) ? 'triste' : 'sonrisa', salto: v < 1 ? Math.abs(Math.sin(t * 13)) * 2 : bum(t, plan + 0.05, 0.35) * 5 });
  if (!ya) { const c = tramo(t, plan - 0.18, plan); T.c_figurita(R, lerp(a.centro[0] - 13, 113, c), lerp(a.centro[1] + 5, 62, c), t, { pieza: 'octavio', escala: 1.25, sinSombra: true, ang: (Math.sin(t * 12) * 0.08 - 0.12) * (1 - c) }); }
  polvo(113, 62, t, plan, 9, 1, 0.7);
};

// ── 4 ── las puertas: Octavio y sus filas
const cierra = A(16.55), portazo = A(17.05), alto = A(18.3), fuera = A(18.84);
const ROMR = H('#7a1c28', '#b83038', '#e05a50');
const estandarte = (x, y, t, k = 0) => { palo(x, y, x, y - 40, H('#d8a860', '#7a5230')); R.rect(x - 1, y - 43, x + 2, y - 41, K); R.rect(x, y - 42, x + 1, y - 42, ORO3[2]); for (let j = 0; j <= 14; j++) for (let i = -7; i <= 8; i++) { const w = Math.sin(t * 5 + i * 0.5 + k) * (0.4 + j * 0.07), X = x + i + (j > 3 ? bi(w * 0.7) : 0), Y = y - 38 + j, bo = i === -7 || i === 8 || j === 0 || j === 14; pon(X, Y, bo ? K : j >= 12 ? ORO3[(i & 1) + 1] : (i / 4.4 - 0.1) ** 2 + ((j - 6.5) / 4) ** 2 < 1 && (i / 3 - 0.15) ** 2 + ((j - 6.5) / 2.6) ** 2 > 1 ? ORO3[2] : ton(ROMR, 1.4 + Math.sin(t * 5 + i * 0.5 + k) * 0.8, X, Y)); } R.rect(x - 8, y - 39, x + 9, y - 39, K); };
const p4 = (t) => {
  const O = { encuadre: 'puertas', ejercito: su(t, P4 + 0.1, A(17.7)), abierta: 1 - su(t, cierra, portazo) }; T.puerto(R, t, O);
  // los que entraron se asoman por las almenas y se esconden cuando Octavio señala
  if (t > A(17.95)) { const V = R.buf.slice(), sub = (d) => 82 - 21 * su(t, A(18) + d, A(18.3) + d) * (1 - su(t, A(19.02) + d * 0.2, A(19.12) + d * 0.2)) - 16 * su(t, A(19.65) + d, A(19.95) + d); const asoma = (def, x, d, dir) => { if (sub(d) < 72) act(def, x, sub(d), t, { sombra: false, dir, sorpresa: true }); }; asoma(EL.ninoCL, 141, 0, 1); asoma(EL.vecina2CL, 163, 0.16, -1); for (let y = 30; y < 90; y++) for (let x = 130; x < 190; x++) { const c = V[y * 320 + x]; if (y > 54 || ((c & 255) - ((c >> 16) & 255) > 25 && (c & 255) > ((c >> 8) & 255)) || (y > 46 && (c & 255) < 110 && ((c >> 8) & 255) < 100)) R.buf[y * 320 + x] = c; } }
  // los últimos vecinos entran corriendo por el hueco que queda
  const hueco = 19 * O.abierta, corre = (def, x0, y0, t0, t1, o = {}) => { const u = tramo(t, t0, t1), v = tramo(t, t1, t1 + 0.35); if (v >= 1) return; const x = lerp(x0, 152, u), y = lerp(y0, 141, u) - v * 4; if (u >= 1) R.recorte([bi(160 - hueco), 86, bi(160 + hueco), 139]); act(def, x, y, t, { anda: true, dir: x0 < 152 ? 1 : -1, sombra: u < 1, ...o }); if (o.fardo) { const fy = y - 32; R.disco(x + 7, fy, 8, K); R.disco(x + 7, fy, 7, hex('#4a7ac0')); R.disco(x + 5, fy - 2, 4, hex('#6a9ad8')); for (let i = -6; i <= 6; i++) pon(x + 7 + i, fy + bi(i * i * 0.08) - 1, hex('#26406e')); R.poligono([[bi(x + 4), bi(fy - 12)], [bi(x + 7), bi(fy - 7)], [bi(x + 10), bi(fy - 12)]], K); pon(x + 7, fy - 9, hex('#6a9ad8')); } R.recorte(null); };
  corre(EL.vecino3CL, 84, 164, P4 - 0.6, A(15.4), { brazos: true, fardo: true }); corre(EL.vecina2CL, 236, 166, P4 - 0.3, A(15.98), { sorpresa: true }); corre(EL.ninoCL, 276, 170, P4 - 0.2, A(16.5), { brazos: true, sorpresa: true });
  polvo(160, 139, t, portazo, 16, 4, 1.1);
  // las dos filas de delante y el jinete; se paran todos a la vez
  const an = t < alto, xO = lerp(-34, 112, tramo(t, A(15.2), alto)), gol = bum(t, alto + 0.05, 0.2) * 2;
  for (let k = 0; k < 4; k++) { const x = lerp(330, 222, tramo(t, A(15.3), alto)) + k * 20; act(k === 0 ? EL.centurionCL : EL.legionarioCL, x, 166, t, { dir: -1, anda: an, salto: gol, sostiene: k === 1 ? [x - 5, 153] : false }); if (k === 1) estandarte(bi(x - 5), 166 - bi(gol), t, 2); }
  for (let k = 0; k < 4; k++) { const x = xO - 46 - k * 20; const l = act(EL.legionarioCL, x, 167, t + k * 0.2, { dir: 1, anda: an, salto: gol, sostiene: k % 2 === 0 ? [x + 20, 154] : false }); if (k % 2 === 0) estandarte(l.mano[0], 167 - bi(gol), t, k); }
  for (let k = 0; k < 7; k++) polvo(xO - 40 + k * 14 - (k > 3 ? -120 : 0), 167, t, alto + 0.24, 5, k, 0.6);
  const cb = { dir: 1, anda: an, s: 1.5, cola: t > alto, color: '#f6f2ea', crin: '#b8b0c4' }, g = T.b_caballo(R, xO, 170, t, cb);
  R.actor(EL.octavioCL, g.silla[0] - 7, g.silla[1], t, { dir: 1, brazos: false, dedo: entre(t, A(17.95), A(19)), sostiene: t >= A(19) ? [g.silla[0] + 16, g.silla[1] - 14] : false, enfado: t > A(17.9), sonrisa: t < A(17.4), habla: hab(t, alto, A(19.6)) });
  T.b_caballoDelante(R, xO, 170, t, cb);
  T.puertoDelante(R, t, O);
};

// ── 5 ── la tumba en obra: el plano, la lona y la fachada
const LON = H('#8a7650', '#bca67c', '#e0d0a6', '#f8eed0'), jala = B(22.86), bella = B(23.6);
const p5 = (t) => {
  const O = { encuadre: 'obra', criados: false }; T.mausoleo(R, t, O);
  // la Isis de la fachada, que se queda brillando cuando cae la lona
  if (t > jala + 0.3) { const u = tramo(t, bella - 0.15, bella + 0.5), xb = lerp(104, 176, u); for (let y = 52; y <= 86; y++) for (let x = 111; x <= 164; x++) { const d = Math.abs(x - xb + (y - 70) * 0.5), c0 = R.pget(x, y), r0 = c0 & 255, g0 = (c0 >> 8) & 255, b0 = (c0 >> 16) & 255, l = (r0 + g0 + b0) / 3, fr = b0 > r0 - 14 || (r0 - g0 > 26), viva = (v) => lim(bi((v - l) * (fr ? 4.2 : 1.3) + l * (fr ? 0.8 : 1.02)), 0, 255), c = x > xb ? c0 : (0xff000000 | (viva(b0) << 16) | (viva(g0) << 8) | viva(r0)) >>> 0; R.pset(x, y, d < 7 && u > 0 && u < 1 ? mz(c, BL, 0.7 * (1 - d / 7) + 0.1) : c); } for (const [x, y, k] of [[122, 63, 0], [141, 57, 0.18], [158, 66, 0.3], [134, 80, 0.42]]) chispa(x, y, bum(t, bella + k, 0.4) * 5); }
  // la lona: cuelga, se suelta y se amontona en los escalones
  const f = tramo(t, jala + 0.08, jala + 0.62), y0 = lerp(48, 141, f * f), y1 = Math.min(156, lerp(91, 156, Math.min(1, f * 1.5) ** 1.5)), sx = f * 5, on = 1 + f * 2;
  for (let y = bi(y0); y <= y1; y++) for (let x = 110 - bi(sx); x <= 158 + bi(sx); x++) { const v = (y - y0) / Math.max(1, y1 - y0), bo = y === bi(y0) || y >= y1 - 0.6 - (Math.sin(x * 0.45 + 1) > 0.3 ? 1 : 0) || x === 110 - bi(sx) || x === 158 + bi(sx); if (f === 1 && (x - 134) ** 2 / 860 + (1 - v) ** 2 * 1 > 1) continue; pon(x, y, bo ? K : ton(LON, 1.7 + Math.sin(x * 0.34 + Math.sin(v * 3 + t * 1.6 * on) * 0.9) * 1.1 - v * 0.5, x, y)); }
  if (f < 0.1) { for (const x of [112, 134, 156]) { R.linea(x, 38, x, 49, K); R.linea(x + 1, 38, x + 1, 49, hex('#d8b478')); } }
  polvo(134, 156, t, jala + 0.6, 16, 2, 1.2);
  // el cantero de la cuerda: jala, sale despedido y se sienta de la risa
  const re = tramo(t, jala, jala + 0.35), xK = lerp(176, 190, re), h1 = act(EL.cantero2CL, xK, 163, t, { dir: -1, sostiene: [xK - 5, 151], salto: bum(t, jala + 0.05, 0.35) * 4, enfado: entre(t, jala - 0.6, jala), sonrisa: t > jala + 0.3 }); { const yb = f < 1 ? y1 - 3 : 153, xb = f < 1 ? 152 : 157; T.c_cuerda(R, xb, yb, h1.mano[0], h1.mano[1], { fina: true, comba: t > jala - 0.5 && t < jala ? 0 : 5 }); }
  // Cleopatra y el maestro con el plano; un burro cargado y su mozo llegan por la derecha
  const bu = lerp(318, 276, tramo(t, P5 - 0.6, P5 + 2.4)), ba = t < P5 + 2.4; T.c_gagCL(R, bu, 160, t, { pieza: 'burro', dir: -1, anda: ba, orejas: true, escala: 1.1 }); act(EL.criado2CL, bu + 18, 163, t, { dir: -1, anda: ba, sorpresa: entre(t, jala + 0.1, bella), sonrisa: t > bella });
  const m = act(EL.cantero1CL, 62, 164, t, { dir: -1, sostiene: [56, 150], habla: hab(t, P5 + 0.3, B(21.9)), sonrisa: t > bella, sorpresa: entre(t, jala, bella - 0.1), salto: bum(t, bella, 0.3) * 3 });
  const c = act(EL.cleopatraCL, 32, 165, t, { dir: 1, dedo: entre(t, B(21.95), jala + 0.2), sostiene: t < B(21.95) ? [47, 151] : false, habla: hab(t, B(21.4), B(22.8)), sonrisa: t > jala + 0.3, brazos: entre(t, bella - 0.05, bella + 0.55), salto: bum(t, bella, 0.3) * 2 });
  // el plano abierto entre los dos: la tumba de dos pisos dibujada en tinta
  const X = 42, Y = 141, PA = H('#b89c64', '#e8d8a8', '#f8ecc8'); R.rect(X, Y, X + 21, Y + 17, K); for (let j = 1; j < 17; j++) for (let i = 1; i < 21; i++) R.pset(X + i, Y + j, j < 3 || j > 14 ? PA[j === 1 || j === 15 ? 2 : 0] : ton(PA, 1.4 + Math.sin(i * 0.4 + t) * 0.3, X + i, Y + j)); { const N = hex('#5a3a28'), q = hex('#b83038'); R.linea(X + 5, Y + 13, X + 16, Y + 13, N); R.linea(X + 5, Y + 4, X + 5, Y + 13, N); R.linea(X + 16, Y + 4, X + 16, Y + 13, N); R.linea(X + 4, Y + 4, X + 17, Y + 4, q); R.linea(X + 5, Y + 8, X + 16, Y + 8, q); R.rect(X + 7, Y + 10, X + 9, Y + 13, N); R.rect(X + 12, Y + 5, X + 14, Y + 7, N); }
  T.mausoleoDelante(R, t, O);
};

// ── 6 ── la estatua de Isis: las flores
const FLO = [H('#ff8ab8', '#ffd0e0', '#c84880'), H('#ffe070', '#fff6c0', '#d89a28'), H('#ffffff', '#d8e8ff', '#8aa8e0'), H('#ff7a5a', '#ffc0a0', '#b83a30')];
const ramo = (x, y, k = 0, ang = 0) => { const c = Math.cos(ang), s = Math.sin(ang), P = (i, j) => [bi(x + i * c - j * s), bi(y + i * s + j * c)], F = FLO[k % 4]; for (let j = -1; j <= 6; j++) for (const i of [-1, 0, 1]) { const [a, b] = P(i * (1 - j / 12), j); pon(a, b, i === 0 ? hex('#3a8a48') : hex('#1f5a30')); } for (const [i, j, q] of [[-3, -3, 0], [3, -3, 1], [0, -5, 2]]) { const [a, b] = P(i, j); for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) { const d = Math.hypot(u, v); if (d < 2.5) pon(a + u, b + v, d > 1.9 ? K : d < 0.6 ? hex('#ffd34a') : F[q === 2 || v < 0 ? 1 : v > 0 && u > 0 ? 2 : 0]); } } };
const isis = B(25.4), amada = B(26.64), diosa = B(27.1);
// quién echa flores: personaje, x de llegada, suelo, instante del tiro, dónde cae en el pedestal, color
const DEV = [['vecina4CL', 118, 162, isis - 0.35, 88, 0], ['sacerdote1CL', 134, 165, B(26.1), 42, 1], ['vecino1CL', 152, 163, B(26.75), 63, 2]];
const p6 = (t) => {
  const O = { encuadre: 'obra', camara: 'cerca' }; T.mausoleo(R, t, O);
  // detrás, los criados llevan los cofres a la tumba
  for (let k = 0; k < 3; k++) { const x = lerp(312, 186, tramo(t, P6 - 1.8 + k * 1.55, P6 + 1.9 + k * 1.55)), s2 = tramo(t, P6 + 1.9 + k * 1.55, P6 + 2.6 + k * 1.55), X = lerp(x, 175, s2), Y = lerp(150, 137, s2); if (x > 306 || s2 >= 1) continue; act(k & 1 ? EL.criado2CL : EL.criado1CL, X, Y, t + k, { dir: -1, anda: true, brazos: true }); T.c_cofre(R, X + 7, Y - 23, t, { escala: 0.55, sinSombra: true }); }
  // el disco de la diosa: un guiño con cada flor y toda ella encendida en «beloved»
  const gl = Math.max(su(t, amada - 0.1, amada + 0.35) * 0.75, 0); brilla(60, 38, 34 + Math.sin(t * 3) * 2, 21, hex('#ffd36a'), gl); if (gl > 0.2) for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283 + t * 0.35, r0 = 21, r1 = 26 + (i & 1) * 4; for (let r = r0; r < r1; r++) { const Y = 35 + Math.sin(an) * r * 0.8; if (Y > 17) pon(60 + Math.cos(an) * r, Y, hex('#ffe08a'), gl); } }
  const ty = [isis + 0.15, B(26.6), B(27.25), diosa + 0.55]; ty.forEach((q, i) => chispa(60 + [8, -9, 5, 0][i], 27 + [2, 3, -5, 0][i], bum(t, q, 0.45) * 6));
  // las flores que ya están en el pedestal
  const YP = 142; for (const [x, k] of [[33, 3], [52, 1]]) ramo(x, YP - 5, k, Math.sin(x) * 0.5);
  const echa = (x0, y0, x1, t0, k) => { const u = tramo(t, t0, t0 + 0.5); if (t < t0) return false; ramo(lerp(x0, x1, u), u < 1 ? lerp(y0, YP - 5, u) - Math.sin(u * Math.PI) * 24 : YP - 5, k, u < 1 ? -u * 6.283 * 0.95 : Math.sin(x1) * 0.5); return true; };
  // pétalos por el aire, más cuando se enciende
  for (let i = 0; i < 26; i++) { const v = (t * (0.16 + hs(i, 1) * 0.12) + hs(i, 2)) % 1, x = 8 + hs(i, 3) * 150 + Math.sin(t * 1.5 + i) * 7, y = 24 + v * 130; if (i < 8 || t > amada) { pon(x, y, FLO[i % 4][0]); pon(x + 1, y, FLO[i % 4][1]); } }
  DEV.forEach(([d, x, y, q, xf, k], i) => {
    const e = su(t, q - 2.4, q - 0.55), X = lerp(x + 92, x, e), ti = entre(t, q - 0.12, q + 0.35), feliz = t > q + 0.3;
    const a = act(EL[d], X, y, t + i * 0.3, { dir: -1, anda: e > 0 && e < 1, sostiene: t < q - 0.12 ? [X - 5, y - 13] : false, dedo: ti, sonrisa: feliz, brazos: t > diosa + 0.6 && t < diosa + 1.6, salto: t > diosa + 0.6 && t < diosa + 1.6 ? Math.abs(Math.sin(t * 9 + i)) * 2 : 0 });
    if (t < q) ramo(ti ? X - 1 : a.mano[0] - 2, ti ? y - 26 : a.mano[1] - 5, k, -0.3); else echa(X - 1, y - 26, xf, q, k);
  });
  // el niño: salta y no llega; a la segunda, la flor entra
  const s1 = bum(t, B(25.9), 0.45), s2 = bum(t, B(26.45), 0.42), s3 = bum(t, diosa, 0.5), al = s1 * 9 + s2 * 10 + s3 * 17, xN = lerp(112, 74, su(t, P6 - 0.4, B(25.7)));
  act(EL.ninoCL, xN, 178, t, { dir: -1, anda: t < B(25.7), brazos: t > B(25.7) && t < diosa + 0.3, salto: al, enfado: entre(t, B(26.35), diosa), sonrisa: t > diosa + 0.2 });
  if (t < diosa + 0.24) ramo(xN + 1, 178 - 27 - al, 3, -0.2); else echa(xN + 1, 178 - 27 - 17, 76, diosa + 0.24, 3);
  T.mausoleoDelante(R, t, O);
};

// ── 7 ── la sala del tesoro: oro, perlas y esmeraldas
const ESM = ['...kkkkkkk...', '..kLLLLGGGk..', '.kLLggggGGgk.', 'kLLgLLLgGGggk', 'kLggLGGGgGgdk', 'kLggLGGGgGgdk', 'kGggGGGGgggdk', 'kGgggggggggdk', '.kGGgddddddk.', '..kgddddddk..', '...kkkkkkk...'], ESQ = { k: K, L: hex('#d0ffe0'), G: hex('#4ae090'), g: hex('#1fa868'), d: hex('#0f6a48') };
const oro = B(30.58), perlas = B(31.5), esme = B(32.14);
const p7 = (t) => {
  const O = { encuadre: 'tesoro', lleno: 0.2 + 0.8 * su(t, P7, B(32.4)), brillo: 0.6 + 0.4 * bum(t, oro, 0.8) }; T.camara(R, t, O);
  const vv = su(t, P7 - 0.7, oro - 0.2), xc = lerp(56, 112, vv), deja = t > oro - 0.15, yc = deja ? 161 : 157 - Math.abs(Math.sin(t * 8)) * 1.2;
  // el criado que ayuda se aparta por detrás y coloca una copa en el montón
  const va = su(t, oro + 0.1, oro + 1.15); if (deja) { const x = lerp(xc + 21, 189, va), y = lerp(162, 151, lim(va * 4)), a = act(EL.criado2CL, x, y, t, { dir: va > 0 ? 1 : -1, anda: va > 0 && va < 1, sonrisa: true, sostiene: va > 0 ? [x + 20, y - 13] : false }); if (va > 0) gira(COPA, COQ, a.mano[0] + 1, a.mano[1] - 4); }
  // Cleopatra: roza las perlas y, en «emeralds», levanta la esmeralda
  const le = su(t, esme - 0.25, esme + 0.05), xC = 172, pide = entre(t, perlas + 0.05, esme - 0.25);
  // Iras saca el collar que no se acaba
  const ti = su(t, perlas - 0.35, B(32.7)), vI = su(t, oro + 0.3, perlas - 0.4), xI = ti > 0 ? lerp(136, 145, ti) : lerp(151, 136, vI), hI = [xI - 1, lerp(150, 137, su(t, perlas - 0.35, perlas))];
  // el cofre del centro
  sombra(xc, 161, 16); T.c_cofre(R, xc, yc, t, { escala: 1.15, abre: su(t, oro - 0.05, oro + 0.22), lleno: su(t, oro - 0.05, oro + 0.3), sinSombra: true });
  brilla(xc, 134, 40, 26, hex('#ffd36a'), 0.55 * su(t, oro - 0.05, oro + 0.25));
  for (let i = 0; i < 12; i++) { const u = (t - oro - hs(i, 8) * 0.3) / 0.65; if (u > 0 && u < 1) { const X = xc + (i - 5.5) * 5.2 * u, Y = 138 - Math.sin(u * Math.PI) * (12 + hs(i, 9) * 12) + u * 20; R.rect(bi(X) - 1, bi(Y) - 1, bi(X) + 1, bi(Y) + 1, K); R.rect(bi(X) - 1, bi(Y) - 1, bi(X), bi(Y), ORO3[2]); pon(X, Y, ORO3[1]); } }
  chispa(xc - 6, 134, bum(t, oro + 0.2, 0.4) * 5); chispa(xc + 9, 137, bum(t, oro + 0.4, 0.4) * 4);
  // el criado de la izquierda: carga, suelta y se seca la frente
  act(EL.criado1CL, xc - 37, 163, t, { dir: 1, anda: vv > 0 && vv < 1, sostiene: deja ? (t < oro + 0.7 ? [xc - 26, 146] : false) : [xc - 18, 152], sorpresa: entre(t, oro, oro + 0.6), sonrisa: t > oro + 0.6 }); if (!deja) act(EL.criado2CL, xc + 21, 162, t, { dir: -1, anda: vv > 0 && vv < 1, sostiene: [xc + 18, 152] }); sudor(xc - 28, 140, t, oro + 0.15, -1);
  const iA = act(EL.irasCL, xI, 162, t, { dir: -1, anda: (ti > 0.05 && ti < 0.95) || (vI > 0.05 && vI < 0.95), sostiene: ti > 0 ? hI : false, sorpresa: t > perlas && t < esme, sonrisa: true });
  if (ti > 0) { const x0 = xc + 6, y0 = 137, [x1, y1] = iA.mano, n = 13; for (let i = 0; i <= n; i++) { const u = i / n, X = lerp(x0, x1, u), Y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * lerp(3, 13, ti) + Math.sin(t * 6 + i) * 0.4; R.disco(bi(X), bi(Y), 2.3, K); R.disco(bi(X), bi(Y), 1.4, hex('#f2ecf4')); pon(X - 1, Y - 1, BL); pon(X + 1, Y + 1, hex('#b8a8c8')); } for (let i = 1; i < 5; i++) { const X = x1 + 1, Y = y1 + i * 4 + 1; R.disco(bi(X + Math.sin(t * 5 + i) * 0.8), bi(Y), 2.3, K); R.disco(bi(X + Math.sin(t * 5 + i) * 0.8), bi(Y), 1.4, hex('#f2ecf4')); } chispa(lerp(x0, x1, 0.5), y0 + 12, bum(t, perlas + 0.1, 0.5) * 6); }
  if (le > 0.3) brilla(xC - 7, 124, 38 * le, 30 * le, hex('#6affb0'), 0.6 * le);
  const cC = act(EL.cleopatraVelaCL, xC, 160, t, { dir: -1, sostiene: pide ? [xC - 5, 146] : le > 0 ? [xC - 5, lerp(150, 131, le)] : false, sonrisa: true, habla: hab(t, P7, oro - 0.2) });
  if (le > 0) { gira(ESM, ESQ, cC.mano[0] - 3, cC.mano[1] - 7, Math.sin(t * 3) * 0.1); chispa(cC.mano[0] - 7, cC.mano[1] - 11, bum(t, esme + 0.02, 0.5) * 8); chispa(cC.mano[0] + 4, cC.mano[1] - 5, bum(t, esme + 0.35, 0.5) * 6); }
  T.camaraDelante(R, t, O);
};

// ── 8 ── GAG 1: la vela entre la leña
const ve1 = B(34.36), ve2 = B(34.72), salta = B(34.98), sopla = B(35.3), apaga = sopla + 0.12, corre = B(35.62), pisa = B(36.02);
const p8 = (t) => {
  const on = t < apaga, O = { encuadre: 'tesoro', camara: 'cerca', vela: on ? 1 - 0.25 * bum(t, sopla, 0.2) : 0.0, brillo: 0.5 }; T.camara(R, t, O);
  const e = tramo(t, P8 - 0.15, ve1), hu = tramo(t, corre, pisa), x = hu > 0 ? lerp(166, 127, hu) : lerp(60, 166, e), anda = (e > 0 && e < 1) || hu > 0, dir = hu > 0 ? -1 : entre(t, ve2, salta + 0.12) ? -1 : 1;
  // el manojo de estopa del suelo: le cae la chispa, prende una llamita y Atom la apaga a pisotones
  const EXX = 122, EYY = 165, cha = t > pisa ? 0.55 : 1; sombra(EXX, EYY + 1, 13); for (let k = 0; k < 34; k++) { const an = -2.9 + hs(k, 1) * 2.7, l = (5 + hs(k, 2) * 7), x0 = EXX + (hs(k, 3) - 0.5) * 15; for (let i = 0; i < l; i++) pon(x0 + Math.cos(an) * i, EYY - Math.abs(Math.sin(an)) * i * cha, t > pisa && k % 4 === 0 ? hex('#3a2620') : H('#8a6430', '#c89a4c', '#ecc878', '#fff0b4')[(k + (i > l * 0.6 ? 1 : 0)) % 4]); }
  const pr = tramo(t, sopla + 0.05, sopla + 0.3); if (pr > 0 && t < pisa) { for (let k = -1; k <= 1; k++) llama(EXX + k * 5, EYY - 4, (k ? 6 : 11) * pr + Math.sin(t * 19 + k * 2) * 1.6, k ? 2 : 3, t + k); brilla(EXX, EYY - 8, 26, 20, hex('#ff9a3a'), 0.6 * pr); }
  const s = 2, sy = lerp(155, 163, hu), a = atom(x, sy, hu > 0 ? t * 1.4 : t, { s, dir, pose: hu > 0 ? 'camina' : e < 1 ? 'camina' : 'sostiene', cara: t > pisa + 0.32 ? 'guino' : hu > 0 ? 'sorpresa' : e < 1 ? 'sonrisa' : t < ve1 ? 'sonrisa' : 'sorpresa', habla: 0, salto: hu > 0 ? Math.abs(Math.sin(t * 9)) * 5 : bum(t, ve1, 0.22) * 4 + bum(t, ve2, 0.2) * 5 });
  // la vela, en su mano de delante
  const vx = x + dir * 19, vy = sy - 8 - (hu > 0 ? Math.abs(Math.sin(t * 9)) * 5 : 0), q = { pieza: 'vela', escala: 1.5, dir, sinSombra: true, apagada: !on, ang: entre(t, sopla, apaga) ? dir * 0.12 : 0 }; T.c_gagCL(R, vx, vy, t, q);
  const fx = vx, fy = vy - 26; if (on) brilla(fx, fy, 30 + Math.sin(t * 11) * 2, 26, hex('#ffc45a'), 0.4);
  // la chispa que se le escapa y cae sobre la estopa
  const u = tramo(t, salta - 0.15, sopla + 0.05), chX = (w) => lerp(fx, EXX, w), chY = (w) => fy - Math.sin(w * 2.6) * 24 + w * w * 50; if (u > 0 && u < 1) { brilla(chX(u), chY(u), 12, 10, hex('#ff9a3a'), 0.7); for (let k = 1; k < 9; k++) { const w = u - k * 0.035; if (w > 0) { pon(chX(w), chY(w), hex(k < 3 ? '#fff0a0' : k < 6 ? '#ffb03a' : '#e0502a')); if (k < 6) pon(chX(w), chY(w) + 1, hex('#ff8a2a')); } } R.disco(bi(chX(u)), bi(chY(u)), 2.4, hex('#ff8a2a')); R.disco(bi(chX(u)), bi(chY(u)), 1.4, hex('#fff4b0')); }
  // el soplido y el humo
  if (entre(t, sopla - 0.08, apaga + 0.14)) { const w = tramo(t, sopla - 0.08, apaga + 0.14); for (let k = 0; k < 4; k++) { const X = a.centro[0] + 9 + ((w * 22 + k * 6) % 17), Y = a.centro[1] + 3 - (k % 2) * 5 - k; for (let i = 0; i < 5; i++) { pon(X + i, Y - i * 0.5 - 4 * w, BL, 0.9); pon(X + i, Y + 1 - i * 0.5 - 4 * w, hex('#a8c8e0'), 0.6); } } }
  if (!on) for (let k = 0; k < 16; k++) { const w = (t - apaga) * 0.9 - k * 0.07; if (w > 0 && w < 1) { const X = vx + Math.sin(w * 7 + k) * 5 * w, Y = fy + 8 - w * 44, r = 1.4 + w * 3.4; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (Math.hypot(i, j) < r && by(bi(X) + i, bi(Y) + j) > w * 0.9) pon(X + i, Y + j, hex('#cfc4d8'), 0.6); } }
  if (t > pisa) for (let k = 0; k < 14; k++) { const w = (t - pisa) * 1.3 - k * 0.04; if (w > 0 && w < 1) { const X = EXX + (hs(k, 5) - 0.5) * 34 * (0.4 + w), Y = EYY - 3 - w * 26, r = 1.6 + w * 3; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) < r && by(bi(X) + i, bi(Y) + j) > w * 0.95) pon(X + i, Y + j, hex('#cfc4d8'), 0.65); } }
  if (hu > 0) sudor(a.centro[0], a.centro[1] - 10, t, corre, 1, 2);
  T.camaraDelante(R, t, O);
};

// ── 9 ── Octavio, el cofre dibujado y la vela del criado
const quiere = B(38.96), acerca = B(40.0), quema = B(41.02), sople = B(41.5), paz = sople + 0.14;
const p9 = (t) => {
  const O = { encuadre: 'despacho', camara: 'cerca', cofre: true }; T.octavio(R, t, O);
  // va y viene detrás de la mesa comiéndose las uñas; acaricia el cofre; corre a soplar
  const PAS = [[P9 - 0.2, 118], [B(37.3), 170], [B(37.95), 170], [B(38.75), 128], [quema + 0.12, 128], [sople - 0.1, 141]]; let xO = 118, an = false, dO = 1; for (let k = 1; k < PAS.length; k++) { const [t0, x0] = PAS[k - 1], [t1, x1] = PAS[k]; if (t >= t1) { xO = x1; continue; } if (t > t0) { xO = lerp(x0, x1, tramo(t, t0, t1)); an = x0 !== x1; if (an) dO = Math.sign(x1 - x0); } break; } if (!an) dO = t > B(37.95) && t < quiere ? -1 : 1; if (t > quema) dO = 1;
  const una = (t < quiere - 0.1) || (t > B(39.9) && t < quema), toca = entre(t, quiere - 0.1, B(39.9)), tie = una ? Math.sin(t * 30) * 0.8 : 0;
  // el criado de la vela entra por la derecha
  const cr = su(t, B(37.2), B(39.2)), xK = lerp(334, 228, cr), inc = su(t, acerca, quema - 0.1) * (1 - su(t, paz, paz + 0.3)), susto = t > quema + 0.05, hK = [xK - 26, 100 + inc * 13];
  const k1 = grande(EL.criado1CL, xK, 133, t, { dir: -1, anda: cr > 0 && cr < 1, sostiene: hK, sonrisa: !susto, sorpresa: susto && t < paz + 0.25, triste: t > paz + 0.25, habla: hab(t, B(39.3), B(39.95)) });
  const oM = grande(EL.octavioTogaCL, xO, 133 - bum(t, quema + 0.05, 0.25) * 6, t, { dir: dO, anda: an, triste: una && !an, sonrisa: toca, sorpresa: entre(t, quema, sople - 0.1), habla: entre(t, sople - 0.06, paz), sostiene: una ? [xO + dO * 10, 104 + tie * 2] : toca ? [xO + 8 + Math.sin(t * 5) * 5, 126] : false });
  T.octavioDelante(R, t, O);
  // la mano que acaricia el dibujo y las monedas que brillan
  if (toca) { const mx = 138 + Math.sin(t * 5) * 9; T.brazo(R, xO + 10, 112, mx, 136, '#e6dfcf', 1); for (let k = 0; k < 4; k++) chispa(118 + k * 11, 143 - (k & 1) * 3, bum(t, quiere + 0.1 + k * 0.17, 0.4) * 5); }
  if (una && t < quiere) { sudor(xO + 8, 92, t, P9 + 0.4, 1, 2); sudor(xO - 6, 92, t, B(38), -1, 2); }
  // la vela, que se inclina hacia el borde del papiro
  const vx = k1.mano[0] - 6, vy = k1.mano[1] + 6, on = t < paz; T.c_gagCL(R, vx, vy, t, { pieza: 'vela', escala: 1.6, dir: -1, sinSombra: true, apagada: !on, ang: -inc * 1.42 });
  const fx = vx - Math.sin(inc * 1.42) * 25, fy = vy - Math.cos(inc * 1.42) * 25; if (on && inc > 0.3) llama(fx, fy + 2, 9 + Math.sin(t * 17) * 2, 2.6, t); if (on) brilla(fx, fy, 26 + Math.sin(t * 12) * 2, 24, hex('#ffc45a'), 0.42);
  // el borde del papiro se prende: un mordisco negro con su filo de brasa
  const qu = tramo(t, quema, sople) * 11; if (qu > 0) { const bx = 169, byy = 123; for (let j = -8; j <= 13; j++) for (let i = -15; i <= 15; i++) { const d = Math.hypot(i * 0.78, j) + (hs(bi(i / 2), bi(j / 2), 5) - 0.5) * 3.4; if (d < qu && byy + j > 117) pon(bx + i, byy + j, d > qu - 1.6 ? (on ? hex(Math.sin(t * 22 + i) > 0 ? '#ffd76a' : '#ff7a2a') : hex('#4a2a1c')) : d > qu - 3 ? hex('#5a3420') : hex(hs(i, j, 7) > 0.7 ? '#3a2620' : '#20161a')); } if (on) for (let k = 0; k < 5; k++) { llama(bx - 9 + k * 4.5, byy - 3 + (k & 1), 5 + Math.sin(t * 19 + k * 2) * 3 + qu * (k === 2 ? 1 : 0.6), 2.4, t + k); } }
  // el soplido y el humo
  if (entre(t, sople - 0.06, paz + 0.12)) { const w = tramo(t, sople - 0.06, paz + 0.12); for (let k = 0; k < 6; k++) { const X = xO + 15 + ((w * 22 + k * 4) % 16), Y = 101 + k * 2 - 3 + w * 14; for (let i = 0; i < 6; i++) { pon(X + i, Y + i * 0.35, BL, 0.95); pon(X + i, Y + 1 + i * 0.35, hex('#a8c8e0'), 0.6); } } }
  if (!on) for (let k = 0; k < 22; k++) { const w = (t - paz) * 0.95 - k * 0.035; if (w > 0 && w < 1) { const X = 169 + (k % 3 - 1) * 7 + Math.sin(w * 6 + k) * 6 * w, Y = 118 - w * 50, r = 1.6 + w * 4; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) < r && by(bi(X) + i, bi(Y) + j) > w) pon(X + i, Y + j, hex('#d8d0dc'), 0.65); } }
  if (t > paz) sudor(xO + 10, 90, t, paz + 0.12, 1, 2);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], {
  cartela: '30', año: -30,
  efectos: [[1.4, 'ola'], [trop, 'boing'], [caza, 'golpecito'], [chin, 'toc'], [cae + 0.32, 'golpecito'], [plan, 'toc'], [pega, 'chof'], [huye, 'ola'], [P4 + 0.1, 'pasos'], [portazo, 'puerta'], [alto + 0.22, 'boom'], [jala + 0.05, 'whoosh'], [bella, 'brillo'], [isis, 'pop'], [amada, 'campana'], [diosa, 'boing'], [oro - 0.15, 'toc'], [esme, 'brillo'], [ve1, 'golpecito'], [sopla, 'vapor'], [P9 + 0.1, 'pasos'], [quema, 'whoosh'], [sople, 'vapor']],
});
''')

E['cl-monedas'] = ('Veinte años de monedas y momias', '''// CL-MONEDAS (frase 20). Seis planos (la voz real deja el laboratorio entero, sarcófago y lengüita, en 4,9 s: van juntos
// los planos 5 y 6 del reparto). La barra: 2005→2025, 2006, 2008 y 2009, 2009, 2021 y, en el otro mundo, sin año.
//  1. la excavación: GAG 6: Atom arranca dos hojas («two months») y en «twenty years» se le viene encima el calendario entero;
//     vuelan las hojas de veinte años, las catas se hacen cada vez más hondas y él saca la cabeza por el papel;
//  2. a ras de arena: Atom barre con la brocha y sale la moneda («coins»); limpia, brilla el perfil («face»), da una vuelta
//     entera, y detrás Kathleen y el excavador saltan y chocan las manos;
//  3. el cementerio: las lonas se apartan una a una y aparecen las bocas de las tumbas («around the temple»); llega Hawass con el
//     ceño fruncido, mira, se queda de una pieza («won over») y le da la mano a Kathleen («Hawass»);
//  4. la rueda de prensa: Hawass habla ante los micrófonos y en «there» da un pisotón y señala el suelo: todos miran abajo a la
//     vez; Atom levanta la punta de la alfombra («buried»);
//  5. el laboratorio: en su escalera, la arqueóloga cepilla la cara del sarcófago cerrado («mummies»); en «golden tongue» Kathleen
//     levanta la lupa y se ve enorme la lengüita en las pinzas; Atom enseña la suya («mouths»);
//  6. con borde de sueño: el egipcio de la boca dorada le cuenta su vida a Osiris con dibujos de luz que le salen de la boca, y
//     a Osiris se le escapa un bostezo («next world»).''', COMUN + r'''
// C(s): el segundo s de la escena, escrito como fracción de la frase (sigue a la voz si cambia)
const C = (s) => en('monedas', (s - 0.5) / 28.512);
// los cortes, en la palabra: «because», «then», «who told», «and over», «so they»
const P2 = C(4.36), P3 = C(7.94), P4 = C(13.8), P5 = C(19.84), P6 = C(24.7);
const MAD = H('#5a3820', '#8a5a34', '#b88050', '#d8a870'), ORO3 = H('#a8741e', '#f0b838', '#ffe890');
const tabla = (x0, y0, x1, y1, vert = true) => { R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vert ? x - x0 : y - y0, b = vert ? y : x, an = vert ? x1 - x0 : y1 - y0; R.pset(x, y, ton(MAD, 2.6 - a / Math.max(1, an) * 1.6 + Math.sin(b * 0.21 + a * 1.9) * 0.5, x, y)); } };
// una hoja suelta de calendario que da vueltas: (x, y) el centro, ang, ap lo abierta que se ve (0 = de canto)
const hoja = (x, y, ang, ap, k = 0) => { const c = Math.cos(ang), s = Math.sin(ang), h1 = Math.max(0.6, 6 * Math.abs(ap)); for (let j = -h1 - 1; j <= h1 + 1; j += 0.5) for (let i = -5.5; i <= 5.5; i += 0.5) { const bo = Math.abs(i) > 4.6 || Math.abs(j) > h1, v = j / h1; pon(x + i * c - j * s, y + i * s + j * c, bo ? hex('#5a4a52') : v < -0.6 ? hex('#d8404a') : Math.hypot(i, v * 6 - 0.6) < 2.2 ? hex(k & 1 ? '#8ab0e0' : '#f0b030') : hex('#fbf4e0')); } };
const pala = (m, ang, t) => { const c = Math.cos(ang), s = Math.sin(ang); palo(m[0] - c * 9, m[1] - s * 9, m[0] + c * 11, m[1] + s * 11); R.poligono([[-3, 11], [3, 11], [3, 17], [0, 20], [-3, 17]].map(([a, b]) => [bi(m[0] + c * b - s * a), bi(m[1] + s * b + c * a)]), K); R.poligono([[-2, 12], [2, 12], [2, 16], [0, 18], [-2, 16]].map(([a, b]) => [bi(m[0] + c * b - s * a), bi(m[1] + s * b + c * a)]), hex('#a8b4c0')); };

// ── 1 ── GAG 6: el calendario
const h1 = C(0.6), h2 = C(0.98), ladea = C(1.42), cae = C(1.84), suelo1 = C(2.24), asoma = C(3.05), nada = C(3.62);
const CX = 226, CY = 112, CS = 1.75;
const p1 = (t) => {
  const u = t < h2 ? 0.3 * tramo(t, h1, h2) : t < ladea ? 0.3 + 0.3 * tramo(t, h2, ladea) : t < cae ? 0.6 + 0.12 * tramo(t, ladea, cae - 0.1) : 0.72 + 0.28 * tramo(t, cae, suelo1);
  const O = { encuadre: 'excavacion', hondo: su(t, cae, C(4.1)) }; T.templo(R, t, O);
  // el tablón de la obra: dos postes, su travesaño y su tejadillo
  sombra(186, 158, 7); sombra(270, 158, 7); tabla(184, 30, 187, 158); tabla(268, 30, 271, 158); tabla(178, 26, 277, 30, false); R.poligono([[172, 26], [228, 15], [284, 26]], K); R.poligono([[176, 25], [228, 16], [280, 25]], MAD[1]); for (let k = 0; k < 11; k++) R.linea(180 + k * 9, 25, bi(lerp(180 + k * 9, 228, 0.28)), bi(lerp(25, 15, 0.28)) + 1, MAD[k & 1 ? 0 : 2]);
  // las dos cajas a las que se sube Atom
  sombra(213, 158, 15); for (const [x, y] of [[199, 146], [202, 134]]) { R.rect(x, y, x + 24, y + 12, K); for (let j = 1; j < 12; j++) for (let i = 1; i < 24; i++) R.pset(x + i, y + j, j === 6 ? MAD[0] : i < 4 || i > 20 ? MAD[3 - (i > 20 ? 1 : 0)] : ton(MAD, 2.2 - j * 0.08 + Math.sin(i * 0.5 + y) * 0.4, x + i, y + j)); }
  // Kathleen, con su libreta, y dos excavadores que cavan sin parar hasta que oyen el golpe
  const oye = entre(t, suelo1, C(3.0)), cava = (x, f, def, d) => { const w = Math.sin(t * 6 + f), m = act(def, x, 158, t, { dir: d, sostiene: [x + (d > 0 ? 17 : -3), 148 + w * 3], sorpresa: oye }); pala(m.mano, d > 0 ? 0.95 - w * 0.5 : 2.2 + w * 0.5, t); if (w < -0.4 && !oye) for (let i = 0; i < 6; i++) pon(x + 7 + d * (20 + hs(i, 3) * 7), 152 - hs(i, bi(t * 9)) * 13, hex(i & 1 ? '#e8d098' : '#b89458')); };
  cava(44, 0, EL.excavador1CL, 1); cava(96, 2.4, EL.excavadora3CL, -1);
  const kt = act(EL.kathleenCL, 140, 160, t, { dir: 1, sostiene: [157, 150], sorpresa: oye, sonrisa: t > C(3.0), habla: hab(t, C(3.62), C(4.3)), salto: bum(t, suelo1, 0.25) * 3 }); R.rect(kt.mano[0] - 1, kt.mano[1] - 5, kt.mano[0] + 7, kt.mano[1] + 4, K); R.rect(kt.mano[0], kt.mano[1] - 4, kt.mano[0] + 6, kt.mano[1] + 3, hex('#f4ecd4')); for (let j = -2; j < 3; j += 2) R.linea(kt.mano[0] + 1, kt.mano[1] + j, kt.mano[0] + 5, kt.mano[1] + j, hex('#8a7a9a'));
  // Atom arranca hojas; cuando se ladea, se tapa
  const tira = bum(t, h1 - 0.12, 0.3) + bum(t, h2 - 0.12, 0.3), miedo = t > ladea + 0.1; const quien = () => atom(208, 133, t, { s: 1.5, dir: 1, sombra: false, pose: miedo ? 'piensa' : 'brazos', cara: miedo ? 'sorpresa' : 'sonrisa', salto: tira * 4 }), cal = () => T.c_calendario(R, CX, CY, t, { escala: CS, hojas: u, caida: 46, clavo: true });
  if (t < cae + 0.06) { cal(); quien(); } else { if (t < suelo1) quien(); cal(); }   // al caer, el calendario le pasa por delante
  polvo(222, 158, t, suelo1 - 0.03, 22, 3, 1.6); polvo(250, 158, t, suelo1 + 0.05, 14, 5, 1.2);
  // Atom asoma por el agujero del papel
  if (t > asoma) { const e = su(t, asoma, asoma + 0.14), x = 226, y = 130; const r = 14 * e; for (let j = -17; j <= 17; j++) for (let i = -17; i <= 17; i++) { const d = Math.hypot(i, j), an = Math.atan2(j, i), li = r + Math.sin(an * 7) * 2.2; if (d < li) pon(x + i, y + j, d > li - 1.6 ? hex('#fffaf0') : d > li - 2.8 ? hex('#8a7a70') : hex('#2a1c22')); } for (let k = 0; k < 7; k++) { const an = k * 0.9 + 0.3, X = x + Math.cos(an) * (r + 1), Y = y + Math.sin(an) * (r + 1); R.poligono([[bi(X - Math.sin(an) * 3), bi(Y + Math.cos(an) * 3)], [bi(X + Math.cos(an) * 5), bi(Y + Math.sin(an) * 5)], [bi(X + Math.sin(an) * 3), bi(Y - Math.cos(an) * 3)]], hex(k & 1 ? '#e8dcc0' : '#fffaf0')); }
    const di = entre(t, nada - 0.05, nada + 0.6) ? (Math.floor((t - nada) * 7) & 1 ? -1 : 1) : -1; T.AT.escalado(R, () => T.AT.luciernaga(R, 20, 20, t, { brillo: 0, dir: di, cara: t < nada - 0.05 ? 'sorpresa' : 'sonrisa' }), 40, 40, x - 30, y - 30 - bum(t, asoma, 0.25) * 5, 1.5); }
  // las hojas de veinte años, que se van con el viento
  for (let k = 0; k < 34; k++) { const t0 = suelo1 - 0.05 + k * 0.05, v = t - t0; if (v <= 0) continue; const vx = 46 + hs(k, 1) * 95, X = 226 - v * vx + Math.sin(v * 4 + k) * 7, Y = 112 - Math.sin(Math.min(1.57, v * 1.5)) * (26 + hs(k, 2) * 46) + v * v * (8 + hs(k, 3) * 12) + Math.sin(v * 5 + k) * 3; if (X < -8 || (Y < 26 && X < 190)) continue; hoja(X, Math.min(Y, 172), Math.sin(v * 3 + k) * 0.9, Math.cos(v * (4 + hs(k, 4) * 4) + k), k); }
  T.temploDelante(R, t, O);
};

// ── 2 ── la moneda
const sale = C(5.5), cara = C(6.72), gir = C(7.06);
const p2 = (t) => {
  const li = su(t, sale + 0.05, cara - 0.1), lej = su(t, cara - 0.05, cara + 0.3), bx = lerp(163 + Math.sin(t * 10) * 11, 194, lej), byy = lerp(lerp(121, 131, li), 146, lej) + Math.cos(t * 10) * 2 * (1 - lej);
  const O = { encuadre: 'excavacion', camara: 'cerca', moneda: su(t, C(4.7), sale), limpia: li, gira: su(t, gir, gir + 0.75), brocha: [bx, byy] }, g = T.templo(R, t, O);
  // detrás, Kathleen llega corriendo con el excavador; en «face» saltan y chocan las manos
  const ll = tramo(t, P2 - 0.2, C(5.7)), fi = t > cara, br = fi ? Math.abs(Math.sin((t - cara) * 7.5)) * 8 : 0, xK = lerp(10, 98, ll);
  act(EL.excavador2CL, xK - 32, 100, t, { dir: 1, anda: ll < 1, sorpresa: entre(t, sale, cara), sonrisa: fi, sostiene: fi ? [xK - 8, 82 - br] : false, salto: br }); act(EL.kathleenCL, xK, 100, t, { dir: fi ? -1 : 1, anda: ll < 1, sorpresa: entre(t, sale, cara), sonrisa: fi, sostiene: fi ? [xK - 7, 82 - br] : ll === 1 ? [xK + 18, 92] : false, salto: br, habla: hab(t, sale, cara) }); if (fi) chispa(xK - 8, 80 - br, bum(t, cara + 0.15, 0.3) * 6);
  // la arena que levanta la brocha
  if (t < cara) for (let i = 0; i < 26; i++) { const v = (t * 1.9 + hs(i, 1)) % 1, d = Math.cos(t * 10 - v * 2) > 0 ? 1 : -1, X = bx - 4 + d * v * (10 + hs(i, 2) * 26), Y = byy + 2 - Math.sin(v * Math.PI) * (5 + hs(i, 3) * 15) + v * 7; pon(X, Y, hex(i % 3 ? '#e8cf96' : '#a8844c')); if (i & 1) pon(X + 1, Y, hex('#c8a868')); }
  // el resplandor y los destellos del perfil
  if (fi) { const f = 0.5 * su(t, cara, cara + 0.25); brilla(160, 127, 46 + Math.sin(t * 4) * 3, 36, hex('#ffd76a'), f); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + t * 0.5, a = 27 + (i & 1) * 2, b = a + 6 + (i & 1) * 4; for (let r = a; r < b; r++) pon(160 + Math.cos(an) * r, 127 + Math.sin(an) * r, hex('#fff0b0'), f * 1.6); } for (const [x, y, k] of [[147, 116, 0], [173, 121, 0.2], [158, 141, 0.42]]) chispa(x, y, bum(t, cara + k, 0.45) * 7); }
  // Atom, con el mango en las manos
  const [mx, my] = g.mango ?? [bx + 37, byy - 38], hx = lerp(bx, mx, 0.62), hy = lerp(byy, my, 0.62), ale = fi && t > cara + 0.3;
  atom(hx + 17, hy + 13, t, { s: 2, dir: -1, pose: 'sostiene', cara: ale ? 'sonrisa' : t > sale ? 'sorpresa' : 'normal', salto: ale ? Math.abs(Math.sin(t * 8)) * 3 : 0 });
  T.temploDelante(R, t, O);
};

// ── 3 ── las bocas de las tumbas y Hawass
const BOCAS = [[12, 112, 52, 142, 1, 8.42], [62, 98, 78, 109, 1, 8.8], [146, 103, 170, 120, -1, 9.1], [222, 108, 276, 148, -1, 9.45], [297, 97, 314, 108, 1, 9.88]], ceme = C(9.86), mira3 = C(12.3), mano3 = C(12.96);
const LONAS = [H('#2e4a68', '#44698a', '#5c86a6', '#82a8c0'), H('#7e5730', '#a07642', '#bc9258', '#d6b27a')];
const p3 = (t) => {
  const O = { encuadre: 'cementerio' }; T.templo(R, t, O);
  // cada lona se recoge hacia un lado y deja la boca a la vista, con su farol encendido
  BOCAS.forEach(([x0, y0, x1, y1, la, t0], k) => { const u = su(t, C(t0), C(t0 + 0.55)), w = x1 - x0 + 7, W = w * (1 - u * 0.7), a = la > 0 ? x1 + 4 - W : x0 - 3, b = a + W, CO = LONAS[k & 1], al = Math.sin(u * Math.PI) * 11, he = lerp(y1 - y0 + 4, 7 + (x1 - x0) * 0.08, u * u); if (u > 0) brilla((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.6, (y1 - y0) * 0.7, hex('#ffb84a'), u * (0.4 + Math.sin(t * 7 + k) * 0.05));
    // la tela: costuras, ojales, el borde que ondea y, recogida, un montón de pliegues en el suelo
    for (let x = bi(a); x <= b; x++) { const q = (x - a) / Math.max(1, W), joro = u > 0.5 ? (1 - (2 * q - 1) ** 2) : 1, yt = bi(y1 + 2 - he * (0.35 + 0.65 * lerp(1, joro, lim(u * 2 - 1))) - al * (la > 0 ? 1 - q : q) + Math.sin(x * 0.5 + t * 3) * 0.5), yb = bi(y1 + 1 + Math.sin(x * 0.9 + k) * 0.8); for (let y = yt; y <= yb; y++) { const bo = x === bi(a) || x >= b - 1 || y === yt || y === yb, cos1 = u < 0.3 && (x - x0) % 13 === 6, dob = Math.sin((x - a) * (0.24 + u * 0.8) + Math.sin(y * 0.16 + k) * 1.3 + Math.sin(t * 2.2 + k) * 0.5); pon(x, y, bo ? K : cos1 ? ((y & 1) ? CO[0] : CO[2]) : y === yt + 1 ? CO[3] : ton(CO, 1.5 + dob * 0.75 - (y - yt) / Math.max(1, yb - yt) * 0.5, x, y)); } }
    if (u === 0) for (const [px, py] of [[x0 - 1, y1 + 1], [x1 + 1, y1 + 1], [x0 - 1, y0 - 1], [x1 + 1, y0 - 1]]) { R.disco(px, py, 2.4, K); R.disco(px, py, 1.4, hex('#c8b490')); } polvo((x0 + x1) / 2, y1 + 2, t, C(t0 + 0.4), 9, k, (x1 - x0) / 40); });
  // un excavador se mete en la tumba grande con su farol
  const ba = tramo(t, C(10.1), C(11.6)); if (ba > 0) { const x = lerp(292, 244, Math.min(1, ba * 1.5)), y = lerp(160, 146, lim(ba * 2 - 1)); const e = act(EL.excavador2CL, x, y, t, { dir: -1, anda: ba < 1, sostiene: [x - 4, y - 12] }), [fx, fy] = e.mano; R.rect(fx - 3, fy + 1, fx + 2, fy + 8, K); R.rect(fx - 2, fy + 3, fx + 1, fy + 6, hex('#ffe08a')); R.rect(fx - 2, fy + 2, fx + 1, fy + 2, hex('#8a92a0')); brilla(fx, fy + 4, 20, 17, hex('#ffb84a'), 0.5); }
  // Atom tira de la lona grande de la izquierda y se cae de culo; la arqueóloga, de la otra
  const j0 = C(8.42), at = t < j0 ? 0 : 1, cu = su(t, j0 + 0.1, j0 + 0.6); atom(lerp(66, 84, cu), 150, t, { s: 1.5, dir: at && t > C(9.6) ? 1 : -1, pose: t < j0 + 0.45 ? 'sostiene' : 'brazos', cara: t < j0 + 0.2 ? 'normal' : t < C(9.4) ? 'sorpresa' : 'sonrisa', salto: bum(t, j0 + 0.15, 0.45) * 9 });
  const j1 = C(9.45), cx = lerp(204, 194, su(t, j1, j1 + 0.4)); act(EL.excavadora3CL, cx, 152, t, { dir: 1, sostiene: t < j1 + 0.5 ? [cx + 20, 142] : false, dedo: entre(t, j1 + 0.6, C(11)), sonrisa: t > j1 + 0.4, salto: bum(t, j1 + 0.1, 0.35) * 4 });
  // Kathleen espera, llama a Hawass y le enseña las tumbas; él llega con el ceño fruncido y se queda de una pieza
  const v = su(t, C(10.2), C(12.1)), xH = lerp(-18, 122, v), cve = t > mira3, sal = bum(t, mira3, 0.35) * 7, ap = su(t, mano3 - 0.15, mano3 + 0.05), sac = ap === 1 ? Math.sin((t - mano3) * 15) * 2 * (1 - tramo(t, C(13.5), C(13.8))) : 0, mp = [145, 150 + sac];
  act(EL.kathleenCL, 154, 162, t, { dir: t < C(10.2) ? 1 : entre(t, C(11.9), mano3 - 0.2) ? 1 : -1, brazos: entre(t, ceme, C(10.35)), dedo: entre(t, C(11.9), mano3 - 0.2), sostiene: ap > 0 ? mp : false, sonrisa: t > ceme, habla: hab(t, C(11.9), C(12.6)), salto: bum(t, ceme, 0.35) * 6 });
  act(EL.hawassCL, xH, 162, t, { dir: 1, anda: v > 0 && v < 1, enfado: !cve, sorpresa: entre(t, mira3, mano3 - 0.1), sonrisa: t >= mano3 - 0.1, salto: sal, sostiene: ap > 0 ? mp : false, habla: hab(t, mano3 + 0.1, C(13.7)) });
  chispa(145, 148, bum(t, mano3 + 0.05, 0.4) * 7);
  T.temploDelante(R, t, O);
};

// ── 4 ── la rueda de prensa
const ahi = C(16.96), import4 = C(17.7), bajo = C(18.64);
const p4 = (t) => {
  const O = { encuadre: 'cementerio', camara: 'cerca' }; T.templo(R, t, O);
  const miran = entre(t, ahi + 0.05, C(18.9)), G = (d) => (miran ? gacha(d, 3) : d), atras = su(t, ahi, ahi + 0.25), re = bum(t, ahi + 0.04, 0.3) * 5;
  // Atom levanta la punta de la alfombra y mira debajo; sale una luz dorada
  const le = su(t, bajo - 0.15, bajo + 0.15); atom(232, 155, t, { s: 1.4, dir: -1, pose: t > bajo - 0.3 ? 'sostiene' : miran ? 'piensa' : 'quieto', cara: t > bajo + 0.2 ? 'sorpresa' : 'normal', salto: re });
  if (le > 0) { brilla(212, 151, 20, 13, hex('#ffd76a'), 0.7 * le); R.poligono([[196, 153], [219, 153], [bi(lerp(218, 206, le)), bi(153 - 12 * le)]], K); R.poligono([[199, 152], [216, 152], [bi(lerp(216, 206, le)), bi(153 - 10 * le)]], hex('#7a2430')); R.linea(200, 152, bi(lerp(216, 206, le)), bi(153 - 10 * le), hex('#f0b838')); chispa(213, 150, bum(t, bajo + 0.2, 0.5) * 5); }
  // la prensa de pie: apunta, graba y, con el pisotón, da un paso atrás y mira al suelo
  const p1x = 102 - atras * 5, a1 = act(G(EL.periodista1CL), p1x, 152, t, { dir: 1, sostiene: [p1x + 18, 144], sorpresa: miran, habla: hab(t, C(14.4), C(15)), salto: re }); T.c_gagCL(R, a1.mano[0], a1.mano[1], t, { pieza: 'microfono', dir: 1, ang: 0.5, sinSombra: true });
  const p2x = 76 - atras * 5, a2 = act(G(EL.periodista2CL), p2x, 155, t + 0.4, { dir: 1, sostiene: [p2x + 17, 148], sorpresa: miran, salto: bum(t, ahi + 0.1, 0.3) * 4 }); { const [x, y] = a2.mano, w = miran ? 0 : Math.sin(t * 16) * 1.5; R.rect(x - 1, y - 5, x + 6, y + 4, K); R.rect(x, y - 4, x + 5, y + 3, hex('#fff6dc')); palo(x + 3 + w, y - 1, x + 6 + w, y - 7, H('#4a7ac0', '#26406e'), 0); }
  act(G(EL.kathleenCL), 135 - atras * 3, 149, t, { dir: 1, sonrisa: true, salto: re * 0.6, dedo: entre(t, C(18.0), C(18.6)), sostiene: entre(t, C(14.3), C(16.6)) ? [152, 140] : false });
  // Hawass: explica, pisa y señala; luego abre los brazos en «important»
  const sube = tramo(t, ahi - 0.32, ahi), pis = Math.sin(sube * Math.PI) * 8 * (t < ahi ? 1 : 0), ex = Math.floor((t - P4) * 1.5) % 3;
  act(EL.hawassCL, 160 + Math.sin(t * 1.9) * (t < ahi - 0.4 ? 2 : 0), 146, t, { dir: entre(t, C(15.2), C(16.1)) || t > C(18.3) ? 1 : -1, habla: hab(t, C(13.9), C(16.1)) || hab(t, C(16.9), C(19.5)), dedo: t < ahi - 0.35 && ex === 1, brazos: entre(t, import4, bajo - 0.1), sostiene: entre(t, ahi - 0.05, import4) ? [155, 146] : t >= bajo - 0.1 ? [175, 146] : t < ahi - 0.35 && ex === 2 ? [152, 134] : false, enfado: entre(t, ahi - 0.3, ahi + 0.3), sonrisa: t > bajo, salto: pis });
  polvo(167, 147, t, ahi, 16, 6, 1.1);
  // lo que todos se imaginan ahí abajo: una corona de luz dentro de la arena, entre las cabezas de la prensa
  const lz = su(t, import4 - 0.1, import4 + 0.45); if (lz > 0) { const la = 0.78 + Math.sin(t * 6) * 0.14; brilla(164, 164, 30 + Math.sin(t * 6) * 2, 15, hex('#ffd76a'), 0.75 * lz); const V = R.buf.slice(); T.c_corona(R, 164, 177, t, { tipo: 'isis', escala: 1.6, sinSombra: true }); for (let i = 0; i < 57600; i++) if (R.buf[i] !== V[i]) { const c = R.buf[i], l = ((c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255)) / 765; R.buf[i] = mz(V[i], l < 0.2 ? hex('#a8641e') : ton(H('#e89a2a', '#ffc84a', '#ffe890', '#fffbe0'), l * 4, i % 320, bi(i / 320)), lz * la); if (l > 0.2 && ((c & 255) > 150 && ((c >> 16) & 255) < 120)) R.buf[i] = mz(R.buf[i], c, 0.4 * lz); }
    for (let k = 0; k < 2; k++) { const u = (t * 0.8 + k / 2) % 1; for (let i = 0; i < 90; i++) if (i % 5 < 3) { const an = i / 90 * 6.283; pon(164 + Math.cos(an) * (14 + u * 16), 165 + Math.sin(an) * (7 + u * 7), hex('#fff0b0'), (1 - u) * lz); } } }
  T.temploDelante(R, t, O);
  // más fogonazos cuando lo dice
  for (const [x, y, t0] of [[60, 128, 14.5], [262, 128, 15.25], [122, 164, 15.6], [205, 166, 17.75], [44, 128, 18.1], [276, 128, 18.7]]) { const f = bum(t, C(t0), 0.16); if (f > 0) { brilla(x, y, 26 * f, 20 * f, BL, 0.8); chispa(x, y, 9 * f); } }
};

// ── 5 ── el laboratorio: el sarcófago y la lengüita bajo la lupa
const momia = C(21.74), lupa5 = C(22.14), lengua = C(22.56), boca5 = C(23.56);
// pinta f() solo dentro del círculo (cx, cy, r)
const lente = (cx, cy, r, f) => { const A = R.buf.slice(); f(); const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (Math.hypot(x - cx, y - cy) > r) B[y * 320 + x] = A[y * 320 + x]; };
const p5 = (t) => {
  const O = { encuadre: 'laboratorio' }; T.tunel(R, t, O);
  const lu = su(t, lupa5 - 0.1, lupa5 + 0.32), pz = su(t, C(20.6), lupa5);
  // detrás de la mesa: el técnico toma la lengüita con las pinzas, y Kathleen con la lupa
  const m1 = act(EL.excavador2CL, 91, 140, t, { sombra: false, dir: 1, sostiene: [111, lerp(132, 121, pz)], sorpresa: entre(t, momia, lupa5), sonrisa: t > lengua });
  const xK = 153, m2 = act(EL.kathleenHoyCL, xK, 140, t, { sombra: false, dir: -1, sostiene: lu > 0 ? [xK - 4, lerp(134, 124, lu)] : [xK - 5, 133], sorpresa: entre(t, momia, momia + 0.5), sonrisa: t > lengua, habla: hab(t, C(20.2), C(21.5)) });
  T.tunelDelante(R, t, O);
  // las pinzas con la lengüita pequeña
  { const [x, y] = m1.mano, bx = x + 13, byy = y - 5; R.linea(x, y, bx, byy, K); R.linea(x, y + 2, bx, byy + 2, K); R.linea(x, y + 1, bx, byy, hex('#dce4ec')); if (lu < 0.5) { T.c_lengua(R, bx + 7, byy + 4, t, { dir: 1, sinSombra: true }); chispa(bx + 9, byy - 1, (0.5 + 0.5 * Math.sin(t * 5)) * 4); } }
  // la lupa grande: sube desde la mesa y agranda lo que hay detrás
  if (lu > 0) { const cx = bi(lerp(132, 126, lu) + Math.sin(t * 1.3) * 1.4 * lu), cy = bi(lerp(150, 82, lu)), r = 35, hx = m2.mano[0], hy = m2.mano[1], an = Math.atan2(hy - cy, hx - cx); palo(cx + Math.cos(an) * r, cy + Math.sin(an) * r, hx + Math.cos(an) * 5, hy + Math.sin(an) * 5, H('#b8683a', '#6a3420'), 3);
    R.disco(cx, cy, r + 3, K); R.disco(cx, cy, r + 2, ORO3[1]); for (let k = 0; k < 220; k++) { const p = k / 220 * 6.283, l = Math.cos(p + 2.4); pon(cx + Math.cos(p) * (r + 1.4), cy + Math.sin(p) * (r + 1.4), l > 0.4 ? ORO3[2] : l < -0.3 ? ORO3[0] : ORO3[1]); } R.disco(cx, cy, r, K);
    lente(cx, cy, r - 1, () => {
      const T2 = H('#1c1838', '#2a2450', '#3a3268', '#4e4684'); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) R.pset(x, y, ton(T2, 1.5 + ((x + y) % 4 === 0 ? 0.5 : 0) + ((x - y) % 4 === 0 ? 0.4 : 0) - Math.hypot(x - cx + 10, y - cy + 12) * 0.03, x, y));
      const os = Math.sin(t * 2.2) * 1.6, lx = cx + 3, ly = cy + 13 + os; brilla(lx, ly - 10, 34, 24, hex('#ffd76a'), 0.4); T.c_lengua(R, lx, ly, t, { escala: 3, dir: 1, sinSombra: true });
      for (const q of [-1, 1]) palo(cx - 40, cy + q * 13 + 2 + os, lx - 19, ly - 11 + q * 3, H('#e4ecf4', '#8a96a8'), 2);
      chispa(lx + 12, ly - 18, bum(t, lengua, 0.6) * 9); chispa(lx - 4, ly - 8, bum(t, lengua + 0.5, 0.5) * 6); chispa(lx + 16, ly - 9, bum(t, boca5 + 0.3, 0.6) * 8);
    });
    for (let k = 0; k < 26; k++) { const p = 3.5 + k / 26 * 1.05; pon(cx + Math.cos(p) * (r - 5), cy + Math.sin(p) * (r - 5), BL, 0.8); pon(cx + Math.cos(p) * (r - 6), cy + Math.sin(p) * (r - 6), BL, 0.5); }
    const [a, b] = m2.mano; R.disco(a, b, 2.4, K); R.disco(a, b, 1.5, hex('#f6c290')); }
  // la escalera de tijera, delante del sarcófago, y la arqueóloga que le cepilla la cara
  const EX = 246, ES0 = 162, EY = 121; for (const d of [6, 0]) for (const q of [-1, 1]) palo(EX + d + q * 6, EY, EX + d + q * 9, ES0 - d * 0.5, d ? H('#8a5a34', '#5a3820') : H('#d8a870', '#8a5a34')); for (let k = 0; k < 4; k++) R.rect(EX - 8, EY + 8 + k * 9, EX + 8, EY + 10 + k * 9, K); for (let k = 0; k < 4; k++) R.rect(EX - 7, EY + 9 + k * 9, EX + 7, EY + 9 + k * 9, hex('#e0b47c')); R.rect(EX - 9, EY, EX + 14, EY + 2, K); R.rect(EX - 8, EY + 1, EX + 13, EY + 1, hex('#e8c08a')); sombra(EX + 2, ES0, 13);
  const ce = t < momia ? Math.sin(t * 9) : 0, m3 = act(EL.excavadora3CL, EX - 6, EY, t, { sombra: false, dir: -1, sostiene: t < momia + 0.1 ? [EX - 12, EY - 15 + ce * 2] : false, brazos: entre(t, momia + 0.1, momia + 0.8), sorpresa: entre(t, momia, momia + 0.8), sonrisa: t > momia + 0.8 }); if (t < momia + 0.1) { const [x, y] = m3.mano; palo(x, y, x - 9, y - 6 + ce, H('#c8783a', '#7a4420'), 0); R.rect(x - 14, y - 10 + bi(ce), x - 9, y - 5 + bi(ce), K); R.rect(x - 13, y - 9 + bi(ce), x - 10, y - 6 + bi(ce), hex('#f0d8a0')); for (let i = 0; i < 14; i++) { const v = (t * 1.3 + hs(i, 1)) % 1; pon(x - 12 + (hs(i, 2) - 0.5) * 14, y - 4 + v * 44, hex(i & 1 ? '#e8d8b0' : '#c0a878'), 1 - v * 0.6); } }
  for (const [x, y, k] of [[214, 86, 0], [226, 88, 0.12], [220, 104, 0.3]]) chispa(x, y, bum(t, momia + k, 0.5) * 7);
  // Atom, delante, se pone su propia lengüita
  const ay = t > boca5 - 0.1, am = atom(34, 170, t, { s: 1.5, dir: 1, pose: ay ? 'brazos' : t > lupa5 ? 'piensa' : 'quieto', cara: ay ? 'sorpresa' : t > lupa5 ? 'sonrisa' : 'normal', salto: bum(t, boca5 - 0.1, 0.35) * 5 }); if (ay) { const [x, y] = am.centro.map(bi); R.rect(x - 3, y + 2, x + 3, y + 8, K); R.rect(x - 2, y + 3, x + 2, y + 7, ORO3[1]); R.rect(x - 2, y + 3, x - 1, y + 5, ORO3[2]); chispa(x + 1, y + 6, bum(t, boca5 + 0.05, 0.55) * 7); }
};

// ── 6 ── el otro mundo: la lengua de oro habla con Osiris
const DIB = [['...k...', '..kYk..', '.kYYYk.', 'kYYYYYk', '.kYYYk.', '..kYk..', '...k...'], ['..k....', '.kYk...', 'kYYYk.k', 'kYYYYkY', 'kYYYYkY', '.kYYk.k', '..kk...'], ['...k...', '...kk..', '..kYYk.', '..kYYYk', '.kkkkkk', 'kYYYYYk', '.kkkkk.'], ['...k...', '..kYk..', '..kYk..', '.kYYYk.', '.kYYYk.', 'kYYYYYk', 'kkkkkkk'], ['.k...k.', 'kYk.kYk', 'kYYkYYk', '.kYYYk.', '..kYk..', '..kYk..', '...k...']], DIQ = { k: hex('#f0a030'), Y: hex('#fff6c8') };
const bosteza = C(27.55), nota = C(28.35);
const p6 = (t) => {
  const O = { encuadre: 'otroMundo' }; T.tunel(R, t, O);
  // Osiris atiende, asiente, se le cae la cabeza y bosteza
  const bo = bum(t, bosteza, 0.85), cab = entre(t, C(26.6), bosteza) ? (Math.floor((t - C(26.6)) * 2.2) & 1 ? 3 : 1) : 0, OS = cab ? gacha(EL.osirisCL, cab) : EL.osirisCL;
  const os = act(OS, 213, 146, t, { sombra: false, dir: -1, parpadea: bo > 0.1 || cab === 3, sorpresa: entre(t, nota, nota + 0.5) });
  T.tunelDelante(R, t, O);
  if (bo > 0.05) { const X = 217, Y = os.cabeza[1] + 9, h1 = 1 + bo * 4; for (let j = -1; j <= h1 + 1; j++) for (let i = -3; i <= 2; i++) { const d = Math.hypot((i + 0.5) / 3, (j - h1 / 2) / (h1 / 2 + 1)); if (d < 1) pon(X + i, Y + j, d > 0.72 ? K : j > h1 * 0.55 ? hex('#d8606a') : hex('#4a1420')); } for (let k = 0; k < 3; k++) { const v = lim(bo * 1.2 - k * 0.2); if (v > 0) R.disco(208 - k * 8 - v * 4, bi(Y - 6 - k * 7), 1.4 + k, mz(hex('#b8c8f0'), hex('#5a5aa0'), 0.3)); } }
  // el egipcio de la boca dorada: no para de moverse
  const f = Math.floor((t - P6) * 2.6) % 4, cal = entre(t, bosteza + 0.35, nota), xE = 118 + Math.sin(t * 2.1) * 5, sa = cal ? 0 : Math.abs(Math.sin(t * 6.2)) * 3 + bum(t, nota, 0.4) * 8;
  const eg = act(EL.egipcioOroCL, xE, 157, t, { dir: 1, habla: !cal && Math.sin(t * 21) > -0.3, brazos: !cal && (f === 1 || t > nota), dedo: !cal && f === 3, sostiene: !cal && f === 0 ? [xE + 19, 142] : f === 2 && !cal ? [xE + 18, 134] : false, sorpresa: cal, salto: sa });
  const bx = bi(xE) + 12, byy = 157 - bi(sa) - 25 + 10; brilla(bx, byy, 13, 10, hex('#ffd76a'), cal ? 0.25 : 0.6); R.rect(bx - 2, byy - 1, bx + 1, byy, ORO3[2]); chispa(bx, byy, (0.5 + 0.5 * Math.sin(t * 9)) * 4);
  // lo que cuenta: dibujos de luz que van de su boca al oído de Osiris por encima de la balanza
  for (let k = 0; k < 7; k++) { const t0 = P6 - 0.85 + k * 0.66, u = (t - t0) / 2.1; if (u <= 0 || u >= 1 || entre(t0, bosteza + 0.3, nota)) continue; const X = lerp(bx + 4, 205, u), Y = lerp(byy, 128, u) - Math.sin(u * Math.PI) * 52 + Math.sin(t * 4 + k) * 1.5, s = 0.7 + Math.sin(u * Math.PI) ** 1.4 * 2.3; brilla(X, Y, 7 * s, 7 * s, hex('#ffd76a'), 0.5); gira(DIB[k % 5], DIQ, X, Y, Math.sin(t * 3 + k) * 0.15, s); for (let q = 1; q < 5; q++) { const w = u - q * 0.03; if (w > 0) pon(lerp(bx + 4, 205, w) + (hs(k, q) - 0.5) * 5, lerp(byy, 128, w) - Math.sin(w * Math.PI) * 52 + (hs(q, k) - 0.5) * 6, hex('#ffe890')); } }
  T.sueno_(R, t, 0.85);
};

const año = (t) => (t < P2 ? Math.round(lerp(2005, 2025, tramo(t, cae, C(4.05)))) : t < P3 ? 2006 : t < C(11.7) ? 2008 : t < P5 ? 2009 : t < P6 ? 2021 : null);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], {
  año,
  efectos: [[h1, 'papel'], [h2, 'papel'], [suelo1 - 0.03, 'boom'], [suelo1 + 0.5, 'rafaga'], [asoma, 'pop'], [C(4.7), 'lapiz'], [cara, 'brillo'], [cara + 0.17, 'palmada'], [C(8.42), 'whoosh'], [C(9.45), 'whoosh'], [C(10.3), 'pasos'], [mira3, 'boing'], [C(14.5), 'flash'], [C(15.25), 'flash'], [ahi, 'toc'], [C(17.75), 'flash'], [bajo, 'papel'], [C(20.0), 'lapiz'], [lupa5, 'whoosh'], [lengua, 'brillo'], [boca5, 'boing'], [P6 + 0.3, 'campana'], [bosteza + 0.1, 'vapor'], [nota, 'boing']],
});
''')
