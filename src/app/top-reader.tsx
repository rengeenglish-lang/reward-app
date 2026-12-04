'use client';

import { getBookrExtras, getBookrReads } from './bookr-reads-actions';

export type TopReader = { id: string; name: string; avatar: string; count: number };
type Person = { id: string; name: string; avatar: string };
type ReaderCelebrationHistory = { date: string; studentId: string; runDays: number };

/**
 * Select a daily reading celebration from the ranked readers. A student is featured at most three days in a row;
 * after that, the next reader with at least one book gets a turn. Reopening the page does not repeat a same-day popup.
 */
export async function loadReaderToCelebrate(classroomId: string, people: Person[]): Promise<TopReader | null> {
  const [reads, extras] = await Promise.all([getBookrReads(classroomId), getBookrExtras(classroomId).catch(() => [])]);
  const ticks = new Map<string, number>(), extra = new Map(extras.map((e) => [e.student_id, e.extra]));
  for (const r of reads) ticks.set(r.student_id, (ticks.get(r.student_id) ?? 0) + 1);
  const total = (id: string) => (ticks.get(id) ?? 0) + (extra.get(id) ?? 0);
  const ranked = [...people].map((person) => ({ ...person, count: total(person.id), ticks: ticks.get(person.id) ?? 0 })).filter((person) => person.count > 0).sort((a, b) => b.count - a.count || b.ticks - a.ticks || a.name.localeCompare(b.name));
  if (!ranked.length) return null;

  const today = new Date();
  const dayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const storageKey = `classchamps-reader-celebration:${classroomId}`;
  let history: ReaderCelebrationHistory | null = null;
  try { history = JSON.parse(window.localStorage.getItem(storageKey) || 'null') as ReaderCelebrationHistory | null; } catch { /* Continue without stored history if browser storage is unavailable. */ }
  if (history?.date === dayKey) return null;

  let selected = ranked[0];
  let runDays = 1;
  if (history?.studentId === selected.id) {
    const last = new Date(`${history.date}T00:00:00`), current = new Date(`${dayKey}T00:00:00`);
    const gapDays = Math.round((current.getTime() - last.getTime()) / 86_400_000);
    if (gapDays === 1 && history.runDays >= 3) {
      const nextReader = ranked.find((person) => person.id !== history?.studentId);
      if (!nextReader) return null;
      selected = nextReader;
    } else if (gapDays === 1) runDays = history.runDays + 1;
  }
  try { window.localStorage.setItem(storageKey, JSON.stringify({ date: dayKey, studentId: selected.id, runDays } satisfies ReaderCelebrationHistory)); } catch { /* The popup still works when storage is unavailable. */ }
  return { id: selected.id, name: selected.name, avatar: selected.avatar, count: selected.count };
}

/** Full-screen congratulation for the best reader of a class. Click anywhere to close it. */
export default function TopReaderOverlay({ reader, className, onClose }: { reader: TopReader; className: string; onClose: () => void }) {
  return (
    <div className="bookr-celebrate" role="dialog" aria-modal="true" aria-label="Top reader" onClick={onClose}>
      <div className="bookr-celebrate-card">
        <div className="bookr-confetti" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 12) * 0.12}s`, background: ['#ffce4d', '#ef7057', '#39a6d2', '#4caf7d', '#8566d6', '#ff8fb1'][i % 6] }} />)}</div>
        <span className="bookr-celebrate-emoji" aria-hidden="true">🏆</span>
        <small>READING STAR · {className.toUpperCase()}</small>
        <h2>Congratulations!</h2>
        <div className="bookr-celebrate-names"><span><b aria-hidden="true">{reader.avatar}</b>{reader.name}</span></div>
        <p>has read <strong>{reader.count}</strong> books. Give them a huge cheer!</p>
        <small className="bookr-celebrate-hint">Click anywhere to continue</small>
      </div>
    </div>
  );
}
