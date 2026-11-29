// main.js — «ASK Atom» años 30, short 03 (Al Capone y sus impuestos): STYLE FRAMES for now (t < 5: the agent finds the
// ledger; t ≥ 5: the boss). Big characters in medium shot, the lavender print grade and one red accent per shot.
import * as T from '/styles/rubber-hose/demo/toon.js';
import { P, glove } from '/styles/rubber-hose/demo/chars.js';
import { clamp, TAU, mulberry } from '/core/lib.js';
import { makeFilm, post, RED } from './vfilm.js';
import { agent, boss } from './cast.js';
const { shape, stroke, ell, rr, rect, spline, quad, push, pop, translate, rotate, S } = T;

const DUR = 10, BEAT = .5;
const cv = document.getElementById('c');
const F = makeFilm(cv); T.init(F.scene); const sg = F.sg;
const q2 = t => Math.floor(t * 12 + 1e-6) / 12;
const breath = t => Math.cos(TAU * q2(t) / BEAT);

function wall(col, y1) { sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = col; sg.fillRect(0, 0, 1080, y1); }
function grain(seed, y0, y1, a = .06) { const r = mulberry(seed); sg.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 9000; i++) { sg.fillStyle = r() > .5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; sg.fillRect(r() * 1080, y0 + r() * (y1 - y0), 2, 2); } }

// —— shot A: the agent's office at night, the red ledger ——
function shotA(t) {
  T.frame(t);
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
  // the agent behind the desk
  const b = breath(t);
  agent({ x: 540, y: 1520, k: 1.5, sy: 1 + b * .012, sx: 1 - b * .008, eyes: { type: 'wide', lx: 0, ly: .9 }, brows: 'up', mouth: { type: 'o', w: 70, open: 1 },
    armL: { x: -230, y: -150, rot: 0, bend: 30, hand: 'grab', gk: .01 }, armR: { x: 230, y: -150, rot: 0, bend: -30, hand: 'grab', gk: .01 } });
  // the RED ledger held open in front of him
  push(); translate(540, 1250); rotate(-.03); T.scale(1.22);
  shape(rr(-300, -170, 600, 330, 18), { fill: RED.dark, lw: S.lw });                        // the cover behind the pages
  shape(rr(-284, -160, 284, 306, 6), { fill: P.white, lw: S.lw * .8 }); shape(rr(0, -160, 284, 306, 6), { fill: P.white, lw: S.lw * .8 });
  for (let i = 0; i < 9; i++) { const y = -130 + i * 30; stroke([[-260, y + 12], [-30, y + 12]], S.lw * .25, { line: P.light }); stroke([[24, y + 12], [262, y + 12]], S.lw * .25, { line: P.light });
    if (i !== 5) { stroke([[-250, y + 4], [-120 - (i * 17) % 50, y + 2]], S.lw * .35, { line: P.dmid }); stroke([[-70, y + 4], [-40, y + 4]], S.lw * .35, { line: P.dmid }); stroke([[34, y + 4], [140 + (i * 23) % 60, y + 3]], S.lw * .35, { line: P.dmid }); stroke([[200, y + 4], [250, y + 4]], S.lw * .35, { line: P.dmid }); } }
  T.text('for Al', -150, 22, { font: 'italic 700 38px "IM Fell English SC", serif', fill: RED.mid });
  shape(ell(-150, 24, 112, 34, 30), { fill: 'rgba(0,0,0,0)', lw: S.lw * .6, line: RED.mid });
  stroke([[0, -160], [0, 146]], S.lw * .9);
  pop();
  glove(170, 1130, -.25, 'grab', 3.2, {}); glove(910, 1130, Math.PI + .25, 'grab', 3.2, { flip: true });
  // the desk top in front, piled with papers
  shape(rect(-20, 1460, 1120, 480), { fill: P.dmid, lw: S.lw, shade: () => { shape(rect(-20, 1460, 1120, 30), { fill: P.mid, stroke: false, boil: 0 }); for (let x = 0; x < 1080; x += 120) stroke([[x, 1500], [x + 40, 1900]], S.lw * .3, { line: P.dark }); } });
  for (let i = 0; i < 6; i++) shape(rect(10 + i * 8, 1440 - i * 14, 150, 16), { fill: i % 2 ? P.white : P.pale, lw: S.lw * .5 });
  for (let i = 0; i < 4; i++) shape(rect(920 - i * 6, 1440 - i * 14, 150, 16), { fill: i % 2 ? P.pale : P.white, lw: S.lw * .5 });
  grain(5, 0, 1920);
}

// —— shot B: the boss in his office, the RED money ——
function shotB(t) {
  T.frame(t);
  wall('#7E7C76', 1920);
  // heavy curtains both sides, a framed painting
  for (const s of [0, 1]) { const x0 = s ? 860 : 0; shape(rect(x0, 0, 220, 1500), { fill: P.dmid, lw: S.lw, shade: () => { for (let x = x0 + 20; x < x0 + 220; x += 44) shape(rect(x, 0, 14, 1500), { fill: P.dark, stroke: false, boil: 0, alpha: .5 }); } }); }
  shape(rect(330, 180, 420, 300), { fill: P.light, lw: S.lw, shade: () => { shape(rect(350, 200, 380, 260), { fill: P.mid, stroke: false, boil: 0 }); shape(ell(540, 420, 160, 60, 20), { fill: P.dmid, stroke: false, boil: 0 }); } });
  const b = breath(t);
  boss({ x: 540, y: 1560, k: 1.38, t, sy: 1 + b * .012, sx: 1 - b * .008, eyes: { lid: .42, lx: .4, ly: .2 },
    armL: { x: -300, y: -60, rot: -.2, bend: 40, hand: 'open', gk: 2.9 }, armR: { x: 250, y: -150, rot: -1.1, bend: -30, hand: 'grab', gk: 2.9 } });
  // the desk, and on it the RED stacks of cash and a fan of bills in his hand
  shape(rect(-20, 1470, 1120, 470), { fill: P.dark, lw: S.lw, shade: () => shape(rect(-20, 1470, 1120, 28), { fill: P.dmid, stroke: false, boil: 0 }) });
  const bill = (x, y, r) => { push(); translate(x, y); rotate(r); shape(rr(-70, -32, 140, 64, 6), { fill: RED.mid, lw: S.lw * .7, shade: () => { shape(rr(-60, -24, 120, 48, 4), { fill: RED.light, stroke: false, boil: 0 }); shape(ell(0, 0, 18, 18, 14), { fill: RED.dark, stroke: false, boil: 0 }); } }); pop(); };
  for (let i = 0; i < 5; i++) bill(890, 1330 - i * 14, -.1 + i * .3);   // the fan in his right glove
  for (const [x, n] of [[180, 6], [370, 4]]) for (let i = 0; i < n; i++) { push(); translate(x, 1450 - i * 20); shape(rr(-80, -14, 160, 28, 4), { fill: i % 2 ? RED.mid : RED.light, lw: S.lw * .6 }); shape(rect(-12, -14, 24, 28), { fill: P.white, lw: S.lw * .4 }); pop(); }
  grain(9, 0, 1920);
}

window.DUR = DUR;
window.render = t => {
  t = clamp(t, 0, DUR - 1e-4);
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = '#000'; sg.fillRect(0, 0, 1080, 1920);
  T.reset();
  if (t < 5) shotA(t); else shotB(t);
  post(F, t, {});
};
window.READY = true;
