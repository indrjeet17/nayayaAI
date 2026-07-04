import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiUser, FiMail, FiPhone, FiCalendar } from 'react-icons/fi';

export const Clients = () => {
  const clients = [
    { name: 'Rohan Deshmukh', email: 'rohan.deshmukh@gmail.com', phone: '+91 98765 43210', activeCase: 'Property Encroachment Claim', nextMeeting: '2026-07-06' },
    { name: 'Suman Sen', email: 'suman.sen@yahoo.com', phone: '+91 87654 32109', activeCase: 'Rental Contract Audit', nextMeeting: '2026-07-08' },
    { name: 'Preeti Sharma', email: 'preeti.sharma@outlook.com', phone: '+91 76543 21098', activeCase: 'Maternity Benefit Settlement', nextMeeting: '2026-07-12' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Client Directory</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {clients.map((c, i) => (
          <Card key={i} className="bg-slate-900 border border-slate-800 text-white p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-indigo-950 text-indigo-400 rounded-xl flex items-center justify-center font-bold">
                {c.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-sm font-bold">{c.name}</h4>
                <span className="text-[10px] text-slate-400 font-medium">{c.activeCase}</span>
              </div>
            </div>
            <div className="space-y-2 text-xs text-slate-400 font-sans border-t border-slate-800 pt-3">
              <p className="flex items-center gap-2"><FiMail className="h-4 w-4 shrink-0" /> {c.email}</p>
              <p className="flex items-center gap-2"><FiPhone className="h-4 w-4 shrink-0" /> {c.phone}</p>
              <p className="flex items-center gap-2 text-indigo-400"><FiCalendar className="h-4 w-4 shrink-0" /> Next consult: {c.nextMeeting}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Clients;
