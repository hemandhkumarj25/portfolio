import { useMemo, useState } from 'react';
import { TOPICS } from './ProblemForm.jsx';

const DIFF = {
  Easy: 'text-emerald-600 dark:text-emerald-400',
  Medium: 'text-amber-600 dark:text-amber-400',
  Hard: 'text-rose-600 dark:text-rose-400',
};
const PAGE = 15;

export default function ProblemList({ problems, onUpdate, onRemove }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const [diff, setDiff] = useState('');
  const [status, setStatus] = useState('');
  const [limit, setLimit] = useState(PAGE);

  const filtered = useMemo(
    () =>
      problems
        .filter((p) =>
          (!q || p.title.toLowerCase().includes(q.toLowerCase()) || p.notes?.toLowerCase().includes(q.toLowerCase())) &&
          (!topic || p.topic === topic) &&
          (!diff || p.difficulty === diff) &&
          (!status || p.status === status)
        )
        .sort((a, b) => b.date.localeCompare(a.date)),
    [problems, q, topic, diff, status]
  );

  return (
    <div className="card">
      <div className="mb-4 grid gap-2 sm:grid-cols-4">
        <input className="input" placeholder="Search title or notes…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">All topics</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select className="input" value={diff} onChange={(e) => setDiff(e.target.value)}>
          <option value="">All difficulties</option>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Any status</option>
          <option value="solved">Solved</option>
          <option value="revisit">Needs revisit</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">No problems match.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-slate-500">
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-3">Problem</th>
                <th className="py-2 pr-3">Topic</th>
                <th className="py-2 pr-3">Difficulty</th>
                <th className="py-2 pr-3">Date</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, limit).map((p) => (
                <tr key={p.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60">
                  <td className="py-2.5 pr-3">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noreferrer" className="font-medium hover:text-brand-600 hover:underline">{p.title}</a>
                    ) : (
                      <span className="font-medium">{p.title}</span>
                    )}
                    <div className="text-xs text-slate-500">
                      {p.platform}{p.notes && ` · ${p.notes}`}
                    </div>
                  </td>
                  <td className="py-2.5 pr-3"><span className="chip">{p.topic}</span></td>
                  <td className={`py-2.5 pr-3 font-medium ${DIFF[p.difficulty]}`}>{p.difficulty}</td>
                  <td className="whitespace-nowrap py-2.5 pr-3 tabular-nums text-slate-500">{p.date}</td>
                  <td className="py-2.5 pr-3">
                    <button
                      onClick={() => onUpdate(p.id, { status: p.status === 'solved' ? 'revisit' : 'solved' })}
                      title="Toggle status"
                      className={`chip cursor-pointer ${p.status === 'solved' ? 'bg-emerald-100! text-emerald-700! dark:bg-emerald-500/15! dark:text-emerald-300!' : 'bg-amber-100! text-amber-700! dark:bg-amber-500/15! dark:text-amber-300!'}`}
                    >
                      {p.status === 'solved' ? '✓ Solved' : '↻ Revisit'}
                    </button>
                  </td>
                  <td className="py-2.5 text-right">
                    <button
                      onClick={() => confirm(`Delete "${p.title}"?`) && onRemove(p.id)}
                      aria-label={`Delete ${p.title}`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>Showing {Math.min(limit, filtered.length)} of {filtered.length}</span>
        {limit < filtered.length && (
          <button className="btn-ghost" onClick={() => setLimit(limit + PAGE)}>Show more</button>
        )}
      </div>
    </div>
  );
}
