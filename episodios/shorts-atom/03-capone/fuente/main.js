// main.js — «ASK Atom» años 30, short 03 (Al Capone y sus impuestos): STYLE FRAMES for now (t < 5: the agent finds the
// ledger; t ≥ 5: the boss). Big characters in medium shot, the lavender print grade and one red accent per shot.
import * as T from '/styles/rubber-hose/demo/toon.js';
import { P, glove } from '/styles/rubber-hose/demo/chars.js';
import { clamp, TAU, mulberry } from '/core/lib.js';
import { makeFilm, post, RED } from './vfilm.js';
import { figure, useCtx, glove as gl2 } from './figura.js';
const { shape, stroke, ell, rr, rect, spline, quad, push, pop, translate, rotate, S } = T;

const DUR = 6.8, BEAT = .5;
const cv = document.getElementById('c');
const F = makeFilm(cv); T.init(F.scene); const sg = F.sg; useCtx(sg);
const q2 = t => Math.floor(t * 12 + 1e-6) / 12;
const breath = t => Math.cos(TAU * q2(t) / BEAT);

function wall(col, y1) { sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = col; sg.fillRect(0, 0, 1080, y1); }
function grain(seed, y0, y1, a = .06) { const r = mulberry(seed); sg.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 9000; i++) { sg.fillStyle = r() > .5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; sg.fillRect(r() * 1080, y0 + r() * (y1 - y0), 2, 2); } }

// —— shot A: the agent's office at night, the red ledger ——
function shotAbg(t) {
  wall('#8E8C86', 1920);
  // wallpaper: faint diamonds
  for (let y = 60; y < 1400; y += 90) for (let x = (y / 90) % 2 ? 45 : 0; x < 1100; x += 90) shape(T.ell(x, y, 8, 12, 4), { fill: '#7F7D77', stroke: false, boil: 0 });
  // the window at night, top left, with the city
  shape(rr(70, 120, 330, 420, 6), { fill: P.dark, lw: S.lw, shade: () => {
    for (const [x, w, h] of [[80, 60, 200], [150, 80, 280], [240, 50, 160], [300, 90, 240]]) { shape(rect(x, 540 - h, w, h), { fill: P.ink, stroke: false, boil: 0 }); for (let yy = 560 - h; yy < 520; yy += 30) for (let xx = x + 10; xx < x + w - 10; xx += 22) if ((xx * 7 + yy) % 5 < 2) shape(rect(xx, yy, 8, 12), { fill: P.light, stroke: false, boil: 0 }); }
    shape(ell(320, 200, 30, 30, 20), { fill: P.pale, stroke: false, boil: 0 });
  } });
  stroke([[235, 120], [235, 540]], S.lw * .8); stroke([[70, 330], [400, 330]], S.lw * .8);
  // shelves of seized boxes behind, right
  for (let row = 0; row < 3; row++) {
    const y = 300 + row * 240; shape(rect(560, y + 150, 520, 26), { fill: P.dmid, lw: S.lw * .7 });
    for (let i = 0; i < 4; i++) { const x = 580 + i * 125 + (row % 2) * 20, h = 120 + ((i * 3 + row) % 3) * 12;
      shape(rect(x, y + 150 - h, 110, h), { fill: i % 2 ? P.light : P.mid, lw: S.lw * .8, shade: () => shape(rect(x + 70, y + 150 - h, 40, h), { fill: P.ink, stroke: false, boil: 0, alpha: .18 }) });
      shape(rect(x + 30, y + 150 - h + 26, 50, 26), { fill: P.pale, lw: S.lw * .4 });
      stroke([[x + 36, y + 150 - h + 39], [x + 72, y + 150 - h + 39]], S.lw * .3); }
  }
  // the hanging lamp and its cone of light
  stroke([[540, 0], [540, 150]], S.lw * .7);
  sg.save(); sg.setTransform(1, 0, 0, 1, 0, 0); const gr = sg.createRadialGradient(540, 700, 60, 540, 900, 900); gr.addColorStop(0, 'rgba(255,255,250,.34)'); gr.addColorStop(1, 'rgba(255,255,250,0)');
  sg.fillStyle = gr; sg.beginPath(); sg.moveTo(470, 210); sg.lineTo(610, 210); sg.lineTo(1100, 1500); sg.lineTo(-20, 1500); sg.closePath(); sg.fill(); sg.restore();
  shape(spline([[460, 220], [480, 160], [540, 140], [600, 160], [620, 220]], true, 6), { fill: P.dark, lw: S.lw });
  shape(ell(540, 222, 30, 12, 14), { fill: P.white, lw: S.lw * .6 });
}

// —— motion helpers ——
const lerpN = (a, b, u) => a + (b - a) * u;
const seg = (u, a, b) => clamp((u - a) / (b - a), 0, 1), ss = x => x * x * (3 - 2 * x);
const pop1 = (u, c, d = .25) => Math.sin(Math.PI * seg(u, c, c + d));                    // a 0→1→0 bump
const spring = (u, c, k = 18, z = .3) => u < c ? 0 : 1 - Math.exp(-z * k * (u - c)) * Math.cos(k * (u - c));
const toS = (o, lx, ly) => [o.x + (lx - 975) * o.k * (o.d || 1), o.y + (ly - 700) * o.k];
const blink = (u, at) => at.some(b => u > b && u < b + .12);

// shot 1 (0–2.2 s): the boss, smug: a pull on the cigar, a puff of smoke, a wink, the fan of red bills riffles
function m1(u, t) {
  T.frame(t); wall('#7E7C76', 1920);
  for (const s0 of [0, 1]) { const x0 = s0 ? 860 : 0; shape(rect(x0, 0, 220, 1500), { fill: P.dmid, lw: S.lw, shade: () => { for (let x = x0 + 20; x < x0 + 220; x += 44) shape(rect(x, 0, 14, 1500), { fill: P.dark, stroke: false, boil: 0, alpha: .5 }); } }); }
  shape(rect(330, 180, 420, 300), { fill: P.light, lw: S.lw, shade: () => { shape(rect(350, 200, 380, 260), { fill: P.mid, stroke: false, boil: 0 }); shape(ell(540, 420, 160, 60, 20), { fill: P.dmid, stroke: false, boil: 0 }); } });
  const uq = q2(u), b = breath(t), puff = seg(uq, .55, 1.3), wink = uq > 1.35 && uq < 1.85;
  const lean = -.03 * ss(seg(uq, .2, .5)) + .04 * pop1(uq, 1.3, .5);
  const O1 = { x: 540, y: 1640, k: 1.72, d: 1, t, lean, squash: b * .01 + .03 * pop1(uq, 1.3, .35), bob: -6 * pop1(uq, 1.3, .4),
    head: { look: [.4, .2], blink: blink(uq, [1.9]) ? 1 : 0, wink: wink ? 1 : 0, brows: wink ? { up: .3, tilt: -.2 } : { tilt: .6 }, squash: -.05 * pop1(uq, .3, .3) + .06 * pop1(uq, 1.3, .3),
      mouth: uq > .3 && uq < .6 ? { type: 'pucker' } : { type: 'grin', open: .25 + .2 * pop1(uq, 1.35, .5) }, puff: puff > 0 && puff < 1 ? puff : 0, tilt: -.06 * pop1(uq, 1.3, .5) },
    armL: { el: [800, 640], wr: [800, 700], hand: 'open', rot: .3, gk: 1.15 }, armR: { el: [1180, 600], wr: [1150 + 18 * Math.sin(uq * 9), 560 - 30 * pop1(uq, 1.3, .5)], hand: 'grab', rot: -.6, gk: 1.15 } };
  figure('boss', O1);
  shape(rect(-20, 1470, 1120, 470), { fill: P.dark, lw: S.lw, shade: () => shape(rect(-20, 1470, 1120, 28), { fill: P.dmid, stroke: false, boil: 0 }) });
  const bill = (x, y, r) => { push(); translate(x, y); rotate(r); shape(rr(-70, -32, 140, 64, 6), { fill: RED.mid, lw: S.lw * .7, shade: () => { shape(rr(-60, -24, 120, 48, 4), { fill: RED.light, stroke: false, boil: 0 }); shape(ell(0, 0, 18, 18, 14), { fill: RED.dark, stroke: false, boil: 0 }); } }); pop(); };
  const [fx, fy] = toS(O1, 1150 + 18 * Math.sin(uq * 9), 520 - 30 * pop1(uq, 1.3, .5));
  for (let i = 0; i < 5; i++) bill(fx, fy - i * 14, -.1 + i * (.3 + .06 * Math.sin(uq * 14 + i)));
  for (const [x, n] of [[180, 6], [370, 4]]) for (let i = 0; i < n; i++) { push(); translate(x, 1450 - i * 20); shape(rr(-80, -14, 160, 28, 4), { fill: i % 2 ? RED.mid : RED.light, lw: S.lw * .6 }); shape(rect(-12, -14, 24, 28), { fill: P.white, lw: S.lw * .4 }); pop(); }
  grain(9, 0, 1920);
}

// shot 2 (2.2–4.6 s): the agent flips pages, finds "for Al": a double take, the eyes pop (stretch), brows fly up
function m2(u, t) {
  T.frame(t); shotAbg(t);
  const uq = q2(u), b = breath(t), take = spring(uq, 1.1, 20, .28), pk = pop1(uq, 1.1, .45);
  const flips = Math.floor(clamp(uq / .22, 0, 4));
  const ly = 1250 - 40 * pk, flip = uq < .9 ? Math.abs(Math.sin(uq * 14)) : 0;
  const O2 = { x: 540, y: 1640, k: 1.8, d: uq < .9 ? 1 : -1, t, squash: b * .01 + .06 * pk, lean: uq < 1.05 ? .02 * Math.sin(uq * 14) : -.04 * take, bob: -30 * pk,
    head: { look: uq < 1.1 ? [0, 1] : [.2, .3], eye: uq > 1.15 ? 'wide' : 'open', blink: blink(uq, [.5]) ? 1 : 0, brows: uq > 1.15 ? { up: 1 } : { tilt: .1 }, squash: .2 * pk - .05 * pop1(uq, .9, .2),
      mouth: uq > 1.15 ? { type: 'o', open: 1.2 } : { type: 'flat' }, tilt: uq < .9 ? .05 : -.07 * take, dy: -30 * pk },
    mid: () => { sg.save(); sg.setTransform(1, 0, 0, 1, 0, 0); T.reset(); ledger(540, ly, uq, flips); sg.restore(); },
    armL: { el: [800, 560], wr: [778, 470 - 22 * pk], hand: 'grab', rot: -.2, gk: 1.25, gloveFront: true },
    armR: { el: [1150, 560], wr: [1172 - 30 * flip, 470 - 22 * pk - 30 * flip], hand: 'grab', rot: .2, gk: 1.25, gloveFront: true } };
  figure('agent', O2);
  if (uq > 1.15) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .35, r0 = 330 + 40 * seg(uq, 1.15, 1.6); stroke([[540 + Math.cos(a) * r0, 560 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 70), 560 + Math.sin(a) * (r0 + 70)]], S.lw * 1.1); }
  desk();
  grain(5, 0, 1920);
}
// the red ledger, open; pages flip (n), the "for Al" line circled once it stops
function ledger(x, y, uq, n) {
  push(); translate(x, y); rotate(-.03); T.scale(1.22);
  shape(rr(-300, -170, 600, 330, 18), { fill: RED.dark, lw: S.lw });
  shape(rr(-284, -160, 284, 306, 6), { fill: P.white, lw: S.lw * .8 }); shape(rr(0, -160, 284, 306, 6), { fill: P.white, lw: S.lw * .8 });
  for (let i = 0; i < 9; i++) { const y0 = -130 + i * 30; stroke([[-260, y0 + 12], [-30, y0 + 12]], S.lw * .25, { line: P.light }); stroke([[24, y0 + 12], [262, y0 + 12]], S.lw * .25, { line: P.light });
    if (i !== 5 || n < 4) { stroke([[-250, y0 + 4], [-120 - ((i + n) * 17) % 50, y0 + 2]], S.lw * .35, { line: P.dmid }); stroke([[34, y0 + 4], [140 + ((i + n) * 23) % 60, y0 + 3]], S.lw * .35, { line: P.dmid }); } }
  if (n >= 4) { T.text('for Al', -150, 22, { font: 'italic 700 38px "IM Fell English SC", serif', fill: RED.mid }); const c = seg(uq, 1.1, 1.4); if (c > 0) stroke(T.arc(-150, 24, 112, 34, -1.6, -1.6 + c * 6.4, 30), S.lw * .6, { line: RED.mid }); }
  if (uq < .9) { const f = (uq / .22) % 1; shape([[0, -160], [284 * Math.cos(f * Math.PI), -160 - 40 * Math.sin(f * Math.PI)], [284 * Math.cos(f * Math.PI), 146 - 40 * Math.sin(f * Math.PI)], [0, 146]], { fill: P.pale, lw: S.lw * .7 }); }
  stroke([[0, -160], [0, 146]], S.lw * .9);
  pop();
}
function desk() {
  shape(rect(-20, 1460, 1120, 480), { fill: P.dmid, lw: S.lw, shade: () => { shape(rect(-20, 1460, 1120, 30), { fill: P.mid, stroke: false, boil: 0 }); for (let x = 0; x < 1080; x += 120) stroke([[x, 1500], [x + 40, 1900]], S.lw * .3, { line: P.dark }); } });
  for (let i = 0; i < 6; i++) shape(rect(10 + i * 8, 1440 - i * 14, 150, 16), { fill: i % 2 ? P.white : P.pale, lw: S.lw * .5 });
  for (let i = 0; i < 4; i++) shape(rect(920 - i * 6, 1440 - i * 14, 150, 16), { fill: i % 2 ? P.pale : P.white, lw: S.lw * .5 });
}
// shot 3 (4.6–6.8 s): back on the boss: the news lands; the cigar droops, the eyes go wide, the hat pops off his head
function m3(u, t) {
  T.frame(t); wall('#7E7C76', 1920);
  for (const s0 of [0, 1]) { const x0 = s0 ? 860 : 0; shape(rect(x0, 0, 220, 1500), { fill: P.dmid, lw: S.lw, shade: () => { for (let x = x0 + 20; x < x0 + 220; x += 44) shape(rect(x, 0, 14, 1500), { fill: P.dark, stroke: false, boil: 0, alpha: .5 }); } }); }
  shape(rect(330, 180, 420, 300), { fill: P.light, lw: S.lw, shade: () => { shape(rect(350, 200, 380, 260), { fill: P.mid, stroke: false, boil: 0 }); shape(ell(540, 420, 160, 60, 20), { fill: P.dmid, stroke: false, boil: 0 }); } });
  const uq = q2(u), hit = spring(uq, .5, 16, .25), pk = pop1(uq, .5, .5), cu = clamp(hit, 0, 1);
  figure('boss', { x: 540, y: 1640, k: 1.72, d: -1, t, squash: .06 * pk, bob: -20 * pk,
    head: { look: [-.2, -.4], eye: uq > .5 ? 'wide' : 'open', brows: uq > .5 ? { up: 1.2 } : { tilt: .6 }, squash: .22 * pk, hatLift: 150 * pk + 30 * clamp(hit, 0, 1), hatRot: -.4 * pk,
      mouth: uq > .5 ? { type: 'wavy' } : { type: 'grin', open: .3 }, cigarRot: uq > .5 ? .9 * clamp(hit, 0, 1.2) : 0 },
    armL: { el: [760, 560], wr: [790 - 20 * cu, lerpN(700, 360, cu) - 60 * pk], hand: 'open', rot: lerpN(.3, Math.PI + .3, cu), gk: 1.15, front: cu > .5 }, armR: { el: [1190, 560], wr: [1160 + 20 * cu, lerpN(700, 360, cu) - 60 * pk], hand: 'open', rot: lerpN(-.3, Math.PI - .3, cu), gk: 1.15, front: cu > .5 } });
  shape(rect(-20, 1470, 1120, 470), { fill: P.dark, lw: S.lw, shade: () => shape(rect(-20, 1470, 1120, 28), { fill: P.dmid, stroke: false, boil: 0 }) });
  for (const [x, n] of [[180, 6], [370, 4]]) for (let i = 0; i < n; i++) { push(); translate(x, 1450 - i * 20); shape(rr(-80, -14, 160, 28, 4), { fill: i % 2 ? RED.mid : RED.light, lw: S.lw * .6 }); shape(rect(-12, -14, 24, 28), { fill: P.white, lw: S.lw * .4 }); pop(); }
  if (uq > .5) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r0 = 300 + 60 * seg(uq, .5, 1); stroke([[540 + Math.cos(a) * r0, 760 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 60), 760 + Math.sin(a) * (r0 + 60)]], S.lw * 1.1); }
  grain(9, 0, 1920);
}
const CUTS = [0, 2.2, 4.6, 6.8];
window.DUR = DUR;
window.render = t => {
  t = clamp(t, 0, DUR - 1e-4);
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = '#000'; sg.fillRect(0, 0, 1080, 1920);
  T.reset();
  let i = 0; while (t >= CUTS[i + 1]) i++;
  const u = t - CUTS[i];
  [m1, m2, m3][i](u, t);
  post(F, t, { jump: u < 1 / 24 + 1e-6 && i > 0 ? 5 : 0 });
};
window.READY = true;
