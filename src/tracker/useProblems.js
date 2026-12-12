import { useEffect, useState } from 'react';
import { addDays, toKey } from './dates.js';

const KEY = 'dsa-tracker:problems';
// Optional: point at the Node server (e.g. http://localhost:4000/api) to sync across devices.
const API = import.meta.env.VITE_API_URL;

const loadLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
};

const uid = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

async function api(path, method = 'GET', body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

/**
 * Problem log. Always cached in localStorage; additionally synced to the
 * Node API when VITE_API_URL is set. Writes are optimistic.
 */
export function useProblems() {
  const [problems, setProblems] = useState(loadLocal);
  const [syncError, setSyncError] = useState(null);

  useEffect(() => {
    if (!API) return;
    api('/problems')
      .then(setProblems)
      .catch(() => setSyncError('Could not reach the sync server. Showing local data.'));
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(problems));
  }, [problems]);

  const sync = (promise) => API && promise.catch((e) => setSyncError(e.message));

  const add = (p) => {
    const problem = { ...p, id: uid() };
    setProblems((list) => [problem, ...list]);
    sync(api('/problems', 'POST', problem));
  };

  const update = (id, patch) => {
    setProblems((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    sync(api(`/problems/${id}`, 'PUT', patch));
  };

  const remove = (id) => {
    setProblems((list) => list.filter((p) => p.id !== id));
    sync(api(`/problems/${id}`, 'DELETE'));
  };

  const replaceAll = (list) => {
    setProblems(list);
    sync(api('/problems', 'PUT', list));
  };

  return { problems, add, update, remove, replaceAll, syncError, synced: Boolean(API) };
}

/** Realistic-looking demo data so the dashboard isn't empty on first visit. */
export function sampleProblems() {
  const names = [
    ['Two Sum', 'Arrays', 'Easy'], ['Valid Parentheses', 'Stack', 'Easy'], ['Merge Intervals', 'Arrays', 'Medium'],
    ['LRU Cache', 'Design', 'Medium'], ['Number of Islands', 'Graphs', 'Medium'], ['Climbing Stairs', 'DP', 'Easy'],
    ['Coin Change', 'DP', 'Medium'], ['Trapping Rain Water', 'Two Pointers', 'Hard'], ['Word Ladder', 'Graphs', 'Hard'],
    ['Binary Tree Level Order', 'Trees', 'Medium'], ['Kth Largest Element', 'Heaps', 'Medium'], ['Reverse Linked List', 'Linked List', 'Easy'],
    ['Longest Substring w/o Repeat', 'Sliding Window', 'Medium'], ['Median of Two Sorted Arrays', 'Binary Search', 'Hard'],
    ['Course Schedule', 'Graphs', 'Medium'], ['Edit Distance', 'DP', 'Hard'], ['Search in Rotated Array', 'Binary Search', 'Medium'],
    ['Validate BST', 'Trees', 'Medium'], ['Top K Frequent', 'Heaps', 'Medium'], ['Min Stack', 'Stack', 'Medium'],
  ];
  const out = [];
  for (let i = 0; i < 90; i++) {
    const day = addDays(new Date(), -Math.floor(Math.random() ** 1.6 * 150));
    const [title, topic, difficulty] = names[i % names.length];
    out.push({
      id: uid(),
      title: i < names.length ? title : `${title} (variant ${Math.ceil(i / names.length)})`,
      topic,
      difficulty,
      platform: ['LeetCode', 'Codeforces', 'GeeksforGeeks'][i % 3],
      url: '',
      status: Math.random() < 0.15 ? 'revisit' : 'solved',
      date: toKey(day),
      notes: '',
    });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}
