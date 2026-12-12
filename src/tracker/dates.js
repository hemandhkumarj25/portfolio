// All dates are handled as local "YYYY-MM-DD" keys so streaks don't break across time zones.

export const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const fromKey = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const today = () => toKey(new Date());

export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

const dayDiff = (a, b) => Math.round((fromKey(b) - fromKey(a)) / 864e5);

/** Current streak (ending today, or yesterday if nothing logged yet today) and longest streak. */
export function streaks(dateKeys) {
  const days = new Set(dateKeys);
  let current = 0;
  let cursor = new Date();
  if (!days.has(toKey(cursor))) cursor = addDays(cursor, -1);
  while (days.has(toKey(cursor))) {
    current++;
    cursor = addDays(cursor, -1);
  }

  const sorted = [...days].sort();
  let longest = 0;
  let run = 0;
  sorted.forEach((k, i) => {
    run = i > 0 && dayDiff(sorted[i - 1], k) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  return { current, longest };
}
