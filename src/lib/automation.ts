import type { Client, Integration, Invoice, Ticket, Workflow } from './types';
export const pkr = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const wa = (phone: string, msg: string) => `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
export function platformScore(workflows: Workflow[], integrations: Integration[], clients: Client[], invoices: Invoice[], tickets: Ticket[]) {
  const active = workflows.filter((w) => w.status === 'Active');
  const success = active.length ? active.reduce((s, w) => s + w.successRate, 0) / active.length : 0;
  const connected = integrations.length ? (integrations.filter((i) => i.status === 'Connected').length / integrations.length) * 100 : 0;
  const health = clients.length ? clients.reduce((s, c) => s + c.health, 0) / clients.length : 0;
  const billed = invoices.reduce((s, i) => s + i.amount, 0);
  const collected = billed ? (invoices.reduce((s, i) => s + i.paid, 0) / billed) * 100 : 0;
  const open = tickets.filter((t) => t.status !== 'Resolved').length;
  const support = Math.max(0, 100 - open * 9);
  return Math.round(success * 0.3 + connected * 0.2 + health * 0.2 + collected * 0.15 + support * 0.15);
}
export const workflowImpact = (w: Workflow) => Math.round(w.hoursSaved * (w.successRate / 100));
