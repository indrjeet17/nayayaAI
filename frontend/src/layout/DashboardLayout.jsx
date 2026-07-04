import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import CommandPalette from '../components/common/CommandPalette';
import ToastContainer from '../components/ui/Toast';
import Drawer from '../components/ui/Drawer';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useTheme } from '../context/ThemeContext';
import { 
  FiMenu, FiBell, FiUser, FiSearch, FiChevronDown, 
  FiSettings, FiLogOut, FiHelpCircle, FiCpu, FiMessageSquare 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const DashboardLayout = () => {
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
    if (path === '/dashboard') return 'Overview';
    if (path.includes('/chat')) return 'AI Legal Assistant';
    if (path.includes('/documents')) return 'Smart Document Builder';
    if (path.includes('/rights')) return 'Legal Rights Library';
    if (path.includes('/scanner')) return 'OCR Scanner';
    if (path.includes('/complaint')) return 'Complaint Assistant';
    if (path.includes('/lawyers')) return 'Lawyer Directory';
    if (path.includes('/nearby')) return 'Nearby Legal Centers';
    if (path.includes('/profile')) return 'Account Profile';
    if (path.includes('/settings')) return 'Settings';
    if (path.includes('/admin')) return 'Admin Panel';
    return 'NyayaAI Dashboard';
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex transition-colors duration-300 font-sans">
      {/* Global Command Palette */}
      <CommandPalette />

      {/* Global Toast Notifications */}
      <ToastContainer />

      {/* Sidebar Navigation */}
      <Sidebar 
        isMobileOpen={mobileSidebarOpen} 
        onCloseMobile={() => setMobileSidebarOpen(false)} 
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 min-h-screen">
        {/* Top Header Navbar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-4 lg:px-8 py-3.5 select-none transition-colors">
          {/* Left: Burger and Page Title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white font-sans">
              {getPageTitle()}
            </h1>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Quick Command Palette Help */}
            <button 
              onClick={() => {
                const event = new KeyboardEvent('keydown', { ctrlKey: true, key: 'k' });
                window.dispatchEvent(event);
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Search</span>
              <kbd className="font-mono bg-slate-100 dark:bg-slate-700/60 px-1 rounded text-[10px]">Ctrl+K</kbd>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setNotifDrawerOpen(true)}
              className="relative p-2 rounded-xl text-slate-550 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
            >
              <FiBell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              >
                <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-sm">
                  {user?.name ? user.name.charAt(0) : 'U'}
                </div>
                <FiChevronDown className={`h-4 w-4 text-slate-400 hidden sm:block transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <>
                    {/* Click-out overlay */}
                    <div 
                      onClick={() => setProfileDropdownOpen(false)} 
                      className="fixed inset-0 z-30" 
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-850 p-2 shadow-2xl border border-slate-200/80 dark:border-slate-800/80 z-40"
                    >
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/60 mb-1.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{user?.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/dashboard/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <FiUser className="h-4 w-4 text-slate-400" />
                        <span>Profile Account</span>
                      </Link>
                      <Link
                        to="/dashboard/settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <FiSettings className="h-4 w-4 text-slate-400" />
                        <span>Settings</span>
                      </Link>
                      <div className="border-t border-slate-100 dark:border-slate-800/60 my-1.5" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-left"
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

        {/* Dynamic Page Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Slide-out Notification Drawer */}
      <Drawer
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        title="Notifications"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850">
            <span className="text-xs text-slate-400 font-medium">{unreadCount} Unread Alerts</span>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs text-primary font-semibold hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>
          {notifications.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-850 space-y-0.5">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  onClick={() => markAsRead(notif.id)}
                  className={`py-3.5 flex gap-3 cursor-pointer group transition-colors ${!notif.read ? 'bg-slate-50/50 dark:bg-slate-850/20 px-2 rounded-xl' : ''}`}
                >
                  <div className={`h-2 w-2 rounded-full mt-2 shrink-0 ${
                    notif.type === 'success' ? 'bg-green-500' :
                    notif.type === 'info' ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'
                  } ${!notif.read ? 'opacity-100' : 'opacity-30'}`} />
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-semibold text-slate-900 dark:text-white ${!notif.read ? 'font-bold' : 'font-normal'}`}>
                      {notif.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {notif.description}
                    </p>
                    <span className="text-[10px] text-slate-400 mt-1.5 block font-medium">
                      {notif.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              No notifications yet.
            </div>
          )}
        </div>
      </Drawer>

      {/* Floating AI Assistant Trigger Button (Linear style) */}
      <Link
        to="/dashboard/chat"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 hover:opacity-95 transition-all group ring-4 ring-primary/10"
        title="Ask NyayaAI Assistant"
      >
        <FiMessageSquare className="h-6 w-6 group-hover:rotate-6 transition-transform" />
      </Link>
    </div>
  );
};

export default DashboardLayout;
