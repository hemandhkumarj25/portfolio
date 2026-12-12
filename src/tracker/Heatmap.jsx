import { addDays, toKey } from './dates.js';

const WEEKS = 26;
const LEVELS = [
  'bg-slate-100 dark:bg-slate-800',
  'bg-brand-100 dark:bg-brand-700/40',
  'bg-brand-500/60 dark:bg-brand-600/70',
  'bg-brand-600 dark:bg-brand-500',
  'bg-brand-700 dark:bg-brand-100',
];
const level = (n) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4);

/** GitHub-style contribution grid for the last 26 weeks. */
export default function Heatmap({ problems }) {
  const counts = {};
  problems.forEach((p) => (counts[p.date] = (counts[p.date] ?? 0) + 1));

  const now = new Date();
  const start = addDays(now, -(WEEKS * 7 - 1) - now.getDay()); // align first column to Sunday
  const weeks = [];
  for (let w = 0; w <= WEEKS; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(start, w * 7 + d);
      days.push(date > now ? null : { key: toKey(date), date });
    }
    weeks.push(days);
  }

  return (
    <div className="card">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Activity</h3>
        <span className="text-xs text-slate-500">Last 6 months</span>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="flex gap-[3px]">
          {weeks.map((days, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {days.map((d, j) =>
                d ? (
                  <div
                    key={d.key}
                    title={`${counts[d.key] ?? 0} problem(s) on ${d.date.toDateString()}`}
                    className={`h-3 w-3 rounded-[3px] ${LEVELS[level(counts[d.key] ?? 0)]}`}
                  />
                ) : (
                  <div key={j} className="h-3 w-3" />
                )
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 text-xs text-slate-500">
        Less {LEVELS.map((c) => <span key={c} className={`h-3 w-3 rounded-[3px] ${c}`} />)} More
      </div>
    </div>
  );
}
