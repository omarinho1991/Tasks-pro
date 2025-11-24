
export enum Status {
  PENDING = 'pending',
  DONE = 'done',
  LATE = 'late',
  ARCHIVED = 'archived'
}

export enum AccidentType {
  MATERIAL = 'مادي',
  PHYSICAL = 'جسماني',
  FATAL = 'مميت'
}

export enum AccidentStatus {
  DRAFT = 'draft',
  DONE = 'done',
  SENT = 'sent',
  ARCHIVED = 'archived',
  LATE = 'late'
}

export interface User {
  id: string;
  name: string;
  role: string;
}

export interface Task {
  id: string;
  title: string;
  reference?: string;
  referenceDate?: string;
  source?: string;
  deadline: string;
  assignee: string; // User ID or Name
  status: Status;
  notes?: string[];
  createdAt: string;
  completedAt?: string;
  isRecurring?: boolean; 
  recurringId?: string; 
}

export interface Party {
  id: string;
  name: string;
  rank: string;
  unit: string;
}

export interface Accident {
  id: string;
  reportNumber: string;
  reportDate: string;
  unit: string;
  type: AccidentType;
  nature: string;
  assignee: string;
  status: AccidentStatus;
  casualties: {
    injured: number;
    dead: number;
  };
  parties: Party[];
  notes?: string[];
  attachment?: string; // Base64 Image (Max 1)
  dispatchNumber?: string;
  dispatchDate?: string;
  createdAt: string;
}

export type RecurrenceFrequency = 'semi-monthly' | 'monthly' | 'quarterly' | 'biannual' | 'annual';

export interface RecurringTaskTemplate {
  id: string;
  title: string;
  frequency: RecurrenceFrequency;
  assignee: string;
  lastGeneratedDate?: string;
}

export interface AppSettings {
  groupName: string;
  adminPassword?: string;
  ranks: string[];
  units: string[];
  assignees: string[];
  recurringTemplates: RecurringTaskTemplate[];
  isSetup: boolean;
}

export interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
