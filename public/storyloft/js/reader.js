import { Flipper } from './flip.js';
import { openPdf, openSample, BookError } from './source.js';
import { getFile, settings } from './store.js';
import { rustle } from './sound.js';

const $ = (id) => document.getElementById(id);
const PAPERS = { day: [1, 1, 1], warm: [1, 0.945, 0.84], night: [0.66, 0.6, 0.52] };
const el = $('reader');
let now = null; // { book, source, flipper, save }

/** Opens a book over the library. `save(changes)` keeps the reader's place. */
export async function openReader(book, { save, askPassword }) {
  closeReader();
  const me = now = { book, save };
  el.hidden = false; document.body.classList.add('reading'); el.classList.remove('quiet', 'failed');
  $('r-title').textContent = book.title; $('r-wait').hidden = false; $('r-error').hidden = true; $('r-end').hidden = true;
  for (const id of ['r-pages', 'r-menu']) toggle(id, false);
  $('r-label').textContent = ''; $('r-back').focus({ preventScroll: true });
  try {
    if (book.sample) me.source = openSample(book.id);
    else {
      const file = await getFile(book.id);
      if (now !== me) return;
      if (!file) throw new BookError('This book’s file is missing from this device. Remove it and add it again.');
      const source = await openPdf(file, { password: book.password, askPassword });
      if (now !== me) return source.close();
      me.source = source;
    }
    const canvas = document.createElement('canvas'); canvas.id = 'r-canvas'; canvas.setAttribute('role', 'img');
    $('r-stage').prepend(canvas);
    const flipper = me.flipper = new Flipper(canvas, me.source, {
      inset: innerWidth < 700 || innerHeight < 500 ? { x: 10, top: 60, bottom: 58 } : { x: 72, top: 76, bottom: 78 }, layout: settings.get('layout', 'auto'),
      onChange: () => now === me && arrived(), onTurn: (k) => settings.get('sound', true) && rustle(k),
      onEnd: () => { $('r-quiz').hidden = !book.quiz; if (book.quiz) $('r-quiz').href = book.quiz; $('r-end').hidden = false; $('r-again').focus(); }, onTapMiddle: () => el.classList.toggle('quiet'), onZoom: showZoom,
    });
    flipper.setTint(PAPERS[settings.get('paper', 'day')] || PAPERS.day); paper();
    const start = book.finished && book.page >= me.source.count - 1 ? 1 : book.page || 1;
    $('r-slider').max = me.source.count;
    if (start > 1) flipper.goTo(start, false);
    arrived(); showZoom(1);
    await flipper.ready(flipper.t, 20000);
    if (now === me) $('r-wait').hidden = true;
  } catch (error) {
    if (now !== me) return;
    if (!(error instanceof BookError)) console.error(error);
    $('r-wait').hidden = true; el.classList.add('failed'); $('r-error').hidden = false;
    $('r-error-text').textContent = error instanceof BookError ? error.message : 'Something went wrong while opening this book. Close it and try again.';
  }
}
export function closeReader() {
  const was = now; now = null; hush(); if (!was) return;
  was.flipper?.destroy(); was.source?.close(); $('r-canvas')?.remove(); $('r-grid').replaceChildren(); thumbs?.disconnect();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  el.hidden = true; document.body.classList.remove('reading');
}

function arrived() {
  const { flipper: f, source, book, save } = now, shown = f.pages, n = source.count;
  $('r-label').textContent = `${shown.length > 1 ? `${shown[0]}–${shown[1]}` : shown[0]} of ${n}`;
  const s = $('r-slider'); if (document.activeElement !== s || !sliding) s.value = shown.at(-1) === n ? n : shown[0]; fillSlider();
  $('r-prev').disabled = f.t === 0; $('r-next').classList.toggle('last', f.t === f.last);
  $('r-canvas').setAttribute('aria-label', `${book.title}, page ${shown.join(' and ')} of ${n}`);
  $('r-mark').setAttribute('aria-pressed', shown.some((p) => (book.marks || []).includes(p)));
  const finished = f.t === f.last && n > 1; if (!finished) $('r-end').hidden = true;
  save({ page: shown[0], opened: Date.now(), ...(finished ? { finished: true } : {}) });
  const me = now, key = shown.join();
  Promise.all(shown.map((p) => source.text(p))).then((t) => { if (now === me && f.pages.join() === key) { $('r-text').textContent = t.filter(Boolean).join(' '); } });
  if (speech && speech.pages !== key && !speech.turning) hush();
}
const fillSlider = () => { const s = $('r-slider'); s.style.setProperty('--at', `${(s.value - 1) / Math.max(1, s.max - 1) * 100}%`); };
function showZoom(z) { $('r-zoom').textContent = `${Math.round(z * 100)}%`; $('r-out').disabled = z <= 1.001; $('r-in').disabled = z >= 3.99; el.classList.toggle('zoomed', z > 1.001); }
function toggle(id, on = $(id).hidden) { $(id).hidden = !on; document.querySelector(`[aria-controls="${id}"]`)?.setAttribute('aria-expanded', on); }
function paper() {
  const p = settings.get('paper', 'day'); el.dataset.paper = p;
  for (const i of document.querySelectorAll('[name=paper]')) i.checked = i.value === p;
  for (const i of document.querySelectorAll('[name=layout]')) i.checked = i.value === settings.get('layout', 'auto');
  $('r-sound').checked = settings.get('sound', true);
}

// ---- all pages at once ----
let thumbs;
function showPages() {
  if (!now?.source) return;
  toggle('r-menu', false); const open = $('r-pages').hidden; toggle('r-pages', open); if (!open) return;
  const me = now, { source, flipper, book } = me, grid = $('r-grid'); hush();
  if (!grid.children.length) {
    let busy = false; const wait = new Set();
    const work = async () => {
      if (busy) return; busy = true;
      while (wait.size && now === me) { const b = wait.values().next().value; wait.delete(b); try { const c = await source.render(+b.dataset.page, 220, Math.round(220 / source.aspect)); b.querySelector('span').replaceChildren(c); } catch { /* the number still works */ } }
      busy = false;
    };
    thumbs = new IntersectionObserver((list) => { for (const { target, isIntersecting } of list) if (!target.querySelector('canvas')) isIntersecting ? wait.add(target) : wait.delete(target); work(); }, { root: $('r-pages'), rootMargin: '200px' });
    for (let p = 1; p <= source.count; p++) {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.page = p; b.setAttribute('aria-label', `Page ${p}`);
      b.innerHTML = `<span style="aspect-ratio:${source.aspect}"></span><b>${p}</b>`; grid.append(b); thumbs.observe(b);
    }
  }
  for (const b of grid.children) { b.toggleAttribute('aria-current', flipper.pages.includes(+b.dataset.page)); b.classList.toggle('marked', (book.marks || []).includes(+b.dataset.page)); }
  const at = grid.querySelector('[aria-current]'); at?.scrollIntoView({ block: 'center' }); at?.focus({ preventScroll: true });
}

// ---- read to me ----
let speech = null;
function hush() { if (!speech) return; const s = speech; speech = null; clearTimeout(s.timer); window.speechSynthesis?.cancel(); $('r-read').setAttribute('aria-pressed', false); }
async function readAloud() {
  if (speech) return hush();
  const me = now; if (!me?.flipper) return;
  const mine = speech = { pages: '' }; $('r-read').setAttribute('aria-pressed', true);
  speechSynthesis.cancel(); let said = false;
  const speak = (text) => new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text); u.lang = me.book.lang || 'en-GB'; u.rate = 0.88;
    const v = speechSynthesis.getVoices(); u.voice = v.find((x) => x.lang.replace('_', '-') === u.lang) || v.find((x) => x.lang.startsWith(u.lang.slice(0, 2))) || null;
    u.onend = () => resolve(true); u.onerror = (e) => resolve(e.error === 'interrupted' || e.error === 'canceled'); mine.u = u; speechSynthesis.speak(u);
  });
  const live = () => speech === mine && now === me;
  while (live()) {
    const f = me.flipper; mine.pages = f.pages.join(); mine.turning = false;
    for (const p of f.pages) {
      const text = await me.source.text(p); if (!live()) return;
      // Short pieces: some browsers fall silent after about fifteen seconds of one long piece.
      for (const piece of text.match(/[^.!?…]+[.!?…]*[”"’')]*\s*|[.!?…]+/g) || []) { if (!/[\p{L}\p{N}]/u.test(piece)) continue; const ok = await speak(piece.trim()); if (!live()) return; if (!ok) { hush(); return say('This device has no voice for this book’s language.'); } said = true; }
    }
    if (f.t >= f.last) { hush(); if (!said) say('There are no words to read aloud. The pages of this book are pictures.'); return; }
    if (!said && f.t > 5) { hush(); return say('There are no words to read aloud here. These pages are pictures.'); }
    await new Promise((r) => { mine.timer = setTimeout(r, said ? 500 : 900); }); if (!live()) return;
    mine.turning = true; const t = f.t; f.next();
    for (let i = 0; i < 40 && live() && f.t === t; i++) await new Promise((r) => { mine.timer = setTimeout(r, 100); });
  }
}
let sayTimer;
function say(text) { const n = $('r-say'); n.textContent = text; n.hidden = false; clearTimeout(sayTimer); sayTimer = setTimeout(() => { n.hidden = true; }, 5000); }

// ---- controls ----
let sliding = false;
const on = (id, fn, type = 'click') => $(id).addEventListener(type, fn);
const leave = () => { location.hash = ''; };
on('r-back', leave); on('r-error-back', leave); on('r-shelf', leave);
on('r-prev', () => now?.flipper?.prev()); on('r-next', () => now?.flipper?.next());
on('r-again', () => { $('r-end').hidden = true; now?.flipper?.goTo(1); });
on('r-slider', () => { sliding = true; fillSlider(); $('r-label').textContent = `Page ${$('r-slider').value}`; }, 'input');
on('r-slider', () => { sliding = false; const f = now?.flipper; if (f) { const p = +$('r-slider').value; if (f.turnOf(p) === f.t) arrived(); else f.goTo(p); } }, 'change');
on('r-in', () => now?.flipper?.setZoom(now.flipper.zoom * 1.35)); on('r-out', () => now?.flipper?.setZoom(now.flipper.zoom / 1.35));
on('r-grid-open', showPages); on('r-pages-close', () => { toggle('r-pages', false); $('r-grid-open').focus(); });
on('r-grid', (e) => { const b = e.target.closest('button'); if (b) { toggle('r-pages', false); now.flipper.goTo(+b.dataset.page); } });
on('r-more', (e) => { e.stopPropagation(); toggle('r-menu'); });
on('r-menu', (e) => { const { name, value, checked } = e.target; if (name === 'paper') { settings.set('paper', value); now?.flipper?.setTint(PAPERS[value]); } else if (name === 'layout') { settings.set('layout', value); now?.flipper?.setLayout(value); } else settings.set('sound', checked); paper(); }, 'change');
on('r-mark', () => {
  const f = now?.flipper; if (!f) return; const { book, save } = now, had = book.marks || [], here = f.pages;
  save({ marks: here.some((p) => had.includes(p)) ? had.filter((p) => !here.includes(p)) : [...had, here[0]].sort((a, b) => a - b) }); arrived();
});
if ('speechSynthesis' in window) { on('r-read', readAloud); speechSynthesis.getVoices(); } else $('r-read').hidden = true;
if (document.fullscreenEnabled) on('r-full', () => (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()).catch(() => say('Full screen is not available here.'))); else $('r-full').hidden = true;
document.addEventListener('pointerdown', (e) => { if (!$('r-menu').hidden && !e.target.closest('#r-menu,#r-more')) toggle('r-menu', false); });
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
document.addEventListener('keydown', (e) => {
  if (!now || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') { if (!$('r-pages').hidden) toggle('r-pages', false); else if (!$('r-menu').hidden) toggle('r-menu', false); else if (!$('r-end').hidden) $('r-end').hidden = true; else if (!document.fullscreenElement) leave(); return; }
  const f = now.flipper; if (!f || e.ctrlKey || e.metaKey || e.altKey || !$('r-pages').hidden || e.target.matches('input')) return;
  const keys = { ArrowRight: () => f.next(), PageDown: () => f.next(), ArrowLeft: () => f.prev(), PageUp: () => f.prev(), Home: () => f.goTo(1), End: () => f.goTo(now.source.count), '+': () => f.setZoom(f.zoom * 1.35), '=': () => f.setZoom(f.zoom * 1.35), '-': () => f.setZoom(f.zoom / 1.35), 0: () => f.setZoom(1) };
  if (e.key === ' ' && !e.target.matches('button')) keys[' '] = () => f.next();
  if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
});
export const current = () => now; // for tests
