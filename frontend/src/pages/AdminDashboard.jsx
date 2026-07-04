import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { 
  FiShield, FiUsers, FiBriefcase, FiBarChart2, 
  FiTrash2, FiCheck, FiX, FiAlertCircle 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import * as mockDb from '../utils/mockData';

export const AdminDashboard = () => {
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState('analytics');
  const [users, setUsers] = useState([
    { id: 1, name: 'Aarav Patel', email: 'aarav@citizen.com', role: 'Citizen', date: '2026-06-28', status: 'Active' },
    { id: 2, name: 'Meera Deshmukh', email: 'meera@citizen.com', role: 'Citizen', date: '2026-06-25', status: 'Active' },
    { id: 3, name: 'John Doe', email: 'john@unknown.com', role: 'Citizen', date: '2026-06-12', status: 'Blocked' },
  ]);

  const [lawyerApplications, setLawyerApplications] = useState([
    { id: 101, name: 'Adv. Harpreet Singh', specialty: 'Labour Disputes', exp: '15 Yrs', status: 'Pending Review' },
    { id: 102, name: 'Adv. Preeti Sen', specialty: 'Criminal Defense', exp: '8 Yrs', status: 'Pending Review' },
  ]);

  const tabList = [
    { id: 'analytics', label: 'Analytics Insights' },
    { id: 'users', label: 'Manage Platform Users' },
    { id: 'lawyers', label: 'Vetting Applications' },
  ];

  const handleBlockUser = (id, name, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u))
    );
    showToast(`User ${name} is now ${nextStatus}`, 'success');
  };

  const handleApproveLawyer = (id, name, action) => {
    if (action === 'approve') {
      showToast(`Advocate application for ${name} APPROVED`, 'success');
    } else {
      showToast(`Advocate application for ${name} REJECTED`, 'warning');
    }
    setLawyerApplications((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <div className="space-y-6 select-none max-w-5xl mx-auto">
      
      {/* Tab controls */}
      <Tabs 
        tabs={tabList} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
        variant="pill" 
      />

      {/* Tab panes */}
      <div className="min-h-[350px]">
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* KPI grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 bg-slate-900 text-white border-slate-800">
                <p className="text-[9px] text-slate-400 font-bold uppercase">Total Users</p>
                <h4 className="text-xl font-extrabold mt-1">{mockDb.mockAdminStats.totalUsers}</h4>
              </Card>
              <Card className="p-4 bg-slate-900 text-white border-slate-800">
                <p className="text-[9px] text-slate-400 font-bold uppercase">Verified Advocates</p>
                <h4 className="text-xl font-extrabold mt-1">{mockDb.mockAdminStats.totalLawyers}</h4>
              </Card>
              <Card className="p-4 bg-slate-900 text-white border-slate-800">
                <p className="text-[9px] text-slate-400 font-bold uppercase">Compiled Documents</p>
                <h4 className="text-xl font-extrabold mt-1">{mockDb.mockAdminStats.totalDocuments}</h4>
              </Card>
              <Card className="p-4 bg-slate-900 text-white border-slate-800">
                <p className="text-[9px] text-slate-400 font-bold uppercase">Total AI Conversations</p>
                <h4 className="text-xl font-extrabold mt-1">{mockDb.mockAdminStats.totalQueries}</h4>
              </Card>
            </div>

            {/* Custom visual bar charts placeholder */}
            <Card>
              <CardHeader className="mb-4">
                <CardTitle className="text-base flex items-center gap-2">
                  <FiBarChart2 className="h-4.5 w-4.5 text-primary" />
                  Monthly Registration Inflow (Mockup Visuals)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Visual Chart Bars */}
                <div className="h-48 flex items-end gap-3 sm:gap-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                  {mockDb.mockAdminStats.registrationTrend.map((data, idx) => {
                    const percentage = (data.users / 1500) * 100;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        {/* Hover value indicator */}
                        <span className="text-[9px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          {data.users}
                        </span>
                        {/* Bar */}
                        <div 
                          className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500"
                          style={{ height: `${percentage}%` }}
                        />
                        {/* Month name */}
                        <span className="text-[9px] text-slate-400 font-bold font-sans mt-1">
                          {data.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* User list */}
        {activeTab === 'users' && (
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Registered Platform Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 font-bold text-slate-450 uppercase pl-2">
                      <th className="pb-3 pl-2">Username</th>
                      <th className="pb-3">Email Address</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Registered</th>
                      <th className="pb-3 text-right pr-2">Action Guard</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/10">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white pl-2">{u.name}</td>
                        <td className="py-3 text-slate-500">{u.email}</td>
                        <td className="py-3 font-medium text-slate-650 dark:text-slate-350">{u.role}</td>
                        <td className="py-3 text-slate-400">{u.date}</td>
                        <td className="py-3 text-right pr-2">
                          <Button
                            size="sm"
                            variant={u.status === 'Active' ? 'outline' : 'success'}
                            onClick={() => handleBlockUser(u.id, u.name, u.status)}
                          >
                            {u.status === 'Active' ? 'Block User' : 'Unblock'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lawyer applications */}
        {activeTab === 'lawyers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lawyerApplications.length > 0 ? (
              lawyerApplications.map((app) => (
                <Card key={app.id} className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-sm text-slate-950 dark:text-white">{app.name}</h4>
                      <span className="text-[9px] font-bold bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20">{app.status}</span>
                    </div>
                    <p className="text-xs text-primary font-semibold">{app.specialty} • {app.exp} Exp</p>
                    <p className="text-[10px] text-slate-500 mt-2 font-sans leading-relaxed">
                      Bar license certificates and identity proofs have been scanned by OCR and are ready for admin manual verification checks.
                    </p>
                  </div>
                  
                  <div className="flex gap-2 pt-5 border-t border-slate-100 dark:border-slate-850 mt-5">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleApproveLawyer(app.id, app.name, 'reject')}
                      icon={FiX}
                      className="flex-1 text-red-500"
                    >
                      Reject
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => handleApproveLawyer(app.id, app.name, 'approve')}
                      icon={FiCheck}
                      className="flex-1"
                    >
                      Approve Bar Code
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs md:col-span-2">
                No pending advocate application requests left to vet.
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;
