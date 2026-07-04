import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation, NavLink } from 'react-router-dom';
import CommandPalette from '../components/common/CommandPalette';
import ToastContainer from '../components/ui/Toast';
import Drawer from '../components/ui/Drawer';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useTheme } from '../context/ThemeContext';
import { 
  FiMenu, FiBell, FiUser, FiSearch, FiChevronDown, 
  FiSettings, FiLogOut, FiHome, FiUsers, FiShield, FiCheckSquare, 
  FiBook, FiFolder, FiAlertOctagon, FiCalendar, FiFileText, FiTrendingUp,
  FiCpu, FiActivity, FiSun, FiMoon
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const { toggleTheme, theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/admin/dashboard')) return 'Admin Control Console';
    if (path.includes('/admin/users')) return 'User Accounts Database';
    if (path.includes('/admin/lawyers')) return 'Lawyer Verification Board';
    if (path.includes('/admin/approvals')) return 'Approval Audits';
    if (path.includes('/admin/articles')) return 'Legal Articles Moderator';
    if (path.includes('/admin/templates')) return 'Global Templates Library';
    if (path.includes('/admin/complaints')) return 'Citizen Complaints Dashboard';
    if (path.includes('/admin/appointments')) return 'Platform Consultation Logs';
    if (path.includes('/admin/reports')) return 'Server Performance Reports';
    if (path.includes('/admin/analytics')) return 'Platform Activity Metrics';
    if (path.includes('/admin/ai-usage')) return 'AI LLM API Tokens Usage';
    if (path.includes('/admin/audit-logs')) return 'Live System Audit Log';
    if (path.includes('/admin/settings')) return 'Platform Configuration';
    return 'NyayaAI Admin Console';
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: FiHome },
    { label: 'Users', path: '/admin/users', icon: FiUsers },
    { label: 'Lawyers', path: '/admin/lawyers', icon: FiShield },
    { label: 'Approvals', path: '/admin/approvals', icon: FiCheckSquare },
    { label: 'Legal Articles', path: '/admin/articles', icon: FiBook },
    { label: 'Templates', path: '/admin/templates', icon: FiFolder },
    { label: 'Complaints', path: '/admin/complaints', icon: FiAlertOctagon },
    { label: 'Appointments', path: '/admin/appointments', icon: FiCalendar },
    { label: 'Reports', path: '/admin/reports', icon: FiFileText },
    { label: 'Analytics', path: '/admin/analytics', icon: FiTrendingUp },
    { label: 'AI Usage', path: '/admin/ai-usage', icon: FiCpu },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: FiActivity },
    { label: 'Settings', path: '/admin/settings', icon: FiSettings },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-purple-700 text-white shadow-lg shadow-purple-650/30 scale-[1.02]'
        : 'text-slate-400 hover:bg-slate-800 hover:text-purple-300'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-900 px-4 py-6 text-slate-300">
      {/* Brand Header */}
      <div className="flex items-center gap-2 px-3 mb-6">
        <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
          Δ
        </span>
        <span className="text-xl font-bold tracking-tight text-white font-sans">
          Nyaya<span className="text-purple-400">AI</span>
          <span className="text-[10px] uppercase ml-1.5 px-1.5 py-0.5 rounded bg-purple-950 text-purple-450 font-extrabold tracking-wider align-middle">Admin</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1 scrollbar-thin">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={idx}
              to={item.path}
              onClick={() => setMobileSidebarOpen(false)}
              end={item.path === '/admin/dashboard'}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Area */}
      <div className="border-t border-slate-900 pt-4 mt-4 space-y-3">
        {/* Quick theme toggler */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-905 transition-colors"
        >
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <FiSun className="h-4 w-4 text-amber-500" /> : <FiMoon className="h-4 w-4 text-purple-400" />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 px-3 py-2 bg-slate-900 rounded-2xl border border-slate-850">
          <div className="h-9 w-9 rounded-xl bg-purple-700 flex items-center justify-center font-bold text-white text-sm shrink-0">
            {user?.name ? user.name.charAt(0) : 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white truncate font-sans">
              {user?.name || 'Admin User'}
            </h4>
            <p className="text-[9px] text-purple-400 font-extrabold uppercase">
              Root Console
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/20 transition-colors"
        >
          <FiLogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      <CommandPalette />
      <ToastContainer />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-screen fixed left-0 top-0 z-30 shrink-0 select-none">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div onClick={() => setMobileSidebarOpen(false)} className="fixed inset-0 bg-slate-950/90 backdrop-blur-xs" />
          <div className="relative w-64 max-w-xs h-full animate-slide-in">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 min-h-screen">
        {/* Navbar */}
        <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 lg:px-8 py-3.5 select-none">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-450 hover:bg-slate-850"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-white font-sans">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setNotifDrawerOpen(true)}
              className="relative p-2 rounded-xl text-slate-450 hover:bg-slate-850"
            >
              <FiBell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-850 transition-colors"
              >
                <div className="h-8 w-8 rounded-lg bg-purple-700 flex items-center justify-center font-bold text-sm text-white shrink-0">
                  {user?.name ? user.name.charAt(0) : 'A'}
                </div>
                <FiChevronDown className={`h-4 w-4 text-slate-450 hidden sm:block transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <>
                    <div onClick={() => setProfileDropdownOpen(false)} className="fixed inset-0 z-30" />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 p-2 shadow-2xl border border-slate-800 z-40"
                    >
                      <div className="px-3 py-2 border-b border-slate-800 mb-1.5">
                        <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
                        <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/admin/settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
                      >
                        <FiSettings className="h-4 w-4 text-slate-500" />
                        <span>Console Settings</span>
                      </Link>
                      <div className="border-t border-slate-800 my-1.5" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/20 text-left"
                      >
                        <FiLogOut className="h-4 w-4" />
                        <span>Log Out</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Pane */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-950">
          <Outlet />
        </main>
      </div>

      {/* Notifications Drawer */}
      <Drawer
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        title="Server Incident Alerts"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs text-slate-450 font-bold">{unreadCount} Pending Server Events</span>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs text-purple-400 font-bold hover:underline"
              >
                Flush queue
              </button>
            )}
          </div>
          {notifications.length > 0 ? (
            <div className="divide-y divide-slate-800 space-y-0.5">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  onClick={() => markAsRead(notif.id)}
                  className={`py-3.5 flex gap-3 cursor-pointer group transition-colors ${!notif.read ? 'bg-slate-905 px-2 rounded-xl' : ''}`}
                >
                  <div className={`h-2 w-2 rounded-full mt-2 shrink-0 ${
                    notif.type === 'success' ? 'bg-emerald-500' : 'bg-purple-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white">
                      {notif.title}
                    </h4>
                    <p className="text-xxs text-slate-400 mt-1 leading-normal font-sans">
                      {notif.description}
                    </p>
                    <span className="text-[9px] text-slate-500 mt-1 block">
                      {notif.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              All logs normal.
            </div>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default AdminLayout;
