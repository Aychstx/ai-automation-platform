export type WorkflowStatus = 'Active' | 'Paused' | 'Failed' | 'Draft';
export interface Workflow { id: string; name: string; client: string; trigger: string; actions: string; runs: number; successRate: number; hoursSaved: number; status: WorkflowStatus; }
export type IntegrationStatus = 'Connected' | 'Degraded' | 'Disconnected';
export interface Integration { id: string; name: string; category: string; clients: number; callsToday: number; errorRate: number; status: IntegrationStatus; }
export type ClientPlan = 'Starter' | 'Growth' | 'Business' | 'Enterprise';
export interface Client { id: string; name: string; business: string; city: string; phone: string; plan: ClientPlan; workflows: number; monthlyFee: number; health: number; status: 'Active' | 'At Risk' | 'Onboarding'; }
export interface Invoice { id: string; number: string; client: string; phone: string; amount: number; paid: number; method: 'EasyPaisa' | 'Bank Transfer' | 'Card' | 'Cash'; due: string; status: 'Paid' | 'Partial' | 'Pending' | 'Overdue'; }
export interface Ticket { id: string; client: string; phone: string; subject: string; priority: 'Low' | 'Medium' | 'High' | 'Urgent'; slaHours: number; status: 'Open' | 'In Progress' | 'Resolved'; }
export interface WaLog { id: string; to: string; template: string; message: string; at: string; }
