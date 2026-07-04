import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiCalendar, FiClock, FiVideo, FiPhone, FiMapPin } from 'react-icons/fi';

export const Appointments = () => {
  const appointments = [
    { client: 'Vikram Malhotra', time: '10:30 AM', date: '2026-07-06', status: 'Scheduled', type: 'Video Consult', icon: FiVideo },
    { client: 'Ananya Roy', time: '2:15 PM', date: '2026-07-06', status: 'Scheduled', type: 'Phone Consult', icon: FiPhone },
    { client: 'Amit Singhal', time: '4:00 PM', date: '2026-07-07', status: 'Scheduled', type: 'In-person Consult', icon: FiMapPin },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Consultation Appointments</h2>
      <div className="space-y-3">
        {appointments.map((ap, i) => {
          const Icon = ap.icon;
          return (
            <div key={i} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-indigo-950 text-indigo-400 rounded-xl flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">{ap.client}</h4>
                  <p className="text-[10px] text-slate-450 font-medium">{ap.type} • {ap.date} at {ap.time}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xxs font-bold text-indigo-400 bg-indigo-950/50 rounded-full">
                <FiClock className="h-3.5 w-3.5" /> {ap.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Appointments;
