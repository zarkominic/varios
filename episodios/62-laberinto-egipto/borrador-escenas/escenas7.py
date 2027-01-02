E = {}

COMUN = r'''
const K = T.C.k, ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q));
// la curva de un valor por sus puntos [[t, v], …]: kf, con entrada y salida suaves; kl, en línea recta; seMueve: si cambia ahora
const curva = (t, P, f) => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f((t - P[i - 1][0]) / Math.max(1e-6, P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
const kf = (t, P) => curva(t, P, suave), kl = (t, P) => curva(t, P, (u) => u), seMueve = (t, P) => Math.abs(kl(t + 0.04, P) - kl(t - 0.04, P)) > 0.25;
// la sombra de contacto, pegada a los pies: (x, y), el centro y el suelo
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.36)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { if (o.sombra !== false) sombra(x, y, 8, o.salto ?? 0); return T.AT.atom(R, x, y - (o.salto ?? 0), t, o); };
// un salto corto que empieza en t0
const brinco = (t, t0, alto = 5, d = 0.34) => { const u = (t - t0) / d; return u > 0 && u < 1 ? ri(Math.sin(u * Math.PI) * alto) : 0; };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.7, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); R.pset(X, Y, C2[i % C2.length]); if (i % 3 === 0) R.pset(X + 1, Y, C2[i % C2.length]); } };
// una nube de polvo tramada, de radio r y fuerza f
const polvo = (x, y, r, f, c) => { if (f <= 0) return; for (let j = -ri(r * 0.75); j <= r * 0.75; j++) for (let i = -ri(r); i <= r; i++) { const X = ri(x) + i, Y = ri(y) + j, d = Math.hypot(i, j * 1.35) / r; if (d < 1 && by(X, Y) < (1 - d * 0.6) * f) R.pset(X, Y, mz(R.pget(X, Y), c, 0.6)); } };
// las rayitas de un golpe de nudillos en (x, y), hacia d
const rayas = (x, y, t, t0, d = 1, c = 0xffffffff) => { const u = (t - t0) / 0.24; if (u < 0 || u > 1) return; for (const a of [-0.9, 0, 0.9]) for (let q = 3 + ri(u * 2); q < 6 + ri(u * 3); q++) R.pset(ri(x + Math.cos(a) * q * d), ri(y + Math.sin(a) * q), c); };
// un símbolo ('?' o '!') que sale encima de una cabeza, con su contorno: brota, se mece y se va; x, el centro; y, su borde de abajo
const SIGNOS = { '?': ['..#####..', '.#######.', '###...###', '##.....##', '......###', '....####.', '...###...', '...###...', '.........', '...###...', '...###...'], '!': ['####', '####', '####', '####', '####', '.##.', '.##.', '....', '....', '####', '####'] };
const signo = (s, x, y, t, t0, t1, c) => { if (t < t0 || t > t1) return; const u = clamp((t - t0) / 0.18), al = ri((1 - u) * 5 - Math.sin(u * Math.PI) * 3 + Math.sin(t * 5) * 0.8), G = SIGNOS[s], X = ri(x - G[0].length / 2), Y = ri(y) - G.length + al, f = c ?? H('#fff0b8')[0], ve = (i, j) => G[j]?.[i] === '#'; for (let j = -1; j <= G.length; j++) for (let i = -1; i <= G[0].length; i++) { if (ve(i, j)) R.pset(X + i, Y + j, j > G.length / 2 ? mz(f, H('#e08a3a')[0], 0.25) : f); else if ([[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a2, b2]) => ve(i + a2, j + b2))) R.pset(X + i, Y + j, K); } };
'''

E['lb-tunel'] = ('El túnel', r'''// LB-TUNEL (frases 15 y 16), 1888 y 1889, sin cartela. Once planos:
//  1. (ladera) Petrie llega, sube por la escalera y busca en la grieta; Atom llama con los nudillos en los ladrillos y pega la oreja;
//  2. (ladera, cerca) «on one side and then on another»: saca un ladrillo, se asoma al hueco y sale un lagarto; Atom, con la lupa;
//  3. (boca) «he had a tunnel dug»: la cadena de ladrillos, de mano en mano hasta Atom, que los echa al montón; Petrie marca la línea
//     con un cordel tenso, derecho hacia el centro;
//  4. (túnel) «as soon as they took one out»: el obrero enseña el ladrillo tan contento y la arena se viene abajo;
//  5. (túnel, de frente) «only room for one man»: Petrie gatea con la tabla a cuestas, la sube al techo con la espalda y sigue;
//  6. (boca, cerca) GAG 5: Atom sujeta el techo; un hilito, y luego toda la arena; queda el sombrero;
//  7. (corte, cerca) «two seasons»: el túnel avanza, pasan días y noches, Petrie se va con la maleta y vuelve, y se enciende la cámara;
//  8. (hueco) «his shoulders wouldn't fit»: llega gateando, saca la cabeza y los brazos, topa con los hombros, empuja dos
//     veces, llueve polvo sobre el agua y se queda atorado;
//  9. (bajada) el muchacho baja con la vela y la luz va descubriendo la cámara; Petrie le alumbra tumbado arriba;
// 10. (sarcófagos) «two sarcophagi, open and empty»: del pequeño salta una rana; se vuelve y alumbra el grande; un cuenco que
//     flota choca con la tapa donde pisa;
// 11. (hueco, cerca) Petrie deja de mirar por el agujero y apoya la frente en la viga; Atom, todavía lleno de arena, le da palmaditas y suelta polvo.''', COMUN + r'''
const a = (f) => en('tunel', f), b = (f) => en('vela', f);
const ARENA = H('#f9e4b6', '#efd098', '#cfa568', '#b88c56'), POLVO = H('#e2bd80')[0];
// «Petrie looked», «he had a tunnel dug», «and as soon as», «There was only room», «went in», «It took him», «and it turned out», «So they sent a boy», «saw two sarcophagi», «because the robbers»
const P2 = a(0.225), P3 = a(0.3643), P4 = a(0.5503), P5 = a(0.7227), P6 = a(0.8764), P7 = b(-0.003), P8 = b(0.154), P9 = b(0.3479), P10 = b(0.6417), P11 = b(0.8527);
// la gente de Petrie: las dos fichas del reparto y dos variantes de ropa
const OBREROS = [[EL.obrero1LB], [EL.obrero2LB], [EL.obrero1LB, { A: H('#e0705a')[0], a: H('#a8483a')[0], Q: H('#e0705a')[0], C: H('#e8dcc0')[0], c: H('#b8a884')[0], G: H('#e8dcc0')[0], B: H('#e8dcc0')[0], b: H('#b8a884')[0] }], [EL.obrero2LB, { A: H('#f2eee2')[0], a: H('#c8c0b0')[0], Q: H('#f2eee2')[0], C: H('#5a8a5a')[0], c: H('#3e6440')[0], G: H('#5a8a5a')[0], B: H('#5a8a5a')[0], b: H('#3e6440')[0] }]];
const obrero = (k, x, y, t, o = {}) => act(OBREROS[k][0], x, y, t, { ...o, pal: OBREROS[k][1] });

// ── 1 ── Petrie llega, sube por la escalera y busca en la grieta; Atom llama con los nudillos y pega la oreja
const TOCA1 = [a(0.018), a(0.026), a(0.0339)], TOCA2 = [a(0.101), a(0.1089)];
const p1 = (t) => {
  const o = { encuadre: 'ladera', camara: 'general' }; T.piramide(R, t, o);
  // Petrie: por el suelo y luego peldaño a peldaño
  const X = [[0, 10], [a(0.0505), 104]], s = tramo(t, a(0.0559), a(0.1172)), pel = Math.floor(s * 11) / 11, sube = s > 0;
  const px = sube ? lerp(113, 128, pel) : kl(t, X), py = sube ? lerp(163, 118, pel) : 166, arriba = s >= 1, no = t > a(0.1659) && t < a(0.1984);
  if (!sube) act(EL.petrieLB, px, py, t, { dir: 1, anda: seMueve(t, X) });
  else act(EL.petrieLB, px, py, t, { dir: no ? (Math.floor((t - a(0.1659)) / 0.22) % 2 ? 1 : -1) : 1, sombra: false, anda: !arriba, quieto: arriba, sostiene: t < a(0.1659) ? [ri(px) + 24, ri(py) - 20 + (arriba ? ri(Math.sin(t * 9) * 2) : pel * 11 % 2 ? -3 : 2)] : null, dedo: t > a(0.1984), triste: t > a(0.1659), habla: arriba && t < a(0.1479) && Math.sin(t * 9) > 0 });
  if (arriba && t < a(0.1659)) salta(149, 98, t, a(0.1226) + Math.floor((t - a(0.1226)) / 0.42) * 0.42, 9, ARENA, Math.floor(t / 0.42), { alto: 6, ancho: 18, dura: 0.6 });
  signo('?', px + 6, py - 32, t, a(0.1262), a(0.1875));
  // Atom, entre el montón y el burro: toc, toc, toc; escucha; toc, toc; nada
  const q = [...TOCA1, ...TOCA2], da = q.some((e) => t > e - 0.09 && t < e + 0.03), oye = (t > a(0.0451) && t < a(0.092)) || (t > a(0.119) && t < a(0.1587)), nada = t > a(0.1587);
  const m = atom(oye ? 211 : 214, 165, t, { dir: -1, pose: nada ? (t < a(0.1911) ? 'brazos' : 'piensa') : oye ? 'piensa' : da ? 'senala' : 'saluda', cara: nada ? 'triste' : oye ? 'normal' : 'sonrisa' });
  for (const e of q) rayas(m.mano[0] - 1, m.mano[1], t, e, -1, ARENA[0]);
  // el obrero que espera junto al burro, con el cesto al hombro
  const Y = [[a(0.0757), 322], [a(0.1515), 268]]; const w = obrero(1, kl(t, Y), 168, t, { dir: -1, anda: seMueve(t, Y), habla: t > a(0.1695) && Math.sin(t * 8) > 0, sostiene: true }); T.h_ladrillo(R, w.mano[0], w.mano[1] + 2, { w: 14, a: 6, k: 4 });
};

// ── 2 ── saca un ladrillo, lo deja, se asoma al hueco y sale el lagarto; abajo, Atom mira con la lupa las otras grietas
const p2 = (t) => {
  const saca = kf(t, [[P2, 0.04], [a(0.2597), 0.4], [a(0.2777), 0.7], [a(0.2975), 1]]), lag = kl(t, [[a(0.3047), 0], [a(0.3156), 0.35], [a(0.3588), 1]]);
  const o = { encuadre: 'ladera', camara: 'cerca', saca, lagarto: saca > 0.55 ? lag : 0 }, g = T.piramide(R, t, o);
  const coge = saca > 0.03 && saca < 0.82, susto = t > a(0.3138), asoma = kf(t, [[a(0.2965), 0], [a(0.3058), 6], [a(0.313), 6], [a(0.3181), -6]]);
  act(EL.petrieLB, 160 + asoma + (saca < 0.4 ? ri(Math.sin(t * 22) * 0.6) : 0), 120, t, { dir: 1, sostiene: coge && g.ladrillo ? g.ladrillo : null, quieto: coge, salto: brinco(t, a(0.3138), 6), sorpresa: susto && t < a(0.3426), sonrisa: t > a(0.3426), dedo: t > a(0.3426) });
  signo('!', 162, 88, t, a(0.3145), a(0.3408), H('#ffb08a')[0]);
  // Atom, en la repisa de abajo, con la lupa de grieta en grieta
  const X = [[P2, 66], [a(0.2488), 84], [a(0.2921), 84], [a(0.3246), 132]], an = seMueve(t, X), m = atom(kl(t, X), 154, t, { dir: 1, pose: an ? 'camina' : 'senala', cara: t > a(0.321) && t < a(0.339) ? 'sorpresa' : 'normal' }); T.AT.lupa(R, ri(m.mano[0]), ri(m.mano[1]), 1);
  T.piramideDelante(R, t, o);
};

// ── 3 ── la cadena de ladrillos: de la boca a Atom, que los echa al montón; Petrie apunta con un cordel tenso, derecho hacia dentro
const HX = [184, 152, 120, 88], PASO = 0.46, HUECOS = [213, 177, 145, 113, 82];
const p3 = (t) => {
  const s = (t - P3) / PASO + 5, n = Math.floor(s), u = s - n, o = { encuadre: 'boca', camara: 'general', monton: lerp(0.35, 0.85, tramo(t, P3, P4)) }; T.piramide(R, t, o);
  const lad = (x, y, k) => T.h_ladrillo(R, x, y, { w: 13, a: 6, k });
  // cada ladrillo pasa de una mano a la siguiente en un paso; los de número par y los de número impar se turnan
  HX.forEach((x, i) => { const lleva = (n - i) % 2 === 0, v = suave(u), bx = lleva ? lerp(HUECOS[i], HUECOS[i + 1], v) : lerp(HUECOS[i + 1], HUECOS[i], v), byy = 144 + Math.sin(v * Math.PI) * (lleva ? 3 : 5);
    const w = obrero((i + 1) % 4, x, 158, t + i, { dir: bx > x + 7 ? 1 : -1, sostiene: [ri(bx), ri(byy)], quieto: true, sonrisa: i === 1, habla: i === 2 && t > a(0.4724) && Math.sin(t * 9) > 0 }); if (lleva) lad(w.mano[0] + (bx > x + 7 ? 4 : -4), w.mano[1] + 3, n - i); });
  // Atom, el último: lo recibe, se le doblan las piernas y lo echa al montón
  { const lleva = (n - 4) % 2 === 0, v = u, tira = lleva && v > 0.55, m = atom(70, 160 + (lleva && v < 0.4 ? 1 : 0), t, { dir: lleva && v > 0.4 ? -1 : 1, pose: tira ? 'brazos' : 'sostiene', cara: lleva && v < 0.5 ? 'sorpresa' : 'sonrisa' });
    if (lleva && v < 0.55) lad(m.mano[0] + 2, m.mano[1] + 2, n); else if (lleva || (n - 5) % 2 === 0) { const q = lleva ? (v - 0.55) : 0.45 + v, z = q / 0.8; if (z < 1) lad(lerp(66, 42, z), lerp(146, 134, z) - Math.sin(z * Math.PI) * 16, n); } }
  // Petrie y su cordel: la mano marca tres veces «derecho» y el cordel se tensa
  const tenso = tramo(t, a(0.3895), a(0.4057)), pica = Math.max(...[a(0.4057), a(0.4328), a(0.4544)].map((e) => { const q = (t - e) / 0.3; return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; }));
  const m = act(EL.petrieLB, 246, 171, t, { dir: -1, sostiene: [236 - ri(pica * 4), 152 + ri((1 - tenso) * 6)], habla: t > a(0.3787) && t < a(0.4724) && Math.sin(t * 10) > 0, sonrisa: t > a(0.4724), quieto: true });
  { const [x0, y0] = m.mano, n = 30; for (let i = 0; i <= n; i++) { const q = i / n, X = ri(lerp(x0, 221, q)), Y = ri(lerp(y0, 128, q) + Math.sin(q * Math.PI) * 8 * (1 - tenso) + (pica > 0 ? Math.sin(q * 9 + t * 50) * pica * 0.9 : 0)); R.pset(X, Y + 1, H('#6a4a2a')[0]); R.pset(X, Y, i % 4 ? H('#fff2c4')[0] : H('#d8b878')[0]); } }
};

// ── 4 ── un solo hombre quita un ladrillo, lo enseña tan contento, y detrás se le viene la arena
const p4 = (t) => {
  const ar = kl(t, [[a(0.5893), 0], [a(0.5915), 0.02], [a(0.6293), 0.1], [a(0.642), 0.3], [a(0.6744), 0.66], [a(0.7213), 1]]), o = { encuadre: 'tunel', camara: 'general', arena: ar }; T.piramide(R, t, o);
  const saco = a(0.5907), X = [[saco, 205], [a(0.6041), 196], [a(0.6438), 196], [a(0.6726), 142], [a(0.6852), 136]], x = kl(t, X), huye = t > a(0.6438), an = seMueve(t, X);
  const q = tramo(t, saco, a(0.6041)), mano = t < saco ? [226, 104 + ri(Math.sin(t * 20) * 1)] : huye ? null : [lerp(226, 214, q), lerp(104, 112 - (t > a(0.6059) ? Math.abs(Math.sin(t * 6)) * 3 : 0), q)];
  const w = obrero(0, x, 130, t, { dir: huye && t < a(0.6852) ? -1 : 1, anda: an && huye, brazos: huye, sostiene: huye ? null : mano, quieto: !an, sonrisa: t > saco && !huye, sorpresa: huye && t > a(0.6438), salto: brinco(t, a(0.642), 3, 0.2) });
  if (t > saco) T.h_ladrillo(R, huye ? x + 7 : lerp(230, w.mano[0] + 3, q), huye ? 104 : lerp(97, w.mano[1] + 2, q), { w: 15, a: 7, k: 3 });
  T.piramideDelante(R, t, o);
  // el polvo corre por el túnel detrás de él
  if (t > a(0.6492)) for (let k = 0; k < 9; k++) { const f = (t - a(0.6492)) * 0.9 - k * 0.12; if (f > 0 && f < 1.5) polvo(214 - f * 62 - hs(k) * 10, 121 - hs(k, 2) * 12 - f * 4, 5 + f * 7, (1 - f / 1.5) * 0.62, POLVO); }
  if (huye) salta(x + 7, 106, t, a(0.678) + Math.floor((t - a(0.678)) / 0.5) * 0.5, 8, ARENA, 5, { alto: 4, ancho: 22 });
};

// ── 5 ── Petrie, a gatas, con la tabla a cuestas: se para, la sube al techo con la espalda, dos golpes, y sigue hacia nosotros
const p5 = (t) => {
  const f = kf(t, [[P5, 0], [a(0.8006), 0.66], [a(0.8403), 0.66], [a(0.8746), 1]]), pone = tramo(t, a(0.806), a(0.8259)), puesta = pone >= 1, o = { encuadre: 'tunel', camara: 'cerca', tablas: 3 + suave(pone) }; const g = T.piramide(R, t, o);
  const golpe = [a(0.8266), a(0.8338)].some((e) => t > e && t < e + 0.09) ? 1 : 0, an = t < a(0.8006) || t > a(0.8403);
  T.h_gatea(R, EL.petrieLodoLB, 160, g.sueloEn(f) - golpe, t, { frente: true, s: g.escala(f), tabla: pone <= 0, anda: an, cara: { habla: t > a(0.8439) && Math.sin(t * 10) > 0.2, sonrisa: puesta, enfado: pone > 0 && !puesta } });
  for (const e of [a(0.8266), a(0.8338)]) for (const X of [140, 160, 182]) salta(X, g.techoEn(f) + 4, t, e, 6, ARENA, X, { alto: 2, ancho: 14, dura: 0.6 });
};

// ── 6 ── GAG 5: Atom sujeta el techo con una tabla; un hilito, y luego toda la arena; queda el sombrero
const p6 = (t) => {
  const ar = kl(t, [[a(0.8872), 0], [a(0.8908), 0.03], [a(0.9449), 0.11], [a(0.9557), 0.3], [a(0.9683), 0.6], [a(0.9838), 0.84], [a(0.9961), 1]]), o = { encuadre: 'boca', camara: 'cerca', arena: ar }, g = T.piramide(R, t, o);
  const tm = ar > 0.03 && ar < 0.5 ? ri(Math.sin(t * 34) * (0.4 + ar)) : 0;
  if (ar < 0.75) T.h_tabla(R, 157 + tm, g.techo, 163 + tm, 143, 1, 0.1);
  const m = atom(160 + tm, 158, t, { pose: 'brazos', dir: t < a(0.9088) ? 1 : -1, cara: ar < 0.02 ? 'sonrisa' : ar < 0.12 ? 'normal' : 'sorpresa' });
  if (ar < 0.5) T.h_sombrero(R, m.centro[0], m.centro[1] - 6, tm * 0.3);
  // el sudor
  if (ar > 0.05 && ar < 0.4) for (let k = 0; k < 3; k++) { const q = (t * 1.6 + k / 3) % 1, X = 160 + (k % 2 ? 1 : -1) * (9 + q * 8), Y = 140 - Math.sin(q * 2.6) * 8 + q * 6; R.pset(ri(X), ri(Y), H('#bfe8ff')[0]); R.pset(ri(X), ri(Y) + 1, H('#6ab8dc')[0]); }
  T.piramideDelante(R, t, o);
};

// ── 7 ── dos temporadas: el túnel avanza, pasan los días y las noches, el campamento se va y vuelve, y se enciende la cámara
const p7 = (t) => {
  const d = kl(t, [[P7, 0.02], [b(0.1263), 1]]), o = { encuadre: 'corte', camara: 'cerca', dias: d, tunel: kl(t, [[P7, 0.04], [b(0.0559), 0.42], [b(0.0691), 0.42], [b(0.1219), 1]]) }, g = T.piramide(R, t, o);
  // Petrie manda desde el campamento; se va con la maleta y vuelve con ella
  const X = [[b(0.0405), 38], [b(0.0595), -18], [b(0.0735), -18], [b(0.0977), 38]], x = kl(t, X), an = seMueve(t, X), fin = t > b(0.1197);
  if (x > -16) { const w = act(EL.petrieLB, x, 145, t, { dir: t > b(0.0405) && t < b(0.0647) ? -1 : 1, anda: an, sostiene: an ? true : t < b(0.0383) ? [ri(x) + 24, 126 + ri(Math.sin(t * 9) * 3)] : null, brazos: fin, sonrisa: fin, habla: !an && !fin && Math.sin(t * 9) > 0, salto: brinco(t, b(0.1219), 5) + brinco(t, b(0.1395), 4) });
    if (an) { const [mx, my] = w.mano; R.rect(mx - 5, my + 2, mx + 5, my + 9, K); R.rect(mx - 4, my + 3, mx + 4, my + 8, H('#8a5230')[0]); R.rect(mx - 4, my + 3, mx + 4, my + 3, H('#c08850')[0]); R.pset(mx, my + 5, H('#f0c060')[0]); R.pset(mx - 1, my + 1, K); R.pset(mx + 1, my + 1, K); } }
};

// ── 8 ── desde dentro: Petrie llega gateando hasta el hueco, saca la cabeza, y los hombros topan con el borde: se agarra, empuja, llueve polvo, prueba otra vez y se queda sin fuerzas
const BUF8 = R.nuevo();
// la cabeza y los hombros vistos a través del hueco: (cx, y0), el centro y la coronilla; s, lo cerca que está; los hombros, más anchos que el agujero
const asomado = (t, cx, y0, s, o) => { BUF8.fill(0); const prev = R.usar(BUF8); R.actor(EL.petrieLodoLB, 100, 60, t, { ...o, quieto: true }); R.usar(prev);
  for (let j = 0; j < 25 * s; j++) { const v = 35 + Math.floor(j / s), e = v >= 47 ? s * 2 : s; for (let i = -Math.ceil(9 * e); i <= 9 * e; i++) { const c = BUF8[v * 320 + 107 + Math.round(i / e)]; if (c) R.pset(ri(cx) + i, ri(y0) + j, v >= 47 ? mz(c, H('#4a4a6a')[0], 0.34) : c); } } };
// el brazo del propio Petrie (el del kit, sacado de su figura) que sale del hueco y se agarra al borde: d, hacia qué lado; (x, y), la mano
const BRAZO8 = [];
const brazo8 = (x, y, d, s) => { if (!BRAZO8.length) { BUF8.fill(0); const prev = R.usar(BUF8), m = R.actor(EL.petrieLodoLB, 100, 60, 0, { sostiene: [123, 52], quieto: true }).mano; R.usar(prev); for (let j = -4; j <= 4; j++) for (let i = -7; i <= 4; i++) { const c = BUF8[(ri(m[1]) + j) * 320 + ri(m[0]) + i]; if (c && ri(m[0]) + i > 114) BRAZO8.push([i, j, c]); } }
  for (const [i, j, c] of BRAZO8) for (let v = Math.floor(j * s); v < Math.floor((j + 1) * s); v++) for (let u = Math.floor(i * s); u < Math.floor((i + 1) * s); u++) R.pset(ri(x) + d * u, ri(y) + v, c); };
const p8 = (t) => {
  const F = [[b(0.2054), b(0.256)], [b(0.278), b(0.3088)]], emp = F.some(([p, q]) => t > p && t < q), s = kf(t, [[P8, 0.75], [b(0.1901), 1.28], [b(0.2054), 1.28], [b(0.2186), 1.46], [b(0.256), 1.42], [b(0.2626), 1.26], [b(0.278), 1.26], [b(0.2868), 1.48], [b(0.3088), 1.42], [b(0.3242), 1.24], [P9, 1.2]]);
  const o = { encuadre: 'hueco', camara: 'general', luz: clamp(0.55 + tramo(t, P8, b(0.1791)) * 0.45), empuja: emp ? 0.9 : t > b(0.1835) ? 0.25 : 0.05 }; T.camara(R, t, o);
  const tx = emp ? Math.sin(t * 24) * 1.3 : 0, ty = emp ? Math.sin(t * 13) * 1 : 0, mira = t > b(0.2582) && t < b(0.2692) ? -1 : t > b(0.311) && t < b(0.3286) ? -1 : 1;
  asomado(t, 160 + tx, 50 - 9.5 * s + ty + (t > b(0.311) ? 2 : 0), s, { dir: mira, enfado: emp, sorpresa: t > b(0.256) && t < b(0.278), triste: t > b(0.3088), habla: t > b(0.1791) && t < b(0.2032) && Math.sin(t * 9) > 0, parpadea: emp && Math.sin(t * 5) > 0 ? true : undefined });
  T.camaraDelante(R, t, o);
  // las manos se agarran al borde roto y tiran
  const ag = tramo(t, b(0.1857), b(0.1966)); if (ag > 0) for (const d of [-1, 1]) brazo8(160 + d * (8 + ag * 8 + (emp ? Math.abs(tx) * 0.6 : 0)), 61 + (emp ? ty : 0), d, 1.35);
  // los pedacitos que suelta caen al agua, con su anillo
  for (let k = 0; k < 9; k++) { const t0 = [b(0.2142), b(0.2252), b(0.2362), b(0.245), b(0.2538), b(0.2824), b(0.2912), b(0.3), b(0.3066)][k], u = (t - t0) / 0.6, x = 146 + hs(k, 1) * 28, y1 = 152 + hs(k, 2) * 16; if (u > 0 && u < 1) { const y = lerp(70, y1, u * u); R.rect(ri(x), ri(y), ri(x) + 2, ri(y) + 2, ARENA[k % 2]); R.pset(ri(x) + 2, ri(y) + 2, ARENA[3]); } const w = (t - t0 - 0.6) / 0.8; if (w > 0 && w < 1) for (let q = 0; q < 48; q++) { const an = q / 48 * Math.PI * 2, X = ri(x + Math.cos(an) * w * 17), Y = ri(y1 + Math.sin(an) * w * 5); if (by(X, Y) < 1.1 - w) R.pset(X, Y, mz(R.pget(X, Y), H('#ffe8b0')[0], 0.8)); } }
};

// ── 9 ── el muchacho baja con la vela y la luz va descubriendo la cámara; Petrie, tumbado arriba, le alumbra por el hueco
const p9 = (t) => {
  const baja = kl(t, [[b(0.3594), 0], [b(0.4209), 0.2], [b(0.4297), 0.2], [b(0.5704), 0.98], [b(0.5792), 1]]), an = t > b(0.3594) && baja < 0.99 && !(t > b(0.4209) && t < b(0.4297)), o = { encuadre: 'bajada', camara: 'general', baja }, g = T.camara(R, t, o);
  T.i_arrastra(R, EL.petrieLodoLB, kl(t, [[b(0.3479), 184], [b(0.3725), 177]]), 25, t, { dir: -1, anda: t < b(0.3725), alarga: 0.5 + Math.sin(t * 2.2) * 0.4, habla: (t > b(0.3769) && t < b(0.4473) && Math.sin(t * 10) > 0), sorpresa: t > b(0.6012), pinta: (Q, m) => T.i_lampara(R, m[0] - 1, m[1] + 3, t) });
  const [mx, ms] = g.muchacho, w = R.actor(EL.muchachoLB, mx, ms, t, { dir: 1, sostiene: g.vela, anda: an, quieto: !an, sorpresa: t > b(0.5748) && t < b(0.6056), sonrisa: t > b(0.6056) });
  T.i_vela(R, w.mano[0], w.mano[1], t);
  T.camaraDelante(R, t, o);
  // toca el agua: la onda corre a los lados
  for (const e of [b(0.5594), b(0.577)]) { const u = (t - e) / 1; if (u > 0 && u < 1) for (const d of [-1, 1]) for (let i = 0; i < 9; i++) { const X = ri(152 + d * (6 + u * 46 + i)); if (X > 36 && X < 284) R.pset(X, 141 - (i > 2 && i < 6 ? 1 : 0), mz(R.pget(X, 141), 0xffffffff, 0.8 * (1 - u))); } salta(152, 141, t, e, 12, H('#d8f6f0', '#7cc4c0'), 3, { alto: 9, ancho: 34 }); }
};

// ── 10 ── con la vela: el pequeño, vacío (y salta una rana); se vuelve: el grande, vacío; y un cuenco que flota choca con la tapa donde pisa
const RANA = ['...kk.kk..', '..kGEkGEk.', '..kGKGGKGk', '.kGGGGGGGk', 'kGgGGkkkk.', 'kGgGGLLLk.', 'kggkGgLgk.', '.kkkkk.kkk'], PAL_RANA = { k: K, K, G: H('#8ac04a')[0], g: H('#5a8a34')[0], E: H('#fff0a0')[0], L: H('#e4ecb4')[0] };
const p10 = (t) => {
  const vuelve = b(0.7133), izq = t > vuelve && t < b(0.7991), v = kf(t, [[vuelve - 0.12, 0], [vuelve + 0.3, 1], [b(0.7969), 1], [b(0.8101), 0]]), vela = [lerp(222, 194, v), 122 - ri(Math.sin(v * Math.PI) * 5)], o = { encuadre: 'sarcofagos', camara: 'general', vela, revela: tramo(t, P10, b(0.7023)) }; T.camara(R, t, o);
  // la rana sale del sarcófago pequeño y se tira al agua
  const r = clamp((t - b(0.6812)) / 0.6), rx = lerp(222, 258, r), ry = lerp(96, 112, r) - Math.sin(r * Math.PI) * 26; if (r < 1) { if (r <= 0) R.recorte([200, 60, 246, 97]); R.dibujo(RANA, ri(rx) - 5, ri(r <= 0 ? 104 - tramo(t, b(0.6628), b(0.6738)) * 6 : ry) - 7, 1, PAL_RANA); R.recorte(null); }
  salta(258, 114, t, b(0.7076), 14, H('#e8fff4', '#8fd8cc'), 2, { alto: 12, ancho: 26 }); { const u = (t - b(0.7085)) / 1; if (u > 0 && u < 1) for (let q = 0; q < 60; q++) { const an = q / 60 * Math.PI * 2, X = ri(258 + Math.cos(an) * u * 17), Y = ri(115 + Math.sin(an) * u * 7); if (by(X, Y) < 1.1 - u) R.pset(X, Y, mz(R.pget(X, Y), H('#d8fff0')[0], 0.75)); } }
  const w = act(EL.muchachoLB, 203, 140, t, { dir: v > 0.5 ? -1 : 1, sostiene: vela, sorpresa: (t > b(0.6826) && t < vuelve) || (t > b(0.7956) && t < b(0.8123)), triste: izq && t > b(0.7419) && t < b(0.7956), sonrisa: t > b(0.8123), salto: brinco(t, b(0.6848), 4) }); T.i_vela(R, w.mano[0], w.mano[1], t);
  const c = kf(t, [[b(0.7331), 288], [b(0.7956), 251], [b(0.8123), 257], [b(0.8475), 253]]); T.i_pato(R, ri(c), 150, t, 2, -1);
  { const u = (t - b(0.7956)) / 0.7; if (u > 0 && u < 1) for (let i = -10; i <= 10; i++) { const X = ri(248 + i * (0.6 + u)), Y = ri(152 + u * 9 + Math.abs(i) * -0.2); if (by(X, Y) < 1 - u) R.pset(X, Y, H('#bfeae0')[0]); } }
  T.camaraDelante(R, t, o);
};

// ── 11 ── arriba, en el túnel: Petrie deja de mirar por el agujero y apoya la frente en la viga, con los ojos cerrados; Atom, todavía lleno de arena, le da palmaditas
const PALMA = [b(0.9222), b(0.9398), b(0.9574)], FRENTE = b(0.8936);
const p11 = (t) => {
  const o = { encuadre: 'hueco', camara: 'cerca', vela: 1 }; T.camara(R, t, o);
  const XP = [[b(0.8694), 143], [b(0.887), 134], [FRENTE, 131], [b(0.9776), 131], [b(0.9838), 134], [b(0.9882), 131]], xp = kl(t, XP), apoya = t > b(0.8892);
  act(EL.petrieLodoLB, xp, 146, t, { dir: t < b(0.8672) ? 1 : -1, anda: t > b(0.8694) && t < b(0.887), triste: true, parpadea: apoya ? true : undefined, quieto: apoya });
  for (const e of [FRENTE, b(0.9873)]) { rayas(131, 128, t, e, 1, H('#fff0b8')[0]); salta(129, 118, t, e, 8, ARENA, 4, { alto: 3, ancho: 16, dura: 0.6 }); }
  const X = [[P11, 216], [b(0.9112), 160]], x = kl(t, X), an = seMueve(t, X), pa = PALMA.some((e) => t > e - 0.12 && t < e + 0.06), m = atom(x, 161, t, { dir: -1, pose: an ? 'camina' : pa ? 'senala' : 'saluda', cara: an ? 'normal' : 'triste' });
  arenaAtom(m, t, x, 161);
  // el reguero de arena que ha ido dejando
  for (let k = 0; k < 26; k++) { const X0 = 218 - k * 2.4; if (X0 > x + 4) { R.pset(ri(X0), 162 + (k % 2), ARENA[k % 3]); if (k % 3 === 0) R.pset(ri(X0) + 1, 162, ARENA[1]); } }
  for (const e of PALMA) { salta(x, 146, t, e, 14, ARENA, ri(e * 7), { alto: 9, ancho: 30 }); polvo(x + 4, 146 - (t - e) * 14, 5 + (t - e) * 9, t > e ? 0.75 - (t - e) * 1.4 : 0, POLVO); }
  T.camaraDelante(R, t, o);
};
// lo que trae encima desde el derrumbe: el montoncito sobre el sombrero, arena en los hombros y en la cara, y el hilillo que va soltando
const arenaAtom = (m, t, x, y) => { const [cx, cy] = [ri(m.centro[0]), ri(m.centro[1])]; for (const [i, j, q] of [[-4, 1, 0], [-4, 2, 1], [-3, 3, 0], [-2, 4, 1], [3, 2, 0], [3, 3, 1], [2, 4, 0], [-3, 4, 2], [1, 4, 1], [-1, 4, 0], [0, 4, 1], [3, 1, 1], [-3, 2, 0]]) R.pset(cx + i, cy + j, ARENA[q]);
  T.h_sombrero(R, cx, cy - 6, Math.sin(t * 3) * 0.2); const CLARA = H('#fff6d4', '#f4dca0', '#d8b06c');
  for (let i = -6; i <= 6; i++) { const al = ri(5.4 * (1 - Math.abs(i) / 6.6) + (hs(i, 9) - 0.5)), base = cy - 12 + (Math.abs(i) > 4 ? 2 : 0); for (let j = 0; j < al; j++) R.pset(cx + i, base - j, i > 2 ? CLARA[2] : (i + j) % 3 === 0 ? CLARA[1] : CLARA[0]); R.pset(cx + i, base - Math.max(0, al), K); }   // el cerrito sobre la copa
  for (const [i, n] of [[-9, 2], [-8, 3], [-7, 3], [-6, 2], [6, 2], [7, 3], [8, 2], [9, 2]]) for (let j = 0; j < n; j++) R.pset(cx + i, cy - 7 - j, j === n - 1 ? CLARA[0] : CLARA[1]);   // y en las alas
  for (let k = 0; k < 9; k++) { const u = (t * 1.5 + k / 9) % 1; R.pset(cx + [-9, 9, -8, 8, -9, 9, 7, -7, 8][k], ri(cy - 5 + u * u * (y - cy + 4)), ARENA[k % 3]); }
  for (let i = -10; i <= 10; i++) if (hs(i, 3) > 0.25) { R.pset(ri(x) + i, y + 1, ARENA[1 + (i & 1)]); if (Math.abs(i) < 7 && hs(i, 4) > 0.5) R.pset(ri(x) + i, y, ARENA[0]); } };

const efectos = [
  ...TOCA1.map((e) => [e, 'toc']), ...TOCA2.map((e) => [e, 'toc']), [a(0.2452), 'golpecito'], [a(0.2957), 'golpecito'], [a(0.3145), 'boing'],
  [a(0.4057), 'golpecito'], [a(0.4544), 'golpecito'], [a(0.5907), 'pop'], [a(0.6401), 'avalancha'], [a(0.7393), 'pasos'], [a(0.8266), 'golpecito'], [a(0.8338), 'golpecito'],
  [a(0.8908), 'rafaga'], [a(0.9557), 'avalancha'], [a(0.9972), 'pop'], [b(0.0164), 'maquina'], [b(0.1219), 'brillo'],
  [b(0.2098), 'golpecito'], [b(0.245), 'chof'], [b(0.2802), 'golpecito'], [b(0.3857), 'pasos'], [b(0.5616), 'chof'],
  [b(0.6826), 'boing'], [b(0.7076), 'chof'], [b(0.7956), 'golpecito'], [FRENTE, 'toc'], [b(0.9873), 'toc'], ...PALMA.slice(0, 2).map((e) => [e, 'golpecito']),
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { efectos, año: (t) => (t < b(0.0691) ? 1888 : 1889) });
''')

E['lb-trampas'] = ('Las trampas', r'''// LB-TRAMPAS (frase 17), sin cartela; los ladrones, con borde de sueño y sin año; Petrie, 1889. Cinco planos:
//  1. (corte) de noche, la pirámide con su laberinto dentro: las tres antorchas entran, espantan a los murciélagos y dan vueltas;
//  2. (cuarto) «dead-end rooms with a trapdoor»: palpan las paredes; una piedrecita en la cabeza, y la losa del techo se corre;
//  3. (pozos) «two fake wells»: la piedra da en el fondo enseguida, del otro pozo sale una mano que dice que no, y el tercero
//     saca una piedra del pasillo relleno;
//  4. (pasillo, cerca) «that they had cleared»: las últimas piedras se abren como un telón, entra la antorcha y detrás hay una losa
//     lisa; toca dos veces y se miran los tres;
//  5. (lodo) «lying flat in the mud»: Petrie se empuja con los dedos y los pies, apunta en la libreta, llega a la misma losa, deja
//     la lámpara en el barro y le pone la mano con respeto.''', COMUN + r'''
const a = (f) => en('trampas', f);
const ARENA = H('#f9e4b6', '#efd098', '#cfa568', '#b88c56'), POLVO = H('#d8c498')[0], ORO = H('#ffd878', '#f0a838', '#fff4c8');
// «It had dead-end rooms», «two fake wells», «that they had cleared», «and Petrie»
const P2 = a(0.2609), P3 = a(0.4095), P4 = a(0.5516), P5 = a(0.7229);
// una piedra de las del pasillo, con la luz k (0, en sombra; 1, a la luz): x, el centro; y, donde se apoya
const piedra = (x, y, w, al, k, luz = 1) => { const x0 = ri(x - w / 2), y0 = ri(y) - al + 1; T.i_piedra(R, x0, ri(y), w, al, k); if (luz < 1) for (let j = 0; j < al; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === al - 1)) continue; R.pset(x0 + i, y0 + j, mz(R.pget(x0 + i, y0 + j), H('#1c2646')[0], (1 - luz) * 0.8)); } };

// un bloque grande de caliza, con su cara de arriba, los golpes de cincel y una grieta: x, el centro; y, donde se apoya
const bloque = (x, y, w, al, k, luz = 1) => { const x0 = ri(x - w / 2), y0 = ri(y) - al + 1, C2 = H('#fbeec8', '#e8d3a0', '#cfb47e', '#a98c5c', '#7c6242'), F = H('#1c2646')[0]; for (let j = 0; j < al; j++) for (let i = 0; i < w; i++) { const b = i === 0 || i === w - 1 || j === 0 || j === al - 1; if ((i === 0 || i === w - 1) && (j === 0 || j === al - 1)) continue; const g = hs(i, j, k), v = hs(i >> 2, j >> 1, k + 7), tapa = j < 6; let c = b ? K : tapa ? (j === 5 ? C2[2] : g > 0.9 ? C2[1] : C2[0]) : j === 6 ? C2[0] : v > 0.78 ? C2[2] : v < 0.12 ? C2[0] : C2[1];
    if (!b && !tapa) { if ((i * 2 + j * 3 + k * 5) % 23 < 2 && v > 0.35) c = C2[3]; if (i > w - 5 || j > al - 4) c = c === C2[3] ? C2[4] : C2[2]; if (i === w - 2 || j === al - 2) c = C2[3]; if (g > 0.965) c = C2[3]; const gr = ri(w * (0.3 + (k % 3) * 0.2) + Math.sin(j * 0.9 + k) * 1.6 + (j - 6) * 0.35); if (j < al * 0.75 && i === gr) c = C2[4]; if (j < al * 0.75 && i === gr + 1) c = C2[0]; if ((i < 3 && j > al - 5) || (i > w - 4 && j < 9 && k % 2)) c = C2[3]; } R.pset(x0 + i, y0 + j, luz < 1 && !b ? mz(c, F, (1 - luz) * 0.8) : c); } for (let i = -1; i <= w + 1; i++) R.pset(x0 + i, y0 + al, mz(R.pget(x0 + i, y0 + al), K, 0.45)); };
// la antorcha en la mano (x, y): el palo, la llama que baila y su resplandor
const tea = (x, y, t, k = 0) => { x = ri(x); y = ri(y); for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j) / 14; if (d < 1 && by(x + i, y - 12 + j) < (1 - d) * 0.8) R.pset(x + i, y - 12 + j, mz(R.pget(x + i, y - 12 + j), H('#ffc060')[0], 0.5)); }
  R.rect(x - 1, y - 8, x + 2, y + 5, K); R.rect(x, y - 8, x, y + 4, H('#b8804a')[0]); R.rect(x + 1, y - 8, x + 1, y + 4, H('#7a4e2a')[0]); R.rect(x - 2, y - 9, x + 3, y - 7, K); R.rect(x - 1, y - 9, x + 2, y - 8, H('#5a3820')[0]);
  const f = Math.sin(t * 11 + k) * 1.4, W = [2.4, 3.2, 3.4, 3, 2.4, 1.8, 1.2, 0.8, 0.5]; for (let c = 0; c < 3; c++) W.forEach((w, j) => { const q = w * [1.15, 0.72, 0.34][c] + (c ? 0 : Math.sin(t * 17 + j) * 0.3), X = x + 0.5 + f * (j / 8) ** 1.5; if (c && j > [9, 6, 4][c]) return; for (let i = Math.ceil(X - q); i <= X + q; i++) R.pset(i, y - 10 - j, H('#f0702a', '#ffc04a', '#fffbe0')[c]); }); };

// ── 1 ── de noche, la pirámide en corte: los tres ladrones entran con sus antorchas y dan vueltas; salen murciélagos
const p1 = (t) => {
  const o = { encuadre: 'corte', camara: 'general' }, g0 = T.piramide(R, 0, { ...o, ladrones: false, antorchas: [] });
  const U = [[a(0.0121), 0], [a(0.0848), 0.2], [a(0.101), 0.2], [a(0.1656), 0.42], [a(0.1777), 0.42], [a(0.2544), 0.66]], u = kl(t, U), an = seMueve(t, U.map(([p, q]) => [p, q * 340]));
  const gente = [0, 1, 2].map((k) => { const q = Math.max(0, u - k * 0.036), p = g0.en(q), s = g0.en(Math.min(1, q + 0.012)); const fuera = q <= 0 ? k * 7 : 0; return [p[0] + fuera, p[1] - (fuera ? 2 : 0), s[0] > p[0] + 0.3 ? 1 : -1]; });
  T.piramide(R, t, { ...o, antorchas: gente });
  // el camino que llevan hecho, en puntos de oro
  for (let q = 0; q < u - 0.02; q += 0.0145) { const [x, y] = g0.en(q); R.pset(ri(x), ri(y) - 2, Math.sin(t * 5 - q * 60) > 0.2 ? ORO[2] : ORO[0]); R.pset(ri(x) + 1, ri(y) - 2, ORO[1]); }
  // los murciélagos que salen de la entrada
  for (let k = 0; k < 6; k++) { const v = (t - a(0.0323) - k * 0.17) / 2.6; if (v <= 0 || v >= 1) continue; const x = 288 + Math.sin(v * 7 + k) * 10 - v * 40 + k * 4, y = 128 - v * 100 - k * 3, al = Math.floor(t * 11 + k) % 2; if (x > 272 && y < 48) continue; const c = H('#0c1024')[0]; for (const [i, j] of al ? [[0, 0], [-1, -1], [1, -1], [-2, -2], [2, -2], [-3, -1], [3, -1]] : [[0, 0], [-1, 0], [1, 0], [-2, 1], [2, 1], [-3, 2], [3, 2]]) { R.pset(ri(x + i), ri(y + j), c); R.pset(ri(x + i), ri(y + j) + 1, c); } R.pset(ri(x), ri(y), H('#ffb060')[0]); }
  T.sueno_(R, t, 0.85);
};

// ── 2 ── un cuarto sin salida: palpan las paredes; cae una piedrecita, la losa del techo se corre y miran arriba
const p2 = (t) => {
  const tr = kl(t, [[a(0.3291), 0], [a(0.3433), 0.12], [a(0.3493), 0.12], [a(0.3877), 1]]), X1 = [[P2, 78], [a(0.3109), 136], [a(0.3392), 136], [a(0.3513), 146]], x1 = kl(t, X1), a1 = seMueve(t, X1);
  const X2 = [[P2, 170], [a(0.3029), 190], [a(0.3533), 190], [a(0.3735), 176]], x2 = kl(t, X2), a2 = seMueve(t, X2), X3 = [[a(0.3554), 226], [a(0.3836), 205]], x3 = kl(t, X3), a3 = seMueve(t, X3);
  const o = { encuadre: 'cuarto', trampilla: tr, focos: [[x1 + 16, 130, 100, 0.82], [118, 140, 46, 0.5], [262, 96, 60, 0.3], [40, 90, 60, 0.3], ...(tr > 0.1 ? [[160, 24, 40, tr * 0.6]] : [])] }; T.trampas(R, t, o);
  const toc = a(0.3392), ve = t > a(0.3554);
  // el segundo palpa la pared del fondo, de lado; el tercero empuja la de la derecha
  act(EL.ladron2LB, x2, ve ? lerp(131, 142, tramo(t, a(0.3533), a(0.3756))) : 131, t, { dir: ve ? -1 : 1, anda: a2, sostiene: ve ? null : [ri(x2) + 22, 112 + ri(Math.sin(t * 11) * 4)], dedo: ve && !a2, sorpresa: ve, quieto: !a2 });
  act(EL.ladron3LB, x3 + (t < a(0.3513) ? ri(Math.max(0, Math.sin(t * 7)) * 3) : 0), lerp(143, 150, tramo(t, a(0.3554), a(0.3877))), t, { dir: ve ? -1 : 1, anda: a3, sostiene: ve ? null : [ri(x3) + 20, 126], enfado: !ve, sorpresa: ve, dedo: ve && !a3, quieto: true });
  // el de la antorcha se rasca la cabeza hasta que le cae la piedrecita
  const w = act(EL.ladron1LB, x1, 156, t, { dir: t > a(0.2827) && t < a(0.2928) ? -1 : 1, anda: a1, sostiene: [ri(x1) + (t > a(0.2827) && t < a(0.2928) ? -8 : 22), 131 - brinco(t, toc, 5) - (t > a(0.3554) ? 6 : 0)], salto: brinco(t, toc, 5), sorpresa: t > toc, quieto: !a1 }); tea(w.mano[0], w.mano[1], t);
  { const u = (t - a(0.3295)) / (toc - a(0.3295)), q = (t - toc) / 0.45; if (u > 0 && u < 1) R.rect(150, ri(lerp(34, 126, u * u)), 152, ri(lerp(34, 126, u * u)) + 2, ARENA[0]); if (q > 0 && q < 1) R.rect(ri(151 - q * 22), ri(126 + q * q * 30 - Math.sin(q * 3) * 12), ri(151 - q * 22) + 2, ri(126 + q * q * 30 - Math.sin(q * 3) * 12) + 2, ARENA[0]); rayas(151, 124, t, toc, 1, ORO[2]); rayas(147, 124, t, toc, -1, ORO[2]); }
  signo('?', x1 + 5, 124, t, a(0.2726), a(0.3352)); signo('!', x1 + 4, 122, t, a(0.3574), P3 + 1);
  T.trampasDelante(R, t, o); T.sueno_(R, t, 0.85);
};

// ── 3 ── los pozos: tira una piedra y suena enseguida; del otro sale una mano que dice que no; y un tercero saca una piedra del pasillo relleno
const p3 = (t) => {
  const pi = t < a(0.4184) ? null : clamp((t - a(0.4184)) / 0.95), X = [[a(0.4705), 153], [a(0.529), 168]], u = tramo(t, a(0.4705), a(0.529)), an = u > 0 && u < 1, suelta = t > a(0.5322);
  const o = { encuadre: 'pozos', piedra: pi }; T.trampas(R, t, o);
  // el pasillo del fondo, relleno de piedra: quitan una y las de encima se asientan
  const saca = tramo(t, a(0.4563), a(0.4745)), cae = suave(tramo(t, a(0.4745), a(0.4846))); R.recorte([143, 38, 177, 98]);
  for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) { if (f === 0 && c === 1 && saca > 0) continue; const y = 97 - f * 9 + (c === 1 && f > 0 ? cae * 9 : 0); const W3 = [[9, 7, 11, 8], [12, 9, 6, 9], [7, 10, 9, 9], [10, 8, 11, 7], [8, 11, 7, 10]][f], x0 = 143 + W3.slice(0, c).reduce((p, q) => p + q, 0) + W3[c] / 2, al = [9, 8, 9, 7, 9][(f * 2 + c) % 5]; piedra(x0, y, W3[c], al, (f * 3 + c * 2) % 5, 0.86 - f * 0.05 - hs(f, c) * 0.14); } R.recorte(null);
  // el que se asoma: suelta la piedra, se inclina y se rasca la cabeza
  const w1 = act(EL.ladron1LB, 66, 120, t, { dir: 1, sostiene: t < a(0.4208) ? [92, 104] : null, sorpresa: t > a(0.4382) && t < a(0.4806), dedo: t > a(0.4886), triste: t > a(0.4806), quieto: true }); if (pi == null) piedra(w1.mano[0] + 1, w1.mano[1] + 3, 6, 5, 2);
  signo('?', 88, 92, t, a(0.4886), P4 + 1);
  // el del pasillo, que la trae en brazos y la deja caer
  if (t > a(0.4563)) { const y = lerp(100, 121, u), x = kl(t, X), w = act(EL.ladron3LB, x - (1 - saca) * 3, y, t, { dir: 1, anda: an, sostiene: suelta ? null : [ri(x) + 20, ri(y) - 9], enfado: !suelta, sonrisa: suelta, quieto: !an }); const q = clamp((t - a(0.5322)) / 0.16); piedra(lerp(w.mano[0] + 1, x + 20, suelta ? 1 : 0), lerp(w.mano[1] + 5, 122, suelta ? q * q : 0), 13, 10, 1); if (suelta) for (const d of [-1, 1]) polvo(x + 20 + d * (6 + (t - a(0.5371)) * 10), 119, 5, 0.6 - (t - a(0.5371)) * 1.2, POLVO); }
  T.i_manoPozo(R, t, EL.ladron2LB, { sube: suave(tramo(t, a(0.4422), a(0.4563))), no: t > a(0.4583) ? 1 : 0 });
  T.trampasDelante(R, t, o); T.sueno_(R, t, 0.85);
};

// ── 4 ── quitan las tres últimas piedras, que se abren como un telón, y detrás hay una losa lisa: entra la antorcha, tocan, suena a macizo y se miran los tres
const p4 = (t) => {
  const xa = kl(t, [[a(0.5956), 144], [a(0.6441), 103]]), xb = kl(t, [[a(0.6078), 177], [a(0.6502), 213]]), y1 = lerp(204, 149, tramo(t, a(0.6017), a(0.6623))), luz = tramo(t, a(0.6259), a(0.6744)), fin = t > a(0.6966), tira = (p, q) => t > p && t < q;
  const X3 = [[a(0.5734), 200], [a(0.5916), 224], [a(0.5977), 224], [a(0.6057), xb + 20], [a(0.6078), xb + 20]], x3 = t < a(0.6078) ? kl(t, X3) : xb + 20, x2 = xa - 36, coge = tramo(t, a(0.5573), a(0.5714)), suelta = tramo(t, a(0.5916), a(0.5977));
  const o = { encuadre: 'pasillo', camara: 'cerca', focos: [[166, Math.min(150, y1 - 22), 44 + luz * 52, 0.3 + luz * 0.4], [48, 96, 52, 0.6], [272, 96, 52, 0.6]] }; T.trampas(R, t, o);
  const cosas = [
    [150, () => { bloque(xa, 151, 33, 27, 3, 0.7 + luz * 0.3); bloque(xb, 151, 33, 27, 1, 0.7 + luz * 0.3); if (coge <= 0) bloque(160, 125, 29, 18, 5, 0.7);
      for (const [x, d, p, q] of [[xa + 16, 1, a(0.5956), a(0.6441)], [xb - 16, -1, a(0.6078), a(0.6502)]]) if (tira(p, q)) for (let k = 0; k < 3; k++) polvo(x + d * (4 + k * 7), 149 - k * 2, 5 + k * 2, 0.55 - k * 0.14, POLVO); }],
    [157, () => act(EL.ladron2LB, x2, 157, t, { dir: 1, anda: tira(a(0.5956), a(0.6441)), sostiene: t < a(0.6502) ? [ri(x2) + 22, 143 + ri(Math.sin(t * 16) * (tira(P4, a(0.5956)) ? 1 : 0))] : null, enfado: t < a(0.6502), triste: fin, sorpresa: t > a(0.6744) && !fin, quieto: true })],
    [155, () => { const lleva = t > a(0.5714) && t < a(0.5916), w = act(EL.ladron3LB, x3, 155, t, { dir: lleva || tira(a(0.5916), a(0.5977)) ? 1 : -1, anda: lleva || tira(a(0.5977), a(0.6057)) || tira(a(0.6078), a(0.6502)), sostiene: t < a(0.5714) ? [189, 128] : lleva ? [ri(x3) + 21, 138] : t > a(0.6057) && t < a(0.6562) ? [ri(x3) - 8, 142] : null, enfado: t < a(0.6562), triste: fin, sorpresa: t > a(0.6744) && !fin, quieto: true });
      if (coge > 0) { if (t < a(0.5714)) bloque(lerp(160, 184, coge), lerp(125, 133, coge), 29, 18, 5, 0.75); else if (lleva) bloque(w.mano[0] + 10, w.mano[1] + 9, 29, 18, 5, 0.85); else bloque(lerp(x3 + 32, 260, suelta), lerp(145, 158, suelta * suelta), 29, 18, 5, 0.9); } }],
    [y1, () => { if (y1 > 200) return; const da = [a(0.6784), a(0.6857)].some((e) => t > e - 0.08 && t < e + 0.03), izq = tira(a(0.6986), a(0.7107)), w = act(EL.ladron1LB, 153, y1, t, { dir: izq ? -1 : 1, anda: tira(a(0.6017), a(0.6623)), sostiene: [izq ? 144 : da ? 176 : 174, ri(y1) - 20 + (da ? -3 : 0)], sorpresa: t > a(0.6724), quieto: true }); tea(w.mano[0], w.mano[1], t); }],
  ].sort((p, q) => p[0] - q[0]);
  for (const [, f] of cosas) f();
  for (const e of [a(0.6784), a(0.6857)]) { rayas(182, 122, t, e, 1, 0xffffffff); salta(182, 112, t, e, 7, ARENA, 3, { alto: 3, ancho: 14, dura: 0.6 }); }
  signo('?', 160, 116, t, a(0.6986), P5 + 1);
  T.trampasDelante(R, t, o); T.sueno_(R, t, 0.85);
};

// ── 5 ── Petrie, tumbado en el lodo: se empuja con los dedos y con la punta de los pies, apunta en la libreta, llega a la misma losa y le pone la mano
const PASOS = [[a(0.739), 60], [a(0.7632), 82], [a(0.7713), 82], [a(0.7955), 106], [a(0.8036), 106], [a(0.8238), 126], [a(0.8702), 126], [a(0.8864), 150], [a(0.8945), 150], [a(0.9127), 176], [a(0.9207), 176], [a(0.9369), 202], [a(0.945), 202], [a(0.9611), 226], [a(0.9672), 226], [a(0.9793), 252]];
const p5 = (t) => {
  const x = kl(t, PASOS), an = seMueve(t, PASOS), escribe = t > a(0.8258) && t < a(0.8682), llega = t > a(0.9773), foco = escribe ? [x + 46, 138] : llega ? [258, 134] : [x + 41, 136], o = { encuadre: 'lodo', foco, cuerpo: [x, x + 24] }; T.trampas(R, t, o);
  const w = T.i_arrastra(R, EL.petrieLodoLB, x, 145, t, { dir: 1, anda: an, alarga: escribe ? 0.2 : llega ? 1 : 0.9, sonrisa: llega || escribe, habla: false, pinta: (Q, m) => { if (!escribe && !llega) T.i_lampara(R, m[0] + 3, m[1] - 1, t); } }); if (llega) rayas(w.mano[0] - 1, w.mano[1] - 2, t, a(0.9813), -1, ORO[2]);
  if (escribe) { T.i_lampara(R, x + 49, 143, t); const [mx, my] = w.mano, k = Math.floor((t - a(0.8258)) * 9); R.rect(mx + 1, my - 5, mx + 12, my + 3, K); R.rect(mx + 2, my - 4, mx + 11, my + 2, H('#fff6dc')[0]); for (let i = 0; i < Math.min(8, k); i++) R.pset(mx + 3 + i, my - 2 + [0, 0, 1, 1, 0, 2, 2, 1][i], H('#5a4a3a')[0]); R.linea(mx + 3 + k % 7, my, mx + 6 + k % 7, my - 6, H('#c8483a')[0]); }
  // el lodo que salta de las puntas de los pies y de los dedos a cada empujón
  const LODO = H('#8a6240', '#b08858', '#6e4c30'); PASOS.forEach(([e, X], i) => { if (i % 2 || i > 14) return; salta(X - 1, 146, t, e, 9, LODO, i, { alto: 9, ancho: 26, dura: 0.55 }); salta(X + 40, 146, t, e, 5, LODO, i + 30, { alto: 6, ancho: 16, dura: 0.45 }); });
  T.trampasDelante(R, t, o);
  if (llega) T.i_lampara(R, 262, 154, t);
};
const efectos = [[a(0.0323), 'whoosh'], [a(0.1696), 'toc'], [a(0.2746), 'golpecito'], [a(0.3291), 'avalancha'], [a(0.3392), 'toc'], [a(0.4377), 'toc'], [a(0.4482), 'boing'], [a(0.5387), 'golpecito'], [a(0.5977), 'golpecito'], [a(0.6098), 'cerrojo'], [a(0.6784), 'toc'], [a(0.6857), 'toc'], [a(0.739), 'chof'], [a(0.8278), 'lapiz'], [a(0.8945), 'chof'], [a(0.945), 'chof'], [a(0.9813), 'palmada']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año: (t) => (t < P5 ? null : 1889) });
''')
