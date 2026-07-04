import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiTrendingUp, FiActivity, FiUsers, FiClock } from 'react-icons/fi';

export const Analytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Consultation Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Consultations</p>
            <h4 className="text-2xl font-extrabold mt-1">248</h4>
          </div>
          <div className="h-11 w-11 bg-indigo-950 text-indigo-400 rounded-xl flex items-center justify-center">
            <FiUsers className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Success Rate</p>
            <h4 className="text-2xl font-extrabold mt-1">94.2%</h4>
          </div>
          <div className="h-11 w-11 bg-emerald-950 text-emerald-400 rounded-xl flex items-center justify-center">
            <FiActivity className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average Session Duration</p>
            <h4 className="text-2xl font-extrabold mt-1">28 Mins</h4>
          </div>
          <div className="h-11 w-11 bg-purple-950 text-purple-450 rounded-xl flex items-center justify-center">
            <FiClock className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Monthly Consultation Volume</h4>
        <div className="h-48 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-center text-xs text-slate-500">
          <div className="text-center space-y-2">
            <FiTrendingUp className="h-7 w-7 text-indigo-500 mx-auto" />
            <p>[Interactive Chart: 32 sessions in July, 48 sessions in June]</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
