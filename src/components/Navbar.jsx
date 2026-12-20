import { useState } from 'react';
import { profile } from '../data/profile.js';

const links = [
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Resume', '#resume'],
  ['Awards', '#achievements'],
  ['Tracker', '#tracker'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-bold tracking-tight">
          {profile.name}
          <span className="text-brand-600">.</span>
        </a>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button onClick={toggleTheme} aria-label="Toggle dark mode" className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            {dark ? '☀️' : '🌙'}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="rounded-lg p-2 hover:bg-slate-100 md:hidden dark:hover:bg-slate-800">
            ☰
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-slate-200 px-4 py-2 md:hidden dark:border-slate-800">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
