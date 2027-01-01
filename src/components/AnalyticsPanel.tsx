import type { Client, Integration, Invoice, Ticket, Workflow } from '../lib/types';
import { pkr } from '../lib/automation';
import { Bar, SectionTitle } from './ui';
interface P { workflows: Workflow[]; integrations: Integration[]; clients: Client[]; invoices: Invoice[]; tickets: Ticket[]; }
function Chart({ title, rows }: { title: string; rows: [string, number, string][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (<div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">{title}</h3><div className="space-y-3">
    {rows.map(([label, value, display]) => <div key={label}><div className="mb-1 flex justify-between text-sm"><span className="font-semibold">{label}</span><span>{display}</span></div><Bar value={value} max={max} /></div>)}
  </div></div>);
}
export default function AnalyticsPanel({ workflows, integrations, clients, invoices, tickets }: P) {
  const mrr = clients.reduce((s, c) => s + c.monthlyFee, 0);
  const hours = workflows.reduce((s, w) => s + w.hoursSaved, 0);
  const runs = workflows.reduce((s, w) => s + w.runs, 0);
  const billed = invoices.reduce((s, i) => s + i.amount, 0); const paid = invoices.reduce((s, i) => s + i.paid, 0);
  const byStatus = ['Active','Paused','Failed','Draft'].map((s): [string, number, string] => [s, workflows.filter((w) => w.status === s).length, String(workflows.filter((w) => w.status === s).length)]);
  const byPlan = ['Starter','Growth','Business','Enterprise'].map((p): [string, number, string] => { const v = clients.filter((c) => c.plan === p).reduce((s, c) => s + c.monthlyFee, 0); return [p, v, pkr(v)]; });
  const topRuns = [...workflows].sort((a, b) => b.runs - a.runs).slice(0, 5).map((w): [string, number, string] => [w.name, w.runs, w.runs.toLocaleString() + ' runs']);
  const calls = [...integrations].sort((a, b) => b.callsToday - a.callsToday).slice(0, 5).map((i): [string, number, string] => [i.name, i.callsToday, i.callsToday.toLocaleString()]);
  return (<div><SectionTitle title="Analytics" sub="Recurring revenue, hours saved, workflow volume and integration load." />
    <div className="mb-4 grid gap-4 md:grid-cols-4">
      {[['Monthly recurring revenue', pkr(mrr)], ['Annualised revenue', pkr(mrr * 12)], ['Total workflow runs', runs.toLocaleString()], ['Client hours saved', hours.toLocaleString() + ' hrs']].map(([l, v]) =>
        <div key={l} className="card"><p className="label">{l}</p><p className="text-2xl font-extrabold text-[#172333]">{v}</p></div>)}
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
      <Chart title="Revenue by client plan" rows={byPlan} />
      <Chart title="Workflows by status" rows={byStatus} />
      <Chart title="Busiest workflows" rows={topRuns} />
      <Chart title="Integration calls today" rows={calls} />
      <Chart title="Collections" rows={[['Collected', paid, pkr(paid)], ['Outstanding', billed - paid, pkr(billed - paid)]]} />
      <Chart title="Support tickets" rows={['Open','In Progress','Resolved'].map((s): [string, number, string] => [s, tickets.filter((t) => t.status === s).length, String(tickets.filter((t) => t.status === s).length)])} />
    </div>
    <button className="btn-primary mt-4" onClick={() => window.print()}>Print Analytics Report</button>
  </div>);
}
