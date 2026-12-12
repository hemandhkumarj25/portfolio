import { useRef } from 'react';
import Section from '../components/Section.jsx';
import Stats from './Stats.jsx';
import Heatmap from './Heatmap.jsx';
import ProblemForm from './ProblemForm.jsx';
import ProblemList from './ProblemList.jsx';
import GitHubActivity from './GitHubActivity.jsx';
import { useProblems, sampleProblems } from './useProblems.js';
import { today } from './dates.js';

export default function Tracker() {
  const { problems, add, update, remove, replaceAll, syncError, synced } = useProblems();
  const fileRef = useRef();

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(problems, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `dsa-progress-${today()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data) || !data.every((p) => p.id && p.title && p.date)) throw new Error();
      if (confirm(`Replace your ${problems.length} problems with ${data.length} from the file?`)) replaceAll(data);
    } catch {
      alert('That file is not a valid tracker export.');
    }
  };

  return (
    <Section
      id="tracker"
      title="Coding tracker"
      subtitle="My DSA progress and coding activity, updated as I practise."
    >
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        <span className={`chip ${synced && !syncError ? 'bg-emerald-100! text-emerald-700! dark:bg-emerald-500/15! dark:text-emerald-300!' : ''}`}>
          {synced && !syncError ? '● Synced to server' : '● Saved in this browser'}
        </span>
        <div className="ml-auto flex gap-2">
          <button className="btn-ghost" onClick={exportJson} disabled={!problems.length}>Export JSON</button>
          <button className="btn-ghost" onClick={() => fileRef.current.click()}>Import JSON</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={importJson} />
        </div>
      </div>
      {syncError && <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">{syncError}</p>}

      {problems.length === 0 && (
        <div className="card mb-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">No problems logged yet. Add your first one below, or load sample data to preview the dashboard.</p>
          <button className="btn-ghost" onClick={() => replaceAll(sampleProblems())}>Load sample data</button>
        </div>
      )}

      <div className="space-y-4">
        <Stats problems={problems} />
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Heatmap problems={problems} />
          <GitHubActivity />
        </div>
        <ProblemForm onAdd={add} />
        <ProblemList problems={problems} onUpdate={update} onRemove={remove} />
      </div>
    </Section>
  );
}
