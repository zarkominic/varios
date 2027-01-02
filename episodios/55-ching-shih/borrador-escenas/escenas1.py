E = {}
E['cs-gancho'] = ('Gancho', '''// CS-GANCHO (frases 1–4), sin cartela; barra del año 1809 (1810 desde la residencia). Nueve planos:
// 1. MINIATURA: la popa alta del junco al atardecer; ella con el brazo extendido da la orden, la bandera roja ondea, el
//    timonel en la caña, el mar de velas rojas; en «woman» baja el brazo hacia la derecha y la flota de cerca arranca;
// 2. la flota a media distancia: el junco grande cabecea, dos marineros cazan la escota y Atom luciérnaga se posa en el
//    gallardete; la barra del año en «1809»;  3. desde lo alto del palo: el círculo de juncos se cierra, los botes corren
//    y en «navy» y «Portugal's» las bocanadas lejanas se quedan cortas; un vigía en la verga;
// 4. la cubierta: ella en el centro señala en «orders», los marineros tensan cabos; en «real name» Atom da la vuelta a
//    su cabeza y se queda con un «?»;  5. la carta: Atom pone la ficha roja frente a Cantón; en «Zheng Yi Cao» la ficha
//    se mece;  6. la mesa del estudio: el retrato con el nombre borrado; el borrón cambia en cada nombre y Atom se rasca
//    la cabeza;  7. la playa cerrada: los soldados miran pasar las velas rojas lejos; en «empire» uno deja caer la lanza;
// 8. el patio del virrey: la puerta se abre en «walked» y ella entra sola, los guardias se cuadran, y en «negotiated»
//    inclina la cabeza;  9. la popa de noche: Atom con la moneda que gira como un electrón; el cofre se abre en
//    «fortune»; en «keep this question» se la guarda en su órbita; «?» en «How».''', r'''
const a = (f) => en('promesa', f), b = (f) => en('junco', f), c = (f) => en('nombre', f), d = (f) => en('pregunta', f);
const P2 = b(0), P3 = b(0.2643), P4 = b(0.6325), P5 = c(0), P6 = c(0.4359), P7 = d(0), P8 = d(0.2879), P9 = d(0.6452);
const woman = a(0.564), rich = a(0.759);
const junk = b(0.052), mil809 = b(0.1681), hundreds = b(0.306), navy = b(0.4953), portugal = b(0.5362), stop = b(0.5816);
const orders = b(0.7166), woman2 = b(0.7929), realName = b(0.8238), sure = b(0.9384);
const xiYang = c(0.0959), cao = c(0.3044), zyi = c(0.4866), qing = c(0.6838), mrs = c(0.8942);
const match = d(0.0699), stood = d(0.1418), empire = d(0.1927);
const gallows = d(0.3996), walked = d(0.4549), office = d(0.5235), negotiated = d(0.5811);
const fortune = d(0.6751), keepQ = d(0.7552), how = d(0.8835), empire2 = d(0.9608);
const ease = (u) => u * u * (3 - 2 * u);
const AT = T.AT;

// 1 · la popa al atardecer (la miniatura)
const p1 = (t) => {
  const o = { encuadre: 'popa', camara: 'general', hora: 'atardecer', bandera: 'roja' };
  T.junco(R, t, o);
  R.actor(EL.pirata3CS, 93, 132, t, { dir: 1, sostiene: [110, 121 + (t > woman && t < woman + 1 ? 1 : 0)] });
  // ella: habla, alza el brazo y en «woman» lo extiende hacia la flota; en «rich» sonríe
  const alza = t > 1.0 && t < woman, extiende = t >= woman && t < rich + 0.3;
  R.actor(EL.chingCS, 126, 132, t, { dir: 1, dedo: alza, sostiene: extiende ? [152, 110 - Math.round(2 * tramo(t, woman, woman + 0.25))] : false, habla: t < woman && Math.sin(t * 9) > 0, sonrisa: t > rich });
  // en la cubierta baja: dos marineros cazan un cabo y uno corre a la porta
  const tira = Math.sin(t * 3) > 0, vitorea = t > woman + 0.15 && t < woman + 1.3;
  R.actor(EL.pirata2CS, 214, 150, t, { dir: 1, sostiene: vitorea ? false : [232, tira ? 130 : 134], brazos: vitorea, sonrisa: vitorea, salto: vitorea ? Math.round(Math.abs(Math.sin((t - woman) * 8)) * 3) : 0 });
  R.actor(EL.pirataCS, 240, 150, t, { dir: -1, sostiene: vitorea ? false : [240, tira ? 132 : 136], brazos: vitorea, sonrisa: vitorea });
  const u = tramo(t, woman + 0.2, P2 - 0.3);
  R.actor(EL.pirataMujerCS, Math.round(lerp(330, 276, u)), 150, t, { dir: -1, anda: u > 0 && u < 1, sorpresa: t > woman && t < woman + 0.8 });
  T.juncoDelante(R, t, o);
};

// 2 · el junco grande de costado, con la flota detrás
const p2 = (t) => {
  const o = { encuadre: 'flota', camara: 'cerca', hora: 'atardecer', x: 160 };
  const r = T.costa(R, t, o);
  const cub = r.cubierta ?? 115, tira = tramo(t, P2 + 0.8, mil809) ;
  const h = Math.sin(t * 4) > 0 ? 1 : 0;
  const ha = Math.round(tramo(t, P2 + 0.6, mil809) * 6), cab = hex('#d8c090'), cabS = hex('#6a5030');
  for (const [hx, hy] of [[156, cub - 16 + h * 2], [182, cub - 15 - h * 2]]) { R.linea(hx, hy + 1, 150 + ha, 46, cabS); R.linea(hx, hy, 150 + ha, 45, cab); }
  R.actor(EL.pirataCS, 140, cub, t, { dir: 1, sostiene: [156, cub - 16 + h * 2] });
  R.actor(EL.pirata2CS, 166, cub, t, { dir: 1, sostiene: [182, cub - 15 - h * 2] });
  // Atom luciérnaga vuela desde la izquierda y se posa en el gallardete
  const tope = r.junco?.tope ?? [172, 40];
  const v = ease(tramo(t, P2 + 0.3, mil809 - 0.2));
  AT.luciernaga(R, lerp(20, tope[0] + 6, v), lerp(60, tope[1] - 8, v) + Math.sin(t * 5) * (v < 1 ? 3 : 1), t, { cara: t > mil809 ? 'sonrisa' : 'normal' });
  T.costaDelante(R, t, o);
};

// 3 · desde lo alto del palo: el círculo que se cierra
const p3 = (t) => {
  const o = { encuadre: 'popa', camara: 'cerca', hora: 'atardecer', cierra: lerp(0.4, 1, ease(tramo(t, P3, stop))), humo: 0.6 };
  T.junco(R, t, o);
  // las bocanadas que se quedan cortas (lejos, en el horizonte)
  for (const [t0, x0] of [[navy, 104], [portugal, 244]]) {
    const u = tramo(t, t0, t0 + 2.2);
    if (u > 0 && u < 1) { const fl = u < 0.12, dx = Math.round(u * 8);
      if (fl) { R.disco(x0, 29, 3, hex('#fff4b0')); R.pset(x0, 29, hex('#ffffff')); }
      for (const [ox, oy, rr] of [[0, 0, 2 + u * 3], [4 + dx, -1, 2 + u * 2.5], [-3 + dx * 0.5, -2, 1.5 + u * 2]]) { R.disco(Math.round(x0 + ox), Math.round(28 + oy), Math.round(rr + 1), hex('#8a7a78')); R.disco(Math.round(x0 + ox), Math.round(28 + oy), Math.round(rr), hex('#d0c4bc')); R.pset(Math.round(x0 + ox - 1), Math.round(27 + oy), hex('#f4ece4')); }
      // la bala cae corta: una columna de agua lejos del círculo
      const s = tramo(t, t0 + 0.5, t0 + 1.6); if (s > 0 && s < 1) { const sx = x0 + (x0 < 160 ? 18 : -18), hh = Math.round(Math.sin(s * Math.PI) * 9);
        R.linea(sx, 40, sx, 40 - hh, hex('#ffffff')); R.linea(sx - 1, 40, sx - 1, 40 - hh + 2, hex('#cfe4f0')); R.linea(sx + 1, 40, sx + 1, 40 - hh + 3, hex('#cfe4f0')); R.linea(sx - 3, 40, sx + 3, 40, hex('#ffffff')); } }
  }
  // dos marineros suben por la cubierta hacia la proa con un barril y un rollo de cabo
  const w = tramo(t, P3 + 0.4, stop + 0.6);
  for (const [k, x0, x1, el] of [[0, 140, 124, EL.pirata2CS], [1, 172, 186, EL.pirataMujerCS]]) { const v = Math.max(0, Math.min(1, w * 1.15 - k * 0.15)), y = Math.round(lerp(184, 138, v)), x = Math.round(lerp(x0, x1, v));
    const rr = R.actor(el, x, y, t, { dir: k ? -1 : 1, anda: v > 0 && v < 1, sostiene: true });
    if (rr && rr.mano) { const [mx, my] = rr.mano; if (k === 0) { R.rect(mx - 4, my - 4, mx + 4, my + 4, hex('#2a1408')); R.rect(mx - 3, my - 3, mx + 3, my + 3, hex('#8a5a2a')); R.rect(mx - 3, my - 1, mx + 3, my - 1, hex('#3a2010')); R.rect(mx - 3, my + 2, mx + 3, my + 2, hex('#3a2010')); }
      else { R.disco(mx, my, 4, hex('#3a2818')); R.disco(mx, my, 3, hex('#c8a870')); R.disco(mx, my, 1, hex('#7a5a30')); } } }
  // el vigía agarrado a la verga, que señala en «hundreds» y se sorprende con los cañonazos
  R.actor(EL.pirataCS, 14, 151, t, { dir: 1, dedo: t > hundreds && t < navy - 0.2, sorpresa: (t > navy && t < navy + 1) || (t > portugal && t < portugal + 1), sonrisa: t > stop });
  T.juncoDelante(R, t, o);
};

// 4 · la cubierta: ella en el centro da las órdenes
const p4 = (t) => {
  const o = { encuadre: 'cubierta', camara: 'cerca', hora: 'atardecer' };
  T.junco(R, t, o);
  const h = Math.sin(t * 3.4) > 0 ? 1 : 0, cab = hex('#d8c090'), cabS = hex('#5a4028');
  const tira = Math.round(tramo(t, orders, orders + 2) * 3);
  const manos = [[134, 140 + h * 3], [196, 141 - h * 2], [222, 140 + h * 2]];
  for (const [hx, hy] of manos) { R.linea(hx, hy + 1, 185, 52 + tira, cabS); R.linea(hx, hy, 186, 52 + tira, cab); }
  R.actor(EL.pirataCS, 118, 158, t, { dir: 1, sostiene: manos[0] });
  R.actor(EL.pirata3CS, 202, 158, t, { dir: -1, sostiene: manos[1] });
  R.actor(EL.pirata2CS, 226, 158, t, { dir: -1, sostiene: manos[2], sonrisa: t > orders + 1 });
  R.actor(EL.chingCS, 153, 158, t, { dir: t > orders ? -1 : 1, dedo: t > orders && t < woman2 + 1, habla: t > P4 + 0.3 && t < orders + 1 && Math.sin(t * 8) > 0 });
  // Atom da la vuelta a su cabeza y se queda con un «?»
  const v = tramo(t, realName - 0.2, realName + 1.4), ang = v * Math.PI * 2;
  const ax = 160 + Math.sin(ang) * 20, ay = 122 - Math.cos(ang) * 6;
  AT.luciernaga(R, v > 0 ? ax : lerp(300, 160, ease(tramo(t, P4 + 0.5, realName - 0.2))), v > 0 ? ay : lerp(90, 116, tramo(t, P4 + 0.5, realName - 0.2)), t, { cara: t > realName + 1.4 ? 'sorpresa' : 'normal' });
  if (t > realName + 1.4) R.icono('?', 174, 98, hex('#ffe070'), hex('#1a1020'), 2);
  T.juncoDelante(R, t, o);
};

// 5 · la carta: Atom pone la ficha roja frente a Cantón
const p5 = (t) => {
  const o = { camara: 'general', luz: 'lampara' };
  T.carta(R, t, o);
  const u = ease(tramo(t, P5 + 0.2, xiYang + 0.6)), pon = tramo(t, xiYang + 0.6, cao - 0.4);
  const ax = Math.round(lerp(280, 182, u));
  const r = AT.atom(R, ax, 150, t, { dir: -1, pose: u > 0 && u < 1 ? 'camina' : pon < 1 ? 'sostiene' : t > cao ? 'piensa' : 'quieto', cara: t > cao ? 'sorpresa' : 'normal' });
  const fx = pon < 1 ? lerp(r.mano[0] - 4, 150, ease(pon)) : 150, fy = pon < 1 ? lerp(r.mano[1] + 4, 104, ease(pon)) - Math.sin(pon * Math.PI) * 10 : 104;
  T.c_ficha(R, fx, fy, t, { color: 'roja', dir: -1, salto: t > cao ? (Math.sin((t - cao) * 6) * 0.5 + 0.5) * (1 - tramo(t, cao + 1, cao + 1.6)) : 0, brillo: t > cao && t < cao + 0.8 ? 1 : 0 });
  T.cartaDelante(R, t, o);
};

// 6 · la mesa del estudio: el retrato del nombre borrado; Atom intenta escribirlo y cada nombre acaba en un borrón
const tinta = (x, y, n, k) => { // un borrón de tinta orgánico: n gotas alrededor, con su brillo
  const K = hex('#141018'), Ks = hex('#2a2238');
  for (let q = 0; q < n; q++) { const a = q * 2.4 + k, rr = 2 + ((q * 7 + k * 3) % 3); R.disco(Math.round(x + Math.cos(a) * (2 + q % 3) * 1.6), Math.round(y + Math.sin(a) * (1 + q % 2)), rr, K); }
  R.disco(x, y, 3, K); R.pset(x - 1, y - 1, Ks); R.pset(x - 2, y - 2, hex('#6a6880'));
  for (let q = 0; q < 3; q++) R.pset(x + 7 + q * 2 - k, y - 3 + q * 2, K);
};
const p6 = (t) => {
  const o = { camara: 'mesa' };
  T.estudio(R, t, o);
  // el retrato baja a la mesa con un botecito al empezar el plano
  const baja = ease(tramo(t, P6, P6 + 0.5)), bote = t > P6 + 0.5 && t < P6 + 0.8 ? -1 : 0;
  const X = 102, Y = Math.round(68 - (1 - baja) * 40) + bote, W = 46, H = 56, cx = X + W / 2;
  R.rect(X - 2, Y - 2, X + W + 2, Y + H + 2, hex('#1a0e08')); R.rect(X, Y, X + W, Y + H, hex('#7a2a1a'));
  R.rect(X + 1, Y + 1, X + W - 1, Y + 1, hex('#c8963a')); R.rect(X + 1, Y + 2, X + 1, Y + H - 1, hex('#a04030')); R.rect(X + W - 1, Y + 2, X + W - 1, Y + H - 1, hex('#4a160e'));
  for (const [qx, qy] of [[X + 2, Y + 2], [X + W - 2, Y + 2], [X + 2, Y + H - 2], [X + W - 2, Y + H - 2]]) R.pset(qx, qy, hex('#f4d070'));
  R.rect(X + 4, Y + 4, X + W - 4, Y + H - 4, hex('#c8a040')); R.rect(X + 5, Y + 5, X + W - 5, Y + H - 5, hex('#efe2c0'));
  // fondo del retrato: aguada de montes y mar a pincel
  R.poligono([[X + 5, Y + 34], [X + 12, Y + 24], [X + 18, Y + 30], [X + 26, Y + 20], [X + 34, Y + 28], [X + W - 5, Y + 22], [X + W - 5, Y + 38], [X + 5, Y + 38]], hex('#b8c8b0'));
  for (let yy = Y + 39; yy < Y + H - 5; yy += 2) for (let xx = X + 6 + (yy % 4); xx < X + W - 5; xx += 5) R.pset(xx, yy, hex('#a8b8c0'));
  R.disco(X + 36, Y + 12, 3, hex('#e88a6a'));
  // la silueta: pañuelo rojo anudado, el moño, la cara en sombra y la túnica
  R.poligono([[cx - 12, Y + H - 5], [cx - 9, Y + 33], [cx - 4, Y + 30], [cx + 4, Y + 30], [cx + 9, Y + 33], [cx + 12, Y + H - 5]], hex('#5a1418'));
  R.linea(cx - 4, Y + 31, cx, Y + 38, hex('#c8963a')); R.linea(cx + 4, Y + 31, cx, Y + 38, hex('#c8963a'));
  R.disco(cx, Y + 23, 7, hex('#3a2a2a')); R.disco(cx + 1, Y + 24, 5, hex('#4a3634'));
  R.disco(cx, Y + 16, 7, hex('#8a1a18')); R.rect(cx - 8, Y + 17, cx + 8, Y + 18, hex('#6a1010')); R.disco(cx + 6, Y + 12, 3, hex('#8a1a18')); R.pset(cx + 9, Y + 15, hex('#8a1a18')); R.pset(cx + 10, Y + 16, hex('#6a1010'));
  R.pset(cx - 3, Y + 13, hex('#c84a3a')); R.pset(cx - 2, Y + 12, hex('#c84a3a'));
  // el atril, apoyado en la mesa con su sombra
  for (const [x0, x1] of [[X + 8, X + 4], [X + W - 8, X + W - 4]]) { R.linea(x0, Y + H + 2, x1, 150, hex('#1a0e08')); R.linea(x0 + 1, Y + H + 2, x1 + 1, 150, hex('#6a3a1a')); }
  R.rect(X - 2, 150, X + W + 4, 151, hex('#2a1810'));
  // la tira de papel del nombre, delante del retrato, sobre la mesa
  const PX = X + 1, PY = 132, PW = 44;
  R.rect(PX - 1, PY - 1, PX + PW + 1, PY + 10, hex('#2a1a10')); R.rect(PX, PY, PX + PW, PY + 9, hex('#f4ead0')); R.rect(PX, PY + 9, PX + PW, PY + 9, hex('#c8b890'));
  // Atom escribe el nombre con el pincel; en cada nombre la gota cae y se hace un borrón
  const nombres = [zyi, qing, mrs], pos = [[PX + 9, PY + 4], [PX + 22, PY + 5], [PX + 35, PY + 4]];
  for (let q = 0; q < 3; q++) if (t > nombres[q] + 0.25) tinta(pos[q][0], pos[q][1], 4 + q * 2, q);
  const sig = nombres.findIndex((n) => t < n + 0.6), objetivo = sig < 0 ? null : pos[sig];
  const escribe = objetivo && t > P6 + 0.6, rasca = t > mrs + 0.8;
  const r = AT.atom(R, 182, 150, t, { s: 2, dir: -1, pose: rasca ? 'piensa' : escribe ? 'sostiene' : 'quieto', cara: rasca ? 'triste' : sig >= 0 && t > nombres[sig] + 0.25 ? 'sorpresa' : 'normal' });
  if (!rasca) { // el pincel en la mano: va de la mano a la punta, que baja hacia el papel en cada nombre
    const [mx, my] = r.mano, tx = objetivo ? objetivo[0] : PX + 40, baj = objetivo ? Math.sin(Math.min(1, tramo(t, nombres[sig] - 0.5, nombres[sig] + 0.25)) * Math.PI / 2) : 0;
    const px = Math.round(lerp(mx - 18, tx + 6, baj)), py = Math.round(lerp(my - 6, objetivo ? objetivo[1] - 2 : my - 6, baj));
    R.linea(mx, my, px, py, hex('#1a0e08')); R.linea(mx, my - 1, px, py - 1, hex('#c89850')); R.disco(px, py, 2, hex('#141018')); R.pset(px - 1, py - 1, hex('#efe2c0'));
  }
};

// 7 · la playa cerrada: los soldados miran pasar las velas rojas
const p7 = (t) => {
  const o = { encuadre: 'playa', hora: 'atardecer' };
  T.costa(R, t, o);
  for (let k = 0; k < 4; k++) { const x = ((t * 5 + k * 80) % 380) - 30; T.c_junco(R, x, 62, t, { escala: 0.14, lejos: 0.5, luz: 'atardecer', gente: false }); }
  const cae = tramo(t, empire, empire + 0.5);
  const r1 = R.actor(EL.soldadoQingCS, 112, 156, t, { dir: -1, sostiene: cae > 0 ? false : [112, 140], triste: t > empire });
  if (cae <= 0) R.linea(112, 112, 112, 158, hex('#6a4a2a'));
  else { const ang = -Math.PI / 2 + cae * 1.3; R.linea(112, 158, Math.round(112 + Math.cos(ang) * 46), Math.round(158 + Math.sin(ang) * 46), hex('#6a4a2a')); }
  R.actor(EL.soldadoQingCS, 150, 152, t, { dir: -1, sostiene: [150, 136] }); R.linea(150, 110, 150, 154, hex('#6a4a2a'));
  R.actor(EL.guardiaCS, 182, 160, t, { dir: -1, dedo: t > stood && t < empire });
  T.costaDelante(R, t, o);
};

// 8 · el patio del virrey: la puerta se abre y ella entra sola
const p8 = (t) => {
  const o = { encuadre: 'patio', camara: 'general', abre: ease(tramo(t, walked - 0.3, walked + 1.2)) };
  T.residencia(R, t, o);
  const u = tramo(t, walked + 0.6, negotiated - 0.3);
  const y = Math.round(lerp(128, 152, ease(u)));
  if (t > walked + 0.4) R.actor(EL.chingCS, 153, y, t, { dir: 1, anda: u > 0 && u < 1, sostiene: t > negotiated ? true : false });
  const cuadra = t > walked + 0.2, ll = tramo(t, P8 + 0.3, gallows);
  R.actor(EL.guardiaCS, Math.round(lerp(-16, 77, ease(ll))), 154, t, { dir: ll < 1 ? 1 : 1, anda: ll > 0 && ll < 1, quieto: cuadra, sorpresa: t > walked && t < walked + 0.8 });
  R.actor(EL.guardiaCS, 229, 154, t, { dir: -1, quieto: cuadra, sorpresa: t > walked && t < walked + 0.8 });
  T.residenciaDelante(R, t, o);
};

// 9 · la popa de noche: Atom y la moneda que gira como un electrón; en «keep this question» se la guarda en su órbita
const p9 = (t) => {
  const o = { encuadre: 'noche', camara: 'cerca', viento: 0.2, fuego: 0, salen: 0, veleta: 0 };
  const r = T.lantau(R, t, o);
  // el timonel de guardia en la caña, en silueta
  const tm = r.timon ?? [64, 138];
  R.actor(EL.pirata2CS, Math.round(tm[0] - 18), 150, t, { dir: 1, sostiene: [tm[0], tm[1] + (Math.sin(t * 0.8) > 0.6 ? 1 : 0)] });
  // el cofre: la tapa se entreabre en «fortune» y asoma la plata con su resplandor de luna
  const ab = ease(tramo(t, fortune - 0.1, fortune + 0.5));
  { const k = hex('#0a0608'), m = hex('#3a2418'), mL = hex('#5a3a26'), hi = hex('#8a7040'), pl = hex('#c8d0e8');
    R.rect(261, 137, 291, 151, k); R.rect(262, 138, 290, 150, m); R.rect(262, 138, 290, 139, mL); R.rect(262, 144, 290, 144, hi); R.rect(275, 141, 277, 146, hi);
    for (let q = 0; q < 6; q++) R.pset(264 + q * 5, 147, hex('#2a180e'));
    const hy = Math.round(137 - ab * 7);
    if (ab > 0) { for (let yy = 120; yy < 137; yy++) for (let xx = 262; xx <= 290; xx++) if (((xx + yy) & 1) && Math.hypot(xx - 276, (yy - 137) * 1.6) < 6 + ab * 12) R.pset(xx, yy, hex('#4a5478'));
      R.rect(263, 134, 289, 137, hex('#8a94b0')); for (let q = 0; q < 7; q++) { R.pset(265 + q * 4, 134 + (q % 2), pl); R.pset(266 + q * 4, 135, hex('#ffffff')); } }
    R.poligono([[261, hy], [291, hy], [289, hy - 5], [263, hy - 5]], k); R.poligono([[262, hy - 1], [290, hy - 1], [288, hy - 4], [264, hy - 4]], mL); R.linea(263, hy - 2, 289, hy - 2, hi);
    if (ab > 0 && t < fortune + 1.6) { const g = Math.sin((t - fortune) * 9) > 0 ? hex('#ffffff') : hex('#d8e0ff'); for (const [dx, dy] of [[0, -16], [-11, -10], [11, -10]]) { R.pset(276 + dx, 130 + dy, g); R.pset(275 + dx, 130 + dy, g); R.pset(277 + dx, 130 + dy, g); R.pset(276 + dx, 129 + dy, g); R.pset(276 + dx, 131 + dy, g); } } }
  // la moneda en órbita inclinada alrededor de Atom; se encoge hasta su órbita en «keep this question»
  const ax = 150, ang = (t - P9) * 3.2, enc = ease(tramo(t, keepQ, keepQ + 1)), rx = lerp(26, 9, enc), ry = lerp(9, 3, enc), cy = lerp(134, 139, enc);
  const pos = (aa) => [ax + Math.cos(aa) * rx, cy + Math.sin(aa) * ry - Math.cos(aa) * rx * 0.25];
  const [mx, my] = pos(ang), detras = Math.sin(ang) < 0, guarda = enc >= 1;
  if (!guarda) for (let q = 1; q < 9; q++) { const [px, py] = pos(ang - q * 0.12); R.pset(Math.round(px), Math.round(py), q < 4 ? hex('#d8e0ff') : hex('#6a78a8')); }
  if (!guarda && detras) T.c_gagCS(R, mx, my, t, { tipo: 'moneda', gira: true, escala: lerp(1.2, 0.6, enc) });
  AT.atom(R, ax, 150, t, { dir: t > fortune && t < keepQ ? 1 : -1, pose: t > fortune && t < fortune + 1.2 ? 'senala' : t > keepQ && t < keepQ + 1.2 ? 'brazos' : t > how ? 'piensa' : 'quieto', cara: t > how ? 'sorpresa' : t > keepQ ? 'guino' : t > fortune ? 'sonrisa' : 'normal', extra: guarda });
  if (!guarda && !detras) T.c_gagCS(R, mx, my, t, { tipo: 'moneda', gira: true, escala: lerp(1.2, 0.6, enc) });
  const q = tramo(t, how, how + 0.3);
  if (q > 0) R.icono('?', 146, Math.round(112 - q * 6), hex('#ffe070'), hex('#1a1020'), 2);
  T.lantauDelante(R, t, o);
};

const efectos = [[woman, 'palmada'], [woman + 0.3, 'ola'], [mil809, 'brillo'], [navy, 'boom'], [portugal, 'boom'], [orders, 'palmada'], [realName + 1.4, 'pop'],
  [xiYang + 1.4, 'golpecito'], [cao, 'toc'], [zyi, 'lapiz'], [qing, 'lapiz'], [mrs, 'lapiz'], [empire + 0.4, 'golpecito'], [walked - 0.2, 'puerta'], [fortune, 'cerrojo'], [fortune + 0.3, 'brillo'], [keepQ + 1, 'golpecito'], [how, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, año: (t) => t < P8 ? 1809 : 1810 });
''')
