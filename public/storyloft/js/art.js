/** The paintbox for the built-in books: small drawings that the pages are put together from. */
export const SAMPLE_W = 900, SAMPLE_H = 1120;
export const FONT = '"Baloo 2", "Trebuchet MS", sans-serif';
export let c; // the page being drawn, 900 x 1120

export const grad = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
export const fill = (color, draw) => { c.fillStyle = color; c.beginPath(); draw(); c.fill(); };
export const dot = (x, y, r, color) => fill(color, () => c.arc(x, y, r, 0, 7));
export const oval = (x, y, a, b, color, turn = 0) => fill(color, () => c.ellipse(x, y, a, b, turn, 0, 7));
export const poly = (color, ...p) => fill(color, () => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); });
export const line = (color, w, draw) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); draw(); c.stroke(); };
export const put = (x, y, s, draw, flip = 1) => { c.save(); c.translate(x, y); c.scale(s * flip, s); draw(); c.restore(); };
export const rand = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

export const sky = (a, b, to = 820) => { c.fillStyle = grad(0, to, a, b); c.fillRect(0, 0, 900, 1120); };
export const stars = (n, seed = 1, to = 520) => { for (let i = 0; i < n; i++) dot(rand(i + seed) * 900, rand(i * 3 + seed + 9) * to, 1.5 + rand(i * 7) * 3.5, '#fff6d6'); };
export const moon = (x, y, r) => { dot(x, y, r * 1.7, 'rgba(255,243,200,.12)'); dot(x, y, r * 1.3, 'rgba(255,243,200,.16)'); dot(x, y, r, '#fff1bf'); dot(x - r * .3, y - r * .2, r * .18, '#f4dc98'); dot(x + r * .3, y + r * .3, r * .24, '#f4dc98'); dot(x + r * .25, y - r * .42, r * .1, '#f4dc98'); };
export const sun = (x, y, r) => { dot(x, y, r * 1.6, 'rgba(255,220,90,.25)'); dot(x, y, r * 1.28, 'rgba(255,220,90,.35)'); dot(x, y, r, '#ffd23f'); };
export const hill = (y, h, color, phase = 0) => fill(color, () => { c.moveTo(0, 1120); c.lineTo(0, y); for (let x = 0; x <= 900; x += 20) c.lineTo(x, y - Math.sin(x / 900 * 5 + phase) * h); c.lineTo(900, 1120); });
export const sea = (y, a, b, light = 'rgba(255,255,255,.3)') => {
  c.fillStyle = grad(y, 1120, a, b); c.fillRect(0, y, 900, 1120 - y);
  for (let i = 0; i < 26; i++) { const d = rand(i + 4), yy = y + 14 + d * 330, x = rand(i * 5 + 2) * 900, w = 24 + d * 60; line(light, 2 + d * 4, () => { c.moveTo(x - w, yy); c.quadraticCurveTo(x - w / 2, yy - 9, x, yy); c.quadraticCurveTo(x + w / 2, yy + 9, x + w, yy); }); }
};
export const cloud = (x, y, s, color = '#fff', shade = 'rgba(70,120,160,.18)') => put(x, y, s, () => { for (const [dy, k] of [[10, shade], [0, color]]) { dot(-70, dy, 44, k); dot(-18, -30 + dy, 62, k); dot(52, -12 + dy, 52, k); oval(0, 22 + dy, 122, 34, k); } });
export const rain = (x, y, n, w, h) => { for (let i = 0; i < n; i++) { const a = x + (rand(i + x) - .5) * w, b = y + rand(i * 9 + 1) * h; line('#5fb7e5', 6, () => { c.moveTo(a, b); c.lineTo(a - 8, b + 30); }); } };
export const tree = (x, y, s, leaf = '#2f8f5b') => put(x, y, s, () => { poly('#7a4a2b', -10, 0, 10, 0, 7, -90, -7, -90); dot(0, -130, 58, leaf); dot(-38, -98, 40, leaf); dot(38, -98, 40, leaf); dot(18, -146, 26, 'rgba(255,255,255,.16)'); });
export const pine = (x, y, s, leaf = '#1f6f5c') => put(x, y, s, () => { poly('#6b4226', -8, 0, 8, 0, 8, -30, -8, -30); for (const [w, b] of [[62, -24], [50, -70], [36, -112]]) { poly(leaf, -w, b, w, b, 0, b - 84); poly('rgba(255,255,255,.1)', 0, b, w, b, 0, b - 84); } });
export const peak = (x, y, w, h, color) => { poly(color, x - w, y, x + w, y, x, y - h); poly('rgba(20,40,80,.18)', x, y - h, x + w, y, x + w * .12, y); poly('#fff', x, y - h, x - w * .26, y - h * .74, x - w * .1, y - h * .79, x, y - h * .69, x + w * .12, y - h * .79, x + w * .26, y - h * .74); };
export const house = (x, y, s, wall = '#fff3dc', roof = '#e0533d', lit = '#ffd86b') => put(x, y, s, () => { poly(wall, -70, 0, 70, 0, 70, -100, -70, -100); poly('rgba(40,40,80,.12)', 30, 0, 70, 0, 70, -100, 30, -100); poly(roof, -90, -96, 90, -96, 0, -178); poly('#8c3b2c', -18, 0, 18, 0, 18, -56, -18, -56); poly(lit, -54, -44, -28, -44, -28, -74, -54, -74); poly(lit, 32, -44, 58, -44, 58, -74, 32, -74); });
export const lighthouse = (x, y, s, on = true) => put(x, y, s, () => {
  if (on) { poly('rgba(255,236,150,.32)', 0, -412, 900, -560, 900, -250); poly('rgba(255,236,150,.22)', 0, -412, -900, -520, -900, -290); }
  poly('#fff8ea', -72, 0, 72, 0, 44, -370, -44, -370); for (const [a, b] of [[0, -78], [-156, -234], [-300, -370]]) { const w = (v) => 72 + v * 28 / 370; poly('#dd4b39', -w(a), a, w(a), a, w(b), b, -w(b), b); }
  poly('rgba(20,30,70,.16)', 20, 0, 72, 0, 44, -370, 12, -370); poly('#26364d', -62, -370, 62, -370, 62, -386, -62, -386); poly(on ? '#ffe680' : '#9bb0c4', -34, -386, 34, -386, 34, -440, -34, -440); line('#26364d', 6, () => { c.moveTo(-34, -386); c.lineTo(-34, -440); c.moveTo(0, -386); c.lineTo(0, -440); c.moveTo(34, -386); c.lineTo(34, -440); }); poly('#dd4b39', -48, -438, 48, -438, 0, -490); poly('#26364d', -16, 0, 16, 0, 16, -44, -16, -44); dot(0, -44, 16, '#26364d'); });
export const rock = (y, color = '#3c4a5e') => { fill(color, () => { c.moveTo(-10, 1120); c.lineTo(-10, y + 60); c.bezierCurveTo(120, y - 30, 260, y - 10, 360, y + 10); c.bezierCurveTo(520, y + 40, 560, y + 130, 700, y + 240); c.lineTo(700, 1120); }); };
export const cat = (x, y, s, { flip = 1, coat = '#f08a3c', scarf = '#2a9d9a', asleep = false } = {}) => put(x, y, s, () => {
  line(coat, 26, () => { c.moveTo(60, -20); c.bezierCurveTo(140, -10, 140, -90, 104, -112); }); oval(0, -62, 68, 74, coat); oval(-6, -44, 36, 48, '#ffd9ae');
  poly(coat, -62, -178, -56, -246, -8, -208); poly(coat, 62, -178, 56, -246, 8, -208); poly('#ffb9a0', -50, -192, -48, -226, -22, -206); poly('#ffb9a0', 50, -192, 48, -226, 22, -206); oval(0, -162, 74, 62, coat); oval(0, -140, 40, 28, '#ffd9ae');
  for (const e of [-28, 28]) asleep ? line('#2b2233', 6, () => c.arc(e, -172, 12, .3, 2.8)) : (oval(e, -170, 10, 14, '#2b2233'), dot(e + 4, -175, 4, '#fff'));
  poly('#c2523f', -8, -152, 8, -152, 0, -142); line('#2b2233', 4, () => { c.moveTo(-14, -134); c.quadraticCurveTo(-6, -126, 0, -136); c.quadraticCurveTo(6, -126, 14, -134); });
  for (const e of [-1, 1]) line('#fff', 3, () => { c.moveTo(e * 34, -144); c.lineTo(e * 88, -152); c.moveTo(e * 34, -136); c.lineTo(e * 86, -130); }); for (const e of [-26, 0, 26]) line('#c9641f', 7, () => { c.moveTo(e * .8, -222); c.lineTo(e * .6, -204); });
  oval(0, -106, 58, 15, scarf); poly(scarf, 20, -106, 50, -102, 56, -44, 28, -48); oval(-30, 6, 28, 14, coat); oval(30, 6, 28, 14, coat); }, flip);
export const boat = (x, y, s, sail = '#fff8ea', hull = '#dd4b39') => put(x, y, s, () => { poly('#7a4a2b', -5, -20, 5, -20, 5, -230, -5, -230); poly(sail, 12, -222, 12, -44, 124, -44); poly('#ffd23f', -12, -200, -12, -44, -86, -44); poly(hull, -130, -30, 140, -30, 96, 34, -92, 34); poly('rgba(20,30,70,.2)', -108, 10, 114, 10, 96, 34, -92, 34); });
export const fish = (x, y, s, color = '#ff9f43', flip = 1) => put(x, y, s, () => { poly(color, 40, 0, 92, -34, 92, 34); oval(0, 0, 58, 34, color); oval(6, 8, 36, 16, 'rgba(255,255,255,.28)'); dot(-32, -8, 7, '#fff'); dot(-34, -8, 4, '#223'); }, flip);
export const drop = (x, y, s, mood = 'happy') => put(x, y, s, () => { fill('#36a9e1', () => { c.moveTo(0, -110); c.bezierCurveTo(20, -60, 66, -30, 66, 18); c.arc(0, 18, 66, 0, Math.PI); c.bezierCurveTo(-66, -30, -20, -60, 0, -110); }); oval(-30, 14, 11, 24, 'rgba(255,255,255,.55)', .35); for (const e of [-16, 28]) { oval(e, 8, 8, 12, '#12314f'); dot(e + 3, 4, 3, '#fff'); } line('#12314f', 5, () => mood === 'wow' ? c.arc(6, 40, 8, 0, 7) : c.arc(6, 28, 16, .3, 2.8)); });
export const owl = (x, y, s) => put(x, y, s, () => { oval(0, -80, 70, 88, '#7d5a8c'); oval(0, -58, 44, 58, '#d9c2e2'); poly('#7d5a8c', -58, -134, -56, -190, -14, -156); poly('#7d5a8c', 58, -134, 56, -190, 14, -156); for (const e of [-28, 28]) { dot(e, -112, 28, '#fff'); dot(e, -112, 15, '#2b2233'); dot(e + 5, -118, 5, '#fff'); } poly('#ffb02e', -10, -96, 10, -96, 0, -76); oval(-62, -66, 20, 52, '#664675', .2); oval(62, -66, 20, 52, '#664675', -.2); for (const e of [-22, 22]) oval(e, 6, 16, 8, '#ffb02e'); for (const [a, b] of [[-14, -50], [14, -50], [0, -32], [-20, -20], [20, -20]]) line('#a98bb6', 4, () => c.arc(a, b, 8, .2, 2.9)); });
export const star = (x, y, r, color = '#ffd23f') => { fill(color, () => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .48 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }); };
export const grass = (y, color, n = 40) => { for (let i = 0; i < n; i++) { const x = rand(i + 11) * 900, b = y + rand(i * 3) * 60; line(color, 5, () => { c.moveTo(x, b); c.lineTo(x + 6, b - 22); c.moveTo(x + 8, b); c.lineTo(x + 18, b - 16); }); } };
export const NIGHT = ['#14245c', '#4b62b8'], DUSK = ['#31408f', '#f6a57c'], DAY = ['#7fd0f2', '#e6f8ff'];

export function label(text, x, y) { c.font = `800 44px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 12; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(text, x, y); c.fillStyle = '#0e4a6b'; c.fillText(text, x, y); }
function flow(text, width) { const out = ['']; for (const w of text.split(' ')) { const t = out.at(-1) ? `${out.at(-1)} ${w}` : w; if (c.measureText(t).width > width && out.at(-1)) out.push(w); else out[out.length - 1] = t; } return out; }
/** As few lines as fit, then evened out so that no word is left on its own. */
function wrap(text, width) { const lines = flow(text, width).length; let w = width; while (w > 120 && flow(text, w - 10).length === lines) w -= 10; return flow(text, w); }

/** The lines of one paragraph at the current font, broken to a width. */
const rows = (text, width) => { const out = ['']; for (const w of text.split(' ')) { const t = out.at(-1) ? `${out.at(-1)} ${w}` : w; if (c.measureText(t).width > width && out.at(-1)) out.push(w); else out[out.length - 1] = t; } return out; };

/** A page of a chapter book: prose set to the left, under a picture when a chapter opens.
 *  The type steps down a little rather than ever running off the foot of the page. */
export const CHAPTER_ART = 430;
function drawChapterPage(book, page, index) {
  const M = 104, W = 900 - M * 2, FLOOR = 1040;
  let y = 208, head = 0, heading = [];
  if (page.draw) {
    c.save(); c.beginPath(); c.rect(0, 0, 900, CHAPTER_ART); c.clip(); page.draw(); c.restore();
    c.save(); c.globalAlpha = .22; c.fillStyle = book.ink; c.fillRect(M, 478, W, 3); c.restore();
    y = 552;
  }
  if (page.chapter) { c.font = `800 52px ${FONT}`; heading = rows(page.title, W); head = 64 + heading.length * 60 + 28; }
  const paras = page.text.split('\n\n'), room = FLOOR - y - head;
  let size = 34, step = 50, gap = 17, body = [];
  for (;;) {
    step = Math.round(size * 1.47); gap = Math.round(size * .5); c.font = `600 ${size}px ${FONT}`;
    body = paras.map((t) => rows(t, W));
    if (body.reduce((n, r) => n + r.length * step + gap, -gap) <= room || size <= 25) break;
    size -= 1;
  }
  page.tight = size; // the checker reads this
  c.fillStyle = book.ink; c.textAlign = 'center';
  if (page.chapter) {
    c.save(); c.globalAlpha = .62; c.font = `700 27px ${FONT}`; c.fillText(`CHAPTER ${page.chapter}`, 450, y); c.restore(); y += 64;
    c.font = `800 52px ${FONT}`; for (const t of heading) { c.fillText(t, 450, y); y += 60; } y += 28;
  }
  c.textAlign = 'left'; c.font = `600 ${size}px ${FONT}`;
  for (const lines of body) { for (const t of lines) { c.fillText(t, M, y); y += step; } y += gap; }
  c.save(); c.globalAlpha = .5; c.textAlign = 'center'; c.font = `600 26px ${FONT}`; c.fillText(index + 1, 450, 1074); c.restore();
}

export function drawSample(ctx, book, index, w, h) {
  const page = book.pages[index]; c = ctx;
  c.save(); c.scale(w / SAMPLE_W, h / SAMPLE_H); c.fillStyle = book.paper || '#fffdf7'; c.fillRect(0, 0, 900, 1120);
  if (book.layout === 'chapter' && !page.cover) { c.textBaseline = 'alphabetic'; drawChapterPage(book, page, index); c.restore(); return; }
  c.save(); if (!page.cover) { c.beginPath(); c.rect(0, 0, 900, 800); c.clip(); } page.draw(); c.restore();
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  if (page.cover) {
    c.font = `800 ${page.back ? 76 : 104}px ${FONT}`; const lines = wrap(page.title, 780);
    lines.forEach((t, i) => { const y = (page.back ? 160 : 150) + i * 98; c.lineWidth = 18; c.lineJoin = 'round'; c.strokeStyle = book.ink; c.strokeText(t, 450, y); c.fillStyle = '#fff'; c.fillText(t, 450, y); });
  } else {
    c.fillStyle = book.ink; let y = 885;
    if (page.title) { c.font = `800 64px ${FONT}`; c.fillText(page.title, 450, y); y += 64; }
    const [size, step] = book.big === 'mid' ? [45, 55] : book.big ? [58, 68] : [41, 54]; // large print for the youngest, a little smaller from 5 to 7
    c.font = `600 ${size}px ${FONT}`; const lines = wrap(page.text, 760); if (!page.title) y += (3 - lines.length) * step * 0.45;
    lines.forEach((t, i) => c.fillText(t, 450, y + i * step));
    c.font = `600 26px ${FONT}`; c.globalAlpha = .55; c.fillText(index + 1, index % 2 ? 60 : 840, 1085); c.globalAlpha = 1;
  }
  c.restore();
}
