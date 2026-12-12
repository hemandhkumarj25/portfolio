import Section from './Section.jsx';
import { skills } from '../data/profile.js';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I work with regularly.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => (
          <div key={s.group} className="card">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600">{s.group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="chip">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
