import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiAlertOctagon } from 'react-icons/fi';

export const Complaints = () => {
  const complaints = [
    { id: 'CMP-801', title: 'Tenant Registry Non-Cooperation', status: 'In Review', date: '2026-07-02' },
    { id: 'CMP-792', title: 'Cyber Financial Phishing Complaint', status: 'Advocate Assigned', date: '2026-06-28' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Citizen Complaints Moderator</h2>
      <div className="space-y-3">
        {complaints.map((c, idx) => (
          <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-purple-950 text-purple-400 rounded-xl flex items-center justify-center">
                <FiAlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">{c.title}</h4>
                <p className="text-[10px] text-slate-500 font-medium">Ticket: {c.id} • Registered on {c.date}</p>
              </div>
            </div>
            <span className="inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-purple-950 text-purple-400 border border-purple-900/50">
              {c.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Complaints;
