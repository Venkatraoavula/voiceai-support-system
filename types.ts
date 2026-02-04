export type LanguageCode = 'en-US' | 'te-IN' | 'hi-IN';

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  CLOSED = 'CLOSED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Ticket {
  id: string;
  userId: string; // For guest users, this might be a session ID
  queryText: string;
  responseSummary?: string;
  language: LanguageCode;
  status: TicketStatus;
  createdAt: number;
}

export interface QueryLog {
  id: string;
  query: string;
  response: string;
  confidenceScore: number;
  timestamp: number;
  language: LanguageCode;
}

export interface AIResponse {
  text: string;
  confidence: number;
  action: 'reply' | 'create_ticket';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}