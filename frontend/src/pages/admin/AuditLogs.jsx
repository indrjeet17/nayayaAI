import React, { useState } from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiActivity } from 'react-icons/fi';

export const AuditLogs = () => {
  const [logs] = useState([
    { event: 'User logged out: citizen@test.com', type: 'info', time: '3 mins ago' },
    { event: 'New document generated: RTI Road Query', type: 'success', time: '14 mins ago' },
    { event: 'Advocate verified: Sameer Sen', type: 'success', time: '40 mins ago' },
    { event: 'Token database cron completed successfully', type: 'info', time: '1 hour ago' },
    { event: 'Security alert: Multiple login failures from 192.168.1.100', type: 'warning', time: '3 hours ago' },
  ]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">System Security Audit Log</h2>
      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <div className="space-y-4 relative pl-3 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
          {logs.map((log, idx) => (
            <div key={idx} className="relative flex gap-3 text-xs">
              <span className={`absolute left-[-2px] h-2.5 w-2.5 rounded-full border-2 border-slate-900 ${
                log.type === 'warning' ? 'bg-red-500 animate-pulse' :
                log.type === 'success' ? 'bg-emerald-500' : 'bg-purple-500'
              }`} />
              <div className="flex-1 pl-3 font-mono">
                <p className="text-slate-300 leading-normal">{log.event}</p>
                <span className="text-[10px] text-slate-550 block mt-0.5">{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AuditLogs;
