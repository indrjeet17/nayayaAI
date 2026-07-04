import React from 'react';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { FiTrendingUp, FiCreditCard } from 'react-icons/fi';

export const Payments = () => {
  const transactions = [
    { client: 'Rohan Deshmukh', type: 'Consultation Fee', amount: '₹2,500', date: '2026-07-02', status: 'Completed' },
    { client: 'Suman Sen', type: 'Document Review', amount: '₹3,000', date: '2026-06-29', status: 'Completed' },
    { client: 'Preeti Sharma', type: 'Retainer Deposit', amount: '₹15,000', date: '2026-06-15', status: 'Escrow Lock' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Financial Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Escrow Balance</p>
            <h4 className="text-2xl font-extrabold mt-1">₹15,000</h4>
          </div>
          <div className="h-11 w-11 bg-amber-950 text-amber-400 rounded-xl flex items-center justify-center">
            <FiCreditCard className="h-5 w-5" />
          </div>
        </Card>

        <Card className="bg-slate-900 border border-slate-800 text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Withdrawn Revenue</p>
            <h4 className="text-2xl font-extrabold mt-1">₹30,200</h4>
          </div>
          <div className="h-11 w-11 bg-emerald-950 text-emerald-400 rounded-xl flex items-center justify-center">
            <FiTrendingUp className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900 border border-slate-800 text-white p-5">
        <CardHeader className="mb-4">
          <CardTitle className="text-sm font-bold uppercase tracking-wider">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase pb-3">
                <th className="pb-3 pl-2">Client</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {transactions.map((t, idx) => (
                <tr key={idx} className="hover:bg-slate-850/30">
                  <td className="py-3 font-semibold pl-2">{t.client}</td>
                  <td className="py-3 text-slate-450">{t.type}</td>
                  <td className="py-3 font-bold text-indigo-400">{t.amount}</td>
                  <td className="py-3 text-right pr-2">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      t.status === 'Completed' ? 'bg-green-950 text-green-400' : 'bg-amber-950 text-amber-400'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Payments;
