# Storyloft

A children's library where any PDF opens as a book with pages that bend and turn by hand. Plain HTML, CSS and JavaScript: there is no build step and no server.

It lives in `public/storyloft` and is served with the classroom app at `/storyloft`. The dashboard links to it from **Reading & resources**. To run it alone: `python3 -m http.server 8080` in that folder.

| File | What it does |
| --- | --- |
| `js/flip.js` | The page-turn engine (WebGL, with a 2D fallback). Knows nothing about PDFs. |
| `js/source.js` | Opens a PDF, or a built-in book, as something the engine can draw. |
| `js/reader.js` | The reading screen: zoom, bookmarks, all pages, Read to me. |
| `js/main.js` | The bookshelf, adding and editing books. |
| `js/store.js` | Saves books in the browser (IndexedDB). |
| `js/samples.js`, `js/young.js`, `js/collage.js` | Thirteen original picture books. `young.js` and `collage.js` have five each for ages 3 to 5; those in `collage.js` are pictures cut from painted paper. |
| `js/art.js` | The drawing kit that their pages are made from. |
| `vendor/` | pdf.js 6.4.299 (Apache 2.0) with its fonts, character maps and image decoders. |

Books are kept **only in the browser that added them**. Sharing books between devices needs a server, sign-in and file storage, none of which is here yet. `store.js` is the only file that would change.
