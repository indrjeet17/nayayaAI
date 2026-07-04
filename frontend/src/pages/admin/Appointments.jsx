import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiCalendar, FiClock } from 'react-icons/fi';

export const Appointments = () => {
  const consults = [
    { client: 'Vikram Malhotra', lawyer: 'Adv. Rohan Sharma', time: '10:30 AM', date: '2026-07-01', status: 'Completed' },
    { client: 'Ananya Roy', lawyer: 'Adv. Anjali Mehta', time: '3:30 PM', date: '2026-07-04', status: 'Confirmed' }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Platform Consultation Sessions Registry</h2>
      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-850 text-slate-400 font-bold uppercase pb-3">
              <th className="pb-3 pl-2">Client</th>
              <th className="pb-3">Advocate</th>
              <th className="pb-3">Date / Time</th>
              <th className="pb-3 text-right pr-2">Session Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850 text-slate-300">
            {consults.map((c, idx) => (
              <tr key={idx} className="hover:bg-slate-850/20">
                <td className="py-3 font-semibold pl-2">{c.client}</td>
                <td className="py-3 text-slate-400">{c.lawyer}</td>
                <td className="py-3 text-slate-400 flex items-center gap-1"><FiCalendar className="h-3.5 w-3.5 text-purple-400" /> {c.date} at {c.time}</td>
                <td className="py-3 text-right pr-2">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    c.status === 'Completed' ? 'bg-teal-950 text-teal-400' : 'bg-indigo-950 text-indigo-400'
                  }`}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default Appointments;
