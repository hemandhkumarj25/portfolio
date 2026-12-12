import { profile, codingProfiles } from '../data/profile.js';

export default function Hero() {
  return (
    <section id="top" className="grid gap-10 py-20 sm:py-28 md:grid-cols-[1.4fr_1fr] md:items-center">
      <div>
        <p className="chip bg-brand-50! text-brand-700! dark:bg-brand-600/15! dark:text-brand-100!">
          📍 {profile.location}
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Hi, I'm {profile.name}.
          <span className="block text-brand-600">{profile.role}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-400">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">View projects</a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">Download résumé</a>
          <a href="#tracker" className="btn-ghost">DSA tracker →</a>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold">About me</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{profile.about}</p>
        <h3 className="mt-5 font-semibold">Find me on</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {profile.github && (
            <a className="chip hover:bg-slate-200 dark:hover:bg-slate-700" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub</a>
          )}
          <a className="chip hover:bg-slate-200 dark:hover:bg-slate-700" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {codingProfiles.map((p) => (
            <a key={p.name} className="chip hover:bg-slate-200 dark:hover:bg-slate-700" href={p.url} target="_blank" rel="noreferrer">{p.name}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
