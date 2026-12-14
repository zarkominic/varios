E = {}
E['sj-gancho'] = ('Gancho', '''// SJ-GANCHO (frases 1–4), sin cartela. Trece planos, cada uno con su acción y su vida de fondo:
// 1. LA MINIATURA (pecio 'corte' general): arriba, cuatro barcas de hoy con sus banderitas (Colombia, España, el maletín
//    de la empresa y el aguayo andino) empiezan a tirar de sus cuerdas; en «shipwreck» las cuerdas se tensan de golpe, el
//    oro del fondo destella, saltan monedas y se levanta el sedimento; Atom, luciérnaga, llega junto al oro y en «who
//    really owns it?» mira a un lado y a otro, a las cuerdas; el robot torpedo barre el pecio con sus focos;
// 2. de noche, en el tope del trinquete (gavias cerca): un marinero avanza por el marchapié agarrado a la verga y en
//    «night» un fogonazo de abajo lo ilumina y se asusta; otro aferra la vela y le grita;
// 3. mirando abajo desde la verga de gavia (gavias general): los cañones retumban (los dos marineros se sacuden con cada
//    andanada) y en «fire» se enciende el resplandor entre cubiertas: uno señala abajo, el otro se tapa;
// 4. DE LEJOS (baru combate general, noche): el San José arde y en «sinks» se hunde; el resplandor baja y se apaga, el
//    anillo de espuma se cierra y quedan a la deriva una tabla y un barril; la flota, con sus faroles;
// 5. el palo trinquete flota con los siete, siluetas de lejos, bajo la luna: en «clinging» una ola lo cubre y lo suelta;
//    un farol se aleja por el horizonte y, en «waiting for dawn», uno levanta el brazo; una estrella fugaz;
// 6. el combés al atardecer con siete marineros que trabajan (la cabra, el atacador del cañón, la bala, el lampazo, la
//    adujas, el balde); Atom, luciérnaga, pasa por encima y los cuenta del 1 al 7 hasta «seven men»;
// 7. el castillo de proa al atardecer: en «1708» el marinero mayor toca la campana; en «Cartagena» otro señala la costa
//    de Barú con las torres de la ciudad; en «Colombia» asoma allí la banderita de hoy;
// 8. el mar en calma al amanecer, una gaviota se posa; en «Today» la cámara baja por el agua que se oscurece, con la
//    regla de la profundidad que pasa por 200, 400 y llega a 600 en «down», junto al cañón bajo el foco;
// 9. el pecio en el fondo: el charco de luz del robot va al oro en «gold coins», a los dos cañones en «bronze cannons» y a
//    la taza en «seabed»; un cangrejo cruza junto a la taza;
// 10. la superficie de cerca: en las cuatro barcas, cada parte se levanta y tira de su cuerda cuando la voz la nombra
//    («Colombia», «Spain», «company», «Bolivia»), con su golpe de agua, y las cuerdas se van tensando;
// 11. la mesa de las partes: Atom llega al centro del tablero y señala las banderitas y sus objetos («each for their own
//    reasons»); en «checked» se encoge de hombros y salta el «?»;
// 12. la sala del arbitraje: el abogado de la empresa sopla el polvo del pliego («old») y señala el montón dos veces
//    («estimate», «repeating»); la abogada de Colombia niega con la cabeza; las tres sillas, de espaldas;
// 13. la mesa en fuga: la moneda de oro gira alrededor de Atom como un electrón; en «question» salta el «?», en «gold»
//    las cuatro banderitas se inclinan hacia ella y en «belong to» Atom se la guarda: se vuelve su electrón dorado.''', r'''
const a = (f) => en('promesa', f), v = (f) => en('velas', f), d = (f) => en('verdad', f), r_ = (f) => en('reclaman', f);
const P2 = v(-0.0167), P3 = v(0.2089), P4 = v(0.4346), P5 = v(0.7501), P6 = d(-0.0096), P7 = d(0.2094), P8 = d(0.4711), P9 = d(0.7808), P10 = r_(-0.0104), P11 = r_(0.3215), P12 = r_(0.574), P13 = r_(0.7657);
const GOLPE = a(0.4633), QUIEN = a(0.8025), NOCHE = v(0.1709), CANONES = v(0.2133), TRUENA = v(0.2318), PIES = v(0.297), FUEGO = v(0.3558);
const HUNDE = v(0.557), OSCURA = v(0.7006), AGARRA = v(0.7604), SEIS = v(0.8463), ESPERA = v(0.9235);
const SIETE = d(0.0523), A1708 = d(0.2211), CARTAGENA = d(0.3076), COLOMBIA = d(0.408), HOY = d(0.6558), ABAJO = d(0.7733);
const ORO = d(0.83), BRONCE = d(0.8834), FONDO = d(0.972);
const NCOL = r_(0), NESP = r_(0.0419), NEMP = r_(0.1046), NBOL = r_(0.2346), CADA = r_(0.329), NADIE = r_(0.4281), COMPROBO = r_(0.4768);
const VIEJA = r_(0.5983), CALCULO = r_(0.6124), REPITE = r_(0.689), PREGUNTA = r_(0.8106), QUIEN2 = r_(0.8779), ORO2 = r_(0.9359), GUARDA = r_(0.963);
const K = hex('#1c1222');
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mezcla = (c1, c2, f) => { const p = rgb(c1), q = rgb(c2); return (0xff000000 | (Math.round(p[2] + (q[2] - p[2]) * f) << 16) | (Math.round(p[1] + (q[1] - p[1]) * f) << 8) | Math.round(p[0] + (q[0] - p[0]) * f)) >>> 0; };
const osc = (x, y, f, c2 = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y); if (c) R.pset(x, y, mezcla(c, c2, f)); };
const luma = (c) => { const [r, g, b] = rgb(c); return 0.3 * r + 0.59 * g + 0.11 * b; };
// la sombra de contacto bajo los pies de un chibi (x = su borde izquierdo, como R.actor)
const sombra = (x, suelo, w = 13, f = 0.42) => { const cx = Math.round(x) + 7, m = Math.floor(w / 2); for (let i = -m; i <= m; i++) { osc(cx + i, suelo, f); if (Math.abs(i) < m - 1) osc(cx + i, suelo + 1, f * 0.55); } };
const actor = (def, x, suelo, t, o = {}) => { if (!o.sinSombra) sombra(x, suelo); return R.actor(def, Math.round(x), Math.round(suelo), t, o); };
const parp = (t, v0 = 7) => Math.sin(t * v0) > 0;
const suave = (u) => u * u * (3 - 2 * u);
const entre = (t, t0, t1) => t >= t0 && t < t1;
// un destello de cuatro puntas (el oro, la chispa)
const chispa = (x, y, n, c = hex('#fff4c0')) => { x = Math.round(x); y = Math.round(y); R.pset(x, y, hex('#ffffff')); for (let i = 1; i <= n; i++) { const cc = i === n ? mezcla(c, K, 0.2) : c; R.pset(x + i, y, cc); R.pset(x - i, y, cc); R.pset(x, y + i, cc); R.pset(x, y - i, cc); } };
// una moneda de oro diminuta, vista de canto o de cara (f 0–1 su giro)
const monedita = (x, y, f) => { x = Math.round(x); y = Math.round(y); const w = Math.round(Math.abs(Math.cos(f * Math.PI)) * 2); R.rect(x - w, y - 1, x + w, y + 1, hex('#e0b440')); R.pset(x - w, y - 1, hex('#f8e08a')); R.pset(x + w, y + 1, hex('#a8822a')); };
// una nube de sedimento que se abre (u 0–1)
const polvo = (cx, cy, u, col, r0 = 3, r1 = 14) => { if (u <= 0 || u >= 1) return; const rr = r0 + (r1 - r0) * Math.sqrt(u), al = (1 - u) * 0.85;
  for (let j = -rr; j <= rr * 0.6; j++) for (let i = -rr; i <= rr; i++) { const q = Math.hypot(i, j * 1.5) / rr; if (q < 1 && bay(cx + i, cy + j) < al * (1 - q * q)) osc(cx + i, cy + j - u * 4, 0.55, col); } };

// la esquina de Atom en calma: los listones o el papel de detrás se funden con su color medio alrededor de (cx, cy)
const calma = (cx, cy, f) => { let r = 0, g = 0, b = 0, n = 0; for (let y = cy - 20; y <= cy + 20; y++) for (let x = cx - 20; x <= cx + 20; x++) { const c = R.pget(x, y); r += c & 255; g += (c >>> 8) & 255; b += (c >>> 16) & 255; n++; }
  const m = (0xff000000 | (Math.round(b / n) << 16) | (Math.round(g / n) << 8) | Math.round(r / n)) >>> 0;
  for (let y = Math.max(0, cy - 30); y <= cy + 30; y++) for (let x = cx - 30; x <= Math.min(319, cx + 30); x++) { const q = Math.min(1, Math.max(0, (30 - Math.hypot(x - cx, y - cy)) / 10)); if (q > 0) R.pset(x, y, mezcla(R.pget(x, y), m, f * q)); } };

// ── 1 · LA MINIATURA: cuatro barcas tiran de un pecio a 600 m ───────────────────────────────────────────────────────────
const p1 = (t) => {
  const tira = Math.min(1, 0.15 + 0.85 * tramo(t, 0.5, GOLPE) ** 2), fl = t > GOLPE ? Math.max(0, 1 - (t - GOLPE) / 1.2) : 0;
  const luces = [[178, 166, 16 + 16 * fl, 0.5 + 0.9 * fl], [222, 156, 10 + 10 * fl, 0.4 + 0.6 * fl]];
  const r = T.pecio(R, t, { encuadre: 'corte', camara: 'general', robot: 'torpedo', tiran: tira, luces });
  // en «shipwreck» el sedimento se levanta donde tiran las cuerdas y saltan monedas del montón grande
  for (const [k, [cx, cy]] of (r.cuerdas ?? []).entries()) polvo(cx, cy, tramo(t, GOLPE + k * 0.06, GOLPE + 1.6 + k * 0.06), hex('#8a94a0'), 3, 12);
  for (let k = 0; k < 6; k++) { const u = tramo(t, GOLPE + k * 0.07, GOLPE + 1.0 + k * 0.07); if (u <= 0 || u >= 1) continue;
    const x = 178 + (k - 2.5) * 5 * u * 2, y = 166 - Math.sin(u * Math.PI) * (14 + (k % 3) * 5); monedita(x, y, u * 3 + k); if (k % 2 === 0 && u < 0.5) chispa(x, y - 2, 2); }
  if (fl > 0.3) chispa(178, 162, Math.round(2 + fl * 5));
  // Atom llega junto al oro; en «who really owns it?» mira a una barca y a otra
  const u = suave(tramo(t, 0.4, 2.0)), ax = lerp(300, 204, u), ay = lerp(116, 128, u) + Math.sin(t * 2.2) * 2;
  const mira = t > QUIEN - 0.1 ? (Math.floor((t - QUIEN + 0.1) / 0.4) % 2 ? 1 : -1) : -1;
  T.AT.luciernaga(R, ax, ay, t, { dir: mira, brillo: 0.85, cara: entre(t, GOLPE, GOLPE + 1.1) ? 'sorpresa' : t > QUIEN ? 'normal' : 'sonrisa' });
  T.pecioDelante(R, t, { encuadre: 'corte', camara: 'general' });
};

// ── 2 · de noche, en el tope del trinquete ─────────────────────────────────────────────────────────────────────────────
const p2 = (t) => {
  T.galeon(R, t, { encuadre: 'gavias', camara: 'cerca', luz: 'noche', fogonazos: 0.5 + 0.5 * tramo(t, P2 + 0.5, NOCHE) });
  // el de delante avanza por el marchapié agarrado a la verga; en «night» un fogonazo lo enciende desde abajo y se asusta
  const u = suave(tramo(t, P2 + 0.3, NOCHE - 0.3)), x = Math.round(lerp(82, 118, u)), susto = t > NOCHE - 0.15;
  actor(EL.marineroSJ, x, 120, t, { dir: susto ? -1 : 1, anda: u > 0 && u < 1, sostiene: [x + (susto ? 1 : 13), 110], sorpresa: susto, sinSombra: true });
  // el de la derecha aferra la vela, le grita y le hace señas
  const x2 = 152; actor(EL.marinero2SJ, x2, 120, t, { dir: -1, sostiene: entre(t, v(0.06), v(0.14)) ? null : [x2 - 1, 110], dedo: entre(t, v(0.06), v(0.14)), habla: entre(t, v(0.06), v(0.15)) && parp(t), sinSombra: true });
  // el resplandor de abajo en sus piernas cuando dispara una porta
  const fog = (Math.sin(t * 5.3) > 0.93) || entre(t, NOCHE - 0.15, NOCHE + 0.25);
  if (fog) for (const xx of [x, x2]) for (let j = 0; j < 10; j++) for (let i = 2; i < 13; i++) if (bay(xx + i, 110 + j) < 0.35 + j * 0.03) osc(xx + i, 110 + j, 0.35, hex('#ffb040'));
};

// ── 3 · mirando abajo desde la verga de gavia: los cañones y el fuego ──────────────────────────────────────────────────
const p3 = (t) => {
  const fuego = tramo(t, FUEGO - 0.1, FUEGO + 1.2), o = { encuadre: 'gavias', camara: 'general', luz: 'noche', fogonazos: 1, fuego };
  T.galeon(R, t, o);
  const sacude = [CANONES, TRUENA + 0.25, PIES].some((c) => entre(t, c, c + 0.18));
  const ve = t > FUEGO;
  actor(EL.marineroSJ, 128, 96, t, { dir: 1, salto: sacude ? 2 : 0, sorpresa: ve || sacude, dedo: ve && t < FUEGO + 1.3, sostiene: ve && t < FUEGO + 1.3 ? null : [138, 88], sinSombra: true });
  actor(EL.marinero2SJ, 158, 96, t, { dir: -1, salto: sacude ? 1 : 0, sorpresa: ve, brazos: entre(t, FUEGO + 0.3, FUEGO + 1.4), habla: t > FUEGO + 1.4 && parp(t), sinSombra: true });
  T.galeonDelante(R, t, o);
};

// ── 4 · DE LEJOS: el San José se hunde ─────────────────────────────────────────────────────────────────────────────────
const p4 = (t) => {
  const hunde = suave(tramo(t, v(0.47), OSCURA)), fuego = 0.75 + 0.25 * tramo(t, P4, P4 + 1.5);
  const r = T.baru(R, t, { encuadre: 'combate', camara: 'general', luz: 'noche', fuego, hunde, fogonazos: 1 - tramo(t, P4, HUNDE) });
  // lo que queda a la deriva: una tabla y un barril que cabecean donde estaba el barco
  const q = tramo(t, HUNDE + 0.6, HUNDE + 1.8); if (q > 0) { const [sx, sa] = r.sanJose ?? [150, 110];
    const bx = Math.round(sx - 10 + t * 0.6 - HUNDE * 0.6), by = sa + Math.round(Math.sin(t * 1.7)), cm = mezcla(hex('#3a2a1e'), hex('#141a36'), 1 - q * 0.7), cl = mezcla(hex('#8a7a5a'), hex('#141a36'), 1 - q * 0.6);
    R.rect(bx, by, bx + 7, by, cm); R.rect(bx + 1, by - 1, bx + 6, by - 1, cl);
    const ux = Math.round(sx + 9 - t * 0.4 + HUNDE * 0.4), uy = sa + Math.round(Math.sin(t * 1.3 + 1)); R.rect(ux, uy - 2, ux + 3, uy, cm); R.pset(ux + 1, uy - 2, cl); R.pset(ux + 2, uy - 1, cl); }
  T.baruDelante(R, t, { encuadre: 'combate', camara: 'general', luz: 'noche' });
};

// ── 5 · el palo trinquete con los siete, bajo la luna ──────────────────────────────────────────────────────────────────
const p5 = (t) => {
  T.baru(R, t, { encuadre: 'trinquete', camara: 'general', luz: 'noche', palo: 1 });
  // un farol se aleja por el horizonte (un barco de la flota que no los ve)
  { const x = Math.round(300 - (t - P5) * 5), y = 79; R.rect(x - 6, y - 1, x + 6, y, hex('#0a0e20')); R.linea(x - 1, y - 9, x - 1, y - 2, hex('#0a0e20')); R.linea(x + 3, y - 7, x + 3, y - 2, hex('#0a0e20'));
    R.pset(x + 6, y - 2, parp(t, 3) ? hex('#ffd070') : hex('#c89040')); osc(x + 6, y + 2, 0.4, hex('#ffd070')); osc(x + 6, y + 4, 0.25, hex('#ffd070')); }
  // el mastelero roto que asoma del palo, con el jirón de vela que flamea y los cabos que cuelgan al agua: es un palo, no
  // un bote; y el agua que lame el palo por encima
  { const pal = hex('#3a2a22'), palL = hex('#8a7a8a'), vela = hex('#9aa4c0'), velaS = hex('#6a7494');
    R.linea(181, 124, 197, 103, pal); R.linea(182, 124, 198, 103, pal); R.linea(183, 123, 198, 104, palL); R.rect(195, 103, 199, 104, pal);
    const fl = Math.sin(t * 5) * 2; R.poligono([[197, 105], [208 + fl, 108], [203 + fl * 0.6, 114], [196, 111]], vela); R.linea(196, 111, 203 + Math.round(fl * 0.6), 114, velaS); R.pset(208 + Math.round(fl), 108, velaS);
    R.linea(190, 112, 192, 124, hex('#4a4a5a')); R.linea(186, 117, 186, 124, hex('#4a4a5a'));
    // el palo va a flor de agua: las olas lo tapan a trozos (no es un casco) y les cubren el pecho a los siete
    for (let i = 110; i < 190; i++) { const ola = Math.sin(i * 0.23 + t * 1.6) + 0.5 * Math.sin(i * 0.61 - t * 2.3); if (ola > 0.35) for (let y = 122; y <= 126; y++) R.pset(i, y, R.pget(i, y + 13)); else if (ola > 0.1) R.pset(i, 122, hex('#9ab0d8')); }
    // el agua que rompe contra el palo y contra los siete: salpicaduras que saltan y caen entre ellos (van en el agua)
    for (let k = 0; k < 9; k++) { const u = (t * 1.3 + k * 0.37) % 1, sx = 118 + ((k * 23) % 66), sy = 123 - Math.round(Math.sin(u * Math.PI) * (2 + (k % 3))); if (u < 0.7) { R.pset(sx, sy, hex('#dce8fc')); if (u < 0.35) R.pset(sx + 1, sy + 1, hex('#9ab0d8')); } }
    for (let i = 110; i < 188; i++) if (Math.sin(i * 0.7 + t * 3) > 0.55) R.pset(i, 124 + (Math.sin(i * 0.3 + t * 2) > 0 ? 0 : 1), hex('#b8c8e8')); }
  // en «clinging» una ola cubre el palo y lo suelta
  { const u = tramo(t, AGARRA, AGARRA + 1.6); if (u > 0 && u < 1) { const cx = Math.round(230 - u * 150), alto = Math.sin(u * Math.PI);
    for (let i = -24; i <= 24; i++) { const q = 1 - (i / 24) ** 2, yy = 124 - Math.round(q * 6 * alto); for (let j = 0; j <= Math.round(q * 6 * alto); j++) if (bay(cx + i, yy + j) < (j === 0 ? 0.95 : 0.45 - j * 0.05)) R.pset(cx + i, yy + j, j === 0 ? hex('#e8f0fc') : hex('#9ab0d8')); } } }
  // en «waiting for dawn» el de la derecha saca el brazo y lo agita hacia el farol que se va
  if (t > ESPERA - 0.2 && t < ESPERA + 1.6) { const sube = Math.sin((t - ESPERA) * 9) > 0 ? 1 : 0; R.linea(173, 117, 175, 113 - sube, hex('#c8966a')); R.pset(175, 112 - sube, hex('#e0b088')); }
  // una estrella fugaz lejos, por la derecha
  { const u = tramo(t, P5 + 1.4, P5 + 2.0); if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const x = Math.round(262 - u * 40 + k * 2), y = Math.round(48 + u * 10 - k * 0.5); osc(x, y, 0.8 - k * 0.12, hex('#ffffff')); } }
  T.baruDelante(R, t, { encuadre: 'trinquete', camara: 'general', luz: 'noche' });
};

// ── 6 · el combés al atardecer: siete hombres, y Atom los cuenta ───────────────────────────────────────────────────────
const SIETE_X = [[34, 162], [66, 168], [96, 145], [128, 141], [156, 141], [186, 164], [212, 158]];
const p6 = (t) => {
  const o = { encuadre: 'cubierta', camara: 'general', luz: 'atardecer' };
  T.galeon(R, t, o);
  // fila de atrás, junto a la borda: la cabra, el atacador del cañón, el que trae la bala
  const [x3, s3] = SIETE_X[2]; actor(EL.naufragoSJ, x3, s3, t, { dir: 1, sostiene: [x3 + 16, s3 - 8 + Math.round(Math.sin(t * 2) * 1)] });
  R.rect(x3 + 15, s3 - 10, x3 + 18, s3 - 7, hex('#c8a848')); R.pset(x3 + 16, s3 - 11, hex('#e8c868'));   // el puñado de paja para la cabra
  const [x4, s4] = SIETE_X[3], ata = Math.sin(t * 3.4) * 0.5 + 0.5, hx = x4 + 13 + Math.round(ata * 3);
  actor(EL.marinero2SJ, x4, s4, t, { dir: 1, sostiene: [hx, s4 - 10] });
  R.linea(hx, s4 - 10, hx + 14, s4 - 18, hex('#6a4a2e')); R.linea(hx, s4 - 11, hx + 14, s4 - 19, hex('#9a7048')); R.rect(hx + 14, s4 - 21, hx + 16, s4 - 18, hex('#5a3a24'));   // el atacador entra en la porta
  const ub = suave(tramo(t, P6 + 0.2, P6 + 1.6)), [x5f, s5] = SIETE_X[4], x5 = Math.round(lerp(x5f + 26, x5f, ub));
  const m5 = actor(EL.naufrago2SJ, x5, s5, t, { dir: -1, anda: ub > 0 && ub < 1, sostiene: true });
  if (m5?.mano) { const [mx, my] = m5.mano; R.disco(Math.round(mx), Math.round(my) - 2, 2, hex('#2a2a32')); R.pset(Math.round(mx) - 1, Math.round(my) - 3, hex('#6a6a78')); }
  // fila de delante: el que aduja un cabo, el del balde, el del lampazo, el que hala
  const [x1, s1] = SIETE_X[0]; actor(EL.marinero3SJ, x1, s1, t, { dir: 1, sostiene: [x1 + 12, s1 - 9 - Math.round((Math.sin(t * 2.6) * 0.5 + 0.5) * 4)] });
  for (let k = 0; k < 3; k++) { const rr = 6 - k; for (let i = -rr; i <= rr; i++) R.pset(x1 + 20 + i, s1 - 1 - k, k % 2 ? hex('#8a7048') : hex('#b89a68')); }
  const [x2, s2] = SIETE_X[1], ub2 = tramo(t, P6 + 1.2, P6 + 2.6), x2b = Math.round(lerp(x2 - 18, x2, ub2));
  const m2 = actor(EL.calafateSJ, x2b, s2, t, { dir: 1, anda: ub2 > 0 && ub2 < 1, sostiene: true });
  if (m2?.mano) { const [mx, my] = m2.mano.map(Math.round); R.rect(mx - 3, my + 1, mx + 3, my + 6, K); R.rect(mx - 2, my + 1, mx + 2, my + 5, hex('#8a5a30')); R.rect(mx - 2, my + 3, mx + 2, my + 3, hex('#5a3a20')); R.linea(mx - 3, my + 1, mx, my - 2, K); R.linea(mx + 3, my + 1, mx, my - 2, K); }
  const [x6, s6] = SIETE_X[5], fr = Math.sin(t * 2.2) * 4, h6 = actor(EL.vigiaSJ, x6, s6, t, { dir: -1, sostiene: [x6 - 2 + fr, s6 - 6] });
  if (h6?.mano) { const [mx, my] = h6.mano.map(Math.round); R.linea(mx, my, mx - 6, s6, hex('#6a4a2e')); for (let i = -3; i <= 3; i++) R.linea(mx - 6 + i, s6, mx - 7 + i * 1.3, s6 + 2, hex('#d8ccb0')); }
  const [x7, s7] = SIETE_X[6]; actor(EL.marineroSJ, x7, s7, t, { dir: -1, sostiene: [x7 + 2, s7 - 16 + Math.round((Math.sin(t * 3) * 0.5 + 0.5) * 6)] });
  R.linea(x7 + 2, 40, x7 + 2, s7 - 10, hex('#8a7a5a'));   // el cabo que baja de la verga
  T.galeonDelante(R, t, o);
  // Atom, luciérnaga, pasa por encima y los cuenta del 1 al 7 (el 7 en «seven»)
  const t0 = P6 + 0.15, dt = (SIETE - t0) / 6.4, ua = tramo(t, P6, SIETE + 0.5), ax = lerp(14, 236, ua);
  T.AT.luciernaga(R, ax, 96 + Math.sin(t * 3) * 3, t, { dir: 1, brillo: 0.8, cara: t > SIETE ? 'sonrisa' : 'normal' });
  for (let k = 0; k < 7; k++) { const tk = t0 + dt * (k + 0.4); if (t < tk) continue; const [x, s] = SIETE_X[k], apaga = tramo(t, P7 - 0.9, P7 - 0.3); if (apaga >= 1) break;
    const pop = Math.min(1, (t - tk) / 0.12), yy = s - 31 - Math.round(pop * 3), brilla = t > d(0.064) && t < d(0.064) + 0.5;
    R.numero(String(k + 1), x + 9, yy, { tam: 8, contorno: true, color: brilla ? hex('#fff4c0') : hex('#f8d048') }); }
};

// ── 7 · el castillo de proa: la campana de 1708 y la costa de Cartagena ────────────────────────────────────────────────
const p7 = (t) => {
  const o = { encuadre: 'cubierta', camara: 'cerca', luz: 'atardecer' };
  const r = T.galeon(R, t, o), h = r.horizonte ?? 100;
  // la costa de Barú y, a lo lejos, las torres de Cartagena, sobre el horizonte (solo donde se ve el cielo)
  const costa = (x, y, c) => { if (x < 0 || x > 319) return; const p = R.pget(x, y); if (luma(p) > 110) R.pset(x, y, c); };
  const tierra = hex('#5e4a66'), tierraL = hex('#9a6a7a'), tierraS = hex('#3e3048'), muro = hex('#7a5e6e'), muroL = hex('#c08a7a');
  // la isla de Barú: lomas bajas con su selva, la playa clara y las palmeras
  for (let x = 184; x < 320; x++) { const alto = Math.round(3 + 3 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19 + 1) + (x > 270 ? 3 : 0));
    for (let y = h - alto; y < h; y++) costa(x, y, y === h - alto ? tierraL : y === h - 1 ? hex('#d8a88a') : bay(x, y) < 0.3 ? tierraS : tierra); }
  // Cartagena en la bruma, sobre su loma: las casas con alguna ventana ya encendida, dos torres de iglesia y la cúpula
  for (let x = 216; x < 266; x++) { const loma = Math.round(4 + 4 * Math.sin((x - 216) / 50 * Math.PI)), casa = loma + [2, 4, 3, 5, 2, 3, 4, 2][Math.floor(x / 5) % 8];
    for (let y = h - casa; y < h - 1; y++) costa(x, y, y === h - casa ? muroL : x % 5 === 0 ? tierra : muro); if (x % 5 === 2 && Math.sin(x * 3.1) > -0.2) costa(x, h - casa + 2, hex('#ffd070')); }
  for (const [tx, th] of [[227, 17], [252, 15]]) for (let y = h - th; y < h - 6; y++) for (let i = 0; i < 3; i++) costa(tx + i, y, i === 0 || y === h - th ? muroL : muro);
  for (let j = 0; j < 4; j++) for (let i = -4 + j; i <= 4 - j; i++) costa(240 + i, h - 12 - j, j === 3 ? muroL : muro); costa(240, h - 16, muroL); costa(240, h - 17, muroL);
  for (const px of [192, 201, 278, 291, 304]) { for (let j = 0; j < 9; j++) costa(px + (j > 5 ? 1 : 0), h - 3 - j, tierraS); for (const [dx, dy] of [[-3, 2], [-2, 1], [-1, 0], [1, 0], [2, 1], [3, 2], [0, -1]]) costa(px + 1 + dx, h - 12 + dy, tierraS); }
  // en «Colombia» asoma la banderita de hoy en la costa
  const sube = suave(tramo(t, COLOMBIA - 0.05, COLOMBIA + 0.45)); if (sube > 0) { const fy = h - 8 + Math.round((1 - sube) * 10); T.c_banderita(R, 286, fy, t, { parte: 'colombia', escala: 1.1 }); if (t < COLOMBIA + 0.8) chispa(286, fy - 18, 3); }
  // el marinero mayor, junto al campanario, da la vuelta a la ampolleta (el reloj de arena de a bordo) en «1708»
  const gira = suave(tramo(t, A1708 - 0.3, A1708 + 0.2)), alza = Math.round(Math.sin(gira * Math.PI) * 5);
  const am = actor(EL.marinero3SJ, 104, 156, t, { dir: 1, sostiene: [121, 140 - alza], sonrisa: t > A1708 + 0.4 && t < CARTAGENA, habla: entre(t, A1708 + 0.4, A1708 + 1.4) && parp(t) });
  { const [mx, my] = (am?.mano ?? [121, 140]).map(Math.round), an = gira * Math.PI, cx = mx + 1, cy = my - 6, vid = hex('#d8eef4'), are = hex('#e8b850'), mad = hex('#6a4a2e');
    const P = (dx, dy) => [Math.round(cx + dx * Math.cos(an) - dy * Math.sin(an)), Math.round(cy + dx * Math.sin(an) + dy * Math.cos(an))];
    for (let j = -5; j <= 5; j++) { const w = Math.round(1 + Math.abs(j) * 0.5); for (let i = -w; i <= w; i++) { const [px, py] = P(i, j); const arriba = gira < 0.5 ? j < 0 : j > 0, lleno = (gira < 0.5 ? (j > 1) : (j < -1 && t < A1708 + 3)) || Math.abs(j) < 1; R.pset(px, py, Math.abs(j) === 5 ? mad : lleno && !arriba ? are : (j === 0 ? are : vid)); } }
    for (const dx of [-3, 3]) for (let j = -5; j <= 5; j++) { const [px, py] = P(dx, j); R.pset(px, py, mad); }
    if (gira >= 1) for (let j = 1; j < 4; j++) if ((Math.floor(t * 12) + j) % 2) R.pset(cx, cy + j, are); }
  // el grumete llega con la aduja al hombro y mira hacia donde señala el otro
  const ug = suave(tramo(t, P7 + 0.2, CARTAGENA - 0.2)), xg = Math.round(lerp(126, 146, ug));
  actor(EL.naufragoSJ, xg, 158, t, { dir: 1, anda: ug > 0 && ug < 1, sorpresa: entre(t, COLOMBIA, COLOMBIA + 0.8) });
  // en «Cartagena» el de proa señala la costa
  actor(EL.marineroSJ, 176, 154, t, { dir: 1, dedo: t > CARTAGENA - 0.1, habla: entre(t, CARTAGENA, CARTAGENA + 1.2) && parp(t), sonrisa: t > COLOMBIA });
  T.galeonDelante(R, t, o);
};

// ── 8 · el mar en calma al amanecer y la bajada al pecio ───────────────────────────────────────────────────────────────
const p8 = (t) => {
  const b = 0.1 * tramo(t, P8 + 1.6, HOY) ** 2 + 0.9 * suave(tramo(t, HOY, ABAJO)), r = T.pecio(R, t, { encuadre: 'corte', camara: 'bajada', bajada: b });
  const ag = r.agua ?? 80 - 540 * b;
  // una gaviota baja y se posa en el agua en calma (mientras se ve la superficie)
  if (ag > -10) { const u = suave(tramo(t, P8 + 0.2, P8 + 1.8)), gx = Math.round(lerp(250, 206, u)), gy = Math.round(lerp(40, ag - 2, u)), al = u < 1 ? (Math.sin(t * 14) > 0 ? -1 : 1) : 0;
    R.rect(gx - 2, gy - 1, gx + 2, gy, hex('#f4f4f0')); R.pset(gx - 3, gy, hex('#8a8a92')); R.pset(gx + 3, gy - 2, hex('#f4f4f0')); R.pset(gx + 4, gy - 2, hex('#f0b030'));
    R.linea(gx - 1, gy - 1, gx - 4, gy - 3 + al * 2, hex('#c8ccd4')); R.linea(gx + 1, gy - 1, gx + 3, gy - 3 + al * 2, hex('#c8ccd4'));
    if (u >= 1) for (let i = -5; i <= 5; i++) if ((i + Math.floor(t * 4)) % 3) osc(gx + i, gy + 2, 0.3, hex('#ffffff')); }
  // la regla de la profundidad a la izquierda: pasa por 200 y 400 y llega a 600 en «down»
  const yD = (m) => Math.round(80 + (m / 600) * 570 - 540 * b);
  for (let m = 50; m <= 600; m += 50) { const y = yD(m); if (y < 24 || y > 176) continue; const larga = m % 200 === 0;
    R.rect(4, y, larga ? 12 : 8, y, hex('#e8f0f4')); R.pset(4, y + 1, hex('#1a2a3a'));
    if (larga) R.numero(String(m), 15, y + 4, { tam: 8, color: m === 600 && t > ABAJO - 0.1 ? hex('#fff4c0') : hex('#e8f0f4') }); }
  { const y0 = Math.max(24, yD(0)), y1 = Math.min(176, yD(600)); for (let y = y0; y <= y1; y += 2) R.pset(4, y, hex('#c8d8e0')); }
};

// ── 9 · el pecio en el fondo: el foco del robot va al oro, a los cañones y a la taza ──────────────────────────────────
const p9 = (t) => {
  const paso = (t0, t1) => suave(tramo(t, t0, t1)), u1 = paso(ORO - 0.5, ORO + 0.1), u2 = paso(BRONCE - 0.4, BRONCE + 0.2), u3 = paso(FONDO - 0.6, FONDO);
  const ruta = [[60, 120], [126, 166], [94, 156], [160, 172]];
  let [sx, sy] = ruta[0]; for (const [k, u] of [[1, u1], [2, u2], [3, u3]]) { sx = lerp(sx, ruta[k][0], u); sy = lerp(sy, ruta[k][1], u); }
  const luces = [[sx, sy, 28, 1.7]]; if (u2 > 0.5 && u3 < 1) luces.push([228, 162, 22 * Math.min(1, (u2 - 0.5) * 2) * (1 - u3 * 0.6), 1.5]);
  T.pecio(R, t, { encuadre: 'pecio', camara: 'general', luz: 'focos', robot: 'torpedo', luces });
  // los destellos del oro en «gold coins» y del bronce en «bronze cannons»
  if (entre(t, ORO, ORO + 0.8)) for (const [i, [x, y]] of [[126, 165], [186, 170], [120, 168]].entries()) if (Math.sin(t * 9 + i * 2) > 0.2) chispa(x, y - 2, 3);
  if (entre(t, BRONCE + 0.1, BRONCE + 0.9)) { chispa(80, 152, 3); chispa(242, 159, 3); }
  // un cangrejo cruza junto a la taza
  { const u = tramo(t, P9 + 1.5, P9 + 5.5), cx = Math.round(lerp(212, 176, u)), cy = 176 + (Math.floor(t * 8) % 2); const cr = hex('#c8503a'), cS = hex('#7a2a22');
    R.rect(cx - 2, cy - 2, cx + 2, cy, cr); R.rect(cx - 2, cy, cx + 2, cy, cS); R.pset(cx - 3, cy + 1, cS); R.pset(cx + 3, cy + 1, cS); R.pset(cx - 4, cy - 3, cr); R.pset(cx + 4, cy - 3, cr); R.pset(cx - 1, cy - 3, K); R.pset(cx + 1, cy - 3, K); }
  T.pecioDelante(R, t, { encuadre: 'pecio', camara: 'general', luz: 'focos' });
};

// ── 10 · la superficie de cerca: cada parte tira de su cuerda cuando la voz la nombra ──────────────────────────────────
const BARCAS = [[50, -1, 'colombia', NCOL, [EL.marinoSJ, EL.marino2SJ]], [125, -1, 'espana', NESP, [EL.diplomaticoSJ, null]], [195, 1, 'empresa', NEMP, [EL.abogadoSJ, EL.duenoSJ]], [262, 1, 'andino', NBOL, [EL.mallkuSJ, EL.mamaTallaSJ]]];
const p10 = (t) => {
  const n = BARCAS.reduce((s, b) => s + suave(tramo(t, b[3] - 0.1, b[3] + 0.6)), 0), tira = 0.1 + 0.9 * n / 4;
  T.pecio(R, t, { encuadre: 'corte', camara: 'cerca', tiran: tira });
  for (const [k, [bx, dd, band, tk, gente]] of BARCAS.entries()) {
    const x = bx + dd * tira * 5 + Math.sin(t * 0.8 + k) * 1.5, ag = 96 + Math.round(Math.sin(t * 1.2 + k * 1.7)), op = { epoca: 'hoy', bandera: band, dir: dd, cabecea: 0.3 + tira * 0.7, escala: 1.4 };
    const rb = T.c_bote(R, x, ag, t, { ...op, capa: 'casco' }), bc = rb.bancadas ?? [];
    const u = tramo(t, tk - 0.1, tk + 1.6), tirando = u > 0 && u < 1, alto = tirando ? Math.round(Math.min(1, Math.sin(u * Math.PI) * 1.6) * 11) : 0;
    // el que tira va a popa (se pone de pie de cara a la cuerda y hala); el otro, en la bancada de proa, lo jalea
    const popaX = (rb.popa ?? [x - dd * 40])[0], orden = bc.map((b, i) => [Math.abs(b[0] + 7 - popaX), i]).sort((p, q) => p[0] - q[0]);
    const ip = orden.length ? orden[0][1] : -1, iq = orden.length > 2 ? orden[orden.length - 2][1] : -1, haciaPopa = popaX > x ? 1 : -1;
    if (gente[1] && bc[iq]) R.actor(gente[1], bc[iq][0], bc[iq][1], t, { dir: haciaPopa, brazos: tirando && u > 0.35, sonrisa: t > tk + 0.6, habla: tirando && u < 0.35 && parp(t) });
    let mano = null;
    if (bc[ip]) { const [px, py] = bc[ip], hala = tirando ? Math.round((Math.sin(u * Math.PI * 6) * 0.5 + 0.5) * 5) : 0;
      const ra = R.actor(gente[0], px, py - alto, t, { dir: haciaPopa, sostiene: tirando ? [px + 7 + haciaPopa * (9 - hala), py - 6 - alto + hala] : null, enfado: tirando, sonrisa: t > tk + 1.5 }); if (tirando) mano = ra?.mano; }
    T.c_bote(R, x, ag, t, { ...op, capa: 'borda' });
    // la cuerda, de sus manos a la popa: hala a brazo
    if (mano && rb.popa) { const [hx, hy] = mano.map(Math.round), [qx, qy] = rb.popa.map(Math.round); R.linea(hx, hy, qx, qy, hex('#7a6a40')); R.linea(hx, hy - 1, qx, qy - 1, hex('#e0d090')); }
    if (tirando && u < 0.6) { const [qx, qy] = rb.popa ?? [x - dd * 40, ag - 10]; chispa(qx, qy - 22, 3); }
    // el golpe de agua en la popa cuando tira
    if (u > 0 && u < 0.7) { const sx = Math.round(x - dd * 42), w = u / 0.7; for (let i = 0; i < 10; i++) { const a0 = (i / 9 - 0.5) * 2.4, rr = 3 + w * 10; R.pset(Math.round(sx + Math.sin(a0) * rr), Math.round(ag - 2 - Math.cos(a0) * rr * 0.7 * (1 - w)), hex('#f4fbff')); } }
  }
};

// ── 11 · la mesa de las partes: «each for their own reasons» y el «?» ─────────────────────────────────────────────────
const p11 = (t) => {
  const mira = t < CADA + 0.2 ? 0 : t < CADA + 0.95 ? -1 : t < NADIE - 0.2 ? 1 : 0;
  const nod = (lado) => (mira === lado ? Math.sin(t * 9) * 0.25 : 0);
  const o = { encuadre: 'mesa', camara: 'general', objetos: true, banderas: { colombia: { inclina: nod(-1) }, espana: { inclina: nod(-1) }, empresa: { inclina: nod(1) }, andino: { inclina: nod(1) } } };
  T.partes(R, t, o);
  // Atom llega al centro, señala a un lado y a otro, y en «checked» se encoge de hombros
  const u = suave(tramo(t, P11 + 0.1, CADA + 0.1)), x = lerp(138, 160, u), encoge = t > NADIE;
  sombra(x - 7, 127, 11, 0.35);
  T.AT.atom(R, x, 127, t, { dir: mira || 1, pose: u > 0 && u < 1 ? 'camina' : mira ? 'senala' : encoge ? 'brazos' : 'quieto', cara: t > COMPROBO ? 'sorpresa' : 'normal', habla: 0 });
  T.partesDelante(R, t, o);
  // las razones de cada lado destellan cuando Atom las señala: la corona de flores y el ancla, el maletín y la veta
  if (mira === -1) { if (Math.sin(t * 10) > 0) chispa(84, 116, 3); if (Math.sin(t * 10 + 2) > 0) chispa(99, 119, 2); }
  if (mira === 1) { if (Math.sin(t * 10) > 0) chispa(239, 119, 3); if (Math.sin(t * 10 + 2) > 0) chispa(214, 104, 2); }
  if (t > COMPROBO - 0.05) { const pop = Math.min(1, (t - COMPROBO + 0.05) / 0.15), y = Math.round(80 - pop * 5 + Math.sin(t * 4) * 1); R.icono('?', Math.round(x) - 9, y, hex('#f8d048'), K, 3); }
};

// ── 12 · el arbitraje: el abogado señala dos veces el montón ──────────────────────────────────────────────────────────
const p12 = (t) => {
  const o = { encuadre: 'arbitraje', camara: 'general', monton: 1, despliega: 1, carpetas: 0.35 };
  T.tribunal(R, t, o);
  // detrás de las mesas asoman los de las partes: el socio de la empresa asiente, la abogada de Colombia niega
  const niega = t > REPITE ? (Math.floor((t - REPITE) / 0.3) % 2 ? 1 : -1) : -1;
  R.actor(EL.duenoSJ, 100, 144, t, { dir: 1, sonrisa: t > CALCULO, salto: t > CALCULO && Math.floor(t * 3) % 2 ? 1 : 0 });
  R.actor(EL.abogadaSJ, 174, 144, t, { dir: t > REPITE && t < REPITE + 1.3 ? niega : 1, enfado: t > REPITE, habla: t > REPITE + 1.3 && parp(t) });
  T.tribunalDelante(R, t, o);
  // el abogado de la empresa, junto al caballete, con su puntero: en «estimate» da en el montón y salta el polvo del
  // pliego viejo; en «keeps repeating», dos golpecitos más
  const toque = (t0) => { const u = tramo(t, t0 - 0.2, t0 + 0.35); return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
  const k = Math.max(toque(CALCULO), toque(REPITE), toque(REPITE + 0.55)), habla = (entre(t, P12 + 0.1, CALCULO - 0.3) || entre(t, CALCULO + 0.5, REPITE - 0.3)) && parp(t);
  const ab = actor(EL.abogadoSJ, 214, 160, t, { dir: 1, sostiene: [226, 143 - Math.round(k * 3)], habla, sonrisa: k > 0.3 });
  { const [mx, my] = (ab?.mano ?? [226, 143]).map(Math.round), px = Math.round(lerp(236, 246, k)), py = Math.round(lerp(124, 104, k));
    R.linea(mx, my + 1, px, py + 1, K); R.linea(mx, my - 1, px, py - 1, K); R.linea(mx, my, px, py, hex('#c89a5a')); R.rect(px - 1, py - 1, px + 1, py + 1, hex('#f4f4f8')); }
  // el polvo del pliego viejo, que salta al primer golpe
  calma(298, 24, 0.7);
  polvo(250, 96, tramo(t, CALCULO, CALCULO + 1.6), hex('#fff8e0'), 4, 24);
  polvo(232, 86, tramo(t, CALCULO + 0.15, CALCULO + 1.7), hex('#fff8e0'), 3, 16);
  if (k > 0.75) { chispa(252, 98, 5); chispa(236, 110, 3); chispa(268, 108, 3); }
};

// ── 13 · la moneda que gira alrededor de Atom, y Atom se la guarda ────────────────────────────────────────────────────
const p13 = (t) => {
  const hacia = suave(tramo(t, QUIEN2, ORO2)) * (1 - suave(tramo(t, GUARDA + 0.3, E.duracion - 0.1)));
  const o = { encuadre: 'mesa', camara: 'cerca', banderas: { colombia: { inclina: hacia }, espana: { inclina: 0.8 * hacia }, empresa: { inclina: -0.8 * hacia }, andino: { inclina: -hacia } } };
  T.partes(R, t, o);
  // la órbita: la moneda gira alrededor de Atom; en «belong to» se cierra hacia él y se vuelve su electrón dorado
  const g = suave(tramo(t, GUARDA, GUARDA + 0.45)), ang = t * (2.2 + 1.8 * tramo(t, QUIEN2, ORO2)), rx = 40 * (1 - g), ry = 10 * (1 - g);
  const cx = 160 + Math.cos(ang) * rx, cy = 116 + Math.sin(ang) * ry, detras = Math.sin(ang) < 0;
  const moneda = () => { if (g < 1) T.c_moneda(R, cx, cy, t, { escala: 2.2 - g * 1.6, gira: true, vel: 4.5, brillo: entre(t, ORO2, ORO2 + 0.6) ? 1 : 0 }); };
  // la estela dorada de la órbita
  for (let k = 1; k < 7 && g < 1; k++) { const a2 = ang - k * 0.12; osc(160 + Math.cos(a2) * rx, 116 + Math.sin(a2) * ry, 0.5 - k * 0.06, hex('#f8d048')); }
  sombra(149, 140, 21, 0.4);
  if (detras) moneda();
  T.AT.atom(R, 160, 140, t, { s: 2, dir: 1, pose: t > PREGUNTA && t < QUIEN2 ? 'senala' : t > GUARDA + 0.5 ? 'brazos' : 'quieto', cara: t > GUARDA + 0.4 ? 'guino' : t > ORO2 ? 'sorpresa' : 'sonrisa', extra: g >= 1 });
  if (!detras) moneda();
  if (t > PREGUNTA - 0.05 && t < GUARDA + 0.2) { const pop = Math.min(1, (t - PREGUNTA + 0.05) / 0.15), y = Math.round(62 - pop * 5 + Math.sin(t * 3) * 1); R.icono('?', 151, y, hex('#f8d048'), K, 3); }
  if (g > 0 && g < 1) chispa(cx, cy, 4);
};

const año = (t) => (t < P2 ? null : t < HOY ? 1708 : t < P9 ? Math.round(lerp(1708, 2026, tramo(t, HOY, ABAJO))) : 2026);
const efectos = [[0.6, 'motor'], [GOLPE, 'boom'], [GOLPE + 0.15, 'brillo'],
  [P2 + 0.2, 'viento'], [NOCHE - 0.1, 'boom'],
  [CANONES, 'boom'], [TRUENA + 0.25, 'trueno'], [FUEGO, 'boom'],
  [HUNDE, 'ola'], [HUNDE + 1.0, 'burbujas'],
  [AGARRA, 'ola'], [P5 + 1.4, 'brillo'],
  [d(0.064), 'pop'], [P6 + 0.4, 'golpecito'],
  [A1708, 'tic'], [CARTAGENA, 'viento'], [COLOMBIA, 'pop'],
  [P8 + 0.3, 'ola'], [HOY + 0.6, 'burbujas'], [ABAJO, 'bip'],
  [P9 + 0.2, 'zumbido'], [ORO, 'brillo'], [BRONCE + 0.1, 'toc'],
  [NCOL, 'chof'], [NESP, 'chof'], [NEMP, 'chof'], [NBOL, 'chof'],
  [P11 + 0.2, 'pasos'], [COMPROBO, 'pop'],
  [VIEJA, 'papel'], [CALCULO, 'toc'], [REPITE, 'toc'],
  [PREGUNTA, 'pop'], [ORO2, 'brillo'], [GUARDA + 0.1, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { efectos, año });
''')
