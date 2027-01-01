import type { Client, Integration, Invoice, Ticket, Workflow } from './types';
// Sample data, clearly labelled in the UI. Replace with live records in the custom full-stack version.
export const seedWorkflows: Workflow[] = [
  { id: 'w1', name: 'WhatsApp Lead Capture → CRM', client: 'Lahore Properties', trigger: 'New WhatsApp message', actions: 'AI reply → save lead → assign agent → follow-up', runs: 1842, successRate: 98, hoursSaved: 126, status: 'Active' },
  { id: 'w2', name: 'Invoice Reminder Automation', client: 'Karachi Traders', trigger: 'Invoice due in 2 days', actions: 'WhatsApp reminder → payment link → receipt', runs: 964, successRate: 96, hoursSaved: 74, status: 'Active' },
  { id: 'w3', name: 'Appointment Booking Bot', client: 'Islamabad Clinic', trigger: 'Patient booking request', actions: 'Check slots → confirm → reminder → no-show follow-up', runs: 1217, successRate: 97, hoursSaved: 98, status: 'Active' },
  { id: 'w4', name: 'E-commerce Order Updates', client: 'Faisalabad Fashion', trigger: 'Order shipped', actions: 'Tracking message → delivery confirm → review request', runs: 2310, successRate: 94, hoursSaved: 141, status: 'Active' },
  { id: 'w5', name: 'AI Support Ticket Triage', client: 'Rawalpindi Software', trigger: 'New support email', actions: 'Classify → priority → assign → draft reply', runs: 687, successRate: 91, hoursSaved: 63, status: 'Paused' },
  { id: 'w6', name: 'Social Media Lead Sync', client: 'Multan Academy', trigger: 'Instagram / Facebook lead', actions: 'Save to sheet → WhatsApp welcome → counsellor alert', runs: 0, successRate: 0, hoursSaved: 0, status: 'Draft' },
  { id: 'w7', name: 'Inventory Low-Stock Alert', client: 'Peshawar Wholesale', trigger: 'Stock below reorder level', actions: 'Supplier WhatsApp → purchase order draft', runs: 432, successRate: 88, hoursSaved: 41, status: 'Failed' },
];
export const seedIntegrations: Integration[] = [
  { id: 'i1', name: 'WhatsApp Business API', category: 'Messaging', clients: 18, callsToday: 4210, errorRate: 1.2, status: 'Connected' },
  { id: 'i2', name: 'ChatGPT / OpenAI', category: 'AI Models', clients: 16, callsToday: 2874, errorRate: 0.8, status: 'Connected' },
  { id: 'i3', name: 'Google Sheets & Drive', category: 'Productivity', clients: 14, callsToday: 1932, errorRate: 0.5, status: 'Connected' },
  { id: 'i4', name: 'EasyPaisa Payments', category: 'Payments', clients: 11, callsToday: 864, errorRate: 2.4, status: 'Degraded' },
  { id: 'i5', name: 'Gmail & Calendar', category: 'Productivity', clients: 12, callsToday: 1105, errorRate: 0.4, status: 'Connected' },
  { id: 'i6', name: 'Shopify / WooCommerce', category: 'E-commerce', clients: 7, callsToday: 642, errorRate: 1.1, status: 'Connected' },
  { id: 'i7', name: 'Meta Ads & Instagram', category: 'Marketing', clients: 9, callsToday: 518, errorRate: 6.8, status: 'Disconnected' },
  { id: 'i8', name: 'HubSpot / CRM Sync', category: 'CRM', clients: 6, callsToday: 391, errorRate: 0.9, status: 'Connected' },
];
export const seedClients: Client[] = [
  { id: 'c1', name: 'Ahmed Raza', business: 'Lahore Properties', city: 'Lahore', phone: '923001234567', plan: 'Business', workflows: 6, monthlyFee: 45000, health: 96, status: 'Active' },
  { id: 'c2', name: 'Fatima Khan', business: 'Islamabad Clinic', city: 'Islamabad', phone: '923112345678', plan: 'Growth', workflows: 4, monthlyFee: 28000, health: 93, status: 'Active' },
  { id: 'c3', name: 'Bilal Ahmed', business: 'Karachi Traders', city: 'Karachi', phone: '923223456789', plan: 'Enterprise', workflows: 11, monthlyFee: 85000, health: 89, status: 'Active' },
  { id: 'c4', name: 'Ayesha Malik', business: 'Faisalabad Fashion', city: 'Faisalabad', phone: '923334567890', plan: 'Growth', workflows: 5, monthlyFee: 30000, health: 84, status: 'Active' },
  { id: 'c5', name: 'Usman Tariq', business: 'Peshawar Wholesale', city: 'Peshawar', phone: '923445678901', plan: 'Starter', workflows: 2, monthlyFee: 15000, health: 58, status: 'At Risk' },
  { id: 'c6', name: 'Hira Shahid', business: 'Multan Academy', city: 'Multan', phone: '923556789012', plan: 'Starter', workflows: 1, monthlyFee: 12000, health: 72, status: 'Onboarding' },
];
export const seedInvoices: Invoice[] = [
  { id: 'n1', number: 'INV-2027-001', client: 'Karachi Traders', phone: '923223456789', amount: 85000, paid: 85000, method: 'Bank Transfer', due: '5 Jan 2027', status: 'Paid' },
  { id: 'n2', number: 'INV-2027-002', client: 'Lahore Properties', phone: '923001234567', amount: 45000, paid: 20000, method: 'EasyPaisa', due: '8 Jan 2027', status: 'Partial' },
  { id: 'n3', number: 'INV-2027-003', client: 'Islamabad Clinic', phone: '923112345678', amount: 28000, paid: 0, method: 'EasyPaisa', due: '10 Jan 2027', status: 'Pending' },
  { id: 'n4', number: 'INV-2026-118', client: 'Peshawar Wholesale', phone: '923445678901', amount: 15000, paid: 0, method: 'Cash', due: '28 Dec 2026', status: 'Overdue' },
  { id: 'n5', number: 'INV-2027-004', client: 'Faisalabad Fashion', phone: '923334567890', amount: 30000, paid: 30000, method: 'Card', due: '6 Jan 2027', status: 'Paid' },
];
export const seedTickets: Ticket[] = [
  { id: 't1', client: 'Peshawar Wholesale', phone: '923445678901', subject: 'Low-stock alert workflow failing on supplier numbers', priority: 'Urgent', slaHours: 4, status: 'Open' },
  { id: 't2', client: 'Faisalabad Fashion', phone: '923334567890', subject: 'Meta Ads integration disconnected, leads not syncing', priority: 'High', slaHours: 8, status: 'In Progress' },
  { id: 't3', client: 'Lahore Properties', phone: '923001234567', subject: 'Add Urdu replies to WhatsApp lead bot', priority: 'Medium', slaHours: 24, status: 'Open' },
  { id: 't4', client: 'Islamabad Clinic', phone: '923112345678', subject: 'Appointment reminders sent twice to one patient', priority: 'High', slaHours: 8, status: 'In Progress' },
  { id: 't5', client: 'Karachi Traders', phone: '923223456789', subject: 'Monthly automation report format update', priority: 'Low', slaHours: 48, status: 'Resolved' },
];
