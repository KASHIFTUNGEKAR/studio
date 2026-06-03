
export type UserRole = 'admin' | 'employee';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: any;
}

export type LeadStatus = 'New Lead' | 'Revisit' | 'Booking' | 'Sold' | 'Cancelled';

export interface LeadHistoryItem {
  date: string;
  status: LeadStatus;
  note: string;
}

export interface ClientLead {
  id: string;
  clientName: string;
  phone: string;
  visitDate: string;
  requirement: string;
  budget: string;
  source: string;
  project: string;
  remarks: string;
  attendedBy: string[];
  status: LeadStatus;
  statusHistory: LeadHistoryItem[];
  createdBy: string;
  createdByName: string;
  month: string; // Format: "June-2026"
  createdAt: any;
}
