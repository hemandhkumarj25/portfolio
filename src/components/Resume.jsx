import Section from './Section.jsx';
import { experience, education, certifications, profile } from '../data/profile.js';

function ListCard({ title, icon, items }) {
  return (
    <div className="card md:col-span-2">
      <h3 className="mb-4 font-semibold">{title}</h3>
      <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5">
            <span aria-hidden className="text-brand-600">{icon}</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Timeline({ items, render }) {
  return (
    <ol className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand-600 dark:border-slate-950" />
          {render(item)}
        </li>
      ))}
    </ol>
  );
}

export default function Resume() {
  return (
    <Section id="resume" title="Résumé" subtitle="Experience and education at a glance.">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-5 font-semibold">Experience</h3>
          <Timeline
            items={experience}
            render={(e) => (
              <>
                <p className="font-medium">{e.role} · <span className="text-brand-600">{e.org}</span></p>
                <p className="text-xs text-slate-500">{e.period}</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-600 dark:text-slate-400">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </>
            )}
          />
        </div>
        <div className="card">
          <h3 className="mb-5 font-semibold">Education</h3>
          <Timeline
            items={education}
            render={(e) => (
              <>
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-brand-600">{e.org}</p>
                <p className="text-xs text-slate-500">{e.period}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{e.detail}</p>
              </>
            )}
          />
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary mt-8">
            Download full résumé (PDF)
          </a>
        </div>
        <ListCard title="Certifications" icon="✓" items={certifications} />
      </div>
    </Section>
  );
}
