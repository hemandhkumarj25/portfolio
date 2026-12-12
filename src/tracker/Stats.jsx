import { useState } from 'react';
import { addDays, streaks, toKey } from './dates.js';

const DIFF_COLORS = { Easy: 'bg-emerald-500', Medium: 'bg-amber-500', Hard: 'bg-rose-500' };

function Tile({ label, value, hint }) {
  return (
    <div className="card">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function Bar({ label, value, max, color = 'bg-brand-600' }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="tabular-nums text-slate-500">{value}</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
      </div>
    </div>
  );
}

export default function Stats({ problems }) {
  const [goal, setGoal] = useState(() => Number(localStorage.getItem('dsa-tracker:goal')) || 10);
  const saveGoal = (g) => {
    setGoal(g);
    localStorage.setItem('dsa-tracker:goal', g);
  };

  const solved = problems.filter((p) => p.status === 'solved');
  const { current, longest } = streaks(problems.map((p) => p.date));
  const weekStart = toKey(addDays(new Date(), -6));
  const thisWeek = problems.filter((p) => p.date >= weekStart).length;

  const byDiff = { Easy: 0, Medium: 0, Hard: 0 };
  solved.forEach((p) => p.difficulty in byDiff && byDiff[p.difficulty]++);

  const byTopic = {};
  problems.forEach((p) => (byTopic[p.topic] = (byTopic[p.topic] ?? 0) + 1));
  const topics = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const topMax = topics[0]?.[1] ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Tile label="Solved" value={solved.length} hint={`${problems.length - solved.length} to revisit`} />
        <Tile label="Current streak" value={`${current}🔥`} hint={current ? 'Keep it going' : 'Solve one today'} />
        <Tile label="Longest streak" value={longest} hint="days" />
        <div className="card">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Weekly goal</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">
            {thisWeek}<span className="text-lg text-slate-400">/{goal}</span>
          </p>
          <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${Math.min(100, (thisWeek / goal) * 100)}%` }} />
          </div>
          <label className="mt-2 flex items-center gap-2 text-xs text-slate-500">
            Goal
            <input type="number" min="1" value={goal} onChange={(e) => saveGoal(Math.max(1, Number(e.target.value)))} className="w-14 rounded border border-slate-300 bg-transparent px-1 dark:border-slate-700" />
            / last 7 days
          </label>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <h3 className="font-semibold">By difficulty</h3>
          {Object.entries(byDiff).map(([d, n]) => (
            <Bar key={d} label={d} value={n} max={solved.length} color={DIFF_COLORS[d]} />
          ))}
        </div>
        <div className="card space-y-3">
          <h3 className="font-semibold">Top topics</h3>
          {topics.length ? topics.map(([t, n]) => <Bar key={t} label={t} value={n} max={topMax} />) : (
            <p className="text-sm text-slate-500">Log problems to see your topic coverage.</p>
          )}
        </div>
      </div>
    </div>
  );
}
