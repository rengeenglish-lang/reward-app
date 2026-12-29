/** Books, covers and reading places, kept in this browser with IndexedDB. Falls back to memory when storage is blocked. */
const memory = { books: new Map(), files: new Map() };
let opening;
export let lasting = true;

function open() {
  return opening ||= new Promise((resolve) => {
    let request;
    const give = () => { lasting = false; resolve(null); };
    try { request = indexedDB.open('storyloft', 1); } catch { return give(); }
    request.onupgradeneeded = () => { for (const name of ['books', 'files']) request.result.createObjectStore(name, { keyPath: 'id' }); };
    request.onsuccess = () => { const db = request.result; db.onversionchange = () => { db.close(); opening = null; }; db.onclose = () => { opening = null; }; resolve(db); };
    request.onerror = give; request.onblocked = give;
  });
}
async function run(names, mode, work) {
  const db = await open();
  if (!db) return null;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(names, mode); let result;
    const request = work((name) => tx.objectStore(name));
    if (request) request.onsuccess = () => { result = request.result; };
    tx.oncomplete = () => resolve(result);
    tx.onerror = tx.onabort = () => reject(tx.error || new Error('Storage failed'));
  });
}
export async function allBooks() { await open(); return lasting ? run(['books'], 'readonly', (s) => s('books').getAll()) : [...memory.books.values()]; }
export async function getFile(id) { const row = lasting ? await run(['files'], 'readonly', (s) => s('files').get(id)) : memory.files.get(id); return row?.blob; }
export async function saveBook(book) { await open(); if (!lasting) { memory.books.set(book.id, book); return; } await run(['books'], 'readwrite', (s) => { s('books').put(book); }); }
/** The book and its file are saved together, or not at all. */
export async function addBook(book, blob) {
  await open();
  if (!lasting) { memory.books.set(book.id, book); memory.files.set(book.id, { id: book.id, blob }); return; }
  await run(['books', 'files'], 'readwrite', (s) => { s('books').put(book); s('files').put({ id: book.id, blob }); });
  navigator.storage?.persist?.().catch(() => {});
}
export async function removeBook(id) {
  await open();
  if (!lasting) { memory.books.delete(id); memory.files.delete(id); return; }
  await run(['books', 'files'], 'readwrite', (s) => { s('books').delete(id); s('files').delete(id); });
}
export const settings = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`storyloft:${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`storyloft:${key}`, JSON.stringify(value)); } catch { /* private window */ } },
};
