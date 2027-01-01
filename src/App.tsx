import { useState } from 'react';
import Header, { type Tab } from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import WorkflowsPanel from './components/WorkflowsPanel';
import IntegrationsPanel from './components/IntegrationsPanel';
import ClientsPanel from './components/ClientsPanel';
import BillingPanel from './components/BillingPanel';
import SupportPanel from './components/SupportPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedClients, seedIntegrations, seedInvoices, seedTickets, seedWorkflows } from './lib/data';
import type { Client, Integration, Invoice, Ticket, WaLog, Workflow } from './lib/types';
import { pkr } from './lib/automation';
export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [workflows, setWorkflows] = useLocalStorage<Workflow[]>('ai-automation-workflows', seedWorkflows);
  const [integrations, setIntegrations] = useLocalStorage<Integration[]>('ai-automation-integrations', seedIntegrations);
  const [clients, setClients] = useLocalStorage<Client[]>('ai-automation-clients', seedClients);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('ai-automation-invoices', seedInvoices);
  const [tickets, setTickets] = useLocalStorage<Ticket[]>('ai-automation-tickets', seedTickets);
  const [log, setLog] = useLocalStorage<WaLog[]>('ai-automation-wa-log', []);
  const mrr = clients.reduce((s, c) => s + c.monthlyFee, 0);
  const stats = [
    { label: 'Active Workflows', value: String(workflows.filter((w) => w.status === 'Active').length), sub: workflows.length + ' total workflows' },
    { label: 'Workflow Runs', value: workflows.reduce((s, w) => s + w.runs, 0).toLocaleString(), sub: 'automated tasks completed' },
    { label: 'Hours Saved', value: workflows.reduce((s, w) => s + w.hoursSaved, 0).toLocaleString(), sub: 'client team hours' },
    { label: 'Clients', value: String(clients.length), sub: clients.filter((c) => c.status === 'At Risk').length + ' at risk' },
    { label: 'Monthly Revenue', value: pkr(mrr), sub: 'recurring retainers' },
    { label: 'Open Tickets', value: String(tickets.filter((t) => t.status !== 'Resolved').length), sub: integrations.filter((i) => i.status === 'Connected').length + ' integrations connected' },
  ];
  return (<div className="min-h-screen">
    <Header tab={tab} setTab={setTab} />
    <StatsBar stats={stats} />
    <main className="mx-auto max-w-7xl px-4 py-6">
      {tab === 'Overview' && <OverviewPanel workflows={workflows} integrations={integrations} clients={clients} invoices={invoices} tickets={tickets} />}
      {tab === 'Workflows' && <WorkflowsPanel workflows={workflows} setWorkflows={setWorkflows} />}
      {tab === 'Integrations' && <IntegrationsPanel integrations={integrations} setIntegrations={setIntegrations} />}
      {tab === 'Clients' && <ClientsPanel clients={clients} setClients={setClients} />}
      {tab === 'Billing' && <BillingPanel invoices={invoices} setInvoices={setInvoices} />}
      {tab === 'Support' && <SupportPanel tickets={tickets} setTickets={setTickets} />}
      {tab === 'Analytics' && <AnalyticsPanel workflows={workflows} integrations={integrations} clients={clients} invoices={invoices} tickets={tickets} />}
      {tab === 'WhatsApp' && <WhatsAppPanel clients={clients} log={log} setLog={setLog} />}
    </main>
    <footer className="bg-[#172333] py-6 text-center text-sm text-white/80">
      <p className="font-bold text-white">AI Automation Services Platform — by Ayesha Qaisar</p>
      <p>Professional Web Developer, Researcher and Mentor • Full-stack websites, AI applications and automation services</p>
      <p className="mt-1">Sample data is clearly labelled. Custom full-stack version connects live APIs, client logins and a cloud database. Contact: aychstx@gmail.com</p>
    </footer>
  </div>);
}
