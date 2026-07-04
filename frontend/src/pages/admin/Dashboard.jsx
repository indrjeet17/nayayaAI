import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { 
  FiUsers, FiShield, FiAlertOctagon, FiFileText, FiCpu, 
  FiDollarSign, FiHardDrive, FiActivity, FiClock, FiCheck, FiX 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  // Mock Admin States
  const [totalUsers, setTotalUsers] = useState(1284);
  const [verifiedLawyers, setVerifiedLawyers] = useState(142);
  const [pendingVerifications, setPendingVerifications] = useState([
    { id: 'LWY-902', name: 'Adv. Sameer Sen', specialization: 'Criminal & Bail petitions', exp: '10 Yrs' },
    { id: 'LWY-905', name: 'Adv. Priya Rao', specialization: 'Intellectual Property Rights', exp: '6 Yrs' }
  ]);
  const [aiRequests, setAiRequests] = useState(8490);
  const [docsGenerated, setDocsGenerated] = useState(4812);

  const stats = [
    { title: 'Total Registered Users', value: totalUsers, icon: FiUsers, color: 'text-violet-500 bg-violet-50 dark:bg-violet-950/20' },
    { title: 'Verified Lawyers', value: verifiedLawyers, icon: FiShield, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/20' },
    { title: 'Pending Lawyers', value: pendingVerifications.length, icon: FiAlertOctagon, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/20' },
    { title: 'AI Tokens / Daily requests', value: aiRequests, icon: FiCpu, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
  ];

  const handleVerify = (id, name, approve) => {
    if (approve) {
      showToast(`Verified & Approved account for ${name}`, 'success');
      setVerifiedLawyers(prev => prev + 1);
    } else {
      showToast(`Rejected verification for ${name}`, 'danger');
    }
    setPendingVerifications(prev => prev.filter(v => v.id !== id));
  };

  return (
    <div className="space-y-8 select-none dark">
      
      {/* Admin Premium Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 p-6 rounded-3xl border border-purple-900/40 shadow-2xl text-white">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-sans text-purple-200">
            Console Terminal: Admin Control
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            System status: Operational. Manage permissions, audit logs, and oversee lawyers verification queue.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => showToast('Rebuilding server static search indexes...', 'info')} className="bg-purple-800 hover:bg-purple-700 text-white border-none shadow-md">
            Trigger Index Rebuild
          </Button>
        </div>
      </div>

      {/* Grid of Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="p-5 flex items-center justify-between bg-slate-900/90 border border-slate-800 shadow-xl">
              <div>
                <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider">{stat.title}</p>
                <h4 className="text-2xl font-extrabold text-white mt-1 font-sans">{stat.value}</h4>
              </div>
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Grid Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Pending verification queue & system resources */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Pending Lawyers Approvals */}
          <Card className="bg-slate-900/95 border border-slate-800 text-white">
            <CardHeader className="mb-4">
              <CardTitle className="text-base text-purple-300">Lawyers Verification Queue</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingVerifications.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-xxs font-bold text-slate-450 uppercase tracking-wider">
                        <th className="pb-3 pl-2">Advocate Name</th>
                        <th className="pb-3">Specialization</th>
                        <th className="pb-3">Exp</th>
                        <th className="pb-3 text-right pr-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-xs">
                      {pendingVerifications.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-850/40 transition-colors">
                          <td className="py-3 font-semibold text-white pl-2">
                            {req.name}
                            <span className="block text-[10px] text-slate-500 font-normal">{req.id}</span>
                          </td>
                          <td className="py-3 text-slate-400">{req.specialization}</td>
                          <td className="py-3 text-slate-400">{req.exp}</td>
                          <td className="py-3 text-right pr-2 space-x-1.5 whitespace-nowrap">
                            <button 
                              onClick={() => handleVerify(req.id, req.name, true)}
                              className="px-2.5 py-1 bg-teal-950 text-teal-400 hover:bg-teal-900 rounded-lg font-bold text-[10px] transition-colors"
                            >
                              Approve Verification
                            </button>
                            <button 
                              onClick={() => handleVerify(req.id, req.name, false)}
                              className="px-2.5 py-1 bg-rose-950 text-rose-400 hover:bg-rose-900 rounded-lg font-bold text-[10px] transition-colors"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs font-medium">
                  Queue is clear. No pending advocate verifications.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Charts & Analytics Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-slate-900/95 border border-slate-800 text-white p-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">AI Requests Distribution</h4>
              <div className="h-40 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-center text-xs text-slate-500">
                <div className="text-center space-y-2">
                  <FiCpu className="h-7 w-7 text-purple-500 mx-auto" />
                  <p>[Interactive Chart: 75% NLP / 25% OCR Scanner]</p>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-900/95 border border-slate-800 text-white p-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Financial Performance</h4>
              <div className="h-40 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-center text-xs text-slate-500">
                <div className="text-center space-y-2">
                  <FiDollarSign className="h-7 w-7 text-teal-500 mx-auto" />
                  <p>[Interactive Chart: Revenue Placeholder +₹54.5k]</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Right Side: Storage & Timeline logs */}
        <div className="space-y-6">
          {/* Storage & Memory usage */}
          <Card className="bg-slate-900/95 border border-slate-800 text-white">
            <CardHeader>
              <CardTitle className="text-base text-purple-300">Disk & Space Allocation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-xs text-slate-450 mb-1.5 font-sans font-bold">
                  <span>Document Vault Storage</span>
                  <span>4.2 GB / 10 GB</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs text-slate-450 mb-1.5 font-sans font-bold">
                  <span>Daily API Usage Allowance</span>
                  <span>84.9% used</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '84.9%' }} />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-450 font-bold uppercase">
                <span className="flex items-center gap-1.5">
                  <FiHardDrive className="h-4 w-4 text-purple-400" /> System: Stable
                </span>
                <span className="text-teal-400">99.98% Uptime</span>
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="bg-slate-900/95 border border-slate-800 text-white">
            <CardHeader>
              <CardTitle className="text-base text-purple-300 flex items-center gap-2">
                <FiActivity className="h-4.5 w-4.5 text-purple-400" />
                Live System Audit Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 relative pl-3 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-850">
                <div className="relative flex gap-3 text-xs">
                  <span className="absolute left-[-2px] h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-purple-500" />
                  <div className="flex-1 pl-3">
                    <p className="text-slate-350 leading-relaxed font-sans font-medium">User logged out: citizen@test.com</p>
                    <span className="text-[10px] text-slate-500 block mt-0.5">3 mins ago</span>
                  </div>
                </div>

                <div className="relative flex gap-3 text-xs">
                  <span className="absolute left-[-2px] h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-emerald-500" />
                  <div className="flex-1 pl-3">
                    <p className="text-slate-350 leading-relaxed font-sans font-medium">New document generated: RTI Road Query</p>
                    <span className="text-[10px] text-slate-500 block mt-0.5">14 mins ago</span>
                  </div>
                </div>

                <div className="relative flex gap-3 text-xs">
                  <span className="absolute left-[-2px] h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-indigo-500" />
                  <div className="flex-1 pl-3">
                    <p className="text-slate-350 leading-relaxed font-sans font-medium">Cron: Clean expired tokens database</p>
                    <span className="text-[10px] text-slate-500 block mt-0.5">1 hour ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
