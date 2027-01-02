E = {}

# lo que comparten las dos escenas: la sombra pegada a los pies, Atom con su capucha, los que andan, el sueño dorado
COMUN = r'''
const K = T.C.k, FIN = E.duracion, RD = Math.round, cl = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const su = (t, i, f) => { const u = cl((t - i) / (f - i)); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = cl(u); const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const H = (...v) => v.map((q) => hex(q)), charla = (t, v = 7, f = 0) => Math.sin(t * v + f) > 0;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const pon = (x, y, c, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mz(R.pget(x, y), c, u)); };
const sombra = (x, y, w = 7, u = 0.36) => { for (let j = -1; j <= 1; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + j * j * 0.45 < 1) pon(x + i, y + j, K, u); };
const act = (def, x, y, t, o = {}) => { x = RD(x); y = RD(y); if (o.sombra !== false) sombra(x + 7, y + (o.salto ?? 0) * 0, 7); return R.actor(def, x, y, t, o); };
// Atom, siempre con la capucha de lana; o.al: lo que ha saltado (px)
const atom = (x, y, t, o = {}) => { x = RD(x); y = RD(y); if (o.sombra !== false) sombra(x, y, 7 * (o.s ?? 1)); return T.j_atomCapucha(R, x, y - RD(o.al ?? 0), t, o); };
// un camino [[t, x], …]: la x, si anda y hacia dónde
const ruta = (cam, t, dir = 1) => { let x = cam[0][1], anda = false; for (let k = 1; k < cam.length; k++) { const [t0, x0] = cam[k - 1], [t1, x1] = cam[k]; if (t >= t1) { x = x1; continue; } if (t > t0) { x = lerp(x0, x1, (t - t0) / (t1 - t0)); if (x1 !== x0) { anda = true; dir = Math.sign(x1 - x0); } } break; } return { x: RD(x), anda, dir }; };
const va = (def, cam, y, t, o = {}) => { const c = ruta(cam, t, o.dir ?? 1), r = act(def, c.x, y, t, { ...o, dir: c.dir, anda: c.anda, dedo: c.anda ? false : o.dedo }); return { ...c, mano: r.mano }; };
// un trazo grueso con contorno (cañas, palos): [sombra, luz]
const palo = (x0, y0, x1, y1, C2 = H('#7a5230', '#c89a5e'), g = 1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L; for (const bo of [1, 0]) for (let i = 0; i <= n; i++) for (let w = -bo; w <= g + bo; w++) pon(x0 + (x1 - x0) * i / n + nx * w, y0 + (y1 - y0) * i / n + ny * w, bo ? K : typeof C2 === 'function' ? C2(i / n, w) : C2[w > 0 ? 0 : 1]); };
// una flecha de tiza gorda, con su contorno: de (x, y) hacia abajo (d = 1) o hacia arriba (−1), de largo l
const flecha = (x, y, l, d, c, u = 1) => { const q = []; for (let i = 0; i < l; i++) for (let w = -1; w <= 1; w++) q.push([x + w, y + i * d]); for (let i = 0; i < 7; i++) for (let w = -i; w <= i; w++) q.push([x + w, y + (l + 6 - i) * d]); for (const [a, b] of q) for (const [m, n] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) pon(a + m, b + n, K, u); for (const [a, b] of q) pon(a, b, c, u); };
const signo = (k, x, y, c, e = 2) => { for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-2, 0], [2, 0], [0, -2], [0, 2]]) R.icono(k, x + i, y + j, K, K, e); R.icono(k, x, y, c, K, e); };
const gotas = (x, y, t, t0, n = 9, k = 0, f = 1) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const X = x + (hs(i, k, 3) - 0.5) * 34 * u * f, Y = y - (8 + hs(i, k, 4) * 12) * u * 2 * f * (1 - u) ; pon(X, Y, hex(i % 2 ? '#e8fbff' : '#8ad0e8')); pon(X, Y + 1, hex('#4a9ac0')); } };
// lo que pinta() añade al lienzo, devuelto como lista de píxeles [i, color]; el lienzo queda como estaba
const aparte = (pinta) => { const an = R.buf.slice(); pinta(); const B = R.buf, L = []; for (let i = 0; i < 57600; i++) if (B[i] !== an[i]) L.push(i, B[i]); B.set(an); return L; };
const ORO = H('#5e3414', '#96601e', '#d0963a', '#f4c860', '#ffe9a0', '#fffbe0');
const dora = (c) => { const l = (0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255)) / 255; return ORO[cl(Math.floor(l * 5.4 + 0.9), 0, 5)]; };
// la fiesta que vuelve: transparente y dorada, con un barrido de luz; u, la fuerza
const fantasma = (pinta, t, u) => { if (u <= 0) return; const L = aparte(pinta); for (let k = 0; k < L.length; k += 2) { const i = L[k], x = i % 320, y = (i / 320) | 0, c = L[k + 1]; if (u < 1 && by(x, y) > u * 1.25 - (180 - y) * 0.0012) continue; pon(x, y, dora(c), (c === K ? 0.7 : 0.8) + 0.1 * Math.sin(t * 2.6 + x * 0.05 - y * 0.09)); } };
// se los lleva el viento: se doran y se deshacen en motas hacia la derecha; u 0–1
const vuela = (pinta, t, u) => { if (u <= 0) { pinta(); return; } if (u >= 1) return; const L = aparte(pinta); for (let k = 0; k < L.length; k += 2) { const i = L[k], x = i % 320, y = (i / 320) | 0, n = hs(x >> 1, y >> 1, 5), p = cl((u * 1.7 - n * 0.5 - (180 - y) * 0.0012 - (1 - x / 320) * 0.35) / 0.9), c = mz(L[k + 1], dora(L[k + 1]), u * 3.2); if (p <= 0) { pon(x, y, c); continue; } if (p >= 1 || hs(x, y, 8) < 0.35 + p * 0.3) continue; { const X = x + p * p * 84 * (0.5 + n), Y = y - p * 34 * hs(x >> 1, y >> 1, 6) + Math.sin(t * 5 + n * 9) * 3 * p, o = 1 - p ** 3; pon(X, Y, ORO[n > 0.6 ? 5 : n > 0.3 ? 4 : 3], o); if (n > 0.75) pon(X + 1, Y, ORO[3], o); } } };
const nota = (x, y, u, c = ORO[4]) => { const q = cl(Math.min(u * 5, (1 - u) * 3)); if (q <= 0) return; const F = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [2, -1], [2, -2], [2, -3], [2, -4], [3, -4], [4, -3]]; for (const [i, j] of F) for (const [m, n] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) pon(x + i + m, y + j + n, K, q * 0.7); for (const [i, j] of F) pon(x + i, y + j, c, q); };
'''

E['vg-mar'] = ('El mar que subía', '''// VG-MAR (frases 10 y 11): por qué el mar SUBE cuando el hielo crece. Nueve planos:
// 1. (1300) el umbral del almacén: el agua llega a los pies de la niña, que aparta su banquito dos veces, mientras su madre
//    barre el agua en la puerta;
// 2. (1300) la pared de hielo AVANZA por la playa y tumba la estaca que había clavado Atom; la pareja recula;
// 3. el estudio: en la pecera, el hielo de la roca se derrite junto a la lámpara, el agua sube y la ovejita de juguete flota;
// 4. (1320) Atom, con su caña de medir: la flecha dice que el agua debería bajar y el agua le sube por las piernas;
// 5. GAG 5: el bloque de hielo se sienta en el sofá, Atom resbala hacia él y el agua del vaso se inclina hacia el hielo;
// 6. el mismo gesto en la roca: el hielo hunde el suelo con la granja encima y Atom resbala hacia el hielo;
// 7. el mismo gesto en el mar: el hielo tira del agua, y la Luna hace lo mismo;
// 8. (1350) el glaciar crece detrás y el agua delante: la familia saca los bultos por la puerta y salta a la barca;
// 9. (1380) el prado bajo el agua: la línea sube, y Atom encuentra entre las flores el banquito de la niña.''', COMUN + r'''
const AJ_T = {"sube": [[0.0, 0.0], [0.026, 0.0159], [0.09, 0.0863], [0.105, 0.0889], [0.135, 0.1181], [0.169, 0.142], [0.188, 0.1659], [0.211, 0.1792], [0.252, 0.2323], [0.296, 0.2695], [0.357, 0.3358], [0.388, 0.3903], [0.415, 0.4049], [0.429, 0.4181], [0.443, 0.438], [0.497, 0.4858], [0.555, 0.5628], [0.589, 0.5801], [0.598, 0.5894], [0.662, 0.6265], [0.679, 0.6531], [0.705, 0.6703], [0.739, 0.7088], [0.786, 0.7832], [0.808, 0.8057], [0.834, 0.823], [0.882, 0.8894], [0.897, 0.896], [0.919, 0.9186], [0.963, 0.9438], [0.982, 0.9597], [1.0, 1.0]], "sofa": [[0.0, 0.0], [0.057, 0.0394], [0.11, 0.095], [0.134, 0.1086], [0.222, 0.1819], [0.244, 0.2084], [0.266, 0.2423], [0.299, 0.2769], [0.33, 0.304], [0.349, 0.3373], [0.374, 0.3563], [0.406, 0.3977], [0.453, 0.4316], [0.5, 0.4791], [0.52, 0.5056], [0.527, 0.5104], [0.556, 0.5667], [0.563, 0.5857], [0.584, 0.5959], [0.607, 0.621], [0.644, 0.6434], [0.671, 0.6739], [0.72, 0.7051], [0.788, 0.7642], [0.818, 0.7934], [0.855, 0.8436], [0.889, 0.864], [0.897, 0.8904], [0.939, 0.9284], [0.984, 0.9773], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('sube', AJ('sube', f)), b = (f) => en('sofa', AJ('sofa', f));
// los cortes, en la palabra: «which is the strangest», «You and I», «so if it was», «But think», «two things at once», «and with its own
// gravity», «So the more ice», «up to ten feet»
const P2 = a(0.252), P3 = a(0.555), P4 = a(0.786), P5 = b(-0.004), P6 = b(0.222), P7 = b(0.349), P8 = b(0.556), P9 = b(0.782);

// ── 1 ── la niña y su banquito
const alza1 = a(0.03), deja1 = a(0.095), alza2 = a(0.146), deja2 = a(0.225);
const p1 = (t) => {
  const o = { encuadre: 'orilla', camara: 'cerca', banco: false, moja: true, puerta: 0.35, sube: lerp(0.52, 0.72, su(t, 0, a(0.05))) + 0.24 * su(t, a(0.08), P2 - 0.2) };
  T.lago(R, t, o);
  // la madre, en el umbral, barre el agua hacia fuera
  const ba = Math.sin(t * 7), m = act(EL.colonaVG, 206, 157, t, { dir: -1, sostiene: [203 + ba * 3, 148], enfado: t > a(0.1), habla: t > a(0.1) && charla(t, 9) });
  T.c_gagVG(R, m.mano[0], m.mano[1], t, { pieza: 'escoba', dir: -1, barre: true }); gotas(192, 160, t, a(-0.03), 8, 1); gotas(192, 160, t, a(0.06), 8, 2); gotas(192, 160, t, a(0.16), 9, 3);
  // Atom, que recula del agua a saltitos
  const r = ruta([[0, 112], [a(0.0), 112], [a(0.05), 122], [a(0.16), 122], [a(0.225), 158]], t); atom(r.x, 164, t, { dir: r.anda ? 1 : -1, pose: r.anda ? 'camina' : 'senala', cara: 'sorpresa', al: r.anda ? Math.abs(Math.sin(t * 11)) * 4 : 0 });
  // subida al banquito; baja, se lo lleva y vuelve a subirse
  const lleva = (t > alza1 && t < deja1) || (t > alza2 && t < deja2), cx = lerp(150, 178, su(t, alza1 + 0.12, deja1 - 0.08)) + 78 * su(t, alza2 + 0.12, deja2 - 0.08), Y = 162;
  if (lleva) { sombra(cx - 5, Y, 8); const an = R.actor(EL.ninaVG, RD(cx - 13), Y, t, { dir: 1, anda: true, sostiene: [RD(cx + 3), Y - 9], triste: true }); T.e_banquito(R, an.mano[0] + 6, an.mano[1] + 3, { pesa: true }); }
  else { T.e_banquito(R, cx, Y); const cae = t < alza1 ? 1 : t < alza2 ? su(t, deja1, deja1 + 0.12) : su(t, deja2, deja2 + 0.12); R.actor(EL.ninaVG, RD(cx - 7), Y - RD(8 * cae), t, { dir: t > deja2 ? -1 : t > deja1 && t < alza2 - 0.35 ? 1 : -1, sorpresa: t > a(-0.02) && t < alza1 || t > alza2 - 0.35, sonrisa: t > deja1 && t < alza2 - 0.35, brazos: t > alza2 - 0.3 && t < alza2 }); }
  T.lagoDelante(R, t, o);
};

// ── 2 ── la pared de hielo avanza: lo que ya está pintado de la pared se corre hacia la izquierda
const PIE = [[84, 119], [86, 108], [89, 90], [91, 75], [95, 68], [98, 63], [108, 60], [114, 55], [116, 46], [117, 43], [124, 42], [128, 43], [132, 37], [138, 34], [142, 27], [150, 25], [160, 25], [168, 28], [175, 28], [180, 21], [190, 18], [196, 8], [320, 8]];
const techo = new Int16Array(320).fill(200); for (let k = 1; k < PIE.length; k++) for (let x = PIE[k - 1][0]; x < Math.min(320, PIE[k][0]); x++) techo[x] = RD(lerp(PIE[k - 1][1], PIE[k][1], (x - PIE[k - 1][0]) / (PIE[k][0] - PIE[k - 1][0])));
const orilla = (x) => x > 84 ? 119 : RD(lerp(131, 120, cl((x - 44) / 40)));
const avanza = (d) => { if (d <= 0) return; const B = R.buf, F = B.slice(); for (let x = 84 - d; x < 320; x++) { const s = Math.min(319, RD(x + d * (319 - x) / (235 + d))), y0 = techo[s], y1 = orilla(x); for (let y = y0; y <= y1; y++) { const ys = y > 118 ? 236 - y : y; B[y * 320 + x] = F[ys * 320 + s]; } if (x < 86) pon(x, y1 + 1, hex('#24486a'), 0.6); } };
const HI = H('#2a5a80', '#4a86a8', '#6ab0cc', '#a0d4e6', '#d4f0f8', '#ffffff');
const bloque = (x, y, r, k = 0) => { x = RD(x); y = RD(y); sombra(x, y, r + 2); for (let j = -RD(r * 1.5); j <= 0; j++) for (let i = -r; i <= r; i++) { const w = r * (1 - Math.max(0, -j - r * 0.9) / (r * 0.8)) + (hs(j, k) - 0.5); if (Math.abs(i) > w) continue; const bo = Math.abs(i) > w - 1 || j === -RD(r * 1.5); pon(x + i, y + j, bo ? hex('#1c3450') : HI[cl(Math.floor(3.4 - i / r * 1.3 - j / r * 0.9 + (hs(x * 0 + (i >> 1), j >> 1, k) - 0.5) * 1.6), 1, 5)]); } };
const choca = a(0.44);
const p2 = (t) => {
  const g = T.egede(R, t, { encuadre: 'caballos', vacio: true, cae: a(0.47) });
  // avanza a empujones, con un temblor; la estaca de Atom marca hasta dónde llegaba
  const u = tramo(t, P2 - 0.3, P3 + 0.2), d = RD(30 * (u + 0.028 * Math.sin(u * 40)));
  avanza(d); const f = 84 - d; for (const [dx, y, r, k] of [[14, 128, 6, 1], [4, 130, 5, 2], [27, 126, 5, 3]]) bloque(f + dx, y + Math.sin(u * 20 + k), r, k);
  for (let i = 0; i < 12; i++) { const q = (t * 1.3 + hs(i, 1, 4)) % 1; pon(f + 2 + hs(i, 2, 4) * 40, 70 + hs(i, 3, 4) * 20 + q * 46, HI[4 + (i & 1)], 1 - q * 0.6); }
  const cae = su(t, choca, choca + 0.35) + 0.06 * Math.sin((t - choca) * 20) * (t > choca && t < choca + 0.8 ? 1 : 0), ex = 56 - 4 * cae, ey = 138, an = -Math.PI / 2 - cae * 1.35, X = ex + Math.cos(an) * 30, Y = ey + Math.sin(an) * 30; sombra(ex, ey, 4); palo(ex, ey, X, Y);
  for (let i = 0; i < 13; i++) for (let j = 0; j < 8 - i * 0.35; j++) { const q = Math.sin(t * 7 - i * 0.7) * 1.2, px = X + (cae > 0.5 ? i * 0.4 : -i) , py = Y + (cae > 0.5 ? -i * 0.5 + j : j + 1 + q); pon(px, py, j === 0 || i === 12 || j >= 7 - i * 0.35 ? K : hex((i + j) % 5 ? '#c84a36' : '#e8765a')); }
  // la pareja recula, sin dejar de mirar
  const c1 = ruta([[P2, 138], [a(0.3), 138], [a(0.37), 124], [a(0.44), 124], [a(0.52), 104]], t), c2 = ruta([[P2, 158], [a(0.31), 158], [a(0.38), 143], [a(0.45), 143], [a(0.53), 122]], t);
  act(EL.colonoVG, c1.x, 152, t, { dir: 1, anda: c1.anda, dedo: !c1.anda && t < a(0.44), sorpresa: true });
  act(EL.colonaVG, c2.x, 157, t, { dir: 1, anda: c2.anda, sorpresa: true, brazos: !c2.anda && t > a(0.44) });
  const r = ruta([[P2, 74], [a(0.36), 74], [a(0.4), 64], [choca, 64], [choca + 0.7, 82]], t, 1), al = t > choca && t < choca + 0.5 ? Math.sin((t - choca) * 6.28) * 9 : 0;
  atom(r.x, lerp(158, 168, su(t, choca, choca + 0.6)), t, { dir: 1, pose: t > choca && t < choca + 0.6 ? 'brazos' : r.anda ? 'camina' : 'senala', cara: t > a(0.34) ? 'sorpresa' : 'normal', al });
  T.egedeDelante(R, t, { encuadre: 'caballos', vacio: true });
};

// ── 3 ── la pecera: el hielo que se derrite sobre la roca sube el agua
const X0 = 110, X1 = 246, YB = 163, YT = 88, tierra = (x) => x > 190 ? 122 - Math.sin((x - 190) * 0.2) * 1.2 : x > 172 ? lerp(143, 122, cl((x - 172) / 18)) + (hs(x >> 1, 3) - 0.5) * 2 : lerp(161, 143, cl((x - 116) / 18)) + Math.sin(x * 0.4) * 0.6;
const pecera = (t, u) => {
  sombra((X0 + X1) / 2, YB + 1, 74, 0.5); const nv = lerp(151, 128, u);
  for (let y = YT; y <= YB; y++) for (let x = X0; x <= X1; x++) {
    const rin = Math.max(0, 5 - (YB - y)), i0 = X0 + rin * rin * 0.35, i1 = X1 - rin * rin * 0.35; if (x < i0 || x > i1) continue;
    const s = tierra(x), n = nv + Math.sin(x * 0.17 + t * 3) * 0.9; let c = null;
    if (x < i0 + 2 || x > i1 - 2 || y > YB - 2) c = hex(x < i0 + 1 || x > i1 - 1 || y === YB ? '#5a8aa4' : '#c4e6f0');
    else if (y >= s) { const v = hs(x >> 2, y >> 1, 7) * 1.6 + (y - s < 2 ? 1.7 : 1.1 - (y - s) * 0.03) + by(x, y) * 0.7; c = H('#3a3c48', '#565862', '#74767e', '#94969c', '#b4b6ba')[cl(Math.floor(v), 0, 4)]; if (x > 126 && x < 174 && y - s < 3) c = hex(hs(x, y, 2) > 0.5 ? '#6a9a4a' : '#8aba5a'); if (y > n) c = mz(c, hex('#2a7aac'), 0.42); }
    else if (y > n) c = y < n + 1.4 ? hex('#e8fbff') : mz(H('#2a7aac', '#3a92c0', '#5ab0d4')[cl(Math.floor(2.6 - (y - n) * 0.09 + by(x, y) * 0.8), 0, 2)], R.pget(x, y), 0.12);
    else c = mz(R.pget(x, y), hex('#bfe4f0'), 0.13);
    R.pset(x, y, c);
  }
  // la casita de turba en la playa y la ovejita, que acaba flotando
  const hx = 131, hy = 145; for (let j = 0; j < 17; j++) for (let i = 0; i < 24; i++) { const te = j < 8, w = te ? j * 1.4 + 3 : 11; if (Math.abs(i - 11.5) > w) continue; const bo = Math.abs(i - 11.5) > w - 1 || j === 0; let c = bo ? K : te ? H('#4a7a34', '#6a9a4a', '#8ec05a')[cl(Math.floor(hs(i, j, 9) * 2 + (j < 3 ? 1 : 0)), 0, 2)] : hex((i + (j & 2)) % 5 ? '#8a6a4a' : '#6a5038'); if (!te && i > 13 && i < 18 && j > 10) c = hex('#2c1c18'); if (!te && i > 5 && i < 10 && j > 9 && j < 14) c = hex('#ffd070'); const Y = hy - 16 + j; R.pset(hx + i, Y, Y > nv ? mz(c, hex('#2a7aac'), 0.5) : c); }
  const flota = nv < 141, oy = Math.min(143, nv + 3 + Math.sin(t * 4) * 1); T.c_oveja(R, 164 - (flota ? (141 - nv) * 0.5 : 0), oy, t, { dir: -1, bala: flota && charla(t, 8), sombra: false, mojada: flota, escala: 1 });
  for (let x = 142; x < 178; x++) for (let y = RD(nv); y < nv + 5; y++) if (tierra(x) > y) pon(x, y, y < nv + 1 ? hex('#e8fbff') : hex('#3a92c0'), y < nv + 1 ? 1 : 0.55);
  // el bloque de hielo, que mengua; el charco y los hilos de agua
  const w = lerp(25, 9, u), al = lerp(33, 8, u), cx = 217; for (let j = 0; j <= al; j++) for (let i = -Math.ceil(w); i <= w; i++) { const q = j / al, m = w * (q > 0.78 ? 1 - (q - 0.78) * 1.7 : 1) + Math.sin(j * 0.8 + 2) * 0.8; if (Math.abs(i) > m) continue; const bo = Math.abs(i) > m - 1 || j > al - 1, v = 2.7 - i / w * 1.1 + q * 1.3 + (hs(i >> 2, j >> 2, 4) - 0.5) * 1.3 + (Math.abs((i + j * 0.6 + 60) % 13) < 1.4 ? 1.2 : 0); pon(cx + i, tierra(cx + i) - j, bo ? hex('#2a5a80') : HI[cl(Math.floor(v), 1, 5)]); }
  for (let k = 0; k < 7; k++) { const q = (t * 0.9 + k / 7) % 1, x = lerp(196, 172, q), y = tierra(x) - 1; if (y < nv) for (let e = 0; e < 4; e++) pon(x + e, tierra(x + e) - 1, hex(e ? '#8ad4ee' : '#ffffff')); const gx = cx - w * 0.8 + hs(k, 2) * w * 1.6, gy = 122 - al * (1 - q); pon(gx, gy, HI[5]); pon(gx, gy + 1, HI[3]); }
  // el borde del cristal y sus brillos
  for (let x = X0; x <= X1; x++) { pon(x, YT, hex('#eafcff')); pon(x, YT + 1, hex('#7ab4cc'), 0.8); pon(x, YT - 1, hex('#5a8aa4')); } for (let j = 0; j < 46; j++) { pon(X0 + 7 + j * 0.1, YT + 8 + j, hex('#ffffff'), 0.55); if (j < 30) pon(X0 + 10 + j * 0.1, YT + 8 + j, hex('#ffffff'), 0.3); if (j < 24) pon(X1 - 8, YT + 30 + j, hex('#ffffff'), 0.4); }
};
const p3 = (t) => {
  const o = { camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] }; T.estudio(R, t, o);
  const u = su(t, a(0.61), a(0.765)); pecera(t, u);
  // el calor de la lámpara, en ondas hacia el hielo
  for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; for (let j = 0; j < 16; j++) { const X = 262 - q * 26 + Math.sin(j * 0.8 + t * 4) * 1.8, Y = 92 + j + q * 6; pon(X, Y, hex('#ffcf70'), Math.sin(q * 3.14) * 0.75); pon(X + 1, Y, hex('#ff9a3a'), Math.sin(q * 3.14) * 0.6); } }
  const s = t > a(0.72); atom(74, 169, t, { s: 2, dir: 1, pose: s ? 'brazos' : 'senala', cara: s ? 'sorpresa' : 'sonrisa', habla: E.energia(t) });
};

// ── 4 ── la caña de medir: debería bajar, y sube
const deb = a(0.878), rasca = a(0.945);
const p4 = (t) => {
  const v = tramo(t, P4 - 0.2, a(0.95)), o = { encuadre: 'orilla', sube: lerp(0.32, 0.7, v), glaciar: lerp(0, 0.8, su(t, P4, a(0.9))) }; T.lago(R, t, o);
  act(EL.vecino3VG, 196, 150, t, { dir: -1, sorpresa: t > deb, dedo: t < deb, habla: charla(t) && t < deb }); va(EL.ninoVG, [[P4, 246], [P4 + 1.4, 218]], 155, t, { dir: -1, triste: t > deb });
  T.lagoDelante(R, t, o);
  // primer término: la caña a franjas y Atom; donde el decorado tiene agua, los moja y sube por ellos
  const S = 170, cx = 104, F = R.buf.slice(), agua = (x, y) => { const c0 = F[y * 320 + x], b0 = (c0 >> 16) & 255; return b0 > (c0 & 255) + 18 && b0 > ((c0 >> 8) & 255) - 4; }, W = lerp(171, 161, su(t, a(0.84), P5 - 0.4)), moja = t > a(0.84);
  palo(cx, S - 4, cx, 98, (q) => Math.floor(q * 8) % 2 ? hex('#e8e0cc') : hex('#c84a36'), 4);
  const r = atom(72, S, t, { s: 2, dir: t < rasca ? 1 : -1, pose: t < a(0.855) ? 'saluda' : t < rasca ? 'senala' : 'piensa', cara: t > rasca ? 'triste' : t > deb ? 'sorpresa' : 'normal' });
  if (moja) for (let x = 44; x < 118; x++) { const n = W + Math.sin(x * 0.3 + t * 3) * 0.8; for (let y = Math.floor(n); y < S + 3; y++) if (R.buf[y * 320 + x] !== F[y * 320 + x]) pon(x, y, y - n < 1 ? hex('#e8fbff') : agua(x, y) ? F[y * 320 + x] : H('#24587c', '#2e6c92', '#3e84a8')[(hs(x >> 2, y >> 1, 1) * 3) | 0], y - n < 1 ? 1 : 0.8); }
  if (moja) for (const [dx, w] of [[72, 15], [cx - 2, 9]]) for (let k = -w; k <= w; k++) for (const e of [0, 1]) if ((k + RD(t * 6) + e * 2) % 5 > 1) pon(dx + k * (1 + e * 0.3), W + Math.sqrt(Math.max(0, 1 - (k / w) ** 2)) * (3 + e * 3), hex('#e8fbff'), 0.85 - e * 0.3);
  // la flecha de tiza, hacia abajo, donde tendría que ir; y el agua, hacia arriba
  const fl = su(t, deb, deb + 0.25) * (1 - su(t, rasca + 0.1, rasca + 0.3)); if (fl > 0) flecha(122, 116 + RD(Math.sin(t * 8) * 2), 16, 1, hex('#f4f0e0'), fl);
  const fu = su(t, rasca + 0.2, rasca + 0.4); if (fu > 0) flecha(122, 148 - RD(Math.sin(t * 8) * 2), 16, -1, hex('#7ae0ff'), fu);
  if (t > rasca + 0.1) signo('?', 66, 106 + RD(Math.sin(t * 5)), hex('#ffe08a'), 2);
};

// ── 5 ── GAG 5: el hielo se sienta
const golpe = b(0.079);
const p5 = (t) => {
  const pizarra = (R2, t2, [x0, y0]) => { const TZ = H('#e8f0e4', '#9ab8a8', '#a8dcf0'); for (let i = 0; i <= 78; i++) { const x = x0 + 6 + i, m = i < 30 ? y0 + 50 + Math.sin(i * 0.8 + t2 * 2) * 1.2 : y0 + 50 - Math.sin(cl((i - 30) / 46) * 2.6) * 26 + (hs(i, 2) - 0.5) * 1.5; R2.pset(x, RD(m), i < 30 ? TZ[2] : TZ[0]); if (i >= 30) { R2.pset(x, RD(m) + 1, TZ[1]); if (i % 4 === 0) R2.linea(x, RD(m) + 4, x - 3, RD(m) + 9, TZ[1]); } } for (let k = 0; k < 60; k++) R2.pset(RD(x0 + 18 + Math.cos(k * 0.105) * 7), RD(y0 + 18 + Math.sin(k * 0.105) * 7), TZ[k % 5 ? 0 : 1]); };
  T.estudio(R, t, { sin: ['lupa'], pizarra });
  const q = t < golpe ? 0.3 * tramo(t, golpe - 0.45, golpe) : 0.3 + 0.7 * tramo(t, golpe, golpe + 1.7), tem = t > golpe && t < golpe + 0.3 ? RD(Math.sin(t * 60) * 1.5) : 0;
  const g = T.c_sofa(R, 176, 172 + tem, t, { escala: 2, sienta: q }), sal = t > golpe ? Math.max(0, Math.sin((t - golpe) * 7)) * 12 * (t < golpe + 0.45 ? 1 : 0) : 0, frio = t > golpe + 1.9 ? RD(Math.sin(t * 40) * 0.8) : 0;
  const pega = t > golpe + 0.35, fin = t > b(0.17);
  atom(g.atom[0] + frio, g.atom[1] - sal, t, { s: 2, sombra: false, dir: 1, pose: t < golpe - 0.3 ? 'saluda' : !pega || t < golpe + 1.6 ? 'brazos' : fin ? 'senala' : 'quieto', cara: t < golpe - 0.35 ? 'sonrisa' : t < golpe + 1.6 ? 'sorpresa' : fin ? 'guino' : 'triste', habla: fin ? E.energia(t) : 0 });
  // la órbita de Atom señala el vaso: el agua se inclina hacia el hielo
  const an = tramo(t, b(0.158), b(0.182)); if (an > 0) T.AT.anillo(R, g.vaso[0], g.vaso[1], 17, 19, t, an);
};

// ── 6 ── el mismo gesto, en la roca
const p6 = (t) => {
  const h1 = su(t, P6 + 0.1, b(0.325)), o = { encuadre: 'corte', camara: 'cerca', hielo: h1 }, g = T.lago(R, t, o);
  // el peso: tres flechas doradas que empujan la roca hacia abajo, con el suelo
  const e = su(t, b(0.25), b(0.262)); if (e > 0) for (const [i, x] of [142, 208, 274].entries()) flecha(x, g.sueloEn(x) + 6 + RD(((t * 1.6 + i * 0.2) % 1) * 5), 11, 1, hex('#ffd34a'), e);
  act(EL.colonaVG, 182, g.sueloEn(189), t, { dir: 1, sorpresa: true, brazos: t > b(0.28) && charla(t, 5) });
  const x = lerp(214, 266, su(t, b(0.245), b(0.325))), de = t > b(0.245) && t < b(0.325); atom(x, g.sueloEn(x) + 1, t, { dir: 1, pose: de ? 'brazos' : 'piensa', cara: de ? 'sorpresa' : t < b(0.245) ? 'normal' : 'triste' });
  if (de) for (let k = 0; k < 5; k++) pon(x - 9 - k * 3, g.sueloEn(x - 9 - k * 3) - 1 - hs(k, RD(t * 9)) * 3, hex('#e8fbff'), 0.8);
};

// ── 7 ── y en el mar: tira el hielo, tira la Luna
const luna = b(0.47);
const p7 = (t) => {
  const o = { encuadre: 'corte', hielo: lerp(0.3, 1, su(t, P7, b(0.44))), tira: su(t, b(0.385), b(0.42)), luna: su(t, luna, luna + 0.6) }, g = T.lago(R, t, o);
  const r = ruta([[P7, 122], [b(0.4), 122], [b(0.45), 158]], t); const s = g.sueloEn(r.x);
  atom(r.x, s + 1, t, { dir: r.anda ? 1 : t > luna ? -1 : 1, pose: r.anda ? 'camina' : t > luna ? 'saluda' : 'senala', cara: r.anda ? 'sorpresa' : t > luna ? 'sonrisa' : 'normal', al: r.anda ? Math.abs(Math.sin(t * 10)) * 3 : 0 });
  if (t > luna) { const u = tramo(t, luna, luna + 0.7); T.AT.anillo(R, 60, 34, 21, 21, t, u); }
};

// ── 8 ── (1350) la mudanza
const salta = b(0.672), dentro = b(0.692);
const p8 = (t) => {
  const o = { encuadre: 'almacen', sube: 0.16 * tramo(t, P8, salta) + 0.72 * su(t, b(0.68), b(0.765)), glaciar: lerp(0.25, 1, su(t, P8, b(0.66))), carga: t < P8 + 1.25 ? 0.2 : t < P8 + 2.45 ? 0.4 : 0.6 }, g = T.costa(R, t, o), Y = RD(g.suelo);
  const mira = t > b(0.6) && t < b(0.655), sb = t > b(0.695);
  R.actor(EL.colonaVG, 110, Y, t, { dir: mira ? 1 : sb ? -1 : 1, sorpresa: mira, triste: sb, brazos: t < P8 + 2.6 && ((t - P8) % 1.2) > 0.7 });
  const at = atom(141, Y, t, { sombra: false, dir: 1, pose: mira ? 'saluda' : t < salta ? 'sostiene' : 'senala', cara: mira || sb ? 'sorpresa' : 'normal' });
  // el padre saca los bultos y, cuando el agua crece, salta a la barca
  const j = tramo(t, salta, dentro), en0 = j <= 0, px = lerp(g.puerta[0], 170, j), py = lerp(g.puerta[1], Y, j) - Math.sin(j * Math.PI) * 15;
  const p = R.actor(EL.colonoVG, RD(px), RD(py), t, { dir: j >= 1 && sb ? 1 : -1, sostiene: en0 && t < P8 + 2.7, brazos: j > 0 && j < 1, sorpresa: sb, dedo: j >= 1 && t > b(0.73) });
  for (const [t0, k] of [[P8 + 0.2, 'cesta'], [P8 + 1.4, 'saco']]) { const u = tramo(t, t0 + 0.45, t0 + 1.05); if (t > t0 && u < 1) { const x = lerp(p.mano[0] - 3, 122, u), y = lerp(p.mano[1] + 3, Y - 7, u) - Math.sin(u * Math.PI) * 20; T.k_bulto(R, RD(x), RD(y), k, t); } }
  T.costaDelante(R, t, o); gotas(188, g.agua + 5, t, dentro - 0.05, 12, 5, 1.2);
};

// ── 9 ── (1380) el prado bajo el agua
const coge = b(0.93);
const p9 = (t) => {
  const o = { encuadre: 'hundido', sube: lerp(0.06, 0.86, su(t, P9, b(0.885))), barcaX: lerp(96, 236, tramo(t, P9, FIN)) }, g = T.costa(R, t, o);
  const c = ruta([[P9, 46], [b(0.915), 142]], t), ya = t > coge, m = su(t, coge, coge + 0.45);
  const L = aparte(() => { const paso = c.anda ? Math.abs(Math.sin(t * 4)) * 5 : 0; if (!ya) T.e_banquito(R, 164, 160); const r = atom(c.x, 160, t, { dir: 1, pose: ya ? 'brazos' : c.anda ? 'camina' : 'piensa', cara: ya ? 'triste' : c.anda ? 'normal' : 'sorpresa', al: paso }); if (ya) T.e_banquito(R, lerp(164, 144, m), lerp(160, 141, m), { pesa: true }); });
  for (let k = 0; k < L.length; k += 2) pon(L[k] % 320, (L[k] / 320) | 0, mz(L[k + 1], hex('#3aa8b0'), 0.18));
  for (let k = 0; k < 7; k++) { const q = (t * 0.55 + k / 7) % 1, yy = 138 - q * 66, xx = c.x + 5 + Math.sin(t * 3 + k * 2) * 3 + k % 3, rr = 1 + (k % 3) * 0.7; if (yy > g.linea + 4) for (let i = 0; i < 14; i++) pon(xx + Math.cos(i * 0.45) * rr, yy + Math.sin(i * 0.45) * rr, hex('#e8fbff'), 0.9); }
  T.costaDelante(R, t, o);
};

const año = (t) => t < P3 ? 1300 : t < P4 ? null : t < P5 ? 1320 : t < P8 ? null : t < P9 ? 1350 : 1380;
const efectos = [[0.5, 'ola'], [alza1, 'chof'], [deja1, 'golpecito'], [deja2, 'golpecito'], [P2 + 0.2, 'avalancha'], [choca, 'toc'], [choca + 0.1, 'boing'], [a(0.62), 'burbujas'], [a(0.73), 'chof'], [a(0.83), 'ola'], [deb, 'lapiz'], [golpe - 0.45, 'whoosh'], [golpe, 'boom'], [golpe + 0.2, 'boing'], [golpe + 1.2, 'burbujas'], [b(0.165), 'brillo'],
  [b(0.25), 'avalancha'], [b(0.29), 'whoosh'], [b(0.39), 'ola'], [luna, 'brillo'], [P8 + 0.65, 'whoosh'], [P8 + 1.25, 'golpecito'], [P8 + 2.45, 'golpecito'], [salta, 'boing'], [dentro, 'chof'], [b(0.72), 'ola'], [P9 + 0.4, 'burbujas'], [b(0.86), 'burbujas'], [coge, 'toc']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, año });
''')

E['vg-cierre'] = ('El cierre', '''// VG-CIERRE (frases 22–24): calma y emoción. Ocho planos:
// 1. (2026) dos visitantes suben por el camino hasta la iglesia sin techo; ella entra por la puerta y Atom los sigue;
// 2. (2026) por dentro: ella mira el fiordo por la ventana del este; un cordero pasta donde estaban los invitados;
// 3. (2026) la familia abre el portillo y las ovejas salen en fila, con Atom montado en una;
// 4. (2026) la niña le da hierba a una oveja junto a las piedras viejas; la oveja le quita la flor a Atom;
// 5. la fiesta de 1408 vuelve, transparente y dorada: el corro gira alrededor de los novios y Atom baila con ellos;
// 6. (1408) la tarde de la boda, de paseo por el prado; en «a beautiful day» se los lleva el viento, en motas de oro;
// 7. (1410) la orilla que saluda al barco; uno da un paso con su saco y se queda;
// 8. al caer la tarde, Atom se quita la capucha, la deja doblada en la piedra y mira a cámara.''', COMUN + r'''
const AJ_T = {"hoy": [[0.0, 0.0], [0.041, 0.0196], [0.094, 0.0647], [0.127, 0.1069], [0.149, 0.1206], [0.176, 0.149], [0.209, 0.1931], [0.24, 0.2245], [0.27, 0.2696], [0.292, 0.2794], [0.325, 0.3235], [0.338, 0.3314], [0.377, 0.3667], [0.423, 0.403], [0.437, 0.4216], [0.478, 0.5157], [0.502, 0.5334], [0.529, 0.5628], [0.578, 0.5971], [0.611, 0.6383], [0.635, 0.651], [0.642, 0.6618], [0.684, 0.6942], [0.79, 0.7961], [0.81, 0.8255], [0.863, 0.8785], [0.877, 0.8853], [0.933, 0.9363], [0.96, 0.953], [1.0, 1.0]], "finales": [[0.0, -0.0], [0.027, 0.016], [0.087, 0.0729], [0.103, 0.0943], [0.119, 0.1406], [0.146, 0.1583], [0.184, 0.2117], [0.271, 0.2633], [0.298, 0.3042], [0.326, 0.322], [0.374, 0.3452], [0.402, 0.3701], [0.472, 0.4679], [0.518, 0.5017], [0.558, 0.5462], [0.593, 0.5747], [0.713, 0.6654], [0.736, 0.7313], [0.793, 0.7757], [0.822, 0.8202], [0.977, 0.9359], [1.0, 1.0]], "pregunta": [[0.0, -0.0], [0.024, 0.0123], [0.09, 0.0617], [0.168, 0.1482], [0.234, 0.187], [0.282, 0.2205], [0.312, 0.2417], [0.342, 0.2699], [0.396, 0.3387], [0.414, 0.3669], [0.474, 0.4922], [0.554, 0.5257], [0.633, 0.6122], [0.649, 0.6545], [0.686, 0.6915], [0.761, 0.7762], [0.846, 0.8309], [0.915, 0.8909], [0.931, 0.9244], [0.952, 0.9332], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('hoy', AJ('hoy', f)), b = (f) => en('finales', AJ('finales', f)), c = (f) => en('pregunta', AJ('pregunta', f));
// los cortes, en la palabra: «without a roof», «And not far away», «began raising», «What stays», «endings», «And now let me», «would you»
const P2 = a(0.27), P3 = a(0.478), P4 = a(0.79), P5 = b(-0.004), P6 = b(0.472), P7 = c(-0.004), P8 = c(0.474);

// ── 1 ── hoy: suben hacia la puerta y ella entra
const entra = a(0.19);
const p1 = (t) => {
  const o = { encuadre: 'fuera', epoca: 'hoy', visitantes: false }; T.iglesia(R, t, o);
  const u = tramo(t, 0.1, entra), v = tramo(t, entra, entra + 0.8);
  if (v < 1) { const X = lerp(16, 67, u), Y = lerp(172, 137, u) - v * 5; if (v <= 0) act(EL.visitanteVG, X, Y, t, { dir: 1, anda: true, sonrisa: true }); else { const L = aparte(() => R.actor(EL.visitanteVG, RD(X), RD(Y), t, { dir: 1, anda: true })); for (let k = 0; k < L.length; k += 2) pon(L[k] % 320, (L[k] / 320) | 0, mz(L[k + 1], hex('#262a38'), v), 1 - v * v); } }
  const v2 = va(EL.visitante2VG, [[0.6, -14], [a(0.17), 38]], RD(lerp(178, 162, tramo(t, 0.6, a(0.17)))), t, { dir: 1, sostiene: t > a(0.19), sonrisa: true });
  if (t > a(0.19)) { const [mx, my] = v2.mano; R.rect(mx, my - 5, mx + 5, my + 2, K); R.rect(mx + 1, my - 4, mx + 4, my + 1, hex('#8ad0f0')); if (t > a(0.225) && t < a(0.225) + 0.15) for (let k = 0; k < 8; k++) for (let r = 4; r < 9; r++) pon(mx + 3 + Math.cos(k * 0.785) * r, my - 2 + Math.sin(k * 0.785) * r, hex('#ffffff')); }
  // Atom llega por el prado, se para y señala los muros
  const r = ruta([[0, 236], [a(0.09), 158]], t, -1), se = t > a(0.13); atom(r.x, 160, t, { dir: r.anda || !se ? -1 : -1, pose: r.anda ? 'camina' : se && t < a(0.22) ? 'senala' : 'saluda', cara: 'sonrisa', habla: 0 });
  // una oveja que cruza por delante, a lo suyo
  T.c_oveja(R, lerp(262, 214, tramo(t, 0, P2)), 172, t, { dir: -1, anda: Math.sin(t * 1.3) > -0.4, come: Math.sin(t * 1.3) <= -0.4 });
  T.iglesiaDelante(R, t, o);
};

// ── 2 ── la hierba donde estaban los invitados
const MATAS = [[62, 141, 1], [92, 142, 2], [216, 142, 3], [243, 143, 4], [76, 153, 5], [229, 154, 6], [58, 166, 7], [118, 168, 8], [190, 168, 9], [246, 169, 10]];
const mataFlor = (x, y, k, t) => { for (let i = -5; i <= 5; i++) { const l = 10 + hs(i, k) * 9 - Math.abs(i), w = Math.sin(t * 2.2 + x * 0.05 + i * 0.3) * 2.2; for (let j = 0; j < l; j++) pon(x + i + w * (j / l) ** 2 + i * 0.05 * j, y - j, H('#3e6a34', '#5a8a42', '#86b656', '#b8dc78')[cl(Math.floor(j / l * 3 + hs(i, k, 2)), 0, 3)]); if (i % 3 === 0) { const X = x + i * 1.2 + w, Y = y - l - 1, F = hex(k % 2 ? '#ffffff' : '#ff9ac8'); for (const [m, n] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pon(X + m, Y + n, F); pon(X, Y, hex('#ffd34a')); } } };
const p2 = (t) => {
  const o = { encuadre: 'dentro', epoca: 'hoy' }; T.iglesia(R, t, o);
  for (const [x, y, k] of MATAS) if (y < 150) mataFlor(x, y, k, t);
  const v = va(EL.visitanteVG, [[P2 - 0.3, 100], [a(0.355), 150]], RD(lerp(152, 134, su(t, P2 - 0.3, a(0.355)))), t, { dir: 1, dedo: t > a(0.4), sonrisa: true });
  for (const [x, y, k] of MATAS) if (y > 150 && y < 160) mataFlor(x, y, k, t);
  T.c_oveja(R, 206, 160, t, { dir: -1, come: true, escala: 1 });
  // Atom va de mata en mata; en «guests once stood» se vuelve hacia la hierba y la acaricia
  const r = ruta([[P2, 74], [a(0.36), 140]], t); atom(r.x, 163, t, { dir: r.anda ? 1 : -1, pose: r.anda ? 'camina' : t > a(0.42) ? 'senala' : 'quieto', cara: t > a(0.42) ? 'sonrisa' : 'sorpresa' });
  for (const [x, y, k] of MATAS) if (y >= 160) mataFlor(x, y, k, t);
  // dos mariposas entre las flores
  for (const k of [0, 1]) { const X = 120 + k * 70 + Math.sin(t * 1.1 + k * 2) * 26, Y = 120 + Math.sin(t * 2.3 + k) * 9, w = Math.sin(t * 16 + k) > 0 ? 2 : 1; for (let i = 1; i <= w; i++) for (const s of [-1, 1]) { pon(X + s * i, Y - i, hex(k ? '#ffffff' : '#ffb03a')); pon(X + s * i, Y - i + 1, hex(k ? '#d0e0ff' : '#e87a2a')); } pon(X, Y, K); }
  T.iglesiaDelante(R, t, o);
};

// ── 3 ── las ovejas otra vez
const abre0 = a(0.5), abre1 = a(0.76), SU = 4;
const p3 = (t) => {
  const o = { encuadre: 'hoy', abre: tramo(t, abre0, abre1) }, g = T.vecinos(R, t, o), ab = o.abre;
  act(EL.ganaderaVG, 84, 156, t, { dir: 1, dedo: ab > 0.3, habla: ab > 0.3 && charla(t), sonrisa: true });
  act(EL.ganaderoVG, 106, 156, t, { dir: 1, sostiene: ab < 0.34 ? g.tirador : false, sonrisa: true, brazos: ab > 0.5 && charla(t, 5) });
  act(EL.ganaderaNinaVG, 62, 158, t, { dir: 1, brazos: ab > 0.25, salto: ab > 0.25 ? RD(Math.abs(Math.sin(t * 7)) * 4) : 0, sonrisa: true });
  const v = g.ovejas[SU], ox = v.x ?? v[0], oy = v.y ?? v[1], M0 = ov0; const lista = ab > M0, j = tramo(ab, M0, M0 + 0.06);
  atom(lerp(196, ox, j), lerp(160, oy - 8, j) - Math.sin(j * 3.14) * 12, t, { dir: lista ? 1 : -1, sombra: !lista, pose: lista ? 'brazos' : 'saluda', cara: lista && j < 1 ? 'sorpresa' : 'sonrisa', al: lista && j >= 1 && ab < 0.97 ? Math.abs(Math.sin(t * 12)) * 2 : 0 });
  T.vecinosDelante(R, t, o);
};
const ov0 = 0.5;

// ── 4 ── la niña y la oveja, junto a las piedras de los vikingos
const roba = a(0.9);
const p4 = (t) => {
  const o = { encuadre: 'hoy', camara: 'cerca' }, g = T.vecinos(R, t, o);
  act(EL.ganaderoVG, 88, 158, t, { dir: -1, sostiene: [g.piedra[0] - 2, g.piedra[1] + 6], habla: charla(t) && t < roba, sonrisa: true });
  const n = act(EL.ganaderaNinaVG, 142, 160, t, { dir: 1, sostiene: true, sonrisa: true, sorpresa: t > roba && t < roba + 0.7, salto: t > roba + 0.7 ? RD(Math.abs(Math.sin(t * 7)) * 3) : 0 }), [mx, my] = n.mano; for (let i = -4; i <= 4; i++) { R.linea(mx + 1, my + 1, mx + 3 + i, my - 9 + Math.abs(i), hex(i % 2 ? '#c8ec78' : '#2e5a28')); if (i % 3 === 0) pon(mx + 3 + i, my - 10 + Math.abs(i), hex('#ffffff')); }
  const ox = lerp(222, 172, su(t, P4 - 0.3, a(0.85))) + 18 * su(t, a(0.885), roba); const gira = t > a(0.88);
  const ov = T.c_oveja(R, ox, 161, t, { dir: gira ? 1 : -1, anda: t < a(0.85) || (t > a(0.885) && t < roba), come: false, escala: 1.4, mira: false });
  const ac = tramo(t, roba + 0.9, roba + 1.5), r = atom(lerp(224, 219, ac), 163, t, { dir: -1, pose: t < roba ? 'sostiene' : t < roba + 0.9 ? 'brazos' : ac < 1 ? 'camina' : 'senala', cara: t < roba ? 'sonrisa' : t < roba + 1 ? 'sorpresa' : 'guino', al: t > roba && t < roba + 0.35 ? Math.sin((t - roba) * 9) * 6 : 0 });
  const [fx, fy] = t < roba ? [r.mano[0] - 1, r.mano[1] - 2] : [ov.boca[0] - 5, ov.boca[1] + Math.sin(t * 12) * 0.8]; for (let j = 0; j < 5; j++) pon(fx + (t < roba ? 0 : j * 0.8), fy + (t < roba ? -j : -j * 0.3), hex('#3e7a34')); const [qx, qy] = t < roba ? [fx, fy - 7] : [fx + 5, fy - 2]; for (let m = -3; m <= 3; m++) for (let k = -3; k <= 3; k++) { const d = Math.hypot(m, k); if (d < 3.4) pon(qx + m, qy + k, d > 2.6 ? K : d < 1.2 ? hex('#ffe060') : hex((m + k) % 2 ? '#ff7ac0' : '#ffb8dc')); }
  T.vecinosDelante(R, t, o);
};

// ── 5 ── la fiesta vuelve, transparente y dorada
const CORRO = [EL.vecino1VG, EL.vecino2VG, EL.vecino3VG, EL.vecino4VG, EL.vecino5VG, EL.vecino6VG, EL.ninoVG, EL.ancianaVG, EL.ninaVG];
const p5 = (t) => {
  const u = su(t, b(0.05), b(0.2)), o = { encuadre: 'dentro', camara: 'cerca', epoca: 'ruina', dorada: u }; T.iglesia(R, t, o);
  // el suelo se calienta bajo el corro
  if (u > 0) for (let y = 128; y < 172; y++) for (let x = 60; x < 262; x++) { const d = 1 - Math.hypot((x - 160) / 104, (y - 150) / 24); if (d > 0 && d * u * 0.9 > by(x, y)) pon(x, y, hex('#ffcf6a'), 0.3); }
  const G = CORRO.map((d, k) => { const q = t * 0.85 + k / CORRO.length * 6.283; return [d, 153 + Math.cos(q) * 78, 147 + Math.sin(q) * 13, -Math.sin(q) >= 0 ? 1 : -1, k]; }).sort((p, q) => p[2] - q[2]);
  const pinta = (f) => fantasma(() => { for (const [d, x, y, dir, k] of G) if (f(y)) R.actor(d, RD(x), RD(y) - RD(Math.abs(Math.sin(t * 6 + k)) * 3), t, { dir, anda: true, brazos: Math.floor(t * 1.7 + k * 0.5) % 2 === 0, sonrisa: true }); }, t, u);
  pinta((y) => y < 150);
  // los novios, en medio, de la mano, dando vueltas
  const vu = Math.floor(t * 1.4) % 2 ? 1 : -1; fantasma(() => { R.actor(EL.thorsteinVG, 160 - vu * 11 - 7, 151, t, { dir: vu, sostiene: [160, 141], sonrisa: true }); R.actor(EL.sigridVG, 160 + vu * 11 - 7, 151, t, { dir: -vu, sostiene: [160, 141], sonrisa: true }); }, t, u);
  pinta((y) => y >= 150);
  // Atom, de verdad y en color, delante: los ve llegar y baila
  const ba = t > b(0.24), r = atom(ba ? 98 + Math.sin(t * 1.7) * 9 : 92, 171, t, { dir: 1, pose: ba ? 'brazos' : u > 0.1 ? 'senala' : 'piensa', cara: ba ? 'sonrisa' : u > 0.05 ? 'sorpresa' : 'triste', al: ba ? Math.abs(Math.sin(t * 6)) * 4 : 0 });
  if (u > 0.5) for (let k = 0; k < 6; k++) { const q = (t * 0.32 + k / 6) % 1; nota(74 + k * 34 + Math.sin(t * 2 + k) * 5, 122 - q * 60, q); }
  if (u > 0) for (let k = 0; k < 40; k++) { const q = (t * (0.1 + hs(k, 1) * 0.12) + hs(k, 2)) % 1; pon(hs(k, 3) * 260 + 30 + Math.sin(t + k) * 6, 170 - q * 130, ORO[3 + (k % 3)], u * Math.sin(q * 3.14)); }
  T.iglesiaDelante(R, t, o);
};

// ── 6 ── un día bonito, y el viento
const sopla = b(0.875);
const p6 = (t) => {
  const o = { encuadre: 'playa', camara: 'cerca' }; T.barco(R, t, o);
  const u = tramo(t, sopla, P7 - 0.25), q = tramo(t, P6 - 0.3, sopla + 0.4);
  vuela(() => {
    act(EL.vecino6VG, 208, 140, t, { dir: 1, habla: charla(t), sonrisa: true }); act(EL.vecino1VG, 230, 141, t, { dir: -1, habla: !charla(t), dedo: t > b(0.7), sonrisa: true });
    act(EL.ancianaVG, 258, 153, t, { dir: -1, sonrisa: true, dedo: charla(t, 4) }); act(EL.ancianoVG, 276, 155, t, { dir: -1, sonrisa: true });
    const x = lerp(64, 158, q); act(EL.thorsteinVG, x, 160, t, { dir: 1, anda: true, sostiene: [x + 18, 150], sonrisa: true }); act(EL.sigridVG, x + 19, 160, t, { dir: 1, anda: true, sonrisa: true });
    // la niña corre alrededor con una cinta; el niño va detrás del cordero
    const nx = lerp(130, 238, (Math.sin(t * 0.95 - 1.1) + 1) / 2), nd = Math.cos(t * 0.95 - 1.1) > 0 ? 1 : -1, n = act(EL.ninaVG, nx, 169, t, { dir: nd, anda: true, sostiene: true, sonrisa: true }); for (let i = 0; i < 26; i++) for (const w of [0, 1]) pon(n.mano[0] - nd * i * 0.9, n.mano[1] - 4 + Math.sin(i * 0.5 - t * 10) * 2.4 + w, hex(w ? '#c83a4a' : '#ff7a80'));
  }, t, u);
  // Atom pasea con ellos y se queda solo, con la mano tendida
  const ax = lerp(30, 122, q), s = t > sopla + 0.45; atom(ax, 163, t, { dir: 1, pose: q < 1 ? 'camina' : 'senala', cara: s ? 'triste' : 'sonrisa' });
  T.barcoDelante(R, t, o);
};

// ── 7 ── la orilla que saluda
const duda = c(0.2), para = c(0.34);
const p7 = (t) => {
  const o = { encuadre: 'adios', u: lerp(0.14, 0.6, su(t, P7, P8 + 0.3)), noche: 0 }, g = T.barco(R, t, o), ag = (f) => Math.sin(t * 6 + f) > 0;
  act(EL.ancianoVG, 16, 153, t, { dir: 1, dedo: ag(0) }); act(EL.vecino2VG, 36, 157, t, { dir: 1, brazos: ag(1.5) }); act(EL.vecino3VG, 56, 152, t, { dir: 1, dedo: ag(3), triste: true });
  va(EL.ninaVG, [[P7 + 0.2, 150], [c(0.2), 190]], 161, t, { dir: 1, brazos: t > c(0.25), salto: t > c(0.25) ? RD(Math.abs(Math.sin(t * 8)) * 4) : 0 });
  // el que duda: coge el saco, da unos pasos hacia el barco y se para
  const d = ruta([[duda, 134], [para, 164]], t), dm = act(EL.vecino5VG, d.x, 154, t, { dir: t > c(0.42) ? -1 : 1, anda: d.anda, sostiene: true, triste: t > para, sorpresa: t < duda }); T.k_bulto(R, dm.mano[0] + (t > c(0.42) ? -2 : 2), dm.mano[1] + 6, 'saco', t);
  // Atom te lo pregunta a ti y luego señala el barco
  const s = t > c(0.18); atom(104, 171, t, { s: 2, dir: 1, pose: s ? 'senala' : 'saluda', cara: s ? 'sorpresa' : 'sonrisa', habla: E.energia(t) });
  T.barcoDelante(R, t, o);
};

// ── 8 ── la capucha, en la piedra
const senala = c(0.555), casa = c(0.64), quita = c(0.705), dobla = c(0.79), mira = c(0.835);
const p8 = (t) => {
  const o = { encuadre: 'vela', u: lerp(0.9, 0.1, su(t, P8 - 0.4, FIN - 0.4)) }, g = T.barco(R, t, o);
  // la tarde: el oro baja por el cielo y el prado
  for (let k = 0; k < 11; k++) T.tinte(R, k * 8, k * 8 + 7, [lerp(116, 255, k / 10), lerp(84, 176, k / 10), lerp(168, 96, k / 10)], lerp(0.3, 0.42, k / 10)); T.tinte(R, 88, 140, [255, 176, 96], 0.2); T.tinte(R, 141, 179, [255, 170, 60], 0.16);
  // la piedra plana, con su liquen
  const px = 92, pt = 149, pb = 170; sombra(px, pb, 34, 0.42); for (let y = pt; y <= pb; y++) for (let x = px - 32; x <= px + 32; x++) { const q = (y - pt) / (pb - pt), w = 27 + Math.sin(q * 2.6) * 4.5 + (hs(y, 5) - 0.5) * 2 - (y === pt ? 3 : 0) - (y > pb - 2 ? 3 : 0), e = Math.abs(x - px); if (e > w) continue; const bo = e > w - 1.2 || y === pb || y === pt, tapa = y < pt + 6; let c0 = H('#54505c', '#706c76', '#8e8a90', '#aeaaaa', '#d0c8bc', '#ecdcc0')[cl(Math.floor((tapa ? 3.9 : 2.1 - q * 1.2) + (x - px) / 32 * 0.8 + (hs(x >> 2, y >> 1, 6) - 0.5) * 1.5 + by(x, y) * 0.5), 0, 5)]; if (hs(x >> 2, y >> 2, 9) > 0.86) c0 = hex('#c8a04a'); pon(x, y, bo ? K : c0); }
  for (let i = -30; i <= 30; i++) if (hs(i, 4) > 0.35) R.linea(px + i, pb + 2, px + i + Math.sin(t * 2 + i) * 1.2, pb - 2 - hs(i, 5) * 5, H('#4a6a30', '#6e8e3c', '#98b04e')[(hs(i, 6) * 3) | 0]);
  // Atom: señala el barco, señala la granja, se quita la capucha, la dobla en la piedra y te mira
  const puesta = t < quita, sube = su(t, quita, quita + 0.45), deja = su(t, quita + 0.5, dobla), X = 152, Y = 169, dir = puesta ? (t < casa ? 1 : -1) : t < mira ? -1 : 1;
  const op = { s: 2, dir, pose: t < senala ? 'quieto' : t < quita - 0.15 ? 'senala' : t < quita + 0.5 ? 'brazos' : t < dobla ? 'senala' : t < mira ? 'quieto' : t < mira + 1.5 ? 'saluda' : 'quieto', cara: t < mira ? (t > casa ? 'normal' : 'sonrisa') : t > c(0.95) && t < c(0.95) + 0.5 ? 'guino' : 'sonrisa', habla: t > mira ? E.energia(t) : 0 };
  if (puesta) atom(X, Y, t, op); else { sombra(X, Y, 14); const r = T.AT.atom(R, X, Y, t, op); if (t < dobla) { const cx = lerp(r.centro[0], px + 8, deja), cy = lerp(r.centro[1] - 12 - sube * 16, pt - 8, deja) - Math.sin(deja * 3.14) * 8; T.c_gagVG(R, RD(cx), RD(cy), t, { pieza: 'capucha', escala: 2, dir }); } }
  if (t >= dobla) T.c_gagVG(R, px, pt + 3, t, { pieza: 'capucha', doblada: true, escala: 1.6 });
  T.barcoDelante(R, t, o);
};

const año = (t) => t < P5 ? 2026 : t < P6 ? null : t < P7 ? 1408 : t < P8 ? 1410 : null;
const efectos = [[0.4, 'pajaros'], [1.2, 'pasos'], [a(0.225), 'flash'], [P2 + 0.3, 'viento'], [abre0, 'puerta'], [a(0.56), 'pasos'], [a(0.64), 'boing'], [P4 + 0.4, 'masca'], [roba, 'pop'], [b(0.05), 'brillo'], [b(0.22), 'publico'], [P6 + 0.3, 'pajaros'], [sopla, 'rafaga'], [P7 + 0.2, 'ola'], [duda, 'pasos'], [quita, 'whoosh'], [dobla, 'golpecito'], [mira + 0.6, 'ola']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { efectos, año });
''')
