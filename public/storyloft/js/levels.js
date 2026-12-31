/** Short books in series, one series for each reading level, and comics. A book is written as plain text:
 *   # Title | tones | cover picture          a new book (add "| Category" to change the category)
 *   @ picture words                          a new page, or in a comic a new panel ("---" turns the page)
 *   girl> Hello!   * Later...   !600 BOOM    in a comic: speech for a character in the picture, a caption, a sound at x
 *   = Last words                             the back cover */
import { c, poly } from './art.js';
import { scene, curly, inkOf, box, K } from './scenes.js';
import './cast.js';

const TALL = { wolf: 180, donkey: 206, hodja: 246, car: 120, tall: 300, train: 160, house: 200, bus: 150, astro: 236, pot: 110, planet: 300, robot: 240, alien: 210, compass: 200, man: 262, woman: 250, person: 226, girl: 226, boy: 226, old: 226, wave: 226, point: 226, hiker: 226, sit: 196, sitter: 196, runner: 226, astronaut: 236, hero: 226, heroine: 226, gran: 244, villain: 262, pirate: 250, wizard: 282, witch: 280, knight: 230, ruler: 246, queen: 246, vamp: 226, mummy: 226, zombie: 226, chef: 262, ninja: 226, shade: 226, baby: 126, bear: 172, panda: 172, fox: 180, bunny: 222, mouse: 128, squirrel: 134, pig: 180, monkey: 176, lion: 188, tiger: 172, elephant: 170, frog: 178, hippo: 172, sheep: 168, cow: 180, penguin: 156, duck: 138, hen: 132, croc: 172, dino: 168, monster: 190, bee: 172, snail: 96, snake: 134, worm: 74, spider: 84, bat: 212, dragon: 290, cat: 128, dog: 130, owl: 104, phone: 256, tv: 176, door: 220, ghost: 200, star: 130, tooth: 96, slime: 124, cloud: 266, snowman: 200, pumpkin: 108, radio: 120, laptop: 146, whale: 180, ufo: 236, tree: 260, flask: 160, box: 116, mirror: 240, fish: 150, shark: 160, bones: 290, bird: 88, crab: 100, egg: 100 };
const SIZE = { 'Pre-A1': 42, A1: 38, A2: 34, B1: 31, 'B2+': 29 };
const FACE = '"Baloo 2", sans-serif', PAD = 30, GAP = 18, TOP = 34, FOOT = 1064;

/** Where the panels of a page go: two make two wide strips, three a strip and a pair, four two pairs, five a strip and two pairs. */
function boxes(n) {
  const rows = { 1: [1], 2: [1, 1], 3: [1, 2], 4: [2, 2], 5: [1, 2, 2] }[n], h = (FOOT - TOP - GAP * (rows.length - 1)) / rows.length, out = [];
  rows.forEach((k, r) => { const w = (900 - PAD * 2 - GAP * (k - 1)) / k; for (let i = 0; i < k; i++) out.push({ x: PAD + i * (w + GAP), y: TOP + r * (h + GAP), w, h, narrow: k > 1 }); });
  return out;
}
const wrap = (t, w) => { const out = []; let l = ''; for (const x of t.split(' ')) { const n = l ? `${l} ${x}` : x; if (l && c.measureText(n).width > w) { out.push(l); l = x; } else l = n; } return [...out, l]; };
/** The bubbles of one panel, placed from the top down near whoever is speaking. Also used by the tests, which look at `low`. */
export function bubbles(book, panel, b) {
  let r = place(book, panel, b, 1); // people shrink a little when there is a lot to say
  for (const k of [.92, .84, .76, .68]) { if (!r.list.some((o) => o.low > 8)) break; r = place(book, panel, b, k); }
  return r;
}
function place(book, panel, b, shrink) {
  const size = SIZE[book.level], step = size * 1.12, scale = b.narrow ? .76 : b.w / 900, u = (b.narrow ? 1.15 : b.h > 700 ? 1.7 : 1.3) * shrink, out = []; let floor = b.y + 12;
  const at = (x) => b.x + (b.narrow ? x * .6 * scale : x * scale);
  for (const s of panel.say) {
    c.font = `600 ${size}px ${FACE}`;
    if (s.boom) { out.push({ ...s, cx: at(s.x), cy: b.y + b.h * .52 }); continue; }
    const lines = wrap(s.t, (b.narrow ? 350 : s.who ? 430 : 760)), w = Math.max(...lines.map((l) => c.measureText(l).width)) + 38, h = lines.length * step + 20;
    if (!s.who) { out.push({ ...s, lines, x: b.x + 10, y: floor - 2, w, h }); floor += h + 8; continue; }
    const spot = panel.art.trim().split(/\s+/).map((w) => w.split(':')).find(([n]) => n.replace(/^-|[!(#]$/g, '') === s.who); if (!spot && s.who !== 'off' && !TALL[s.who]) throw new Error(`${book.title}: "${s.who}" is not in the picture`);
    const tx = spot ? at(+spot[1] || 450) : b.x + b.w - 30, ty = spot ? b.y + b.h - (46 + (TALL[s.who] || 140) * (+spot[2] || 1) * u - (+spot[3] || 0) * u) * scale : b.y + b.h * .5;
    const x = Math.min(b.x + b.w - w - 10, Math.max(b.x + 10, tx - w / 2)); let y = floor;
    for (const o of out) if (!o.boom && o.who) { if (x < o.x + o.w + 8 && x + w + 8 > o.x) y = Math.max(y, o.y + o.h + 9); else if (x < o.x) y = Math.max(y, o.y + o.h * .55); }
    out.push({ ...s, lines, x, y, w, h, tx, ty, low: y + h - ty });
  }
  return { list: out, size, step, scale, u };
}
export function drawComic(book, page, index) {
  c.fillStyle = '#fff'; c.fillRect(0, 0, 900, 1120);
  boxes(page.panels.length).forEach((b, i) => {
    const panel = page.panels[i], { list, size, step, scale, u } = bubbles(book, panel, b);
    c.save(); c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 7); c.clip(); c.translate(b.x, b.y); c.scale(scale, scale); if (b.narrow) c.translate(-180, 0);
    scene(panel.art, b.h / scale, book.tones, { u, faced: true, squeeze: b.narrow }); c.restore();
    c.lineWidth = 6; c.strokeStyle = '#17141f'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 7); c.stroke();
    c.lineJoin = 'round';
    for (const o of list) if (o.who) { const m = Math.min(o.x + o.w - 34, Math.max(o.x + 34, o.tx)), end = Math.max(o.y + o.h + 14, Math.min(o.ty - 2, o.y + o.h + 60)); c.lineWidth = 7; c.strokeStyle = '#17141f'; c.beginPath(); c.moveTo(m - 13, o.y + o.h - 12); c.lineTo(m + (o.tx - m) * .7, end); c.lineTo(m + 13, o.y + o.h - 12); c.stroke(); o.tail = [m - 13, o.y + o.h - 12, m + (o.tx - m) * .7, end, m + 13, o.y + o.h - 12]; }
    for (const o of list) {
      if (o.boom) { c.save(); c.translate(o.cx, o.cy); c.rotate(-.12); c.font = `800 ${b.narrow ? 74 : 104}px ${FACE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const k = Math.min(1, (b.w - 40) / c.measureText(o.t).width); c.scale(k, k); c.lineWidth = 20; c.strokeStyle = '#17141f'; c.strokeText(o.t, 0, 0); c.fillStyle = K.gold; c.fillText(o.t, 0, 0); c.restore(); continue; }
      if (o.who) { c.lineWidth = 6; c.strokeStyle = '#17141f'; c.beginPath(); c.roundRect(o.x, o.y, o.w, o.h, Math.min(30, o.h / 2)); c.stroke(); box('#fff', o.x, o.y, o.w, o.h, Math.min(30, o.h / 2)); poly('#fff', ...o.tail); } else { box('#17141f', o.x - 3, o.y - 3, o.w + 6, o.h + 6, 4); box('#ffe9a8', o.x, o.y, o.w, o.h, 2); }
      c.font = `600 ${size}px ${FACE}`; c.fillStyle = '#17141f'; c.textBaseline = 'middle'; c.textAlign = 'center'; o.lines.forEach((l, j) => c.fillText(l, o.x + o.w / 2, o.y + 13 + step * (j + .5)));
    }
  });
  c.font = `600 24px ${FACE}`; c.fillStyle = '#23222c'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.globalAlpha = .55; c.fillText(index + 1, index % 2 ? 60 : 840, 1100); c.globalAlpha = 1;
}
/** The strip at the foot of a cover: which series the book is in, and its reading level. */
export function drawBand(book) {
  box(inkOf(book.tones), 0, 1026, 900, 94); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = `600 38px ${FACE}`; c.fillStyle = '#fff'; c.fillText(`${book.series} ${book.number}`, 44, 1076);
  c.font = `800 36px ${FACE}`; const w = c.measureText(book.level).width + 44; box(K.gold, 856 - w, 1044, w, 58, 29); c.fillStyle = '#23180a'; c.textAlign = 'center'; c.fillText(book.level, 856 - w / 2, 1076);
  if (book.format === 'Comic') { const q = 856 - w - 14; c.font = `800 30px ${FACE}`; box('#d9493f', q - 124, 1044, 124, 58, 10); c.fillStyle = '#fff'; c.fillText('COMIC', q - 62, 1076); }
}

const PRINT = { 'Pre-A1': 'pre', A1: 'a1', A2: 'a2', B1: 'b1', 'B2+': 'b2' };
/** @param about { id, name, level, age, category, kind, comic } */
export function series(about, writing) {
  const comic = !!about.comic, books = []; let book, page, now;
  for (const l of writing.split('\n').map((x) => x.trim())) {
    if (!l) continue;
    if (l[0] === '#' && l[1] === ' ') {
      const [title, tones, art, category] = l.slice(2).split('|').map((x) => x.trim()), number = books.length + 1, name = curly(title);
      book = { id: `${about.id}-${number}`, title: name, author: `Storyloft · ${about.name}`, category: category || about.category || (comic ? 'Comics' : 'Stories'), lang: 'en-GB', age: about.age, level: about.level, kind: about.kind || 'Fiction', format: comic ? 'Comic' : /^B/.test(about.level) ? 'Chapter book' : 'Picture book', print: PRINT[about.level], tones, ink: inkOf(tones), series: about.name, number, pages: [{ cover: 1, title: name, art }] };
      books.push(book); page = null;
    } else if (l[0] === '=') book.pages.push({ cover: 1, back: 1, title: curly(l.slice(1).trim()), art: book.pages[0].art });
    else if (l === '---') page = null;
    else if (l[0] === '@') {
      if (comic) { if (!page) book.pages.push(page = { panels: [], text: '' }); page.panels.push(now = { art: l.slice(1), say: [] }); } else book.pages.push(now = { art: l.slice(1), text: '' });
    } else if (!comic) now.text += (now.text ? '\n' : '') + curly(l);
    else {
      const m = /^(\w+)> (.*)$/.exec(l), boom = /^!(\d+) (.*)$/.exec(l), t = curly((m || boom)?.[2] || l.slice(1).trim());
      now.say.push(boom ? { boom: 1, x: +boom[1], t } : { who: m?.[1], t }); page.text += (page.text ? '\n' : '') + t;
    }
  }
  for (const b of books) b.pages = b.pages.map((p) => p.cover ? { ...p, draw() { scene(p.art, 1120, b.tones, { faced: true }); } } : p);
  return books;
}
export { boxes };
