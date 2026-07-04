import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiCheckSquare, FiAlertCircle } from 'react-icons/fi';

export const Approvals = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Platform Approval Audits</h2>
      <Card className="bg-slate-900 border border-slate-800 text-white p-6 space-y-4">
        <h4 className="text-sm font-bold flex items-center gap-1.5"><FiCheckSquare className="text-purple-400" /> Pending Approval Queues</h4>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          All platform-wide template additions, system audits, and verified advocate documents are currently normal.
        </p>
      </Card>
    </div>
  );
};

export default Approvals;
