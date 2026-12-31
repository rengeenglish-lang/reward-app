/** Chapter books for ages 9 to 12: ink lines over muted washes, with people rather than cartoon animals. */
import { novelist, animal, thing, at, E, R, P, S, bar, L, T, bg, land, eyes, mouth, say, dim, glow, rnd } from './kit.js';
import { c } from './art.js';

const PEN = { line: 3, lineColor: '#2e2a35', eye: 'dot', blush: 0, fill: 'speckle', colors: {
  red: '#b8443a', orange: '#cc7f3f', yellow: '#dcb152', green: '#4f7d57', lime: '#89a75e',
  blue: '#3c648f', aqua: '#7aa6b4', pink: '#d59f9a', rose: '#bd6f78', purple: '#6a5483',
  brown: '#7b5439', tan: '#bd9166', cream: '#f0e0c0', white: '#f8f2e4', grey: '#8f959e', black: '#2e2a35',
  night: '#1e2740', dusk: '#3d4769', stone: '#6d727d', sand: '#d6c49f', moss: '#5c7a4d', rust: '#9c5236', sea: '#2f5d74' } };

export const book = novelist('novel', PEN);

const two = (f) => { f(-1); f(1); };

/** A child, standing on y, about 340 tall at size 1. */
export const kid = (x, y, s, o = {}) => {
  const { hair = 'brown', skin = 'tan', top = 'blue', legs = 'brown', shoes = 'black', mood = 'smile',
    look = [0, 0], cut = 'short', flip = 1, turn = 0, arms = [-24, -24], front } = o;
  at(x, y, s, () => {
    two((e) => bar(legs, 21, e * 19, -126, e * 23, -8));
    two((e) => E(shoes, e * 25, -5, 26, 12));
    [-1, 1].forEach((e, i) => bar(top, 19, e * 44, -222, e * (66 + Math.abs(arms[i]) * .2), -150 - arms[i]));
    S(top, -48, -236, 48, -236, 58, -120, -58, -120);
    two((e) => E(skin, e * 56, -148, 11, 13));
    if (cut === 'long') S(hair, -50, -312, -62, -170, -30, -164, -24, -254, 24, -254, 30, -164, 62, -170, 50, -312, 0, -348);
    else if (cut === 'bun') E(hair, 0, -356, 26, 22);
    else if (cut === 'curly') for (let i = 0; i < 10; i++) { const t = Math.PI + i * Math.PI / 9; E(hair, Math.cos(t) * 46, -298 + Math.sin(t) * 32, 18); }
    E(skin, 0, -286, 46, 50);
    if (cut === 'cap') { S(hair, -44, -302, -46, -326, 0, -346, 46, -326, 44, -302); P(hair, 10, -308, 76, -302, 74, -288, 10, -294); }
    else if (cut === 'curly') for (let i = 0; i < 7; i++) { const t = Math.PI + i * Math.PI / 6; E(hair, Math.cos(t) * 40, -306 + Math.sin(t) * 24, 16); }
    else S(hair, -48, -300, -44, -332, 0, -348, 44, -332, 48, -300, 18, -314, -10, -306, -34, -316);
    eyes(0, -292, 17, 7, mood, look);
    mouth(0, -262, 10, mood === 'sleep' ? 'smile' : mood);
    front?.();
  }, flip, turn);
};

/** A grown-up: taller, longer coat. */
export const grown = (x, y, s, o = {}) => kid(x, y, s * 1.26, { top: 'stone', legs: 'black', cut: 'short', ...o });

/** Walls, skirting and a floor: the back of any room. */
export const room = (wall = 'cream', floor = 'brown', horizon = 760) => {
  bg(wall); R(floor, -10, horizon, 920, 1140 - horizon, 0, { bare: 1 });
  c.save(); c.globalAlpha = .18; c.fillStyle = PEN.colors.black; c.fillRect(-10, horizon - 14, 920, 14); c.restore();
};
export const panes = (x, y, s, night) => at(x, y, s, () => {
  R('white', -150, -300, 300, 300, 6); R(night ? 'night' : 'aqua', -132, -282, 264, 264, 2);
  if (night) for (let i = 0; i < 24; i++) E('white', -120 + rnd() * 240, -270 + rnd() * 240, 2.4, 2.4, 0, { bare: 1 });
  bar('white', 13, 0, -284, 0, -18); bar('white', 13, -132, -150, 132, -150);
});
export const shelf = (x, y, w, n = 5) => at(x, y, 1, () => {
  for (let r = 0; r < n; r++) { const b = -r * 112; R('brown', -w / 2, b - 16, w, 16, 2);
    let o = -w / 2 + 14; while (o < w / 2 - 40) { const bw = 20 + rnd() * 20, bh = 62 + rnd() * 28;
      R(['red', 'blue', 'green', 'tan', 'purple', 'rust'][(rnd() * 6) | 0], o, b - 16 - bh, bw, bh, 2); o += bw + 4; } }
});
export const nightSky = (to = 1140) => { bg('night'); for (let i = 0; i < 150; i++) { const r = rnd(); E('white', rnd() * 900, rnd() * to, r * 2.6 + .9, r * 2.6 + .9, 0, { bare: 1 }); } };
export const woods = (y, k = 'moss', n = 7, from = 0) => { for (let i = 0; i < n; i++) { const x = from + i * (900 - from * 2) / (n - 1) + (rnd() - .5) * 60; at(x, y + rnd() * 40, .8 + rnd() * .7, () => T.pine(k)); } };
export const hillside = (y, k = 'moss', h = 26, f = 0) => land(k, y, h, f);
/** A cone of torchlight from (x, y) towards (tx, ty), fading as it goes. */
export const beam = (x, y, tx, ty, spread = 220) => {
  const a = Math.atan2(ty - y, tx - x), d = Math.hypot(tx - x, ty - y) * 1.35;
  const g = c.createLinearGradient(x, y, x + Math.cos(a) * d, y + Math.sin(a) * d);
  g.addColorStop(0, 'rgba(255,236,180,.46)'); g.addColorStop(.6, 'rgba(255,232,171,.2)'); g.addColorStop(1, 'rgba(255,232,171,0)');
  c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(x + Math.sin(a) * 26, y - Math.cos(a) * 26); c.lineTo(x - Math.sin(a) * 26, y + Math.cos(a) * 26);
  c.lineTo(x + Math.cos(a) * d + Math.sin(a) * spread, y + Math.sin(a) * d - Math.cos(a) * spread);
  c.lineTo(x + Math.cos(a) * d - Math.sin(a) * spread, y + Math.sin(a) * d + Math.cos(a) * spread);
  c.closePath(); c.fill(); c.restore(); glow(x, y, 150, '255,236,180', .6);
};

// ---- scenery, all composed for the 900 x 430 band above a chapter ----
/** Sky and ground. Returns the ground line so people can stand on it. */
export const field = (skyK = 'aqua', groundK = 'moss', y = 396, roll = 16) => { bg(skyK); land(groundK, y, roll, 1); return y; };
export const rainfall = (n = 60, k = '#9fc3d6') => { for (let i = 0; i < n; i++) { const x = rnd() * 940 - 20, y = rnd() * 430; L(k, 3, () => { c.moveTo(x, y); c.lineTo(x - 9, y + 34); }); } };
export const snowfall = (n = 70) => { for (let i = 0; i < n; i++) E('white', rnd() * 900, rnd() * 430, 3 + rnd() * 4, 3 + rnd() * 4, 0, { bare: 1 }); };
export const treeline = (y = 380, k = 'moss', n = 7, from = 40) => { for (let i = 0; i < n; i++) at(from + i * (900 - from * 2) / (n - 1) + (rnd() - .5) * 50, y + rnd() * 24, .5 + rnd() * .34, () => T.pine(k)); };
/** A row of houses along the back. */
export const street = (y = 392, night) => { let x = -20; while (x < 920) { const w = 150 + rnd() * 90, h = 190 + rnd() * 90;
  R(['cream', 'sand', 'tan', 'stone'][(rnd() * 4) | 0], x, y - h, w, h, 3); P('rust', x - 14, y - h, x + w + 14, y - h, x + w / 2, y - h - 54);
  for (let i = 0; i < 2; i++) R(night && rnd() > .45 ? 'yellow' : 'dusk', x + 26 + i * (w - 86), y - h + 44, 44, 50, 3); x += w + 10; } };
/** Sea meeting sand, with a few lines of swell. */
export const shoreline = (y = 300, sandY = 384, seaK = 'sea') => { bg('aqua'); R(seaK, -10, y, 920, sandY - y + 10, 0, { bare: 1 });
  for (let i = 0; i < 9; i++) L('white', 3, () => { const b = y + 14 + rnd() * (sandY - y - 20), x = rnd() * 860; c.moveTo(x, b); c.quadraticCurveTo(x + 32, b - 7, x + 64, b); }); land('sand', sandY, 7, 2); return sandY; };
/** A classroom or hall: board on the wall, a desk or two. */
export const classroom = (y = 392) => { room('cream', 'brown', y); R('moss', 230, 60, 440, 190, 6); R('white', 250, 80, 400, 150, 2); };
export const bus = (x, y, s, k = 'yellow') => at(x, y, s, () => { R(k, -230, -190, 460, 160, 18);
  for (let i = 0; i < 4; i++) R('aqua', -202 + i * 104, -168, 82, 72, 6); R('cream', -230, -118, 460, 18, 2);
  for (const e of [-150, 150]) { E('black', e, -22, 36); E('grey', e, -22, 15); } E('yellow', 226, -156, 12); });
export const ferry = (x, y, s, k = 'white') => at(x, y, s, () => { P(k, -250, -60, 250, -60, 196, 20, -196, 20); R(k, -150, -150, 300, 92, 8);
  for (let i = 0; i < 5; i++) R('aqua', -126 + i * 54, -134, 40, 44, 4); R('red', -22, -254, 44, 106, 6); R('black', -22, -254, 44, 26, 4); });
export const lamppost = (x, y, s, lit) => at(x, y, s, () => { bar('black', 11, 0, 0, 0, -300); bar('black', 9, 0, -300, 44, -316); E(lit ? 'yellow' : 'grey', 54, -312, 24, 18); if (lit) glow(54 * s + x, -312 * s + y, 110 * s, '255,214,120', .5); });

export { animal, thing, at, E, R, P, S, bar, L, T, bg, land, eyes, mouth, say, dim, glow, rnd };
