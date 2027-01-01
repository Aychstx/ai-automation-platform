import { useState } from 'react';
import type { Ticket } from '../lib/types';
import { wa } from '../lib/automation';
import { Badge, SectionTitle } from './ui';
const NEXT: Record<Ticket['status'], Ticket['status']> = { Open: 'In Progress', 'In Progress': 'Resolved', Resolved: 'Resolved' };
export default function SupportPanel({ tickets, setTickets }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void }) {
  const [form, setForm] = useState({ client: '', phone: '', subject: '', priority: 'Medium' as Ticket['priority'] });
  const add = () => { if (!form.client || !form.subject) return; setTickets([{ id: 't' + Date.now(), ...form, phone: form.phone || '923000000000', slaHours: form.priority === 'Urgent' ? 4 : form.priority === 'High' ? 8 : 24, status: 'Open' }, ...tickets]); setForm({ client: '', phone: '', subject: '', priority: 'Medium' }); };
  return (<div><SectionTitle title="Support Desk" sub="Automation issues, change requests and SLA tracking for every client." />
    <div className="card mb-4 grid gap-3 md:grid-cols-5">
      <input className="input" placeholder="Client business" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
      <input className="input" placeholder="WhatsApp 923…" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input className="input md:col-span-2" placeholder="Issue or change request" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      <div className="flex gap-2"><select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Ticket['priority'] })}>{['Low','Medium','High','Urgent'].map((p) => <option key={p}>{p}</option>)}</select>
      <button className="btn-primary whitespace-nowrap" onClick={add}>Open Ticket</button></div>
    </div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{tickets.map((t) => <div key={t.id} className="card">
      <div className="flex items-start justify-between gap-2"><h3 className="font-extrabold text-[#172333]">{t.client}</h3><Badge text={t.priority} /></div>
      <p className="mt-2 text-sm">{t.subject}</p>
      <p className="mt-2 text-sm text-[#1d2227]/70">SLA {t.slaHours} hours</p><div className="mt-2"><Badge text={t.status} /></div>
      <div className="mt-3 flex flex-wrap gap-2">{t.status !== 'Resolved' && <button className="btn-soft" onClick={() => setTickets(tickets.map((x) => x.id === t.id ? { ...x, status: NEXT[x.status] } : x))}>Move to {NEXT[t.status]}</button>}
        <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(t.phone, `Assalamualaikum, update on your automation support request: "${t.subject}" is now ${t.status}. We will keep you posted.`)}>WhatsApp Update</a></div>
    </div>)}</div></div>);
}
