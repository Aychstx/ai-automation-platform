import { useState } from 'react';
import type { Invoice } from '../lib/types';
import { pkr, wa } from '../lib/automation';
import { Badge, Bar, SectionTitle } from './ui';
export default function BillingPanel({ invoices, setInvoices }: { invoices: Invoice[]; setInvoices: (i: Invoice[]) => void }) {
  const [form, setForm] = useState({ client: '', phone: '', amount: 25000 });
  const billed = invoices.reduce((s, i) => s + i.amount, 0); const paid = invoices.reduce((s, i) => s + i.paid, 0);
  const markPaid = (id: string) => setInvoices(invoices.map((i) => i.id === id ? { ...i, paid: i.amount, status: 'Paid' } : i));
  const add = () => { if (!form.client) return; setInvoices([{ id: 'n' + Date.now(), number: 'INV-2027-' + String(invoices.length + 5).padStart(3, '0'), client: form.client, phone: form.phone || '923000000000', amount: form.amount, paid: 0, method: 'EasyPaisa', due: '15 Jan 2027', status: 'Pending' }, ...invoices]); setForm({ client: '', phone: '', amount: 25000 }); };
  return (<div><SectionTitle title="Billing & Retainers" sub="Setup fees and monthly automation retainers, with WhatsApp payment reminders." />
    <div className="mb-4 grid gap-4 md:grid-cols-3">
      <div className="card"><p className="label">Billed</p><p className="text-3xl font-extrabold text-[#172333]">{pkr(billed)}</p></div>
      <div className="card"><p className="label">Collected</p><p className="text-3xl font-extrabold text-[#172333]">{pkr(paid)}</p><div className="mt-2"><Bar value={paid} max={billed} /></div></div>
      <div className="card"><p className="label">Outstanding</p><p className="text-3xl font-extrabold text-[#172333]">{pkr(billed - paid)}</p><button className="btn-soft mt-2" onClick={() => window.print()}>Print Report</button></div>
    </div>
    <div className="card mb-4 grid gap-3 md:grid-cols-4">
      <input className="input" placeholder="Client business" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
      <input className="input" placeholder="WhatsApp 923…" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input className="input" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
      <button className="btn-primary" onClick={add}>Create Invoice</button>
    </div>
    <div className="card overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead><tr className="border-b border-[#e8cfc0]"><th className="py-2">Invoice</th><th>Client</th><th>Amount</th><th>Paid</th><th>Method</th><th>Due</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>{invoices.map((i) => <tr key={i.id} className="border-b border-[#f8ede5]"><td className="py-3 font-bold">{i.number}</td><td>{i.client}</td><td>{pkr(i.amount)}</td><td>{pkr(i.paid)}</td><td>{i.method}</td><td>{i.due}</td><td><Badge text={i.status} /></td>
        <td><div className="flex gap-2">{i.status !== 'Paid' && <button className="btn-soft" onClick={() => markPaid(i.id)}>Mark Paid</button>}
        <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(i.phone, `Assalamualaikum, gentle reminder for ${i.number}: ${pkr(i.amount - i.paid)} is due by ${i.due} for your automation services. Thank you.`)}>Remind</a></div></td></tr>)}</tbody></table></div>
  </div>);
}
