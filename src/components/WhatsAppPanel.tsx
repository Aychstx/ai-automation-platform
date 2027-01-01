import { useState } from 'react';
import type { Client, WaLog } from '../lib/types';
import { wa } from '../lib/automation';
import { SectionTitle } from './ui';
const TEMPLATES = [
  { name: 'Monthly Report', text: (c: Client) => `Assalamualaikum ${c.name}, your automation monthly report for ${c.business} is ready. Your workflows saved your team hours again this month.` },
  { name: 'New Automation Idea', text: (c: Client) => `Assalamualaikum ${c.name}, we found a new automation for ${c.business} that can reply to leads instantly on WhatsApp and follow up automatically. Shall we enable it?` },
  { name: 'Payment Reminder', text: (c: Client) => `Assalamualaikum ${c.name}, gentle reminder that the monthly automation retainer for ${c.business} is due this week. Thank you for trusting us.` },
  { name: 'Thank You', text: (c: Client) => `Thank you ${c.name} for trusting us with automation at ${c.business}. Your systems are running, monitored and improving every week.` },
];
export default function WhatsAppPanel({ clients, log, setLog }: { clients: Client[]; log: WaLog[]; setLog: (l: WaLog[]) => void }) {
  const [clientId, setClientId] = useState(clients[0]?.id ?? ''); const [tpl, setTpl] = useState(0);
  const client = clients.find((c) => c.id === clientId) ?? clients[0];
  const message = client ? TEMPLATES[tpl].text(client) : '';
  const send = () => { if (!client) return; setLog([{ id: 'm' + Date.now(), to: client.business, template: TEMPLATES[tpl].name, message, at: new Date().toLocaleString('en-PK') }, ...log]); window.open(wa(client.phone, message), '_blank'); };
  return (<div><SectionTitle title="WhatsApp Centre" sub="Personalised client messages with one-tap send. Honest demo — the custom version connects the official WhatsApp Business API." />
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card"><label className="label">Client</label>
        <select className="input" value={clientId} onChange={(e) => setClientId(e.target.value)}>{clients.map((c) => <option key={c.id} value={c.id}>{c.business} — {c.name}</option>)}</select>
        <label className="label mt-4">Template</label>
        <div className="flex flex-wrap gap-2">{TEMPLATES.map((t, i) => <button key={t.name} onClick={() => setTpl(i)} className={tpl === i ? 'btn-primary' : 'btn-soft'}>{t.name}</button>)}</div>
        <div className="mt-4 rounded-2xl bg-[#f8ede5] p-4 text-sm">{message}</div>
        <button className="btn-primary mt-4" onClick={send}>Send on WhatsApp</button></div>
      <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Message log</h3>
        {log.length ? <ul className="space-y-3">{log.map((m) => <li key={m.id} className="rounded-xl bg-[#f8ede5] p-3 text-sm"><b>{m.template}</b> → {m.to}<br />{m.message}<br /><span className="text-[#1d2227]/60">{m.at}</span></li>)}</ul>
        : <p className="text-sm text-[#1d2227]/70">No messages sent yet in this demo session.</p>}</div>
    </div></div>);
}
