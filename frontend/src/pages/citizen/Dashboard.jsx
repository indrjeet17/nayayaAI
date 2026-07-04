import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { 
  FiMessageSquare, FiFileText, FiCamera, FiBookOpen, 
  FiCalendar, FiActivity, FiArrowRight, FiPlusCircle, FiCheck, FiShield, FiAlertTriangle 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import * as mockDb from '../../utils/mockData';

export const CitizenDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleQuickAction = (path, actionName) => {
    showToast(`Navigating to ${actionName}`, 'info');
    navigate(path);
  };

  const statCards = [
    { title: 'AI Conversations', value: mockDb.mockDashboardStats.activeChats, icon: FiMessageSquare, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50' },
    { title: 'Documents Generated', value: mockDb.mockDashboardStats.generatedDocs, icon: FiFileText, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/50' },
    { title: 'OCR Scan Files', value: mockDb.mockDashboardStats.scannedDocs, icon: FiCamera, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50' },
    { title: 'Appointments', value: mockDb.mockDashboardStats.pendingConsultations, icon: FiCalendar, color: 'text-blue-700 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50' },
  ];

  const citizenComplaints = [
    { id: 'CMP-004', subject: 'Property Rent Dispute', status: 'In Review', date: 'Yesterday' },
    { id: 'CMP-002', subject: 'Cyber Financial Fraud', status: 'Notice Sent', date: '3 days ago' },
  ];

  return (
    <div className="space-y-8 select-none">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-blue-500/10 via-sky-500/5 to-white dark:from-blue-950/20 dark:to-slate-900 p-6 rounded-3xl border border-blue-200/50 dark:border-blue-900/40 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-blue-900 dark:text-blue-100 font-sans">
            Welcome Back, {user?.name || 'Citizen'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Need legal guidance? Access our friendly AI helpers or book a session with a legal practitioner.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => navigate('/citizen/chat')} icon={FiPlusCircle} className="bg-blue-600 hover:bg-blue-700 text-white border-none shadow-md shadow-blue-500/20">
            New Consultation
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} hoverEffect className="p-5 flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{stat.title}</p>
                <h4 className="text-2xl font-extrabold text-blue-900 dark:text-blue-100 mt-1 font-sans">{stat.value}</h4>
              </div>
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Actions */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader className="mb-4">
              <CardTitle className="text-sm font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wider">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button
                  onClick={() => handleQuickAction('/citizen/chat', 'AI Legal Chat')}
                  className="flex flex-col items-center p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/20 hover:border-blue-400 hover:scale-[1.02] transition-all text-center"
                >
                  <FiMessageSquare className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Ask AI</span>
                </button>

                <button
                  onClick={() => handleQuickAction('/citizen/documents', 'Smart Document Generator')}
                  className="flex flex-col items-center p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/20 hover:border-blue-400 hover:scale-[1.02] transition-all text-center"
                >
                  <FiFileText className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Draft Document</span>
                </button>

                <button
                  onClick={() => handleQuickAction('/citizen/scanner', 'OCR Contract Scanner')}
                  className="flex flex-col items-center p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/20 hover:border-blue-400 hover:scale-[1.02] transition-all text-center"
                >
                  <FiCamera className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-200">OCR Scanner</span>
                </button>

                <button
                  onClick={() => handleQuickAction('/citizen/rights', 'Legal Rights Library')}
                  className="flex flex-col items-center p-4 rounded-2xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/20 hover:border-blue-400 hover:scale-[1.02] transition-all text-center"
                >
                  <FiBookOpen className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Rights Library</span>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Documents */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader className="mb-4">
              <CardTitle className="text-base text-blue-900 dark:text-blue-100">Recent Generated Documents</CardTitle>
              <Link to="/citizen/documents" className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                View all <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-xxs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3 pl-2">Name</th>
                      <th className="pb-3">Type</th>
                      <th className="pb-3">Last Modified</th>
                      <th className="pb-3 text-right pr-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {mockDb.mockRecentDocuments.map((doc) => (
                      <tr key={doc.id} className="hover:bg-blue-50/20 dark:hover:bg-blue-950/5 transition-colors">
                        <td className="py-3 font-semibold text-slate-800 dark:text-white pl-2">
                          <Link to="/citizen/documents" className="hover:underline flex items-center gap-2">
                            <FiFileText className="h-4 w-4 text-blue-500" />
                            {doc.title}
                          </Link>
                        </td>
                        <td className="py-3 text-slate-500 dark:text-slate-400">{doc.type}</td>
                        <td className="py-3 text-slate-400">{doc.date}</td>
                        <td className="py-3 text-right pr-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            doc.status === 'Completed' ? 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-900/50' : 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50'
                          }`}>
                            {doc.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recent Chats */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader className="mb-4">
              <CardTitle className="text-base text-blue-900 dark:text-blue-100">Recent AI Conversations</CardTitle>
              <Link to="/citizen/chat" className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                Open Chat <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockDb.mockRecentActivities.filter(a => a.type === 'chat').map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50/10 dark:bg-blue-950/5 rounded-xl border border-blue-100/30 dark:border-blue-900/10 hover:border-blue-200/50 transition-all cursor-pointer" onClick={() => navigate('/citizen/chat')}>
                    <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/20 text-blue-500 flex items-center justify-center shrink-0">
                      <FiMessageSquare className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-800 dark:text-white truncate">
                        {activity.text}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side (1 Column) */}
        <div className="space-y-6">
          
          {/* Complaint Status */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-base text-blue-900 dark:text-blue-100">Complaint Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {citizenComplaints.map((c) => (
                <div key={c.id} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{c.subject}</h4>
                    <span className="text-[9px] text-slate-400 font-medium">{c.id} • {c.date}</span>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                    {c.status}
                  </span>
                </div>
              ))}
              <Button size="xs" onClick={() => navigate('/citizen/complaint')} className="w-full text-xs py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/50 hover:border-blue-300 dark:bg-blue-950/30 dark:hover:bg-blue-900/40 dark:text-blue-400 dark:border-blue-900/50">
                Track / File Complaint
              </Button>
            </CardContent>
          </Card>

          {/* Legal Tips */}
          <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-1.5">
                <FiShield className="h-4 w-4" /> Legal Tip of the Day
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs opacity-90">
              <p className="leading-relaxed font-sans">
                "Under the Consumer Protection Act, 2019, you have the right to seek redressal against unfair trade practices. Always demand a tax invoice for purchases to claim warranty/refund rights."
              </p>
              <div className="flex justify-between items-center pt-2 border-t border-white/20">
                <span className="text-[9px] font-medium tracking-wider uppercase opacity-60">Consumer Rights</span>
                <Link to="/citizen/rights" className="text-xxs font-bold hover:underline flex items-center gap-0.5 text-white">
                  Rights Library <FiArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming consultations */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-base text-blue-900 dark:text-blue-100">Advocate Consultations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockDb.mockUpcomingConsultations.map((c) => (
                <div key={c.id} className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={c.photo} alt={c.lawyerName} className="h-8 w-8 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{c.lawyerName}</h4>
                      <p className="text-[9px] text-slate-400 truncate">{c.specialization}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-750 font-medium">
                    <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-bold">
                      <FiCalendar className="h-3.5 w-3.5" />
                      {c.date} • {c.time}
                    </span>
                    <span className="text-green-600 dark:text-green-400 font-bold">{c.status}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default CitizenDashboard;
