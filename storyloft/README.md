# Storyloft

A children's library where any PDF opens as a book with pages that bend and turn by hand. Plain HTML, CSS and JavaScript: there is no build step and no server.

- Run it: `python3 -m http.server 8080` in this folder, then open http://localhost:8080. (Opening `index.html` as a file does not work: browsers block modules there.)
- Put it online: on Vercel, make a new project from this repository and set **Root Directory** to `storyloft`, framework preset **Other**. Any static host works.

| File | What it does |
| --- | --- |
| `js/flip.js` | The page-turn engine (WebGL, with a 2D fallback). Knows nothing about PDFs. |
| `js/source.js` | Opens a PDF, or a built-in book, as something the engine can draw. |
| `js/reader.js` | The reading screen: zoom, bookmarks, all pages, Read to me. |
| `js/main.js` | The bookshelf, adding and editing books. |
| `js/store.js` | Saves books in the browser (IndexedDB). |
| `js/samples.js` | Three original sample books, drawn in code. |
| `vendor/` | pdf.js 6.4.299 (Apache 2.0) with its fonts, character maps and image decoders. |

Books are kept **only in the browser that added them**. Sharing books between devices needs a server, sign-in and file storage, none of which is here yet. `store.js` is the only file that would change.
