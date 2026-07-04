import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiFileText, FiTrendingUp } from 'react-icons/fi';

export const Reports = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">System Reports Panel</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weekly Performance Audits</h4>
          <p className="text-xs text-slate-350 font-sans leading-relaxed">
            Generate and export CSV logs of user registration spikes, page latency metrics, and API gateway requests.
          </p>
          <button className="px-4 py-2 bg-purple-800 hover:bg-purple-750 text-white font-bold rounded-xl text-xs transition-colors">
            Generate Weekly PDF Audit
          </button>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Error Rate Diagnostics</h4>
          <p className="text-xs text-slate-350 font-sans leading-relaxed">
            Review server responses and HTTP errors. Active error logs: 0.02% (Healthy).
          </p>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs transition-colors">
            Open Diagnostics View
          </button>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
