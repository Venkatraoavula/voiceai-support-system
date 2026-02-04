import React, { useState, useEffect } from 'react';
import { getTickets, getQueryLogs, updateTicketStatus } from '../services/localStorageDb';
import { Ticket, QueryLog, TicketStatus } from '../types';

export const AdminDashboard: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [logs, setLogs] = useState<QueryLog[]>([]);
  const [activeTab, setActiveTab] = useState<'tickets' | 'logs'>('tickets');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    setTickets(getTickets());
    setLogs(getQueryLogs());
  }, [refresh]);

  const handleStatusUpdate = (id: string, newStatus: TicketStatus) => {
    updateTicketStatus(id, newStatus);
    setRefresh(prev => prev + 1);
  };

  const getStatusColor = (status: TicketStatus) => {
    switch(status) {
      case TicketStatus.OPEN: return 'bg-red-100 text-red-700 border-red-200 shadow-red-100';
      case TicketStatus.IN_PROGRESS: return 'bg-yellow-100 text-yellow-700 border-yellow-200 shadow-yellow-100';
      case TicketStatus.CLOSED: return 'bg-green-100 text-green-700 border-green-200 shadow-green-100';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8 animate-pop-in">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight drop-shadow-sm">Admin Dashboard</h1>
        <div className="bg-white p-1.5 rounded-2xl shadow-lg shadow-slate-200/50 flex border border-slate-100">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all ${
              activeTab === 'tickets' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Tickets
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all ${
              activeTab === 'logs' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Query Logs
          </button>
        </div>
      </div>

      {activeTab === 'tickets' ? (
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50/80 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">ID</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Query</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Language</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Date</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Status</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tickets.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium text-lg">No tickets found.</td></tr>
                ) : (
                  tickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="px-6 py-5 font-mono text-xs font-bold text-slate-400">{ticket.id}</td>
                      <td className="px-6 py-5 max-w-xs truncate font-medium text-slate-800" title={ticket.queryText}>{ticket.queryText}</td>
                      <td className="px-6 py-5">
                        <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-bold border border-slate-200">{ticket.language}</span>
                      </td>
                      <td className="px-6 py-5 font-medium">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold border shadow-sm ${getStatusColor(ticket.status)}`}>
                          {ticket.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <select 
                          value={ticket.status}
                          onChange={(e) => handleStatusUpdate(ticket.id, e.target.value as TicketStatus)}
                          className="bg-white border-2 border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold focus:ring-blue-500 focus:border-blue-500 cursor-pointer hover:border-blue-300 transition-colors"
                        >
                          <option value={TicketStatus.OPEN}>Open</option>
                          <option value={TicketStatus.IN_PROGRESS}>In Progress</option>
                          <option value={TicketStatus.CLOSED}>Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50/80 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Time</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Query</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Response</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Lang</th>
                  <th className="px-6 py-5 font-extrabold text-slate-800 uppercase tracking-wider text-xs">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-medium text-lg">No logs found.</td></tr>
                ) : (
                  logs.map((log) => (
                    <tr key={log.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-5 whitespace-nowrap font-mono text-xs text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                      <td className="px-6 py-5 max-w-xs truncate font-medium text-slate-800" title={log.query}>{log.query}</td>
                      <td className="px-6 py-5 max-w-xs truncate text-slate-500" title={log.response}>{log.response}</td>
                      <td className="px-6 py-5">
                         <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-bold border border-slate-200">{log.language}</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-slate-100 rounded-full h-3 overflow-hidden shadow-inner border border-slate-200">
                            <div 
                              className={`h-full rounded-full ${log.confidenceScore > 0.8 ? 'bg-green-500' : log.confidenceScore > 0.5 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                              style={{ width: `${Math.min(100, log.confidenceScore * 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-bold text-slate-600">{(log.confidenceScore * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};