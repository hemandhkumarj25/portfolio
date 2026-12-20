import Section from './Section.jsx';
import { achievements } from '../data/profile.js';

const MEDALS = ['🏆', '🥇', '🥈'];

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements & Awards" subtitle="Hackathons, contests and competitions.">
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => (
          <article
            key={a.event}
            className={`card flex flex-col transition hover:-translate-y-0.5 hover:shadow-md ${
              i === 0 ? 'border-brand-500/40 bg-brand-50/60 md:col-span-3 dark:bg-brand-600/10' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-3xl" aria-hidden>{MEDALS[i] ?? '🎖️'}</span>
              {a.year && <span className="chip">{a.year}</span>}
            </div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-brand-600">{a.award}</p>
            <h3 className={`mt-1 font-bold tracking-tight ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{a.event}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
