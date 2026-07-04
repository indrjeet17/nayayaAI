import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { 
  FiMessageSquare, FiFileText, FiCamera, FiBookOpen, 
  FiCalendar, FiActivity, FiArrowRight, FiPlusCircle, FiCheck 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import * as mockDb from '../utils/mockData';

export const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleQuickAction = (path, actionName) => {
    showToast(`Navigating to ${actionName}`, 'info');
    navigate(path);
  };

  const statCards = [
    { title: 'AI Conversations', value: mockDb.mockDashboardStats.activeChats, icon: FiMessageSquare, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' },
    { title: 'Documents Generated', value: mockDb.mockDashboardStats.generatedDocs, icon: FiFileText, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/20' },
    { title: 'OCR Scan Files', value: mockDb.mockDashboardStats.scannedDocs, icon: FiCamera, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/20' },
    { title: 'Appointments', value: mockDb.mockDashboardStats.pendingConsultations, icon: FiCalendar, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
  ];

  return (
    <div className="space-y-8 select-none">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-primary/10 to-secondary/5 dark:from-primary/20 dark:to-secondary/10 p-6 rounded-3xl border border-primary/20">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
            Good day, {user?.name || 'Citizen'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            You are logged in as a <span className="capitalize font-bold text-primary">{user?.role}</span>. Here is your legal overview.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => navigate('/dashboard/chat')} icon={FiPlusCircle}>
            New Legal Consultation
          </Button>
        </div>
      </div>

      {/* Grid of Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} hoverEffect className="p-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{stat.title}</p>
                <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 font-sans">{stat.value}</h4>
              </div>
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions Panel */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider pl-1">Quick Legal Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => handleQuickAction('/dashboard/chat', 'AI Legal Chat')}
            className="flex flex-col items-center p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 hover:border-primary dark:hover:border-primary transition-all text-center hover:scale-[1.02] shadow-premium dark:shadow-premium-dark"
          >
            <FiMessageSquare className="h-6 w-6 text-blue-500 mb-2" />
            <span className="text-xs font-bold">Ask AI Assistant</span>
          </button>

          <button
            onClick={() => handleQuickAction('/dashboard/documents', 'Smart Document Generator')}
            className="flex flex-col items-center p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 hover:border-secondary dark:hover:border-secondary transition-all text-center hover:scale-[1.02] shadow-premium dark:shadow-premium-dark"
          >
            <FiFileText className="h-6 w-6 text-teal-500 mb-2" />
            <span className="text-xs font-bold">Draft Legal Forms</span>
          </button>

          <button
            onClick={() => handleQuickAction('/dashboard/scanner', 'OCR Contract Scanner')}
            className="flex flex-col items-center p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 hover:border-purple-500 dark:hover:border-purple-500 transition-all text-center hover:scale-[1.02] shadow-premium dark:shadow-premium-dark"
          >
            <FiCamera className="h-6 w-6 text-purple-500 mb-2" />
            <span className="text-xs font-bold">OCR Contract Scan</span>
          </button>

          <button
            onClick={() => handleQuickAction('/dashboard/rights', 'Legal Rights Library')}
            className="flex flex-col items-center p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 hover:border-amber-500 dark:hover:border-amber-500 transition-all text-center hover:scale-[1.02] shadow-premium dark:shadow-premium-dark"
          >
            <FiBookOpen className="h-6 w-6 text-amber-500 mb-2" />
            <span className="text-xs font-bold">Rights Library</span>
          </button>
        </div>
      </div>

      {/* Main Grid Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Documents & Chats (2 cols wide on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Documents Card */}
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Recent Legal Documents</CardTitle>
              <Link to="/dashboard/documents" className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                View all <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-750 text-xxs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3 pl-2">Name</th>
                      <th className="pb-3">Type</th>
                      <th className="pb-3">Last Modified</th>
                      <th className="pb-3 text-right pr-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-750 text-xs">
                    {mockDb.mockRecentDocuments.map((doc) => (
                      <tr key={doc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white pl-2">
                          <Link to="/dashboard/documents" className="hover:underline flex items-center gap-2">
                            <FiFileText className="h-4 w-4 text-slate-400" />
                            {doc.title}
                          </Link>
                        </td>
                        <td className="py-3 text-slate-500 dark:text-slate-450">{doc.type}</td>
                        <td className="py-3 text-slate-400">{doc.date}</td>
                        <td className="py-3 text-right pr-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            doc.status === 'Completed' ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300' : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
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

          {/* Recent Chat Consultations */}
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Recent AI Conversations</CardTitle>
              <Link to="/dashboard/chat" className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                Open Chat <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockDb.mockRecentActivities.filter(a => a.type === 'chat').map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50/50 dark:bg-slate-850/20 rounded-xl border border-slate-100 dark:border-slate-800/40 hover:border-primary/20 transition-all cursor-pointer" onClick={() => navigate('/dashboard/chat')}>
                    <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/20 text-blue-500 flex items-center justify-center shrink-0">
                      <FiMessageSquare className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-white truncate">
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

        {/* Right Col: Activities & Schedule (1 col wide) */}
        <div className="space-y-6">
          {/* Upcoming Consultations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Advocate Consultations</CardTitle>
              <Link to="/dashboard/lawyers" className="text-xs text-primary font-semibold hover:underline">
                Book
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockDb.mockUpcomingConsultations.map((c) => (
                <div key={c.id} className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800/40 space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={c.photo} alt={c.lawyerName} className="h-9 w-9 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{c.lawyerName}</h4>
                      <p className="text-[9px] text-slate-400 truncate">{c.specialization}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-750 font-medium">
                    <span className="flex items-center gap-1">
                      <FiCalendar className="h-3.5 w-3.5 text-primary" />
                      {c.date} at {c.time}
                    </span>
                    <span className="text-green-600 dark:text-green-400 font-bold">{c.status}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Activity Log Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FiActivity className="h-4.5 w-4.5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 relative pl-3 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-100 dark:before:bg-slate-750">
                {mockDb.mockRecentActivities.map((act) => (
                  <div key={act.id} className="relative flex gap-3 text-xs">
                    <span className="absolute left-[-2px] h-2.5 w-2.5 rounded-full bg-slate-355 border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700" />
                    <div className="flex-1 pl-3">
                      <p className="text-slate-650 dark:text-slate-350 leading-relaxed">{act.text}</p>
                      <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{act.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
