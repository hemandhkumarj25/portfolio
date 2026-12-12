import { useState } from 'react';
import Section from './Section.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  const tags = ['All', ...new Set(projects.flatMap((p) => p.tags))];
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <Section id="projects" title="Projects" subtitle="A selection of things I've built.">
      <div className="mb-6 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`rounded-full px-3 py-1 text-sm transition ${
              active === t
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {shown.map((p) => (
          <article key={p.title} className="card flex flex-col transition hover:-translate-y-0.5 hover:shadow-md">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">Code ↗</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">Live demo ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
