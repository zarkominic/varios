// figura.js — the short's two leads drawn the way the period cartoons are built: every part is its OWN smooth contour
// (Bézier curves), not circles stuck together. Construction calibrated on a traced period frame (kept out of the repo):
// a big round face mask with a puffed near cheek and a dimpled smile, a black hair cap only over the crown and the back,
// the far ear at the jaw line, tall black pupils set straight on the face (a wedge of light cut out), a button nose on the
// cheek's edge, a pear-shaped torso, thick rubber-hose sleeves that arch from the shoulders, fat four-finger gloves.
// Local units: the calibration frame's pixels (head centre ≈ (975, 305), belt ≈ (975, 700)). The drawing faces LEFT;
// p.d = −1 mirrors it to face right. Ink width stays constant on screen.
import { RED } from './vfilm.js';
export const C = { white: '#FBFBF8', pale: '#E2E0E6', light: '#C4C2CA', mid: '#9A98A0', dmid: '#6A6870', dark: '#3C3B40', ink: '#121214' };
let g = null, SC = 1;
const LW = 4.6;                                   // ink width in screen px
export function useCtx(ctx) { g = ctx; }
function P(d, fill, lw = 1, line = C.ink) {
  const p = typeof d === 'string' ? new Path2D(d) : d;
  if (fill) { g.fillStyle = fill; g.fill(p); }
  if (lw) { g.lineWidth = LW * lw / SC; g.strokeStyle = line; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); }
}
const lerp = (a, b, u) => a + (b - a) * u, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// —— a rubber-hose sleeve: shoulder → (elbow control) → wrist, a constant-width tube with an ink rim ——
function sleeve(sh, el, wr, w, fill) {
  const p = new Path2D(); p.moveTo(sh[0], sh[1]); p.quadraticCurveTo(el[0], el[1], wr[0], wr[1]);
  g.lineCap = 'round'; g.strokeStyle = C.ink; g.lineWidth = w + 2 * LW / SC; g.stroke(p);
  g.strokeStyle = fill; g.lineWidth = w; g.stroke(p);
  // one soft shade band along the lower side of the tube
  g.save(); g.globalAlpha = .18; g.strokeStyle = C.ink; g.lineWidth = w * .28; g.translate(0, w * .28); g.stroke(p); g.restore();
}
// —— gloves: in the glove frame the wrist is at (0,0) and the hand points +y (down); type hip | open | grab | point | wave ——
function finger(x, y, len, ang, w = 13) {
  const ca = Math.cos(ang), sa = Math.sin(ang), ex = x + ca * len, ey = y + sa * len, p = new Path2D();
  p.moveTo(x - sa * w, y + ca * w); p.lineTo(ex - sa * w, ey + ca * w); p.arc(ex, ey, w, ang + Math.PI / 2, ang - Math.PI / 2, true); p.lineTo(x + sa * w, y - ca * w); p.closePath();
  P(p, C.white, .8);
}
export function glove(x, y, rot, type = 'open', k = 1, flip = false) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k * (flip ? -1 : 1), k); const sc0 = SC; SC *= k;
  const D90 = Math.PI / 2;
  if (type === 'open' || type === 'wave') { finger(-16, 46, 38, D90 + .55); finger(-4, 52, 42, D90 + .15); finger(10, 52, 40, D90 - .2); finger(20, 34, 26, -.1, 12); }
  else if (type === 'hip') { finger(-10, 52, 34, D90 + .35, 14); finger(4, 56, 38, D90 + .12, 14); finger(18, 54, 34, D90 - .1, 14); finger(26, 34, 22, -.3, 13); }
  else if (type === 'point') { finger(0, 54, 54, D90, 12); finger(20, 34, 18, -.2, 12); }
  else if (type === 'grab') { for (const [fx, fy] of [[-14, 62], [0, 66], [14, 62]]) P(`M ${fx - 12},${fy - 8} C ${fx - 12},${fy + 12} ${fx + 12},${fy + 12} ${fx + 12},${fy - 8}`, C.white, .8); finger(22, 36, 16, -.4, 12); }
  // palm
  P('M -26,32 C -30,10 -12,0 6,2 C 26,4 34,24 28,46 C 22,66 -18,68 -24,50 Z', C.white, .9);
  if (type !== 'grab' && type !== 'point') for (const dx of [-8, 2, 12]) P(`M ${dx},20 L ${dx + 2},38`, null, .45, C.dmid);
  // rolled cuff
  P('M -30,6 C -22,-12 22,-14 32,4 L 26,16 C 16,4 -16,4 -24,18 Z', C.white, .85);
  SC = sc0; g.restore();
}

// —— the head (all in local frame units). h: d look[lx,ly] blink eye ('open'|'wide'|'happy'|'shut') wink brows {up, tilt}
//    mouth {type: smile|grin|talk|o|frown|wavy|pucker|flat, open} tilt dx dy squash; kind 'agent'|'boss'
function head(kind, h) {
  const PV = [950, 420];
  g.save(); g.translate(PV[0] + (h.dx || 0), PV[1] + (h.dy || 0)); g.rotate(h.tilt || 0); const sq = 1 + (h.squash || 0); g.scale(1 / Math.sqrt(sq), sq); g.translate(-PV[0], -PV[1]);
  const boss = kind === 'boss';
  if (boss) { g.translate(975, 300); g.scale(1.1, 1.03); g.translate(-975, -300); }
  // far ear
  P('M 1070,302 C 1084,286 1120,286 1132,312 C 1141,336 1126,361 1096,363 C 1082,363 1074,352 1076,338 Z', C.white);
  P('M 1101,304 C 1091,310 1087,322 1089,334', null, .6);
  // the face mask (the boss: heavier jowls)
  const face = boss
    ? 'M 935,182 C 946,186 955,196 962,213 C 976,196 1002,188 1031,192 C 1061,206 1078,242 1080,290 C 1084,330 1096,372 1086,392 C 1064,426 1024,444 978,444 C 916,444 866,410 860,356 C 856,316 860,276 872,248 C 884,222 904,196 935,182 Z'
    : 'M 935,182 C 946,186 955,196 962,213 C 976,196 1002,188 1031,192 C 1061,206 1078,242 1078,290 C 1080,330 1092,366 1084,384 C 1062,414 1022,432 980,432 C 920,432 872,398 864,346 C 858,312 862,276 874,248 C 886,222 905,196 935,182 Z';
  P(face, C.white);
  g.save(); g.clip(new Path2D(face)); g.globalAlpha = .16; P('M 1040,190 C 1090,250 1100,360 1040,450 L 1120,450 L 1120,190 Z', C.mid, 0); g.restore();
  if (boss) {   // stubble along the jaw, the scar on the near cheek
    g.fillStyle = C.light; for (let i = 0; i < 46; i++) { const a = i / 45, row = i % 2; const x = lerp(880, 1060, a), y = 392 + Math.sin(a * Math.PI) * 36 - row * 12; g.beginPath(); g.arc(x + row * 4, y, 2.2, 0, 7); g.fill(); }
    for (let i = 0; i < 3; i++) P(`M ${878 + i * 4},${324 + i * 13} L ${900 + i * 4},${320 + i * 13}`, null, .55, C.dmid);
  }
  // hair: the agent's slicked cap with a side parting; the boss's is only a dark band at the back under the hat
  if (!boss) {
    P('M 893,214 C 904,176 944,160 985,161 C 1046,164 1096,196 1111,250 C 1121,290 1111,316 1068,319 C 1075,300 1078,262 1070,232 C 1060,206 1036,190 1006,190 C 990,191 975,198 963,214 C 956,196 946,186 935,183 C 916,188 902,199 893,214 Z', C.ink, .8);
    P('M 1000,170 C 1030,174 1062,190 1080,214', null, .5, C.dmid);
  } else P('M 1060,236 C 1092,240 1112,268 1110,300 C 1100,318 1084,322 1070,320 C 1076,292 1074,260 1060,236 Z', C.ink, .8);
  P('M 1046,212 C 1061,240 1061,285 1046,318', null, .5, C.light);
  // eyes: tall black pupils on the face; look moves them, blink squeezes them, wide grows them, happy = arcs
  const lk = h.look || [0, 0], bl = cl(h.blink || 0);
  const eyes = [[915, 266, 'M 905,229 C 921,226 929,250 927,276 C 925,299 912,303 902,299 C 891,291 889,250 905,229 Z', 'M 927,270 L 911,282 L 925,293 Z', -1],
                [997, 280, 'M 991,241 C 1007,238 1013,268 1011,292 C 1009,316 996,321 986,316 C 974,306 973,260 991,241 Z', 'M 1012,284 L 995,294 L 1009,305 Z', 1]];
  for (const [cx, cy, pth, notch, side] of eyes) {
    const type = h.wink === side ? 'happy' : (h.eye || 'open');
    if (type === 'happy') { P(`M ${cx - 18},${cy + 8} C ${cx - 10},${cy - 18} ${cx + 10},${cy - 18} ${cx + 18},${cy + 8}`, null, 1.3); continue; }
    if (type === 'shut' || bl > .85) { P(`M ${cx - 17},${cy + 4} C ${cx - 6},${cy + 14} ${cx + 6},${cy + 14} ${cx + 17},${cy + 4}`, null, 1.2); continue; }
    const big = type === 'wide' ? 1.28 : 1;
    if (type === 'wide') { g.save(); g.translate(cx, cy); g.scale(1.2, 1.2); P(`M 0,-46 C 26,-46 34,-14 34,4 C 34,30 20,46 0,46 C -20,46 -34,30 -34,4 C -34,-14 -26,-46 0,-46 Z`, C.white, 1); g.restore(); }
    g.save(); g.translate(cx + lk[0] * (type === 'wide' ? 12 : 7), cy + lk[1] * (type === 'wide' ? 12 : 7)); g.scale(type === 'wide' ? .62 : big, (type === 'wide' ? .62 : big) * (1 - bl)); g.translate(-cx, -cy);
    P(pth, C.ink, .4); P(notch, C.white, 0); g.restore();
  }
  // brows: thick arcs above the pupils; up lifts them, tilt + = angry (inner ends down), − = worried
  const br = h.brows || {}, bu = (br.up || 0) * 18, bt = br.tilt || 0;
  for (const [x0, y0, x1, y1, inner] of [[888, 214, 934, 200, 1], [978, 222, 1030, 212, 0]]) {
    const yi = (inner ? y1 : y0) + bt * 14, yo = (inner ? y0 : y1) - bt * 8;
    const ya = inner ? yo : yi, yb = inner ? yi : yo;
    P(`M ${x0},${ya - bu} Q ${(x0 + x1) / 2},${Math.min(ya, yb) - 16 - bu} ${x1},${yb - bu}`, null, boss ? 2.2 : 1.6);
  }
  // the button nose
  P(boss ? 'M 945,316 C 925,302 892,298 882,314 C 874,330 894,346 950,342' : 'M 943,313 C 925,304 899,299 889,312 C 881,326 896,339 946,337', C.white, .9);
  // mouth
  const M = h.mouth || { type: 'smile' }, o = cl(M.open ?? .5, 0, 1.4);
  if (M.type === 'smile') { P('M 881,352 C 905,369 960,376 1004,355', null, .95); P('M 1017,329 C 1000,345 998,362 1023,379', null, .8); P('M 921,382 C 935,388 950,389 958,386', null, .7); }
  else if (M.type === 'grin' || M.type === 'talk') {
    const by = 360 + 50 * o;
    P(`M 884,350 C 910,362 966,366 1004,352 C 998,${by + 10} 960,${by + 30} 930,${by + 18} C 905,${by + 8} 888,${by - 20} 884,350 Z`, C.ink, .9);
    g.save(); g.clip(new Path2D(`M 884,350 C 910,362 966,366 1004,352 C 998,${by + 10} 960,${by + 30} 930,${by + 18} C 905,${by + 8} 888,${by - 20} 884,350 Z`));
    P(`M 910,${by + 30} C 920,${by - 4} 976,${by - 4} 990,${by + 30} Z`, C.dmid, 0);
    if (M.type === 'grin') P('M 880,340 L 1010,340 L 1010,372 C 960,380 910,378 880,366 Z', C.white, 0);
    g.restore();
    P('M 1017,329 C 1000,345 998,362 1023,379', null, .8);
  }
  else if (M.type === 'o') { const r = 14 + 10 * o; P(`M 940,${352 - r * .4} C ${940 + r},${352 - r * .4} ${940 + r},${352 + r * 1.6} 940,${352 + r * 1.6} C ${940 - r},${352 + r * 1.6} ${940 - r},${352 - r * .4} 940,${352 - r * .4} Z`, C.ink, .9); }
  else if (M.type === 'frown') P('M 892,372 C 915,350 965,348 996,368', null, 1);
  else if (M.type === 'flat') P('M 900,362 C 930,366 965,366 990,360', null, 1);
  else if (M.type === 'pucker') { P('M 920,356 C 930,346 946,346 950,356 C 946,368 930,368 920,356 Z', C.ink, .9); P('M 905,350 C 900,356 900,362 906,368', null, .6); }
  else if (M.type === 'wavy') { let d = 'M 880,356'; for (let i = 1; i <= 8; i++) d += ` L ${880 + i * 16},${356 + (i % 2 ? -8 : 8)}`; d += ' L 1008,386'; for (let i = 7; i >= 0; i--) d += ` L ${880 + i * 16},${392 + (i % 2 ? -6 : 6)}`; P(d + ' Z', C.ink, .9);
    let t2 = 'M 884,362'; for (let i = 1; i <= 7; i++) t2 += ` L ${884 + i * 16},${362 + (i % 2 ? -6 : 6)}`; P(t2, null, .5, C.white); }
  if (h.over) h.over();
  g.restore();
}

// —— bodies ——
function torso(kind) {
  if (kind === 'boss') {
    const J = 'M 890,412 C 840,424 812,470 806,530 C 796,600 800,668 822,712 C 870,750 1080,750 1128,712 C 1150,664 1148,580 1128,508 C 1112,456 1072,428 1012,416 Z';
    P(J, C.dark, 1.05);
    g.save(); g.clip(new Path2D(J)); g.strokeStyle = C.dmid; g.lineWidth = 3; for (let x = 800; x < 1150; x += 22) { g.beginPath(); g.moveTo(x, 400); g.lineTo(x + 6, 760); g.stroke(); }
    g.globalAlpha = .28; P('M 1060,400 L 1160,400 L 1160,760 L 1080,760 Z', C.ink, 0); g.restore();
    P('M 905,414 L 940,500 L 958,540 L 976,500 L 1004,418 Z', C.white, .8);                // shirt V
    P('M 948,440 L 968,440 L 976,520 L 958,544 L 940,520 Z', C.ink, .7);                     // tie
    g.save(); g.clip(new Path2D('M 948,440 L 968,440 L 976,520 L 958,544 L 940,520 Z')); g.strokeStyle = C.dmid; g.lineWidth = 5; for (let y = 446; y < 550; y += 16) { g.beginPath(); g.moveTo(936, y); g.lineTo(980, y + 8); g.stroke(); } g.restore();
    P('M 944,426 L 972,426 L 968,446 L 948,446 Z', C.ink, .7);
    P('M 905,414 L 860,428 L 930,560 L 958,540 Z', C.dmid, .8); P('M 1004,418 L 1060,430 L 986,560 L 958,540 Z', C.dmid, .8);   // lapels
    P('M 1040,470 L 1080,466 L 1078,480 L 1066,476 L 1052,486 Z', C.white, .6);         // pocket square
    for (const [x, y] of [[930, 610], [990, 610], [930, 670], [990, 670]]) { g.fillStyle = C.light; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
  } else {
    P('M 852,690 L 1095,690 L 1100,860 L 845,860 Z', C.ink, 0);
    const V = 'M 905,418 C 878,428 860,462 855,510 C 846,580 848,650 866,700 C 900,736 1046,736 1078,700 C 1096,652 1094,566 1077,500 C 1064,456 1034,430 992,422 Z';
    P(V, C.dark);
    g.save(); g.clip(new Path2D(V)); g.globalAlpha = .25; P('M 1040,400 L 1110,400 L 1110,760 L 1050,760 Z', C.ink, 0); g.restore();
    P('M 903,414 L 925,485 L 946,522 L 966,485 L 992,420 Z', C.white, .75);
    P('M 904,416 L 922,479 L 944,446 Z', C.white, .75); P('M 988,424 L 969,480 L 950,447 Z', C.white, .75);
    // the bow tie
    P('M 946,452 L 914,436 L 912,470 Z', C.ink, .7); P('M 946,452 L 978,436 L 980,470 Z', C.ink, .7);
    g.fillStyle = C.dark; g.beginPath(); g.ellipse(946, 452, 9, 10, 0, 0, 7); g.fill();
    for (const y of [567, 612, 657]) P(`M 922,${y - 11} C 929,${y - 11} 929,${y + 11} 922,${y + 11} C 915,${y + 11} 915,${y - 11} 922,${y - 11} Z`, C.white, .4);
    // a pencil tucked in the waistcoat pocket
    P('M 1030,520 L 1040,474 L 1048,476 L 1040,522 Z', C.light, .6);
  }
}
const SHOULDER = { agent: { L: [880, 448], R: [1010, 448], w: 46, fill: C.white }, boss: { L: [850, 450], R: [1090, 450], w: 62, fill: C.dark } };
// p: { x, y, k, d (1 faces left / −1 right), lean, squash, bob, head:{…}, armL/armR:{ el:[x,y], wr:[x,y], hand, rot, gk, front }, mid(), t }
export function figure(kind, p) {
  g.save(); g.translate(p.x, p.y + (p.bob || 0)); g.rotate(p.lean || 0); const sq = 1 + (p.squash || 0); g.scale((p.k || 1) * (p.d || 1) / Math.sqrt(sq), (p.k || 1) * sq); g.translate(-975, -700);
  SC = (p.k || 1);
  const S = SHOULDER[kind];
  const armDraw = (side, front) => {
    const a = p[side === 'L' ? 'armL' : 'armR']; if (!a) return;
    const sl = !!a.front === front, gv = !!(a.front || a.gloveFront) === front;
    if (sl) { sleeve(S[side], a.el, a.wr, S.w, S.fill);
      if (kind === 'boss') { g.save(); g.translate(a.wr[0], a.wr[1]); g.rotate(a.rot ?? 0); P(`M -28,-12 L 28,-12 L 24,10 L -24,10 Z`, C.white, .7); g.restore(); } }
    if (gv) glove(a.wr[0], a.wr[1], a.rot ?? 0, a.hand || 'open', a.gk ?? 1.05, a.flip ?? side === 'R');
  };
  armDraw('L', false); armDraw('R', false);
  torso(kind);
  if (p.mid) p.mid();
  head(kind, { ...(p.head || {}), over: kind === 'agent' ? glasses(p.head || {}) : boss2(p) });
  armDraw('L', true); armDraw('R', true);
  if (p.over) p.over();
  g.restore();
}
function glasses(h) { return () => { const lk = h.look || [0, 0];
  for (const [cx, cy, r] of [[912, 266, 34], [996, 280, 38]]) P(`M ${cx},${cy - r} C ${cx + r * 1.1},${cy - r} ${cx + r * 1.1},${cy + r} ${cx},${cy + r} C ${cx - r * 1.1},${cy + r} ${cx - r * 1.1},${cy - r} ${cx},${cy - r} Z`, null, .55);
  P('M 944,262 C 950,256 956,256 960,262', null, .55); P('M 1034,272 L 1070,262', null, .55); } }
function boss2(p) { return () => {
  const h = p.head || {}, t = p.t || 0;
  // the cigar from the near corner of the mouth
  if (h.cigar !== false) {
    g.save(); g.translate(894, 356); g.rotate(.32 + (h.cigarRot || 0)); P('M -132,-13 L 0,-13 C 8,-13 8,13 0,13 L -132,13 C -140,13 -140,-13 -132,-13 Z', C.dmid, .8);
    g.globalAlpha = .4; P('M -132,3 L 0,3 L 0,12 L -132,12 Z', C.ink, 0); g.globalAlpha = 1;
    P('M -104,-14 L -88,-14 L -88,14 L -104,14 Z', C.light, .5); P('M -150,-12 C -158,-12 -158,12 -150,12 L -132,12 L -132,-12 Z', C.pale, .5);
    // smoke: thin wavy ribbons rising from the tip (no puffs in a row)
    const tip = [-150, 0];
    for (let i = 0; i < 3; i++) { let d = ''; for (let j = 0; j <= 12; j++) { const v = j / 12, x = tip[0] - 10 + Math.sin(v * 7 + t * 2.2 + i * 2) * (6 + v * 22) - i * 8, y = tip[1] - 18 - v * (170 + i * 30); d += (j ? ' L ' : 'M ') + x + ',' + y; }
      g.save(); g.rotate(-(.32 + (h.cigarRot || 0))); P(d, null, .9 - i * .2, C.pale); g.restore(); }
    if (h.puff > 0) { const u = h.puff; for (let i = 0; i < 4; i++) { g.save(); g.globalAlpha = .9 - u * .6; g.fillStyle = C.pale; g.beginPath(); g.ellipse(-60 - u * 80 - i * 30, -60 - u * 60 + (i % 2) * 24, 22 + u * 30, 16 + u * 20, 0, 0, 7); g.fill(); g.restore(); } }
    g.restore();
  }
  // the fedora: a pinched crown, a black band, a wide brim, tipped forward; lifts and spins off on a shock
  const lift = h.hatLift || 0, hr = h.hatRot || 0;
  g.save(); g.translate(985, 176 - lift); g.rotate(-.06 + hr); g.scale(.84, .84);
  P('M -150,0 C -148,-70 -120,-118 -60,-130 C -30,-136 -10,-118 0,-108 C 12,-120 36,-136 70,-128 C 126,-114 150,-66 152,0 Z', C.dark, 1.05);
  g.save(); g.clip(new Path2D('M -150,0 C -148,-70 -120,-118 -60,-130 C -30,-136 -10,-118 0,-108 C 12,-120 36,-136 70,-128 C 126,-114 150,-66 152,0 Z')); g.globalAlpha = .35; P('M 60,-140 L 160,-140 L 160,10 L 60,10 Z', C.ink, 0); g.restore();
  P('M -152,-36 C -60,-44 60,-44 154,-36 L 154,0 L -152,0 Z', C.ink, .8);
  P('M -236,10 C -180,-22 -80,-26 0,-26 C 80,-26 180,-22 236,10 C 200,30 120,40 0,40 C -120,40 -200,30 -236,10 Z', C.dark, 1.05);
  g.restore();
} }
