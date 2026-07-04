import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiTrendingUp, FiActivity, FiUsers } from 'react-icons/fi';

export const Analytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Platform Activity & Traffic Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Sessions</p>
            <h4 className="text-2xl font-extrabold mt-1">42 Users Online</h4>
          </div>
          <div className="h-11 w-11 bg-purple-950 text-purple-450 rounded-xl flex items-center justify-center">
            <FiUsers className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average Daily Visits</p>
            <h4 className="text-2xl font-extrabold mt-1">1,840</h4>
          </div>
          <div className="h-11 w-11 bg-teal-950 text-teal-400 rounded-xl flex items-center justify-center">
            <FiActivity className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Conversion to Premium</p>
            <h4 className="text-2xl font-extrabold mt-1">18.4%</h4>
          </div>
          <div className="h-11 w-11 bg-violet-950 text-violet-400 rounded-xl flex items-center justify-center">
            <FiTrendingUp className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Traffic Performance Overview</h4>
        <div className="h-48 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-center text-xs text-slate-500">
          <div className="text-center space-y-2">
            <FiTrendingUp className="h-7 w-7 text-purple-500 mx-auto" />
            <p>[Interactive Chart: 14.8k impressions, 24% bounce rate]</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
