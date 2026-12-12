import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <div className="card flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-lg text-slate-600 dark:text-slate-400">
          Open to internships, full-time roles and interesting side projects. The fastest way to reach me is email.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">Email me</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn</a>
        </div>
      </div>
    </Section>
  );
}
