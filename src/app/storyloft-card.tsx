import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import './storyloft-card.css';

/** The way into the picture-book library in public/storyloft. It opens in its own tab so that timers here keep running. */
export default function StoryloftCard() {
  return <section className="storyloft-card" aria-labelledby="storyloft-title">
    <div className="storyloft-covers" aria-hidden="true">{['water', 'lighthouse', 'stars'].map((name) => <Image key={name} src={`/books/storyloft-${name}.webp`} alt="" width={300} height={373} unoptimized />)}</div>
    <div className="storyloft-words">
      <h2 id="storyloft-title">Storyloft library</h2>
      <p>Add a PDF and read it as a real book, with pages that curl and turn. Books stay on the device you add them on.</p>
      <a href="/storyloft/index.html" target="_blank" rel="noopener">Open the library <ExternalLink size={17} aria-hidden="true" /></a>
    </div>
  </section>;
}
