import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiCpu, FiTrendingUp } from 'react-icons/fi';

export const AiUsage = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">AI Language Model Usage Diagnostics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Daily LLM API Requests</p>
            <h4 className="text-2xl font-extrabold mt-1">8,490 / 10,000</h4>
          </div>
          <div className="h-11 w-11 bg-purple-950 text-purple-400 rounded-xl flex items-center justify-center">
            <FiCpu className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Monthly API Costs</p>
            <h4 className="text-2xl font-extrabold mt-1">$142.50 USD</h4>
          </div>
          <div className="h-11 w-11 bg-teal-950 text-teal-400 rounded-xl flex items-center justify-center">
            <FiTrendingUp className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Prompt vs. Response Token Usage Ratio</h4>
        <div className="h-40 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-center text-xs text-slate-500">
          <p>[Interactive Chart: Prompt Input 6.4M tokens / Completion Output 2.8M tokens]</p>
        </div>
      </Card>
    </div>
  );
};

export default AiUsage;
