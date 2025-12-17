
export interface Project {
  id: string;
  name: string;
  client: string;
  status: 'Planning' | 'Active' | 'On Hold' | 'Completed';
  budget: number;
  spent: number;
  startDate: string;
  completionDate: string;
  progress: number;
  thumbnail: string;
}

export interface Expense {
  id: string;
  projectId: string;
  description: string;
  amount: number;
  category: 'Materials' | 'Labor' | 'Permits' | 'Equipment' | 'Misc';
  status: 'Pending' | 'Approved' | 'Rejected' | 'Flagged';
  date: string;
  vendor: string;
  aiAuditNotes?: string;
}

export interface SiteLog {
  id: string;
  projectId: string;
  date: string;
  author: string;
  content: string;
  images: string[];
  weather: string;
}

export interface Document {
  id: string;
  projectId: string;
  name: string;
  type: 'Invoice' | 'Contract' | 'Blueprint' | 'BOQ';
  uploadDate: string;
  url: string;
}
