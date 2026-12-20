import { profile, codingProfiles, highlights } from '../data/profile.js';

const initials = profile.name.split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const svg = (d) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);
const ICONS = {
  GitHub: svg('M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z'),
  LinkedIn: svg('M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z'),
  Email: svg('M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.1L19.8 6H4.2ZM20 7.9l-7.38 5.77a1 1 0 0 1-1.24 0L4 7.9V18h16V7.9Z'),
};

const links = [
  profile.github && ['GitHub', `https://github.com/${profile.github}`],
  ['LinkedIn', profile.linkedin],
  ['Email', `mailto:${profile.email}`],
  ...codingProfiles.map((p) => [p.name, p.url]),
]
  .filter(Boolean)
  .map(([name, url]) => [name, url, ICONS[name]]);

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

      <aside className="card overflow-hidden p-0!">
        {/* Banner */}
        <div className="relative h-24 bg-gradient-to-br from-brand-500 via-brand-600 to-indigo-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgb(255_255_255/0.25),transparent_45%)]" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {profile.status}
          </span>
        </div>

        <div className="relative z-10 px-6 pb-6">
          {/* Avatar + identity */}
          <div className="-mt-10 flex items-start gap-4">
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-brand-600 to-indigo-800 text-2xl font-bold text-white shadow-lg dark:border-slate-900">
              {initials}
            </div>
            <div className="pt-12">
              <h3 className="text-lg font-bold leading-tight">{profile.name}</h3>
              <p className="text-sm text-slate-500">{profile.role}</p>
            </div>
          </div>

          {/* Quick facts */}
          <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-800/40">
            {highlights.map((h) => (
              <div key={h.value} className="px-2 py-3 text-center">
                <dt className="text-sm font-bold text-brand-600 dark:text-brand-100">{h.value}</dt>
                <dd className="mt-0.5 text-[11px] leading-tight text-slate-500">{h.label}</dd>
              </div>
            ))}
          </dl>

          <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">About me</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{profile.about}</p>

          {/* Links */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
            {links.map(([name, url, icon]) => (
              <a
                key={name}
                href={url}
                target={url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={name}
                title={name}
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600 hover:text-white dark:border-slate-700 dark:text-slate-300"
              >
                {icon ?? <span className="text-xs font-bold">{name.slice(0, 2)}</span>}
              </a>
            ))}
            <span className="ml-auto text-xs text-slate-500">📍 {profile.location.split(',')[0]}</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
