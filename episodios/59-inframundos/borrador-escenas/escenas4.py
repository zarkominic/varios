E = {}
E['in-malta'] = ('El templo bajo la isla', '''// IN-MALTA (frases 15–17), cartela «1902». Trece planos:
// 1. la obra de Paola en 1902: un obrero baja al hueco del depósito con su pico, el otro ya cava, y Atom llega con el farol;
// 2. en corte: pican, la roca se abre («broke through») y el pico se les cae a la sala oculta;
// 3. las habitaciones: Atom baja por la cuerda y los dos obreros alumbran las puertas;
// 4. el templo de arriba y, debajo, los tres pisos que se encienden uno a uno;
// 5. sin metal: tallan con asta y piedra; Atom enseña el pico de hierro y nadie sabe qué es;
// 6. el tallista compara su maqueta de piedra con el templo de arriba;
// 7. la sala, igual que el templo: lámparas, cestas y flores, y las lucecitas que se multiplican («thousands»);
// 8. 1905: Atom alza el farol y aparece la figurita en su nicho;  9. GAG 6: bosteza con ella y se tapa la boca;
// 10. la que canta con voz grave y la sala que se llena;  11. la ducha del estudio;
// 12. las ondas van, chocan, vuelven y se suman («add up»);  13. a oscuras: la voz que viene de no se sabe dónde.''', r'''
const a = (f) => en('cisterna', f), b = (f) => en('templo', f), c = (f) => en('fijate', f);
const P2 = a(0.392), P3 = a(0.8), P4 = b(0), P5 = b(0.1373), P6 = b(0.292), P7 = b(0.468), P8 = b(0.7106), P9 = b(0.8406), P10 = c(0), P11 = c(0.2729), P12 = c(0.435), P13 = c(0.7203);
const K = hex('#1a1424'), RD = Math.round, cl = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const suave = (t, i, f) => { const u = cl((t - i) / (f - i)); return u * u * (3 - 2 * u); };
const mez = (p, q, u) => { const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const pon = (x, y, col, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? col : mez(R.pget(x, y), col, u)); };
const sombra = (x, y, w, u = 0.42) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2) pon(x + i, y + j, K, u); };
// ── las herramientas ──
// el pico: (x, y) la mano; an: hacia dónde va el mango; L: el largo
const pico = (x, y, an, L = 13, o = {}) => {
  const co = Math.cos(an), si = Math.sin(an), hx = x + co * L, hy = y + si * L, d = o.dir ?? 1, M = [hex('#8a5a2e'), hex('#c89050')], F = [hex('#5a6270'), hex('#98a2b0'), hex('#dce4ec')];
  const pts = []; for (let k = -7; k <= 7; k++) { const q = (k / 7) ** 2 * 2.4; pts.push([hx - si * k * d - co * q, hy + co * k * d - si * q, k]); }
  for (let k = -3; k <= L; k++) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]]) pon(x + co * k + i, y + si * k + j, K);
  for (const [X, Y, k] of pts) for (const [i, j] of Math.abs(k) > 5 ? [[-1, 0], [1, 0], [0, -1], [0, 1]] : [[-1, 0], [2, 0], [0, -1], [0, 2], [-1, 1], [2, 1], [1, -1], [1, 2]]) pon(X + i, Y + j, K);
  for (let k = -3; k <= L; k++) { pon(x + co * k, y + si * k, M[k % 4 ? 1 : 0]); }
  for (const [X, Y, k] of pts) { pon(X, Y, F[Math.abs(k) > 5 ? 2 : 1]); if (Math.abs(k) <= 5) { pon(X + 1, Y, F[1]); pon(X, Y + 1, F[0]); pon(X + 1, Y + 1, F[0]); } }
};
// el asta de ciervo: un mango curvo con su punta
const asta = (x, y, an, d = 1) => {
  const A = hex('#e8d4a8'), B = hex('#b08a58'), P = []; for (let k = -3; k <= 10; k++) { const q = an + d * (k - 3) * 0.05; P.push([x + Math.cos(q) * k, y + Math.sin(q) * k]); }
  const Q = []; for (let k = 0; k < 5; k++) Q.push([P[7][0] + Math.cos(an - d * 1.2) * k, P[7][1] + Math.sin(an - d * 1.2) * k]);
  for (const [X, Y] of [...P, ...Q]) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pon(X + i, Y + j, K);
  P.forEach(([X, Y], k) => pon(X, Y, k % 4 === 3 ? B : A)); for (const [X, Y] of Q) pon(X, Y, A); pon(...P[13], hex('#fff8e4'));
};
const farol = (m, t, o = {}) => T.c_gagIN(R, m[0], m[1], t, { tipo: 'farol', cuelga: true, escala: 0.6, ...o });
// el brazo que golpea: 1 arriba, 0 en el golpe; el golpe cae en t0 + n · T
const alza = (t, t0, T) => { const u = (((t - t0) / T) % 1 + 1) % 1; return u < 0.2 ? 0 : u < 0.86 ? suave(u, 0.2, 0.8) : 1 - (u - 0.86) / 0.14; };
const desde = (t, t0, T) => (((t - t0) % T) + T) % T;   // segundos desde el último golpe
// un obrero que pica: devuelve dónde cae la punta
const pica = (def, x, suelo, dir, t, lev, o = {}) => {
  const sx = x + (dir > 0 ? 12 : 2), sy = suelo - 11, h = [sx + dir * (8 - 5 * lev), sy + 3 - 11 * lev];
  const m = R.actor(def, x, suelo, t, { dir, sostiene: h, quieto: true, ...o }).mano, an = lerp(0.5, -1.75, lev);
  pico(m[0], m[1], dir > 0 ? an : Math.PI - an, 12, { dir }); return [m[0] + dir * 12, m[1] + 8];
};
// esquirlas y polvo de un golpe en (x, y), dt segundos después
const esquirlas = (x, y, dt, k = 0, col = ['#f4dca0', '#d8a860', '#fff0c8']) => {
  if (dt < 0 || dt > 0.6) return;
  for (let i = 0; i < 9; i++) { const g = -Math.PI * (0.12 + 0.76 * ((i * 0.37 + k * 0.21) % 1)), v = 26 + ((i * 7 + k * 5) % 5) * 7, X = x + Math.cos(g) * v * dt, Y = y + Math.sin(g) * v * dt + 95 * dt * dt; pon(X, Y, hex(col[i % 3])); if (i % 3 === 0) pon(X + 1, Y, hex(col[1])); }
  for (let i = 0; i < 16; i++) { const g = i * 2.4 + k, r = 2 + dt * 16; pon(x + Math.cos(g) * r * ((i % 5) / 5 + 0.3), y - 1 - Math.abs(Math.sin(g)) * r * 0.55, hex('#fff0c8'), 0.55 * (1 - dt / 0.6)); }
};

// ── 1 · la obra ──
const p1 = (t) => {
  const O = { encuadre: 'obra' }; T.malta(R, t, O);
  const T1 = 1.15, g = 5.95, lb = alza(t, 1.9, T1), va = tramo(t, 1.3, 4.1), sal = tramo(t, 4.35, 4.95), dentro = sal >= 1;
  const saluda = t > 2.9 && t < 4.2;
  if (saluda) R.actor(EL.obreroMalta2IN, 130, 177, t, { dir: -1, dedo: true, sonrisa: true, habla: Math.sin(t * 9) > 0 });
  else { const p = pica(EL.obreroMalta2IN, 130, 177, 1, t, lb); if (t < 2.9 || t > 4.2) esquirlas(p[0], 168, desde(t, 1.9, T1), 1); }
  const enElAire = () => { const x = lerp(100, 160, sal), y = lerp(164, 177, sal * sal) - Math.sin(sal * Math.PI) * 13, m = R.actor(EL.obreroMaltaIN, RD(x), RD(y), t, { dir: 1, sostiene: [RD(x) + 16, RD(y) - 19], quieto: true, sonrisa: true }).mano; pico(m[0], m[1], -1.9, 12); };
  if (sal >= 0.5 && !dentro) enElAire();
  if (dentro) { const la = t < g - 1 ? suave(t, 4.95, 5.6) : alza(t, g, T1); const p = pica(EL.obreroMaltaIN, 160, 177, -1, t, la); if (t > g) esquirlas(p[0], 168, desde(t, g, T1), 2); }
  // las paladas de tierra que salen del hueco hacia el montón
  for (let k = 0; k < 9; k++) { const f = ((t - 0.6) / 1.15 % 1) * 1.7 - k * 0.03; if (f > 0 && f < 1 && t > 4.9) { const X = lerp(178, 214 + (k * 5) % 14, f), Y = lerp(164, 143 + k % 3, f) - Math.sin(f * Math.PI) * 17; R.rect(RD(X), RD(Y), RD(X) + 1, RD(Y) + (k & 1), hex(['#c8964e', '#8a5a2e', '#f0d090'][k % 3])); } }
  T.maltaDelante(R, t, O);
  if (sal < 0.5) {
    if (sal > 0) enElAire();
    else { const x = RD(lerp(34, 100, va)); sombra(x + 7, 164, 9); const m = R.actor(EL.obreroMaltaIN, x, 164, t, { dir: 1, anda: va > 0 && va < 1, sostiene: [x + 19, 154], sonrisa: t > 3 }).mano; pico(m[0], m[1], -1.15, 13); }
  }
  const vt = tramo(t, 2.4, 6.1), xt = lerp(14, 100, vt), q = T.AT.atom(R, xt, 170, t, { pose: vt < 1 ? 'camina' : t > 6.5 ? 'senala' : 'sostiene', dir: 1, cara: 'sonrisa', habla: t > 6.5 ? 1 : 0 });
  farol(q.mano, t, { encendido: 0.5, halo: false });
};
// ── 2 · el corte: se abre la roca ──
const roto = a(0.7105), T2 = 1.2;
const p2 = (t) => {
  const ro = t < roto ? 0.2 * suave(t, a(0.52), roto - 0.1) : 0.2 + 0.8 * tramo(t, roto, roto + 1.35);
  T.malta(R, t, { encuadre: 'obra', camara: 'cerca', rotura: ro });
  const ya = t >= roto, da = t - roto;
  const at = T.AT.atom(R, lerp(98, 102, tramo(t, roto + 0.5, roto + 1)), 88, t, { pose: ya ? 'brazos' : 'sostiene', dir: 1, cara: ya ? 'sorpresa' : 'normal' });
  if (!ya) farol(at.mano, t, { encendido: 0.6, halo: false }); else T.c_gagIN(R, 91, 88, t, { tipo: 'farol', escala: 0.6, encendido: 0.6, halo: false });
  if (!ya) {
    const p = pica(EL.obreroMaltaIN, 118, 88, 1, t, alza(t, roto, T2)); esquirlas(148, 87, desde(t, roto, T2), 1);
    pica(EL.obreroMalta2IN, 178, 88, -1, t, alza(t, roto - T2 / 2, T2)); esquirlas(163, 87, desde(t, roto - T2 / 2, T2), 2);
  } else {
    const at2 = RD(6 * suave(da, 0.1, 0.45));
    R.actor(EL.obreroMaltaIN, 118 - 0, 88, t, { dir: 1, sorpresa: true, brazos: da < 0.9 });
    const m = R.actor(EL.obreroMalta2IN, 178 + at2, 88, t, { dir: -1, sorpresa: true, sostiene: [178 + at2 - 7, 80] }).mano; pico(m[0], m[1], Math.PI + 1.05, 12, { dir: -1 });
    // el pico se escapa, gira y cae al vacío hasta el montón de cascotes
    const f = cl(da / 0.95), rebota = da > 0.95 && da < 1.25 ? Math.sin((da - 0.95) / 0.3 * Math.PI) * 5 : 0;
    pico(lerp(144, 152, f), lerp(80, 163, f * f) - Math.sin(cl(f * 3) * Math.PI) * 4 - rebota, 0.5 + f * 9.6, 12); if (da > 0.95) esquirlas(156, 164, da - 0.95, 4);
  }
};
// ── 3 · las habitaciones ──
const p3 = (t) => {
  const O = { encuadre: 'hueco' }, ba = suave(t, P3 - 0.4, P3 + 1.7), va = suave(t, P3 + 0.7, P4 - 0.9), xo = lerp(104, 68, va), x2 = lerp(196, 232, va), mira = t > a(0.93);
  T.malta(R, t, { ...O, farol: [xo + 2, 140] });
  const y = lerp(44, 141, ba) + Math.sin(t * 2.2) * (ba < 1 ? 1 : 0.4), giro = Math.sin(t * 2.4) * 0.7, C3 = { tipo: 'cuerda', desde: [153, 25], giro };
  T.c_gagIN(R, 153, y, t, { ...C3, parte: 'detras' });
  const q = T.AT.atom(R, 153, y + 10, t, { pose: mira ? 'brazos' : 'sostiene', dir: Math.floor((t - a(0.93)) * 1.8) % 2 === 0 ? -1 : 1, cara: mira ? 'sorpresa' : 'normal' });
  T.c_gagIN(R, 153, y, t, { ...C3, parte: 'delante' }); farol(q.mano, t);
  const m2 = R.actor(EL.obreroMalta2IN, RD(x2), 165, t, { dir: 1, anda: va > 0 && va < 1, sostiene: [x2 + 19, 150 - 6 * va], sorpresa: va >= 1 }).mano; farol(m2, t, { radio: 40 });
  const m = R.actor(EL.obreroMaltaIN, RD(xo), 164, t, { dir: -1, anda: va > 0 && va < 1, sostiene: [xo - 5, 149 - 6 * va], sorpresa: va >= 1 }).mano; farol(m, t);
  T.maltaDelante(R, t, O);
};
// ── 4 · tres pisos ──
const p4 = (t) => {
  const g = tramo(t, P4 + 0.2, b(0.105)); T.malta(R, t, { encuadre: 'templo', camara: 'cerca', gemelo: g });
  const v = tramo(t, P4, P4 + 1.5), w = tramo(t, P4 + 0.6, P5 - 0.5), sn = t > b(0.045);
  R.actor(EL.neoliticaIN, RD(lerp(232, 182, w)), 80, t, { dir: -1, anda: w > 0 && w < 1, sonrisa: true });
  R.actor(EL.neoliticoIN, 104, 80, t, { dir: sn ? -1 : 1, dedo: t > b(0.02) && t < b(0.1), sonrisa: true, habla: Math.sin(t * 8) > 0 });
  const q = T.AT.atom(R, lerp(28, 56, v), 81, t, { pose: v < 1 ? 'camina' : 'sostiene', dir: 1, cara: v < 1 ? 'normal' : 'sorpresa' }); farol(q.mano, t, { radio: 16 });
};
// ── 5 · sin metal ──
const M5 = b(0.186), F5 = b(0.232), T5 = 0.9;   // enseña el pico («had no metal»); el tallista vuelve a su asta
const p5 = (t) => {
  T.malta(R, t, { encuadre: 'sala', camara: 'cerca' });
  const mira = t > M5 && t < F5, no = t > b(0.205) && t < F5, l1 = t < M5 ? alza(t, P5 + 0.45, T5) : alza(t, F5 + 0.75, T5), l2 = alza(t, P5 + 0.8, 1.1);
  // el tallista: golpea con el asta el pie del pilar; se vuelve, mira el hierro y dice que no con el asta en alto
  const sac = no ? RD(Math.sin(t * 14) * 1.4) : 0;
  const m1 = R.actor(EL.neoliticoIN, 58 + sac, 172, t, { dir: 1, sostiene: mira ? [76, 150] : [78 - 3 * l1, 160 - 9 * l1], sorpresa: mira && !no, sonrisa: t > F5, quieto: true }).mano;
  asta(m1[0], m1[1], mira ? -1.5 + Math.sin(t * 8) * 0.12 : lerp(0.05, -1.7, l1)); if (!mira) esquirlas(90, 160, desde(t, t < M5 ? P5 + 0.45 : F5 + 0.75, T5), 3);
  if (mira && !no) R.icono('?', 61, RD(127 + Math.sin(t * 5)), hex('#ffe08a'), K, 2);
  // la tallista del otro pilar, que sigue la espiral empezada
  const m2 = R.actor(EL.neoliticaIN, 236, 172, t, { dir: -1, quieto: true, sostiene: [230 + 3 * l2, 157 - 9 * l2] }).mano; asta(m2[0], m2[1], Math.PI - lerp(0.1, -1.6, l2), -1); esquirlas(218, 156, desde(t, P5 + 0.8, 1.1), 5);
  const ale = suave(t, M5 - 0.3, M5), baja = suave(t, F5, F5 + 0.5), v = tramo(t, P5, P5 + 0.8);
  const q = T.AT.atom(R, lerp(142, 116, v), 174, t, { pose: v < 1 ? 'camina' : ale > 0.5 && baja < 0.5 ? 'senala' : 'sostiene', dir: -1, cara: t > F5 ? 'sorpresa' : 'sonrisa' }), an = lerp(-2.5, -2.2, ale) - 1.35 * baja;
  pico(q.mano[0], q.mano[1], an, 13, { dir: -1 });
  if (mira) { const X = q.mano[0] + Math.cos(an) * 13 - 3, Y = q.mano[1] + Math.sin(an) * 13 - 3, d = 2 + Math.floor(t * 8) % 3; for (let k = -d; k <= d; k++) { pon(X + k, Y, hex('#ffffff')); pon(X, Y + k, hex('#ffffff')); } }
};
// ── 6 · como el templo de arriba ──
// la maqueta de piedra del templo que lleva el tallista: (x, y) el centro de la base
const maqueta = (x, y, u) => {
  x = RD(x); y = RD(y); const P = [hex('#8a6038'), hex('#c8a060'), hex('#ecd090'), hex('#fff4cc')];
  R.rect(x - 14, y - 17, x + 14, y + 1, K); R.rect(x - 11, y - 19, x + 11, y - 17, K); R.rect(x - 10, y - 18, x + 10, y - 17, P[2]);
  R.rect(x - 13, y - 16, x + 13, y - 13, P[2]); R.rect(x - 13, y - 16, x + 13, y - 16, P[3]); R.rect(x - 13, y - 13, x + 13, y - 13, P[0]);
  for (const [i, w] of [[-13, 3], [-9, 3], [6, 3], [10, 3]]) { R.rect(x + i, y - 12, x + i + w, y - 1, P[1]); R.rect(x + i, y - 12, x + i, y - 1, P[3]); R.rect(x + i + w, y - 12, x + i + w, y - 1, P[0]); }
  R.rect(x - 5, y - 12, x + 5, y - 1, P[1]); R.rect(x - 5, y - 11, x + 5, y - 9, P[3]); R.rect(x - 2, y - 8, x + 2, y - 1, K); R.rect(x - 13, y, x + 13, y, P[0]);
  if (u > 0) traza([[x - 6, y - 1], [x - 6, y - 12], [x + 6, y - 12], [x + 6, y - 1]], u, 2, '#ffffff');
};
// un trazo de luz que recorre los puntos hasta u
const traza = (pts, u, g = 2, col = '#fffbe0', fil = '#ff8a20') => {
  let L = 0; const S = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = S.reduce((p, q) => p + q, 0);
  S.forEach((s, i) => { for (let k = 0; k <= s; k++) { if (L + k > u * tot) return; const f = k / s, X = lerp(pts[i][0], pts[i + 1][0], f), Y = lerp(pts[i][1], pts[i + 1][1], f), cab = u < 1 && u * tot - L - k < 5; for (let p = 0; p < g; p++) for (let q = 0; q < g; q++) pon(X + p, Y + q, hex(cab ? '#ffffff' : col)); if (g > 1) for (const [p, q] of [[-1, 0], [2, 0], [0, -1], [0, 2]]) pon(X + p, Y + q, hex(fil), 0.8); } L += s; });
};
const L6 = b(0.352);
const p6 = (t) => {
  const O = { encuadre: 'templo' }; T.malta(R, t, O);
  const u = tramo(t, L6, L6 + 1.1), v = tramo(t, P6, P6 + 0.9), alto = suave(t, P6 + 0.9, L6 - 0.1), baja = suave(t, b(0.425), b(0.45));
  if (u > 0) { const late = u < 1 ? 1 : 0.75 + 0.25 * Math.sin(t * 7); traza([[97, 141], [97, 75], [162, 75], [162, 141]], u, 2); for (let y = 78; y < 139; y++) for (let x = 100; x < 161; x += 2) if (((x >> 1) + y) % 3 === 0) pon(x, y, hex('#ffe890'), 0.16 * u * late); }
  const x = RD(lerp(214, 190, v)), h = [x - 5, 171 - 3 * alto + 2 * baja]; sombra(x + 7, 177, 9);
  const m = R.actor(EL.neoliticoIN, x, 177, t, { dir: -1, anda: v < 1, sostiene: h, sonrisa: t > L6, habla: t > b(0.425) && Math.sin(t * 9) > 0 }).mano;
  maqueta(m[0] - 10, m[1] + 1, u); const D = hex('#c08a5e'); R.rect(m[0] - 1, m[1] - 1, m[0] + 1, m[1] + 1, K); R.pset(m[0], m[1], D);
  const w = tramo(t, P6 + 0.3, P6 + 1.6), q = T.AT.atom(R, lerp(268, 226, w), 176, t, { pose: w < 1 ? 'camina' : t > L6 + 0.6 && t < b(0.44) ? 'senala' : 'quieto', dir: -1, cara: t > L6 + 0.4 ? 'sorpresa' : 'sonrisa' });
  T.maltaDelante(R, t, O);
};
// ── 7 · los que descansan ──
const lampara = (x, y, t, u, s = 1) => {   // un cuenquito de piedra con su llama (u: cuánto ha prendido)
  if (u <= 0) return; const P = [hex('#7a5a40'), hex('#b88a5a'), hex('#ecc890')], w = s > 0.8 ? 4 : 3;
  for (let i = -8; i <= 8; i++) for (let j = -2; j <= 3; j++) { const d = 1 - Math.hypot(i / 9, j / 3.4); if (d > 0) pon(x + i, y + j, hex('#ffc050'), 0.4 * d * u); }
  R.rect(x - w, y - 3, x + w, y - 1, hex('#3a2218')); R.rect(x - w + 1, y - 1, x + w - 1, y, hex('#3a2218')); R.rect(x - w + 1, y - 2, x + w - 1, y - 2, P[2]); R.rect(x - w + 2, y - 1, x + w - 2, y - 1, P[0]); pon(x + w - 1, y - 2, P[1]);
  T.a_llama(R, x, y - 3, t + x, 0.62 * s * u, { chispas: false });
};
const ramo = (x, y, k = 0, s = 1) => {   // un ramito de flores silvestres
  const F = [['#f4e4f0', '#e87a9a'], ['#ffe070', '#f0a030'], ['#ffffff', '#f0c040'], ['#f07a5a', '#ffd070']];
  for (let i = 0; i < 5; i++) { const X = x + (i - 2) * 2.6 * s, Y = y - 7 - ((i * 3 + k) % 4), f = F[(i + k) % 4]; for (let j = 0; j <= 8; j++) pon(lerp(x, X, j / 8), lerp(y, Y, j / 8), hex(j % 3 ? '#5a8a3a' : '#3a6a2a')); for (const [p, q] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { pon(X + p * 2, Y + q * 2, K, 0.6); pon(X + p, Y + q, hex(f[0])); } pon(X, Y, hex(f[1])); }
  R.rect(RD(x) - 1, RD(y) - 2, RD(x) + 1, RD(y) - 1, hex('#c8a060'));
};
const cesta = (x, y) => { x = RD(x); y = RD(y); R.rect(x - 7, y - 7, x + 7, y, K); for (let j = -6; j < 0; j++) for (let i = -6; i <= 6; i++) R.pset(x + i, y + j, hex((i + j * 2) & 2 ? '#d8a860' : '#a87838')); R.rect(x - 7, y - 7, x + 7, y - 7, hex('#ecc890')); for (const [i, cc] of [[-4, '#d84a3a'], [0, '#f0b040'], [4, '#d84a3a'], [-2, '#8aa84a'], [2, '#8aa84a']]) { R.rect(x + i - 2, y - 11, x + i + 2, y - 8, K); R.rect(x + i - 1, y - 10, x + i + 1, y - 8, hex(cc)); R.pset(x + i - 1, y - 10, hex('#ffe8c0')); } };
// las lucecitas: tres filas en perspectiva; prenden desde el centro hacia los lados
const LUCES = []; [[152, 13, 0.75], [160, 15, 0.9], [170, 18, 1.05]].forEach(([y, d, s], j) => { for (let i = -9; i <= 9; i++) { const x = 160 + (i + (j % 2) / 2) * d; if (x > 34 && x < 290) LUCES.push([RD(x), y + ((i * i * 3 + j) % 3) - 1, s, Math.abs(x - 160) / 130 * 0.75 + j * 0.13]); } });
const p7 = (t) => {
  const O = { encuadre: 'sala' }; T.malta(R, t, { ...O, gente: 0 });
  const i0 = b(0.6), i1 = b(0.685), u = tramo(t, i0, i1), xs = [];
  const flo = tramo(t, P7, P7 + 2), ces = tramo(t, P7 + 0.2, P7 + 2.4), lam = tramo(t, P7 + 0.4, P7 + 2.7);
  const A = { x: RD(lerp(-14, 92, ces)), y: 166 }, B = { x: RD(lerp(322, 212, flo)), y: 166 }, Z = { x: RD(lerp(280, 252, lam)), y: 158 };
  const libre = (x, y) => [A, B, Z].every((q) => Math.abs(x - q.x - 7) > 13 || y > q.y + 3) && Math.abs(x - 153) > 12;
  // detrás de la gente, las dos primeras filas; delante, la última
  const pon7 = (f) => { for (const [x, y, s, r] of LUCES) if (f(y) && libre(x, y)) lampara(x, y, t, cl((u * 1.35 - r) / 0.3), s); };
  pon7((y) => y < 158);
  for (const [x, k] of [[72, 1], [246, 2], [108, 3], [206, 0]]) ramo(x, 151, k);
  // la mayor, con su lámpara; la joven, con flores; él, con la cesta: llegan, lo dejan y se quedan
  const mz = R.actor(EL.neolitica2IN, Z.x, Z.y, t, { dir: -1, anda: lam > 0 && lam < 1, sostiene: [Z.x - 5, Z.y - 13], sonrisa: true }).mano; lampara(mz[0] - 2, mz[1] + 1, t, 1);
  pon7((y) => y >= 158 && y < 166);
  sombra(A.x + 7, A.y, 9); sombra(B.x + 7, B.y, 9);
  const dA = suave(t, P7 + 2.4, P7 + 2.9), dB = suave(t, P7 + 2.1, P7 + 2.7);
  const ma = R.actor(EL.neoliticoIN, A.x, A.y, t, { dir: 1, anda: ces < 1, sostiene: dA < 1 ? [A.x + 19, A.y - 7 + 4 * dA] : false }).mano; cesta(dA < 1 ? ma[0] + 5 : A.x + 25, dA < 1 ? ma[1] + 3 + 2 * dA : A.y + 3);
  const mb = R.actor(EL.neoliticaIN, B.x, B.y, t, { dir: -1, anda: flo < 1, sostiene: dB < 1 ? [B.x - 5, B.y - 9 + 5 * dB] : false }).mano; ramo(dB < 1 ? mb[0] - 1 : B.x - 8, dB < 1 ? mb[1] + 1 : B.y + 2, 1, 1.2);
  // Atom, que apaga el paso y mira cómo se enciende la sala
  const v = tramo(t, P7 + 0.3, P7 + 1.8); T.AT.atom(R, lerp(122, 153, v), lerp(164, 171, v), t, { pose: v < 1 ? 'camina' : u > 0.55 ? 'brazos' : 'quieto', dir: Math.floor(t * 0.9) % 2 ? 1 : -1, cara: u > 0.3 ? 'sorpresa' : 'normal' });
  pon7((y) => y >= 166);
  T.maltaDelante(R, t, O);
};
// ── 8 · la figurita ──
const p8 = (t) => {
  const O = { encuadre: 'dormida' }, v = tramo(t, P8, P8 + 1.3), al = suave(t, P8 + 1.2, P8 + 1.8), x = lerp(84, 134, v);
  T.malta(R, t, { ...O, luz: 0.2 + 0.8 * al, farol: [x + 9 + 12 * tramo(t, b(0.785), b(0.812)), 146 - 14 * al] });
  const w = tramo(t, P8 + 0.5, P8 + 1.7), m = R.actor(EL.obreroMaltaIN, RD(lerp(38, 72, w)), 163, t, { dir: 1, anda: w > 0 && w < 1, sostiene: true, sorpresa: t > P8 + 1.9 && t < b(0.8), sonrisa: t >= b(0.8), habla: t > b(0.8) && Math.sin(t * 9) > 0 }).mano; farol(m, t, { radio: 16 });
  const cer = tramo(t, b(0.785), b(0.812)), xa = x + 12 * cer; sombra(xa, 164, 7);   // «that fits in your hand»: se acerca a medirla
  const q = T.AT.atom(R, xa, 164, t, { pose: v < 1 || (cer > 0 && cer < 1) ? 'camina' : 'saluda', dir: 1, cara: t > b(0.8) ? 'sonrisa' : t > P8 + 1.7 ? 'sorpresa' : 'normal' });
  farol(v < 1 || (cer > 0 && cer < 1) ? q.mano : [xa + 7, q.centro[1] - 5], t, { radio: 34 });
  if (al >= 1) { const r = (t - P8 - 1.8) * 1.1; for (const [i, j, f] of [[154, 88, 0], [187, 86, 0.4], [171, 82, 0.8]]) { const d = RD(3.4 * Math.sin(cl((r + f) % 1.3) * Math.PI)); for (let k = -d; k <= d; k++) { pon(i + k, j, hex('#fff0b0')); pon(i, j + k, hex('#fff0b0')); } } }
  T.maltaDelante(R, t, O);
};
// ── 9 · la siesta ──
const B9 = b(0.915), T9 = b(0.967);   // bosteza («as peaceful as someone»); se tapa la boca («a nap»)
const p9 = (t) => {
  T.malta(R, t, { encuadre: 'dormida', camara: 'cerca' });
  const v = tramo(t, P9, P9 + 0.9), pt = tramo(t, T9 + 0.6, P10 - 0.15), x = lerp(290, 246, v) + 12 * pt, boz = t > B9 && t < T9, tapa = t >= T9, sue = t > B9 - 0.8 && t < B9;
  T.c_gagIN(R, 290, 143, t, { tipo: 'farol', escala: 1.3, radio: 20 }); sombra(x, 143, 14);
  const est = boz ? Math.sin(tramo(t, B9, T9) * Math.PI) : 0;
  const q = T.AT.atom(R, x, 143 - 0, t, { s: 2, dir: -1, pose: v < 1 || pt > 0 ? 'camina' : est > 0.25 ? 'brazos' : 'quieto', cara: tapa ? 'sorpresa' : 'sonrisa' }), [cx, cy] = q.centro, px = (i, j, w, h2, col) => R.rect(RD(cx + i * 2), RD(cy + j * 2), RD(cx + (i + w) * 2 - 1), RD(cy + (j + h2) * 2 - 1), col), A1 = hex('#ffc933');
  if (boz || sue) {   // los ojos se cierran y la boca se abre, grande y redonda
    const P = R.pget(RD(cx), RD(cy - 6)); px(-4, -2, 7, 4, P); const ab = RD(est * 3), ce = boz || Math.sin(t * 5) > -0.2;
    if (ce) { px(-3, 0, 2, 1, K); px(0, 0, 2, 1, K); } else { px(-3, -1, 1, 2, K); px(0, -1, 1, 2, K); }
    if (ab > 0) { px(-3, 1, 4, ab + 1, K); px(-2, 2, 2, ab, hex('#8a2030')); } else px(-2, 2, 2, 1, K);
  }
  if (tapa) { const gx = RD(cx - 2), gy = RD(cy + 5); for (let k = 0; k <= 4; k++) { R.rect(RD(cx - 9 + k), RD(cy + 11 - k), RD(cx - 6 + k), RD(cy + 14 - k), K); R.rect(RD(cx - 8 + k), RD(cy + 12 - k), RD(cx - 7 + k), RD(cy + 13 - k), hex('#f4e6c8')); } R.rect(gx - 6, gy - 2, gx + 5, gy + 5, K); R.rect(gx - 5, gy - 1, gx + 4, gy + 4, hex('#ffffff')); for (const i of [-2, 1]) R.rect(gx + i, gy + 1, gx + i, gy + 4, hex('#c8ccd8')); }
};
// ── 10 · la voz ──
const C10 = c(0.085);
const p10 = (t) => {
  const O = { encuadre: 'espirales' }, on = 0.13 * suave(t, C10, C10 + 0.4) + 0.87 * suave(t, C10 + 0.5, c(0.245)) ** 1.3; T.malta(R, t, { ...O, onda: on });
  frentes(t, C10, { solo: true, x: 92, y: 142, v: 92, L: 62, suma: 0, f: 0.75, pie: 146 });
  const canta = t > C10, llega = (x) => (t - C10) * 92 > Math.abs(x - 92) + 12;
  const e = tramo(t, P10, P10 + 1.7), x1 = RD(lerp(262, 198, e)), x2 = RD(lerp(292, 228, e));
  R.actor(EL.neoliticoIN, x1, 160, t, { dir: -1, anda: e < 1, sorpresa: llega(200), brazos: llega(200) && t > c(0.2) });
  R.actor(EL.neoliticaIN, x2, 163, t, { dir: -1, anda: e < 1, sonrisa: llega(228), dedo: llega(228) && t > c(0.175) });
  const v = tramo(t, P10 + 0.1, P10 + 1.3), xc = RD(lerp(116, 90, v));
  sombra(xc + 7, 162, 9); R.actor(EL.neolitica2IN, xc, 162, t, { dir: -1, anda: v < 1, habla: canta && (t * 1.1) % 1 < 0.86, brazos: canta && t > c(0.17) });
  const dir = t < c(0.19) ? -1 : Math.floor((t - c(0.19)) * 1.7) % 2 ? -1 : 1; T.AT.atom(R, 150, 170, t, { pose: t < C10 ? 'quieto' : llega(150) ? 'brazos' : 'piensa', dir, cara: llega(150) ? 'sorpresa' : 'normal' });
  // el polvillo que la voz suelta del techo
  if (on > 0.4) for (let k = 0; k < 26; k++) { const f = (t * (0.35 + (k % 5) * 0.05) + k * 0.37) % 1; pon(30 + (k * 73) % 236 + Math.sin(f * 9 + k) * 1.5, 66 + f * 74, hex('#ffe8b0'), 0.8 * (1 - f)); }
  T.maltaDelante(R, t, O);
};
// ── 11 · la ducha ──
const SIN = ['cerebro', 'reloj', 'cesta', 'lupa'];
const p11 = (t) => {
  T.estudio(R, t, { sin: SIN }); T.c_tierra(R, 214, 134, t, { pisos: 2 + tramo(t, P11 + 0.1, P11 + 1.6) });
  const D = { tipo: 'ducha', escala: 1.5, ondas: tramo(t, P11 + 0.5, c(0.36)), cortina: lerp(30, 13, suave(t, P11 + 0.05, P11 + 0.8)) }, g = T.c_gagIN(R, 112, 160, t, { ...D, parte: 'detras' });
  const alto = Math.floor(t * 1.6) % 2; T.AT.atom(R, g.atom[0] + Math.sin(t * 5) * 1.6, g.atom[1], t, { s: 1.4, habla: 1, dir: alto ? 1 : -1, pose: 'brazos', cara: 'sonrisa' }); T.c_gagIN(R, 112, 160, t, { ...D, parte: 'delante' });
  T.estudioDelante(R, t, { sin: SIN });
};
// ── 12 · las ondas vuelven y se suman ──
// los frentes de la voz, uno detrás de otro: de quien canta (oro), los que devuelven las paredes y el techo (naranja) y,
// donde coinciden, la suma (blanco). Cada rebote es el círculo de la fuente reflejada en la pared: por eso «vuelve»
const frentes = (t, t0, o) => {
  const { x, y, xi, xd, yt, v, L, suma, f = 1 } = o, r0 = v * (t - t0), F = o.solo ? [[x, y]] : [[x, y], [2 * xi - x, y], [2 * xd - x, y], [x, 2 * yt - y]], or = hex('#ffe070'), na = hex('#ff9040'), bl = hex('#ffffff'); if (r0 <= 0) return;
  for (let j = 0; j < (o.pie ?? 160); j++) for (let i = 0; i < 320; i++) {
    let dir = 0, n = 0, g = 0; for (let k = 0; k < F.length; k++) { const d = Math.hypot(i - F[k][0], j - F[k][1]); if (d > r0) continue; const q = (((r0 - d) % L) + L) % L, m = Math.min(q, L - q), w = 2.1 + suma * 1.7; if (d > 12 && m < w) { n++; g += 1 - m / w; if (k === 0) dir = 1; } }
    if (!n) continue; const z = cl(Math.max((272 - i) / 34, (j - 40) / 30)) * (i < 172 ? cl(0.35 + (j - 14) / 20) : 1); if (z <= 0) continue;   // el rincón de Atom y la barra del año, tranquilos
    if (n > 1) pon(i, j, bl, z * cl(0.45 + g * 0.35 + suma * 0.2)); else pon(i, j, dir ? or : na, z * f * (0.3 + 0.45 * g));
  }
};
const S12 = c(0.6);
const p12 = (t) => {
  const s = suave(t, S12, c(0.665)), late = 0.5 + 0.5 * Math.sin(t * 6);
  T.malta(R, t, { encuadre: 'espirales', camara: 'cerca', onda: 0.12 + 0.5 * suave(t, c(0.5), S12) + 0.38 * s });
  frentes(t, P12 - 0.35, { x: 160, y: 150, xi: 4, xd: 315, yt: 4, v: 104, L: 78, suma: s * (0.6 + 0.4 * late), f: 1 });
  R.actor(EL.neoliticaIN, 92, 172, t, { dir: t > c(0.5) && t < S12 ? -1 : 1, sorpresa: t > c(0.47), brazos: t > c(0.65) });
  sombra(160, 172, 9); R.actor(EL.neolitica2IN, 153, 172, t, { dir: 1, habla: (t * 1.1) % 1 < 0.86, brazos: t > c(0.52) });
  const q = T.AT.atom(R, 236, 172, t, { pose: t > c(0.645) ? 'brazos' : t > c(0.455) ? 'senala' : 'quieto', dir: t > c(0.455) && t < c(0.55) ? 1 : -1, cara: t > c(0.455) ? 'sorpresa' : 'normal' });
};
// ── 13 · a oscuras ──
const X13 = c(0.822), V13 = c(0.856);
const p13 = (t) => {
  const O = { encuadre: 'hueco', camara: 'cerca' }, luz = t < X13, dt = t - V13; T.malta(R, t, { ...O, farol: luz ? [148, 152] : null });
  // la voz: primero del fondo, luego de un lado y del otro, y otra vez del fondo; allí, una lucecita
  const eco = (cx, cy, t0, r1, col = '#ffc870') => { const d = t - t0; if (d < 0 || d > 2.6) return; for (let n = 0; n < 3; n++) { const r = (d - n * 0.38) * r1; if (r <= 3) continue; const f = cl(1 - r / 150) * cl((2.6 - d) / 0.6) * 0.62; for (let k = 0; k < r * 7; k++) { const g = k / (r * 7) * Math.PI * 2, X = cx + Math.cos(g) * r, Y = cy + Math.sin(g) * r * 0.9; if (Y > 160 || Y < 22 || (X > 268 && Y < 50)) continue; pon(X, Y, hex(col), f); pon(X + 1, Y, hex(col), f * 0.6); } } };
  eco(180, 97, V13, 46); eco(2, 104, V13 + 1, 60, '#ffb060'); eco(318, 104, V13 + 1.75, 60, '#ffb060'); eco(180, 97, V13 + 2.5, 52);
  const lu = suave(t, c(0.93), c(0.985)); if (lu > 0) {   // al fondo del todo, alguien con una lucecita
    const fx = 184 - 3 * lu, r = 5 + 7 * lu + Math.sin(t * 9) * 0.7; for (let j = -13; j <= 13; j++) for (let i = -13; i <= 13; i++) { const d = 1 - Math.hypot(i, j) / r; if (d > 0) pon(fx + i, 98 + j, hex('#ffb850'), d * 0.85 * lu); }
    for (let j = 0; j < 9; j++) for (let i = 0; i < (j < 3 ? 3 : 4); i++) pon(fx + 3 + i, 95 + j, hex(j < 3 ? '#4a2a1c' : '#8a5030'), lu); pon(fx, 98, hex('#fff8dc'), lu); pon(fx, 97, hex('#ffe898'), lu); pon(fx + 1, 98, hex('#fff8dc'), lu); pon(fx + 2, 99, hex('#c08050'), lu);
  }
  const dir = luz ? 1 : dt < 1.1 ? 1 : dt < 1.85 ? -1 : 1, asus = !luz && dt > 0.2;
  const X0 = RD(140 + 9 * tramo(t, V13 + 1, V13 + 1.4) + 11 * tramo(t, c(0.955), c(0.985)));
  if (!luz) for (let j = -18; j <= 12; j++) for (let i = -20; i <= 20; i++) { const d = 1 - Math.hypot(i / 20, j / 18); if (d > 0 && ((i + j) & 1)) pon(X0 + i, 160 + j, hex('#ffd870'), d * 0.3); }
  const s1 = tramo(t, V13 + 1, V13 + 1.4), s2 = tramo(t, c(0.955), c(0.985)), X = 140 + 9 * s1 + 11 * s2, and = (s1 > 0 && s1 < 1) || (s2 > 0 && s2 < 1);   // se aparta de un lado, y al ver la luz va hacia ella
  const q = T.AT.atom(R, X, 170, t, { pose: and ? 'camina' : luz && t > P13 + 0.5 && t < c(0.8) ? 'piensa' : 'sostiene', dir, cara: asus ? 'sorpresa' : 'normal' });
  if (luz && t > P13 + 0.5 && t < c(0.8)) T.c_gagIN(R, 153, 170, t, { tipo: 'farol', escala: 0.8 }); else if (luz) farol(q.mano, t); else { farol(q.mano, t, { encendido: 0 }); const h = t - X13; if (h < 1.6) for (let k = 0; k < 14; k++) pon(q.mano[0] + Math.sin(k * 0.5 - t * 3) * (0.6 + k * 0.12), q.mano[1] + 2 - k - h * 4, hex('#d8d0d0'), 0.6 * (1 - k / 14) * (1 - h / 1.6)); }
  if (luz && t > P13 + 0.5 && t < c(0.8)) R.icono('?', 136, RD(134 + Math.sin(t * 4)), hex('#ffe08a'), K, 2);
  T.maltaDelante(R, t, O);
};
const año = (t) => t < P4 ? 1902 : t < P8 ? -3000 : t < P10 ? 1905 : t < P11 ? -3000 : t < P12 ? null : -3000;
const efectos = [[1.9, 'toc'], [2.6, 'pajaros'], [4.95, 'golpecito'], [5.95, 'toc'], [7.1, 'toc'],
  [roto - 3 * T2, 'toc'], [roto - 2 * T2, 'toc'], [roto - T2, 'toc'], [roto, 'boom'], [roto + 0.95, 'cerrojo'], [P3 + 0.9, 'pasos'],
  [P4 + 0.9, 'tic'], [P4 + 1.7, 'tic'], [P4 + 2.6, 'tic'], [P5 + 0.45, 'toc'], [M5, 'brillo'], [F5 + 0.75, 'toc'], [F5 + 0.75 + T5, 'toc'],
  [P6 + 0.2, 'ola'], [L6, 'brillo'], [P7 + 0.3, 'pasos'], [b(0.61), 'brillo'], [P8 + 0.2, 'pasos'], [T9, 'pop'],
  [C10, 'zumbido'], [c(0.18), 'zumbido'], [P11 + 0.1, 'lluvia'], [P12 + 0.1, 'zumbido'], [c(0.655), 'zumbido'], [X13, 'vapor'], [V13, 'zumbido']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { cartela: '1902', efectos, año });
''')
