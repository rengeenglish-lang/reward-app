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
| `js/samples.js` | The list of built-in books: 98 original books. 41 for ages 3 to 5, 37 for ages 6 to 8, 20 for ages 9 to 12. |
| `js/young.js`, `js/collage.js`, `js/bold.js`, `js/playful.js`, `js/peek.js`, `js/scribble.js`, `js/quiet.js`, `js/cosy.js` | Five books each for ages 3 to 5, one art style to a file. |
| `js/bold7.js`, `js/collage7.js` and the other files ending in `7` | Five books each for ages 6 to 8, in the same styles. |
| `js/novel.js` | The chapter books for ages 9 to 12: their pen, their people and their scenery. |
| `js/mystery.js`, `js/quest.js`, `js/everyday.js`, `js/beyond.js` | Five chapter books each: mysteries, adventures, everyday life, and science and history. |
| `js/kit.js` | Animals and things for most of these books, drawn with a different pen for each style. |
| `js/art.js` | The drawing kit that their pages are made from. |
| `vendor/` | pdf.js 6.4.299 (Apache 2.0) with its fonts, character maps and image decoders. |

### Two kinds of book

A **picture book** puts its drawing across the top of the page and one to four sentences underneath. `maker()` in `kit.js` builds these.

A **chapter book** is for older readers: a picture only where a chapter opens, then prose set to the left margin. `novelist()` in `kit.js` builds these, and a book is written as whole chapters, not as pages — `paginate()` breaks each chapter across as many pages as it needs and picks the breaks that leave the pages evenly filled. `drawSample()` in `art.js` steps the type down a point or two rather than ever letting it run off the foot of a page.

Books are kept **only in the browser that added them**. Sharing books between devices needs a server, sign-in and file storage, none of which is here yet. `store.js` is the only file that would change.
