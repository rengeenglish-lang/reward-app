/** One set of characters and things, drawn with a different pen for each picture-book style. A pen decides line, colour, texture and eyes. */
import { c, FONT } from './art.js';

let seed = 1, pen, zoom = 1;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
export const at = (x, y, s, draw, flip = 1, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(s * flip, s); zoom *= s; draw(); zoom /= s; c.restore(); };
const ink = (k) => pen.mono || pen.colors[k] || k;
/** Draw as a plain shadow in one colour. */
export const shadow = (k, draw) => { const p = pen; pen = { colors: {}, mono: pen.colors[k] || k, fill: 'flat', line: 0, blush: 0 }; draw(); pen = p; };
let grain;
function specks() { // dabs of light and dark for painted textures, see-through between
  if (grain) return grain; const keep = seed; seed = 4242; grain = Object.assign(document.createElement('canvas'), { width: 320, height: 320 }); const x = grain.getContext('2d');
  for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(30,20,10,.13)'; x.beginPath(); x.ellipse(rnd() * 320, rnd() * 320, .6 + rnd() * 3.2, .5 + rnd() * 1.4, rnd() * 3, 0, 7); x.fill(); }
  seed = keep; return grain;
}
const trace = (p, soft, off = 0) => { const n = p.length / 2, j = () => (rnd() - .5) * 2 * off, q = p.map((v) => v + j()), X = (i) => q[(i % n) * 2], Y = (i) => q[(i % n) * 2 + 1]; c.beginPath(); if (soft) { c.moveTo((X(0) + X(1)) / 2, (Y(0) + Y(1)) / 2); for (let i = 1; i <= n; i++) c.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2); } else for (let i = 0; i < n; i++) c.lineTo(X(i), Y(i)); c.closePath(); };
/** Every solid thing is a list of points: x, y, x, y ... */
export function shape(k, p, { soft, bare } = {}) {
  const wob = (pen.wobble || 0) / zoom, col = ink(k); c.lineJoin = c.lineCap = 'round';
  if (pen.fill === 'crayon') {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
    c.save(); trace(p, soft); c.fillStyle = '#fffdf8'; c.fill(); c.globalAlpha *= .5; c.fillStyle = col; c.fill(); c.clip(); c.globalAlpha *= 1.5; c.strokeStyle = col; c.lineWidth = 6 / zoom; c.beginPath(); const h = y1 - y0, step = 10 / zoom; let up = 0;
    for (let x = x0 - h * .5; x < x1; x += step) { const a = [x + rnd() * step, y1], b = [x + h * .5 + rnd() * step, y0]; c.lineTo(...(up ? b : a)); c.lineTo(...(up ? a : b)); up = !up; } c.stroke(); c.restore();
  } else { trace(p, soft, wob * .5); c.fillStyle = col; c.fill(); if (pen.fill === 'speckle') { c.save(); c.scale(1 / zoom, 1 / zoom); c.fillStyle = c.createPattern(specks(), 'repeat'); c.fill(); c.restore(); } }
  if (pen.line && !bare) for (let i = 0; i < (pen.passes || 1); i++) { trace(p, soft, wob); c.strokeStyle = pen.lineColor; c.lineWidth = pen.line / zoom; c.stroke(); }
}
export const E = (k, x, y, a, b = a, turn = 0, o) => { const p = [], n = 20; for (let i = 0; i < n; i++) { const t = i / n * 6.2832, u = Math.cos(t) * a * 1.012, v = Math.sin(t) * b * 1.012; p.push(x + u * Math.cos(turn) - v * Math.sin(turn), y + u * Math.sin(turn) + v * Math.cos(turn)); } shape(k, p, { soft: 1, ...o }); };
export const R = (k, x, y, w, h, r = 14, o) => { const p = []; r = Math.min(r, w / 2, h / 2); for (const [a, b, t] of [[x + w - r, y + r, -1.571], [x + w - r, y + h - r, 0], [x + r, y + h - r, 1.571], [x + r, y + r, 3.1416]]) for (let i = 0; i <= 3; i++) p.push(a + Math.cos(t + i * .5236) * r, b + Math.sin(t + i * .5236) * r); shape(k, p, o); };
export const P = (k, ...p) => shape(k, p);
export const S = (k, ...p) => shape(k, p, { soft: 1 });
/** A thick line with an outline: arms, tails, branches. */
export const bar = (k, w, ...p) => { const go = () => { c.beginPath(); c.moveTo(p[0], p[1]); if (p.length === 6) c.quadraticCurveTo(...p.slice(2)); else if (p.length === 8) c.bezierCurveTo(...p.slice(2)); else for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }; c.lineCap = c.lineJoin = 'round'; if (pen.line) { c.strokeStyle = pen.lineColor; c.lineWidth = w + 2 * pen.line * .8 / zoom; go(); } c.strokeStyle = pen.fill === 'crayon' ? soften(ink(k)) : ink(k); c.lineWidth = w; go(); };
const soften = (h) => { const n = parseInt(h.slice(1), 16); return `rgb(${[16, 8, 0].map((s) => Math.round(((n >> s) & 255) * .82 + 46)).join()})`; };
export const L = (k, w, draw) => { c.strokeStyle = ink(k); c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); draw(c); c.stroke(); };
export const bg = (k, y = -10) => { c.fillStyle = ink(k); c.fillRect(0, y, 900, 1140); if (pen.fill === 'speckle') { c.fillStyle = c.createPattern(specks(), 'repeat'); c.fillRect(0, y, 900, 1140); } };
export const land = (k, y, h = 0, f = 0) => { const p = [-40, 1180]; for (let x = -40; x <= 940; x += 70) p.push(x, y - Math.sin(x / 260 + f) * h); p.push(940, 1180); shape(k, p); };
export const say = (t, x, y, size = 60, k = 'black', turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.font = `800 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .22; c.strokeStyle = '#fff'; c.strokeText(t, 0, 0); c.fillStyle = ink(k); c.fillText(t, 0, 0); c.restore(); };
/** A speech bubble with its tail pointing at (tx, ty). */
export const bubble = (t, x, y, tx, ty, size = 58) => { const rows = t.split('\n'); c.font = `800 ${size}px ${FONT}`; const w = Math.max(...rows.map((r) => c.measureText(r).width)) + 80, h = rows.length * size * 1.08 + 50, dark = pen.lineColor || '#222'; c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = dark; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 44); c.fill(); c.stroke(); const d = ty > y ? 1 : -1, bx = Math.max(x - w / 2 + 60, Math.min(x + w / 2 - 60, tx)); c.beginPath(); c.moveTo(bx - 24, y + d * (h / 2 - 5)); c.lineTo(tx, ty); c.lineTo(bx + 24, y + d * (h / 2 - 5)); c.fill(); c.beginPath(); c.moveTo(bx - 24, y + d * h / 2); c.lineTo(tx, ty); c.lineTo(bx + 24, y + d * h / 2); c.stroke(); c.fillStyle = dark; c.textAlign = 'center'; c.textBaseline = 'middle'; rows.forEach((r, i) => c.fillText(r, x, y + (i - (rows.length - 1) / 2) * size * 1.08 + 4)); };
export const dim = (a, k = '#101a4a') => { c.save(); c.globalAlpha = a; c.fillStyle = k; c.fillRect(0, 0, 900, 1140); c.restore(); };
export const glow = (x, y, r, k = '255,214,120', a = .6) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

// ---- faces ----
export function eyes(x, y, gap, r, mood = 'smile', look = [0, 0]) {
  if (pen.mono) return; const d = pen.lineColor || '#1d1a1a';
  for (const e of [-1, 1]) {
    const ex = x + e * gap;
    if (mood === 'sleep' || mood === 'laugh' || (mood === 'wink' && e > 0)) { L(d, r * .5, () => mood === 'laugh' ? c.arc(ex, y + r * .5, r, 3.5, 5.92) : c.arc(ex, y - r * .3, r, .35, 2.8)); continue; }
    const wide = mood === 'wow' ? 1.3 : 1;
    if (pen.eye === 'dot') { c.fillStyle = d; c.beginPath(); c.ellipse(ex + look[0] * r * .4, y + look[1] * r * .4, r * .62 * wide, r * .8 * wide, 0, 0, 7); c.fill(); }
    else { const R0 = r * (pen.eye === 'big' ? 1.3 : 1.15) * wide; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, y, R0, R0 * (pen.eye === 'big' ? .86 : 1), 0, 0, 7); c.fill(); if (pen.line) { c.lineWidth = Math.min(pen.line, 6) / zoom; c.strokeStyle = d; c.stroke(); } c.fillStyle = d; c.beginPath(); c.arc(ex + look[0] * R0 * .48, y + look[1] * R0 * .4, r * .52, 0, 7); c.fill(); }
    if (mood === 'sad' || mood === 'cross') L(d, r * .36, () => { const q = mood === 'sad' ? 1 : -1; c.moveTo(ex - e * r, y - r * (1.75 + q * .3)); c.lineTo(ex + e * r, y - r * (1.75 - q * .3)); });
  }
}
export function mouth(x, y, w, mood = 'smile') {
  if (pen.mono) return; const d = pen.lineColor || '#1d1a1a', t = Math.max(w * .2, 4 / zoom);
  if (mood === 'flat' || mood === 'cross') L(d, t, () => { c.moveTo(x - w * .7, y + w * .3); c.lineTo(x + w * .7, y + w * .3); });
  else if (mood === 'sad') L(d, t, () => c.arc(x, y + w * 1.1, w, 3.6, 5.82));
  else if (mood === 'wow') { c.fillStyle = d; c.beginPath(); c.ellipse(x, y + w * .5, w * .5, w * .65, 0, 0, 7); c.fill(); }
  else if (mood === 'laugh' || mood === 'yawn') { c.fillStyle = d; c.beginPath(); if (mood === 'yawn') c.ellipse(x, y + w * .6, w * .8, w, 0, 0, 7); else { c.arc(x, y, w * 1.1, 0, 3.1416); c.closePath(); } c.fill(); c.fillStyle = '#f0788a'; c.beginPath(); c.ellipse(x, y + w * (mood === 'yawn' ? 1.1 : .72), w * .5, w * .32, 0, 0, 7); c.fill(); }
  else if (mood !== 'none') L(d, t, () => c.arc(x, y - w * .3, w, .4, 2.74));
}

// ---- animals: one body, many ears, noses and tails ----
const Z = {
  cat: { k: 'orange', b: 'cream', ears: 'point', whisk: 1, tail: 'long', stripes: 'brown' }, dog: { k: 'tan', b: 'cream', ears: 'flop', ear: 'brown', snout: 1, tail: 'long' }, bear: { k: 'brown', b: 'tan', ears: 'round', snout: 1 },
  mouse: { k: 'grey', b: 'pink', ears: 'big', whisk: 1, tail: 'thin' }, bunny: { k: 'white', b: 'pink', ears: 'long' }, pig: { k: 'pink', b: 'pink', ears: 'point', snout: 'pig' }, cow: { k: 'white', b: 'pink', ears: 'horn', snout: 'pig', spots: 'black' },
  goat: { k: 'white', b: 'tan', ears: 'horn', beard: 1 }, lion: { k: 'yellow', b: 'cream', ears: 'mane', snout: 1, tail: 'long' }, tiger: { k: 'orange', b: 'white', ears: 'round', snout: 1, stripes: 'black', tail: 'long' }, monkey: { k: 'brown', b: 'tan', ears: 'side', snout: 'face', tail: 'long' },
  elephant: { k: 'grey', b: 'pink', ears: 'huge', snout: 'trunk' }, frog: { k: 'green', b: 'lime', ears: 'frog' }, penguin: { k: 'black', b: 'white', snout: 'beak', bird: 1, mask: 1 }, owl: { k: 'brown', b: 'tan', ears: 'tuft', snout: 'beak', bird: 1 }, duck: { k: 'yellow', b: 'yellow', snout: 'beak', bird: 1 },
  bird: { k: 'blue', b: 'white', snout: 'beak', bird: 1, ears: 'quiff' }, fox: { k: 'orange', b: 'white', ears: 'point', tail: 'bushy', snout: 1 }, panda: { k: 'white', b: 'white', ears: 'round', ear: 'black', limb: 'black', patch: 1 }, croc: { k: 'green', b: 'lime', ears: 'frog', snout: 'croc', tail: 'fat' }, sheep: { k: 'black', b: 'white', body: 'white', ears: 'wool' }, badger: { k: 'grey', b: 'white', ears: 'round', ear: 'black', badge: 1 }, teddy: { k: 'tan', b: 'cream', ears: 'round', snout: 1 },
};
export function animal(name, x, y, s, o = {}) {
  const a = { mood: 'smile', look: [0, 0], arms: [-20, -20], ...Z[name], ...o }, { k, b } = a, ek = a.ear || k, lk = a.limb || k;
  at(x, y, s, () => {
    if (!a.headOnly) {
      if (a.tail === 'long') bar(k, 22, 50, -40, 150, -20, 140, -120); if (a.tail === 'thin') bar('pink', 9, 50, -30, 150, -10, 160, -90); if (a.tail === 'fat') P(k, 40, -80, 210, -10, 40, 0); if (a.tail === 'bushy') { S(k, 40, -40, 120, -10, 190, -70, 180, -180, 130, -150, 110, -90); S('white', 160, -110, 196, -90, 184, -186, 140, -160); }
      for (const f of [-38, 38]) E(a.bird ? 'orange' : lk, f, -8, 34, 17);
      [-1, 1].forEach((e, i) => { const r = a.arms[i]; if (a.bird) S(k, e * 50, -160, e * 92, -150 - r * .4, e * (112 + Math.abs(r) * .1), -90 - r, e * 84, -76 - r * .6, e * 54, -90); else bar(lk, 32, e * 56, -140, e * 104, -116 - r); });
      if (a.body === 'white') for (let i = 0; i < 9; i++) E('white', Math.cos(i * .7) * 58, -98 + Math.sin(i * .7) * 62, 40, 40); E(a.body || k, 0, -98, 82, 94); if (b !== k && a.body !== 'white') E(b, 0, -84, 52, 66); if (a.spots) { E(a.spots, -48, -130, 20, 26); E(a.spots, 52, -76, 18, 22); }
      a.wear?.();
    }
    const y0 = -238, two = (f) => { f(-1); f(1); };
    if (a.ears === 'round') two((e) => { E(ek, e * 62, y0 - 58, 31); E(a.ear ? ek : b, e * 62, y0 - 58, 15, 15, 0, { bare: 1 }); });
    if (a.ears === 'big') two((e) => { E(ek, e * 80, y0 - 54, 48); E(b, e * 80, y0 - 54, 30, 30, 0, { bare: 1 }); });
    if (a.ears === 'long') two((e) => { E(ek, e * 34, y0 - 118, 23, 78, e * .1); E(b, e * 34, y0 - 112, 11, 56, e * .1, { bare: 1 }); });
    if (a.ears === 'point') two((e) => { P(ek, e * 84, y0 - 18, e * 76, y0 - 106, e * 16, y0 - 60); });
    if (a.ears === 'side') two((e) => { E(ek, e * 90, y0 - 4, 30); E(b, e * 90, y0 - 4, 16, 16, 0, { bare: 1 }); });
    if (a.ears === 'huge') two((e) => { E(ek, e * 116, y0 - 6, 66, 78); E(b, e * 114, y0 - 2, 42, 52, 0, { bare: 1 }); });
    if (a.ears === 'horn') two((e) => { S('tan', e * 26, y0 - 60, e * 40, y0 - 122, e * 74, y0 - 128, e * 58, y0 - 56); E(ek, e * 100, y0 - 32, 32, 16, e * .3); });
    if (a.ears === 'tuft') two((e) => P(ek, e * 80, y0 - 20, e * 78, y0 - 98, e * 24, y0 - 62)); if (a.ears === 'quiff') for (const e of [-.4, 0, .4]) bar(k, 12, 0, y0 - 66, e * 70, y0 - 106);
    if (a.ears === 'mane') { const p = []; for (let i = 0; i < 30; i++) { const t = i / 30 * 6.283, r = i % 2 ? 136 : 104; p.push(Math.cos(t) * r, y0 + Math.sin(t) * r * .95); } shape('orange', p); }
    if (a.ears === 'frog') two((e) => E(k, e * 44, y0 - 56, 34)); if (a.ears === 'wool') { two((e) => E(k, e * 92, y0 - 10, 34, 15, e * .4)); }
    E(k, 0, y0, 88, 74); if (a.ears === 'wool') for (const e of [-50, -18, 18, 50]) E('white', e, y0 - 64 + Math.abs(e) * .3, 27);
    if (a.mask) two((e) => E('white', e * 32, y0 + 6, 38, 44, 0, { bare: 1 })); if (a.badge) { E('white', 0, y0, 82, 76, 0, { bare: 1 }); two((e) => { c.fillStyle = '#2b2830'; c.beginPath(); c.moveTo(e * 16, y0 - 74); c.lineTo(e * 46, y0 - 64); c.quadraticCurveTo(e * 62, y0 - 6, e * 48, y0 + 40); c.lineTo(e * 22, y0 + 26); c.quadraticCurveTo(e * 14, y0 - 20, e * 16, y0 - 74); c.fill(); }); }
    if (a.stripes) for (const e of [-22, 0, 22]) L(a.stripes, 8, () => { c.moveTo(e, y0 - 66 + Math.abs(e) * .2); c.lineTo(e * .8, y0 - 40); }); if (a.patch) two((e) => E('black', e * 34, y0 - 6, 23, 27, e * .5, { bare: 1 })); if (a.spots) E(a.spots, 46, y0 - 22, 32, 30, 0, { bare: 1 });
    if (a.snout === 'face') { two((e) => E(b, e * 28, y0 - 6, 38, 38, 0, { bare: 1 })); E(b, 0, y0 + 26, 58, 36, 0, { bare: 1 }); }
    if (a.snout === 1) E(b, 0, y0 + 30, 44, 31, 0, { bare: 1 }); if (a.snout === 'pig') { E(name === 'cow' ? 'pink' : 'rose', 0, y0 + 24, 38, 25); two((e) => E('black', e * 13, y0 + 24, 5, 8, 0, { bare: 1 })); }
    if (a.snout === 'croc') { E(k, 0, y0 + 34, 84, 40); two((e) => E('black', e * 22, y0 + 14, 6, 5, 0, { bare: 1 })); two((e) => P('white', e * 40, y0 + 46, e * 58, y0 + 44, e * 50, y0 + 66)); }
    if (a.beard) S('tan', -20, y0 + 62, 0, y0 + 124, 20, y0 + 62, 0, y0 + 56);
    const hy = a.ears === 'frog' ? y0 - 58 : y0 - 8, eg = a.ears === 'frog' ? 44 : 33; const white = pen.eye === 'dot' && (a.patch || (k === 'black' && !a.mask) || a.badge);
    if (white) two((e) => E('white', e * eg, hy, 15, 15, 0, { bare: 1 })); eyes(0, hy, eg, 14, a.mood === 'yawn' ? 'sleep' : a.mood, a.look);
    if (a.snout === 'beak') { a.mood === 'laugh' || a.mood === 'wow' || a.mood === 'yawn' ? (P('orange', -24, y0 + 14, 0, y0 + 2, 24, y0 + 14), P('orange', -18, y0 + 26, 18, y0 + 26, 0, y0 + 46)) : P('orange', -26, y0 + 16, 0, y0 + 4, 26, y0 + 16, 0, y0 + 40); }
    else if (a.snout === 'trunk') { bar(k, 38, 0, y0 + 18, 4, y0 + 90, a.trunk ? 96 : 52, y0 + (a.trunk ? 40 : 98)); mouth(-32, y0 + 38, 13, a.mood); }
    else { if (a.snout !== 'pig' && a.snout !== 'croc' && a.ears !== 'frog') E(a.badge || a.snout || a.patch ? 'black' : 'rose', 0, y0 + 16, 12, 9, 0, { bare: 1 }); mouth(0, y0 + (a.snout === 'pig' ? 54 : a.snout === 'croc' ? 40 : 34), 17, a.mood === 'sleep' ? 'smile' : a.mood); }
    if (a.whisk) two((e) => L(pen.lineColor || 'black', 4, () => { for (const v of [18, 32]) { c.moveTo(e * 50, y0 + v); c.lineTo(e * 104, y0 + v + (v - 25) * .9); } }));
    if (pen.blush !== 0) two((e) => { c.fillStyle = 'rgba(240,90,100,.3)'; c.beginPath(); c.arc(e * 62, y0 + 22, 14, 0, 7); c.fill(); });
    a.front?.();
  }, o.flip, o.turn);
}

// ---- things (each stands on y, about 200 tall at size 1) ----
const petals = (k, r, n = 5, d = 24) => { for (let i = 0; i < n; i++) E(k, Math.cos(i / n * 6.283) * d, Math.sin(i / n * 6.283) * d, r); };
export const T = {
  ball(k = 'red') { E(k, 0, -90, 90); S('white', -88, -110, -40, -130, 40, -130, 88, -110, 88, -74, 40, -92, -40, -92, -88, -74); },
  apple(k = 'red') { bar('brown', 11, 0, -150, 4, -180, 22, -196); S(k, 0, -148, 50, -172, 96, -120, 74, -30, 34, 0, 0, -10, -34, 0, -74, -30, -96, -120, -50, -172); S('green', 18, -178, 60, -216, 92, -190, 50, -166); },
  banana() { S('yellow', -104, -128, -88, -52, -10, 0, 84, -26, 118, -92, 100, -104, 52, -66, -14, -66, -70, -134); P('brown', -108, -140, -86, -166, -70, -154, -80, -124); },
  bread() { R('tan', -100, -130, 200, 130, 30); E('tan', -52, -130, 60, 44); E('tan', 52, -130, 60, 44); R('cream', -78, -140, 156, 120, 24, { bare: 1 }); },
  cheese() { P('yellow', -120, 0, -120, -70, 110, -140, 120, -60, 120, 0); P('orange', -120, -70, 110, -140, 120, -62); for (const [x, y, r] of [[-60, -30, 17], [20, -34, 13], [82, -22, 16]]) E('orange', x, y, r); },
  carrot() { for (const e of [-.5, 0, .5]) bar('green', 15, 0, -150, e * 70, -216); P('orange', -52, -140, 0, -160, 52, -140, 8, 0, -8, 0); L('brown', 5, () => { c.moveTo(-30, -112); c.lineTo(-4, -108); c.moveTo(28, -80); c.lineTo(6, -76); }); },
  milk() { P('aqua', -62, 0, -76, -170, 76, -170, 62, 0); bar('red', 12, 20, -90, 54, -220); P('white', -71, -112, 71, -112, 62, 0, -62, 0); },
  cake() { R('pink', -120, -100, 240, 100, 18); S('white', -124, -110, -60, -136, 60, -136, 124, -110, 110, -66, 74, -84, 40, -58, 0, -84, -40, -58, -78, -84, -112, -62); for (const e of [-60, 0, 60]) { bar('blue', 12, e, -124, e, -166); E('yellow', e, -188, 10, 16); } },
  ice() { P('tan', -58, -124, 58, -124, 0, 20); E('pink', 0, -152, 70, 56); E('red', 0, -220, 18); }, egg(k = 'cream') { S(k, 0, -190, 60, -150, 82, -70, 50, -4, -50, -4, -82, -70, -60, -150); },
  fish(k = 'blue') { P(k, -70, -70, -140, -120, -140, -20); E(k, 10, -70, 100, 60); eyes(62, -84, 0, 12); L('white', 7, () => { c.arc(6, -70, 30, -1, 1); c.moveTo(-22, -70); c.arc(-30, -70, 30, -1, 1); }); },
  sock(k = 'red') { P(k, -46, -180, 34, -180, 34, -70, 110, -50, 116, -4, -20, 0, -46, -30); R('white', -52, -192, 92, 34, 8); }, boot(k = 'yellow') { P(k, -56, -170, 32, -170, 36, -74, 104, -56, 112, -14, -56, -14); R('black', -62, -18, 180, 20, 8); },
  hat(k = 'red') { S(k, -80, -40, -76, -120, 0, -160, 76, -120, 80, -40); R('white', -92, -52, 184, 46, 22); E('white', 0, -158, 28); }, scarf(k = 'red') { R(k, 24, -96, 48, 130, 8); R(k, -110, -124, 220, 52, 26); }, mitten(k = 'red') { S(k, -48, -40, -54, -150, 0, -186, 52, -150, 50, -40); E(k, 62, -96, 24, 40, .5); R('white', -56, -46, 114, 40, 14); },
  jumper(k = 'red') { P(k, -70, -190, -170, -110, -130, -62, -86, -96, -86, 0, 86, 0, 86, -96, 130, -62, 170, -110, 70, -190, 30, -168, -30, -168); R('white', -86, -84, 172, 32, 2, { bare: 1 }); }, trousers(k = 'blue') { P(k, -80, -190, 80, -190, 96, 0, 24, 0, 0, -110, -24, 0, -96, 0); },
  box(k = 'red', open) { if (open) { P(k, -130, -150, -200, -210, -60, -200, 0, -150); P(k, 130, -150, 200, -210, 60, -200, 0, -150); } R(k, -130, -160, 260, 160, 8); if (!open) R(k, -144, -190, 288, 48, 8); R('yellow', -20, open ? -160 : -190, 40, open ? 160 : 190, 2); },
  door(k = 'red', open) { R('cream', -120, -400, 240, 400, 10); if (open) { R('black', -100, -380, 200, 380, 4); P(k, -100, -380, -210, -410, -210, 24, -100, 0); E('yellow', -190, -180, 11); } else { R(k, -100, -380, 200, 380, 4); R(k, -72, -350, 144, 130, 6); R(k, -72, -186, 144, 150, 6); E('yellow', 72, -200, 13); } },
  window(k = 'aqua', view) { R('white', -130, -260, 260, 260, 12); R(k, -112, -242, 224, 224, 4); view?.(); bar('white', 12, 0, -240, 0, -20); bar('white', 12, -110, -130, 110, -130); },
  chair(k = 'red') { for (const e of [-90, 74]) R('brown', e, -40, 20, 44, 4); R(k, -100, -290, 200, 220, 50); R(k, -130, -160, 50, 130, 24); R(k, 80, -160, 50, 130, 24); R(k, -96, -110, 192, 74, 16); }, table(k = 'brown') { R(k, -160, -150, 30, 150, 4); R(k, 130, -150, 30, 150, 4); R(k, -200, -176, 400, 34, 8); },
  lamp(k = 'yellow') { R('brown', -9, -140, 18, 130, 4); E('brown', 0, -6, 56, 13); P(k, -46, -230, 46, -230, 88, -120, -88, -120); }, book(k = 'blue') { P(k, -140, -100, 0, -84, 140, -100, 140, 0, 0, 14, -140, 0); P('white', -126, -108, 0, -90, 0, 2, -126, -14); P('white', 126, -108, 0, -90, 0, 2, 126, -14); }, cup(k = 'red') { bar(k, 16, 64, -100, 120, -90, 62, -40); P(k, -72, -130, 72, -130, 58, 0, -58, 0); },
  clock(k = 'blue') { for (const e of [-50, 50]) { bar(k, 14, e, -30, e * 1.3, 0); E(k, e, -178, 34, 26, e * .008); } E(k, 0, -96, 90); E('white', 0, -96, 68); L('black', 9, () => { c.moveTo(0, -140); c.lineTo(0, -96); c.lineTo(32, -80); }); },
  car(k = 'red') { P(k, -80, -90, -50, -160, 60, -160, 100, -90); P('aqua', -56, -94, -36, -142, 0, -142, 0, -94); P('aqua', 14, -94, 14, -142, 48, -142, 72, -94); R(k, -160, -100, 320, 74, 28); for (const e of [-86, 86]) { E('black', e, -26, 36); E('white', e, -26, 15); } E('yellow', 146, -72, 13); }, boat(k = 'blue') { bar('brown', 11, 0, -60, 0, -250); P('white', 12, -246, 130, -88, 12, -88); P('yellow', -12, -220, -96, -88, -12, -88); P(k, -160, -70, 160, -70, 110, 0, -110, 0); },
  train(k = 'red') { R(k, -150, -120, 200, 86, 14); R(k, 30, -210, 120, 176, 10); R('aqua', 52, -188, 76, 64, 8); P('black', -120, -116, -132, -176, -76, -176, -88, -116); for (const [e, r] of [[-104, 30], [-30, 30], [88, 42]]) { E('yellow', e, -r, r); E('black', e, -r, 9); } E('white', -100, -214, 26); E('white', -60, -250, 34); }, drum(k = 'red') { R(k, -100, -120, 200, 120, 12); L('white', 9, () => { c.moveTo(-94, -100); for (let i = 0; i < 6; i++) c.lineTo(-62 + i * 32, i % 2 ? -100 : -14); }); E('cream', 0, -122, 102, 26); bar('brown', 11, -70, -230, -20, -140); bar('brown', 11, 80, -230, 30, -140); },
  kite(k = 'red') { P(k, 0, -260, 92, -150, 0, -20, -92, -150); L('white', 7, () => { c.moveTo(0, -250); c.lineTo(0, -30); c.moveTo(-84, -150); c.lineTo(84, -150); }); L('black', 5, () => { c.moveTo(0, -20); c.bezierCurveTo(60, 30, -60, 70, 10, 130); }); }, umbrella(k = 'red') { bar('brown', 11, 0, -140, 0, -10); L('brown', 11, () => c.arc(-17, -10, 17, 0, 3.14)); S(k, -150, -120, -110, -230, 0, -270, 110, -230, 150, -120, 100, -150, 50, -124, 0, -150, -50, -124, -100, -150); },
  brush(k = 'blue') { bar(k, 24, -130, -20, 60, -60); P('white', 60, -76, 130, -92, 138, -128, 62, -112); }, toilet() { R('white', 40, -230, 84, 130, 14); P('white', -90, -120, 60, -120, 30, -40, -30, -40); R('white', -44, -46, 90, 46, 10); R('aqua', -104, -140, 176, 28, 14); },
  tree(k = 'green') { P('brown', -28, 0, -18, -200, 18, -200, 28, 0); E(k, -80, -250, 84, 74); E(k, 80, -250, 84, 74); E(k, 0, -320, 104, 94); E(k, 0, -240, 84, 66, 0, { bare: 1 }); }, pine(k = 'green') { R('brown', -16, -60, 32, 60, 4); P(k, -110, -50, 0, -210, 110, -50); P(k, -88, -150, 0, -290, 88, -150); P(k, -62, -240, 0, -370, 62, -240); }, bush(k = 'green') { E(k, -90, -60, 80, 62); E(k, 90, -60, 80, 62); E(k, 0, -90, 100, 90); E(k, 0, -50, 120, 52, 0, { bare: 1 }); },
  flower(k = 'pink') { bar('green', 12, 0, 0, 0, -120); S('green', 0, -30, 40, -76, 66, -50); at(0, -146, 1.1, () => { petals(k, 19); E('yellow', 0, 0, 17); }); }, house(k = 'cream', roof = 'red', lit = 'yellow') { R(k, -120, -190, 240, 190, 4); P(roof, -150, -184, 0, -310, 150, -184); R('brown', -28, -100, 56, 100, 6); for (const e of [-92, 50]) R(lit, e, -150, 44, 46, 4); },
  rock(k = 'grey') { S(k, -150, 4, -130, -90, -60, -160, 50, -170, 130, -100, 154, 4); }, moon(k = 'yellow') { E(k, 0, 0, 100); }, sun() { const p = []; for (let i = 0; i < 28; i++) { const t = i / 28 * 6.283, r = i % 2 ? 140 : 104; p.push(Math.cos(t) * r, Math.sin(t) * r); } shape('orange', p); E('yellow', 0, 0, 88); }, cloud(k = 'white') { E(k, -70, 10, 62, 44); E(k, 72, 12, 66, 42); E(k, 0, -16, 76, 62); E(k, 0, 14, 84, 38, 0, { bare: 1 }); },
  star(k = 'yellow') { const p = []; for (let i = 0; i < 10; i++) { const t = i * .6283 - 1.571, r = i % 2 ? 44 : 100; p.push(Math.cos(t) * r, Math.sin(t) * r); } shape(k, p); }, heart(k = 'red') { S(k, 0, 90, -96, 10, -100, -60, -50, -92, 0, -46, 50, -92, 100, -60, 96, 10); },
  crown(k = 'yellow') { P(k, -80, 0, -96, -90, -46, -46, 0, -110, 46, -46, 96, -90, 80, 0); for (const [x, y] of [[-96, -94], [0, -116], [96, -94]]) E('red', x, y, 12); }, key(k = 'yellow') { E(k, -70, -40, 42); E('white', -70, -40, 18); R(k, -32, -52, 140, 24, 4); R(k, 60, -30, 18, 34, 2); R(k, 90, -30, 18, 26, 2); },
  chest(open) { if (open) { S('yellow', -110, -100, -60, -160, 0, -140, 60, -170, 110, -100); P('brown', -140, -110, -150, -220, 150, -220, 140, -110); R('yellow', -100, -132, 200, 40, 14); } else R('brown', -140, -180, 280, 90, 36); R('brown', -140, -110, 280, 110, 8); R('yellow', -24, -126, 48, 56, 6); }, rocket(k = 'red') { P(k, -56, -60, -110, 0, -50, -20); P(k, 56, -60, 110, 0, 50, -20); S('white', -60, -20, -66, -160, 0, -300, 66, -160, 60, -20); E('aqua', 0, -160, 30); P(k, -44, -226, 0, -302, 44, -226); P('orange', -36, -10, 0, 70, 36, -10); },
  ladder(h = 400) { for (const e of [-46, 46]) bar('tan', 16, e, 0, e, -h); for (let y = 40; y < h; y += 56) bar('tan', 13, -46, -y, 46, -y); }, map() { P('cream', -150, -200, -50, -180, 50, -200, 150, -180, 150, 0, 50, -20, -50, 0, -150, -20); L('red', 9, () => { c.setLineDash([18, 20]); c.moveTo(-120, -60); c.quadraticCurveTo(-40, -170, 20, -90); c.lineTo(80, -120); c.setLineDash([]); c.moveTo(84, -140); c.lineTo(124, -100); c.moveTo(124, -140); c.lineTo(84, -100); }); },
  pizza(n = 3) { E('tan', 0, -110, 170, 110); if (n > 0) E('red', 0, -112, 148, 92); if (n > 1) E('yellow', 0, -114, 136, 82); if (n > 2) for (const [x, y] of [[-70, -140], [10, -160], [80, -130], [-30, -90], [50, -80]]) E('red', x, y, 21, 15); if (n > 3) for (const [x, y] of [[-100, -106], [-20, -124], [40, -122], [100, -96], [0, -56]]) S('green', x - 16, y, x, y - 12, x + 16, y, x, y + 10); }, glass() { bar('brown', 24, 50, -50, 120, 20); E('brown', 0, -100, 80); E('aqua', 0, -100, 62); },
  /** A bed from the front; what sleeps in it is drawn between pillow and blanket. */
  bed(k = 'blue', who) { R('brown', -190, -330, 380, 240, 40); R('white', -120, -270, 240, 110, 44); who?.(); R(k, -176, -150, 352, 140, 26); R('white', -176, -164, 352, 40, 18); for (const e of [-196, 164]) R('brown', e, -190, 32, 194, 12); },
};
export const thing = (name, x, y, s = 1, ...o) => at(x, y, s, () => T[name](...o)); export const turned = (name, x, y, s, turn, ...o) => at(x, y, s, () => T[name](...o), 1, turn);
export const sleeper = (name, x, y, s, k, o = {}) => thing('bed', x, y, s, k, () => animal(name, 0, -6, .92, { mood: 'sleep', headOnly: 1, ...o }));

/** pages: cover drawing, then [text, drawing] for each page, then [last words, drawing] for the back. */
export const maker = (style, p, meta) => { const make = (id, title, category, inkColor, cover, ...pages) => ({
  id: `${style}-${id}`, title, author: 'Storyloft', category, lang: 'en-GB', age: '3–5', level: 'Pre-A1', kind: 'Fiction', format: 'Picture book', big: true, ...meta, ink: inkColor,
  pages: [[title, cover], ...pages].map(([t, draw], i) => ({ ...(i === 0 ? { cover: 1, title: t } : i === pages.length ? { cover: 1, back: 1, title: t } : { text: t }), draw() { pen = p; zoom = 1; seed = 11 + i * 977 + id.length * 131; draw(); } })),
}); if (!meta) make.older = maker(`${style}7`, p, { age: '6–8', level: 'A1', big: 'mid' }); return make; };
/** How much prose a chapter-book page holds: about 41 characters to a line,
 *  6 lines under a chapter's picture and heading, 16 on a page of its own. */
const PER_LINE = 40, OPENER = 6, BODY = 16;
const tall = (t) => Math.ceil(t.length / PER_LINE);
/** Break one over-long paragraph between sentences. */
const halve = (t, room) => {
  const bits = t.match(/[^.!?\u201d]+[.!?]+[\u201d\u2019]?\s*/g) || [t];
  const out = []; let cur = '';
  for (const b of bits) { if (cur && tall(cur + b) > room) { out.push(cur.trim()); cur = ''; } cur += b; }
  if (cur.trim()) out.push(cur.trim());
  return out;
};
/** Lay a chapter's prose out over pages, choosing the breaks that leave the pages
 *  most evenly filled rather than simply filling each one until it overflows. */
export function paginate(prose, first = OPENER, rest = BODY) {
  const bits = [];
  prose.split('\n\n').map((t) => t.trim()).filter(Boolean).forEach((para, i) => {
    // the opening paragraph has less room under the picture, so break that one sooner
    const room = i === 0 ? first : rest;
    bits.push(...(tall(para) > room ? halve(para, room) : [para]));
  });
  const n = bits.length, h = bits.map(tall);
  const used = (i, j) => { let t = 0; for (let k = i; k < j; k++) t += h[k] + (k > i ? 0.4 : 0); return t; };
  const best = [[], []]; // [afterFirstPage][index] -> { cost, j }
  const solve = (i, later) => {
    if (i === n) return { cost: 0, j: n };
    const seen = best[later ? 1 : 0];
    if (seen[i]) return seen[i];
    const cap = later ? rest : first;
    let pick = null;
    for (let j = i + 1; j <= n; j++) {
      const fill = used(i, j);
      if (fill > cap && j > i + 1) break;
      const over = Math.max(0, fill - cap);
      const slack = Math.max(0, cap - fill);
      const next = solve(j, true);
      const cost = slack * slack + over * over * 60 + next.cost;
      if (!pick || cost < pick.cost) pick = { cost, j };
      if (fill > cap) break;
    }
    return (seen[i] = pick);
  };
  const pages = [];
  for (let i = 0, later = false; i < n; later = true) { const { j } = solve(i, later); pages.push(bits.slice(i, j).join('\n\n')); i = j; }
  return pages;
}

/** A chapter book for older readers. Each chapter is [title, picture, its whole prose];
 *  the prose is broken across pages here. The last argument is [closing words, picture]. */
export const novelist = (style, p, meta = {}) => (id, title, category, inkColor, cover, ...rest) => {
  const back = rest.pop(), chapters = rest;
  const scene = (draw, n) => function () { pen = p; zoom = 1; seed = 11 + n * 977 + id.length * 131; draw(); };
  const pages = [{ cover: 1, title, draw: scene(cover, 0) }];
  chapters.forEach(([name, picture, prose], ci) => paginate(prose).forEach((text, pi) => pages.push(
    pi === 0 ? { chapter: ci + 1, title: name, text, draw: scene(picture, ci + 1) } : { text })));
  pages.push({ cover: 1, back: 1, title: back[0], draw: scene(back[1], 90) });
  return { id: `${style}-${id}`, title, author: 'Storyloft', category, lang: 'en-GB', age: '9\u201312', level: 'B1', kind: 'Fiction', format: 'Chapter book', layout: 'chapter', paper: '#fdf8ec', ink: inkColor, ...meta, pages };
};

/** Marks a book as true rather than made up. */
export const fact = (b) => ({ ...b, kind: 'Non-fiction' });
