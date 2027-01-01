/** The banner at the top of the library: one card for each series whose covers are all painted, with a fan of its covers and a button that opens the next book to read. */
import { samples } from './samples.js';
import { painted } from './covers.js';

const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2+'];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const tint = (ink, part) => `color-mix(in srgb, ${ink} ${part}%, #fff)`;
const PASTEL = ['#e86a9a', '#7a6ee0', '#3aa0d8', '#3dbb8a', '#f29a4a', '#c46ad8', '#e0635a', '#4f8fe8'];

/** Series in shelf order, kept only when every book in them has a painted cover. */
export function collections(limit = 12) {
  const by = new Map();
  for (const b of samples) if (b.series) { if (!by.has(b.series)) by.set(b.series, []); by.get(b.series).push(b); }
  return [...by.values()].filter((list) => list.length >= 4 && list.every((b) => painted.has(b.id)))
    .sort((a, b) => LEVELS.indexOf(a[0].level) - LEVELS.indexOf(b[0].level)).slice(0, limit);
}

/** @param next (list of the series' book ids) => the id to open from "Start reading" */
export function drawBanner(root, next) {
  const sets = collections();
  if (!sets.length) { root.hidden = true; return; }
  root.innerHTML = `<button type="button" class="turn back" aria-label="Previous collections"><svg aria-hidden="true"><use href="#i-left"/></svg></button>
  <ul class="track">${sets.map((list, i) => {
    const first = list[0], ink = PASTEL[i % PASTEL.length], fan = list.slice(0, 5);
    return `<li class="set" style="--a:${tint(ink, 22)};--b:${tint(ink, 48)};--ink:${ink}" aria-label="${esc(first.series)}, ${list.length} books">
      <span class="wash" aria-hidden="true" style="background-image:url('covers/${esc(list[Math.min(1, list.length - 1)].id)}.jpg')"></span>
      <h3>${esc(first.series)}</h3>
      <p class="about">${esc(first.level)} · ages ${esc(first.age)} · ${list.length} books</p>
      <span class="fan" aria-hidden="true">${fan.map((b, n) => `<span class="cover" style="--n:${n - (fan.length - 1) / 2}" data-late="${esc(b.id)}"></span>`).join('')}</span>
      <a class="go" href="#read-${esc(next(list.map((b) => b.id)))}" data-set="${i}">Start reading</a>
    </li>`;
  }).join('')}</ul>
  <button type="button" class="turn ahead" aria-label="More collections"><svg aria-hidden="true"><use href="#i-right"/></svg></button>`;
  const track = root.querySelector('.track'), step = (dir) => track.scrollBy({ left: dir * (track.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  root.querySelector('.back').addEventListener('click', () => step(-1));
  root.querySelector('.ahead').addEventListener('click', () => step(1));
  const ends = () => { root.querySelector('.back').disabled = track.scrollLeft < 8; root.querySelector('.ahead').disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
  track.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  return (pick) => { for (const a of root.querySelectorAll('.go')) a.href = `#read-${pick(sets[+a.dataset.set].map((b) => b.id))}`; };
}
