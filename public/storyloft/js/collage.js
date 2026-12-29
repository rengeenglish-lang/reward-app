/** Five original stories for ages 3 to 5, with pictures cut from painted paper: brushy colour, snipped edges, plenty of white. */
import { c } from './art.js';

// ---- painted paper ----
const PAINTS = {
  red: ['#cf2e27', '#ea5a2e', '#a51d28', '#f08a4b'], orange: ['#ee7a22', '#f8a63a', '#d2541c', '#f7c05a'], yellow: ['#f6c223', '#fbdc5c', '#e89c1a', '#fff0a0'],
  green: ['#3f9142', '#7dbb42', '#1f6b3f', '#b5d455'], lime: ['#9cc63b', '#cfe06a', '#6fa534', '#eef0a0'], blue: ['#1f6fb8', '#3f9fd8', '#164a8c', '#7cc6e6'], navy: ['#1f3470', '#34569c', '#141f4c', '#5f7fc0'],
  aqua: ['#4fb8c4', '#8fdad8', '#2b8f9f', '#c8f0e4'], purple: ['#7a4a9c', '#a878c0', '#55307a', '#d0a4d8'], pink: ['#ec7f9c', '#f8b4c0', '#d2557c', '#ffd8d8'], brown: ['#8a5230', '#b0743e', '#603620', '#cc985a'],
  tan: ['#dcae74', '#efcf9c', '#c08a50', '#f8e4c0'], grey: ['#8d94a0', '#b4bac2', '#666e7c', '#d4d8dc'], white: ['#f6f3ea', '#ffffff', '#e2e2da', '#d6e2e6'], black: ['#26242c', '#44404c', '#131218', '#5a5664'],
};
let seed = 1;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const tiles = new Map();
function tile(name) {
  if (tiles.has(name)) return tiles.get(name);
  const keep = seed; seed = name.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) % 99991 + 1;
  const S = 420, t = Object.assign(document.createElement('canvas'), { width: S, height: S }), x = t.getContext('2d'), p = PAINTS[name];
  x.fillStyle = p[0]; x.fillRect(0, 0, S, S); x.lineCap = 'round';
  // Broad strokes made of bristles, wrapped round the edges so that the sheet repeats without a seam.
  for (let i = 0; i < 74; i++) {
    const px = rnd() * S, py = rnd() * S, len = 70 + rnd() * 190, lean = (rnd() - .5) * 60, bend = (rnd() - .5) * 50, wide = 5 + Math.floor(rnd() * 9), k = p[1 + Math.floor(rnd() * 3)];
    x.strokeStyle = k;
    for (let b = 0; b < wide; b++) { x.globalAlpha = .12 + rnd() * .34; x.lineWidth = 1.5 + rnd() * 4; const o = b * 4.4, cut = rnd() * 24; for (const ox of [0, -S]) for (const oy of [0, -S]) { if ((ox && px + len < S) || (oy && py + 90 < S)) continue; x.beginPath(); x.moveTo(px + ox + cut, py + oy + o); x.quadraticCurveTo(px + ox + len / 2, py + oy + o + bend, px + ox + len - cut, py + oy + o + lean); x.stroke(); } }
  }
  for (let i = 0; i < 60; i++) { x.globalAlpha = .25 + rnd() * .3; x.fillStyle = p[1 + i % 3]; x.beginPath(); x.arc(12 + rnd() * (S - 24), 12 + rnd() * (S - 24), .8 + rnd() * 3.4, 0, 7); x.fill(); }
  seed = keep; tiles.set(name, t); return t;
}
/** Cut a shape out of a painted sheet and lay it down. pts: x, y, x, y ... */
export function cut(name, pts, { smooth, flat } = {}) {
  const path = (dx, dy) => {
    c.beginPath(); const n = pts.length / 2, P = (i) => [pts[(i % n) * 2] + dx, pts[(i % n) * 2 + 1] + dy];
    if (smooth) { let [ax, ay] = P(0), [bx, by] = P(1); c.moveTo((ax + bx) / 2, (ay + by) / 2); for (let i = 1; i <= n; i++) { [ax, ay] = P(i); [bx, by] = P(i + 1); c.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2); } } else for (let i = 0; i < n; i++) c.lineTo(...P(i));
    c.closePath();
  };
  if (!flat) { c.fillStyle = 'rgba(50,35,25,.17)'; path(3, 5); c.fill(); }
  const sheet = c.createPattern(tile(name), 'repeat'), turn = (rnd() - .5) * 1.5;
  sheet.setTransform(new DOMMatrix().translate(rnd() * 400, rnd() * 400).rotate(turn * 57)); c.fillStyle = sheet; path(0, 0); c.fill();
}
export const blob = (name, x, y, a, b = a, turn = 0, { n = 17, rough = .035, flat } = {}) => { const p = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, k = 1 + (rnd() - .5) * 2 * rough, u = Math.cos(t) * a * k, v = Math.sin(t) * b * k; p.push(x + u * Math.cos(turn) - v * Math.sin(turn), y + u * Math.sin(turn) + v * Math.cos(turn)); } cut(name, p, { flat }); };
/** A ribbon of paper along a bend, from width w0 to w1. */
export const strip = (name, x0, y0, cx, cy, x1, y1, w0, w1 = w0) => { const L = [], R = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1, dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy), d = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) / 2 * (1 + (rnd() - .5) * .14); L.push(x - dy / d * w, y + dx / d * w); R.unshift(y - dx / d * w); R.unshift(x + dy / d * w); } cut(name, [...L, ...R]); };
/** Crayon marks. */
export const marks = (color, x, y, a, b, n, len, turn = 0, w = 3) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < n; i++) { const t = rnd() * 6.28, r = Math.sqrt(rnd()) * .86, px = x + Math.cos(t) * a * r, py = y + Math.sin(t) * b * r, q = turn + (rnd() - .5) * .5, l = len * (.6 + rnd() * .7); c.moveTo(px, py); c.lineTo(px + Math.cos(q) * l, py + Math.sin(q) * l); } c.stroke(); };
export const curve = (color, w, draw) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); draw(); c.stroke(); };
export const at = (x, y, s, draw, flip = 1, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(s * flip, s); draw(); c.restore(); };
export const eye = (x, y, r, ring = 'lime', shut) => { if (shut) return curve('#1c1a22', r * .32, () => c.arc(x, y - r * .3, r * .85, .35, 2.8)); blob('white', x, y, r * 1.25, r * 1.2, 0, { n: 12 }); blob(ring, x, y, r * .92, r * .92, 0, { n: 11, flat: 1 }); blob('black', x + r * .1, y, r * .55, r * .6, 0, { n: 10, flat: 1 }); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + r * .3, y - r * .22, r * .18, 0, 7); c.fill(); };
export const paper = (name, y0 = 0, y1 = 1120) => { const p = [-20, y1]; for (let x = -20; x <= 920; x += 47) p.push(x, y0 ? y0 + (rnd() - .5) * 16 : -20); p.push(920, y1); cut(name, p); };
export const land = (name, y, h, phase = 0) => { const p = [-20, 1140]; for (let x = -20; x <= 920; x += 47) p.push(x, y - Math.sin(x / 900 * 5 + phase) * h + (rnd() - .5) * 9); p.push(920, 1140); cut(name, p); };
export const sunny = (x, y, r) => { for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283 + .1, k = r * (1.55 + rnd() * .2); cut(i % 2 ? 'orange' : 'yellow', [x + Math.cos(a - .15) * r * 1.08, y + Math.sin(a - .15) * r * 1.08, x + Math.cos(a) * k, y + Math.sin(a) * k, x + Math.cos(a + .15) * r * 1.08, y + Math.sin(a + .15) * r * 1.08]); } blob('yellow', x, y, r, r, 0, { n: 22 }); blob('orange', x, y, r * .66, r * .66, 0, { n: 18, flat: 1 }); };
export const moony = (x, y, r) => { lit = [x, y, r]; blob('yellow', x, y, r, r, 0, { n: 24 }); blob('white', x - r * .1, y - r * .06, r * .8, r * .8, 0, { n: 20, flat: 1 }); };
let lit; // the moon on this page
export const star = (x, y, r) => { if (lit && Math.hypot(x - lit[0], y - lit[1]) < lit[2] + r + 14) return; const p = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - 1.57, q = (i % 2 ? r * .45 : r) * (.9 + rnd() * .2); p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } cut('yellow', p); };
export const cloud = (x, y, s, k = 'white') => at(x, y, s, () => { blob(k, -66, 6, 58, 40); blob(k, 60, 8, 64, 38); blob(k, -6, -16, 66, 54); });

// ---- things that grow ----
export const leaf = (k, x, y, s, turn = 0) => at(x, y, s, () => { const p = []; for (let i = 0; i <= 8; i++) p.push(-60 + i * 15, -Math.sin(i / 8 * Math.PI) * 32 * (1 + (rnd() - .5) * .14)); for (let i = 7; i > 0; i--) p.push(-60 + i * 15, Math.sin(i / 8 * Math.PI) * 32 * (1 + (rnd() - .5) * .14)); cut(k, p); curve('rgba(60,30,20,.55)', 3.4, () => { c.moveTo(-84, 0); c.lineTo(50, 0); for (const v of [-26, 0, 24]) { c.moveTo(v, 0); c.lineTo(v + 17, -15); c.moveTo(v, 0); c.lineTo(v + 17, 15); } }); }, 1, turn);
export const blades = (y, n = 17, k = 'green') => { for (let i = 0; i < n; i++) { const x = i * 900 / n + rnd() * 34, h = 46 + rnd() * 62; cut(i % 3 ? k : 'lime', [x - 9, y + 40, x + (rnd() - .5) * 38, y - h, x + 11, y + 40]); } };
export const apple = (x, y, s) => at(x, y, s, () => { blob('red', -9, 0, 25, 28); blob('red', 11, 0, 24, 27, 0, { flat: 1 }); strip('brown', 1, -22, 2, -34, 9, -43, 6); cut('green', [8, -36, 26, -51, 40, -40, 23, -30]); });
export const blossom = (x, y, s, k = 'pink') => at(x, y, s, () => { for (let i = 0; i < 5; i++) blob(k, Math.cos(i * 1.257) * 16, Math.sin(i * 1.257) * 16, 14, 13, 0, { n: 9 }); blob('yellow', 0, 0, 8, 8, 0, { n: 8, flat: 1 }); });
const SPOTS = [[-190, -470], [-90, -560], [40, -590], [160, -530], [225, -430], [-240, -370], [-110, -420], [20, -470], [120, -400], [-20, -350], [-175, -300], [200, -320]];
export const tree = (x, y, s, wear) => at(x, y, s, () => {
  cut('brown', [-52, 0, -30, -150, -36, -290, 34, -290, 32, -150, 60, 0]); marks('rgba(50,25,15,.5)', 0, -140, 30, 140, 24, 32, 1.57);
  for (const [a, b, u, v, w] of [[-10, -260, -90, -330, -210, -380, 0], [0, -270, -40, -420, -100, -530, 0], [6, -270, 30, -420, 40, -560, 0], [14, -262, 90, -330, 200, -430, 0], [18, -240, 110, -270, 210, -310, 0]].map((q) => [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]], 0, 0])) strip('brown', ...a, ...b, ...u, 40, 13);
  if (wear === 'leaves' || wear === 'apples') { SPOTS.forEach(([a, b], i) => blob(i % 3 ? 'green' : 'lime', a, b, 88, 76, i)); for (let i = 0; i < 20; i++) leaf(i % 2 ? 'lime' : 'green', -230 + rnd() * 450, -590 + rnd() * 310, .5, rnd() * 6); }
  if (wear === 'apples') SPOTS.forEach(([a, b], i) => apple(a + 14, b + 10, i % 2 ? 1.1 : .95));
  if (wear === 'blossom') { SPOTS.forEach(([a, b], i) => blob(i % 2 ? 'pink' : 'white', a, b, 62, 52, i)); for (let i = 0; i < 40; i++) blossom(-250 + rnd() * 500, -620 + rnd() * 350, .95 + rnd() * .5, i % 3 ? 'pink' : 'white'); }
  if (wear === 'snow') for (const [a, b, w] of [[-190, -392, 62], [-100, -540, 48], [40, -570, 46], [200, -442, 58], [205, -324, 50], [-40, -400, 30], [70, -400, 34], [0, -296, 56]]) blob('white', a, b, w, 23);
});

// ---- animals ----
export const hedgehog = (x, y, s, { flip = 1, shut, turn = 0 } = {}) => at(x, y, s, () => {
  for (const f of [-62, -20, 52, 84]) blob('tan', f, -10, 23, 14);
  for (const [r, n, k] of [[150, 21, 'brown'], [126, 19, 'black'], [102, 17, 'brown'], [76, 13, 'tan'], [50, 10, 'brown']]) for (let i = 0; i < n; i++) { const a = 2.95 + (i + rnd() * .4) / n * 2.95, R = r * (1 + (rnd() - .5) * .12), q = .13 + 5 / r; cut(k, [-16 + Math.cos(a - q) * (r - 54), -72 + Math.sin(a - q) * (r - 54) * .86, -16 + Math.cos(a) * R, -72 + Math.sin(a) * R * .9, -16 + Math.cos(a + q) * (r - 54), -72 + Math.sin(a + q) * (r - 54) * .86], { flat: r < 110 }); }
  blob('brown', -20, -54, 104, 50); marks('rgba(250,225,180,.7)', -30, -60, 88, 36, 34, 22, -2.2);
  cut('tan', [52, -104, 98, -106, 134, -78, 170, -46, 164, -32, 104, -14, 48, -20, 34, -62]); blob('brown', 70, -104, 17, 18); blob('pink', 70, -103, 9, 10, 0, { flat: 1 }); blob('black', 170, -43, 13, 12); eye(108, -70, 12, 'aqua', shut); curve('#4a2a1c', 4, () => c.arc(134, -36, 14, .3, 1.9)); }, flip, turn);
export const bird = (x, y, s, { k = 'blue', flip = 1, fly, turn = 0 } = {}) => at(x, y, s, () => { for (const [a, b] of [[-128, -78], [-136, -54], [-122, -30]]) cut(k, [-48, -58, a, b - 11, a + 8, b + 10, -46, -36]); blob(k, 0, -48, 66, 42, -.1); blob('orange', 22, -34, 42, 26, -.2); blob(k, 56, -84, 34, 31); cut('yellow', [82, -96, 122, -80, 82, -70]); eye(62, -88, 9, 'yellow'); if (fly) { for (const q of [0, 1, 2]) cut(q % 2 ? 'aqua' : k, [-34 + q * 16, -62, -86 + q * 30, -168 + q * 9, -54 + q * 32, -176 + q * 9, 6 + q * 10, -62]); } else { blob('aqua', -12, -52, 40, 20, .2); marks('rgba(20,30,80,.6)', -12, -52, 34, 14, 12, 16, 0); for (const f of [-6, 14]) curve('#d2741c', 6, () => { c.moveTo(f, -10); c.lineTo(f, 14); c.lineTo(f + 13, 16); }); } }, flip, turn);
export const snail = (x, y, s, flip = 1) => at(x, y, s, () => { cut('tan', [-130, 0, -84, -28, 40, -34, 72, -98, 104, -122, 132, -100, 126, -40, 92, -2]); for (const [a, b] of [[92, 80], [116, 136]]) { strip('tan', a, -110, a, -140, b, -166, 11, 7); blob('black', b, -168, 9, 9); } blob('red', -20, -86, 76, 74); blob('orange', -18, -84, 56, 54, 0, { flat: 1 }); blob('yellow', -15, -82, 36, 35, 0, { flat: 1 }); blob('red', -13, -81, 17, 17, 0, { flat: 1 }); eye(108, -92, 9, 'aqua'); curve('#4a2a1c', 4, () => c.arc(114, -74, 11, .3, 2.2)); }, flip);
export const bee = (x, y, s, flip = 1) => at(x, y, s, () => { blob('aqua', -12, -36, 19, 34, -.45); blob('white', 14, -38, 18, 34, .35); blob('yellow', 0, 0, 44, 29); for (const f of [-18, 2, 20]) cut('black', [f - 6, -26, f + 6, -27, f + 7, 26, f - 5, 27], { flat: 1 }); blob('black', 44, -2, 20, 20); eye(49, -5, 8, 'yellow'); }, flip);
export const fox = (x, y, s, { flip = 1, shut, pose, sad, open, wet } = {}) => at(x, y, s, () => {
  if (pose === 'sleep') { blob('orange', 0, -62, 140, 66); blob('red', -34, -76, 80, 40, .1, { flat: 1 }); strip('orange', -104, -40, -60, 26, 72, -16, 54, 66); cut('white', [56, -46, 128, -40, 156, -12, 118, 10, 60, 16]); }
  else {
    strip('orange', -92, -104, pose === 'run' ? -190 : -176, pose === 'run' ? -150 : -90, pose === 'run' ? -262 : -196, pose === 'run' ? -128 : -210, 34, 70); blob('white', pose === 'run' ? -270 : -200, pose === 'run' ? -126 : -224, 36, 28, pose === 'run' ? .1 : 1.3);
    const L = pose === 'run' ? [[-70, -70, -120, -30, -160, -6], [-44, -70, -70, -30, -96, 0], [62, -70, 110, -44, 150, -10], [84, -76, 140, -60, 184, -34]] : [[-74, -60, -78, -30, -76, 0], [-42, -60, -40, -30, -42, 0], [48, -60, 48, -30, 46, 0], [80, -60, 82, -30, 82, 0]];
    L.forEach((l, i) => { strip(i % 2 ? 'orange' : 'red', ...l, 34, 24); blob('black', l[4] + 6, l[5] - 4, 21, 13); });
    blob('orange', 0, -104, 124, 58, -.05); blob('red', -40, -112, 66, 36, .1, { flat: 1 }); blob('white', 78, -88, 40, 40, 0, { flat: 1 });
  }
  marks('rgba(120,35,15,.55)', -20, pose === 'sleep' ? -72 : -108, 92, 36, 42, 22, .1);
  const [hx, hy] = pose === 'sleep' ? [104, -74] : [112, -186]; c.save(); c.translate(hx, hy);
  for (const e of [-1, 1]) { cut('orange', [e * 66, -24, e * 62, -112, e * 12, -58]); cut('black', [e * 56, -52, e * 57, -96, e * 30, -64], { flat: 1 }); }
  cut('orange', [-76, -30, -34, -64, 34, -64, 76, -30, 48, 26, 0, 62, -48, 26]); cut('white', [-74, -14, -22, 2, 0, 24, 22, 2, 74, -14, 48, 28, 0, 62, -48, 28]); blob('black', 0, 40, 15, 12); eye(-29, -14, 12, 'lime', shut); eye(29, -14, 12, 'lime', shut);
  if (sad) { curve('#3a1c12', 5, () => { c.moveTo(-46, -36); c.lineTo(-20, -44); c.moveTo(46, -36); c.lineTo(20, -44); c.moveTo(14, 66); c.arc(0, 70, 14, -.4, -2.74, true); }); blob('blue', -36, 14, 8, 12); } else if (open) { blob('red', 0, 66, 18, 21); } else curve('#3a1c12', 5, () => { c.moveTo(-15, 54); c.quadraticCurveTo(-6, 64, 0, 53); c.quadraticCurveTo(6, 64, 15, 54); });
  c.restore(); if (wet) for (const [a, b] of [[20, -300], [190, -290], [230, -190], [-60, -210], [-120, -300]]) cut('blue', [a, b - 18, a + 10, b + 4, a, b + 14, a - 10, b + 4]); }, flip);
export const whale = (x, y, s, { flip = 1, spout = 1, k = 'blue', turn = 0 } = {}) => at(x, y, s, () => {
  cut(k, [-236, -40, -320, -150, -392, -140, -350, -60, -400, 10, -326, 16, -228, 34]);
  cut(k, [-270, -50, -160, -130, 0, -168, 150, -156, 246, -86, 268, 6, 210, 84, 60, 120, -100, 100, -220, 44], { smooth: 1 }); blob('navy', -10, -76, 170, 56, -.05, { flat: 1 }); marks('rgba(190,228,244,.6)', -20, -60, 210, 70, 70, 26, .05);
  cut('white', [-60, 76, 90, 60, 244, 26, 206, 88, 70, 122, -50, 110], { smooth: 1 }); curve('rgba(31,52,112,.6)', 4, () => { for (let i = 0; i < 6; i++) { c.moveTo(-10 + i * 36, 74 - i * 5); c.quadraticCurveTo(20 + i * 34, 92 - i * 4, 34 + i * 30, 108 - i * 6); } });
  cut('navy', [10, 60, 80, 62, 66, 150, 10, 188, -6, 120]); eye(170, -22, 17, 'yellow'); curve('#141f4c', 6, () => { c.moveTo(262, 18); c.quadraticCurveTo(212, 44, 168, 26); });
  if (spout) for (const [a, b] of [[-80, -130], [-34, -176], [30, -180], [78, -132]]) strip('aqua', 60, -164, 60 + a * .3, -164 + b, 60 + a, -164 + b * .72, 13, 24); }, flip, turn);
export const fishy = (x, y, s, k = 'orange', k2 = 'yellow', flip = 1) => at(x, y, s, () => { cut(k2, [-44, 0, -96, -42, -84, 0, -98, 40]); cut(k2, [-16, -30, 6, -64, 34, -28]); blob(k, 0, 0, 62, 38); for (const f of [-22, 2]) cut(k2, [f - 7, -33, f + 7, -34, f + 10, 33, f - 4, 34], { flat: 1 }); eye(34, -8, 10, 'aqua'); }, flip);
export const crab = (x, y, s) => at(x, y, s, () => { for (const e of [-1, 1]) { for (let i = 0; i < 3; i++) strip('orange', e * 70, -40 + i * 12, e * (130 + i * 5), -60 + i * 26, e * (138 - i * 8), 10 + i * 6, 17, 9); strip('red', e * 74, -70, e * 142, -92, e * 134, -150, 24, 18); cut('red', [e * 114, -148, e * 88, -206, e * 124, -224, e * 128, -184, e * 146, -226, e * 182, -194, e * 158, -146]); strip('orange', e * 28, -96, e * 30, -122, e * 34, -140, 13, 10); } blob('red', 0, -54, 104, 60); marks('rgba(255,220,150,.75)', 0, -58, 82, 40, 26, 12, 1.2, 5); for (const e of [-34, 34]) eye(e, -146, 16, 'yellow'); curve('#5a1018', 6, () => c.arc(0, -56, 28, .4, 2.74)); });
export const octopus = (x, y, s) => at(x, y, s, () => { for (const [i, e] of [-1, 1].flatMap((e) => [0, 1, 2, 3].map((i) => [i, e]))) { const q = [[250, -250, 300, -330], [290, -110, 330, -170], [250, 30, 316, 6], [90, 110, 160, 146]][i]; strip(i % 2 ? 'purple' : 'pink', e * (36 + (3 - i) * 13), -56 + i * 8, e * q[0] * .72, q[1] * .4 + 80, e * q[2], q[3], 48, 16); for (let d = 0; d < 3; d++) { const t = .45 + d * .2, u = 1 - t; blob('white', u * u * e * (36 + (3 - i) * 13) + 2 * u * t * e * q[0] * .72 + t * t * e * q[2], u * u * (-56 + i * 8) + 2 * u * t * (q[1] * .4 + 80) + t * t * q[3], 7, 7, 0, { n: 8, flat: 1 }); } } blob('purple', 0, -140, 104, 120); marks('rgba(255,215,240,.6)', 0, -190, 76, 56, 30, 14, 1.57, 5); eye(-36, -112, 20, 'yellow'); eye(36, -112, 20, 'yellow'); curve('#30164a', 6, () => c.arc(0, -78, 27, .35, 2.8)); });
export const turtle = (x, y, s, { flip = 1, turn = 0 } = {}) => at(x, y, s, () => { cut('lime', [60, -34, 142, -150, 172, -128, 116, -10]); cut('lime', [-84, -20, -160, 56, -128, 76, -52, 14]); cut('lime', [50, 10, 96, 86, 62, 100, 12, 26]); blob('lime', 154, -44, 46, 36); eye(166, -52, 11, 'orange'); curve('#1f4a2c', 5, () => c.arc(172, -36, 16, .3, 1.7)); blob('green', 0, -34, 126, 82); for (const [a, b, r, k] of [[0, -40, 38, 'yellow'], [-62, -50, 26, 'brown'], [62, -50, 26, 'brown'], [-32, -90, 21, 'lime'], [34, -90, 21, 'lime'], [-34, 12, 23, 'lime'], [34, 12, 23, 'lime']]) blob(k, a, b, r, r * .84, 0, { n: 7, flat: 1 }); }, flip, turn);
export const jelly = (x, y, s, k = 'pink') => at(x, y, s, () => { for (let i = 0; i < 7; i++) strip(i % 2 ? 'white' : k, -72 + i * 24, 0, -110 + i * 26 + rnd() * 40, 90, -80 + i * 26, 170 + rnd() * 70, 15, 6); cut(k, [-110, 10, -104, -70, -54, -126, 0, -138, 54, -126, 104, -70, 110, 10, 60, -4, 20, 12, -20, -4, -62, 12]); marks('rgba(255,255,255,.7)', 0, -66, 70, 40, 24, 16, 1.57, 4); eye(-28, -52, 13, 'aqua'); eye(28, -52, 13, 'aqua'); curve('#7a1f44', 5, () => c.arc(0, -36, 17, .3, 2.84)); });
export const weeds = (xs, y = 830) => { for (const x of xs) { strip('green', x, y, x + 60, y - 120, x - 6, y - 230, 34, 12); strip('lime', x + 34, y, x - 20, y - 80, x + 46, y - 160, 26, 9); } };
export const deep = (k = 'aqua') => { paper(k, 0, 830); for (let i = 0; i < 9; i++) blob('white', 60 + rnd() * 780, 50 + rnd() * 560, 7 + rnd() * 9, 7 + rnd() * 9, 0, { n: 9, flat: 1 }); };
export const egg = (x, y, s, k = 'white', spots, crack, wide = 1) => at(x, y, s, () => { c.scale(wide, 1); const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, w = Math.sin(a) < 0 ? 128 : 100; p.push(Math.cos(a) * 82 * (1 + (rnd() - .5) * .03), -98 + Math.sin(a) * w * (1 + (rnd() - .5) * .03)); } c.fillStyle = 'rgba(50,35,25,.16)'; c.beginPath(); c.ellipse(6, 2, 78, 14, 0, 0, 7); c.fill(); cut(k, p); if (spots) for (const [a, b, r] of [[-34, -150, 14], [22, -176, 11], [36, -118, 17], [-14, -96, 13], [-46, -62, 14], [26, -50, 13], [4, -22, 9]]) blob(spots, a, b, r, r, 0, { n: 9, flat: 1 }); if (crack) curve('#3a2a24', 5, () => { c.moveTo(-78, -120); for (const [a, b] of [[-46, -98], [-24, -130], [4, -100], [30, -132], [52, -104], [80, -124]]) c.lineTo(a, b); }); });
export const shell = (x, y, s, k, spots) => at(x, y, s, () => { cut(k, [-104, -86, -70, -60, -42, -94, -8, -60, 26, -96, 58, -62, 100, -90, 92, -28, 56, 0, -56, 0, -92, -28]); if (spots) for (const [a, b] of [[-52, -36], [2, -30], [54, -38], [-22, -14]]) blob(spots, a, b, 10, 10, 0, { n: 8, flat: 1 }); });
export const nest = (x, y, s) => at(x, y, s, () => { for (let i = 0; i < 46; i++) { const a = -160 + rnd() * 320, b = -10 + rnd() * 54, l = 60 + rnd() * 60, t = (rnd() - .5) * .8; strip(['brown', 'tan', 'yellow'][i % 3], a - l / 2, b - Math.abs(a) * .16, a, b + 14 - Math.abs(a) * .16, a + l / 2, b + t * 34 - Math.abs(a) * .16, 9, 6); } });
export const croc = (x, y, s) => at(x, y, s, () => { strip('green', -110, -50, -220, -60, -300, -6, 66, 10); for (const f of [-80, -30, 46, 90]) { strip('green', f, -40, f + 4, -20, f + 6, 0, 32, 28); blob('lime', f + 14, -4, 23, 10); } blob('green', 0, -66, 136, 48); for (let i = 0; i < 9; i++) cut('lime', [-170 + i * 36, -84 - (i > 1 && i < 8 ? 18 : 0), -152 + i * 36, -128 - (i > 1 && i < 8 ? 14 : 0), -134 + i * 36, -84 - (i > 1 && i < 8 ? 18 : 0)]); cut('green', [104, -110, 160, -124, 310, -104, 318, -82, 120, -66]); cut('lime', [112, -60, 306, -50, 300, -28, 118, -22]); for (let i = 0; i < 6; i++) { cut('white', [150 + i * 26, -80, 161 + i * 26, -56, 172 + i * 26, -80], { flat: 1 }); cut('white', [142 + i * 26, -46, 153 + i * 26, -66, 164 + i * 26, -46], { flat: 1 }); } blob('green', 146, -126, 28, 24); eye(150, -130, 14, 'orange'); marks('rgba(20,70,40,.6)', 0, -64, 110, 34, 40, 13, 0, 4); });
export const chick = (x, y, s) => at(x, y, s, () => { for (const f of [-22, 22]) curve('#d2741c', 8, () => { c.moveTo(f, -20); c.lineTo(f, 0); c.lineTo(f + 16, 2); c.moveTo(f, 0); c.lineTo(f - 12, 3); }); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; cut(i % 2 ? 'yellow' : 'orange', [Math.cos(a - .13) * 70, -88 + Math.sin(a - .13) * 66, Math.cos(a) * 92, -88 + Math.sin(a) * 86, Math.cos(a + .13) * 70, -88 + Math.sin(a + .13) * 66]); } blob('yellow', 0, -88, 80, 74); blob('yellow', 26, -184, 54, 50); blob('orange', -26, -86, 40, 27, .3); cut('orange', [70, -198, 114, -180, 72, -164]); eye(38, -194, 12, 'aqua'); for (const t of [-.3, 0, .3]) strip('orange', 20, -230, 20 + t * 60, -256, 20 + t * 110, -268, 9, 5); });
export const dino = (x, y, s) => at(x, y, s, () => { strip('purple', -120, -110, -260, -110, -350, -14, 96, 12); for (const f of [-90, -34, 44, 96]) { strip('purple', f, -90, f, -50, f + 2, 0, 58, 50); blob('pink', f + 16, -6, 32, 13); } strip('purple', 90, -130, 200, -190, 196, -390, 108, 58); blob('purple', 0, -128, 160, 88); for (const [a, b] of [[-190, -132], [-134, -196], [-70, -226], [0, -232], [70, -226], [128, -250], [150, -320]]) cut('orange', [a - 26, b + 24, a - 6, b - 40, a + 28, b + 18]); for (const [a, b, r] of [[-70, -146, 24], [-10, -110, 19], [44, -156, 25], [-110, -96, 15], [90, -106, 17]]) blob('pink', a, b, r, r * .9, 0, { n: 9, flat: 1 }); blob('purple', 232, -402, 82, 52, .05); eye(228, -420, 17, 'lime'); blob('black', 300, -412, 5, 6, 0, { n: 7, flat: 1 }); curve('#30164a', 7, () => { c.moveTo(300, -380); c.quadraticCurveTo(262, -358, 220, -372); }); });
export const flurry = (n, y1 = 700) => { for (let i = 0; i < n; i++) { const r = 6 + rnd() * 8; blob('white', rnd() * 900, rnd() * y1, r, r, 0, { n: 8 }); } };
export const pile = (x, y, w, h, n) => { for (let i = 0; i < n; i++) { const a = (rnd() - .5) * 2, b = rnd(); leaf(['red', 'yellow', 'orange', 'brown'][i % 4], x + a * w * (1 - b * .55), y - b * h * (1 - a * a * .6), .95 + rnd() * .35, rnd() * 6.28); } };

export const teller = (key, meta) => (id, title, category, ink, pages) => ({ id: `${key}-${id}`, title, author: 'Storyloft', category, lang: 'en-GB', age: '3–5', level: 'Pre-A1', kind: 'Fiction', format: 'Picture book', big: true, ...meta, ink, pages: pages.map((p, i) => ({ ...p, draw() { lit = null; seed = 1 + i * 977 + id.charCodeAt(0) * 131; p.draw(); } })) });

const story = teller('paper');

export const collage = [
  story('hedgehog', 'Hedgehog’s Leafy Bed', 'Animals', '#6b2a17', [
    { cover: 1, title: 'Hedgehog’s Leafy Bed', draw() { paper('yellow'); for (const [k, x, y, t] of [['red', 130, 430, .6], ['orange', 760, 420, 2], ['brown', 450, 400, 1], ['red', 800, 640, 2.6], ['green', 90, 660, .2]]) leaf(k, x, y, 1.35, t); land('orange', 960, 14); hedgehog(430, 975, 2.1); pile(450, 1080, 470, 60, 22); } },
    { text: 'Brrr! It is cold. Hedgehog wants a warm bed.', draw() { cloud(690, 150, 1.4, 'grey'); cloud(200, 190, 1.1, 'aqua'); land('tan', 700, 12); hedgehog(400, 715, 1.9); blades(740, 13, 'brown'); } },
    { text: 'One red leaf. Crunch!', draw() { leaf('red', 620, 230, 2.5, -.5); land('green', 710, 10, 1); hedgehog(320, 725, 1.55); } },
    { text: 'Two yellow leaves. Crunch, crunch!', draw() { leaf('yellow', 250, 190, 2, .4); leaf('yellow', 640, 250, 2, -.6); land('green', 710, 10, 2); hedgehog(560, 725, 1.5, { flip: -1 }); } },
    { text: 'Three orange leaves. Crunch, crunch, crunch!', draw() { leaf('orange', 190, 170, 1.8, .5); leaf('orange', 470, 240, 1.8, -.2); leaf('orange', 730, 150, 1.8, -.8); land('green', 710, 10, 3); hedgehog(340, 725, 1.5); } },
    { text: 'Uh-oh! Here comes the wind. Whoosh!', draw() { for (const [y, k] of [[150, 'aqua'], [300, 'blue'], [470, 'aqua']]) { strip(k, -30, y, 280, y - 110, 520, y + 20, 34, 30); strip(k, 516, y + 20, 700, y + 110, 860, y - 40, 30, 8); } for (let i = 0; i < 13; i++) leaf(['red', 'yellow', 'orange'][i % 3], 260 + rnd() * 600, 70 + rnd() * 480, .95, rnd() * 6); land('green', 720, 10); hedgehog(230, 735, 1.35); } },
    { text: '“We can help!” say Bird and Snail.', draw() { bird(640, 340, 1.7, { fly: 1, flip: -1 }); leaf('red', 470, 300, 1.2, .3); land('green', 710, 10, 2); snail(690, 730, 1.35, -1); leaf('yellow', 700, 520, 1.1, -.2); hedgehog(230, 730, 1.3); } },
    { text: 'So many leaves! A big, big bed.', draw() { sunny(730, 170, 66); land('green', 720, 8, 1); pile(400, 750, 330, 260, 60); hedgehog(390, 480, 1.15); bird(760, 700, .95, { flip: -1 }); } },
    { text: 'Soft and warm. Goodnight, Hedgehog.', draw() { paper('navy', 0, 830); moony(710, 170, 88); for (const [x, y] of [[120, 130], [330, 90], [480, 220], [220, 290], [830, 340]]) star(x, y, 24); land('brown', 730, 8); hedgehog(430, 700, 1.75, { shut: 1 }); pile(430, 790, 400, 100, 40); } },
    { cover: 1, back: 1, title: 'See you in spring!', draw() { paper('navy'); moony(450, 460, 130); for (let i = 0; i < 9; i++) star(60 + rnd() * 780, 260 + rnd() * 460, 20); land('brown', 940, 12); pile(450, 1040, 380, 170, 50); } },
  ]),
  story('egg', 'Who Is in the Egg?', 'Animals', '#1f3470', [
    { cover: 1, title: 'Who Is in the Egg?', draw() { paper('aqua'); land('lime', 900, 16, 1); nest(450, 960, 1.9); egg(290, 960, 1.6, 'white', 'blue'); egg(610, 960, 1.6, 'yellow', 'red'); egg(450, 990, 2.05, 'pink', 'purple'); nest(450, 1010, 1.8); } },
    { text: 'Look! Eggs! One, two, three, four.', draw() { land('lime', 690, 10, 1); egg(130, 720, 1, 'white'); egg(300, 725, 1.15, 'lime', 'brown', 0, 1.15); egg(500, 725, 1.6, 'yellow', 'green', 0, .74); egg(735, 735, 1.8, 'pink', 'purple'); blades(770, 14); } },
    { text: 'A little white egg. Tap, tap! Who is in the egg?', draw() { nest(450, 660, 2); egg(450, 650, 1.6, 'white', '', 1); nest(450, 680, 1.9); } },
    { text: 'A chick! Cheep, cheep!', draw() { sunny(140, 140, 58); land('lime', 710, 10); shell(690, 740, 1.4, 'white'); chick(380, 720, 2.1); } },
    { text: 'A round green egg. Tap, tap! Who is in the egg?', draw() { paper('tan', 610, 830); egg(450, 705, 2.35, 'lime', 'brown', 1, 1.24); for (const x of [120, 210, 720, 800]) blob('white', x, 730 + (x % 3) * 12, 24, 15); } },
    { text: 'A turtle! Swish, swish!', draw() { paper('aqua', 250, 640); paper('tan', 610, 830); shell(740, 740, 1.3, 'lime', 'brown'); turtle(380, 530, 1.9); } },
    { text: 'A long yellow egg. Tap, tap! Who is in the egg?', draw() { blades(650, 18); land('green', 640, 10); egg(450, 725, 3, 'yellow', 'green', 1, .74); blades(780, 16, 'lime'); } },
    { text: 'A crocodile! Snap, snap!', draw() { sunny(760, 140, 60); land('tan', 640, 10); croc(440, 690, 1.35); shell(180, 765, 1.1, 'yellow', 'green'); blades(790, 12); } },
    { text: 'A very, very big egg! TAP! TAP! Who is it?', draw() { land('orange', 700, 10, 2); egg(450, 760, 3.3, 'pink', 'purple', 1); chick(120, 770, .85); } },
    { cover: 1, back: 1, title: 'A dinosaur! Roar!', draw() { paper('yellow'); land('green', 920, 14, 1); dino(420, 960, 1.45); shell(200, 1060, 1.3, 'pink', 'purple'); chick(740, 1040, .9); } },
  ]),
  story('whale', 'Hello, Says Whale', 'Animals', '#141f4c', [
    { cover: 1, title: 'Hello, Says Whale', draw() { paper('white'); paper('aqua', 700, 1140); whale(470, 730, 1.35); paper('blue', 860, 1140); fishy(180, 1000, 1.1); fishy(700, 1030, .9, 'red', 'pink', -1); } },
    { text: 'Big Whale is singing. “Hellooo!”', draw() { paper('aqua', 470, 830); whale(450, 470, 1.25); paper('blue', 640, 830); } },
    { text: '“Click, click!” says Crab. Hello, Crab!', draw() { deep(); land('tan', 660, 10); crab(450, 660, 1.75); weeds([70, 780]); } },
    { text: 'Octopus is waving eight arms. Hello, Octopus!', draw() { deep(); land('tan', 740, 10, 1); octopus(450, 560, 1.3); } },
    { text: 'Turtle swims slowly. Hello, Turtle!', draw() { deep('blue'); turtle(410, 400, 2.1, { turn: -.15 }); weeds([60, 760, 820]); } },
    { text: 'Swish, swish, swish! Hello, little fish!', draw() { deep(); [[170, 170, 'orange', 'yellow'], [430, 130, 'red', 'pink'], [700, 210, 'yellow', 'orange'], [250, 380, 'purple', 'pink'], [540, 350, 'orange', 'red'], [770, 470, 'red', 'yellow'], [160, 590, 'yellow', 'green'], [450, 570, 'pink', 'purple']].forEach(([x, y, a, b]) => fishy(x, y, 1.12, a, b)); weeds([640, 760]); } },
    { text: 'Jellyfish is dancing. Hello, Jellyfish!', draw() { deep('navy'); jelly(430, 330, 1.7); jelly(140, 270, .7, 'yellow'); jelly(770, 420, .8, 'orange'); } },
    { text: 'Shhh! A little voice. “Hellooo!” Who is it?', draw() { deep('blue'); whale(170, 330, 1.15, { spout: 0, k: 'navy' }); land('green', 640, 10); weeds([560, 640, 720, 800], 810); eye(690, 560, 15, 'yellow'); eye(742, 560, 15, 'yellow'); } },
    { text: 'It is Baby Whale! “Hello, Mummy!”', draw() { deep(); whale(400, 300, 1.12, { spout: 0 }); whale(600, 600, .62, { flip: -1, spout: 0, turn: .12 }); weeds([60, 130]); } },
    { cover: 1, back: 1, title: 'Hello to you, too!', draw() { paper('navy'); moony(720, 360, 80); for (let i = 0; i < 8; i++) star(60 + rnd() * 600, 240 + rnd() * 330, 20); paper('blue', 790, 1140); whale(440, 800, 1, { spout: 1 }); paper('aqua', 920, 1140); } },
  ]),
  story('tree', 'What Is the Tree Wearing?', 'Science', '#1d4a2c', [
    { cover: 1, title: 'What Is the Tree Wearing?', draw() { paper('aqua'); land('lime', 960, 14, 1); tree(450, 1040, 1.05, 'apples'); bird(150, 1010, 1.1); } },
    { text: 'It is spring. The tree is wearing pink flowers.', draw() { land('lime', 720, 10, 1); tree(450, 770, 1.12, 'blossom'); } },
    { text: 'Here come the bees. Buzz, buzz, buzz!', draw() { strip('brown', 900, 380, 560, 330, 120, 460, 54, 18); for (let i = 0; i < 15; i++) blossom(130 + i * 53, 440 - Math.sin(i / 4) * 80 + rnd() * 50, 1.9 + rnd() * .7, i % 3 ? 'pink' : 'white'); bee(230, 200, 1.7); bee(560, 150, 1.4, -1); bee(440, 650, 1.8); } },
    { text: 'It is summer. The tree is wearing green leaves.', draw() { sunny(130, 130, 62); land('green', 720, 10, 1); tree(470, 770, 1.12, 'leaves'); } },
    { text: 'Here come the birds. Tweet, tweet, tweet!', draw() { strip('brown', -10, 520, 400, 440, 910, 560, 44, 30); for (let i = 0; i < 15; i++) leaf(i % 2 ? 'green' : 'lime', 40 + i * 60, 560 + (i % 3) * 40, 1, .6 + rnd() * 2); bird(170, 478, 1.05); bird(450, 462, 1.05, { k: 'red' }); bird(730, 486, 1.05, { k: 'purple', flip: -1 }); } },
    { text: 'It is autumn. The tree is wearing red apples.', draw() { land('orange', 720, 10, 1); tree(450, 770, 1.12, 'apples'); apple(140, 750, 1.3); apple(780, 760, 1.3); } },
    { text: 'Here comes Hedgehog. Munch, munch, munch!', draw() { land('orange', 680, 10, 2); hedgehog(330, 710, 1.75); apple(720, 650, 3); for (const [k, x, y, t] of [['red', 150, 170, .5], ['yellow', 480, 120, 2], ['orange', 770, 250, 1]]) leaf(k, x, y, 1.3, t); } },
    { text: 'It is winter. The tree is wearing white snow.', draw() { paper('blue', 0, 830); land('white', 710, 12, 1); tree(450, 770, 1.12, 'snow'); flurry(46); } },
    { text: 'Shhh! The tree is sleeping. What is next?', draw() { paper('navy', 0, 830); moony(180, 170, 80); for (let i = 0; i < 8; i++) star(i * 74 + 330, 50 + rnd() * 90, 18); land('white', 710, 12, 2); tree(560, 770, .94, 'snow'); fox(190, 740, .85, { pose: 'sleep', shut: 1 }); } },
    { cover: 1, back: 1, title: 'Pink flowers again!', draw() { paper('aqua'); land('lime', 960, 14, 1); tree(450, 1040, 1.02, 'blossom'); bee(140, 500, 1.2); bee(780, 420, 1.2, -1); } },
  ]),
  story('fox', 'Big Fox, Little Fox', 'Stories', '#6b2412', [
    { cover: 1, title: 'Big Fox, Little Fox', draw() { paper('lime'); sunny(730, 450, 66); land('green', 940, 14, 1); fox(400, 960, 1.5); fox(700, 1060, .78); } },
    { text: 'Big Fox is big. Little Fox is little.', draw() { land('lime', 710, 10); fox(350, 730, 1.45); fox(740, 750, .62); } },
    { text: 'Big Fox is fast. Little Fox is slow.', draw() { sunny(130, 130, 54); land('lime', 690, 10, 2); for (const y of [430, 490, 550]) strip('aqua', 330, y, 390, y - 8, 450, y, 12, 5); fox(660, 680, 1.1, { pose: 'run' }); snail(410, 775, .6); fox(180, 768, .68); } },
    { text: 'Big Fox is up. Little Fox is down.', draw() { cloud(740, 130, 1.2, 'aqua'); cut('green', [-20, 840, 90, 480, 190, 385, 420, 375, 520, 470, 640, 700, 920, 740, 920, 840]); marks('rgba(30,80,40,.5)', 300, 620, 220, 160, 60, 30, 1.57, 5); fox(290, 400, 1.12); fox(730, 768, .66, { flip: -1 }); } },
    { text: 'Big Fox is dry. Little Fox is wet!', draw() { cloud(690, 120, 1.7, 'grey'); for (let i = 0; i < 24; i++) { const x = 540 + rnd() * 320, y = 220 + rnd() * 330; cut('blue', [x, y - 20, x + 8, y + 6, x, y + 16, x - 8, y + 6]); } land('lime', 710, 10); blob('blue', 700, 760, 180, 34); fox(290, 730, 1.2); fox(700, 755, .82, { wet: 1 }); } },
    { text: 'Big Fox is loud. Little Fox is quiet. Shhh!', draw() { land('lime', 710, 10, 1); fox(310, 730, 1.3, { open: 1 }); for (const [r, k] of [[1, 'red'], [1.5, 'orange'], [2, 'yellow']]) strip(k, 570 + r * 34, 330 - r * 44, 620 + r * 54, 440, 570 + r * 34, 520 + r * 34, 13, 13); fox(735, 755, .68, { flip: -1, shut: 1 }); } },
    { text: 'Oh no! Little Fox is sad.', draw() { cloud(190, 150, 1.2, 'aqua'); land('lime', 700, 10); fox(430, 720, 1.65, { sad: 1 }); } },
    { text: 'Big Fox is here. Now Little Fox is happy!', draw() { sunny(740, 150, 64); land('lime', 710, 10, 2); fox(310, 730, 1.28); fox(660, 755, .92, { flip: -1 }); for (const [x, k] of [[90, 'pink'], [810, 'white'], [470, 'pink']]) blossom(x, 760, 1.6, k); } },
    { text: 'One big hug. One little hug. Goodnight, foxes.', draw() { paper('navy', 0, 830); moony(690, 170, 86); for (const [x, y] of [[110, 120], [300, 200], [470, 90], [840, 330], [190, 330]]) star(x, y, 23); land('green', 690, 12); fox(400, 730, 1.9, { pose: 'sleep', shut: 1 }); fox(420, 765, .85, { pose: 'sleep', shut: 1 }); } },
    { cover: 1, back: 1, title: 'Big love, little love', draw() { paper('orange'); const h = (x, y, s, k) => at(x, y, s, () => cut(k, [0, 90, -86, 4, -92, -50, -56, -84, -16, -72, 0, -40, 16, -72, 56, -84, 92, -50, 86, 4])); h(360, 640, 2.6, 'red'); h(680, 860, 1.1, 'pink'); } },
  ]),
];
