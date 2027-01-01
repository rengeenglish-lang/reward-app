import { allBooks, addBook, saveBook, removeBook, settings, lasting } from './store.js';
import { openPdf, openSample, BookError } from './source.js';
import { samples } from './samples.js';
import { Flipper } from './flip.js';
import { watchPeeks } from './thumb.js';
import { drawBanner } from './banner.js';
import { openReader, closeReader, current } from './reader.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const CATEGORIES = ['Stories', 'Science', 'Numbers', 'Languages', 'History', 'Animals', 'Comics', 'Other'];
const LANGUAGES = { en: 'English', tr: 'Türkçe', fr: 'Français', de: 'Deutsch', es: 'Español', ar: 'العربية' };
// Each filter: its button, the choices, and how to read a book's own value. The first four are also fields in the Edit window.
const FILTERS = [
  { id: 'age', name: 'Age', options: ['3–5', '5–7', '6–8', '9–12', '13+'] },
  { id: 'level', name: 'Reading Level', options: ['Pre-A1', 'A1', 'A2', 'B1', 'B2+'] },
  { id: 'kind', name: 'Fiction/Non-Fiction', options: ['Fiction', 'Non-fiction'] },
  { id: 'format', name: 'Format', options: ['Picture book', 'Chapter book', 'Comic', 'Textbook', 'Worksheet'] },
  { id: 'lang', name: 'Language', options: Object.values(LANGUAGES), of: (b) => LANGUAGES[(b.lang || '').slice(0, 2)] },
  { id: 'quiz', name: 'Quiz', options: ['Has a quiz', 'No quiz'], of: (b) => (b.quiz ? 'Has a quiz' : 'No quiz') },
];
const FIELDS = ['age', 'level', 'kind', 'format'];
const picked = Object.fromEntries(FILTERS.map((f) => [f.id, new Set()]));
const valueOf = (f, b) => (f.of ? f.of(b) : b[f.id]);
const passes = (b, except) => FILTERS.every((f) => f.id === except || !picked[f.id].size || picked[f.id].has(valueOf(f, b)));
let openFilter = '';
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
let books = [], shelf = 'All', hero, banner;
const covers = new Map();

async function start() {
  $('e-category').innerHTML = CATEGORIES.map((x) => `<option>${x}</option>`).join('');
  for (const f of FILTERS) if (FIELDS.includes(f.id)) $(`e-${f.id}`).innerHTML = `<option value="">Not set</option>${f.options.map((x) => `<option>${x}</option>`).join('')}`;
  let saved = [];
  try { saved = await allBooks(); } catch (error) { console.error(error); notice('Your saved books could not be read. Reload the page to try again.', true); }
  const byId = new Map(saved.map((b) => [b.id, b]));
  books = [...saved.filter((b) => !b.sample), ...samples.map(({ id, title, author, category, lang, age, level, kind, format, pages }, i) => ({ id, sample: true, title, author, category, lang, age, level, kind, format, pages: pages.length, added: -i, ...byId.get(id) }))];
  banner = drawBanner($('banner'), nextOf);
  draw(); heroBook(); if (!lasting) notice('This browser is blocking storage, so books you add will be gone when you close the page.', true);
  route();
}

// The built-in covers are drawn only when they are about to be seen, so a shelf of hundreds of books opens quickly.
const waiting = new Set(); let drawing = false;
const near = new IntersectionObserver((seen) => { for (const { isIntersecting, target } of seen) isIntersecting ? waiting.add(target) : waiting.delete(target); drawCovers(); }, { rootMargin: '500px 0px' });
async function drawCovers() {
  if (drawing) return; drawing = true;
  while (waiting.size) {
    const spot = waiting.values().next().value, id = spot.dataset.late; waiting.delete(spot); near.unobserve(spot);
    try {
      if (!covers.has(id)) { const page = await openSample(id).render(1, 400, 498); covers.set(id, page.toDataURL('image/jpeg', 0.88)); await new Promise((r) => setTimeout(r)); }
      if (spot.isConnected) { spot.innerHTML = `<img src="${covers.get(id)}" alt="" draggable="false">`; delete spot.dataset.late; }
    } catch (error) { console.error(error); }
  }
  drawing = false;
}

// ---- the banner: "Start reading" opens the book in the series that is under way, or the first one not read yet ----
function nextOf(ids) {
  const list = ids.map((id) => books.find((b) => b.id === id)).filter((b) => b && !b.hidden);
  return (list.find(reading) || list.find((b) => !b.finished) || list[0] || { id: ids[0] }).id;
}

// ---- shelves ----
const TAB = { All: 'all', Favourites: 'fav', Stories: 'stories', Science: 'science', Numbers: 'numbers', Languages: 'languages', History: 'history', Animals: 'animals', Comics: 'comics', Other: 'other' };
function cover(b) {
  if (!covers.has(b.id) && b.cover) covers.set(b.id, URL.createObjectURL(b.cover));
  return covers.get(b.id) || '';
}
const reading = (b) => b.opened && !b.finished && b.page > 1;
function card(b) {
  const src = cover(b), done = Math.round((b.page || 1) / b.pages * 100);
  return `<li><a class="book" href="#read-${esc(b.id)}" aria-label="Read ${esc(b.title)}"><span class="cover"${src || !b.sample ? '' : ` data-late="${esc(b.id)}"`}>${src ? `<img src="${esc(src)}" alt="" draggable="false">` : ''}</span></a>
    <div class="under"><div><h3>${esc(b.title)}</h3>${b.author ? `<p>${esc(b.author)}</p>` : ''}<p class="count">${icon('pages')} ${b.pages} ${b.pages === 1 ? 'page' : 'pages'}</p></div><button type="button" class="heart" data-fav="${esc(b.id)}" aria-pressed="${!!b.fav}" aria-label="Favourite: ${esc(b.title)}" title="${b.fav ? 'Remove from favourites' : 'Add to favourites'}">${icon('heart')}</button><button type="button" class="dots" data-edit="${esc(b.id)}" aria-label="Edit ${esc(b.title)}">${icon('dots')}</button></div>
    ${b.finished ? `<p class="state">${icon('check')} Finished</p>` : reading(b) ? `<p class="state"><i><i style="width:${done}%"></i></i> Page ${b.page} of ${b.pages}</p>` : ''}</li>`;
}
function draw() {
  const q = $('search').value.trim().toLocaleLowerCase(), mine = books.filter((b) => !b.hidden);
  const have = CATEGORIES.filter((x) => mine.some((b) => b.category === x));
  if (mine.some((b) => b.fav)) have.unshift('Favourites');
  if (shelf !== 'All' && !have.includes(shelf)) shelf = 'All';
  $('chips').innerHTML = ['All', ...have].map((x) => `<button type="button" data-shelf="${x}" aria-pressed="${x === shelf}"><svg class="tab-${TAB[x] || 'other'}" aria-hidden="true"><use href="#t-${TAB[x] || 'other'}"/></svg>${x === 'All' ? 'All books' : x}</button>`).join('');
  drawFilters(mine); const filtering = FILTERS.some((f) => picked[f.id].size);
  const list = mine.filter((b) => passes(b) && (shelf === 'All' || (shelf === 'Favourites' ? b.fav : b.category === shelf)) && (!q || `${b.title} ${b.author}`.toLocaleLowerCase().includes(q))).sort((a, b) => b.added - a.added);
  const going = q || filtering || shelf !== 'All' ? [] : mine.filter(reading).sort((a, b) => b.opened - a.opened).slice(0, 6);
  $('going').hidden = !going.length; $('going-list').innerHTML = going.map(card).join('');
  $('shelf').innerHTML = list.map(card).join('');
  near.disconnect(); waiting.clear(); for (const spot of document.querySelectorAll('[data-late]')) near.observe(spot);
  $('empty').hidden = !!list.length; $('empty').textContent = filtering ? 'No book matches these filters. A book only shows here once its details are filled in: use the three dots under a book.' : q ? `No book matches “${$('search').value.trim()}”.` : 'This shelf is empty. Add a PDF to fill it.';
}
function drawFilters(mine) {
  const any = FILTERS.some((f) => picked[f.id].size);
  for (const f of FILTERS) {
    const b = $(`f-${f.id}`), n = picked[f.id].size, open = openFilter === f.id;
    b.textContent = n ? `${f.name} (${n})` : f.name; b.classList.toggle('on', !!n); b.setAttribute('aria-expanded', open);
  }
  $('f-clear').hidden = !any; $('f-panel').hidden = !openFilter;
  const f = FILTERS.find((x) => x.id === openFilter); if (!f) return;
  // Counts follow the other filters, so a choice that would find nothing says 0 before it is pressed.
  const near = mine.filter((b) => passes(b, f.id)), count = (x) => near.filter((b) => valueOf(f, b) === x).length;
  if ($('f-panel').dataset.of !== f.id) { $('f-panel').dataset.of = f.id; $('f-panel').innerHTML = `<legend>${f.name}</legend>${f.options.map((x, i) => `<label><input type="checkbox" id="o-${f.id}-${i}" value="${x}"><span>${x} <small></small></span></label>`).join('')}`; }
  for (const i of $('f-panel').querySelectorAll('input')) { i.checked = picked[f.id].has(i.value); i.nextElementSibling.lastElementChild.textContent = count(i.value); }
}
async function change(b, changes) {
  Object.assign(b, changes);
  try { await saveBook(b); } catch (error) { console.error(error); }
}

// ---- the book in the hero is a real one: turn it ----
function heroBook() {
  if (hero || current() || !$('hero-stage')) return;
  const canvas = Object.assign(document.createElement('canvas'), { id: 'hero-book' });
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'An open picture book. Drag a page to turn it.');
  $('hero-stage').prepend(canvas);
  hero = new Flipper(canvas, openSample('sample-lighthouse'), { inset: innerWidth < 640 ? { x: 18, top: 30, bottom: 36 } : { x: 40, top: 40, bottom: 48 }, layout: 'double', wheel: false });
  hero.goTo(2, false);
}
function dropHero() { hero?.destroy(); hero = null; $('hero-book')?.remove(); }

// ---- adding books ----
let line = Promise.resolve();
function add(files) {
  const list = [...files]; if (!list.length) return;
  for (const file of list) {
    const row = document.createElement('li'); row.innerHTML = `<b></b><span>Waiting</span>`; row.firstChild.textContent = file.name; $('jobs').append(row);
    const tell = (text, kind) => { row.lastChild.textContent = text; row.className = kind || ''; if (kind) setTimeout(() => row.remove(), kind === 'bad' ? 12000 : 3500); };
    line = line.then(() => addOne(file, tell, list.length === 1)).catch((error) => {
      if (!(error instanceof BookError)) console.error(error);
      tell(error instanceof BookError ? error.message : error?.name === 'QuotaExceededError' ? 'There is no room left on this device. Remove a book and try again.' : 'This book could not be added. Try again.', 'bad');
    });
  }
}
async function addOne(file, tell, alone) {
  tell('Opening');
  const twin = books.find((b) => b.file === file.name && b.size === file.size);
  if (twin) throw new BookError(`“${twin.title}” is already on your shelf.`);
  const source = await openPdf(file, { askPassword: (wrong) => askPassword(file.name, wrong) });
  try {
    tell('Making the cover');
    const size = (await source.doc.getPage(1)).getViewport({ scale: 1 }), w = 420, h = Math.round(w * Math.min(2, Math.max(0.5, size.height / size.width)));
    const pic = await source.render(1, w, h), blob = await new Promise((r) => pic.toBlob(r, 'image/jpeg', 0.86));
    const info = await source.info(), name = file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    const usable = info.title && !/^(untitled|microsoft|slide|document\d*$|.*\.(docx?|pptx?|pdf|indd|qxd)$)/i.test(info.title);
    const book = { id: `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, title: usable ? info.title : name || 'Untitled book', author: info.author, category: 'Stories', lang: 'en-GB', pages: source.count, added: Date.now(), file: file.name, size: file.size, cover: blob, page: 1, ...(source.password ? { password: source.password } : {}) };
    tell('Putting it on the shelf');
    await addBook(book, file);
    books.unshift(book); shelf = 'All'; for (const s of Object.values(picked)) s.clear(); $('search').value = ''; draw(); tell('On your shelf', 'good');
    if (alone && !document.querySelector('dialog[open]') && !current()) edit(book.id, true); // ask for the details while the book is fresh in mind
  } finally { source.close(); }
}
function askPassword(name, wrong) {
  return new Promise((resolve) => {
    const d = $('lock'), box = $('l-word'); $('l-name').textContent = name; $('l-wrong').hidden = !wrong; box.value = '';
    d.returnValue = ''; d.showModal(); d.addEventListener('close', () => { const v = box.value; box.value = ''; resolve(d.returnValue === 'ok' ? v : null); }, { once: true });
  });
}
let noticeTimer;
function notice(text, stay) { $('notice').textContent = text; $('notice').hidden = false; clearTimeout(noticeTimer); if (!stay) noticeTimer = setTimeout(() => { $('notice').hidden = true; }, 5000); }

// ---- changing a book ----
let editing;
function edit(id, fresh) {
  const b = editing = books.find((x) => x.id === id); if (!b) return;
  $('e-head').textContent = fresh ? 'Your book is on the shelf' : 'Edit book'; $('e-hint').hidden = !fresh;
  for (const k of ['title', 'author', 'category', 'lang', 'quiz', ...FIELDS]) $(`e-${k}`).value = b[k] || '';
  $('e-fav').checked = !!b.fav; armed(false); $('edit').returnValue = ''; $('edit').showModal();
}
const armed = (on) => { $('e-remove').dataset.sure = on ? '1' : ''; $('e-remove').textContent = on ? 'Yes, remove it' : 'Remove book'; };
$('e-form').addEventListener('submit', () => { if (!editing) return; change(editing, { ...Object.fromEntries(FIELDS.map((k) => [k, $(`e-${k}`).value])), quiz: webLink($('e-quiz').value), title: $('e-title').value.trim() || editing.title, author: $('e-author').value.trim(), category: $('e-category').value, lang: $('e-lang').value, fav: $('e-fav').checked }).then(draw); draw(); });
const webLink = (text) => { try { const u = new URL(text.trim()); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch { return ''; } };
$('e-remove').addEventListener('click', async () => {
  if (!$('e-remove').dataset.sure) return armed(true);
  const b = editing; $('edit').close();
  try {
    if (b.sample) await change(b, { hidden: true }); else { await removeBook(b.id); books = books.filter((x) => x !== b); URL.revokeObjectURL(covers.get(b.id)); covers.delete(b.id); }
    draw(); notice(`“${b.title}” was removed.`);
  } catch (error) { console.error(error); notice('The book could not be removed. Try again.'); }
});
for (const b of document.querySelectorAll('dialog [data-close]')) b.addEventListener('click', () => b.closest('dialog').close());

// ---- wiring ----
function route() {
  const id = location.hash.startsWith('#read-') ? location.hash.slice(6) : '', b = books.find((x) => x.id === id);
  if (b) { if (current()?.book === b) return; dropHero(); $('library').inert = true; openReader(b, { save: (changes) => change(b, changes), askPassword: (wrong) => askPassword(b.title, wrong) }); }
  else { const was = current()?.book.id; closeReader(); $('library').inert = false; banner?.(nextOf); draw(); heroBook(); if (was) document.querySelector(`#shelf a[href="#read-${was}"]`)?.focus(); }
}
addEventListener('hashchange', route);
$('search').addEventListener('input', draw);
watchPeeks(document.getElementById('library'), (id) => books.find((x) => x.id === id));
$('filters').innerHTML = FILTERS.map((f) => `<button type="button" id="f-${f.id}" data-filter="${f.id}" aria-expanded="false" aria-controls="f-panel">${f.name}</button>`).join('') + '<button type="button" id="f-clear" hidden>Clear filters</button>';
$('filters').addEventListener('click', (e) => {
  const id = e.target.dataset.filter;
  if (id) openFilter = openFilter === id ? '' : id;
  else if (e.target.id === 'f-clear') { for (const s of Object.values(picked)) s.clear(); openFilter = ''; $('f-age').focus(); } else return;
  draw();
});
$('f-panel').addEventListener('change', (e) => { const set = picked[openFilter]; if (e.target.checked) set.add(e.target.value); else set.delete(e.target.value); draw(); });
$('f-panel').addEventListener('keydown', (e) => { if (e.key === 'Escape') { const id = openFilter; openFilter = ''; draw(); $(`f-${id}`).focus(); } });
$('chips').addEventListener('click', (e) => { const x = e.target.closest('[data-shelf]')?.dataset.shelf; if (x) { shelf = x; draw(); document.querySelector(`[data-shelf="${x}"]`)?.focus(); } });
document.addEventListener('click', (e) => { const id = e.target.closest('[data-edit]')?.dataset.edit; if (id) edit(id); });
// The heart saves a favourite in this browser, like the Favourite box in the Edit window. Only the hearts change, so the shelf keeps its place.
document.addEventListener('click', (e) => {
  const id = e.target.closest('[data-fav]')?.dataset.fav, b = id && books.find((x) => x.id === id); if (!b) return;
  const had = books.some((x) => x.fav && !x.hidden); change(b, { fav: !b.fav });
  for (const h of document.querySelectorAll('[data-fav]')) if (h.dataset.fav === id) { h.setAttribute('aria-pressed', b.fav); h.title = b.fav ? 'Remove from favourites' : 'Add to favourites'; }
  if (shelf === 'Favourites' || had !== books.some((x) => x.fav && !x.hidden)) { draw(); document.querySelector(`[data-fav="${CSS.escape(id)}"]`)?.focus(); }
});
for (const b of document.querySelectorAll('[data-add]')) b.addEventListener('click', () => $('file').click());
$('file').addEventListener('change', () => { add($('file').files); $('file').value = ''; });
let over = 0;
const hasFiles = (e) => e.dataTransfer?.types?.includes('Files') && !current();
addEventListener('dragenter', (e) => { if (hasFiles(e)) { over++; document.body.classList.add('dropping'); } });
addEventListener('dragleave', (e) => { if (hasFiles(e) && --over <= 0) { over = 0; document.body.classList.remove('dropping'); } });
addEventListener('dragover', (e) => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault(); });
addEventListener('drop', (e) => { if (!e.dataTransfer?.types?.includes('Files')) return; e.preventDefault(); over = 0; document.body.classList.remove('dropping'); if (!current()) add(e.dataTransfer.files); });
start();
