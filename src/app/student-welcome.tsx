'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

export type WelcomeStudent = { id: string; name: string; avatar: string; avatarImagePath?: string | null; message: string };

export default function StudentWelcome({ student, onClose }: { student: WelcomeStudent; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <div className="student-welcome-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="student-welcome-card" role="dialog" aria-modal="true" aria-labelledby="student-welcome-title">
        <button type="button" className="student-welcome-close" aria-label="Close welcome message" onClick={onClose}><X size={20} /></button>
        <span className="student-welcome-sparkle" aria-hidden="true">✨</span>
        <span className="student-welcome-avatar" aria-hidden="true">{student.avatarImagePath ? <img src={`/api/student-avatars/image?id=${encodeURIComponent(student.id)}`} alt="" /> : student.avatar}</span>
        <p className="student-welcome-eyebrow">TODAY’S KINDNESS SPARK</p>
        <h2 id="student-welcome-title">You make our class brighter, {student.name.split(/\s+/)[0]}! 🌈</h2>
        <p className="student-welcome-message">{student.message}</p>
        <button type="button" className="student-welcome-action" onClick={onClose}>Let’s make today awesome! 💛</button>
      </section>
    </div>
  );
}
