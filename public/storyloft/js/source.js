/** A book the flipper can draw: { count, aspect, render(), text(), close() }. PDFs and the built-in books look the same from outside. */
import { samples } from './samples.js';
import { drawSample, SAMPLE_W, SAMPLE_H } from './art.js';
import { coverArt, pageArt } from './covers.js';

const here = (path) => new URL(`../vendor/${path}`, import.meta.url).href;
let library;
function pdfjs() {
  return library ||= import('../vendor/pdf.min.mjs').then((lib) => {
    lib.GlobalWorkerOptions.workerSrc = here('pdf.worker.min.mjs'); return lib;
  }).catch((error) => { library = null; throw error; });
}

export class BookError extends Error {}

/** @param askPassword (wrongBefore) => Promise<string|null> */
export async function openPdf(blob, { password, askPassword } = {}) {
  const head = new TextDecoder('latin1').decode(await blob.slice(0, 1024).arrayBuffer());
  if (!head.includes('%PDF-')) throw new BookError('This file is not a PDF. Export or save it as a PDF and try again.');
  const lib = await pdfjs();
  // Read the file in slices so that a 200 MB picture book does not have to fit in memory.
  const range = new lib.PDFDataRangeTransport(blob.size, null);
  let failed;
  const broken = new Promise((_, reject) => { failed = reject; }); broken.catch(() => {});
  range.requestDataRange = (begin, end) => { blob.slice(begin, end).arrayBuffer().then((b) => range.onDataRange(begin, new Uint8Array(b)), () => failed(new BookError('This book’s file can no longer be read. Remove it and add it again.'))); };
  const task = lib.getDocument({ range, password, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144, cMapUrl: here('cmaps/'), cMapPacked: true, standardFontDataUrl: here('standard_fonts/'), wasmUrl: here('wasm/'), isEvalSupported: false });
  let used = password, gaveUp = false;
  task.onPassword = async (reply, reason) => {
    const answer = askPassword ? await askPassword(reason === lib.PasswordResponses.INCORRECT_PASSWORD) : null;
    if (answer === null) { gaveUp = true; reply(new Error('No password')); } else { used = answer; reply(answer); }
  };
  let doc;
  try { doc = await Promise.race([task.promise, broken]); } catch (error) {
    task.destroy().catch(() => {});
    if (error instanceof BookError) throw error;
    if (gaveUp || error?.name === 'PasswordException') throw new BookError('This book is locked with a password, so it was not opened.');
    throw new BookError('This PDF is damaged and could not be opened.');
  }
  const first = (await doc.getPage(Math.min(doc.numPages, 2))).getViewport({ scale: 1 }); // page 1 is often an odd-sized cover
  const texts = new Map();
  return {
    doc, count: doc.numPages, aspect: Math.min(2.4, Math.max(0.4, first.width / first.height)), password: used,
    async render(number, w, h, gate = (go) => go()) {
      const page = await Promise.race([doc.getPage(number), broken]), size = page.getViewport({ scale: 1 });
      const scale = Math.min(w / size.width, h / size.height);
      const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
      // A hair of difference in shape is a rounding error, not a margin: fill the page.
      const sx = Math.abs(w / size.width / scale - 1) < 0.012 ? w / size.width / scale : 1, sy = Math.abs(h / size.height / scale - 1) < 0.012 ? h / size.height / scale : 1;
      const viewport = page.getViewport({ scale });
      const work = page.render({ canvas, viewport, transform: [sx, 0, 0, sy, (w - size.width * scale * sx) / 2, (h - size.height * scale * sy) / 2], background: '#fff' });
      work.onContinue = gate;
      await Promise.race([work.promise, broken]);
      page.cleanup();
      return canvas;
    },
    text(number) {
      if (!texts.has(number)) texts.set(number, doc.getPage(number).then((p) => p.getTextContent()).then(({ items }) => tidy(items.map((i) => (i.str || '') + (i.hasEOL ? '\n' : '')).join(''))).catch(() => ''));
      return texts.get(number);
    },
    async info() { const m = await doc.getMetadata().catch(() => null); return { title: m?.info?.Title?.trim?.() || '', author: (m?.info?.Author?.trim?.() || '').replace(/^\(?(anonymous|unknown|user|admin|owner)\)?$/i, '') }; },
    close() { task.destroy().catch(() => {}); },
  };
}
const tidy = (s) => s.replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2').replace(/\s+/g, ' ').trim();

export function openSample(id) {
  const book = samples.find((b) => b.id === id);
  if (!book) throw new BookError('This book is no longer here.');
  return {
    count: book.pages.length, aspect: SAMPLE_W / SAMPLE_H,
    async render(number, w, h) {
      const page = book.pages[number - 1];
      const [, art] = await Promise.all([fontsReady(), page.cover ? coverArt(book.id) : pageArt(book.id, number)]);
      const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
      drawSample(canvas.getContext('2d', { alpha: false }), book, number - 1, w, h, art); return canvas;
    },
    text: async (number) => [book.pages[number - 1].title, book.pages[number - 1].text].filter(Boolean).join('. ').replaceAll('\n', ' '),
    close() {},
  };
}
let fonts;
const fontsReady = () => fonts ||= Promise.race([Promise.all(['800 40px "Baloo 2"', '600 40px "Baloo 2"', '600 40px Nunito', '400 40px Literata'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 1500))]).catch(() => {});
