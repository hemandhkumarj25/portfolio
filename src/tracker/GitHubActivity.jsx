import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';

const CACHE_KEY = 'dsa-tracker:github';
const CACHE_MS = 30 * 60 * 1000; // GitHub allows 60 unauthenticated requests/hour, so cache for 30 min

async function loadGitHub(user) {
  const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
  if (cached && cached.user === user && Date.now() - cached.at < CACHE_MS) return cached.data;

  const get = (path) =>
    fetch(`https://api.github.com${path}`).then((r) => {
      if (!r.ok) throw new Error(r.status === 403 ? 'GitHub rate limit reached. Try again later.' : `GitHub returned ${r.status}`);
      return r.json();
    });

  const [userInfo, repos, events] = await Promise.all([
    get(`/users/${user}`),
    get(`/users/${user}/repos?sort=pushed&per_page=5`),
    get(`/users/${user}/events/public?per_page=100`),
  ]);

  const since = Date.now() - 30 * 864e5;
  const recent = events.filter((e) => new Date(e.created_at) > since);
  const data = {
    userInfo,
    repos,
    pushes: recent.filter((e) => e.type === 'PushEvent').length,
    prs: recent.filter((e) => e.type === 'PullRequestEvent').length,
    activeDays: new Set(recent.map((e) => e.created_at.slice(0, 10))).size,
  };
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ user, at: Date.now(), data }));
  return data;
}

export default function GitHubActivity() {
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    if (!profile.github) return setState({ error: 'Set your GitHub username in src/data/profile.js.' });
    loadGitHub(profile.github)
      .then((data) => setState({ data }))
      .catch((e) => setState({ error: e.message }));
  }, []);

  const { loading, error, data } = state;

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">GitHub activity</h3>
        {profile.github && (
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="text-xs text-brand-600 hover:underline">
            @{profile.github} ↗
          </a>
        )}
      </div>

      {loading && <p className="text-sm text-slate-500">Loading…</p>}
      {error && <p className="text-sm text-slate-500">{error}</p>}
      {data && (
        <>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              ['Public repos', data.userInfo.public_repos],
              ['Pushes (30d)', data.pushes],
              ['Active days (30d)', data.activeDays],
            ].map(([label, v]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                <p className="text-2xl font-bold tabular-nums">{v}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <h4 className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">Recently pushed</h4>
          <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            {data.repos.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                <a href={r.html_url} target="_blank" rel="noreferrer" className="truncate font-medium hover:text-brand-600">{r.name}</a>
                <span className="shrink-0 text-xs text-slate-500">
                  {r.language && `${r.language} · `}★ {r.stargazers_count}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
