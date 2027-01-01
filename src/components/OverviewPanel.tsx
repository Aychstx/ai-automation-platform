import type { Client, Integration, Invoice, Ticket, Workflow } from '../lib/types';
import { pkr, platformScore, workflowImpact } from '../lib/automation';
import { Badge, Bar, SectionTitle } from './ui';
interface P { workflows: Workflow[]; integrations: Integration[]; clients: Client[]; invoices: Invoice[]; tickets: Ticket[]; }
export default function OverviewPanel({ workflows, integrations, clients, invoices, tickets }: P) {
  const score = platformScore(workflows, integrations, clients, invoices, tickets);
  const alerts = [
    ...workflows.filter((w) => w.status === 'Failed').map((w) => `Failed workflow: ${w.name} (${w.client})`),
    ...integrations.filter((i) => i.status !== 'Connected').map((i) => `${i.status} integration: ${i.name} — ${i.errorRate}% errors`),
    ...invoices.filter((i) => i.status === 'Overdue').map((i) => `Overdue ${i.number}: ${i.client} owes ${pkr(i.amount - i.paid)}`),
    ...tickets.filter((t) => t.priority === 'Urgent' && t.status !== 'Resolved').map((t) => `Urgent ticket: ${t.subject}`),
    ...clients.filter((c) => c.status === 'At Risk').map((c) => `At-risk client: ${c.business} health ${c.health}%`),
  ];
  const top = [...workflows].sort((a, b) => workflowImpact(b) - workflowImpact(a)).slice(0, 4);
  const mrr = clients.reduce((s, c) => s + c.monthlyFee, 0);
  return (<div>
    <SectionTitle title="Automation Command Centre" sub="Live health of every workflow, integration, client and rupee — sample data, clearly labelled." />
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card bg-[#172333] text-white"><p className="text-xs font-bold tracking-widest text-[#e8cfc0]">AI PLATFORM HEALTH SCORE</p>
        <p className="mt-2 text-6xl font-extrabold">{score}<span className="text-2xl text-white/60">/100</span></p>
        <div className="mt-3"><Bar value={score} max={100} /></div>
        <p className="mt-3 text-sm text-white/75">Workflow success, connected integrations, client health, collections and support load combined.</p>
        <p className="mt-2 text-sm font-bold">Monthly recurring revenue: {pkr(mrr)}</p></div>
      <div className="card lg:col-span-2"><h3 className="mb-3 font-extrabold text-[#172333]">Needs attention now</h3>
        {alerts.length ? <ul className="space-y-2">{alerts.map((a) => <li key={a} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm font-semibold">{a}</li>)}</ul> : <p className="text-sm">All systems healthy.</p>}
      </div>
    </div>
    <div className="card mt-4"><h3 className="mb-3 font-extrabold text-[#172333]">Highest-impact workflows</h3>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{top.map((w) => <div key={w.id} className="rounded-2xl bg-[#f8ede5] p-4">
        <div className="flex items-start justify-between gap-2"><p className="font-bold text-[#172333]">{w.name}</p><Badge text={w.status} /></div>
        <p className="mt-1 text-sm text-[#1d2227]/70">{w.client} • {w.runs.toLocaleString()} runs</p>
        <p className="mt-2 text-sm"><b>{w.hoursSaved} hrs saved</b> • {w.successRate}% success</p><div className="mt-2"><Bar value={w.successRate} max={100} /></div>
      </div>)}</div></div>
  </div>);
}
