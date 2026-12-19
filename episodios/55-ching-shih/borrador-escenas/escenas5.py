E = {}
E['cs-prisionero'] = ('El prisionero inglés', '''// CS-PRISIONERO (frases 15–17), 1809, cartela «1809». Nueve planos, cortados en la palabra inglesa que abre cada uno:
// 1. «In September 1809…» el Marquis of Ely fondeado frente a Macao: Glasspoole (casaca azul, bicornio) cruza la
//    cubierta, baja por la escala del portalón y salta a la lancha de siete marineros en «Glasspoole»;
// 2. «took a small boat…» INSERTO: la lancha boga hacia Macao sobre el mar de día; en «Marquis of Ely» él se vuelve y
//    señala el barco en el horizonte;
// 3. «to fetch a pilot…» en la niebla: el práctico chino señala el rumbo en «pilot»; la silueta del Marquis se borra y
//    Glasspoole mira a un lado y a otro con la mano de visera en «couldn't find»;
// 4. «The pirates caught them.» INSERTO: la proa de un junco de velas rojas sale de la niebla; en «caught» un pirata les
//    echa un cabo, la sombra de la vela los cubre y él levanta las manos (sin violencia);
// 5. «sleeping among families…» de noche en la cubierta: duerme en su estera junto a la familia; GAG 4: la gallina sale
//    de la jaula y se le sube a la cabeza en «chickens»; en «demanded» un pirata lo despierta y en «ransom» le enseña la
//    carta del rescate (sin letras), con la gallina aún en la cabeza;
// 6. «He later wrote…» el estudio: Atom lee el libro de Glasspoole, sube a la escalerilla y en la pizarra crece una fila
//    de muñequitos de tiza; en «no one can check» les tira el borrador, borra la mitad y queda un «?»;
// 7. «But it gives you an idea…» la carta: Atom abre los brazos ante la costa llena de fichas en «what he saw»; en
//    «ransom arrived» un sampán con el cofre sale de Macao hacia la flota roja;
// 8. «partly in silver…» el puerto de Cantón: la plata en la balanza en «silver», los fardos en «goods»; GAG 5: el
//    catalejo pasa de mano en mano y Atom, al mirar, solo ve una ceja enorme (el pirata mira por el otro lado);
// 9. «and Glasspoole went home…» de vuelta en la cubierta del Marquis: salta la borda, los marineros lo celebran y en
//    «tell the world» escribe en su cuaderno; en «really like» les enseña el dibujo de un junco de vela roja.''', r'''
const L = (f) => en('lancha', f), Rs = (f) => en('rescate', f), Cj = (f) => en('catalejo', f);
// los cortes (la palabra que abre cada plano)
const P2 = L(0.3076), P3 = L(0.6123), P4 = L(0.9181), P5 = Rs(0.0994), P6 = Rs(0.4901), P7 = Rs(0.872), P8 = Cj(0.2229), P9 = Cj(0.5714);
// las palabras que mandan
const OFFICER = L(0.1868), GLASS = L(0.265), SEVEN = L(0.395), MARQUIS = L(0.529), PILOT = L(0.6576), COULDNT = L(0.823), SHIP = L(0.8745), CAUGHT = L(0.9506);
const FAMILIES = Rs(0.1359), CHICKENS = Rs(0.2112), CANNONS = Rs(0.2477), DEMANDED = Rs(0.334), RANSOM = Rs(0.4038);
const WROTE = Rs(0.5144), TOGETHER = Rs(0.5888), MEN = Rs(0.7037), NOONE = Rs(0.7723), CHECK = Rs(0.81), WHAT = Rs(0.9575);
const MONTHS = Cj(0.0395), ARRIVED = Cj(0.1193), SILVER = Cj(0.2676), GOODS = Cj(0.3824), TELESCOPE = Cj(0.4542);
const HOME = Cj(0.652), TELL = Cj(0.69), REALLY = Cj(0.8337);
const rd = Math.round, cl = (u) => Math.max(0, Math.min(1, u)), ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const K = hex('#1a1424');
const mez = (a, b, f) => (0xff000000 | (rd(((a >> 16) & 255) * (1 - f) + ((b >> 16) & 255) * f) << 16) | (rd(((a >> 8) & 255) * (1 - f) + ((b >> 8) & 255) * f) << 8) | rd((a & 255) * (1 - f) + (b & 255) * f)) >>> 0;
const sombra = (cx, y, rx, a = 0.45) => { cx = rd(cx); y = rd(y); for (let x = -rx; x <= rx; x++) { const f = 1 - (x / (rx + 1)) ** 2; R.pset(cx + x, y, mez(R.pget(cx + x, y), K, a * f)); if (Math.abs(x) < rx * 0.7) R.pset(cx + x, y + 1, mez(R.pget(cx + x, y + 1), K, a * 0.4 * f)); } };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dith = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const rampa = (cols, u, x, y) => { const n = cols.length - 1, v = Math.max(0, Math.min(n - 1e-6, u * n)), i = Math.floor(v); return v - i > dith(x, y) ? cols[i + 1] : cols[i]; };
const BUF = {};
const horno = (k, f) => { if (!BUF[k]) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); BUF[k] = b; } return BUF[k]; };
// un chibi (de pie) en cualquier sitio: con su sombra pegada
const chibi = (def, x, s, t, o = {}) => { sombra(x + 7, s, 6); return R.actor(def, rd(x), rd(s), t, o); };
const atom = (x, s, t, o = {}) => { sombra(x, s, rd(6 * (o.s ?? 1)), 0.4); return T.AT.atom(R, rd(x), rd(s), t, o); };
const CS = T.CS;

// ── el mar abierto de los insertos (luz 'dia' o 'niebla'): cielo tramado, islas con Macao, mar en filas ──────────────
const HZ = 92;
const fondoMar = (luz) => horno('mar' + luz, () => {
  const N = luz === 'niebla';
  const S = (N ? ['#8e9a9e', '#a2acae', '#b6bebe', '#c8cecc', '#d4d8d4'] : ['#3e82c8', '#5a9ad6', '#7ab2e2', '#a2cceb', '#cce2ee']).map(hex);
  const M = (N ? ['#b2bcbc', '#909c9e', '#76848a', '#5e6c74', '#4e5c66'] : ['#9ad0d8', '#5aaec2', '#3a8eaa', '#246e8e', '#1a5676']).map(hex);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < HZ ? rampa(S, y / HZ, x, y) : rampa(M, (y - HZ) / (180 - HZ), x, y));
  // las islas y la costa de Macao a la izquierda (montes en tres tonos, con su bruma al pie)
  const MO = (N ? ['#a4aeb0', '#98a4a6', '#b0b8b8'] : ['#6a8aa6', '#58788e', '#8aa8bc']).map(hex);
  const monte = (x0, x1, h, k) => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), hh = rd(h * Math.sin(u * Math.PI) ** 0.8 + Math.sin(x * 0.31 + k) * 1.4 + Math.sin(x * 0.11 + k) * 2); for (let y = HZ - hh; y < HZ; y++) R.pset(x, y, y < HZ - hh + 2 ? MO[2] : (x + y + k) % 5 === 0 ? MO[1] : MO[0]); } };
  monte(-10, 70, 16, 1); monte(40, 132, 12, 4); monte(180, 236, 6, 7); monte(226, 262, 4, 2);
  if (!N) { // las casas blancas de Macao y la iglesia en la colina
    for (const [x, y] of [[18, 86], [24, 84], [30, 85], [36, 83], [44, 85], [52, 86], [60, 84], [66, 86], [74, 87], [84, 88], [92, 88], [100, 89]]) { R.rect(x, y, x + 3, y + 2, hex('#f0ece0')); R.rect(x, y - 1, x + 3, y - 1, hex('#c46a48')); }
    R.rect(38, 74, 44, 80, hex('#f4f0e6')); R.rect(37, 73, 45, 73, hex('#8a6a5a')); R.rect(40, 70, 42, 72, hex('#f4f0e6')); R.pset(41, 69, hex('#8a6a5a'));
  }
  for (let x = 0; x < 320; x++) for (let y = HZ - 3; y < HZ; y++) if (dith(x, y) < 0.35) R.pset(x, y, mez(R.pget(x, y), hex(N ? '#d0d4d0' : '#d8e8ee'), 0.6));
  R.linea(0, HZ, 319, HZ, hex(N ? '#c4caca' : '#b4dce4'));
});
// nubes de tres tonos a tres velocidades (cada nube: discos con sombra, cuerpo y luz)
const NUBES = [[0, 40, 50, 1.4, 4], [130, 56, 36, 1.4, 3], [240, 46, 44, 1.4, 5], [60, 70, 26, 3.2, 3], [200, 66, 30, 3.2, 3], [300, 78, 22, 6, 2], [120, 80, 18, 6, 2]];
const nubes = (t, N) => {
  const C3 = (N ? ['#9aa4a6', '#c4cac8', '#dce0dc'] : ['#a8c4dc', '#e4eef4', '#ffffff']).map(hex);
  for (const [x0, y, w, v, n] of NUBES) { const x = ((x0 + t * v) % 400 + 400) % 400 - 40;
    for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) { const cx = x + (i / (n - 1 || 1) - 0.5) * w, rr = w / n * (1 - Math.abs(i / (n - 1 || 1) - 0.5) * 0.6) + 2;
      R.disco(rd(cx + (c === 0 ? 1 : 0)), rd(y + (c === 0 ? 2 : c === 2 ? -1 : 0) - rr * 0.3), rd(c === 2 ? rr * 0.6 : rr), C3[c]); }
    for (let i = -w / 2 - 2; i <= w / 2 + 2; i++) R.pset(rd(x + i), y + 1, C3[0]); }
};
const gaviotas = (t) => { for (let k = 0; k < 3; k++) { const x = rd(((40 + k * 97 + t * (9 + k * 3)) % 360) - 20), y = rd(34 + k * 9 + Math.sin(t * 0.7 + k) * 4), b = Math.sin(t * 7 + k * 2) > 0 ? 1 : 0;
  if (x > 268 && y < 48) continue; for (const s of [-1, 1]) { R.pset(x + s, y - b, K); R.pset(x + 2 * s, y - 1, K); R.pset(x + 3 * s, y - 1 + b, K); } R.pset(x, y, hex('#f4f4f0')); } };
// las olas por filas: crestas que corren (v px/s; positivo: el mar pasa hacia la derecha, la lancha va a la izquierda)
const olas = (t, v, N) => {
  const CL = hex(N ? '#c8d0ce' : '#c8eef2'), OS = hex(N ? '#56646c' : '#1a5070');
  for (let y = HZ + 3, r = 0; y < 180; r++) { const p = (y - HZ) / 88, esp = rd(9 + p * 26), lar = rd(1 + p * 7), off = t * v * (0.25 + p) + r * 37;
    for (let x = -esp + ((off % esp) + esp) % esp; x < 320; x += esp) { const xx = rd(x + Math.sin(r * 1.7) * 4); R.linea(xx, y, xx + lar, y, CL); if (p > 0.3) R.linea(xx + 1, y + 1, xx + lar + 1, y + 1, OS); }
    y += Math.max(2, rd(2 + p * 6)); }
};
const brillos = (t, cx) => { for (let k = 0; k < 26; k++) { const y = HZ + 2 + ((k * 13) % 70), x = rd(cx + Math.sin(k * 2.3 + t * 0.8) * (4 + (y - HZ) * 0.45)); if (Math.sin(t * 5 + k * 1.9) > 0.3) { R.pset(x, y, hex('#ffffff')); R.pset(x + 1, y, hex('#e4f6f8')); } } };
// la niebla: bandas tramadas que se arrastran (densidad 0–1)
const niebla = (t, y0, y1, d, v, col = '#dfe4e2') => { const c = hex(col);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const n = d * (0.55 + 0.45 * Math.sin((x + t * v) * 0.035 + y * 0.21) * Math.sin((x - t * v * 0.6) * 0.013 + y * 0.07)) * Math.sin(Math.PI * (y - y0) / (y1 - y0 + 1));
    if (n > dith(x, y)) R.pset(x, y, mez(R.pget(x, y), c, 0.55)); } };
// el Marquis pequeño en el horizonte (tres palos, vergas y la enseña)
const marquisLejos = (x, y, t) => { const c = hex('#2e3440'), v = hex('#e8e4d8');
  R.poligono([[x - 13, y - 4], [x + 12, y - 5], [x + 10, y], [x - 11, y]], c); R.linea(x - 11, y - 3, x + 10, y - 3, hex('#b08a3a'));
  for (const [mx, h] of [[-6, 15], [1, 19], [7, 13]]) { R.linea(x + mx, y - 4, x + mx, y - 4 - h, c); for (const f of [0.45, 0.75]) R.linea(x + mx - 3, rd(y - 4 - h * f), x + mx + 3, rd(y - 4 - h * f), v); }
  R.linea(x - 12, y - 5, x - 18, y - 12, c); R.rect(x + 12, y - 9, x + 14, y - 8, hex('#c83a2a')); };

// ── 1 · el Marquis fondeado frente a Macao: Glasspoole cruza la cubierta, baja por la escala y salta a la lancha ─────
const p1 = (t) => {
  T.barcoIngles(R, t, { encuadre: 'fondeado' });
  const lf = T.c_lancha(R, 150, 146, t, { dir: -1, remos: 0, capa: 'fondo' });
  // por la cubierta (suelo 98) hasta la escala; baja peldaño a peldaño (98 → 124); salta a la popa
  const ESC = 209, anda = tramo(t, 1.5, OFFICER - 0.1), baja = tramo(t, OFFICER + 0.25, GLASS - 0.15), salta = ease(tramo(t, GLASS - 0.1, GLASS + 0.35));
  let x, s, o = { dir: -1 };
  if (baja <= 0) { x = lerp(262, ESC, ease(anda)); s = 98; o.anda = anda > 0 && anda < 1; o.dedo = t > OFFICER - 0.1; o.sonrisa = t > OFFICER - 0.1; }
  else if (salta <= 0) { x = ESC; s = 98 + Math.floor(baja * 7) * 4 * (26 / 28); o.sostiene = [ESC + 2, rd(s - 20)]; }
  else { const [px, py] = lf.popa; x = lerp(ESC, px - 7, salta); s = lerp(124, py, salta) - Math.sin(salta * Math.PI) * 9; o.sorpresa = salta < 0.8; }
  if (salta >= 1) { o.dedo = t > GLASS + 0.55; o.sonrisa = true; }
  if (baja > 0 && salta <= 0) R.actor(CS.glasspooleCS, rd(x), rd(s), t, o); else chibi(CS.glasspooleCS, x, s, t, o);
  T.c_lancha(R, 150, 146, t, { dir: -1, remos: salta >= 1 ? tramo(t, GLASS + 0.5, GLASS + 0.9) : 0, capa: 'frente' });
  T.barcoInglesDelante(R, t, { encuadre: 'fondeado' });
};

// ── 2 · INSERTO: la lancha de siete remeros boga hacia Macao; en «Marquis of Ely» él señala el barco a popa ──────────
const p2 = (t) => {
  R.copiar(fondoMar('dia'));
  // el sol con su halo y su reguero en el agua
  R.halo(232, 30, 13, [hex('#fff4c8'), hex('#ffe08a')]); R.disco(232, 30, 6, hex('#fff8dc'));
  nubes(t, false); gaviotas(t);
  // un junco lejano que cruza y el Marquis que se queda atrás, en el horizonte
  T.c_junco(R, rd(20 + (t - P2) * 2.5), HZ + 1, t, { escala: 0.16, dir: 1, luz: 'dia', lejos: 0.45, k: 3 });
  marquisLejos(rd(286 + (t - P2) * 1.2), HZ + 1, t);
  brillos(t, 232); olas(t, 16, false);
  // un tronco que flota y pasa
  { const fx = rd(((t - P2) * 22 + 230) % 360) - 20, fy = 170; R.linea(fx, fy, fx + 9, fy - 1, hex('#5a3a22')); R.linea(fx, fy + 1, fx + 9, fy, hex('#3a2414')); R.pset(fx + 3, fy - 2, hex('#4a7a3a')); }
  const LX = 154, LA = 152;
  const lf = T.c_lancha(R, LX, LA, t, { dir: -1, remos: 1, marcha: 0.8, capa: 'fondo' });
  const vuelve = t > MARQUIS - 0.15;
  R.actor(CS.glasspooleCS, rd(lf.popa[0] - 7), rd(lf.popa[1]), t, { dir: vuelve ? 1 : -1, dedo: (t > P2 + 0.4 && t < SEVEN + 0.5) || vuelve, habla: t > MARQUIS && t < MARQUIS + 1.2 && Math.sin(t * 9) > 0, sonrisa: !vuelve });
  T.c_lancha(R, LX, LA, t, { dir: -1, remos: 1, marcha: 0.8, capa: 'frente' });
  // espuma de la estela tras la popa
  for (let k = 0; k < 10; k++) { const x = rd(LX + 58 + k * 6 + ((t * 16) % 6)), y = LA + 2 + (k % 3); if (x < 320) R.pset(x, y, hex('#e8f8fa')); }
};

// ── 3 · la niebla: el práctico señala el rumbo, el Marquis se borra, Glasspoole lo busca con la mano de visera ──────
const p3 = (t) => {
  const sombraM = 1 - tramo(t, COULDNT - 1.2, SHIP);
  T.barcoIngles(R, t, { encuadre: 'niebla', juncos: 0, sombra: sombraM });
  const LX = rd(144 + (t - P3) * 3), LA = 140, rema = 1 - tramo(t, COULDNT - 0.4, COULDNT + 0.2);
  const lf = T.c_lancha(R, LX, LA, t, { dir: 1, remos: rema, farol: true, capa: 'fondo' });
  // el práctico de Macao en la proa
  const [qx, qy] = [LX + 36, lf.regala + 2];
  R.actor(CS.pescadorCS, qx - 7, qy, t, { dir: 1, dedo: t > PILOT - 0.2 && t < COULDNT - 0.3, habla: t > PILOT && t < PILOT + 0.8 && Math.sin(t * 9) > 0, brazos: t > SHIP + 0.1, triste: t > SHIP + 0.1 });
  // Glasspoole en la popa: mira adelante; en «couldn't find» hace visera y mira a un lado y a otro
  const busca = t > COULDNT - 0.15, lado = busca ? (Math.floor((t - COULDNT) / 0.45) % 2 ? 1 : -1) : 1;
  const [gx, gy] = lf.popa;
  const r = R.actor(CS.glasspooleCS, rd(gx - 7), rd(gy), t, { dir: lado, sostiene: busca ? [rd(gx + 1 * lado), rd(gy - 23)] : undefined, sorpresa: t > SHIP - 0.1, habla: t > P3 + 0.3 && t < PILOT - 0.3 && Math.sin(t * 8) > 0 });
  T.c_lancha(R, LX, LA, t, { dir: 1, remos: rema, farol: true, capa: 'frente' });
  if (t > SHIP + 0.15) R.icono('?', rd(gx - 3), rd(gy - 40), hex('#fff4d0'), K);
  T.barcoInglesDelante(R, t, { encuadre: 'niebla' });
};

// ── 4 · INSERTO: la proa del junco sale de la niebla; en «caught» les echan un cabo y él levanta las manos ──────────
const p4 = (t) => {
  R.copiar(fondoMar('niebla'));
  R.disco(200, 46, 9, hex('#e4e6e0')); R.disco(200, 46, 7, hex('#eeefe8'));
  niebla(t, 50, 96, 0.8, 6, '#e2e6e2');
  olas(t, -6, true);
  // dos juncos más, fantasmas en la niebla
  T.c_junco(R, 290, HZ + 6, t, { escala: 0.42, dir: -1, luz: 'niebla', lejos: 0.7, k: 5 });
  T.c_junco(R, 22, HZ + 4, t, { escala: 0.3, dir: 1, luz: 'niebla', lejos: 0.8, k: 9 });
  niebla(t, 88, 120, 0.6, -9, '#d8dcd8');
  // el junco grande: llega despacio y se para junto a la lancha
  const llega = ease(tramo(t, P4 - 0.1, CAUGHT + 0.25)), JX = rd(lerp(268, 236, llega)), JA = 176;
  const rj = T.c_junco(R, JX, JA, t, { escala: 1.3, dir: -1, luz: 'niebla', lejos: 0.6 * (1 - llega), estela: 0.5 * (1 - llega), faroles: true, k: 1 });
  // dos piratas en la proa; uno echa el cabo en «caught»
  const echa = tramo(t, CAUGHT - 0.25, CAUGHT + 0.3);
  const x1 = rd(JX - 48), x2 = rd(JX - 24);
  if (llega > 0.3) { R.actor(CS.pirata2CS, x2 - 7, rd(rj.sueloEn(x2)), t, { dir: -1, sonrisa: t > CAUGHT + 0.6, dedo: t > CAUGHT + 0.8 });
    R.actor(CS.pirataCS, x1 - 7, rd(rj.sueloEn(x1)), t, { dir: -1, sostiene: echa > 0 ? true : undefined, habla: t > CAUGHT + 0.5 && Math.sin(t * 8) > 0 }); }
  // la lancha, ya sin bogar
  const LX = rd(80 + tramo(t, CAUGHT + 0.4, P5) * 10), LA = 166;
  const lf = T.c_lancha(R, LX, LA, t, { dir: 1, escala: 0.8, remos: 1 - tramo(t, P4 + 0.4, CAUGHT - 0.5), farol: true, capa: 'fondo' });
  const [gx, gy] = lf.popa, manos = t > CAUGHT + 0.1;
  R.actor(CS.glasspooleCS, rd(gx - 7), rd(gy), t, { dir: 1, sorpresa: t > CAUGHT - 0.4, brazos: manos });
  T.c_lancha(R, LX, LA, t, { dir: 1, escala: 0.8, remos: 1 - tramo(t, P4 + 0.4, CAUGHT - 0.5), farol: true, capa: 'frente' });
  // el cabo: vuela de la mano del pirata a la proa de la lancha y queda tenso
  if (echa > 0) { const hx = x1 - 4, hy = rd(rj.sueloEn(x1)) - 16, px = rd(lf.proa[0]), py = rd(lf.proa[1]) - 2, u = ease(echa);
    const ex = rd(lerp(hx, px, u)), ey = rd(lerp(hy, py, u) - Math.sin(u * Math.PI) * 10);
    const n = 14; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, cv = (q) => (1 - u) * Math.sin(q * Math.PI) * 8 + (u >= 1 ? Math.sin(q * Math.PI) * 3 : 0);
      R.linea(rd(lerp(hx, ex, a)), rd(lerp(hy, ey, a) + cv(a)), rd(lerp(hx, ex, b)), rd(lerp(hy, ey, b) + cv(b)), hex('#c8a46a')); }
    R.pset(ex, ey, hex('#8a6a3a')); }
  // la sombra de la vela que los cubre
  const so = tramo(t, CAUGHT - 0.2, CAUGHT + 0.6) * 0.38; if (so > 0) for (let y = 100; y < 180; y++) for (let x = 0; x < 200 - (y - 100) * 0.5; x++) if (dith(x, y) < so * 1.6) R.pset(x, y, mez(R.pget(x, y), hex('#2a3038'), 0.32));
  niebla(t, 150, 182, 0.7, 14, '#dde2de');
};

// ── 5 · de noche en la cubierta: duerme junto a la familia; GAG 4, la gallina en la cabeza; el rescate ──────────────
const TB = R.nuevo();
// un chibi tumbado (girado un cuarto: la cabeza a la derecha, la cara arriba), con (x0, y0) arriba a la izquierda
const tumbado = (def, x0, y0, t, o) => { TB.fill(0); const prev = R.usar(TB); R.actor(def, 0, 40, t, { dir: -1, quieto: true, ...o }); R.usar(prev);
  for (let y = 0; y < 41; y++) for (let x = 0; x < 18; x++) { const c = TB[y * 320 + x]; if (c) R.pset(x0 + 40 - y, y0 + x, c); } };
const p5 = (t) => {
  T.junco(R, t, { encuadre: 'cubierta', camara: 'cerca', hora: 'noche' });
  // la luz del farol que cae sobre la estera
  for (let y = 128; y < 172; y++) for (let x = 140; x < 214; x++) { const d = Math.hypot((x - 177) / 36, (y - 152) / 20); if (d < 1 && (1 - d) * 0.9 > dith(x, y)) R.pset(x, y, mez(R.pget(x, y), hex('#ffc070'), 0.22)); }
  // el pirata de guardia, junto al fogón, que se calienta las manos y se vuelve en «demanded»
  chibi(CS.pirata3CS, 40, 146, t, { dir: t > DEMANDED - 0.2 ? 1 : -1, dedo: t > CANNONS && t < CANNONS + 0.8, habla: t > DEMANDED && t < DEMANDED + 0.6 && Math.sin(t * 9) > 0 });
  // un cuenco de arroz con sus palillos y unas sandalias junto a la estera
  R.disco(126, 166, 4, K); R.disco(126, 165, 3, hex('#e8e0cc')); R.rect(123, 166, 129, 168, hex('#3a6aa0')); R.linea(124, 161, 131, 158, hex('#c8a46a'));
  for (const sx of [136, 141]) { R.rect(sx, 170, sx + 3, 175, K); R.rect(sx + 1, 171, sx + 2, 174, hex('#b08a4a')); }
  const despierta = t > DEMANDED + 0.15;
  // la gallina: sale de la jaula, cruza la cubierta, aletea y se sube a la cabeza en «chickens»
  const GX0 = 228, sale = tramo(t, FAMILIES - 0.5, CHICKENS - 0.55), sube = tramo(t, CHICKENS - 0.5, CHICKENS);
  let hx, hy, ho = { tipo: 'gallina', dir: -1 };
  const cabeza = despierta ? null : [190, 144];
  if (sale <= 0) { hx = GX0; hy = 137; ho.picotea = true; }
  else if (sube <= 0) { const u = ease(sale); hx = lerp(GX0, 208, u); hy = u < 0.25 ? lerp(137, 158, u / 0.25) - Math.sin(u / 0.25 * Math.PI) * 4 : 158; ho.anda = true; }
  else { hx = lerp(208, 184, sube); hy = lerp(158, 147, sube) - Math.sin(sube * Math.PI) * 9; ho.anda = true; }
  // Glasspoole: dormido en la estera (tumbado, con su manta), o de pie cuando lo despiertan
  if (!despierta) {
    R.rect(171, 155, 192, 161, K); R.rect(172, 156, 191, 160, hex('#e8dcc0')); R.rect(172, 160, 191, 160, hex('#b8a888'));
    tumbado(CS.glasspooleCS, 158, 145, t, { parpadea: !(t > CHICKENS + 0.1 && t < CHICKENS + 0.9), sorpresa: t > CHICKENS + 0.1 && t < CHICKENS + 0.9 });
    const rs = Math.sin(t * 2.2) > 0 ? 1 : 0, MA = hex('#7a3a2a'), MS = hex('#5a2418'), ML = hex('#a4583a');
    R.poligono([[152, 151 - rs], [170, 150 - rs], [173, 160], [150, 160]], MA); R.linea(152, 151 - rs, 170, 150 - rs, ML);
    for (let x = 155; x < 171; x += 5) R.linea(x, 152 - rs, x + 1, 159, MS); R.linea(150, 160, 173, 160, MS);
  } else {
    const r = chibi(CS.glasspooleCS, 170, 158, t, { dir: 1, sorpresa: t < RANSOM - 0.2, triste: t > RANSOM + 0.3 });
    hx = r.cabeza[0]; hy = r.cabeza[1] + 1; ho.sentada = true;
  }
  if (!despierta && sube >= 1) { hx = 184; hy = 147; ho.sentada = true; }
  T.c_gagCS(R, rd(hx), rd(hy), t, ho);
  // el pirata que llega en «demanded» y en «ransom» le enseña la carta del rescate (trazos sin letras y el sello rojo)
  const llega = tramo(t, DEMANDED - 0.6, DEMANDED + 0.3);
  if (llega > 0) { const px = rd(lerp(330, 196, ease(llega))), ens = t > RANSOM - 0.25;
    const r = chibi(CS.pirataCS, px, 158, t, { dir: -1, anda: llega < 1, sostiene: ens ? [px - 4, 132] : undefined, enfado: ens, habla: t > DEMANDED + 0.3 && t < RANSOM && Math.sin(t * 9) > 0 });
    if (ens) { const [mx, my] = r.mano, x0 = mx - 13, y0 = my - 12; R.rect(x0 - 1, y0 - 1, x0 + 12, y0 + 16, K); R.rect(x0, y0, x0 + 11, y0 + 15, hex('#efe4c4')); R.rect(x0, y0 + 15, x0 + 11, y0 + 15, hex('#c8b88e'));
      for (let c = 0; c < 4; c++) for (let j = 2; j < 12; j += 3) R.linea(x0 + 2 + c * 3, y0 + j, x0 + 2 + c * 3, y0 + j + 1, hex('#2a2018'));
      R.rect(x0 + 7, y0 + 11, x0 + 10, y0 + 14, hex('#c8282a')); R.pset(x0 + 8, y0 + 12, hex('#ffd0c0')); } }
  T.juncoDelante(R, t, { encuadre: 'cubierta', camara: 'cerca', hora: 'noche' });
};

// ── 6 · el estudio: Atom lee el libro, la fila de muñequitos crece en la pizarra y en «no one can check» la borra ─────
const FILA = Array.from({ length: 12 }, (_, i) => 120 + i * 7);
const p6 = (t) => {
  const crece = tramo(t, TOGETHER - 0.2, MEN + 0.2), n = Math.floor(crece * 12.99), bor = tramo(t, NOONE, NOONE + 0.55);
  const BX = rd(lerp(112, 204, ease(bor))), BY = rd(78 - Math.sin(bor * Math.PI) * 10);
  const pizarra = (R2, tt, rc) => { const TZ = hex('#f0f0e4'), TS = hex('#b8c0b0');
    // la fila de muñequitos de tiza (cabeza, cuerpo, brazos y piernas)
    for (let i = 0; i < n; i++) { const x = FILA[i]; if (bor > 0 && x > 158 && x < BX) continue;
      R.disco(x, 70, 1, TZ); R.linea(x, 72, x, 76, TZ); R.linea(x - 2, 73, x + 2, 73, TS); R.linea(x, 76, x - 2, 79, TZ); R.linea(x, 76, x + 2, 79, TZ); }
    // el rastro del borrador (tiza emborronada)
    if (bor > 0) for (let x = 160; x < Math.min(BX, 202); x++) for (let y = 66; y < 82; y++) if (dith(x, y) < 0.12) R.pset(x, y, hex('#7a9a86'));
    // el «?» de tiza en «check»
    const q = tramo(t, CHECK - 0.1, CHECK + 0.3); if (q > 0) { const qx = 172, qy = 56;
      for (const [a, b] of [[0, 0], [1, -1], [2, -1], [3, -1], [4, 0], [4, 1], [3, 2], [2, 3], [2, 4], [2, 7]]) if (b < 7 || q >= 1) { R.pset(qx + a, qy + b * 2, TZ); R.pset(qx + a, qy + b * 2 + 1, TZ); R.pset(qx + a + 1, qy + b * 2, TS); } }
  };
  const r = T.estudio(R, t, { encuadre: 'estudio', pizarra });
  // la escalerilla de la biblioteca, contra la estantería, al pie de la pizarra
  const MD = hex('#6a4426'), ML = hex('#9a6a3a'), MS = hex('#3e2614');
  R.rect(96, 98, 113, 101, K); R.rect(97, 99, 112, 100, ML);
  for (const lx of [96, 110]) { R.linea(lx - 1, 101, lx - 4, 160, K); R.linea(lx, 101, lx - 3, 160, ML); R.linea(lx + 1, 101, lx - 2, 160, MD); R.linea(lx + 2, 101, lx - 1, 160, K); }
  for (let y = 112; y < 160; y += 12) { const w = (y - 101) / 59 * 3; R.linea(rd(97 - w), y + 1, rd(110 - w), y + 1, K); R.linea(rd(97 - w), y, rd(110 - w), y, MS); R.linea(rd(97 - w), y - 1, rd(110 - w), y - 1, ML); }
  sombra(104, 160, 10, 0.35);
  // Atom: lee el libro junto a la mesa, va a la escalerilla, sube, señala la fila, coge el borrador, lo tira y se encoge
  const va = tramo(t, WROTE + 0.6, TOGETHER - 0.3), sube = tramo(t, TOGETHER - 0.3, TOGETHER + 0.5);
  let ax, as = 160, pose = 'quieto', dir = -1, cara = 'normal';
  if (va <= 0) { ax = 242; pose = 'sostiene'; cara = t > WROTE ? 'sonrisa' : 'normal'; }
  else if (sube <= 0) { ax = lerp(242, 104, ease(va)); pose = 'camina'; }
  else { ax = 104; as = rd(160 - Math.floor(sube * 5) / 5 * 61); pose = sube < 1 ? 'camina' : 'senala'; dir = 1; cara = 'sorpresa'; }
  if (sube >= 1) { if (t > MEN + 0.3 && t < NOONE) { pose = 'sostiene'; cara = 'normal'; } if (t >= NOONE && t < NOONE + 0.3) pose = 'senala'; if (t > CHECK) { pose = 'brazos'; cara = 'guino'; } }
  const ra = as === 160 ? atom(ax, as, t, { dir, pose, cara }) : T.AT.atom(R, rd(ax), as, t, { dir, pose, cara });
  // el libro de Glasspoole en su mano (abierto, la hoja que pasa en «wrote»)
  if (va <= 0) { const [mx, my] = ra.mano, bx = rd(mx) - 6, by = rd(my) - 5; R.rect(bx - 1, by - 1, bx + 12, by + 7, K); R.rect(bx, by, bx + 5, by + 6, hex('#f0e8d4')); R.rect(bx + 6, by, bx + 11, by + 6, hex('#e8dec6')); R.linea(bx + 6, by, bx + 6, by + 6, hex('#8a6a4a'));
    for (let j = 1; j < 6; j += 2) { R.linea(bx + 1, by + j, bx + 4, by + j, hex('#8a8070')); R.linea(bx + 7, by + j, bx + 10, by + j, hex('#8a8070')); }
    if (t > WROTE && t < WROTE + 0.4) R.linea(bx + 6, by - 1, rd(bx + 6 - (t - WROTE) * 15), by + 1, hex('#ffffff')); }
  // el borrador: en la mano y luego volando por la fila; rebota y cae a la repisa
  if (sube >= 1 && t > MEN + 0.3) { let ex, ey;
    if (t < NOONE) { [ex, ey] = ra.mano; } else if (bor < 1) { ex = BX; ey = BY; } else { const c = tramo(t, NOONE + 0.55, NOONE + 0.9); ex = rd(lerp(202, 190, c)); ey = rd(lerp(78, 93, c * c)); }
    ex = rd(ex); ey = rd(ey); R.rect(ex - 4, ey - 2, ex + 4, ey + 2, K); R.rect(ex - 3, ey - 1, ex + 3, ey - 1, hex('#b07a46')); R.rect(ex - 3, ey, ex + 3, ey + 1, hex('#e8e2d6'));
    if (bor > 0 && bor < 1) for (let k = 0; k < 6; k++) R.pset(ex - 6 - k * 2, ey + ((k * 3) % 5) - 2, hex('#e8ece0')); }
  T.estudioDelante(R, t, { encuadre: 'estudio' });
};

// ── 7 · la carta: la costa llena de fichas; Atom abre los brazos en «what he saw»; el sampán del rescate sale de Macao ─
const MAS = [[96, 120], [112, 132], [150, 118], [186, 126], [206, 112], [232, 104], [252, 98], [276, 88], [140, 140], [196, 142], [226, 130], [286, 104]];
const p7 = (t) => {
  const r = T.carta(R, t, { camara: 'general', flotas: 1 });
  // las otras fichas: la flota que cubre toda la costa, brotan una tras otra
  MAS.forEach(([x, y], k) => { const ap = tramo(t, P7 + 0.3 + k * 0.13, P7 + 0.55 + k * 0.13); if (ap <= 0) return;
    T.c_ficha(R, x, y, t, { color: ['roja', 'negra', 'blanca', 'verde', 'azul', 'amarilla'][k % 6], dir: k % 2 ? -1 : 1, salto: ap < 1 ? 1 - ap : 0, brillo: t > WHAT && t < WHAT + 0.5 ? 1 : 0 }); });
  // el sampán del rescate: de Macao a la flota roja, en «ransom arrived»
  const vi = ease(tramo(t, MONTHS, ARRIVED + 0.4)), mc = r.lugares.macao, rj = r.tramos.roja;
  const sx = rd(lerp(mc[0] + 2, rj[0] - 16, vi)), sy = rd(lerp(mc[1] + 10, rj[1] + 2, vi));
  if (t > MONTHS - 0.3) { sombra(sx, sy + 1, 9, 0.3); const rs = T.c_sampan(R, sx, sy, t, { escala: 0.62, dir: 1, luz: 'dia' });
    const cx = sx + 2, cy = sy - 6; R.rect(cx - 3, cy - 3, cx + 3, cy + 1, K); R.rect(cx - 2, cy - 2, cx + 2, cy, hex('#8a5a2a')); R.rect(cx - 2, cy - 2, cx + 2, cy - 2, hex('#c8c8d0')); if (vi >= 1 && Math.sin(t * 6) > 0) R.pset(cx, cy - 4, hex('#ffffff')); }
  // Atom llega por el mar, abre los brazos ante la costa y sigue con el dedo al sampán
  const llega = tramo(t, P7 + 0.1, P7 + 1.3), ax = rd(lerp(300, 214, ease(llega)));
  const pose = llega < 1 ? 'camina' : t > WHAT - 0.2 && t < MONTHS ? 'brazos' : t > MONTHS && t < ARRIVED + 0.5 ? 'senala' : 'quieto';
  atom(ax, 156, t, { dir: -1, pose, cara: t > WHAT - 0.2 && t < MONTHS ? 'sorpresa' : t > ARRIVED ? 'sonrisa' : 'normal', habla: 0 });
  T.cartaDelante(R, t, { camara: 'general', flotas: 1 });
};

// ── 8 · el puerto de Cantón: la plata en la balanza, los fardos; GAG 5: el catalejo y la ceja enorme ─────────────────
const fardo = (x, y, c) => { const A = hex(c), AS = mez(A, K, 0.35), AL = mez(A, hex('#ffffff'), 0.3); R.rect(x - 7, y - 9, x + 7, y, K); R.rect(x - 6, y - 8, x + 6, y - 1, A); R.rect(x - 6, y - 8, x + 6, y - 7, AL); R.rect(x - 6, y - 2, x + 6, y - 1, AS);
  for (let i = -5; i <= 5; i += 3) R.pset(x + i, y - 5, AL); R.linea(x - 2, y - 9, x - 2, y, hex('#c8a46a')); R.linea(x + 3, y - 9, x + 3, y, hex('#c8a46a')); };
const p8 = (t) => {
  const inc = -0.6 * ease(tramo(t, SILVER + 0.1, SILVER + 0.6));
  const r = T.canton(R, t, { encuadre: 'puerto', camara: 'cerca', hora: 'dia', balanza: inc });
  // el lingote vuela al platillo en «silver»
  const lv = tramo(t, SILVER - 0.3, SILVER + 0.05);
  // el porteador trae los fardos y los suelta en «goods»
  const pv = tramo(t, P8 + 0.2, GOODS - 0.1), PX = rd(lerp(336, 292, ease(pv)));
  if (t > GOODS - 0.1) { fardo(300, 160, '#3a4a8a'); fardo(312, 160, '#8a3a3a'); fardo(306, 151, '#3a6a5a'); }
  const rp = chibi(CS.campesinoCS, PX, 160, t, { dir: -1, anda: pv > 0 && pv < 1, sostiene: t < GOODS - 0.1 ? true : undefined, sonrisa: t > GOODS });
  if (t < GOODS - 0.1) { const [mx, my] = rp.mano; fardo(rd(mx) - 2, rd(my) + 3, '#3a6a5a'); }
  // el comerciante: el lingote, y luego el catalejo que saca del cesto y da al pirata
  const pasa1 = tramo(t, TELESCOPE - 0.15, TELESCOPE + 0.15), pasa2 = tramo(t, TELESCOPE + 0.4, TELESCOPE + 0.6);
  const conCat = t > GOODS + 0.25;
  const rc = chibi(CS.mercaderCantonCS, 179, 160, t, { dir: conCat ? -1 : 1, sostiene: lv < 1 || (conCat && pasa1 < 1) ? true : undefined, sonrisa: t > SILVER + 0.4, habla: t > P8 + 0.2 && t < SILVER - 0.4 && Math.sin(t * 9) > 0 });
  if (lv < 1) { const [mx, my] = rc.mano, ex = rd(lerp(mx + 1, 222, lv)), ey = rd(lerp(my, 124, lv) - Math.sin(lv * Math.PI) * 8);
    R.rect(ex - 3, ey - 2, ex + 3, ey + 1, K); R.rect(ex - 2, ey - 1, ex + 2, ey, hex('#d8dce4')); R.pset(ex - 1, ey - 1, hex('#ffffff')); }
  // el pirata, que recibe el catalejo y luego se agacha a mirar por la punta
  const mira = t > TELESCOPE + 0.7;
  const rpi = chibi(CS.pirataCS, 152, 160, t, { dir: pasa2 < 1 ? 1 : -1, sostiene: pasa1 > 0 && pasa2 < 1 ? true : undefined, sonrisa: mira, habla: t > SILVER && t < GOODS && Math.sin(t * 8) > 0 });
  // Atom, que lo recibe y se lo lleva al ojo
  const ra = atom(132, 160, t, { dir: 1, pose: pasa2 > 0 ? 'sostiene' : t > SILVER && t < GOODS ? 'senala' : 'quieto', cara: t > TELESCOPE + 0.85 ? 'sorpresa' : 'normal' });
  // el catalejo de mano en mano
  let cx, cy, an = 0;
  if (!conCat) cx = null;
  else if (pasa1 <= 0) { [cx, cy] = rc.mano; an = -0.3; }
  else if (pasa1 < 1) { cx = lerp(rc.mano[0], rpi.mano[0], pasa1); cy = lerp(rc.mano[1], rpi.mano[1], pasa1) - Math.sin(pasa1 * Math.PI) * 5; }
  else if (pasa2 <= 0) { [cx, cy] = rpi.mano; an = 0.2; }
  else if (pasa2 < 1) { cx = lerp(rpi.mano[0], ra.mano[0] + 12, pasa2); cy = lerp(rpi.mano[1], ra.mano[1], pasa2); }
  else { cx = ra.mano[0] + 9; cy = ra.mano[1] - 3; an = 0.12; }
  if (cx != null) T.c_gagCS(R, rd(cx), rd(cy), t, { tipo: 'catalejo', angulo: an, extiende: pasa2 >= 1 ? 1 : 0.4 });
  T.cantonDelante(R, t, { encuadre: 'puerto', camara: 'cerca', hora: 'dia' });
  // lo que ve Atom: el círculo del catalejo con la ceja enorme del pirata, que sube y baja
  const ve = tramo(t, TELESCOPE + 0.8, TELESCOPE + 0.95);
  if (ve > 0) { const CX = 196, CY = 76, RR = rd(30 * ease(ve)), PI = hex('#e8b48a'), PS = hex('#c88a64'), CE = hex('#1c1424');
    R.disco(CX, CY, RR + 3, K); R.disco(CX, CY, RR + 2, hex('#c8a040')); R.disco(CX, CY, RR, PI);
    R.recorte([CX - RR, CY - RR, CX + RR, CY + RR]);
    const sube = Math.sin(t * 9) > 0.2 ? 3 : 0, parp = (t * 1.7) % 1 < 0.12;
    for (let x = -RR; x <= RR; x++) for (let y = -RR; y <= RR; y++) { if (x * x + y * y > RR * RR) continue; const X = CX + x, Y = CY + y;
      const ceja = Math.abs(y + 12 + sube + x * x * 0.006) < 5 - Math.abs(x) * 0.08 && x > -26 && x < 24; const ojo = (x * x) / 260 + ((y - 6) * (y - 6)) / (parp ? 4 : 40) < 1;
      if (ceja) R.pset(X, Y, (x + y * 3) % 4 === 0 ? hex('#3a2a3a') : CE); else if (ojo) { const d = Math.hypot(x - 2, y - 6); R.pset(X, Y, parp ? PS : d < 5 ? K : d < 9 ? hex('#5a3a22') : hex('#f4f0e8')); if (!parp && x === 0 && y === 3) R.pset(X, Y, hex('#ffffff')); }
      else if (y > 14 || (x + y) % 7 === 0 && dith(X, Y) < 0.3) R.pset(X, Y, PS); }
    R.recorte(null);
    for (let k = 0; k < 360; k += 6) { const a = k * Math.PI / 180; R.pset(rd(CX + Math.cos(a) * (RR + 1)), rd(CY + Math.sin(a) * (RR + 1)), hex('#f0d070')); } }
};

// ── 9 · de vuelta en la cubierta del Marquis: salta la borda, lo celebran y escribe en su cuaderno ───────────────────
const p9 = (t) => {
  T.barcoIngles(R, t, { encuadre: 'fondeado', camara: 'cerca' });
  const sube = tramo(t, P9 + 0.05, HOME - 0.35), salta = ease(tramo(t, HOME - 0.35, HOME + 0.05)), GX = 120;
  // los dos marineros que lo esperan y lo celebran en «home»
  const fiesta = t > HOME && t < HOME + 1.1, mira = t > TELL;
  chibi(CS.marineroBritCS, 82, 152, t, { dir: 1, brazos: fiesta, salto: fiesta ? rd(Math.abs(Math.sin((t - HOME) * 9)) * 3) : 0, sonrisa: t > HOME - 0.4, sorpresa: t > REALLY && t < REALLY + 0.6, dedo: t > REALLY + 0.7 });
  chibi(CS.marineroBrit2CS, 160, 151, t, { dir: -1, brazos: fiesta, sonrisa: t > HOME - 0.4, habla: mira && t < REALLY && Math.sin(t * 7) > 0.3, sorpresa: t > REALLY && t < REALLY + 0.6 });
  // Glasspoole: asoma por la borda, salta a cubierta, escribe y enseña el dibujo
  const escribe = t > TELL - 0.1, ensena = t > REALLY - 0.1;
  if (salta <= 0) { R.recorte([0, 0, 319, 119]); R.actor(CS.glasspooleCS, GX, rd(lerp(150, 120, ease(sube))), t, { dir: 1, sostiene: [GX + 14, 118], sonrisa: true }); R.recorte(null); }
  else { const x = lerp(GX, 122, salta), s = salta < 1 ? lerp(120, 150, salta) - Math.sin(salta * Math.PI) * 10 : 150;
    const r = chibi(CS.glasspooleCS, x, s, t, { dir: escribe && !ensena ? -1 : 1, sostiene: escribe ? (ensena ? [rd(x) + 18, 124] : true) : undefined, sonrisa: salta >= 1, habla: ensena && Math.sin(t * 8) > 0 });
    if (escribe) { const [mx, my] = r.mano, bx = rd(mx) - (ensena ? 6 : 8), by = rd(my) - (ensena ? 10 : 6);
      R.rect(bx - 1, by - 1, bx + 13, by + 10, K); R.rect(bx, by, bx + 12, by + 9, hex('#f2ead4')); R.linea(bx + 6, by, bx + 6, by + 9, hex('#a08a6a'));
      // los renglones que se van escribiendo (trazos, sin letras)
      const w = tramo(t, TELL, REALLY - 0.2) * 20; for (let j = 0; j < 4; j++) { const l = Math.min(5, Math.max(0, w - j * 5)); if (l > 0) R.linea(bx + 1, by + 2 + j * 2, bx + rd(l), by + 2 + j * 2, hex('#2a3a5a')); }
      // el dibujo del junco de vela roja en la otra hoja
      if (t > TELL + 1.2) { R.linea(bx + 7, by + 7, bx + 11, by + 7, hex('#3a2a1a')); R.poligono([[bx + 8, by + 2], [bx + 11, by + 3], [bx + 10, by + 6], [bx + 8, by + 6]], hex('#c8302a')); R.linea(bx + 8, by + 2, bx + 8, by + 7, hex('#3a2a1a')); }
      if (!ensena) { const q = (t * 3) % 1; R.linea(bx + rd(Math.min(5, w % 6)) + 1, by + 7, bx + rd(Math.min(5, w % 6)) + 3, by + 3 + rd(q * 2), hex('#c8a46a')); } } }
  // en cubierta: el baúl de marino de Glasspoole, un balde con su lampazo y un rollo de cabo
  { const bx = 196, by = 172; R.rect(bx - 1, by - 13, bx + 25, by, K); R.rect(bx, by - 12, bx + 24, by - 1, hex('#6a4a2a')); R.rect(bx, by - 12, bx + 24, by - 10, hex('#8a6438')); R.rect(bx, by - 2, bx + 24, by - 1, hex('#4a3018'));
    for (const x of [bx + 3, bx + 21]) R.rect(x - 1, by - 12, x, by - 1, hex('#3a3a3a')); R.rect(bx + 11, by - 8, bx + 13, by - 6, hex('#d8b040')); sombra(bx + 12, by + 1, 13, 0.3); }
  { const x = 50, y = 170; sombra(x, y + 1, 6, 0.3); R.rect(x - 5, y - 9, x + 5, y, K); R.rect(x - 4, y - 8, x + 4, y - 1, hex('#8a5a32')); R.rect(x - 4, y - 6, x + 4, y - 6, hex('#3a3a3a')); R.rect(x - 4, y - 3, x + 4, y - 3, hex('#3a3a3a'));
    R.linea(x + 2, y - 8, x + 9, y - 30, hex('#c8a46a')); R.linea(x + 3, y - 8, x + 10, y - 30, hex('#8a6a3a')); for (let i = -2; i <= 3; i++) R.linea(x + 9, y - 30, x + 9 + i, y - 36, hex('#d8d0b8')); }
  { const x = 268, y = 168; for (let r = 7; r >= 1; r -= 2) { R.disco(x, y, r, K); R.disco(x, y, r - 0.6, r % 4 === 3 ? hex('#c8a46a') : hex('#a8844a')); } }
  T.barcoInglesDelante(R, t, { encuadre: 'fondeado', camara: 'cerca' });
};

const efectos = [
  [OFFICER + 0.3, 'pasos'], [GLASS + 0.3, 'golpecito'],
  [P2 + 0.4, 'ola'], [MARQUIS, 'whoosh'],
  [PILOT, 'ola'], [SHIP + 0.1, 'campana'],
  [CAUGHT - 0.2, 'whoosh'], [CAUGHT + 0.35, 'golpecito'],
  [CHICKENS - 0.3, 'oca'], [DEMANDED - 0.3, 'pasos'], [RANSOM - 0.2, 'papel'],
  [WROTE, 'papel'], [TOGETHER + 0.2, 'lapiz'], [NOONE, 'whoosh'], [NOONE + 0.55, 'toc'],
  [P7 + 0.4, 'pop'], [ARRIVED + 0.2, 'ola'],
  [SILVER + 0.05, 'tic'], [GOODS, 'golpecito'], [TELESCOPE + 0.85, 'boing'],
  [HOME, 'palmada'], [TELL + 0.2, 'lapiz'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '1809', efectos, año: 1809 });
''')
