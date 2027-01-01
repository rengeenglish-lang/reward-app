/** Resting the mouse on a book on the shelf flips through its first pages, as a quick look inside. Touch screens keep the plain cover. */
import { openPdf, openSample } from './source.js';
import { getFile } from './store.js';

const W = 300, H = 374, FIRST = 2, LAST = 9, STEP = 900, WAIT = 280;
const made = new Map(); // book id -> Promise of page pictures, kept for the last few books only
let on = null, timer = 0, stop = null;

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pages are drawn one at a time into a list that the flipping reads as it grows, so the first turn does not wait for the rest.
function picturesOf(b) {
  if (!made.has(b.id)) {
    const list = [], count = Math.min(b.pages || 0, LAST);
    let first; list.ready = new Promise((r) => { first = r; });
    (async () => {
      if (count < FIRST) return;
      const source = b.sample ? openSample(b.id) : await getFile(b.id).then((blob) => blob && openPdf(blob, { password: b.password }));
      if (!source) return;
      try {
        for (let n = FIRST; n <= count; n++) {
          const canvas = await source.render(n, W, H);
          const url = await new Promise((r) => canvas.toBlob((blob) => r(blob && URL.createObjectURL(blob)), 'image/jpeg', 0.82));
          if (url) { list.push(url); first(); }
        }
      } finally { source.close(); }
    })().catch((error) => { console.error(error); if (!list.length) made.delete(b.id); }).finally(() => first());
    made.set(b.id, list);
    while (made.size > 24) { const [old, urls] = made.entries().next().value; made.delete(old); urls.ready.then(() => setTimeout(() => urls.forEach(URL.revokeObjectURL), 20000)); }
  }
  return made.get(b.id);
}

function start(link, b) {
  const cover = link.querySelector('.cover'), front = cover?.querySelector('img');
  if (!cover || !front) return;
  let live = true; const leaves = document.createElement('span'); leaves.className = 'leaves';
  stop = () => { live = false; clearTimeout(timer); link.classList.remove('peeking'); leaves.remove(); };
  const pages = picturesOf(b);
  pages.ready.then(() => {
    if (!live || !pages.length) return;
    link.classList.add('peeking'); cover.append(leaves);
    let at = -1; // -1 is the cover itself
    const turn = () => {
      if (!live) return;
      const from = at < 0 ? front.src : pages[at], next = (at + 1) % pages.length;
      leaves.innerHTML = `<img class="under-page" src="${pages[next]}" alt=""><img class="leaf" src="${from}" alt="">`;
      at = next; timer = setTimeout(turn, STEP);
    };
    turn();
  });
}

/** @param root the element that holds the shelves; @param find (id) => the book with that id */
export function watchPeeks(root, find) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || calm()) return;
    const link = e.target.closest?.('a.book'); if (!link || link === on) return;
    leave(); on = link;
    const id = link.getAttribute('href').slice(6), b = find(id); if (!b) return;
    link.dataset.peek = id;
    timer = setTimeout(() => { if (on === link) start(link, b); }, WAIT);
  });
  root.addEventListener('pointerout', (e) => { if (on && !on.contains(e.relatedTarget)) leave(); });
  addEventListener('hashchange', leave); addEventListener('blur', leave);
}
function leave() { clearTimeout(timer); stop?.(); stop = null; if (on) delete on.dataset.peek; on = null; }
