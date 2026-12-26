E = {}

# lo que comparten las dos escenas: apoyo (sombra pegada), tinte de noche, telas, cuerdas y escalera
COMUN = r'''
const K = T.C.k, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// la cabeza gacha: el mismo personaje con la cabeza n píxeles más hundida
const GA = new Map(), gacha = (def, n = 2) => { const k = n + '·'; if (!GA.has(def)) GA.set(def, {}); return (GA.get(def)[k] ??= { ...def, altoCab: def.altoCab - n }); };
// lo que pinte f, teñido (la noche): solo cambia los píxeles que f ha tocado
const tenido = (f, col, u) => { if (u < 0.02) return f(); const B = R.buf, c = B.slice(), r = f(); for (let i = 0; i < 57600; i++) if (B[i] !== c[i]) B[i] = mz(B[i], col, u); return r; };
// un trazo grueso con contorno (varas, mangos): grosor g, colores [luz, sombra]
const palo = (x0, y0, x1, y1, C2 = H('#c89a5e', '#7a5230'), g = 1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), nx = -(y1 - y0) / (n / 1.5), ny = (x1 - x0) / (n / 1.5); for (const bo of [1, 0]) for (let i = 0; i <= n; i++) for (let w = -bo; w <= g + bo; w++) R.pset(Math.round(x0 + (x1 - x0) * i / n + nx * w), Math.round(y0 + (y1 - y0) * i / n + ny * w), bo ? K : C2[w > 0 ? 1 : 0]); };
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#e8d8b0', '#c8b48c']) => { const u = (t - t0) / 0.7; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (6 + hs(i, k, 4) * 14) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.8; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (a * a + b * b <= r * r) R.pset(Math.round(X + a), Math.round(Y + b), hex(col[i & 1])); } };
// gotas de esfuerzo que saltan de una cabeza
const sudor = (x, y, t, t0, dir = 1) => { const u = (t - t0) / 0.5; if (u <= 0 || u >= 1) return; for (let i = 0; i < 3; i++) { const X = x + dir * (4 + i * 3) * u * 2, Y = y - (6 + i * 3) * u * 1.6 + 16 * u * u; R.pset(Math.round(X), Math.round(Y), hex('#ffffff')); R.pset(Math.round(X), Math.round(Y) + 1, hex('#7ac4ea')); } };
const ROJ = H('#5c1420', '#8c2430', '#b83a3e', '#d8605a'), MAN = H('#6a5638', '#a88a5c', '#d8bc88', '#f4e2b8');
// la capa roja que envuelve un cuerpo: de (x − w, y0) a (x + w, y1), con pliegues y filo
const envuelve = (x, y0, y1, w, t) => { for (let y = y0 - 1; y <= y1 + 1; y++) for (let i = -w - 1; i <= w + 1; i++) { const v = (y - y0) / (y1 - y0), an = w * (0.86 + 0.2 * Math.sin(clamp(v) * 2.6)), bo = Math.abs(i) > an || v < 0 || v > 1; if (Math.abs(i) > an + 1.2) continue; R.pset(x + i, y, bo ? K : ton(ROJ, 1.5 - i / w * 0.7 + Math.sin(i * 0.9 + v * 4 + Math.sin(t * 1.4) * 0.2) * 0.8, x + i, y)); } };
// ANTONIO EN LA MANTA, entre cuatro: xc, el centro; s, el suelo de los de delante; an: andan
const porta = (xc, s, t, an = false, o = {}) => {
  xc = Math.round(xc); const bal = Math.round(an ? Math.abs(Math.sin(t * 7)) * 1.4 : Math.sin(t * 1.7) * 0.6), yt = s - 17 - bal, q = { anda: an, triste: true };
  for (let i = -20; i <= 20; i++) if (by(xc + i, s) < 0.7) for (const j of [-2, -1, 0]) R.pset(xc + i, s + j, mz(R.pget(xc + i, s + j), K, 0.3));
  act(EL.criado2CL, xc - 35, s - 7, t, { ...q, dir: 1, sostiene: [xc - 19, yt] }); act(EL.vecino3CL, xc + 21, s - 7, t + 0.3, { ...q, dir: -1, sostiene: [xc + 20, yt] });
  const sag = (i, h1) => Math.sin(clamp((i + 24) / 48) * Math.PI) * h1;
  for (let i = -24; i <= 24; i++) { const y0 = Math.round(yt + sag(i, 5)), y1 = Math.round(yt + sag(i, 11)); for (let y = y0; y <= y1; y++) R.pset(xc + i, y, y === y0 ? K : MAN[0]); }
  R.actor(EL.antonioCL, xc - 7, s - 5 - bal, t, { dir: o.dir ?? 1, quieto: true, triste: true, parpadea: (t * 0.6) % 1 < 0.4 }); envuelve(xc, s - 18 - bal, s - 6 - bal, 9, t);
  for (let i = -25; i <= 25; i++) { const y0 = Math.round(yt + 2 + sag(i, 8)), y1 = Math.round(yt + 5 + sag(i, 14)); for (let y = y0; y <= y1; y++) { const f = (i + 48) % 12; R.pset(xc + i, y, y === y0 || y === y1 || Math.abs(i) === 25 ? K : f < 2 ? hex('#3a6a9a') : f === 2 ? hex('#26486e') : ton(MAN, 2.4 - (y - y0) / (y1 - y0) * 1.5 + Math.sin(i * 0.7) * 0.5, xc + i, y)); } if (i % 3 === 0 && Math.abs(i) < 22) { R.pset(xc + i, y1 + 1, MAN[2]); R.pset(xc + i, y1 + 2, MAN[1]); } }
  act(EL.criado1CL, xc - 47, s, t + 0.5, { ...q, dir: 1, sostiene: [xc - 25, yt + 4] }); act(EL.vecino1CL, xc + 33, s, t + 0.8, { ...q, dir: -1, sostiene: [xc + 25, yt + 4] });
};
// el casco de Antonio, de bronce con penacho rojo; (x, y) su centro; giro en radianes
const CASCO = ['...rrrrr...', '..rRRRRRr..', '.rRkkkkkRr.', '..kOYOOOk.r', '.kOYOOOOok.', '.kOOOOOOok.', '.kOOkkkkkk.', '.kOok......', '.kook......', '..kk.......'], CASP = { r: hex('#8e1e2a'), R: hex('#d8404a'), k: K, O: hex('#d09a48'), Y: hex('#ffe08a'), o: hex('#8a5e26') };
const casco = (x, y, g = 0, dir = 1, e = 1) => { const c = Math.cos(g) / e, s = Math.sin(g) / e, n = Math.ceil(7 * e); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const a = Math.round((i * c + j * s) * dir + 5), b = Math.round(-i * s + j * c + 4.5), q = CASCO[b]?.[a]; if (q && q !== '.') R.pset(Math.round(x + i), Math.round(y + j), CASP[q]); } };
// una escalera de madera de pie (x0, y0) a punta (x1, y1), w de ancho
const escala = (x0, y0, x1, y1, w = 10) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy * w / 2, ny = ux * w / 2; for (let d = 4; d < L - 2; d += 6) { const cx = x0 + ux * d, cy = y0 + uy * d; for (const [e, c] of [[1, K], [0, hex('#c08e52')], [-1, hex('#ecc888')]]) R.linea(Math.round(cx - nx + e * -ux), Math.round(cy - ny + e * -uy), Math.round(cx + nx + e * -ux), Math.round(cy + ny + e * -uy), c); } for (const s of [-1, 1]) palo(x0 + nx * s, y0 + ny * s, x1 + nx * s, y1 + ny * s, H('#e0b070', '#8a5a2e')); };
'''

E['cl-cuerdas'] = ('La subida de Antonio', '''// CL-CUERDAS (frases 6 y 7). Nueve planos, todos en el año −30. Antonio, siempre envuelto en su capa roja y sin herida:
//  1. la puerta de la tumba por dentro: Cleopatra e Iras empujan las hojas a tirones, por el hueco se ve huir a la gente y
//     Carmión suelta la soga: en «locked herself in» cae la tranca con polvo; Cleopatra susurra el recado por la junta;
//  2. el palacio: Antonio da vueltas, entra el mensajero con la cabeza gacha y en «furious» el taburete sale rodando a sus
//     pies; Antonio señala, furioso, y al final el mensajero habla y él se queda helado;
//  3. el mismo palacio, ya sin luz: se le doblan las piernas, el casco rueda, se tapa la cara; el mensajero se va de espaldas;
//  4. la calle: otro mensajero corre contra la gente, choca con el carro de fruta y ruedan naranjas; al otro lado un criado
//     trae el casco de Antonio y dice que no con la cabeza; el mensajero cae de rodillas;
//  5. la plaza: cuatro hombres traen a Antonio en una manta; uno golpea la puerta, pega el oído y se vuelve: no abren;
//  6. al pie del muro: dos canteros trabajan; se asoman las tres mujeres, caen las cuerdas de la obra con su sillar atado y
//     el cantero lo desata y lo aparta;
//  7. arriba, por dentro: las tres jalan a tirones y Antonio va asomando por el alféizar; Cleopatra suelta y corre a cogerlo;
//  8. GAG 2: la gente anima de espaldas y Atom jala de un cabo suelto; el que sale volando es él;
//  9. el lecho: Cleopatra lo abraza; en «died» se le cae la mano, sale una golondrina y se apaga la luz de la ventana.''', COMUN + r'''
// los instantes van en segundos de ESTA escena según linea.json, y a() y b() los convierten en la fracción de su frase
const a = (s) => en('encierro', (s - 0.2) / 21.89), b = (s) => en('cuerdas', (s - 22.49) / 21.847);
// los cortes: «sent word», la pausa antes de «Antony believed», «and by the time», «They carried», «The building»,
// «and the queen», «while the people», «And they made it»
const P2 = a(5.58), P3 = a(12.5), P4 = a(16.13), P5 = b(22.3), P6 = b(26.45), P7 = b(33.27), P8 = b(37.56), P9 = b(41.07);

// ── 1 ── la puerta por dentro
const EMP = [0.25, 0.92, 1.6], cae = a(2.95);
const p1 = (t) => {
  const c = 0.16 + 0.84 * EMP.reduce((s, q) => s + suave(tramo(t, q, q + 0.48)), 0) / 3, u = tramo(t, cae - 0.28, cae), O = { encuadre: 'entrada', camara: 'general', cierra: c, tranca: u * u }, g = T.camara(R, t, O), [xi, xd] = g.hojas ?? [160, 160];
  // la calle, por el hueco: la gente que huye con lo puesto
  if (xd - xi > 4) { R.recorte([xi + 1, 44, xd - 1, 141]); act(EL.vecina2CL, lerp(112, 210, tramo(t, 0, 1.5)), 139, t, { anda: true, dir: 1, sorpresa: true }); act(EL.vecino3CL, lerp(76, 190, tramo(t, 0.2, 2)), 140, t, { anda: true, dir: 1, brazos: true }); act(EL.ninoCL, lerp(60, 176, tramo(t, 0.2, 2)), 141, t, { anda: true, dir: 1 }); R.recorte(null); }
  const emp = EMP.some((q) => t > q - 0.1 && t < q + 0.5), brinco = t > cae && t < cae + 0.3 ? Math.sin((t - cae) / 0.3 * 3.14) * 3 : 0;
  // Carmión, con la soga de la tranca; la suelta y se junta con ellas
  const vc = suave(tramo(t, cae + 0.6, cae + 1.5)), xc = lerp(82, 116, vc); const m = act(EL.carmionCL, xc, 160, t, { dir: 1, anda: vc > 0 && vc < 1, sostiene: vc === 0 ? [97, 143 - u * 6] : false, enfado: t < cae, triste: t > cae + 0.4, salto: brinco });
  if (t < cae - 0.28) T.c_cuerda(R, 97, 116, m.mano[0], m.mano[1], { fina: true, comba: 1 });
  // Cleopatra e Iras: tres empujones, cada una en su hoja
  const va = suave(tramo(t, a(4.1), a(4.6))), x1 = lerp(xi - 17, 139, tramo(t, 2.2, 2.6)), pega = tramo(t, a(4.75), a(4.95));
  act(EL.irasCL, lerp(Math.min(xd + 3, 206), 172, va), 160, t, { dir: -1, anda: (emp && t < 2.2) || (va > 0 && va < 1), enfado: emp, sostiene: t < 2.4 ? [xd - 2, 146] : t > a(4.6) ? [166, 152] : false, triste: t > cae + 0.4, salto: brinco });
  act(EL.cleopatraVelaCL, x1 + pega * 3, 161, t, { dir: 1, anda: emp && t < 2.2, sostiene: t < 2.4 ? [xi + 2, 146] : pega > 0.5 ? [159, 149] : false, enfado: t < 2.4, habla: hab(t, a(4.95), a(5.62)), triste: t > cae + 0.3, salto: brinco });
  // el golpe de la tranca: polvo que cae del dintel y de los calzos
  for (const [x, y, k] of [[110, 124, 1], [210, 124, 2], [160, 122, 3]]) polvo(x, y, t, cae, 14, k, 1.1);
  if (t > cae) for (let i = 0; i < 26; i++) { const v = (t - cae) * (22 + hs(i, 5) * 26), y = 46 + v; if (y < 156 - hs(i, 6) * 30) R.pset(Math.round(108 + hs(i, 7) * 104 + Math.sin(t * 3 + i)), Math.round(y), hex(i & 1 ? '#f0e0b8' : '#c8b088')); }
};

// ── 2 ── Antonio, furioso: la patada al taburete
const pat = a(9.15);
const p2 = (t) => {
  const O = { encuadre: 'salon', camara: 'general', taburete: tramo(t, pat, pat + 1) }, g = T.puerto(R, t, O);
  // el criado de la bandeja, que retrocede con la patada
  const sus = suave(tramo(t, pat + 0.1, pat + 0.5)), cx = lerp(66, 42, sus), cr = act(EL.criado1CL, cx, 163, t, { dir: 1, anda: sus > 0 && sus < 1, sostiene: [cx + 20, 152], sorpresa: t > pat && t < pat + 1.6 });
  { const [mx, my] = cr.mano, tb = sus > 0 && t < pat + 1.4 ? Math.round(Math.sin(t * 40)) : 0; R.rect(mx - 7, my - 2, mx + 9, my - 1, K); R.rect(mx - 6, my - 3, mx + 8, my - 3, hex('#e8c060')); R.rect(mx - 5, my - 2, mx + 7, my - 2, hex('#b8842e')); R.rect(mx - 3, my - 9 + tb, mx + 1, my - 4 + tb, K); R.rect(mx - 2, my - 8 + tb, mx, my - 5 + tb, hex('#d09a48')); for (const [i, j] of [[4, -4], [6, -4], [5, -6]]) { R.disco(mx + i, my + j, 1, hex('#6a3a72')); R.pset(mx + i, my + j - 1, hex('#b080c0')); } }
  // Antonio: vueltas, carrerilla, patada y la mano que señala
  const v1 = tramo(t, P2 + 0.1, a(7.2)), v2 = tramo(t, a(7.35), a(8.3)), v3 = suave(tramo(t, pat - 0.34, pat)), v4 = suave(tramo(t, a(10.05), a(10.6))), xA = lerp(lerp(lerp(lerp(182, 104, v1), 122, v2), 134, v3), 162, v4), an = (v1 > 0 && v1 < 1) || (v2 > 0 && v2 < 1) || (v3 > 0 && v3 < 1) || (v4 > 0 && v4 < 1), hiela = t > a(11.95);
  const golpe = t > pat - 0.04 && t < pat + 0.26;
  act(EL.antonioCL, xA, 160, t * (v3 > 0 && v3 < 1 ? 2 : 1), { dir: v1 < 1 ? -1 : 1, anda: an, enfado: !hiela, sorpresa: hiela, salto: golpe ? 3 : 0, brazos: golpe || (t > a(11.05) && t < a(11.7)), dedo: t > a(10.1) && t < a(11.05), habla: hab(t, a(6), a(8.6)) || hab(t, a(9.6), a(11.75)) });
  if (golpe) { R.rect(148, 156, 153, 158, K); R.rect(147, 156, 152, 157, hex('#6a4020')); for (let i = 0; i < 7; i++) { const w = -1.1 + i * 0.36; R.linea(156 + Math.cos(w) * 5, 150 + Math.sin(w) * 5, 156 + Math.cos(w) * 11, 150 + Math.sin(w) * 11, hex('#ffe890')); } }
  T.puertoDelante(R, t, O);
  // el mensajero, por delante de la mesa: llega sin levantar la cabeza y el taburete le rueda a los pies
  const w1 = tramo(t, P2 + 0.15, a(7.25)), bot = tramo(t, pat + 0.45, pat + 0.85), xM = lerp(lerp(324, 214, w1), 228, bot), alza = t > a(11.55);
  act(alza ? EL.mensajeroCL : gacha(EL.mensajeroCL), xM, 172, t, { dir: -1, anda: w1 > 0 && w1 < 1, triste: true, sorpresa: bot > 0 && t < pat + 1.3, salto: Math.sin(bot * 3.14) * 7, habla: hab(t, a(11.6), a(12.4)) || hab(t, a(7.5), a(8.2)), sostiene: alza });
};

// ── 3 ── Antonio se lo cree
// sentado en el suelo, con el codo en la rodilla: hundido, con la mano en la frente (TAPA), o mirando al vacío (SENT); la capa, detrás
const TAPA = ['......................', '......................', '...kk.kk.kk...........', '..kHHkHHkHHkk.........', '..kHhHHhHHhHHkkk......', '.kHHHhHHHHHhkkSSk.....', '.kHhHHhHHHHkSSSSk.....', '.kHHhHSSHHSkSSSWk.....', '.kHhssSSSSSSkSSSk.....', '.kHHsSkkkSkkkSSk......', '..kHSSSSSSSSkSSk......', '..kkSSSSSkkSkSsk......', '.kMMkkSSSSSkSSk.......', 'kMMQQQkkkkkkSSkk......', 'kMmQqQQqQQkSSSkSkk....', 'kMMqQQqQZkSSSSSSSsk...', 'MMmOOYOZzkSSkkkkSSsk..', 'MmmkZQZzQZkkk..kSSsk..', 'MMmmkZzZzZk...kLLLLLk.', 'kMMMmkkkkkk..kLLLLLLLk', '.kkkkk........kkkkkkk.'];
const SENT = ['..kk.kk.kk............', '.kHHkHHkHHkk..........', '.kHhHHhHHhHHk.........', 'kHHHhHHHHHhHHk........', 'kHhHSHSSSHSSSk........', 'kHHhSSSSSSSSSk........', 'kHhssSkkSSkkSSk.......', 'kHHsSSkkSSkkSsk.......', '.kHSSSSSSSSSSk........', '.kSSSSSSkkSSk.........', '..kkSSSSSSsk..........', '.kMMkksSSskk..........', 'kMMQQQQQQQk...........', 'kMmQqQQqQSSkk.kkk.....', 'kMmQQQQQQkSSSSSSskk...', ...TAPA.slice(15)];
const PAN = () => ({ ...EL.antonioCL.pal, k: K, S: hex('#e8b48a'), s: hex('#c08858'), ...(EL.antonioCL.pal.S ? { S: EL.antonioCL.pal.S, s: EL.antonioCL.pal.s } : {}), W: hex('#ffdcb4'), w: hex('#e8b088') });
const cede = a(13.35), tapa = a(14.35);
const p3 = (t) => {
  const O = { encuadre: 'salon', camara: 'cerca', luz: lerp(0.85, 0.28, suave(tramo(t, a(13.4), a(16)))) }; T.puerto(R, t, O);
  const osc = suave(tramo(t, a(13.6), a(16))) * 0.2;
  tenido(() => {
    // de pie, se le doblan las piernas y queda sentado, con la cara tapada
    const se = suave(tramo(t, cede, cede + 0.36)), sol = t > tapa + 0.15 && Math.sin(t * 9) > 0.35 ? 1 : 0, x = 144;
    if (se < 1) { sombra(x + 7, 160, 8); R.recorte([0, 0, 319, 161]); R.actor(EL.antonioCL, x, Math.round(160 + se * 6), t, { dir: 1, quieto: true, sorpresa: true, sostiene: t < cede ? [164, 152] : false }); R.recorte(null); }
    else {
      for (let i = -13; i <= 26; i++) for (let j = -2; j <= 2; j++) if (((i - 6) / 20) ** 2 + (j / 2.4) ** 2 < 1) R.pset(x + i, 163 + j, mz(R.pget(x + i, 163 + j), K, 0.42));
      for (let y = 157; y <= 164; y++) for (let i = -13; i <= 5; i++) { const w = 6 + (y - 157) * 1.1, u = -4 - i; if (i > 4 || u > w) continue; R.pset(x + i, y, u > w - 1 || y === 164 ? K : ton(ROJ, 1.8 + Math.sin(i * 0.8 + y * 0.5) * 0.9, x + i, y)); }
      R.dibujo(t < tapa ? SENT : TAPA, x, 143 + sol, 1, PAN());
    }
    // el casco se le va de la mano y rueda
    const ru = tramo(t, cede, cede + 1.1), rr = 1 - (1 - ru) ** 2, hx = lerp(166, 198, rr), hy = ru === 0 ? 152 : 162 - Math.abs(Math.sin(rr * 7)) * 8 * (1 - rr); sombra(hx + 1, 168, 6); casco(hx, hy - 1, rr * 12.56 + (ru === 1 ? Math.sin(t * 3) * 0.05 : 0), 1, 1.3);
    // el mensajero se va, de espaldas y despacio
    const sa = tramo(t, P3 + 0.5, a(16.6)); act(gacha(EL.mensajeroCL), lerp(100, -6, sa), 172, t, { dir: sa > 0 ? -1 : 1, anda: sa > 0, triste: true });
  }, hex('#2a1c4a'), osc);
  T.puertoDelante(R, t, O);
};

// ── 4 ── el segundo mensajero, contra la gente
const choca = a(17.85), llega = a(20.0), cae4 = a(21.1);
const naranja = (x, y, t, r = 3) => { sombra(x, y, r + 1); R.disco(Math.round(x), Math.round(y - r), r + 1, K); R.disco(Math.round(x), Math.round(y - r), r, hex('#e87a1e')); const q = x * 0.5; R.pset(Math.round(x + Math.cos(q) * 1.6), Math.round(y - r + Math.sin(q) * 1.6), hex('#ffc070')); R.pset(Math.round(x - Math.cos(q) * 1.6), Math.round(y - r - Math.sin(q) * 1.6), hex('#3a7a2a')); };
const carro = (cx, s, t, inc) => { cx = Math.round(cx); const io = (i) => Math.round(i * inc * 0.2); sombra(cx, s, 17);
  for (let i = -17; i <= 17; i++) { const y = s - 19 + io(i); R.rect(cx + i, y, cx + i, y + 10, Math.abs(i) === 17 ? K : hex(i % 6 === 0 ? '#5a3418' : '#a8703a')); R.pset(cx + i, y, K); R.pset(cx + i, y + 1, hex('#dca868')); R.pset(cx + i, y + 5, hex('#7a4a24')); R.pset(cx + i, y + 10, K); }
  palo(cx + 16, s - 15 + io(16), cx + 27, s - 17 + io(26));
  for (let f = 0; f < 3; f++) for (let k = 0; k < 6 - f; k++) { const x = cx - 13 + f * 2.6 + k * 5.2, y = s - 21 - f * 4 + io(x - cx); R.disco(Math.round(x), Math.round(y), 3, K); R.disco(Math.round(x), Math.round(y), 2, hex((k + f) % 3 ? '#e87a1e' : '#f0a030')); R.pset(Math.round(x) - 1, Math.round(y) - 1, hex('#ffd890')); }
  for (const w of [-9, 9]) { R.disco(cx + w, s - 6, 6, K); R.anillo(cx + w, s - 6, 5, hex('#c08a4a')); R.anillo(cx + w, s - 6, 4, hex('#8a5a2e')); const an = -cx / 6; for (let k = 0; k < 3; k++) { const q = an + k * 1.047; R.linea(Math.round(cx + w - Math.cos(q) * 4), Math.round(s - 6 - Math.sin(q) * 4), Math.round(cx + w + Math.cos(q) * 4), Math.round(s - 6 + Math.sin(q) * 4), hex('#dca868')); } R.pset(cx + w, s - 6, hex('#ffe08a')); } };
const p4 = (t) => {
  const O = { encuadre: 'calle', camara: 'general', hora: 'velas' }; T.puerto(R, t, O); const d = t - P4;
  // la gente, en contra: una vecina con su cántaro y otra con el niño de la mano
  const g1 = act(EL.vecina2CL, 100 - d * 30, 150, t, { dir: -1, anda: true }); { const [x, y] = [g1.cabeza[0], g1.cabeza[1]]; R.disco(x, y - 5, 5, K); R.disco(x, y - 5, 4, hex('#b05a30')); R.rect(x - 2, y - 11, x + 2, y - 8, K); R.rect(x - 1, y - 11, x + 1, y - 8, hex('#d07a48')); R.pset(x - 2, y - 7, hex('#f0a878')); R.rect(x - 3, y - 4, x + 3, y - 4, hex('#f0e0b8')); }
  // el carro de la fruta, que se para con el golpe
  const cx = lerp(210, 146, suave(tramo(t, P4 - 0.6, choca))), inc = t > choca ? Math.exp(-(t - choca) * 2.6) * Math.cos((t - choca) * 13) : 0; carro(cx, 160, t, inc); act(EL.vecino1CL, cx + 27, 160, t, { dir: -1, anda: t < choca, sostiene: t < choca ? [cx + 26, 144] : false, brazos: t > choca + 0.15 && t < choca + 1.5, enfado: t > choca, dedo: t > choca + 1.7 && t < choca + 2.6, habla: hab(t, choca + 0.2, choca + 2.6) });
  // el criado que viene de palacio con el casco
  const vi = suave(tramo(t, a(18.4), llega - 0.1)), xC = lerp(326, 238, vi), no = t > a(20.35) && t < a(21.2) ? Math.round(Math.sin(t * 11)) : 0, c1 = act(gacha(EL.criado1CL, 1), xC + no * 0.6, 163, t, { dir: -1, anda: vi > 0 && vi < 1, sostiene: [xC - 6, 153], triste: true }); casco(c1.mano[0] - 3, c1.mano[1] - 6, 0, -1, 1.45);
  // el mensajero: corre, choca, salta una naranja y llega tarde
  const e1 = tramo(t, P4 - 0.1, choca), e2 = tramo(t, choca + 0.12, llega), xM = lerp(lerp(-16, 108, e1), 204, e2), yM = Math.round(lerp(163, 168, tramo(t, choca, choca + 0.4))), sal = Math.sin(tramo(t, choca + 0.5, choca + 0.95) * 3.14) * 11, ro = suave(tramo(t, cae4, cae4 + 0.35)), par = e2 >= 1;
  if (ro > 0) {
    // de rodillas: el muslo delante, la pantorrilla hacia atrás y la sandalia; alarga la mano hacia el casco
    const X = Math.round(xM), y = yM, pal = { k: K, S: hex('#c98c5a'), s: hex('#9a6238'), F: hex('#4a2a18') };
    sombra(X + 4, y, 11); R.recorte([0, 0, 319, ro > 0.5 ? y - 4 : y]); R.actor(gacha(EL.mensajeroCL, 1), X, y + Math.round(ro * 3) - (ro > 0.5 ? 1 : 0), t, { dir: 1, triste: true, quieto: true, parpadea: t > cae4 + 0.6, sostiene: t < cae4 + 0.6 ? [X + 21, y - 10] : false }); R.recorte(null);
    if (ro > 0.5) R.dibujo(['.......kSSSSSSk...', '.kk....kSSSSSSSk..', 'kFFkkkkkSSSSSSSk..', 'kFFsSSSSsSSSSSSk..', '.kkkkkkkkkkkkkkk..'], X - 4, y - 3, 1, pal);
  }
  else act(EL.mensajeroCL, xM, yM, par ? t : t * 1.7, { dir: 1, anda: !par, salto: sal, dedo: t < choca - 0.2, brazos: (t > choca - 0.05 && t < choca + 0.3) || (t > llega + 0.05 && t < a(20.5)), sorpresa: (t > choca - 0.05 && t < choca + 0.8) || (t > a(20.5) && t < cae4), habla: hab(t, P4, choca - 0.1) || hab(t, llega, a(20.5)) });
  // las naranjas que ruedan
  for (const [k, vx, vy, t1] of [[0, 21, 9, 0], [1, 8, 13, 0.12], [2, -24, 10, 0.2]]) { const u = t - choca - t1; if (u <= 0) continue; const f = 1 - Math.exp(-u * 1.1), bo = Math.abs(Math.sin(u * 7)) * 9 * Math.exp(-u * 2.6), x = 136 + vx * f * 2, y = 163 + vy * f; naranja(x, y - bo, t); }
  // en primer término, un vecino que se lleva al niño
  const xn = 112 - d * 84; act(EL.vecino3CL, xn, 177, t, { dir: -1, anda: true }); act(EL.ninoCL, xn + 17, 177, t + 0.4, { dir: -1, anda: true, sorpresa: true });
  T.puertoDelante(R, t, O); polvo(134, 160, t, choca, 9, 4, 0.8);
};

// ── 5 ── la puerta no se abre
const TOC = [24.5, 24.9, 25.32].map(b);
const p5 = (t) => {
  const O = { encuadre: 'puerta', camara: 'general' }; T.plaza(R, t, O);
  const v = suave(tramo(t, P5 - 0.4, b(24.1))), xc = lerp(-30, 92, v);
  // los que esperan junto a la puerta
  act(EL.vecina4CL, 243, 164, t, { dir: -1, triste: true, sostiene: t > b(25.4) ? [246, 150] : false });
  // el que llama: tres golpes con la palma, el oído en la junta y la vuelta
  const w = tramo(t, P5 - 0.2, b(24.2)), oye = tramo(t, b(25.5), b(25.75)), gi = t > b(26.08), k = TOC.some((q) => t > q - 0.08 && t < q + 0.1);
  const lam = act(EL.mensajeroCL, lerp(46, 180, w) + oye * 5, lerp(166, 155, w), t, { dir: gi ? -1 : 1, anda: w < 1, sostiene: w >= 1 && !gi ? (k ? [203, 138] : [198, 143]) : false, enfado: t > b(24.3) && t < b(25.5), sorpresa: oye > 0 && !gi, brazos: gi, triste: gi, habla: hab(t, b(24.3), b(25.5)) });
  TOC.forEach((q, i) => { const u = (t - q) / 0.4; if (u > 0 && u < 1) for (let r = 0; r < 9; r++) { const an = r / 9 * 6.28; R.pset(Math.round(201 + Math.cos(an) * (3 + u * 12)), Math.round(138 + Math.sin(an) * (3 + u * 9)), hex('#fff2c0')); } polvo(200, 146, t, q, 6, i, 0.6); });
  porta(xc, 170, t, v < 1);
  T.plazaDelante(R, t, O);
};

// ── 6 ── las cuerdas de la obra, por la ventana
const asoma = b(29.05), suelta = b(30.5), toca = b(31.2);
const sillar = (x, y, s, atado) => { const w = Math.round(11 * s), h1 = Math.round(14 * s); x = Math.round(x); y = Math.round(y); R.rect(x - w - 1, y - h1 - 1, x + w + 1, y, K); const Z = H('#8a7a72', '#b4a698', '#d8ccba', '#f0e8d8', '#fffaf0'); for (let j = -h1; j < 0; j++) for (let i = -w; i <= w; i++) R.pset(x + i, y + j, j < -h1 + 2 ? Z[4] : i > w - 2 ? Z[1] : j > -3 ? Z[1] : ton(Z, 2.2 + (hs(i >> 1, j >> 1, 8) - 0.5) * 1.4, x + i, y + j)); if (atado) { for (const i of [-1, 0, 1]) R.linea(x + i, y - h1, x + i, y - 1, hex(i ? '#7a5a34' : '#ecd49a')); R.rect(x - w, y - Math.round(h1 / 2) - 1, x + w, y - Math.round(h1 / 2) + 1, hex('#c29c62')); R.rect(x - w, y - Math.round(h1 / 2) + 1, x + w, y - Math.round(h1 / 2) + 1, hex('#7a5a34')); } };
const p6 = (t) => {
  const cu = tramo(t, suelta, toca) ** 2, O = { encuadre: 'pie', camara: 'cerca', cuerdas: cu }, g = T.mausoleo(R, t, O);
  // las tres, en la ventana
  const sube = suave(tramo(t, asoma, asoma + 0.45)); if (sube > 0) { const [x0, y0, x1, y1] = g.ventana; R.recorte([x0, y0, x1, y1 + 2]); const tira = t > suelta - 0.1 && t < suelta + 0.55, ay = Math.round(lerp(100, 77, sube));
    act(EL.irasCL, 126, ay, t, { sombra: false, dir: 1, brazos: tira, sorpresa: t < suelta }); act(EL.carmionCL, 189, ay, t + 0.5, { sombra: false, dir: -1, brazos: tira, habla: hab(t, toca + 0.6, P7) }); act(EL.cleopatraVelaCL, 157, ay, t, { sombra: false, dir: 1, dedo: t > asoma + 0.5 && t < suelta - 0.1, sorpresa: t < asoma + 0.9, habla: hab(t, asoma + 0.4, suelta) || hab(t, toca + 0.3, toca + 1.6), triste: t > suelta }); R.recorte(null); }
  T.mausoleoDelante(R, t, { ...O, capa: 'ventana' });
  // la obra: la guindola colgada de una viga del muro, con el pintor que retoca el friso y se vuelve al verlas
  { const os = Math.round(Math.sin(t * 1.1) * 1.2), ve = t > asoma + 0.35; palo(10, 28, 74, 26, H('#e0b070', '#8a5a2e'), 2); for (const x of [18, 66]) { R.disco(x, 31, 3, K); R.disco(x, 31, 2, hex('#c08a4a')); R.linea(x, 34, x + os, 88, hex('#5a4022')); R.linea(x + 1, 34, x + 1 + os, 88, hex('#ecd49a')); } for (let i = 8; i < 78; i++) for (let y = 98; y < 104; y++) if (by(i + os, y) < 0.6) R.pset(i + os + 4, y, mz(R.pget(i + os + 4, y), K, 0.25));
    R.rect(8 + os, 88, 76 + os, 93, K); R.rect(9 + os, 89, 75 + os, 90, hex('#e0b070')); R.rect(9 + os, 91, 75 + os, 92, hex('#9a6a38')); for (const i of [22, 41, 60]) R.rect(i + os, 89, i + os, 92, hex('#6a4424'));
    for (const [i, c] of [[12, '#2a8a8a'], [21, '#c8483a']]) { R.rect(i + os, 81, i + 7 + os, 87, K); R.rect(i + 1 + os, 82, i + 6 + os, 87, hex('#b8784a')); R.rect(i + 1 + os, 82, i + 6 + os, 83, hex(c)); }
    const pi = R.actor(EL.criado2CL, 42 + os, 87, t, { dir: ve ? 1 : -1, sostiene: ve ? false : [41 + os, 70 + Math.sin(t * 5) * 4], dedo: ve && t < suelta, brazos: t > toca && t < toca + 1.2, sorpresa: ve && t < toca, sonrisa: t >= toca }); if (!ve) { const [mx, my] = pi.mano; palo(mx, my, mx - 5, my - 3); R.rect(mx - 8, my - 6, mx - 5, my - 2, K); R.rect(mx - 7, my - 5, mx - 6, my - 3, hex('#c8483a')); } }
  // los que han traído a Antonio esperan a la derecha
  porta(267, 168, t, false, { dir: -1 });
  // el sillar que baja atado a la cuerda y el cantero que lo desata y lo aparta
  const des = t > b(32.35), em = suave(tramo(t, b(32.45), b(33.15))), sx = lerp(151, 131, cu) - em * 22, sy = lerp(78, 172, cu);
  // el cantero de la izquierda: talla, levanta la vista, se aparta y vuelve
  const re = suave(tramo(t, suelta + 0.05, toca - 0.15)), vu = suave(tramo(t, toca + 0.35, b(32.1))), xk = lerp(lerp(86, 60, re), 97, vu) - em * 22, talla = t < asoma, gm = Math.sin(t * 9.5);
  sillar(66 - 0, 171, 0.9, false);
  const c1 = act(EL.cantero1CL, vu > 0 ? xk : xk, 172, t, { dir: talla || re > 0 ? (talla ? -1 : 1) : 1, anda: (re > 0 && re < 1) || (vu > 0 && vu < 1) || (em > 0 && em < 1), sostiene: talla ? [xk - 6, 155 + gm * 5] : vu >= 1 ? [sx - 9, 162] : false, sorpresa: t > asoma + 0.2 && t < toca + 0.4, sonrisa: vu >= 1 });
  if (talla) { const [mx, my] = c1.mano; palo(mx, my, mx - 5, my - 6); R.rect(mx - 9, my - 10, mx - 3, my - 5, K); R.rect(mx - 8, my - 9, mx - 4, my - 6, hex('#a8a4b4')); if (gm > 0.7) for (let i = 0; i < 4; i++) R.pset(74 + Math.round(hs(i, Math.floor(t * 5)) * 10), 154 - Math.round(hs(i, 3, Math.floor(t * 5)) * 7), hex('#fff6d0')); }
  if (cu > 0) { if (cu < 1) sombra(sx, 174, 4 + cu * 8, 20 * (1 - cu)); else sombra(sx, 172, 14); sillar(sx, sy, 0.5 + 0.55 * cu, !des); }
  polvo(131, 172, t, toca, 18, 9, 1.4);
  // el otro, entre las dos cuerdas: barre, se aparta, coge la de la derecha, le da dos tirones y hace la seña de «arriba»
  const ap = suave(tramo(t, suelta, toca - 0.1)), vb = suave(tramo(t, toca + 0.3, toca + 0.8)), xb = lerp(lerp(160, 176, ap), 181, vb), tiron = t > toca + 0.9 && t < toca + 1.6 ? Math.abs(Math.sin((t - toca) * 9)) * 3 : 0, c2 = act(EL.cantero2CL, xb, 174, t, { dir: 1, anda: (ap > 0 && ap < 1) || (vb > 0 && vb < 1), sostiene: t < asoma ? [xb + 19 + Math.sin(t * 6) * 3, 160] : vb >= 1 && t < b(32.7) ? [199, 160 + tiron] : false, dedo: t > b(32.7), sorpresa: t > asoma + 0.3 && t < toca + 0.2, sonrisa: t > toca + 0.5, habla: hab(t, b(32.6), P7) });
  if (t < asoma) { T.c_gagCL(R, c2.mano[0] + 1, 174, t, { pieza: 'escoba', ang: Math.sin(t * 6) * 0.14 }); polvo(c2.mano[0] + 6, 174, t, P6 + 0.52 * Math.floor((t - P6) / 0.52), 4, 2, 0.6); }
  T.mausoleoDelante(R, t, { ...O, capa: 'frente' });
};

// ── 7 ── las tres jalan
const TIR = [33.6, 34.35, 35.1, 35.8, 36.45].map(b);
const p7 = (t) => {
  const tir = TIR.reduce((s, q) => s + suave(tramo(t, q, q + 0.42)), 0) / 5, O = { encuadre: 'ventana', camara: 'general', tira: tir * 0.96, luz: 1 }; T.camara(R, t, O);
  const f = TIR.reduce((s, q) => s + suave(tramo(t, q, q + 0.4)) - suave(tramo(t, q + 0.42, q + 0.68)), 0), jala = f > 0.15, ay = lerp(152, 112, tir);
  if (ay < 148) { R.recorte([178, 32, 268, 137]); T.d_colgado(R, 230, ay, t, { dir: 1, cara: { triste: true } }); R.recorte(null); }
  T.camaraDelante(R, t, O);
  // de atrás adelante: Iras, Carmión y la reina, que al final suelta y corre a la ventana
  const co = suave(tramo(t, b(36.98), b(37.45))), rb = t > TIR[3] && t < TIR[3] + 0.35 ? 1 : 0;
  [[EL.irasCL, 56, 157], [EL.carmionCL, 87, 159]].forEach(([d, x, y], i) => { const X = x - f * 6 - (i === 0 ? rb * 3 : 0); const h1 = act(d, X, y, t, { dir: 1, anda: f > 0.02 && f < 0.98, sostiene: [X + 21, 146], enfado: jala, triste: !jala, salto: i === 0 ? rb * 2 : 0 }); sudor(h1.cabeza[0], h1.cabeza[1], t, TIR[(i * 2 + 1) % 5] + 0.1, -1); });
  const X = 119 - f * 7 * (1 - co) + co * 46, q = act(EL.cleopatraVelaCL, X, 160, t, { dir: 1, anda: (f > 0.02 && f < 0.98) || (co > 0 && co < 1), sostiene: co === 0 ? [X + 21, 145] : co >= 1 ? [X + 24, 136] : false, brazos: co > 0 && co < 1, enfado: jala && !co, sorpresa: co > 0, habla: hab(t, TIR[4], P8) }); sudor(q.cabeza[0], q.cabeza[1], t, TIR[2] + 0.1, -1);
  TIR.forEach((z, i) => { polvo(118, 160, t, z, 5, i, 0.5); polvo(62, 157, t, z, 5, i + 9, 0.5); });
};

// ── 8 ── GAG 2: Atom jala y el que sube es él
const vuela = b(39.35);
const cabo = (x0, y0, x1, y1, t) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const u = i / n, x = Math.round(lerp(x0, x1, u)), y = Math.round(lerp(y0, y1, u)), q = (y + Math.round(t * 5)) % 6; for (let j = -1; j <= 2; j++) R.pset(x + j, y, j < 0 || j === 2 ? hex('#4a2c1a') : (q + j * 2) % 6 < 2 ? hex('#a8743c') : j ? hex('#dcae68') : hex('#ffe8b0')); } };
const p8 = (t) => {
  const O = { encuadre: 'puerta', camara: 'cerca', anima: 1, sube: lerp(0.34, 0.8, tramo(t, P8 - 0.3, P9 + 0.4)) }, g = T.plaza(R, t, O);
  T.d_colgado(R, g.bulto[0], g.bulto[1], t, { dir: 1, cara: { triste: true } });
  // Atom: tres tirones desde abajo y, a la tercera, el tirón se lo lleva a él
  const u = tramo(t, vuela, vuela + 0.5), sub = u < 1 ? 1 - (1 - u) ** 3 : 1 + Math.sin((t - vuela - 0.5) * 7) * 0.05 * Math.exp(-(t - vuela - 0.5) * 2), tr = u > 0 ? 0 : Math.abs(Math.sin((t - P8) * 4.2)) * 6, S = 1.5;
  // la cuerda del decorado: x a la altura y (se mece); arriba, la mano de Atom va cogida a ella
  const [cx, cy] = g.cabo, soga = (y) => 225 + (cx - 226) * (y / 84) ** 2, ay = lerp(113, 66 + (u >= 1 ? Math.sin((t - vuela) * 5) * 4 : 0), sub), ax = lerp(215 - tr * 0.7, soga(ay - 21) - 11, clamp(u * 3));
  if (u === 0) { sombra(ax, 113, 10); const m = T.AT.atom(R, ax, 113, t, { s: S, dir: 1, pose: 'sostiene', cara: tr > 3 ? 'normal' : 'sonrisa' }); cabo(cx, cy - 1, m.mano[0] - 1, m.mano[1], t); cabo(m.mano[0] - 1, m.mano[1], m.mano[0] + 4, 112, t); }
  else { if (u < 1) for (let i = 0; i < 5; i++) R.rect(Math.round(ax - 12 + i * 6), Math.round(ay + 4 + (i & 1) * 5), Math.round(ax - 12 + i * 6), Math.round(ay + 16 + (i & 1) * 7), hex('#fff6dc')); T.AT.atom(R, ax, ay, t, { s: S, dir: 1, pose: 'brazos', cara: t > b(40.4) ? 'sonrisa' : 'sorpresa' }); polvo(215, 112, t, vuela, 10, 6, 0.9); }
  T.plazaDelante(R, t, O);
};

// ── 9 ── «And Antony died there, with her»
const muere = b(43.13);
const golondrina = (x, y, t) => { const al = Math.sin(t * 17) * 4, c = hex('#1e2444'), d = hex('#f4e6d0'); x = Math.round(x); y = Math.round(y); R.linea(x, y, x - 5, Math.round(y - al), c); R.linea(x, y, x + 5, Math.round(y - al * 0.8), c); R.rect(x - 2, y, x + 2, y + 1, c); R.pset(x - 3, y, hex('#c8583a')); R.pset(x, y + 2, d); R.pset(x + 3, y + 1, c); R.pset(x + 4, y + 2, c); R.pset(x + 4, y, c); };
const p9 = (t) => {
  const luz = 1 - suave(tramo(t, muere - 0.15, b(44.35))), O = { encuadre: 'ventana', camara: 'cerca', luz }; T.camara(R, t, O);
  const no = (1 - luz) * 0.42, N = hex('#1a2350'), mu = suave(tramo(t, muere, muere + 0.5)), ab = suave(tramo(t, b(42.1), b(42.6)));
  // la golondrina del alféizar levanta el vuelo
  { const u = tramo(t, muere - 0.1, b(44.4)); R.recorte([4, 25, 43, 125]); if (u === 0) { R.rect(26, 104, 31, 107, hex('#1e2444')); R.rect(27, 107, 30, 108, hex('#f4e6d0')); R.pset(25, 104 + (Math.sin(t * 5) > 0.6 ? 1 : 0), hex('#c8583a')); } else golondrina(28 - u * 14, 102 - u * 62, t); R.recorte(null); }
  tenido(() => { act(gacha(EL.irasCL, 1), lerp(56, 67, suave(tramo(t, P9, b(41.9)))), 160, t, { dir: 1, anda: t < b(41.9), triste: true, parpadea: t > muere + 0.4 }); act(gacha(EL.carmionCL, 1), 238, 162, t, { dir: -1, triste: true, sostiene: [238, 151], parpadea: t > muere + 0.6 }); }, N, no);
  const xA = 166 - Math.round(ab * 4), nl = no * 0.35;
  tenido(() => R.actor(mu > 0.5 ? gacha(EL.antonioCL, 1) : EL.antonioCL, xA, 146 + Math.round(mu * 3), t, { dir: -1, quieto: true, sonrisa: t < muere, parpadea: mu > 0.2 }), N, nl);
  T.camaraDelante(R, t, O);
  // Cleopatra, sentada en el borde del lecho: le coge la mano, se inclina y lo abraza
  tenido(() => {
    const xc = 141 + Math.round(ab * 6) + Math.round(mu * 2), car = Math.sin((t - P9) * 4.4) * 2.4;
    for (let i = -9; i <= 9; i++) for (let j = -1; j <= 1; j++) if ((i / 10) ** 2 + (j / 1.8) ** 2 < 1) R.pset(xc + 7 + i, 152 + j, mz(R.pget(xc + 7 + i, 152 + j), K, 0.4));
    R.actor(mu > 0.6 ? gacha(EL.cleopatraVelaCL, 2) : EL.cleopatraVelaCL, xc, 152, t, { dir: 1, sorpresa: t < b(41.7), triste: true, habla: hab(t, b(41.4), b(42)), parpadea: t > muere + 0.6, sostiene: [xA + 3, (mu > 0.2 ? 144 : 139) + (mu > 0.2 ? 0 : car)] });
  }, N, nl);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], {
  año: -30,
  efectos: [[EMP[0], 'puerta'], [EMP[2], 'puerta'], [cae, 'cerrojo'], [P2 + 0.3, 'pasos'], [pat, 'toc'], [pat + 0.45, 'golpecito'], [cede + 0.15, 'golpecito'], [cede + 0.6, 'toc'], [P4 + 0.1, 'pasos'], [choca, 'carro'], [cae4 + 0.2, 'golpecito'],
    [P5 + 0.2, 'pasos'], [TOC[0], 'golpecito'], [TOC[1], 'golpecito'], [TOC[2], 'golpecito'], [P6 + 0.6, 'maquina'], [suelta, 'whoosh'], [toca, 'boom'], [TIR[0], 'carro'], [TIR[3], 'carro'], [P8 + 0.2, 'publico'], [vuela, 'boing']],
});
''')

E['cl-carta'] = ('La carta', '''// CL-CARTA (frases 8 y 9). Siete planos, todos en el año −30 (el pasillo y la lámpara, juntos: «sent his people running» y «too
// late» no daban para dos planos de 3,5 s):
//  1. el despacho: Octavio rodea la mesa, empuja con el dedo el carrito de la silla vacía y manda a los dos hombres;
//  2. la puerta en corte: uno platica por la rendija y Cleopatra contesta del otro lado; detrás, el otro pasa de puntillas
//     con la escalera al hombro y le hace «chis»;
//  3. la fachada: apoya la escalera, Atom la sujeta sin pensar, el hombre trepa y se mete por la ventana; Atom mira arriba
//     y se da cuenta: se tapa la boca;
//  4. la terraza, de noche: pasa el guardia, el romano joven le habla al oído y a ella se le cae la guirnalda al agua;
//  5. la mesa: escribe, dobla, sella en «sealed» y la carta se levanta, enorme;
//  6. el despacho: el soldado trae la carta, Octavio parte el sello, lee, se le cambia la cara y en «happening» (el golpe de la
//     banda) da un puñetazo en la mesa que sacude la maqueta;
//  7. el pasillo: los guardias llegan corriendo a la puerta cerrada, uno la golpea y la lámpara se apaga sola.''', COMUN + r'''
const a = (s) => en('escalera', (s - 0.5) / 16.286), b = (s) => en('carta', (s - 17.186) / 19.068);
// los cortes: «to the tomb», «the other», «A few days later», «So she sent», «And when he opened it», «and sent his people»
const P2 = a(7.15), P3 = a(11.0), P4 = b(16.97), P5 = b(22.42), P6 = b(26.0), P7 = b(32.42);

// ── 1 ── la maqueta del desfile
const p1 = (t) => {
  const mq = suave(tramo(t, a(2.95), a(5.05))), O = { encuadre: 'despacho', camara: 'general', maqueta: mq }; T.octavio(R, t, O);
  // Octavio, detrás de la mesa: llega, mira la silla, empuja el carro y da la orden
  const v = suave(tramo(t, 0.1, a(1.9))), d = mq * 16, orden = t > a(6.2), xO = lerp(205, 129, v) + d;
  act(EL.octavioTogaCL, xO, 141, t, { sombra: false, dir: v < 1 || orden ? -1 : 1, anda: (v > 0 && v < 1) || (mq > 0 && mq < 1), sostiene: v >= 1 && t < a(5.3) ? [xO + 19, 132] : false, sonrisa: t > a(1.5) && !orden, dedo: orden, enfado: orden, habla: hab(t, a(1.5), a(2.5)) || hab(t, a(6.2), a(7.3)), brazos: t > a(5.55) && t < a(5.95) });
  T.octavioDelante(R, t, O);
  // el brillo de la silla vacía
  const br = Math.max(0, Math.sin(tramo(t, a(1.3), a(2.3)) * 3.14)) + Math.max(0, Math.sin(tramo(t, a(4.2), a(5.4)) * 3.14)); if (br > 0) { const x = Math.round(148 + d), y = 121, n = Math.round(br * 7); for (let i = 2; i <= n; i++) { const c = hex(i > 4 ? '#ffe08a' : '#fffbe0'); R.pset(x + i, y, c); R.pset(x - i, y, c); R.pset(x, y - i, c); R.pset(x, y + i, c); } R.rect(x - 1, y - 1, x + 1, y + 1, hex('#ffffff')); }
  // los dos hombres: el segundo no puede con las ganas de tocar los soldaditos y el primero lo aparta
  const ir = suave(tramo(t, a(2.1), a(2.7))) - suave(tramo(t, a(4.1), a(4.5))), sale = tramo(t, a(6.75), a(7.9)), x1 = lerp(36, -20, sale), x2 = lerp(60, 80, ir) - sale * 62, no = t > a(3.9) && t < a(4.6);
  const s2 = act(EL.enviado2CL, x2, 164, t, { dir: sale > 0 || (t > a(4.1) && t < a(4.5)) ? -1 : 1, anda: (ir > 0 && ir < 1) || sale > 0, sostiene: ir >= 1 ? [103, 149] : false, sonrisa: ir > 0.5, sorpresa: no, salto: t > a(6.4) && t < a(6.6) ? 2 : 0 });
  act(EL.enviado1CL, x1 + (no ? 6 : 0), 168, t, { dir: sale > 0 ? -1 : 1, anda: sale > 0, dedo: t > a(0.8) && t < a(1.7), enfado: no, sostiene: no ? [x1 + 24, 154] : false, habla: hab(t, a(0.8), a(1.7)) || hab(t, a(3.9), a(4.5)), salto: t > a(6.4) && t < a(6.6) ? 2 : 0 });
  // el guardia de la derecha, con su lanza
  const g1 = act(EL.legionarioCL, 283, 166, t, { dir: -1, sostiene: [280, 154] }); palo(g1.mano[0], 168, g1.mano[0], 122); R.poligono([[g1.mano[0] - 3, 122], [g1.mano[0] + 1, 113], [g1.mano[0] + 5, 122]], K); R.poligono([[g1.mano[0] - 1, 121], [g1.mano[0] + 1, 115], [g1.mano[0] + 3, 121]], hex('#d8dce8'));
};

// ── 2 ── a través de la puerta
const p2 = (t) => {
  const contesta = t > a(9.95), O = { encuadre: 'entrada', camara: 'cerca', voz: contesta ? 'dentro' : 'fuera' }; T.camara(R, t, O);
  // el de la escalera, por detrás: de puntillas, se para y pide silencio
  const q1 = tramo(t, a(8.1), a(9.2)), q2 = tramo(t, a(9.85), a(11.3)), chis = q1 >= 1 && q2 === 0, x2 = lerp(lerp(92, 58, q1), 2, q2), pu = chis ? 0 : Math.abs(Math.sin(t * 9)) * 2;
  const e2 = act(EL.enviado2CL, x2, 152, t * 0.8, { dir: chis ? 1 : -1, anda: !chis, salto: pu, dedo: chis }); escala(x2 - 26, 146 - pu, x2 + 42, 142 - pu, 7);
  // el que platica
  const v = suave(tramo(t, P2 - 0.2, a(8.35))), x1 = lerp(28, 119, v); act(EL.enviado1CL, x1, 158, t, { dir: 1, anda: v < 1, dedo: t > a(8.9) && t < a(9.45), brazos: t > a(9.55) && t < a(9.9), sostiene: v >= 1 && (t < a(8.9) || contesta) ? [134, 149] : false, sonrisa: !contesta, habla: hab(t, a(8.5), a(9.95)), sorpresa: t > a(10.7) });
  // Cleopatra al otro lado, e Iras detrás con la lámpara de mano
  const w = suave(tramo(t, a(8.2), a(8.8))); act(EL.irasCL, lerp(206, 190, w), 157, t, { dir: -1, anda: w > 0 && w < 1, sorpresa: t > a(8.7) && t < a(9.6), triste: contesta, sostiene: contesta ? [189, 146] : false });
  act(EL.cleopatraVelaCL, lerp(178, 163, w), 159, t, { dir: -1, anda: w > 0 && w < 1, sostiene: w >= 1 && !(t > a(10.1) && t < a(10.6)) ? [160, 149] : false, dedo: t > a(10.1) && t < a(10.6), enfado: t > a(9.9), sorpresa: t > a(8.7) && t < a(9.3), habla: hab(t, a(9.95), P3 + 0.3) });
};

// ── 3 ── la escalera y Atom
const apoya = a(11.95), sube3 = a(12.65), entra = a(15.25), cuenta = a(15.55);
const p3 = (t) => {
  const O = { encuadre: 'pie', camara: 'general', hora: 'dia' }, g = T.mausoleo(R, t, O), [vx0, vy0, vx1, vy1] = g.ventana;
  const ap = tramo(t, P3 + 0.25, apoya), pt = lerp(276, 214, ap * ap), py = lerp(66, 57, ap), tem = (t > apoya && t < apoya + 0.4 ? Math.sin(t * 50) * 1.4 : 0) + (t > sube3 && t < entra ? Math.sin(t * 8) * 0.6 : 0);
  // el que ya entra: dentro del hueco, tapado por el alféizar
  const de = tramo(t, entra, a(15.95)); if (de > 0) { R.recorte([vx0, vy0, vx1, vy1 + 1]); R.actor(EL.enviado2CL, Math.round(lerp(204, 190, de)), Math.round(lerp(66, 84, de ** 2)), t, { dir: -1, quieto: true, brazos: de < 0.5, sorpresa: de < 0.6 }); R.recorte(null); }
  T.mausoleoDelante(R, t, { ...O, capa: 'ventana' });
  for (let i = 0; i < 100; i++) { const u = i / 100, X = lerp(240, pt + 6, u), Y = lerp(158, py + 4, u); for (const d of [0, 1, 2, 10, 11, 12]) R.pset(Math.round(X + d), Math.round(Y), mz(R.pget(Math.round(X + d), Math.round(Y)), K, 0.26 * ap)); }
  escala(236, 158, pt + tem, py, 11);
  // trepa: cinco pasos, uno para mirar abajo
  const paso = [12.65, 13.1, 13.55, 14.3, 14.75].map(a), ns = paso.reduce((s, q) => s + suave(tramo(t, q, q + 0.38)), 0) / 5, mira = t > a(13.95) && t < a(14.28);
  if (de === 0) { if (t < sube3) { const xe = lerp(250, 232, ap); act(EL.enviado2CL, xe + 14 * (1 - tramo(t, apoya, sube3)), 160, t, { dir: -1, anda: t < apoya || t > apoya + 0.3, brazos: t < apoya, enfado: t < apoya }); } else { const ex = lerp(229, 209, ns), ey = lerp(158, 82, ns); R.actor(EL.enviado2CL, Math.round(ex), Math.round(ey), t, { dir: mira ? 1 : -1, anda: !mira, sostiene: mira ? false : [ex - 5, ey - 16 - (Math.floor(t * 5) % 2) * 3], dedo: mira }); } }
  // el que platica, en la rendija; tose fuerte cuando golpea la escalera
  const tos = t > apoya && t < apoya + 0.7; act(EL.enviado1CL, 58, 160, t, { dir: 1, sostiene: !tos ? [80, 146] : false, brazos: tos, habla: hab(t, P3, a(14.9)), sorpresa: tos, sonrisa: true });
  // Atom pasa por ahí, sujeta la escalera, mira arriba y cae en la cuenta
  const va = tramo(t, P3 + 0.1, a(12.35)), xA = lerp(306, 257, va) + suave(tramo(t, cuenta + 0.35, cuenta + 0.6)) * 9, dc = t > cuenta; sombra(xA, 164, 11);
  T.AT.atom(R, xA, 164, t, { s: 1.5, dir: -1, pose: va < 1 ? 'camina' : dc ? (t > cuenta + 0.3 ? 'piensa' : 'brazos') : 'sostiene', cara: dc ? 'sorpresa' : t > a(14.35) ? 'normal' : 'sonrisa' });
  if (dc && t < cuenta + 0.8) for (const [i, j] of [[-10, -6], [0, -9], [10, -6]]) R.linea(xA + i, 128 + j, Math.round(xA + i * 1.5), 128 + j - 6, hex('#fff2b0'));
  T.mausoleoDelante(R, t, { ...O, capa: 'frente' });
};

// ── 4 ── el aviso, de noche
const FLO = H('#dfe2f6', '#e88cbc', '#ecca78', '#e0688c'), VE = H('#1c4a30', '#3a8a4a', '#74c060');
const guirnalda = (x0, y0, x1, y1, co, k = 0) => { const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([Math.round(lerp(x0, x1, u)), Math.round(lerp(y0, y1, u) + co * 4 * u * (1 - u))]); } for (const [x, y] of P) R.rect(x - 2, y - 2, x + 2, y + 2, VE[0]); P.forEach(([x, y], i) => { R.rect(x - 1, y - 1, x + 1, y + 1, VE[1]); if (i & 1) R.pset(x, y - 2, VE[2]); else R.pset(x + 1, y + 1, VE[2]); }); for (let i = 1; i <= 29; i += 4) { const [x, y] = P[i], c = FLO[((i >> 2) + k) % 4]; R.disco(x, y, 3, VE[0]); R.rect(x - 2, y - 1, x + 2, y + 1, c); R.rect(x - 1, y - 2, x + 1, y + 2, c); R.rect(x, y, x, y, hex('#e88a2a')); R.pset(x + 1, y + 2, mz(c, K, 0.25)); R.pset(x + 2, y + 1, mz(c, K, 0.25)); } };
const suel = b(21.1);
const p4 = (t) => {
  const O = { encuadre: 'terraza', camara: 'cerca', hora: 'noche' }; T.puerto(R, t, O); const N = hex('#1c2450');
  // la lámpara del cuarto, encendida detrás de ellos
  for (let y = 74; y < 146; y++) for (let x = 116; x < 206; x++) { const q = 1 - Math.hypot((x - 161) / 44, (y - 118) / 40); if (q > 0 && by(x, y) < q * 1.5 + 0.1) R.pset(x, y, mz(R.pget(x, y), hex('#ffb04e'), Math.min(0.5, q * 0.8) * (1 + Math.sin(t * 6.3) * 0.05))); }
  // el guardia que hace la ronda y se aleja
  const gu = tramo(t, P4 - 0.4, b(18.9)); tenido(() => { const q = act(EL.legionarioCL, lerp(128, 26, gu), 148, t, { dir: -1, anda: true, sostiene: true }); palo(q.mano[0], 150, q.mano[0], 112); R.poligono([[q.mano[0] - 2, 112], [q.mano[0] + 1, 104], [q.mano[0] + 4, 112]], hex('#c0c8dc')); }, N, 0.42);
  tenido(() => {
    // el romano joven: espera a que pase, se acerca y le habla al oído
    const v = suave(tramo(t, b(17.7), b(18.45))), xD = lerp(210, 173, v), ap = t > b(20.9) && t < b(21.6); act(EL.dolabelaCL, xD, 151, t, { dir: t < b(17.65) && t > b(17.25) ? 1 : -1, anda: v > 0 && v < 1, triste: v >= 1, dedo: ap, sostiene: v >= 1 && !ap ? [xD - 3, 135] : false, habla: hab(t, b(18.5), b(22)) });
    const oye = t > b(18.6), sab = t > suel - 0.1; act(EL.cleopatraVelaCL, 150, 151, t, { dir: oye && !sab ? 1 : -1, sostiene: !sab ? (oye ? [165, 143] : [146, 143]) : false, sonrisa: t < b(17.8), sorpresa: sab && t < suel + 0.7, triste: sab || (oye && t > b(20)) });
  }, N, 0.06);
  T.puertoDelante(R, t, O);
  // la guirnalda, por delante de la balaustrada: en la mano y luego hacia el agua
  const u = Math.max(0, t - suel), y = 146 + Math.min(33, u * u * 26 + u * 5), dx = Math.sin(u * 5) * 5 * clamp(u), x = 157; if (y >= 178) { const r = (u - 1) * 26; for (let i = 0; i < 60; i++) { const an = i / 60 * 6.28; for (const d of [0, 6]) if (r > d) R.pset(Math.round(x + Math.cos(an) * (18 + r - d)), Math.round(177 + Math.sin(an) * (1.5 + (r - d) * 0.1)), hex('#c8dcff')); } }
  guirnalda(x - 17 + dx, y + Math.sin(u * 4) * 5, x + 17 + dx, y - Math.sin(u * 4) * 5, u > 0 ? lerp(8, 3, clamp(u * 2)) : 8 + Math.sin(t * 2) * 1);
  for (let i = 0; i < 6; i++) { const q = u - 0.1 - i * 0.09; if (q > 0) { const Y = 148 + q * 16, X = x - 14 + i * 6 + Math.sin(q * 4 + i) * 4; if (Y < 178) { R.pset(Math.round(X), Math.round(Y), FLO[i % 4]); R.pset(Math.round(X) + 1, Math.round(Y), FLO[i % 4]); } } }
};

// ── 5 ── la carta: la escribe, la dobla y la sella
const sella = b(24.36), alza = b(24.72);
const p5 = (t) => {
  const c = t < b(23.2) ? lerp(0.3, 0.5, tramo(t, P5 - 0.2, b(23.2))) : t < b(23.72) ? lerp(0.5, 0.7, tramo(t, b(23.2), b(23.72))) : t < b(24.12) ? lerp(0.7, 0.85, tramo(t, b(23.72), b(24.12))) : lerp(0.85, 1, tramo(t, b(24.12), b(24.68))), O = { encuadre: 'cuarto', camara: 'cerca', carta: c }; T.camara(R, t, O);
  act(gacha(EL.carmionCL, 1), 188, 118, t, { sombra: false, dir: -1, triste: true, sostiene: t > alza ? [190, 106] : false }); act(gacha(EL.irasCL, 1), 104, 118, t + 0.6, { sombra: false, dir: 1, triste: true });
  act(gacha(EL.cleopatraVelaCL, t < sella ? 2 : 0), 138, 118, t, { sombra: false, dir: 1, triste: true, parpadea: t > b(25.3) && t < b(25.9) });
  T.camaraDelante(R, t, O);
  // y la levanta: la carta, enorme, con su sello
  const u = suave(tramo(t, alza, alza + 0.45)); if (t > alza) { for (let y = 119; y <= 164; y++) for (let x = 141; x <= 184; x++) R.pset(x, y, R.pget(x - 41, y)); const s = lerp(1.3, 2.6, u), yy = lerp(162, 170, u) + Math.sin(t * 2.2) * 1.2, m = T.c_carta(R, 160, yy, t, { escala: Math.round(s * 10) / 10, brilla: u, sinSombra: u > 0.3 }); T.brazo(R, 246, 186, m.mano[0] - 4, m.mano[1] + 2, '#e8e0d0', -1, { codo: [226, 172] }); }
};

// ── 6 ── Octavio la abre
const abre = b(26.85), cambia = b(29.3), entiende = b(31.17), golpe = b(32.186);
const p6 = (t) => {
  const sac = t > golpe ? Math.exp(-(t - golpe) * 5) * Math.sin(t * 60) : 0, O = { encuadre: 'despacho', camara: 'cerca', maqueta: clamp(0.3 + sac * 0.12, 0, 1) }; T.octavio(R, t, O);
  // el soldado que la ha traído
  const v = suave(tramo(t, P6 - 0.3, b(26.5))), va2 = suave(tramo(t, golpe + 0.05, golpe + 0.6)); act(EL.legionarioCL, lerp(60, 104, v) - va2 * 50, 122, t, { sombra: false, dir: va2 > 0 ? -1 : 1, anda: v < 1 || va2 > 0, sostiene: v >= 1 && t < abre - 0.1 ? [122, 110] : false, sorpresa: t > entiende });
  // la carta, abierta de par en par sobre la cortina roja, y Octavio que la sostiene
  const ab = suave(tramo(t, abre, abre + 0.55)), tie = t > cambia ? Math.sin(t * 34) * 0.7 : 0, baj = suave(tramo(t, entiende, entiende + 0.45)), cayo = tramo(t, entiende + 0.3, entiende + 0.75), xL = 146 + tie, yL = lerp(116, 112, ab) + baj * 8 + cayo ** 2 * 92, m = T.c_carta(R, Math.round(xL), Math.round(yL), t, { escala: 1.5, abierta: ab, sinSombra: true });
  const xO = 172 + baj * 4, gp = t > golpe - 0.18 && t < golpe; act(EL.octavioTogaCL, xO, 122 - (baj > 0.5 ? 3 : 0), t, { sombra: false, dir: -1, sostiene: baj < 0.9 ? [m.mano[0] - 2, m.mano[1] - 3] : false, sonrisa: t < cambia - 0.6 && ab < 1, sorpresa: t > cambia && t < entiende + 0.5, enfado: t > entiende + 0.5, brazos: gp, dedo: t > golpe, habla: hab(t, entiende + 0.5, P7 + 0.4) });
  // los trozos de cera que saltan al partir el sello
  { const u = (t - abre) / 0.6; if (u > 0 && u < 1) for (let i = 0; i < 9; i++) { const X = 146 + (hs(i, 2) - 0.5) * 60 * u, Y = 98 - hs(i, 3) * 30 * u + 60 * u * u; R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y) + 1, hex(i & 1 ? '#c8262e' : '#f0584e')); } }
  // la lectura: una luz que baja por los renglones
  if (ab >= 1 && baj === 0) { const u = tramo(t, abre + 0.6, cambia + 0.2), y = Math.round(yL - 78 + u * 66); for (let j = 0; j < 5; j++) for (let x = Math.round(xL) - 18; x <= xL + 18; x++) if (by(x, y + j) < 0.75) R.pset(x, y + j, mz(R.pget(x, y + j), hex('#ffb83a'), 0.45)); }
  T.octavioDelante(R, t, O); polvo(160, 128, t, golpe, 14, 3, 1.6);
};

// ── 7 ── corren, y ya es tarde
const apaga = b(35.45);
const p7 = (t) => {
  const O = { encuadre: 'pasillo', camara: 'cerca', lampara: 1 - suave(tramo(t, apaga, apaga + 0.5)) }; T.octavio(R, t, O); const N = hex('#141c46'), no = suave(tramo(t, apaga, apaga + 0.6)) * 0.45;
  tenido(() => {
    const run = (def, x0, x1, t0, t1, y, o = {}) => { const v = tramo(t, t0, t1), e = v < 0.85 ? v / 0.85 * 0.93 : 0.93 + 0.07 * (v - 0.85) / 0.15, tq = t > b(34.95); return act(tq && o.ga !== false ? gacha(def, 1) : def, lerp(x0, x1, e), y, v < 1 ? t * 1.7 : t, { dir: 1, anda: v < 1 && v > 0, triste: tq, ...(typeof o.op === 'function' ? o.op(v) : {}) }); };
    run(EL.enviado1CL, -44, 98, b(32.5), b(34.1), 160, { op: (v) => ({ sorpresa: v >= 1 && t < b(35) }) });
    run(EL.legionarioCL, -90, 68, b(32.6), b(34.4), 163);
    const gp = [34.25, 34.55].some((q) => t > b(q) - 0.07 && t < b(q) + 0.12); run(EL.centurionCL, -8, 138, b(32.36), b(33.9), 164, { op: (v) => ({ sostiene: v >= 1 && t < b(34.95) ? (gp ? [161, 142] : [156, 148]) : false, enfado: t < b(34.9), habla: hab(t, b(33.2), b(34.8)) }) });
    run(EL.enviado2CL, -130, 40, b(32.7), b(34.7), 168);
  }, N, no);
  for (const q of [34.25, 34.55].map(b)) { const u = (t - q) / 0.35; if (u > 0 && u < 1) for (let r = 0; r < 9; r++) { const an = r / 9 * 6.28; R.pset(Math.round(162 + Math.cos(an) * (3 + u * 11)), Math.round(141 + Math.sin(an) * (3 + u * 9)), hex('#ffe8a8')); } }
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], {
  año: -30,
  efectos: [[a(3), 'carro'], [a(5.7), 'palmada'], [a(6.8), 'pasos'], [apoya, 'toc'], [sube3 + 0.1, 'pasos'], [cuenta, 'pop'], [b(17), 'pasos'], [suel + 0.95, 'chof'], [P5 + 0.05, 'lapiz'], [b(23.25), 'papel'], [sella, 'sello'], [abre, 'papel'], [golpe, 'boom'], [P7 + 0.15, 'pasos'], [b(34.25), 'golpecito'], [b(34.55), 'golpecito'], [apaga, 'vapor']],
});
''')
