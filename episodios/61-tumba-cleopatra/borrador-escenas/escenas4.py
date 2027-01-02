E = {}
E['cl-serpiente'] = ('La serpiente, el plano sin calles y Estrabón', '''// CL-SERPIENTE (frases 10–12). Trece planos; Atom, con el plano de la cruz, busca a alguien que le diga dónde es:
//  1. −30: el cuarto vacío: algo verde y rayado colea bajo la cama; en «snake» el legionario da un salto; en «maybe it
//     did» se acerca de puntillas y en «weren't sure» lo saca: es el cordón de la cortina. Otro, con una tinaja encajada en la cabeza;
//  2. 100: Plutarco deja la pluma y les cuenta la historia a dos niños; en «best» una gallina le roba la pluma;
//  3. su mano dibuja la serpiente («nobody knows the truth») y la tacha («no snake»); los niños se encogen de hombros;
//  4. −29: el desfile: pasa la carroza con el muñeco de madera, Octavio saluda detrás y un niño corre y la señala;
//  5. la figura enorme pasa y el niño la dibuja en la arena con su serpiente; Atom compara y se rasca la cabeza;
//  6. −30: Octavio lee la carta y da la orden; dos sacerdotes cierran la puerta con LAS DOS CORONAS dentro y la luz del
//     camino se estrecha hasta apagarse («Antony»); el cortejo baja las antorchas;
//  7. los dos canteros guían la última piedra, que encaja en «tomb»; uno la limpia con la manga («finished»);
//  8. 100: el historiador abre un rollo, nada, y lo tira; otro, nada; en «where it was» pinta una cruz y se encoge de
//     hombros; Atom mira por encima de su hombro;
//  9. GAG 3: Atom gira el plano tres veces tirando de la esquina: sigue siendo una cruz («temple of Isis», «palace»);
// 10. −25: se lo enseña a un vecino, que señala a los dos lados a la vez: hay DOS tiendas iguales («the store»);
// 11. Estrabón baja del barco anotándolo todo; una gaviota le quita la pluma del sombrero y saca otra («Strabo»);
// 12. describe el puerto, los palacios y la tumba de los otros reyes, que se encienden cuando los nombra; Atom le
//     señala el edificio que falta;
// 13. ante el edificio cerrado levanta la pluma, duda, la guarda y se va; Atom lo señala con las dos manos (sueño).''', r'''
const a = (f) => en('serpiente', f), b = (f) => en('cumplio', f), c = (f) => en('estrabon', f), FIN = E.duracion;
const P2 = a(0.2578), P3 = a(0.4398), P4 = a(0.661), P5 = a(0.8262), P6 = b(-0.0076), P7 = b(0.1882), P8 = b(0.3485), P9 = b(0.5819), P10 = b(0.7679), P11 = c(-0.0157), P12 = c(0.4298), P13 = c(0.7887);
const K = T.C.k, C = T.C, RD = Math.round, cl = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const lin = (t, i, f) => cl((t - i) / (f - i)), suave = (t, i, f) => { const u = lin(t, i, f); return u * u * (3 - 2 * u); };
const mez = (p, q, u) => { const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const pon = (x, y, col, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? col : mez(R.pget(x, y), col, u)); };
const azar = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], um = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const sombra = (x, y, w = 7, u = 0.36) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2) pon(x + i, y + j, K, u); };
const charla = (t, v = 7) => Math.sin(t * v) > 0;
// un actor quieto en su sitio, con la sombra pegada a los pies
const act = (def, x, y, t, o = {}) => { x = RD(x); y = RD(y); if (o.sombra !== false) sombra(x + 7, y, 7, o.salto ? 0.2 : 0.36); return R.actor(def, x, y, t, o); };
// alguien que recorre un camino [[t, x], …] y mira hacia donde va; parado, hace lo que digan las opciones
const va = (def, cam, y, t, o = {}) => {
  let x = cam[0][1], anda = false, dir = o.dir ?? 1;
  for (let k = 1; k < cam.length; k++) { const [t0, x0] = cam[k - 1], [t1, x1] = cam[k]; if (t >= t1) x = x1; else if (t > t0) { x = lerp(x0, x1, (t - t0) / (t1 - t0)); if (x1 !== x0) { anda = true; dir = o.atras ? -Math.sign(x1 - x0) : Math.sign(x1 - x0); } break; } else break; }
  x = RD(x); const Y = RD(typeof y === 'function' ? y(x) : y); if (x < -20 || x > 322) return { x, y: Y, dir, anda, mano: [x, Y - 9] };
  const r = act(def, x, Y, t, { ...o, dir, anda, salto: anda ? 0 : o.salto, dedo: anda && !o.dedoAnda ? false : o.dedo });
  return { x, y: Y, dir, anda, mano: r.mano };
};
const atom = (x, y, t, o = {}) => { sombra(x, y, 6, o.alto ? 0.2 : 0.36); return T.AT.atom(R, x, y - (o.alto ?? 0), t, o); };
const brinco = (t, t0, alto = 5, dur = 0.32) => { const u = (t - t0) / dur; return u > 0 && u < 1 ? RD(Math.sin(u * Math.PI) * alto) : 0; };
const destello = (x, y, u, col = hex('#fff4c0'), L = 5) => { if (u <= 0 || u >= 1) return; const l = Math.sin(u * Math.PI) * L; for (let r = 0; r <= l; r++) for (const [i, j] of [[r, 0], [-r, 0], [0, r], [0, -r]]) pon(x + i, y + j, col, 1 - r / (L + 2)); };
const ORO = hex('#ffd76a'), OROL = hex('#fff4c0'), PAP = [hex('#b89c64'), hex('#e8d8a8'), hex('#f8eecc'), hex('#7a5a4c')];
// una pieza suelta con su filo negro: se pinta aparte, en la caja, y se pega con el contorno
const APARTE = R.nuevo();
const filo = (x0, y0, x1, y1, pinta, K1 = K) => {
  x0 = RD(cl(x0, 0, 319)); x1 = RD(cl(x1, 0, 319)); y0 = RD(cl(y0, 0, 179)); y1 = RD(cl(y1, 0, 179));
  for (let y = y0; y <= y1; y++) APARTE.fill(0, y * 320 + x0, y * 320 + x1 + 1);
  const prev = R.usar(APARTE); pinta(); R.usar(prev); const A = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && APARTE[y * 320 + x];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = A(x, y); if (v) R.pset(x, y, v); else if (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1)) R.pset(x, y, K1); }
};
// un icono grande que salta sobre alguien y se queda flotando un poco
const signo = (q, x, y, t, t0, col = OROL, s = 2) => { const u = lin(t, t0, t0 + 0.18); if (u <= 0) return; const w = R.ICONOS[q][0].length * s; R.icono(q, RD(x - w / 2), RD(y - Math.sin(u * Math.PI) * 4 + Math.sin(t * 4) * 0.8), col, K, s); };
// la pluma de escribir (una pluma blanca de ave): (x, y) la punta, ang hacia dónde va el resto, n el largo
const pluma = (x, y, ang, n = 11) => filo(x - n - 4, y - n - 4, x + n + 4, y + n + 4, () => {
  const ux = Math.cos(ang), uy = Math.sin(ang), W = n > 18 ? 3.4 : 1.7, G = n > 18, cu = (i) => G ? Math.sin(i / n * Math.PI) * n * 0.07 : (i / n) * (i / n) * n * 0.26;   // un poco combada, con las barbas abiertas y el cañón de color hueso
  for (let i = 0; i <= n; i += 0.5) { const q = i / n, X = x + ux * i - uy * cu(i), Y = y + uy * i + ux * cu(i); if (q < 0.3) { R.pset(RD(X), RD(Y), hex('#c8a060')); continue; } const u = (q - 0.3) / 0.7, w = W * Math.sin(Math.min(1, u * 1.25 + 0.12) * Math.PI * 0.62) * (G ? (u > 0.86 ? (1 - u) / 0.14 + 0.25 : 1) : u > 0.55 ? (1 - u) / 0.45 * 0.85 + 0.15 : 1);
    for (let s = -w; s <= w; s += 0.5) { if (G && Math.abs(s) > w * 0.45 && (i + Math.abs(s) * 1.2) % 5 < 0.9) continue; if (!G && s > 0.6 && Math.abs(u - 0.42) < 0.09) continue; R.pset(RD(X - uy * s - ux * Math.abs(s) * 0.5), RD(Y + ux * s - uy * Math.abs(s) * 0.5), n > 18 ? ((i + Math.abs(s)) % 6 > 3 && u > 0.3 ? hex(s < 0 ? '#a8683a' : '#7a4426') : hex(s < 0 ? '#fff6e0' : '#dcc8a0')) : s < 0 ? hex('#ffffff') : u > 0.7 ? hex('#8a9cc8') : hex('#c4cce0')); } if (n > 18) R.pset(RD(X), RD(Y), hex('#5a3420')); }
});
// un papiro abierto entre sus dos varillas, con renglones que no se leen: (x, y) el centro
const papiro = (x, y, w, al, u = 1) => filo(x - w - 3, y - al, x + w + 3, y + al, () => {
  const W = RD(w * u / 2), H = RD(al / 2); R.rect(x - W, y - H, x + W, y + H, PAP[1]); R.rect(x - W, y - H, x + W, y - H, PAP[2]); for (let j = -H + 2; j < H; j += 3) for (let i = -W + 2; i < W - 1; i++) if (azar(i >> 1, j) > 0.22) R.pset(x + i, y + j, PAP[3]);
  for (const s of [-1, 1]) { R.rect(x + s * (W + 1) - 1, y - H - 1, x + s * (W + 1) + 1, y + H + 1, PAP[0]); R.rect(x + s * (W + 1), y - H - 1, x + s * (W + 1), y + H + 1, PAP[2]); }
});
// una antorcha de mano: (x, y) la mano; se inclina con ang (0, derecha hacia arriba)
const tea = (x, y, ang, t, k = 0) => {
  const ux = Math.sin(ang), uy = -Math.cos(ang), px = x + ux * 9, py = y + uy * 9; for (let i = -4; i < 9; i++) for (const s of [-1, 0, 1]) pon(x + ux * i + s, y + uy * i, s === 0 ? hex('#a8743a') : K);
  const r = 11 + Math.sin(t * 11 + k) * 1.2; for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const g = 1 - Math.hypot(i, j) / r; if (g > 0 && g * 0.8 > um(RD(px + i), RD(py + j))) pon(px + i, py - 2 + j, hex('#ffb050'), 0.4); }
  for (let j = 0; j < 7; j++) { const w = [2, 2.4, 2, 1.6, 1, 0.6, 0.3][j] + (Math.sin(t * 13 + k + j) > 0.4 ? 0.6 : 0), q = Math.sin(t * 9 + k + j * 0.7) * j * 0.18; for (let i = -Math.floor(w); i <= w; i++) pon(px + i + q, py - j, Math.abs(i) < w * 0.5 && j < 5 ? C.fuegoL : C.fuego); }
};

// ── 1 · el cuarto: el cordón que parecía una serpiente ──
const salta1 = a(0.059), alza1 = a(0.128), coge1 = a(0.152), jala1 = a(0.1754), saca1 = a(0.205), duda1 = a(0.2195);
const VERDE = hex('#3aa050'), VERDES = hex('#1f6a3c'), AMAR = hex('#f4c848');
const cordon = (pts, borla, rabo) => {   // el cordón rayado, de verde y oro: se lee como una serpiente hasta que sale la borla
  let L = 0; const q = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(1, RD(Math.hypot(x1 - x0, y1 - y0) * 2)); for (let j = 0; j < n; j++) q.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n, L + j / 2]); L += n / 2; }
  filo(170, 110, 262, 176, () => { for (const [x, y, s] of q) { const w = rabo ? Math.min(1.6, 0.4 + (L - s) * 0.16) : 1.4, f = s % 8 < 4.4; for (let j = -w; j <= w; j += 0.8) for (let i = -w; i <= w; i += 0.8) if (i * i + j * j <= w * w + 0.3) R.pset(RD(x + i), RD(y + j), f ? (j < 0 ? VERDE : VERDES) : AMAR); }
    if (borla) { const [x, y] = borla; R.rect(RD(x) - 2, RD(y), RD(x) + 2, RD(y) + 2, hex('#fff0a0')); for (let i = -3; i <= 3; i++) for (let j = 3; j < 10 - Math.abs(i) * 0.5; j++) R.pset(RD(x + i), RD(y) + j, i & 1 ? AMAR : hex('#c88a28')); } });
};
// el que buscaba en una tinaja, con ella encajada en la cabeza: anda a tientas y tira de ella con las dos manos
const tinaja = (x, y) => filo(x - 11, y - 19, x + 11, y + 2, () => { for (let j = 0; j < 17; j++) { const w = [3, 4, 6, 7, 8, 8, 9, 9, 9, 8, 8, 7, 6, 5, 6, 7, 7][j]; for (let i = -w; i <= w; i++) { const v = i / w; R.pset(x + i, y - 17 + j, j === 5 || j === 6 ? hex(v < 0 ? '#5a8ad0' : '#345a9a') : j === 11 ? hex('#f0d8a0') : hex(v < -0.55 ? '#e89a62' : v < 0.15 ? '#c86c40' : v < 0.65 ? '#a04e30' : '#743420')); } } R.rect(x - 5, y - 14, x - 4, y - 13, hex('#ffd8a8')); });
const p1 = (t) => {
  T.camara(R, t, { encuadre: 'cuarto', higos: true, busca: true });
  // el cordón asoma bajo la cama
  const tira = suave(t, jala1, saca1), asusta = t > salta1 && t < alza1, xA = t < salta1 ? lerp(112, 190, lin(t, 0.1, salta1 - 0.1)) : t < alza1 ? lerp(190, 180, lin(t, salta1, salta1 + 0.25)) : t < jala1 ? lerp(180, 192, lin(t, alza1, coge1 - 0.1)) : lerp(192, 176, tira);
  const andaA = t < salta1 - 0.1 || (t > alza1 && t < coge1 - 0.1) || (tira > 0 && tira < 1), sube = suave(t, saca1 + 0.1, duda1);
  const mano = [xA + 17 - sube, lerp(158, 143, sube)], cog = t > coge1 - 0.1;
  if (!cog) { const n = 26, v = asusta ? 13 : 6, am = asusta ? 2.6 : 1.8, p = []; for (let i = 0; i <= n; i++) { const u = i / n; p.push([252 - u * 38, 151 + u * 9 + Math.sin(u * 13 - t * v) * am * (0.25 + u)]); } cordon(p, null, true); for (let y = 144; y < 156; y++) for (let x = 230; x < 262; x++) pon(x, y, hex('#24121c'), y > 153 ? 0 : cl((x - 228) / 14)); }   // lo de dentro, en la sombra de la cama
  act(EL.centurionCL, 92, 167, t, { dir: 1, habla: (t < salta1 || (t > alza1 && t < coge1)) && charla(t, 9), dedo: t < salta1 || (t > alza1 && t < jala1), sorpresa: asusta || (t > saca1 && t < duda1), brazos: t > duda1 + 0.12, triste: false });
  const r = act(EL.legionarioCL, xA, 165, t, { dir: 1, anda: andaA, salto: brinco(t, salta1, 7, 0.3), sorpresa: asusta || (t > saca1 && t < duda1 + 0.3), sostiene: cog ? mano : false });
  if (cog) { const [mx, my] = r.mano, p = []; if (tira < 1) { const n = 16, fx = lerp(252, 226, tira), fy = lerp(151, 162, tira); for (let i = 0; i <= n; i++) { const u = i / n; p.push([lerp(mx, fx, u), lerp(my, fy, u) + Math.sin(u * Math.PI) * lerp(3, 5, tira) + Math.sin(u * 14 - t * 16) * 0.8 * (1 - u)]); } cordon(p, tira > 0.55 ? [fx, fy - 1] : null); if (tira <= 0.55) for (let y = 144; y < 154; y++) for (let x = 238; x < 262; x++) pon(x, y, hex('#24121c'), cl((x - 234) / 12)); }
    else { const n = 18, baila = Math.sin(t * 5) * 2; for (let i = 0; i <= n; i++) { const u = i / n, cae = 162 - my; p.push(u < 0.55 ? [mx + Math.sin(u * 4 + t * 5) * 1.2 + u * 4, my + cae * Math.min(1, u / 0.55) * lerp(0.5, 1, sube)] : [mx + 2 + (u - 0.55) * 74 + baila * 0.2, lerp(my + cae * lerp(0.5, 1, sube), 162, 1) + Math.sin(u * 16) * 1.4]); } const f = p[n]; cordon(p, [f[0] + 2, f[1] - 1]); } }
  if (t > salta1 && t < alza1) signo('!', xA + 8, 124, t, salta1, hex('#ff8a5a'));
  if (t > duda1) { signo('?', 100, 128, t, duda1 + 0.05); }
  // el otro, con la tinaja en la cabeza: va y viene, topa con la columna de la cama y se rinde
  const rinde = t > duda1 + 0.1, fT = rinde ? duda1 + 0.1 : t, xT = 279 + Math.sin(fT * 1.9) * 13, topa = !rinde && Math.sin(fT * 1.9) > 0.93, jT = act(EL.legionarioCL, xT, 171, t, { dir: Math.cos(fT * 1.9) > 0 ? 1 : -1, anda: !rinde && !topa, brazos: !rinde && Math.sin(t * 1.1) > -0.6 });
  tinaja(jT.cabeza[0] + (topa ? 1 : 0), 159 + (!rinde && Math.floor(t * 6) % 2 ? -1 : 0)); if (topa) for (let k = 0; k < 3; k++) destello(xT + 6 + k * 7, 136 + (k & 1) * 4, 0.2 + ((t * 2 + k * 0.3) % 1) * 0.7, OROL, 4);
  T.camaraDelante(R, t, { encuadre: 'cuarto', higos: true, busca: true });
};

// ── 2 · Plutarco se la cuenta a los niños, y la gallina ──
const cuenta2 = a(0.312), sube2 = a(0.372), roba2 = a(0.41), cae2 = a(0.418);
const GALLINA = [['.......kk...', '......krrk..', '.k....kwwk..', 'kwk..kwwowk.', 'kwwkkwwwwyyk', 'kwwwwwwwkk..', '.kwswswwk...', '.kwwssswk...', '..kwwwwk....', '...kykyk....', '...y..y.....'], ['............', '............', '.k..........', 'kwk.........', 'kwwkkkk.....', 'kwwwwwwkk...', '.kwswswwwkk.', '.kwwssswwwrk', '..kwwwwkwowk', '...kykykkyk.', '...y..y..y..']];
const gallina = (x, y, dir, pica, plu) => { R.dibujo(GALLINA[pica ? 1 : 0], RD(x) - 6, RD(y) - 10, dir, { k: K, w: hex('#fffaf0'), s: hex('#c8b89c'), r: hex('#e04a3a'), o: K, y: hex('#f0b838') }); if (plu) pluma(x + dir * 7, y - 5, dir > 0 ? -0.5 : Math.PI + 0.5, 11); };
const NINA = { H: hex('#8a4a24'), h: hex('#b06a38'), C: hex('#d86a7a'), c: hex('#a84458'), G: hex('#f0c848'), A: hex('#f0c848'), a: hex('#c09028') };
const p2 = (t) => {
  const o = { encuadre: 'plutarco', escribe: 0.35 + 0.3 * lin(t, P2 - 0.3, cuenta2 - 0.2) }; T.roma(R, t, o);
  const escribe = t < cuenta2, busca = t > cae2 + 0.12, cierre = t > a(0.4) && t < cae2;
  const r = act(EL.plutarcoCL, 164, 156, t, { dir: busca ? -1 : 1, habla: !escribe && !busca && charla(t, 10), dedo: !escribe && !busca && !cierre && Math.floor((t - cuenta2) * 1.9) % 2 === 0, brazos: cierre, sorpresa: busca, sonrisa: !escribe, sostiene: escribe ? [184 + Math.sin(t * 9) * 2, 148] : false });
  T.romaDelante(R, t, o);
  if (escribe) pluma(r.mano[0] + 1, r.mano[1] + 2, -1.05, 13);
  // la pluma, dejada en la mesa; la gallina sube, la coge y se la lleva al patio
  const hx = t < sube2 ? lerp(96, 128, lin(t, a(0.32), sube2)) : t < roba2 + 0.1 ? lerp(128, 143, lin(t, sube2, sube2 + 0.35)) : t < roba2 + 0.45 ? lerp(143, 122, lin(t, roba2 + 0.1, roba2 + 0.45)) : lerp(122, 60, lin(t, roba2 + 0.45, P3 + 0.4));
  const v = lin(t, sube2, sube2 + 0.35), w = lin(t, roba2 + 0.1, roba2 + 0.45), hy = lerp(lerp(164, 151, v), 165, w) - Math.sin(v * Math.PI) * 9 - Math.sin(w * Math.PI) * 6, tiene = t > roba2;
  if (!escribe && !tiene) pluma(141, 149, -0.25, 13);
  if (t > a(0.318)) { if (v === 0 || w === 1) sombra(hx, w === 1 ? 165 : 164, 6); gallina(hx, hy - (v === 0 || (w === 1) ? Math.floor(t * 9) % 2 : 0), tiene && w > 0 ? -1 : 1, t > sube2 + 0.5 && !tiene && charla(t, 16), tiene); }
  if (tiene && t < roba2 + 0.6) for (let k = 0; k < 5; k++) { const u = lin(t, roba2, roba2 + 0.9); pon(140 + azar(k, 1) * 16 + Math.sin(t * 5 + k) * 3, 136 + u * 26 + azar(k, 2) * 8, hex('#ffffff')); }
  // los dos niños, sentados a escuchar: se asombran cuando toca
  const oh = t > a(0.352) && t < a(0.385);
  act(EL.ninoCL, 246, 168, t, { dir: -1, sorpresa: oh, sonrisa: !oh, salto: brinco(t, a(0.4), 4), brazos: cierre || (busca && charla(t, 5)) });
  act(EL.ninoCL, 270, 173, t, { dir: -1, pal: NINA, sorpresa: oh || busca, sonrisa: !oh, habla: busca, dedo: busca, salto: brinco(t, a(0.405), 4) });
};

// ── 3 · el rollo: la dibuja y la tacha ──
const dib0 = a(0.446), dib1 = a(0.522), ta0 = a(0.552), ta1 = a(0.588), hombros3 = a(0.606);
const PT = []; for (let i = 0; i <= 90; i++) { const q = i / 90; PT.push(q < 0.62 ? [200 + q / 0.62 * 34, 162 + Math.sin(q / 0.62 * Math.PI * 3) * 4.6] : [234 - Math.sin((q - 0.62) / 0.38 * Math.PI) * 9 - (q - 0.62) / 0.38 * 9, 162 - (q - 0.62) / 0.38 * 26]); }
const p3 = (t) => {
  const dibujo = lin(t, dib0, dib1), tacha = lin(t, ta0, ta1), o = { encuadre: 'plutarco', camara: 'cerca', escribe: 0.74, dibujo: Math.max(0.03, dibujo), tacha }; T.roma(R, t, o);
  const mira = t > dib1 && t < ta0, ay = t > ta0 && t < hombros3, nose = t > hombros3;
  sombra(120, 111, 8); R.actor(EL.ninoCL, 112, 114 + (dibujo > 0 && dibujo < 1 ? 1 : 0), t, { dir: nose ? (charla(t, 3) ? 1 : -1) : 1, sorpresa: mira || ay, sonrisa: dibujo < 1, brazos: nose, salto: brinco(t, dib1, 5) });
  R.actor(EL.ninoCL, 168, 114, t, { dir: nose ? -1 : ay ? -1 : 1, pal: NINA, sorpresa: mira, sonrisa: dibujo < 1, habla: ay && charla(t, 9), dedo: mira, brazos: nose && t > hombros3 + 0.2, salto: brinco(t, dib1 + 0.12, 5) });
  T.romaDelante(R, t, o);
  // la mano de Plutarco: dibuja la serpiente de la cola a la cabeza, se retira y la tacha de un trazo
  const pD = PT[RD(dibujo * 90)], pT = [194 + 52 * tacha, 168 - 37 * tacha], fuera = [252, 176];
  let p = t < dib1 ? pD : t < ta0 ? (() => { const u = suave(t, dib1 + 0.05, dib1 + 0.35), w = suave(t, ta0 - 0.35, ta0); return [lerp(lerp(pD[0], 236, u), pT[0], w), lerp(lerp(pD[1], 160, u), pT[1], w)]; })() : t < ta1 ? pT : (() => { const u = suave(t, ta1 + 0.1, ta1 + 0.6); return [lerp(246, fuera[0], u), lerp(131, fuera[1], u)]; })();
  const wx = p[0] + 14, wy = p[1] - 5, hx = wx + 22, hy = 188; pluma(p[0], p[1], -1.12, 27);
  T.brazo(R, hx, hy, wx, wy, '#3a5a94', -1, { codo: [wx + 17, Math.min(182, wy + 26)], puno: '#f4eedc' });
  if (nose) signo('?', 148, 92, t, hombros3 + 0.1);
};

// ── 4 · el desfile ──
const senala4 = a(0.786);
const estandarte = (x, y, t, k) => filo(x - 9, y - 34, x + 9, y + 12, () => { R.rect(x, y - 26, x, y + 11, hex('#a8743a')); R.disco(x, y - 30, 3, hex('#f0b838')); R.pset(x - 1, y - 31, hex('#fff4c0')); for (let i = -6; i <= 6; i++) for (let j = 0; j < 14; j++) { const q = RD(Math.sin(t * 5 + k + j * 0.3) * j * 0.08); if (j === 13 && i & 1) continue; R.pset(x + i + q, y - 25 + j, j < 2 ? hex('#f0b838') : Math.abs(i) < 2 && j > 4 && j < 9 ? hex('#ffd76a') : i < -3 ? hex('#d8483a') : hex('#b02a2c')); } });
const p4 = (t) => {
  const u = lin(t, P4 - 0.35, P5 + 0.2), o = { encuadre: 'desfile', avanza: lerp(0.04, 0.96, u) }, X = lerp(60, 230, o.avanza); T.roma(R, t, o);
  for (const [k, d] of [[0, 104], [1, 128]]) if (X - d > -18) { const r = act(EL.legionarioCL, X - d, 157, t + k * 0.3, { dir: 1, anda: true, sostiene: [X - d + 18, 147] }); estandarte(RD(r.mano[0]), RD(r.mano[1]), t, k); }
  if (X - 70 > -18) act(EL.octavioLaurelCL, X - 70, 160, t, { dir: 1, anda: true, dedo: charla(t, 4.2), sonrisa: true });
  act(EL.centurionCL, X + 118, 163, t, { dir: 1, anda: true });
  // el niño corre junto a la carroza, la alcanza y señala la serpiente
  const n = va(EL.ninoRomanoCL, [[P4 - 0.35, 40], [senala4, 178], [senala4 + 0.6, 178], [P5 + 0.3, 196]], 173, t, { dir: 1, dedo: true, habla: charla(t, 9), sorpresa: t > senala4 && t < senala4 + 0.7, salto: brinco(t, senala4 + 0.05, 6) }); void n;
  va(EL.romana2CL, [[P4 - 0.35, -30], [P5 + 0.3, 66]], 172, t, { dir: 1, sonrisa: true });
  T.romaDelante(R, t, o);
};

// ── 5 · el niño la dibuja ──
const dib5 = a(0.842), fin5 = a(0.976);
const p5 = (t) => {
  const u = lin(t, dib5, fin5), o = { encuadre: 'desfile', camara: 'cerca', avanza: lerp(0.2, 0.72, lin(t, P5 - 0.35, P6 + 0.2)), dibujo: Math.max(0.02, u), palo: u < 1 ? [295, 158] : null }; T.roma(R, t, o);
  for (let y = 144; y < 177; y++) for (let x = 210; x < 279; x++) { const p = R.pget(x, y), l = (p & 255) * 0.3 + ((p >> 8) & 255) * 0.59 + ((p >> 16) & 255) * 0.11; if (l < 118) pon(x, y, hex('#3a1c14'), 0.62); }   // el surco, más hondo: que se lea de lejos
  // Atom llega por detrás del dibujo, mira el muñeco, mira la arena y se rasca la cabeza
  const xA = lerp(326, 283, lin(t, P5 - 0.2, a(0.872))), anda = xA > 283 && t < a(0.872), arriba = t > a(0.905) && t < a(0.93);
  atom(xA, 150, t, { dir: -1, pose: anda ? 'camina' : t > a(0.93) ? 'saluda' : 'piensa', cara: arriba ? 'sorpresa' : 'normal' });
  if (t > a(0.945)) signo('?', 283, 116, t, a(0.945));
  act(EL.ninoRomanoCL, 296, 165, t, { dir: -1, sonrisa: true, sostiene: u < 1 ? [295, 158 + Math.sin(t * 12)] : false, brazos: u >= 1, salto: brinco(t, fin5, 5) });
  T.romaDelante(R, t, o);
};

// ── 6 · la puerta se cierra con las dos coronas dentro ──
const orden6 = b(0.036), cierra6 = b(0.06), sella6 = b(0.171);
const p6 = (t) => {
  const o = { encuadre: 'noche', antorchas: 1 }, g = T.mausoleo(R, t, o), [x0, y0, x1, y1] = g.puerta, u = suave(t, cierra6, sella6), ab = 1 - u, cx = (x0 + x1 + 1) / 2, W = (x1 - x0 + 1) / 2;
  // dentro: la cámara dorada y las dos coronas juntas en su altar
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot((x - cx) / 16, (y - y0 - 24) / 22), v = 1.25 - d + (um(x, y) - 0.5) * 0.35; R.pset(x, y, v > 0.85 ? hex('#a8541c') : v > 0.5 ? hex('#7a3818') : v > 0.2 ? hex('#542418') : hex('#381820')); }
  R.rect(x0 + 2, y1 - 8, x1 - 2, y1, hex('#3a4a9a')); R.rect(x0 + 2, y1 - 8, x1 - 2, y1 - 8, hex('#f0c050')); for (let x = x0 + 3; x < x1 - 2; x += 4) R.rect(x, y1 - 5, x + 1, y1 - 3, hex('#f0c050'));
  T.c_corona(R, cx - 7, y1 - 7, t, { escala: 0.8, sinSombra: true }); T.c_corona(R, cx + 7, y1 - 7, t, { escala: 0.8, sinSombra: true });
  // las dos hojas de piedra, con medio disco de Isis cada una
  const w = Math.floor(W * u + 0.001); for (const s of [-1, 1]) for (let i = 0; i < w; i++) { const x = s < 0 ? x0 + w - 1 - i : x1 - w + 1 + i, q = i / W; for (let y = y0; y <= y1; y++) { const j = (y - y0) / (y1 - y0), n = Math.hypot(q * W, (y - y0 - 17)); let v = 0.62 - q * 0.22 + (azar(x >> 1, y >> 2) - 0.5) * 0.1; if (j < 0.05 || j > 0.95 || q > 0.93) v -= 0.25; if (i === 0) v = ab > 0.03 ? 1.3 : 0.05; const dis = n < 5.5, cu = Math.abs(n - 9) < 1.2 && y > y0 + 12; R.pset(x, y, v > 1 ? hex('#ffd890') : dis ? hex(n < 3.4 ? '#f0c050' : '#c08a30') : cu ? hex('#d8a040') : v > 0.55 ? hex('#a8aed8') : v > 0.4 ? hex('#8a90c0') : v > 0.2 ? hex('#6a70a4') : hex('#3a3e6a')); } }
  R.recorte(null);
  // la luz del camino se estrecha con la puerta y se apaga
  for (let y = 146; y < 180; y++) { const m = 13 + (y - 146) * 0.95 + 5, luz = m * ab; for (let i = -Math.ceil(m); i <= m; i++) { const x = RD(cx + i - (y - 146) * 0.12); if (Math.abs(i) > luz && um(x, y) < 0.92) pon(x, y, hex('#3a4072'), 0.62 * Math.min(1, u * 5)); else if (Math.abs(i) < luz * 0.8 && um(x, y) < 0.3) pon(x, y, hex('#ffd890'), 0.45); } }
  if (t > sella6) { const q = lin(t, sella6, sella6 + 0.7); for (let k = 0; k < 16; k++) pon(cx + (azar(k, 1) - 0.5) * (34 + q * 30), y1 + 2 - q * azar(k, 2) * 12, hex('#c8ccea'), (1 - q) * 0.9); }
  { const f = suave(t, b(0.115), sella6 - 0.05); if (f > 0) for (let y = 48; y < 74; y++) for (let x = 233; x < 262; x++) { const p = R.pget(x, y); if ((p & 255) > (p >> 16 & 255) + 6 && f > um(x, y) * 0.98) pon(x, y, hex('#1e2350'), 0.8); } }
  // los sacerdotes empujan las hojas
  const emp = u > 0 && u < 1, paso = 5 * u; act(EL.sacerdote1CL, lerp(144, 151, u) - (t > sella6 + 0.2 ? 4 : 0), 156, t, { dir: 1, anda: emp, sostiene: t < sella6 + 0.2 ? [x0 + paso + 1, 142] : false, triste: t > sella6 });
  act(EL.sacerdote2CL, lerp(200, 193, u) + (t > sella6 + 0.2 ? 4 : 0), 156, t, { dir: -1, anda: emp, sostiene: t < sella6 + 0.2 ? [x1 - paso - 1, 142] : false, triste: t > sella6 });
  // el cortejo baja las antorchas a la vez que se cierra la puerta
  const baja = suave(t, b(0.12), sella6 + 0.1);
  [[EL.vecina4CL, 14, 163], [EL.sacerdotisaCL, 40, 168], [EL.vecino1CL, 64, 162], [EL.vecina2CL, 88, 168]].forEach(([d, x, y], k) => { const v = cl(baja * 1.3 - k * 0.08), r = act(d, x, y, t, { dir: 1, sostiene: [x + 20, lerp(y - 19, y - 6, v)], triste: v > 0.5 }); tea(r.mano[0], r.mano[1], lerp(0.1, 1.9, v), t, k); });
  // Octavio, con la carta en la mano: la mira, da la orden y luego se queda mirando la puerta
  const lee = t < orden6 - 0.15, r = act(EL.octavioCL, 116, 172, t, { dir: 1, sostiene: lee || t > cierra6 + 0.9 ? [134, 162] : false, dedo: !lee && t < cierra6 + 0.9, habla: !lee && t < cierra6 + 0.6 && charla(t, 9), triste: t > sella6 });
  if (lee || t > cierra6 + 0.9) T.c_carta(R, r.mano[0] + 9, r.mano[1] + 8, t, { escala: 0.75, abierta: 0, sinSombra: true });
};

// ── 7 · la última piedra ──
const toca7 = b(0.262), limpia7 = b(0.293);
const cajon = (x, y, w, al) => filo(x - 1, y - al - 1, x + w + 1, y + 1, () => { for (let j = 0; j < al; j++) for (let i = 0; i < w; i++) { const m = j % 9, v = i < 2 || i > w - 3 ? 2 : m === 0 ? 0 : m === 1 ? 3 : (azar(i >> 2, j) > 0.75 ? 1 : 2); R.pset(x + i, y - al + j + 1, hex(['#241c34', '#3a2e44', '#5a4650', '#8a6a5e'][v])); } });
const p7 = (t) => {
  const baja = lin(t, P7 - 0.35, toca7), pie = baja < 1 ? lerp(0.3, 0.86, baja) : lerp(0.86, 1, lin(t, toca7, toca7 + 0.35)), o = { encuadre: 'noche', camara: 'cerca', piedra: pie }, g = T.mausoleo(R, t, o), [px, py] = g.piedra;
  cajon(127, 128, 20, 22); cajon(184, 128, 20, 22);
  // un ayudante llega por las tablas con el farol
  const h = va(EL.criado1CL, [[P7 - 0.35, 312], [toca7 - 0.2, 222]], 128, t, { dir: -1, sostiene: true, sonrisa: t > toca7, salto: brinco(t, toca7 + 0.5, 4) });
  { const [x, y] = h.mano, r = 20 + Math.sin(t * 9); for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) { const q = 1 - Math.hypot(i, j) / r; if (q > 0 && q * 0.6 > um(RD(x + i), RD(y + j)) && !(i > 2 && i < 22 && j > -18)) pon(x + i, y + 6 + j, hex('#ffb858'), 0.3); } filo(x - 5, y - 1, x + 5, y + 12, () => { R.rect(x - 1, y, x + 1, y + 1, hex('#c8963a')); R.rect(x - 3, y + 2, x + 3, y + 9, hex('#ffcf6a')); R.rect(x - 1, y + 3, x + 1, y + 8, hex('#fff4c0')); R.rect(x - 3, y + 10, x + 3, y + 10, hex('#c8963a')); }); }
  // los canteros, subidos a sus cajones: la guían con la mano hasta que encaja; uno pasa la manga y el otro resopla
  const encaja = t > toca7 + 0.35, yp = cl(py + 8, 60, 92), fr = Math.sin((t - limpia7) * 11) * 4, limpia = t > limpia7 - 0.15;
  act(EL.cantero1CL, 130, 106, t, { dir: 1, sostiene: limpia ? [151 + fr, 90 + Math.cos((t - limpia7) * 11) * 2] : !encaja ? [px - 16, yp] : false, brazos: encaja && !limpia, sonrisa: encaja, habla: !encaja && charla(t, 8) });
  act(EL.cantero2CL, 186, 106, t, { dir: -1, sostiene: !encaja ? [px + 17, yp] : false, brazos: encaja && t < limpia7 + 0.4, sonrisa: encaja, dedo: t > limpia7 + 0.4, enfado: !encaja && baja > 0.8 });
  if (limpia) for (let k = 0; k < 9; k++) { const u = (t * 1.6 + azar(k, 3)) % 1; pon(152 + azar(k, 4) * 26 + u * 4, 92 + u * 16, hex('#dfe4fa'), 1 - u); }
  { const u = suave(t, toca7 + 0.35, limpia7 + 0.5); if (u > 0) { for (let j = -20; j <= 20; j++) for (let i = -24; i <= 24; i++) { const d = 1 - Math.hypot(i / 24, j / 20); if (d > 0 && d * u * 0.95 > um(165 + i, 81 + j) && Math.abs(i) < 16 && j > -12 && j < 12) pon(165 + i, 81 + j, hex('#ffd890'), 0.4); } for (let j = -9; j <= 8; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j + 1), sol = d < 4.2, cu = Math.abs(Math.hypot(i, j - 0.5) - 8) < 1.1 && j > -6; if (sol || cu) pon(165 + i, 81 + j, sol ? (i + j < -3 ? OROL : hex('#f0b838')) : hex('#ffd76a'), u); } } }
  if (t > toca7) { destello(165, 81, lin(t, toca7 + 0.3, toca7 + 0.8), OROL, 16); destello(154, 74, lin(t, limpia7 + 0.1, limpia7 + 0.6), OROL, 8); destello(176, 88, lin(t, limpia7 + 0.5, limpia7 + 1), OROL, 8); }
};

// ── 8 · los que escribieron de ella ──
const rollo = (x, y, ang, L = 18) => { const ux = Math.cos(ang), uy = Math.sin(ang); filo(x - L, y - L, x + L, y + L, () => { for (let i = -L / 2; i <= L / 2; i += 0.5) for (let j = -3; j <= 3; j += 0.5) { const m = Math.abs(i) < 1.6, p = Math.abs(i) > L / 2 - 1.2; R.pset(RD(x + ux * i - uy * j), RD(y + uy * i + ux * j), m ? hex(j < 0 ? '#e05a4a' : '#a8302c') : p ? PAP[0] : j < -1 ? PAP[2] : j < 1.6 ? PAP[1] : PAP[0]); } }); };
const lee8 = b(0.415), tira8 = b(0.472), lee8b = b(0.486), tira8b = b(0.513), cruz8 = b(0.53), hombros8 = b(0.562);
const vuela = (t, t0, x0, y0, x1, y1, alto, giro) => { const u = lin(t, t0, t0 + 0.55), q = lin(t, t0 + 0.55, t0 + 0.8); if (t < t0) return; const x = lerp(x0, x1, u) - q * 5, y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * alto - Math.sin(q * Math.PI) * 4; if (u >= 1) sombra(x, y1 + 3, 9); rollo(RD(x), RD(y), u < 1 ? u * giro : 0.12 * (giro > 12.7 ? -1 : 1)); };
const p8 = (t) => {
  const o = { encuadre: 'plano', cruz: lin(t, cruz8, hombros8 - 0.05) }; T.roma(R, t, o);
  // el ayudante, en la escalera, saca más rollos y los ve volar
  { const sY = lerp(136, 112, suave(t, P8 - 0.2, b(0.4))), sube = t < b(0.4), mir = (t > tira8 && t < tira8 + 0.6) || (t > tira8b && t < tira8b + 0.6), r = R.actor(EL.ninoCL, RD(lerp(60, 65, (136 - sY) / 24)), RD(sY), t, { dir: mir || t > hombros8 ? 1 : -1, anda: sube, sorpresa: mir, sostiene: !sube && !mir && t < hombros8 ? [58, sY - 12 + Math.sin(t * 6) * 2] : false, brazos: t > hombros8 }); if (!sube && !mir && t < hombros8) rollo(r.mano[0] - 3, r.mano[1], 0.1, 12); }
  // Atom se asoma por detrás de la mesa, se sube a algo y mira por encima del hombro del historiador
  const xA = lerp(262, 193, lin(t, P8 - 0.2, b(0.392))), llega = t < b(0.392);
  atom(xA, llega ? 158 : 153, t, { dir: -1, pose: llega ? 'camina' : t > hombros8 ? 'brazos' : 'piensa', cara: t > cruz8 + 0.4 ? 'sorpresa' : 'normal', alto: brinco(t, b(0.392), 4) });
  const lee = (t > lee8 && t < tira8) || (t > lee8b && t < tira8b), echa = (t > tira8 && t < lee8b) || (t > tira8b && t < cruz8 - 0.05), escribe = t < lee8, pinta = t > cruz8 && t < hombros8;
  const r = act(EL.historiadorCL, 156, 158, t, { dir: lee || echa ? -1 : 1, sostiene: escribe ? [175 + Math.sin(t * 8) * 2, 149] : pinta ? [174 + Math.sin(t * 22) * 3, 150] : lee ? [146, 146] : false, dedo: echa, enfado: echa || lee, brazos: t > hombros8, triste: false });
  T.romaDelante(R, t, o);
  if (escribe || pinta) pluma(r.mano[0] + 1, r.mano[1] + 2, -1.1, 13);
  if (lee) { const t0 = t > lee8b ? lee8b : lee8; papiro(136, 139, 20, 17, lin(t, t0, t0 + 0.25)); }
  // el montón de los que no lo decían, y los dos que caen en él
  for (const [x, y, an] of [[58, 171, 0.15], [82, 173, -0.12], [70, 167, 0.05]]) { sombra(x, y + 3, 10); rollo(x, y, an, 20); }
  vuela(t, tira8, 136, 138, 88, 165, 22, 13); vuela(t, tira8b, 136, 138, 62, 161, 26, 12.5);
  if (t > tira8 + 0.55 && t < tira8 + 1) for (let k = 0; k < 8; k++) { const u = lin(t, tira8 + 0.55, tira8 + 1); pon(88 + (azar(k, 5) - 0.5) * (14 + u * 22), 168 - u * 8 * azar(k, 6), hex('#f0dcb0'), 1 - u); }
  if (t > hombros8) signo('?', 164, 116, t, hombros8);
};

// ── 9 · GAG 3: el plano, girado tres veces ──
const G9 = [[b(0.592), b(0.612)], [b(0.622), b(0.643)], [b(0.702), b(0.722)]], isis9 = b(0.6535), pal9 = b(0.7248);
// dónde cae un punto del plano (en el derecho) con el giro que lleva, como lo pinta roma/plano/cerca
const enPlano = (x, y, a9, z) => { const u = x - 160, v = y - 95; return [160 + (Math.cos(a9) * u - Math.sin(a9) * v) * z, 95 + (Math.sin(a9) * u + Math.cos(a9) * v) * z]; };
const p9 = (t) => {
  let q = 0; for (const [i, f] of G9) q += suave(t, i, f); const g = T.roma(R, t, { encuadre: 'plano', camara: 'cerca', gira: q / 4 }), an = g.angulo, z = g.escalaPlano;
  // lo único que se sabe: el templo y el palacio, que se encienden cuando los nombra
  const luce = (x, y, rx, ry, t0, dur) => { const u = lin(t, t0, t0 + 0.35), v = 1 - lin(t, t0 + dur, t0 + dur + 0.3); if (u <= 0 || v <= 0) return; const [X, Y] = enPlano(x, y, an, z); for (let j = -ry - 6; j <= ry + 6; j++) for (let i = -rx - 6; i <= rx + 6; i++) { const d = Math.hypot(i / (rx + 6), j / (ry + 6)); if (d < 1 && (1 - d) * 1.1 * v > um(RD(X + i), RD(Y + j))) pon(X + i, Y + j, hex('#fff0a0'), 0.5); } const n = 90; for (let k = 0; k < n * u; k++) { const p = k / n * Math.PI * 2 - 1.57; for (const [e, col] of [[1.6, K], [0, hex('#ffcf3a')], [-1, hex('#fff4c0')]]) pon(X + Math.cos(p) * (rx + e), Y + Math.sin(p) * (ry + e), col, v); } };
  luce(99, 104, 24, 22, isis9 - 0.1, 1.05); luce(222, 102, 19, 19, pal9 - 0.1, 1.4);
  // Atom tira de la esquina de abajo a la derecha y se la lleva a la izquierda: a cada vuelta, un cuarto
  let x = 268, tira = false, dir = -1, corre = false; const esq = (k, u) => enPlano(k & 1 ? 260 : 260, 150, 0, 1);
  void esq; const XI = [260, 197, 260], XF = [123, 60, 123];
  G9.forEach(([i, f], k) => { const u = suave(t, i, f); if (t >= i) { x = lerp(XI[k], XF[k], u) + 7; tira = t < f; } });
  if (t < G9[0][0]) { x = lerp(300, 267, lin(t, P9 - 0.3, G9[0][0] - 0.05)); corre = t < G9[0][0] - 0.05; }
  if (t > G9[0][1] && t < G9[1][0]) { const u = lin(t, G9[0][1] + 0.03, G9[1][0] - 0.03); x = lerp(130, 204, u); dir = 1; corre = true; }
  const v9 = b(0.683); if (t > G9[1][1] && t < G9[2][0]) { const u = lin(t, v9, G9[2][0] - 0.05); x = lerp(67, 267, u); dir = 1; corre = u > 0 && u < 1; }
  const mareo = t > G9[2][1] + 0.05, r = atom(x + (mareo && t < pal9 + 0.4 ? Math.sin(t * 14) * 1.5 : 0), 177, t, { dir: tira || t < G9[0][0] ? -1 : mareo ? 1 : dir, pose: tira ? 'saluda' : corre ? 'camina' : mareo ? (t > pal9 + 0.5 ? 'brazos' : 'piensa') : t > isis9 ? 'senala' : 'piensa', cara: tira ? 'sonrisa' : mareo ? 'triste' : t > isis9 ? 'sorpresa' : 'normal' }); void r;
  if (tira) for (let k = 0; k < 7; k++) { const u = (t * 3 + azar(k, 8)) % 1; pon(x + 8 + u * 16, 164 + azar(k, 9) * 12, hex('#e8c890'), (1 - u) * 0.8); }
  if (mareo) signo('?', x - 17, 146, t, G9[2][1] + 0.1);
};

// ── 10 · las dos tiendas iguales ──
const llega10 = b(0.795), senala10 = b(0.84), tienda10 = b(0.9), va10 = b(0.934);
const TIE = { tol: [hex('#1f8a86'), hex('#2ab0a4'), hex('#fff4dc'), hex('#d8c8a4')], ma: [hex('#4a2c1c'), hex('#7a4c2a'), hex('#a86e3c'), hex('#d09858')] };
const HOJA10 = R.nuevo(), BAJA10 = 9;
const tienda0 = (cx, t, u) => {
  const x0 = cx - 29, x1 = cx + 29; 
  // el fondo en sombra, con su estante de ánforas
  filo(x0, 92, x1, 151, () => { for (let y = 98; y < 150; y++) for (let x = x0 + 3; x <= x1 - 3; x++) R.pset(x, y, um(x, y) < (y - 98) / 60 ? hex('#5a3a3a') : hex('#3a2430')); R.rect(x0 + 3, 119, x1 - 3, 120, TIE.ma[2]); for (let k = 0; k < 7; k++) { const x = x0 + 8 + k * 7; if (Math.abs(x - cx) < 9) continue; R.rect(x - 2, 112, x + 2, 118, k & 1 ? hex('#c86a3a') : hex('#3a78b8')); R.rect(x - 1, 109, x + 1, 111, k & 1 ? hex('#e08a50') : hex('#5a98d8')); }
    for (const x of [x0 + 1, x1 - 3]) { R.rect(x, 96, x + 2, 150, TIE.ma[2]); R.rect(x, 96, x, 150, TIE.ma[3]); } });
  // el tendero, siempre el mismo, detrás del mostrador
  R.actor(EL.vecina4CL, cx - 7, 139, t + 5, { dir: 1, sonrisa: true, dedo: u > 0 && charla(t, 8), salto: u > 0 && u < 1 ? RD(Math.abs(Math.sin(u * Math.PI * 2)) * 4) : 0, quieto: false });
  filo(x0 - 1, 131, x1 + 1, 152, () => { for (let y = 133; y < 151; y++) for (let x = x0 + 1; x <= x1 - 1; x++) { const i = (x - x0) % 10; R.pset(x, y, i === 0 ? TIE.ma[0] : i === 1 ? TIE.ma[3] : azar(x >> 1, y >> 3) > 0.7 ? TIE.ma[1] : TIE.ma[2]); } R.rect(x0, 132, x1, 133, TIE.ma[3]); for (let x = x0 + 12; x <= x1 - 12; x++) for (let y = 135; y < 146 - (x % 4 === 0 ? 1 : 0); y++) R.pset(x, y, (x + y) % 8 < 2 ? hex('#ffd76a') : hex('#7a2a6a')); });
  for (const [i, col] of [[-22, '#d8483a'], [20, '#d8483a']]) filo(cx + i - 6, 125, cx + i + 7, 132, () => { R.rect(cx + i - 5, 129, cx + i + 5, 131, hex('#c89a50')); for (let k = -4; k <= 4; k += 3) R.disco(cx + i + k, 128, 1.6, hex(col)); });
  // el toldo a rayas, que se infla, y el cartel del ánfora
  filo(x0 - 5, 90, x1 + 5, 113, () => { for (let x = x0 - 4; x <= x1 + 4; x++) { const f = Math.floor((x - x0 + 4) / 7.45) & 1, baja = 104 + RD(Math.sin((x - cx) * 0.07 + t * 2) * 0.8) + ((x - x0 + 4) % 7.45 > 1.4 && (x - x0 + 4) % 7.45 < 6 ? 3 : 1); for (let y = 92 - Math.min(0, Math.abs(x - cx) - 27) * 0; y <= baja; y++) if (Math.abs(x - cx) < 27 + (y - 92) * 0.55) R.pset(x, y, TIE.tol[f ? (y > 102 ? 3 : 2) : y > 102 ? 0 : 1]); } });
  const s = RD(Math.sin(t * 2.2) * 0.8) - (u > 0 && u < 1 ? RD(Math.sin(u * Math.PI) * 3) : 0); filo(cx - 11, 70, cx + 11, 92, () => { R.disco(cx, 81 + s, 9.4, hex('#f8e8b8')); R.disco(cx, 81 + s, 8, hex('#fff4d0')); R.rect(cx - 2, 74 + s, cx + 2, 75 + s, hex('#b8502e')); R.rect(cx - 1, 76 + s, cx + 1, 77 + s, hex('#b8502e')); for (let j = 0; j < 9; j++) { const w = [3, 4, 4, 4, 3, 3, 2, 1, 1][j]; R.rect(cx - w, 78 + s + j, cx + w, 78 + s + j, hex(j === 2 ? '#ffd76a' : '#b8502e')); } R.pset(cx - 4, 76 + s, hex('#b8502e')); R.pset(cx + 4, 76 + s, hex('#b8502e')); R.pset(cx - 5, 77 + s, hex('#b8502e')); R.pset(cx + 5, 77 + s, hex('#b8502e')); });
};
const tienda = (cx, t, u) => {   // la tienda entera, pintada aparte y pegada 9 px más abajo: su pie tapa las ánforas del decorado
  HOJA10.fill(0); const prev = R.usar(HOJA10); tienda0(cx, t, u); R.usar(prev);
  for (let x = cx - 33; x <= cx + 36; x++) for (let y = 159; y < 164; y++) if (um(x, y) < 0.7) pon(x, y, K, 0.38);
  for (let y = 66; y < 153; y++) for (let x = Math.max(0, cx - 38); x < Math.min(320, cx + 38); x++) { const v = HOJA10[y * 320 + x]; if (v) R.pset(x, y + BAJA10, v); }
};
// una flecha gorda, con su filo y su luz: (x, y) el centro
const flecha = (x, y, dir, t, t0) => { const u = lin(t, t0, t0 + 0.2); if (u <= 0) return; const X = RD(x + Math.sin(t * 9) * 2 * dir), Y = RD(y - Math.sin(u * Math.PI) * 4); filo(X - 14, Y - 9, X + 14, Y + 9, () => { for (let i = -11; i <= 11; i++) { const h = i < 2 ? 2 : 11 - i > 7 ? 7 : Math.max(0, 11 - i) * 0.8; for (let q = -Math.floor(h); q <= h; q++) R.pset(X + i * dir, Y + q, q < -h * 0.3 ? OROL : q > h * 0.45 ? hex('#d89a28') : ORO); } }); };
const p10 = (t) => {
  const o = { encuadre: 'calle' }; T.puerto(R, t, o);
  const u = lin(t, tienda10, tienda10 + 0.7), w = lin(t, b(0.952), b(0.952) + 0.7), v = u > 0 && u < 1 ? u : w > 0 && w < 1 ? w : t > tienda10 ? 1 : 0; tienda(48, t, v); tienda(272, t, v);
  // el vecino llega, mira el plano, señala a los dos lados a la vez y se va tan contento
  const mira = t > llega10 && t < senala10, sen = t > senala10 && t < va10;
  const n = va(EL.vecino1CL, [[P10 - 0.35, 222], [llega10, 172], [va10, 172], [P11 + 0.3, 236]], 165, t, { dir: -1, habla: (mira || sen) && charla(t, 9), brazos: sen, sonrisa: sen || t > va10, salto: brinco(t, senala10, 4) }); void n;
  if (sen) { flecha(122, 116, -1, t, senala10 + 0.05); flecha(200, 116, 1, t, senala10 + 0.05); }
  // Atom, con el plano: a la izquierda, a la derecha, a la izquierda…
  const duda = t > va10, lado = duda ? (Math.floor((t - va10) * 3.2) & 1 ? 1 : -1) : sen ? (Math.floor((t - senala10) * 2.2) & 1 ? 1 : -1) : 1;
  const r = atom(124, 168, t, { dir: duda || sen ? lado : 1, pose: duda ? 'piensa' : 'sostiene', cara: duda ? 'triste' : sen ? 'sorpresa' : 'sonrisa' }); void r;
  T.c_plano(R, 149, 168 - brinco(t, P10 + 0.35, 3), t, { gira: duda ? 0 : 0 });
  if (duda) signo('?', 124, 134, t, va10 + 0.1);
  T.puertoDelante(R, t, o);
};

// ── 11 · Estrabón baja del barco ──
const baja11 = c(0.15), roba11 = c(0.205), pisa11 = c(0.268), otra11 = c(0.33);
const PASAR = (x) => (x < 57 ? 132 : lerp(132, 156, cl((x - 57) / 46)));
const gaviota = (x, y, t, dir, al = 1) => filo(x - 14, y - 13, x + 14, y + 12, () => {
  const f = Math.sin(t * 15) * al, W = hex('#ffffff'), G = hex('#c4cce0'), N = hex('#4a4a60'); for (let i = 0; i <= 9; i++) { const yy = y - 1 - f * i * 0.9 + (i > 5 ? f * (i - 5) * 0.5 : 0) - 1; for (let j = 0; j < 3 - (i > 6 ? 1 : 0); j++) { R.pset(RD(x - dir * (i * 0.9 - 1)), RD(yy + j), i > 7 ? N : j ? G : W); R.pset(RD(x + dir * (1 + i * 0.55)), RD(yy + j - 1), i > 7 ? N : j ? G : W); } }
  R.rect(x - 4, y - 1, x + 4, y + 2, W); R.rect(x - 3, y + 2, x + 3, y + 2, G); R.rect(x - dir * 6 - 1, y, x - dir * 5 + 1, y + 1, G); R.rect(x + dir * 5 - 1, y - 3, x + dir * 5 + 2, y, W); R.pset(x + dir * 6 + (dir < 0 ? 0 : 0), y - 2, K); R.rect(Math.min(x + dir * 8, x + dir * 9), y - 1, Math.max(x + dir * 8, x + dir * 9), y - 1, hex('#f09a2a'));
});
const p11 = (t) => {
  const o = { encuadre: 'bahia', camara: 'cerca' }; T.puerto(R, t, o);
  // los estibadores: uno descarga un ánfora y otro vuelve por más
  const e = va(EL.criado2CL, [[P11 - 0.4, 124], [c(0.24), 324]], 152, t, { dir: 1 }); if (e.x < 322) { const y = 127 - (e.anda && Math.floor(t * 5) % 2 ? 1 : 0); filo(e.x - 3, y - 12, e.x + 17, y + 3, () => { for (let i = 0; i < 15; i++) { const w = [1, 2, 2, 1, 2, 3, 4, 4, 4, 4, 3, 3, 2, 1, 1][i]; R.rect(e.x + i, y - 5 - w, e.x + i, y - 5 + w, hex(i === 5 || i === 10 ? '#f0b070' : '#c8683a')); } }); }
  if (t > c(0.25)) va(EL.criado1CL, [[c(0.25), 324], [P12 + 0.3, 282]], 152, t, { dir: -1 });
  // Atom, con el plano: al ver al griego que lo apunta todo, da saltos
  const ve = t > c(0.262), sal = ve ? brinco(t, c(0.29), 5) + brinco(t, c(0.325), 5) + brinco(t, c(0.39), 5) : 0;
  atom(226, 170, t, { dir: -1, pose: ve ? 'saluda' : 'piensa', cara: ve ? 'sonrisa' : 'triste', alto: sal }); T.c_plano(R, 254, 171 - RD(sal * 0.6), t, {});
  // Estrabón: escribe en cubierta, baja por la pasarela, pierde la pluma del sombrero y saca otra
  const susto = t > roba11 && t < roba11 + 0.5, x = t < baja11 ? 42 : t < roba11 ? lerp(42, 74, lin(t, baja11, roba11)) : t < roba11 + 0.5 ? 74 : t < pisa11 ? lerp(74, 106, lin(t, roba11 + 0.5, pisa11)) : lerp(106, 150, lin(t, pisa11, otra11 - 0.1)), y = x < 104 ? PASAR(x + 4) : lerp(156, 163, lin(x, 104, 150)), anda = (t > baja11 && t < roba11) || (t > roba11 + 0.5 && t < otra11 - 0.1), saca = t > otra11 && t < otra11 + 0.35;
  const s = act(EL.estrabonCL, x, y, t, { dir: 1, anda, sorpresa: susto, enfado: t > roba11 + 0.3 && t < roba11 + 0.7, dedo: susto && t > roba11 + 0.2 || saca, sostiene: susto || saca ? false : true, sonrisa: t > otra11, sombra: x > 100, habla: susto && charla(t, 12) });
  if (!susto && !saca) papiro(s.mano[0] + 4, s.mano[1] - 1, 11, 11);
  const plu = [RD(x) + 5, RD(y) - 24]; if (t < roba11) pluma(plu[0], plu[1], -1.9, 11); if (t > otra11 + 0.1) { pluma(plu[0], plu[1], -1.9, 11 * lin(t, otra11 + 0.1, otra11 + 0.3)); destello(plu[0] - 3, plu[1] - 9, lin(t, otra11 + 0.2, otra11 + 0.7), OROL, 6); }
  // la gaviota: baja en picado, se la quita y se va por encima del barco
  const g0 = roba11 - 1.15, G = [lerp(250, 78, suave(t, g0, roba11)), 44 + Math.sin(lin(t, g0, roba11) * Math.PI / 2) * 62]; if (t > g0 && t <= roba11) gaviota(RD(G[0]), RD(G[1]), t, -1, t > roba11 - 0.4 ? 0.3 : 1); if (t > roba11) { const q = lin(t, roba11, roba11 + 1.9), X = 78 + q * 210, Y = 106 - Math.sin(q * 1.7) * 72; if (q < 1) { pluma(RD(X) + 9, RD(Y) + 1, 0.9 + Math.sin(t * 8) * 0.2, 11); gaviota(RD(X), RD(Y), t, 1); } }
  T.puertoDelante(R, t, o);
};

// ── 12 · lo que sí describió ──
const faro12 = c(0.5), pal12 = c(0.556), gira12 = c(0.61), reyes12 = c(0.7), falta12 = c(0.738);
// la tumba de los otros reyes: redonda, con su tejado de gradas y su estrella (la de Cleopatra es la cuadrada de la derecha)
const reyes = (cx, y, t) => filo(cx - 20, y - 46, cx + 20, y, () => {
  const M = [hex('#8a7a86'), hex('#b8a8a0'), hex('#e4d8c4'), hex('#fff8e8')]; R.rect(cx - 18, y - 3, cx + 18, y - 1, M[1]); R.rect(cx - 18, y - 3, cx + 18, y - 3, M[3]); R.rect(cx - 16, y - 6, cx + 16, y - 4, M[2]);
  for (let i = -14; i <= 14; i++) { const v = i < -8 ? 3 : i < 3 ? 2 : i < 9 ? 1 : 0; for (let j = 7; j < 24; j++) R.pset(cx + i, y - j, (i + 14) % 6 < 3 ? M[v] : hex('#4a2c50')); } R.rect(cx - 3, y - 18, cx + 3, y - 6, hex('#7a4a1e')); R.rect(cx - 2, y - 17, cx + 2, y - 6, hex('#d89a3a')); R.rect(cx - 16, y - 27, cx + 16, y - 24, M[2]); R.rect(cx - 16, y - 27, cx + 16, y - 27, M[3]); for (let i = -15; i <= 15; i += 3) R.pset(cx + i, y - 25, hex('#3a6ab0'));
  for (let k = 0; k < 5; k++) { R.rect(cx - 13 + k * 3, y - 30 - k * 3, cx + 13 - k * 3, y - 28 - k * 3, M[k & 1 ? 1 : 2]); R.rect(cx - 13 + k * 3, y - 30 - k * 3, cx + 2 - k, y - 30 - k * 3, M[3]); } R.disco(cx, y - 43, 2.2, hex('#f0b838')); R.pset(cx - 1, y - 44, hex('#fff4c0'));
});
const enciende = (cx, cy, rx, ry, t, t0) => { const u = suave(t, t0, t0 + 0.45); if (u <= 0) return; const p = 0.85 + 0.15 * Math.sin(t * 5); for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = 1 - Math.hypot(i / rx, j / ry); if (d > 0 && Math.min(1, d * 1.7) * u * p > um(RD(cx + i), RD(cy + j))) pon(cx + i, cy + j, hex('#ffe070'), 0.42); } for (let k = 0; k < 6; k++) destello(cx + (azar(k, 11) - 0.5) * rx * 1.5, cy + (azar(k, 12) - 0.5) * ry * 1.4, ((t - t0) * 0.9 + azar(k, 13)) % 1.6, OROL, 4); };
const marca = (x, y, t, t0) => { const u = lin(t, t0 + 0.1, t0 + 0.3); if (u <= 0) return; const s = 2; const dy = -RD(Math.sin(u * Math.PI) * 4); const P = []; for (let i = 0; i < 4; i++) P.push([i, i]); for (let i = 0; i < 8; i++) P.push([4 + i, 4 - i]); for (const pasa of [1, 0]) for (const [i, j] of P) R.rect(x + i * s - pasa * 1, y + dy + j * s - pasa * 1, x + i * s + s + pasa * 1, y + dy + j * s + s + 1 + pasa * 1, pasa ? K : hex('#5ad86a')); };
const p12 = (t) => {
  const o = { encuadre: 'bahia' }; T.puerto(R, t, o); reyes(84, 150, t);
  enciende(196, 46, 24, 48, t, faro12); enciende(150, 88, 64, 13, t, faro12 + 0.15); enciende(291, 86, 28, 22, t, pal12); enciende(84, 126, 30, 34, t, reyes12);
  marca(158, 34, t, faro12); marca(262, 66, t, pal12); marca(102, 104, t, reyes12);
  // Estrabón mira, señala con la pluma y apunta; luego se vuelve hacia la ciudad vieja
  const izq = t > gira12, apunta = (t > faro12 - 0.25 && t < pal12 - 0.12) || (t > pal12 - 0.05 && t < pal12 + 0.55) || (t > reyes12 - 0.2 && t < reyes12 + 0.8), x = lerp(150, 132, lin(t, gira12, gira12 + 0.55)), obj = izq ? [x - 3, 150] : t > pal12 - 0.08 ? [x + 24, 154] : [x + 18, 146];
  const s = act(EL.estrabonCL, x, 173, t, { dir: izq ? -1 : 1, anda: t > gira12 && t < gira12 + 0.55, sostiene: apunta ? obj : true, habla: apunta && charla(t, 9), sonrisa: true });
  if (apunta) pluma(s.mano[0], s.mano[1], izq ? -2.5 : t > pal12 - 0.08 ? -0.45 : -0.95, 12); else { papiro(s.mano[0] + (izq ? -4 : 4), s.mano[1] - 1, 11, 11); pluma(s.mano[0] + (izq ? -5 : 5) + Math.sin(t * 13) * 2, s.mano[1], -1.2, 9); }
  // Atom lo sigue con la mirada y, al final, le señala el que falta
  const falta = t > falta12, r = atom(196, 174, t, { dir: falta || (t < gira12 && t > pal12) ? 1 : t > gira12 ? -1 : 1, pose: falta ? 'senala' : t > reyes12 ? 'brazos' : 'quieto', cara: falta ? 'sorpresa' : 'sonrisa', alto: brinco(t, reyes12 + 0.2, 4) + brinco(t, falta12, 5) }); void r;
  if (falta) signo('?', 246, 78, t, falta12 + 0.05);
  T.puertoDelante(R, t, o);
};

// ── 13 · el que calló ──
const para13 = c(0.826), alza13 = c(0.838), guarda13 = c(0.89), gira13 = c(0.905), sen13 = c(0.915), brilla13 = c(0.965);
const p13 = (t) => {
  const o = { encuadre: 'calle', camara: 'cerca', sombra: 0.35 + 0.3 * lin(t, P13, FIN) }; T.puerto(R, t, o);
  { const u = lin(t, brilla13, brilla13 + 0.5); if (u > 0) for (let j = -26; j <= 26; j++) for (let i = -26; i <= 26; i++) { const d = 1 - Math.hypot(i, j) / 26; if (d > 0 && d * u * 0.9 > um(200 + i, 122 + j)) pon(200 + i, 122 + j, hex('#ffe890'), 0.45); } destello(200, 119, lin(t, brilla13, brilla13 + 0.9), OROL, 14); }
  const x = t < gira13 ? lerp(96, 134, lin(t, P13 - 0.3, para13)) : lerp(134, 40, lin(t, gira13, FIN + 0.3)), alza = t > alza13 && t < guarda13, dir = t < gira13 ? 1 : -1;
  const s = act(EL.estrabonCL, x, 161, t, { dir, anda: t < para13 || t > gira13, sostiene: alza ? [x + 17, 144 + (t > alza13 + 0.45 ? RD(Math.sin(t * 16)) : 0)] : t < alza13 ? true : false, sorpresa: t > alza13 + 0.35 && t < guarda13 });
  if (alza) pluma(s.mano[0], s.mano[1], -1.1, 12); else if (t < alza13) papiro(s.mano[0] + 4, s.mano[1] - 1, 11, 11); else pluma(RD(x) + (dir > 0 ? 5 : 9), 137, dir > 0 ? -1.9 : -1.2, 11);
  // Atom, a su lado: lo mira, él se va, y a Atom no le cabe en la cabeza
  const sen = t > sen13, xA = t < sen13 ? lerp(158, 172, lin(t, P13 - 0.3, para13 + 0.2)) : lerp(172, 178, lin(t, sen13, sen13 + 0.3)), hop = sen ? Math.abs(Math.sin((t - sen13) * 8)) * 5 : 0;
  atom(xA, 173, t, { dir: t > para13 + 0.2 && t < sen13 ? -1 : 1, pose: t < para13 + 0.2 ? 'camina' : sen ? (Math.floor((t - sen13) * 4) & 1 ? 'senala' : 'brazos') : 'piensa', cara: sen ? 'sorpresa' : 'normal', alto: RD(hop) });
  if (sen) signo('!', xA + 1, 134, t, sen13 + 0.05, hex('#ff4a34'));
  T.puertoDelante(R, t, o); T.sueno_(R, t, 0.35 + 0.55 * lin(t, P13 - 0.3, P13 + 1.2));
};

const efectos = [[0.35, 'pasos'], [salta1, 'boing'], [jala1, 'rafaga'], [duda1 + 0.05, 'pop'], [P2 + 0.2, 'lapiz'], [sube2, 'golpecito'], [roba2, 'pop'], [dib0, 'lapiz'], [ta0, 'whoosh'], [hombros3 + 0.1, 'pop'],
  [P4 + 0.1, 'publico'], [P4 + 0.6, 'carro'], [senala4, 'silbato'], [dib5, 'lapiz'], [fin5, 'palmada'], [orden6, 'golpecito'], [cierra6 + 0.1, 'maquina'], [sella6, 'boom'], [toca7, 'golpecito'], [toca7 + 0.35, 'brillo'], [limpia7, 'papel'],
  [P8 + 0.3, 'lapiz'], [lee8, 'papel'], [tira8 + 0.5, 'toc'], [tira8b + 0.5, 'toc'], [cruz8, 'lapiz'], [hombros8, 'pop'], [G9[0][0], 'papel'], [G9[1][0], 'papel'], [G9[2][0], 'papel'], [G9[2][1] + 0.1, 'boing'],
  [senala10, 'pop'], [tienda10, 'campana'], [va10 + 0.1, 'boing'], [P11 + 0.2, 'ola'], [roba11 - 0.2, 'oca'], [otra11 + 0.1, 'pop'], [faro12, 'aldea', { k: 0 }], [pal12, 'aldea', { k: 2 }], [reyes12, 'aldea', { k: 4 }], [falta12, 'golpecito'], [guarda13, 'papel'], [sen13 + 0.1, 'boing'], [brilla13, 'brillo']];
const año = (t) => t < P2 ? -30 : t < P4 ? 100 : t < P6 ? -29 : t < P8 ? -30 : t < P10 ? 100 : -25;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { efectos, año });
''')
