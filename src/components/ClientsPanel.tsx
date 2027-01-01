import { useState } from 'react';
import type { Client, ClientPlan } from '../lib/types';
import { pkr, wa } from '../lib/automation';
import { Badge, Bar, SectionTitle } from './ui';
export default function ClientsPanel({ clients, setClients }: { clients: Client[]; setClients: (c: Client[]) => void }) {
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ name: '', business: '', city: '', phone: '', plan: 'Growth' as ClientPlan, monthlyFee: 25000 });
  const list = clients.filter((c) => `${c.name} ${c.business} ${c.city}`.toLowerCase().includes(q.toLowerCase()));
  const add = () => { if (!form.name || !form.business) return; setClients([{ id: 'c' + Date.now(), ...form, phone: form.phone || '923000000000', workflows: 0, health: 70, status: 'Onboarding' }, ...clients]); setForm({ name: '', business: '', city: '', phone: '', plan: 'Growth', monthlyFee: 25000 }); };
  return (<div><SectionTitle title="Automation Clients" sub="Retainer clients, plans, workflow counts and account health in one place." />
    <div className="card mb-4 grid gap-3 md:grid-cols-3 xl:grid-cols-7">
      <input className="input" placeholder="Contact name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="input" placeholder="Business" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
      <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
      <input className="input" placeholder="WhatsApp 923…" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <select className="input" value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value as ClientPlan })}>{['Starter','Growth','Business','Enterprise'].map((p) => <option key={p}>{p}</option>)}</select>
      <input className="input" type="number" value={form.monthlyFee} onChange={(e) => setForm({ ...form, monthlyFee: Number(e.target.value) })} />
      <button className="btn-primary" onClick={add}>Onboard Client</button>
    </div>
    <input className="input mb-4 max-w-sm" placeholder="Search clients…" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((c) => <div key={c.id} className="card">
      <div className="flex items-start justify-between gap-2"><div><h3 className="font-extrabold text-[#172333]">{c.business}</h3><p className="text-sm text-[#1d2227]/70">{c.name} • {c.city}</p></div><Badge text={c.status} /></div>
      <p className="mt-3 text-sm"><Badge text={c.plan} /> <b>{pkr(c.monthlyFee)}/month</b> • {c.workflows} workflows</p>
      <p className="mt-2 text-sm">Account health {c.health}%</p><div className="mt-1"><Bar value={c.health} max={100} /></div>
      <div className="mt-3 flex gap-2"><a className="btn-soft" target="_blank" rel="noreferrer" href={wa(c.phone, `Assalamualaikum ${c.name}, your automation monthly report is ready. Workflows are running and saving your team time every day.`)}>WhatsApp Report</a>
      <button className="btn-soft" onClick={() => setClients(clients.filter((x) => x.id !== c.id))}>Remove</button></div>
    </div>)}</div></div>);
}
