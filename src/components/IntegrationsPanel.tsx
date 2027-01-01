import { useState } from 'react';
import type { Integration } from '../lib/types';
import { Badge, Bar, SectionTitle } from './ui';
export default function IntegrationsPanel({ integrations, setIntegrations }: { integrations: Integration[]; setIntegrations: (i: Integration[]) => void }) {
  const [q, setQ] = useState('');
  const list = integrations.filter((i) => `${i.name} ${i.category}`.toLowerCase().includes(q.toLowerCase()));
  const toggle = (id: string) => setIntegrations(integrations.map((i) => i.id === id ? { ...i, status: i.status === 'Connected' ? 'Disconnected' : 'Connected', errorRate: i.status === 'Connected' ? i.errorRate : 0.6 } : i));
  return (<div><SectionTitle title="Integrations" sub="WhatsApp, AI models, payments, CRM and marketing tools connected for clients. Honest demo — no live API claim." />
    <input className="input mb-4 max-w-sm" placeholder="Search integrations…" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{list.map((i) => <div key={i.id} className="card">
      <div className="flex items-start justify-between gap-2"><h3 className="font-extrabold text-[#172333]">{i.name}</h3><Badge text={i.status} /></div>
      <p className="text-sm text-[#1d2227]/70">{i.category} • {i.clients} clients</p>
      <p className="mt-3 text-sm"><b>{i.callsToday.toLocaleString()}</b> calls today • {i.errorRate}% errors</p>
      <div className="mt-2"><Bar value={100 - i.errorRate * 8} max={100} /></div>
      <button className="btn-soft mt-3" onClick={() => toggle(i.id)}>{i.status === 'Connected' ? 'Disconnect' : 'Reconnect'}</button>
    </div>)}</div></div>);
}
