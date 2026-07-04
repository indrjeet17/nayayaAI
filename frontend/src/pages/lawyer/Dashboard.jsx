import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { 
  FiCalendar, FiMessageSquare, FiTrendingUp, FiStar, FiFileText, 
  FiCheckCircle, FiXCircle, FiEdit3, FiFilePlus, FiUser, FiArrowRight, FiClock 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const LawyerDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  // Mock Lawyer Stats
  const [revenue, setRevenue] = useState('₹45,200');
  const [rating, setRating] = useState('4.9/5.0');
  const [pendingReviewsCount, setPendingReviewsCount] = useState(3);
  const [clientMessagesCount, setClientMessagesCount] = useState(5);

  const stats = [
    { title: "Today's Appointments", value: '4', icon: FiCalendar, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/20' },
    { title: 'Pending Reviews', value: pendingReviewsCount, icon: FiFileText, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
    { title: 'Client Messages', value: clientMessagesCount, icon: FiMessageSquare, color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/20' },
    { title: 'Monthly Revenue', value: revenue, icon: FiTrendingUp, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' },
  ];

  const clientRequests = [
    { id: 'REQ-101', clientName: 'Rohan Deshmukh', type: 'Property Encroachment Notice Review', status: 'Pending Review', urgency: 'High' },
    { id: 'REQ-102', clientName: 'Suman Sen', type: 'Rental Contract Audit', status: 'In Progress', urgency: 'Medium' },
    { id: 'REQ-103', clientName: 'Preeti Sharma', type: 'Maternity Benefit Dispute Draft', status: 'Pending Review', urgency: 'Low' },
  ];

  const appointments = [
    { client: 'Vikram Malhotra', time: '10:30 AM', status: 'Scheduled', type: 'Video Consult' },
    { client: 'Ananya Roy', time: '2:15 PM', status: 'Scheduled', type: 'Phone Consult' },
    { client: 'Amit Singhal', time: '4:00 PM', status: 'Scheduled', type: 'In-person Consult' },
  ];

  const recentReviews = [
    { reviewer: 'Neha G.', rating: 5, comment: 'Adv. Rohan provided clear insights on family heritage laws. Highly recommended!', date: '3 days ago' },
    { reviewer: 'Vijay K.', rating: 5, comment: 'Draft was reviewed quickly. The legal notice got a positive outcome.', date: '1 week ago' },
  ];

  const handleAction = (actionName) => {
    showToast(`Quick action triggered: ${actionName}`, 'success');
  };

  const handleReviewAction = (id, status) => {
    showToast(`Document ${id} ${status}`, status === 'Approved' ? 'success' : 'danger');
    setPendingReviewsCount(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* Lawyer Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 rounded-3xl border border-slate-700 shadow-xl text-white">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-sans">
            Welcome, {user?.name || 'Advocate'}
          </h2>
          <p className="text-xs text-slate-350 mt-1">
            NyayaAI Professional Hub: review drafts, manage appointments, and connect with clients.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => handleAction('Manage Calendar')} icon={FiCalendar} className="bg-indigo-600 hover:bg-indigo-700 text-white border-none shadow-md">
            View Schedule
          </Button>
        </div>
      </div>

      {/* Grid of Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} hoverEffect className="p-5 flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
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
        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider pl-1">Advocate Workstation</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => handleAction('Approve AI Documents')}
            className="flex flex-col items-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500 hover:scale-[1.02] transition-all text-center"
          >
            <FiCheckCircle className="h-6 w-6 text-indigo-500 mb-2" />
            <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Approve AI Doc</span>
          </button>

          <button
            onClick={() => handleAction('Reject Documents')}
            className="flex flex-col items-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500 hover:scale-[1.02] transition-all text-center"
          >
            <FiXCircle className="h-6 w-6 text-red-500 mb-2" />
            <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Reject Documents</span>
          </button>

          <button
            onClick={() => handleAction('Suggest Edits')}
            className="flex flex-col items-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500 hover:scale-[1.02] transition-all text-center"
          >
            <FiEdit3 className="h-6 w-6 text-amber-500 mb-2" />
            <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Suggest Edits</span>
          </button>

          <button
            onClick={() => handleAction('Generate Legal Notice')}
            className="flex flex-col items-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500 hover:scale-[1.02] transition-all text-center"
          >
            <FiFilePlus className="h-6 w-6 text-teal-500 mb-2" />
            <span className="text-xs font-bold text-slate-850 dark:text-slate-200">Legal Notice</span>
          </button>
        </div>
      </div>

      {/* Main Grid Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Document Reviews */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader className="mb-4">
              <CardTitle className="text-base text-slate-900 dark:text-white">Pending Client Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-xxs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3 pl-2">Client</th>
                      <th className="pb-3">Request Type</th>
                      <th className="pb-3">Urgency</th>
                      <th className="pb-3 text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {clientRequests.map((req) => (
                      <tr key={req.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-800 dark:text-white pl-2 flex items-center gap-2">
                          <FiUser className="h-4 w-4 text-indigo-400 shrink-0" />
                          {req.clientName}
                        </td>
                        <td className="py-3 text-slate-500 dark:text-slate-400">{req.type}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            req.urgency === 'High' ? 'bg-red-50 text-red-750 dark:bg-red-950/20 dark:text-red-300' :
                            req.urgency === 'Medium' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20' : 'bg-slate-50 text-slate-500'
                          }`}>
                            {req.urgency}
                          </span>
                        </td>
                        <td className="py-3 text-right pr-2 space-x-1.5 whitespace-nowrap">
                          <button 
                            onClick={() => handleReviewAction(req.id, 'Approved')}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg font-bold text-[10px] transition-colors"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleReviewAction(req.id, 'Rejected')}
                            className="px-2.5 py-1 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 text-red-655 dark:text-red-400 rounded-lg font-bold text-[10px] transition-colors"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Messages & Chat Activity */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader className="mb-4">
              <CardTitle className="text-base text-slate-900 dark:text-white">Active Client Chats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3.5 p-3 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/20">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center shrink-0">
                    <FiMessageSquare className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">Preeti Sharma</h4>
                      <span className="text-[10px] text-slate-450 font-medium">10 mins ago</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">"Hello Advocate, I have uploaded the updated maternity policy from the employee handbook."</p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center shrink-0">
                    <FiMessageSquare className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">Rohan Deshmukh</h4>
                      <span className="text-[10px] text-slate-450 font-medium">1 hour ago</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">"Thanks for checking the property papers. I will share the registry today."</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side (1 Column) */}
        <div className="space-y-6">
          {/* Today's Appointments */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-base text-slate-900 dark:text-white">Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {appointments.map((ap, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-850 dark:text-white truncate">{ap.client}</h4>
                    <span className="text-[9px] text-slate-450 font-medium">{ap.type} • {ap.time}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full">
                    <FiClock className="h-3 w-3" /> {ap.time}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Client Reviews */}
          <Card className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-base text-slate-900 dark:text-white">Recent Client Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentReviews.map((rev, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800 dark:text-white">{rev.reviewer}</span>
                    <div className="flex items-center text-amber-500 gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <FiStar key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-450 font-sans italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                  <span className="text-[9px] text-slate-400 block pt-1">{rev.date}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default LawyerDashboard;
