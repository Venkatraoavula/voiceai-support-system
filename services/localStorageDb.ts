import { Ticket, QueryLog, User, TicketStatus } from '../types';

/**
 * Service to mimic a backend database (MongoDB) using LocalStorage.
 * In a real app, these would be REST API calls (axios.get, axios.post).
 */

const STORAGE_KEYS = {
  TICKETS: 'voiceai_tickets',
  LOGS: 'voiceai_logs',
  USER: 'voiceai_user'
};

// --- Tickets ---

export const getTickets = (): Ticket[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.TICKETS);
  return stored ? JSON.parse(stored) : [];
};

export const createTicket = (ticket: Omit<Ticket, 'id' | 'createdAt'>): Ticket => {
  const tickets = getTickets();
  const newTicket: Ticket = {
    ...ticket,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: Date.now()
  };
  localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify([newTicket, ...tickets]));
  return newTicket;
};

export const updateTicketStatus = (ticketId: string, status: TicketStatus): Ticket | null => {
  const tickets = getTickets();
  const index = tickets.findIndex(t => t.id === ticketId);
  if (index === -1) return null;
  
  tickets[index].status = status;
  localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  return tickets[index];
};

// --- Logs ---

export const getQueryLogs = (): QueryLog[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.LOGS);
  return stored ? JSON.parse(stored) : [];
};

export const createQueryLog = (log: Omit<QueryLog, 'id'>): QueryLog => {
  const logs = getQueryLogs();
  const newLog: QueryLog = {
    ...log,
    id: Math.random().toString(36).substr(2, 9)
  };
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify([newLog, ...logs]));
  return newLog;
};

// --- Auth (Mock) ---

export const loginMock = (role: 'user' | 'admin'): User => {
  const user: User = {
    id: role === 'admin' ? 'admin-1' : 'user-1',
    name: role === 'admin' ? 'Admin User' : 'Guest User',
    email: role === 'admin' ? 'admin@support.ai' : 'guest@example.com',
    role
  };
  // Persist session
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  return user;
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  return stored ? JSON.parse(stored) : null;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
};