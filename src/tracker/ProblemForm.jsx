import { useState } from 'react';
import { today } from './dates.js';

export const TOPICS = [
  'Arrays', 'Strings', 'Hashing', 'Two Pointers', 'Sliding Window', 'Stack', 'Linked List', 'Binary Search',
  'Trees', 'Heaps', 'Graphs', 'DP', 'Greedy', 'Backtracking', 'Bit Manipulation', 'Math', 'Design',
];
export const PLATFORMS = ['LeetCode', 'Codeforces', 'GeeksforGeeks', 'HackerRank', 'CodeChef', 'Other'];

const empty = () => ({
  title: '', url: '', platform: 'LeetCode', difficulty: 'Medium', topic: 'Arrays', status: 'solved', date: today(), notes: '',
});

export default function ProblemForm({ onAdd }) {
  const [form, setForm] = useState(empty);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAdd({ ...form, title: form.title.trim() });
    setForm({ ...empty(), platform: form.platform, topic: form.topic });
  };

  return (
    <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <h3 className="font-semibold sm:col-span-2 lg:col-span-4">Log a problem</h3>
      <input className="input sm:col-span-2" placeholder="Problem title *" value={form.title} onChange={set('title')} required />
      <input className="input sm:col-span-2" placeholder="Link (optional)" type="url" value={form.url} onChange={set('url')} />
      <select className="input" value={form.platform} onChange={set('platform')}>
        {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
      </select>
      <select className="input" value={form.topic} onChange={set('topic')}>
        {TOPICS.map((t) => <option key={t}>{t}</option>)}
      </select>
      <select className="input" value={form.difficulty} onChange={set('difficulty')}>
        <option>Easy</option><option>Medium</option><option>Hard</option>
      </select>
      <input className="input" type="date" value={form.date} max={today()} onChange={set('date')} />
      <select className="input" value={form.status} onChange={set('status')}>
        <option value="solved">Solved</option>
        <option value="revisit">Needs revisit</option>
      </select>
      <input className="input sm:col-span-2" placeholder="Notes: approach, complexity…" value={form.notes} onChange={set('notes')} />
      <button className="btn-primary">Add</button>
    </form>
  );
}
