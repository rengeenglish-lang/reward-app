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
| `js/samples.js` | The list of built-in books: 418 original books. 300 of them are the reading-level series (see `lv*.js`), and the other 118 are the older picture and chapter books. |
| `js/levels.js` | Turns plain text into reading-level books and comics, and draws comic panels, speech bubbles and the level badge on covers. |
| `js/lv0a.js` to `js/lv4b.js` | The reading-level series, ten books in each: `lv0` is Pre-A1, `lv1` A1, `lv2` A2, `lv3` B1 and `lv4` B2+. Eight of the 30 series are comics. |
| `js/cast.js` | More picture words for the scenes: animals, heroes, monsters, food and things. |
| `js/young.js`, `js/collage.js`, `js/bold.js`, `js/playful.js`, `js/peek.js`, `js/scribble.js`, `js/quiet.js`, `js/cosy.js` | Five books each for ages 3 to 5, one art style to a file. |
| `js/bold7.js`, `js/collage7.js` and the other files ending in `7` | Five books each for ages 5 to 7, in the same styles. |
| `js/mid1.js`, `js/mid2.js`, `js/teen1.js`, `js/teen2.js` | Short chapter books for ages 9 to 12 and for 13 and over, written as plain text with a line of picture words for each page. |
| `js/scenes.js` | Turns those picture words into scenes, and lays out the story pages. |
| `js/kit.js` | Animals and things for most of these books, drawn with a different pen for each style. |
| `js/art.js` | The drawing kit that their pages are made from. |
| `js/covers.js`, `covers/` | Painted covers. A book whose id is listed in `covers.js` shows `covers/<id>.jpg` (900 × 1120) on its front and back in place of the drawn art; the title and series strip are still drawn on top. Take an id out of the list to bring the drawn cover back. |
| `vendor/` | pdf.js 6.4.299 (Apache 2.0) with its fonts, character maps and image decoders. |

Books are kept **only in the browser that added them**. Sharing books between devices needs a server, sign-in and file storage, none of which is here yet. `store.js` is the only file that would change.
