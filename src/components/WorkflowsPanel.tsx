import { useState } from 'react';
import type { Workflow, WorkflowStatus } from '../lib/types';
import { Badge, Bar, SectionTitle } from './ui';
export default function WorkflowsPanel({ workflows, setWorkflows }: { workflows: Workflow[]; setWorkflows: (w: Workflow[]) => void }) {
  const [q, setQ] = useState(''); const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', client: '', trigger: '', actions: '' });
  const list = workflows.filter((w) => (filter === 'All' || w.status === filter) && `${w.name} ${w.client}`.toLowerCase().includes(q.toLowerCase()));
  const setStatus = (id: string, status: WorkflowStatus) => setWorkflows(workflows.map((w) => w.id === id ? { ...w, status } : w));
  const runNow = (id: string) => setWorkflows(workflows.map((w) => w.id === id ? { ...w, runs: w.runs + 1, status: 'Active', successRate: Math.min(99, w.successRate + 1), hoursSaved: w.hoursSaved + 1 } : w));
  const add = () => { if (!form.name || !form.client) return; setWorkflows([{ id: 'w' + Date.now(), ...form, trigger: form.trigger || 'Manual trigger', actions: form.actions || 'AI action chain', runs: 0, successRate: 0, hoursSaved: 0, status: 'Draft' }, ...workflows]); setForm({ name: '', client: '', trigger: '', actions: '' }); };
  return (<div><SectionTitle title="Automation Workflows" sub="Trigger → AI actions → result. Pause, activate, run and create client workflows." />
    <div className="card mb-4 grid gap-3 md:grid-cols-5">
      <input className="input" placeholder="Workflow name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="input" placeholder="Client business" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
      <input className="input" placeholder="Trigger" value={form.trigger} onChange={(e) => setForm({ ...form, trigger: e.target.value })} />
      <input className="input" placeholder="Action chain" value={form.actions} onChange={(e) => setForm({ ...form, actions: e.target.value })} />
      <button className="btn-primary" onClick={add}>Create Workflow</button>
    </div>
    <div className="mb-4 flex flex-wrap gap-2"><input className="input max-w-xs" placeholder="Search workflows…" value={q} onChange={(e) => setQ(e.target.value)} />
      {['All','Active','Paused','Failed','Draft'].map((f) => <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn-primary' : 'btn-soft'}>{f}</button>)}</div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((w) => <div key={w.id} className="card">
      <div className="flex items-start justify-between gap-2"><h3 className="font-extrabold text-[#172333]">{w.name}</h3><Badge text={w.status} /></div>
      <p className="mt-1 text-sm font-semibold">{w.client}</p>
      <p className="mt-2 rounded-xl bg-[#f8ede5] p-3 text-sm"><b>Trigger:</b> {w.trigger}<br /><b>Actions:</b> {w.actions}</p>
      <p className="mt-3 text-sm">{w.runs.toLocaleString()} runs • <b>{w.hoursSaved} hrs saved</b> • {w.successRate}% success</p>
      <div className="mt-2"><Bar value={w.successRate} max={100} /></div>
      <div className="mt-3 flex flex-wrap gap-2"><button className="btn-soft" onClick={() => runNow(w.id)}>Run Now</button>
        {w.status === 'Active' ? <button className="btn-soft" onClick={() => setStatus(w.id, 'Paused')}>Pause</button> : <button className="btn-soft" onClick={() => setStatus(w.id, 'Active')}>Activate</button>}
        <button className="btn-soft" onClick={() => setWorkflows(workflows.filter((x) => x.id !== w.id))}>Delete</button></div>
    </div>)}</div></div>);
}
