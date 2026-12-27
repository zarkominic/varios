import re

# Los instantes van escritos como «segundos de la escena», medidos con la voz inglesa (linea.json), y al cargar el módulo se
# convierten en en('marca', fracción): «17.80» → en('pastel', 0.5127). Así el borrador sigue a la voz si cambia.
PASTEL, PERDIDOS = (1.5, 33.295), (33.695, 54.912)
def v(m):
    t = float(m.group(1)); k, (a, b) = ('pastel', PASTEL) if t < 33.5 else ('perdidos', PERDIDOS)
    return f"en('{k}', {(t - a) / (b - a):.4f})"

E = {}
E['lb-pastel'] = ('El pastel del cocodrilo', '''// LB-PASTEL (frases 8 y 9), cartela «25 BC». Once planos; la barra, en −25 (y null en el 10, que es lo que piensan los de hoy):
// 1. la barca de vela atraca y Estrabón salta al muelle; el anfitrión lo recibe con los brazos abiertos;
// 2. de frente: Estrabón se quita el sombrero ante el cocodrilo dormido, que abre un ojo, y da un brinco;
// 3. la bandeja: la mano del anfitrión deja el pastelito, la carne y la jarrita, cada cosa en su palabra;
// 4. un sacerdote le abre la boca y el otro le vacía la bandeja entera; la boca se cierra y la garganta traga;
// 5. el cocodrilo cruza el lago muy digno, con una garcilla de pasajera, y los de la orilla le dicen adiós;
// 6. llega otro visitante con otra bandeja en alto y los sacerdotes salen corriendo con las túnicas recogidas;
// 7. lo alcanzan, le dan de comer otra vez y, GAG 3, Atom le ofrece una galletita y el cocodrilo se le come el sombrero;
// 8. Estrabón sigue al guía de la antorcha, se equivoca de puerta y vuelve corriendo a su luz;
// 9. el cruce desde arriba: el mercader perdido pasa tres veces, cada vez por otro lado;
// 10. el templo: los sacerdotes van dejando el pan, las jarras y las flores ante el faraón, y levantan los brazos;
// 11. la azotea: Estrabón mira el mar de losas; el mercader asoma por un patio, pregunta por dónde… y sale por otro.''', re.sub(r'«(\d+\.\d+)»', v, r'''
const RD = Math.round, li = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const P2 = «6.95», P3 = «12.06», P4 = «17.18», P5 = «21.26», P6 = «24.80», P7 = «29.42», P8 = «33.69», P9 = «39.52», P10 = «43.16», P11 = «50.22», FIN = E.duracion;
const K = hex('#1a1210'), PLATA = hex('#fdfdff');
// ── piezas de la escena ──
const osc = (x, y, a) => { x = RD(x); y = RD(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y), g = 1 - a; R.pset(x, y, (0xff000000 | (RD(((c >>> 16) & 255) * g + 24 * a) << 16) | (RD(((c >>> 8) & 255) * g + 14 * a) << 8) | RD((c & 255) * g + 26 * a)) >>> 0); };
const sombra = (cx, y, rx = 8, a = 0.4) => { for (let j = 0; j <= 2; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + ((j - 0.6) / 1.8) ** 2 < 1) osc(cx + i, y + j, a); };
const act = (def, x, suelo, t, o = {}) => { sombra(x + 7, suelo - 0, 8, o.salto ? 0.26 : 0.4); return R.actor(def, RD(x), RD(suelo), t, o); };
// ruta(t, [[t, x, suelo], …]): por dónde va quien camina, si anda y hacia dónde mira
const ruta = (t, L) => { if (t <= L[0][0]) return { x: L[0][1], y: L[0][2], anda: false, dir: 1 }; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [a, xa, ya] = L[i - 1], [b, xb, yb] = L[i], u = (t - a) / (b - a), d = xb - xa; return { x: xa + d * u, y: ya + (yb - ya) * u, anda: Math.abs(d) + Math.abs(yb - ya) > 1, dir: d < 0 ? -1 : 1 }; } const z = L[L.length - 1]; return { x: z[1], y: z[2], anda: false, dir: 1 }; };
const escalones = (t, L) => { let q = L[0][1]; for (let i = 1; i < L.length; i++) { const [a, va] = L[i - 1], [b, vb] = L[i]; if (t >= b) q = vb; else if (t > a) return va + (vb - va) * (t - a) / (b - a); } return q; };
const habla = (t, a, b, k = 0) => t > a && t < b && Math.sin(t * 13 + k) > -0.2;
// la comida, a la escala de los chibis
const COMIDA = {
  pastel: [['..kkkk...', '.kWYYYkk.', 'kYYoYYYyk', 'kYoYYoYyk', 'kbbbbbbbk', '.kkkkkkk.'], { Y: '#ffd868', W: '#fff4c0', o: '#d8802a', y: '#e0a440', b: '#a8642a' }],
  carne: [['.......kk.', '.kkkkkkWWk', 'kRPRRRRkWk', 'kRPRRRrkk.', '.krRRrrk..', '..kkkkk...'], { R: '#b04a2a', P: '#ea8a5a', r: '#7e2e1c', W: '#fff6e4' }],
  jarra: [['..kkkk..', '..kTtk..', '...kk.kk', '.kkTtkk.k', 'kTTtttkkk', 'kUUUUUUk', 'kTttttrk', '.kkkkkk.'], { T: '#f0a060', t: '#c8703a', r: '#8e4424', U: '#5cc8c0' }],
};
const cosa = (k, cx, base, dir = 1) => { const [g, p] = COMIDA[k]; R.dibujo(g, RD(cx - g[0].length / 2), RD(base - g.length + 1), dir, { k: K, ...Object.fromEntries(Object.entries(p).map(([q, c]) => [q, hex(c)])) }); };
// la bandeja de oro con su asa, ladeada (ang), con lo que lleve; (cx, cy) el centro del canto de arriba
const charola = (cx, cy, ang, L = [], w = 30) => {
  const c = Math.cos(ang), s = Math.sin(ang), en0 = (i, j) => [cx + i * c - j * s, cy + i * s + j * c];
  for (const [k, i, j = 0] of L) { const [x, y] = en0(i, j); cosa(k, x, y); }
  for (let i = -w / 2; i <= w / 2; i += 0.5) for (const [j, q] of [[0, K], [1, hex('#ffe890')], [2, hex('#f0b838')], [3, hex('#a8741e')], [4, K]]) { if (j > 2 && Math.abs(i) > w / 2 - 4) continue; const [x, y] = en0(i, j); R.pset(RD(x), RD(y), Math.abs(i) > w / 2 - 1 ? K : q); }
};
// la misma bandeja vista por la cara: un óvalo de oro (rx, ry)
const plato = (X, Y, rx, ry, cae = 0.2) => { const O = ['#6e4410', '#a8741e', '#f0b838', '#ffe890'].map(hex); for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / (rx + 0.3)) ** 2 + (j / (ry + 0.3)) ** 2; if (d < 1) R.pset(RD(X + i), RD(Y + j + i * cae), d > 0.76 ? O[0] : d > 0.48 ? O[3] : i + j < 0 ? O[2] : O[1]); } };
const brillo = (x, y, r) => { x = RD(x); y = RD(y); R.pset(x, y, PLATA); for (let i = 1; i <= r; i++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + a * i, y + b * i, i === r ? hex('#ffe890') : PLATA); };
const signo = (q, x, y, t, t0, t1, col = hex('#fff0a8'), e = 2) => { const u = li(t, t0, t0 + 0.16); if (u <= 0 || t > t1) return; const w = R.ICONOS[q][0].length * e; const X = RD(x - w / 2), Y = RD(y - Math.sin(u * Math.PI) * 5 + Math.sin(t * 5) * 0.9); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 2]]) R.icono(q, X + i, Y + j, K, K, e); R.icono(q, X, Y, col, col, e); };
const polvo = (x, y, t, n = 3, dir = -1) => { for (let k = 0; k < n; k++) { const f = (t * 2.3 + k / n) % 1, r = 1 + f * 2.6; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.hypot(i, j) <= r && ((RD(x + i) + RD(y + j)) & 1 || f < 0.35)) R.pset(RD(x + dir * f * 13 + i), RD(y - 1 - f * 6 + j), f < 0.5 ? hex('#fffaf0') : hex('#dcb070')); } };
// el pétaso en la mano (el de Estrabón cuando se descubre)
const PET = ['.....kkkkk.....', '....kJJJjJk....', '...kJjJJJJJk...', '...kRRRRRRRk...', 'kkkkkkkkkkkkkkk', 'kJJjJJJJJJjJJJk', '.kkkkkkkkkkkkk.'], PETC = { k: K, J: hex('#c8985a'), j: hex('#e6c088'), R: hex('#8a5a30') };
const petaso = (x, y, a = 0) => { const c = Math.cos(a), s = Math.sin(a); for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const q = PETC[PET[RD(-i * s + j * c) + 5]?.[RD(i * c + j * s) + 7]]; if (q) R.pset(RD(x) + i, RD(y) + j, q); } };
// a la carrera: los sacerdotes con la túnica recogida en las dos manos, y dos fotogramas de zancada (abierta y recogida)
const RECOGIDA = ['...kkCCCCCkk...', '..kCCCCoCCCCk..', '.kCkCCCoCCCkCk.', '.kSkCCCoCCCkSk.', '.kSkGGGGGGGkSk.', 'kCSkCCCCCCCkSCk', 'kCCCcCCCCCcCCCk', '.kccckcccckcck.'];
const ZANCADA = [['..kkSSk.kSSkk..', '.kSSSk...kSSSk.', 'kSSk.......kSSk', 'kLk.........kLk', '.kk.........kkk'], ['...kkSSSSSk....', '..kSSkkSSk.....', '.kSSk.kSSk.....', '.kLLk.kSSk.....', '..kk..kLLLk....']];
const alTrote = (def, top) => ZANCADA.map((z) => ({ ...def, cuerpo: [...top, ...z], dxCuerpo: -2 }));
const CORRE1 = alTrote(EL.sacerdote1LB, RECOGIDA), CORRE2 = alTrote(EL.sacerdote2LB, RECOGIDA), CORREV = alTrote(EL.visitanteLB, EL.visitanteLB.cuerpo.slice(0, 8)), CORREM = alTrote(EL.mercaderLB, RECOGIDA);
const corredor = (D, x, suelo, t, o = {}) => { const f = Math.floor(t * 8.5) % 2; sombra(x + 7, suelo, f ? 8 : 6, f ? 0.4 : 0.26); const g = R.actor(D[f], RD(x), RD(suelo) - (f ? 0 : 2), t, { quieto: true, ...o });
  if (o.suda !== false) for (let k = 0; k < 2; k++) { const u = (t * 2.2 + k * 0.5) % 1, dx = (o.dir ?? 1) * (-3 - u * 9), X = RD(x + 7 + dx - 4), Y = RD(g.cabeza[1] + 3 - Math.sin(u * 3) * 5 + k * 3); R.pset(X, Y, hex('#d8f4ff')); R.pset(X, Y + 1, hex('#6ac0e8')); } return g; };

// ── 1 · la barca ──
const ATRACA = «4.55», SALTA = «5.02»;
const p1 = (t) => {
  const o = { encuadre: 'orilla', camara: 'cerca', barca: 0.32 + 0.68 * li(t, 1.2, ATRACA) }, g = T.lago(R, t, o), [cx, cy] = g.barca.cubierta;
  const h = ruta(t, [[«4.40», 240, 156], [«5.30», 216, 156]]);
  act(EL.anfitrionLB, h.x, h.y, t, { dir: -1, anda: h.anda, dedo: t < «4.40» && Math.sin(t * 9) > -0.3, brazos: t > «5.30» && t < «6.15», sonrisa: true, habla: habla(t, «6.15», 9) });
  if (t < SALTA) { const u = tramo(t, ATRACA, SALTA); R.actor(EL.estrabonLB, RD(cx + u * 34), cy, t, { dir: 1, anda: u > 0, dedo: t > «2.55» && t < «4.10» && Math.sin(t * 9 + 1) > -0.4, sonrisa: t > «2.55» }); }
  else { const u = li(t, SALTA, SALTA + 0.36), e = ruta(t, [[SALTA + 0.36, 152, 156], [«6.10», 188, 156]]); act(EL.estrabonLB, u < 1 ? lerp(cx + 34, 152, u) : e.x, u < 1 ? lerp(cy, 156, u) : e.y, t, { dir: 1, anda: u >= 1 && e.anda, salto: RD(Math.sin(u * Math.PI) * 9), sonrisa: true, habla: habla(t, «6.10», 9, 2) }); }
  T.lagoDelante(R, t, o);
};
// ── 2 · el cocodrilo abre un ojo ──
const QUITA = «10.32», OJO = «10.86»;
const p2 = (t) => {
  const o = { encuadre: 'cocodrilo', camara: 'cerca', ojo: 0.5 * li(t, OJO, OJO + 0.12) + 0.5 * li(t, «11.55», «11.70»), mira: -0.9 }; T.lago(R, t, o);
  const e = ruta(t, [[P2 - 0.2, 8, 131], [«8.70», 54, 131], [«9.45», 54, 131], [«10.10», 66, 131]]), s = li(t, OJO + 0.06, OJO + 0.4), b = s * 10, fuera = t > QUITA, pecho = t > «11.62»;
  const g = act(EL.estrabonLB, e.x - b, e.y, t, { dir: 1, anda: e.anda, salto: RD(Math.sin(s * Math.PI) * 9), sorpresa: (t > «8.70» && t < «9.45») || (t > OJO + 0.06 && t < «11.60»), sonrisa: t > «11.60», ...(fuera ? { tocado: '', sostiene: pecho ? [e.x - b + 19, 131 - 7] : [e.x - b + 19, 131 - 22] } : {}) });
  if (fuera) petaso(g.mano[0] + (pecho ? 2 : 3), g.mano[1] - (pecho ? 0 : 4) , pecho ? Math.PI / 2 : 0);
  act(EL.anfitrionLB, 254, 131, t, { dir: -1, dedo: t > «8.40» && t < «10.32», habla: habla(t, «8.06», «10.32»), sonrisa: true, sorpresa: false });
  act(EL.sacerdote1LB, 288, 136, t, { dir: -1, sonrisa: t > OJO });
};
// ── 3 · la bandeja ──
const pone = (t) => escalones(t, [[«12.20», 0.06], [«13.42», 0.62], [«13.62», 0.7], [«13.98», 1], [«14.02», 1.02], [«14.70», 1.62], [«14.86», 1.7], [«15.06», 2], [«15.08», 2.02], [«15.72», 2.62], [«15.95», 2.7], [«16.40», 3]]);
// el manto azul del anfitrión, que cae por encima del brazo desde el hombro: ancho arriba, con sus pliegues y su greca de oro
const manto = ([x0, y0], [x1, y1], t) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, M = ['#1c2c58', '#283e74', '#3a5aa0', '#5a80cc', '#86a8e4'].map(hex), ORO = [hex('#a8741e'), hex('#f0b838'), hex('#ffe890')];
  for (let q = 3; q <= L + 30; q += 0.5) { const w = 7 + Math.min(1, q / 60) * 10 + Math.sin(q * 0.16 + t * 2) * 0.7, cx = x0 + ux * q, cy = y0 + uy * q; for (let i = -w - 1; i <= w + 1; i += 0.5) { const n = i / w, x = RD(cx - uy * i), y = RD(cy + ux * i + Math.abs(n) * 2.4); if (x < 0 || x > 319 || y < 0 || y > 179) continue; const pl = Math.sin(n * 7.5 + q * 0.035 + Math.sin(q * 0.05) * 0.8), z = 2 - n * 1.1 + pl * 1.15; R.pset(x, y, Math.abs(i) > w || q < 4 ? K : q < 9 ? ORO[q < 5 ? 0 : (Math.floor(i + 40) % 4 < 2) ? 2 : 1] : M[Math.max(0, Math.min(4, RD(z)))]); } } };
const p3 = (t) => {
  const g = T.inserto(R, t, { encuadre: 'bandeja', pone: pone(t) });
  if (g.mano) { T.brazo(R, ...g.hombro, ...g.mano, '#3a5aa0', -1, { codo: g.codo }); manto(g.codo, g.hombro, t); }
};
// ── 4 · la boca ──
const come = (t) => escalones(t, [[«18.44», 0], [«18.56», 0.06], [«20.02», 0.7], [«20.32», 0.79], [«21.20», 1]]);
const p4 = (t) => {
  const co = come(t), o = { encuadre: 'boca', come: co, ...(co <= 0 ? { boca: tramo(t, «17.70», «18.40») } : {}) }, g = T.lago(R, t, o);
  act(EL.sacerdote1LB, g.sujeta.x, g.sujeta.suelo, t, { dir: 1, sostiene: g.sujeta.mano, enfado: co <= 0 && t > «17.50», sonrisa: co > 0.74 });
  act(EL.sacerdote2LB, g.vacia.x, g.vacia.suelo, t, { dir: -1, sostiene: g.vacia.mano, sonrisa: co > 0.74, habla: habla(t, 0, «17.80») });
  act(EL.estrabonLB, 252, 174, t, { dir: -1, sorpresa: t > «18.00» && co < 0.86, sonrisa: co >= 0.86 });
  T.lagoDelante(R, t, o);
};
// ── 5 · se va nadando ──
const GARZA = ['...kkkk....', '..kWWWWk...', 'kkkWkWWk...', 'OOOkWWWk...', 'kkk.kWWk...', '....kWWkkk.', '....kWWWWWk', '...kWWgWWWk', '...kWWWggWk', '....kWWWWk.', '.....kkkk..', '......O.O..', '......O.O..', '.....OO.OO.'], GARZC = { k: K, W: hex('#fffdf4'), g: hex('#c8d0dc'), O: hex('#f0982a') };
const p5 = (t) => {
  const x = lerp(64, 244, li(t, P5 - 0.1, P6 + 0.4)), o = { encuadre: 'nado', x, croco: { ojo: 0.62 } }, g = T.lago(R, t, o);
  // la garcilla que viaja de pasajera en el lomo
  R.dibujo(GARZA, RD(x - 16), g.croco.suelo - 23 + RD(Math.sin(t * 2.2) * 0.6), t > «22.90» && t < «23.70» ? 1 : -1, GARZC);
  const u = (k) => ruta(t, [[«21.70», 70 + k * 24, 61], [«23.60», 128 + k * 24, 61]]);
  const a = u(1), b = u(0);
  act(EL.sacerdote1LB, a.x, a.y, t, { dir: 1, anda: a.anda, dedo: !a.anda && Math.sin(t * 9) > -0.3, sonrisa: true });
  { const m = act(EL.sacerdote2LB, b.x, b.y, t, { dir: 1, anda: b.anda, sostiene: true }); plato(m.mano[0] + 1, m.mano[1] + 1, 5, 8, 0); }
  act(EL.estrabonLB, 214, 61, t, { dir: x > 190 ? 1 : -1, habla: habla(t, «22.00», «24.00») });
  act(EL.anfitrionLB, 238, 61, t, { dir: -1, dedo: t > «23.16», sonrisa: true });
  T.lagoDelante(R, t, o);
};
// ── 6 · la carrera ──
const CORRE = «27.45», VEL = 128;
const corrido = (t) => { const d = Math.max(0, t - CORRE), r = 0.45; return d < r ? VEL * d * d / (2 * r) : VEL * (d - r / 2); };
const p6 = (t) => {
  const co = corrido(t), va = t > CORRE, o = { encuadre: 'carrera', corre: co, x: lerp(186, 266, li(t, P6 - 0.2, CORRE)) - 16 * li(t, CORRE, P7), croco: { ojo: 0.7 } };
  T.lago(R, t, o);
  const susto = t > «26.55» && !va, mira = t > «25.75» && !va ? -1 : 1;
  const x1 = 176 - 10 * tramo(t, CORRE, CORRE + 0.8), x2 = 212 + 6 * tramo(t, CORRE, CORRE + 0.8);
  if (va) { polvo(x1, 158, t, 4); polvo(x2, 164, t + 0.2, 4); }
  if (va) { corredor(CORRE1, x1, 157, t, { sorpresa: true }); corredor(CORRE2, x2, 163, t + 0.07, { enfado: true }); }
  else { act(EL.sacerdote1LB, x1, 157, t, { dir: mira, sorpresa: susto, dedo: t < «25.60» && Math.sin(t * 9) > -0.3 }); act(EL.sacerdote2LB, x2, 163, t, { dir: mira, sorpresa: susto }); }
  // el otro visitante, con su bandeja en alto
  const vis = ruta(t, [[P6 - 0.1, 4, 161], [«26.40», 104, 161], [CORRE + 0.25, 104, 161], [CORRE + 0.9, 82, 161], [P7 + 0.4, 104, 161]]), corre = t > CORRE + 0.25, bam = vis.anda ? Math.sin(t * 15) * 1.2 : 0;
  if (corre) polvo(vis.x + 2, 162, t + 0.1, 2);
  const VO = { dir: 1, brazos: true, sonrisa: !corre, sorpresa: corre, habla: habla(t, «25.60», CORRE) }, g = corre ? corredor(CORREV, vis.x, 161, t + 0.03, VO) : act(EL.visitanteLB, vis.x, 161, t, { ...VO, anda: vis.anda });
  charola(vis.x + 7, g.cabeza[1] - 6 + bam, Math.sin(t * 11) * (corre ? 0.1 : 0.03), [['pastel', -9, -1], ['carne', 1, -1], ['jarra', 10, -1]], 32);
  T.lagoDelante(R, t, o);
};
// ── 7 · otra vez, y el sombrero ──
const PILLA = «30.52», ABRE = «31.18», CAE = «31.42», CIERRA = «32.08», MUERDE = «32.86»;
const p7 = (t) => {
  const o = { encuadre: 'carrera', camara: 'cerca', croco: false }, g = T.lago(R, t, o), lanza = li(t, «32.12», «32.62»);
  // la bandeja volcada es la que tira el sacerdote: hasta que cae, arena
  if (lanza < 1) for (let y = 141; y < 162; y++) for (let x = 216; x < 266; x++) R.pset(x, y, R.pget(x - 48, y));
  // el de la bandeja: pasa por detrás del cocodrilo, se vuelve y se la vacía encima
  const s2 = ruta(t, [[P7 - 0.1, 44, 131], [«30.20», 128, 129], [PILLA + 0.1, 162, 146], [«32.30», 162, 146], [«32.70», 184, 138]]), llega = t > PILLA + 0.1, vu = tramo(t, CAE - 0.1, CAE + 0.25), g2 = (llega ? (...q) => act(EL.sacerdote2LB, ...q) : (...q) => corredor(CORRE2, ...q))(s2.x, s2.y, t, { dir: llega ? -1 : 1, anda: s2.anda, ...(t < «32.30» && llega && lanza <= 0 ? { sostiene: [s2.x - 6, 146 - 24 - vu * 3] } : {}), sonrisa: t > CIERRA && t < MUERDE, sorpresa: t > MUERDE });
  const L = [['pastel', -9, -1, 0], ['carne', 1, -1, 0.14], ['jarra', 10, -1, 0.3]];
  if (lanza <= 0) { const [bx, by] = llega ? [g2.mano[0] - 6, g2.mano[1] - 3] : [s2.x + 7, s2.y - 32]; charola(bx, by, llega ? -vu * 0.55 : Math.sin(t * 14) * 0.08, L.filter(([, , , d]) => t < CAE + d), 32); }
  // el que sujeta
  const s1 = ruta(t, [[P7 - 0.1, 6, 132], [PILLA, 106, 133]]), quieto1 = !s1.anda, atras = tramo(t, MUERDE - 0.2, MUERDE) - tramo(t, MUERDE + 0.12, MUERDE + 0.5);
  const boca = t < MUERDE - 0.2 ? tramo(t, ABRE, CAE) * 0.95 * (1 - tramo(t, CIERRA, CIERRA + 0.14)) : t < MUERDE ? tramo(t, MUERDE - 0.2, MUERDE - 0.04) * 0.8 : 0.3 + 0.12 * Math.max(0, Math.sin((t - MUERDE) * 14)) * (1 - li(t, MUERDE + 0.4, MUERDE + 0.6));
  const cx = 80 + 14 * li(t, P7, PILLA) + atras * 20, alza = 0.75 + 0.42 * atras, huye = t < PILLA;
  (quieto1 ? (...q) => act(EL.sacerdote1LB, ...q) : (...q) => corredor(CORRE1, ...q))(s1.x, s1.y, t, { dir: 1, anda: s1.anda, ...(quieto1 && t < MUERDE - 0.2 ? { sostiene: [cx + 36, 122] } : {}), enfado: t < CIERRA, sonrisa: t > CIERRA && t < MUERDE, sorpresa: t > MUERDE });
  // el cocodrilo, con lo que le va cayendo entre las mandíbulas
  sombra(cx + 8, 160, 62, 0.4);
  const caen = (q) => { for (const [k, i, , d] of L) { const f = li(t, CAE + d, CAE + d + 0.3); if (f <= 0 || t > CIERRA + 0.1) continue; const [x1, y1] = q.quijada(7 + (i + 9) * 0.35, 3), x0 = 152 + i * 0.7, y0 = 118; cosa(k, x0 + (x1 - x0) * f, y0 + (y1 - y0) * f * f - Math.sin(f * Math.PI) * 9); } };
  const c = T.cocodrilo(R, cx, 160, t, { s: 1.75, alza, boca, anda: huye, ojo: t > PILLA && t < PILLA + 0.4 ? 1 : t > MUERDE + 0.5 ? 0.55 : 0.9, traga: li(t, CIERRA + 0.14, «32.66»), sombrero: t >= MUERDE ? 1 : 0, sombreroS: 0.95, ...(boca > 0.05 && t < CIERRA + 0.1 ? { dentro: caen } : {}) });
  if (t > «32.40» && t < MUERDE - 0.2) for (let k = 0; k < 2; k++) brillo(c.ojo[0] - 8 + k * 18, c.ojo[1] - 9 - ((t * 14 + k * 5) % 7), 2);
  // la bandeja vacía, por los aires
  if (lanza > 0 && lanza < 1) { const X = lerp(150, 236, lanza), Y = lerp(118, 149, lanza) - Math.sin(lanza * Math.PI) * 40, ry = 1.6 + Math.abs(Math.cos(lanza * 11)) * 8; plato(X, Y, 14, ry); }
  // GAG 3: Atom llega con su galletita
  const at = ruta(t, [[«29.90», 334, 164], [«31.95», 194, 164]]), sin = t >= MUERDE, x = at.x + (sin ? 5 * tramo(t, MUERDE, MUERDE + 0.2) : 0);
  sombra(x, 164, 8, 0.4); const m = T.AT.atom(R, x, 164 - (sin ? RD(Math.sin(li(t, MUERDE, MUERDE + 0.35) * Math.PI) * 7) : 0), t, { dir: -1, pose: at.anda ? 'camina' : sin && t > MUERDE + 0.35 ? 'brazos' : 'senala', cara: sin ? 'sorpresa' : 'sonrisa' });
  if (!sin) T.d_sombrero(R, x, m.centro[1] - 6, { s: 0.95, ang: at.anda ? Math.sin(t * 12) * 0.06 : 0 });
  R.dibujo(['..kkk..', '.kYYYk.', 'kYmYYYk', 'kYYYmYk', 'kYmYYyk', '.kyyyk.', '..kkk..'], RD(m.mano[0] - 6), RD(m.mano[1] - 6), 1, { k: K, Y: hex('#f0c070'), y: hex('#c88a3c'), m: hex('#6a3418') });
  if (sin && t < MUERDE + 0.3) for (let k = 0; k < 6; k++) { const a = -2.7 + k * 0.42, r = 9 + (t - MUERDE) * 34; for (let i = 0; i < 4; i++) R.pset(RD(x - 6 + Math.cos(a) * (r + i)), RD(142 + Math.sin(a) * (r + i)), PLATA); }
  signo('!', x + 17, 126, t, MUERDE + 0.12, 99, hex('#e0302a'), 3);
  T.lagoDelante(R, t, o);
};
// ── 8 · el corredor ──
const p8 = (t) => {
  const gu = ruta(t, [[P8 - 0.1, 116, 162], [«36.30», 148, 138], [«37.50», 150, 132]]), vuelto = t > «37.60», ex = ruta(t, [[P8 - 0.1, 82, 171], [«35.66», 116, 152], [«36.70», 190, 150], [«38.55», 190, 150], [«39.35», 168, 137]]);
  const fx = vuelto ? gu.x + 1 : gu.x + 14, foco = [fx, gu.y - 17, gu.y], o = { encuadre: 'corredor', foco, sombras: [[ex.x + 7, ex.y]] };
  T.patios(R, t, o);
  const pg = () => act(EL.guiaAntorchaLB, gu.x, gu.y, t, { dir: vuelto && t < «39.30» ? -1 : 1, anda: gu.anda, habla: habla(t, «37.70», «39.40»), sorpresa: t > «37.60» && t < «38.20» });
  const pe = () => act(EL.estrabonLB, ex.x, ex.y, t, { dir: ex.dir * (t > «38.55» ? 1 : 1), anda: ex.anda, sorpresa: t > «37.90» && t < «38.60» });
  pg(); pe();
  signo('?', ex.x + 7, ex.y - 46, t, «36.75», «38.40»);
  T.patiosDelante(R, t, o);
};
// ── 9 · el cruce ──
const VUELTAS = [[«39.30», 1.36, [[70, 102], [160, 102], [160, -8]]], [«40.72», 1.16, [[326, 102], [160, 102], [160, 208]]], [«41.88», 1.42, [[160, -4], [160, 102], [-16, 102]]]];
const p9 = (t) => {
  const o = { encuadre: 'cruce' }; T.patios(R, t, o); const G = []; let duda = null;
  for (const [t0, d, P] of VUELTAS) { const u = (t - t0) / d; if (u < 0 || u >= 1) continue; const Ls = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])); let q = u * Ls.reduce((a, b) => a + b, 0), i = 0; while (q > Ls[i]) q -= Ls[i++]; const [a, b] = [P[i], P[i + 1]], x = lerp(a[0], b[0], q / Ls[i]), y = lerp(a[1], b[1], q / Ls[i]); G.push({ y, x0: x - 24, x1: x + 24, f: () => { polvo(x - 4, y, t, 2, a[0] === b[0] ? 0 : b[0] > a[0] ? -1 : 1); corredor(CORREM, x - 7, y, t, { dir: b[0] < a[0] ? -1 : 1, sorpresa: true }); } }); duda = [x, y, t0]; }
  // Estrabón y su guía, tan tranquilos, por el pasillo de abajo
  const e = ruta(t, [[P9 - 0.2, 56, 160], [«41.20», 100, 160], [«42.20», 100, 160], [«43.60», 134, 160]]), mira = t > «41.20» && t < «42.20»;
  G.push({ y: 159, x0: e.x - 4, x1: e.x + 46, f: () => { act(EL.estrabonLB, e.x, 160, t, { dir: 1, anda: e.anda, sorpresa: mira }); act(EL.guiaAntorchaLB, e.x + 24, 160, t + 0.4, { dir: 1, anda: e.anda }); } });
  for (const q of G.sort((a, b) => a.y - b.y)) { q.f(); T.patiosDelante(R, t, { ...o, pies: RD(q.y), caja: [Math.max(0, RD(q.x0)), Math.min(319, RD(q.x1))] }); }
  if (duda && duda[1] > 62) signo('?', duda[0] + 1, duda[1] - 45, t, duda[2], 99);
};
// ── 10 · el templo ──
const DEJA = [[«44.90», -1, 'uvas'], [«45.55», 1, 'pan'], [«46.60», -1, 'flores'], [«47.30», 1, 'pastel'], [«48.30», -1, 'higos'], [«48.75», 1, 'flores']];
const p10 = (t) => {
  const n = 2 + DEJA.filter(([a]) => t >= a).length, o = { encuadre: 'ofrendas', ofrendas: n / 10 }; T.templo(R, t, o);
  const alaba = t > «49.10»;
  for (const [lado, def, L] of [[-1, EL.sacerdote1LB, [[P10 - 0.1, 62], [«44.80», 104], [«45.05», 104], [«45.60», 88], [«45.80», 88], [«46.50», 104], [«46.75», 104], [«47.30», 88], [«47.55», 88], [«48.20», 104], [«48.60», 104], [«49.00», 96]]], [1, EL.sacerdote2LB, [[P10 - 0.1, 262], [«45.45», 202], [«45.70», 202], [«46.20», 220], [«46.50», 220], [«47.20», 202], [«47.45», 202], [«47.95», 220], [«48.10», 220], [«48.65», 202], [«48.85», 202], [«49.15», 210]]]]) {
    const q = ruta(t, L.map(([a, x]) => [a, x, 160])), pr = DEJA.find(([a, l]) => l === lado && a > t), frente = -lado, trae = pr && (q.anda ? q.dir === frente : t > pr[0] - 0.9);
    const g = act(def, q.x, 160, t, { dir: q.anda ? q.dir : frente, anda: q.anda, brazos: alaba, ...(trae && !alaba ? { sostiene: true } : {}), sonrisa: alaba });
    if (trae && !alaba) T.c_ofrenda(R, pr[2], g.mano[0] + frente * 3, g.mano[1] - 1);
  }
  T.temploDelante(R, t, o);
};
// ── 11 · la azotea ──
const p11 = (t) => {
  const o = { encuadre: 'azotea' }, g = T.templo(R, t, o);
  const e = ruta(t, [[P11 - 0.1, 66, 142], [«51.40», 100, 142]]), senala = t > «53.16» && t < «54.40»;
  act(EL.estrabonLB, e.x, 142, t, { dir: t > «51.45» && t < «52.00» ? -1 : 1, anda: e.anda, sorpresa: t > «52.15» && t < «53.00», dedo: senala, habla: habla(t, «53.03», «54.40»), sonrisa: t > «54.60» });
  // el mercader asoma por el patio, pregunta, se mete… y sale por la otra punta
  const a = tramo(t, «52.02», «52.25») - tramo(t, «53.70», «53.95»), b = tramo(t, «54.36», «54.56»);
  if (a > 0) { R.actor(EL.mercaderLB, 184, RD(156 + 26 * (1 - a)), t, { dir: -1, habla: habla(t, «52.20», «53.20»), sorpresa: false }); signo('?', 193, 108, t, «52.25», «53.70»); }
  if (b > 0) { R.actor(EL.mercaderLB, 262, RD(156 + 26 * (1 - b)), t, { dir: -1, sorpresa: true }); signo('?', 271, 108, t, «54.55», 99); }
  T.temploDelante(R, t, o);
};
const efectos = [
  [1.35, 'ola'], [ATRACA, 'toc'], [SALTA + 0.36, 'golpecito'],
  [OJO, 'boing'],
  [«13.42», 'golpecito'], [«14.70», 'golpecito'], [«15.72», 'toc'],
  [«17.72», 'pop'], [«18.62», 'chof'], [«19.02», 'chof'], [«19.40», 'burbujas', { dur: 0.9 }], [«20.28», 'palmada'], [«20.60», 'masca'],
  [P5 + 0.2, 'ola'], [«23.30», 'oca'],
  [«26.50», 'pop'], [CORRE, 'whoosh'], [CORRE + 0.2, 'pasos', { dur: 1.7 }],
  [PILLA, 'golpecito'], [CAE + 0.25, 'chof'], [CIERRA + 0.1, 'palmada'], [«32.62», 'toc'], [MUERDE, 'masca'], [MUERDE + 0.12, 'boing'],
  [P8 + 0.3, 'pasos', { dur: 1.6 }], [«36.75», 'pop'], [«38.55», 'pasos', { dur: 0.8 }],
  [P9 + 0.1, 'pasos', { dur: 3.2 }],
  [«45.55», 'golpecito'], [«47.30», 'golpecito'], [«49.12», 'brillo'],
  [P11 + 0.2, 'viento', { dur: 4 }], [«52.10», 'pop'], [«54.40», 'boing'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '25 BC', efectos, año: (t) => (t >= P10 && t < P11 ? null : -25) });
'''))
