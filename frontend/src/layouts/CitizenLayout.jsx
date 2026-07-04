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
  FiSettings, FiLogOut, FiHome, FiMessageSquare, FiFileText, 
  FiFilePlus, FiBookOpen, FiCamera, FiMapPin, FiUsers, 
  FiCalendar, FiClock, FiFolder, FiBookmark, FiSun, FiMoon
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const CitizenLayout = () => {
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
    if (path.includes('/citizen/dashboard')) return 'Citizen Hub';
    if (path.includes('/citizen/chat')) return 'AI Legal Chat Assistant';
    if (path.includes('/citizen/documents')) return 'Smart Document Generator';
    if (path.includes('/citizen/complaint')) return 'Guided Complaint Assistant';
    if (path.includes('/citizen/rights')) return 'Citizen Rights Library';
    if (path.includes('/citizen/scanner')) return 'OCR Document Scanner';
    if (path.includes('/citizen/nearby')) return 'Nearby Legal Facilities';
    if (path.includes('/citizen/lawyers')) return 'Verified Advocates Directory';
    if (path.includes('/citizen/profile')) return 'Citizen Account';
    if (path.includes('/citizen/settings')) return 'System Settings';
    return 'NyayaAI Citizen Workspace';
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/citizen/dashboard', icon: FiHome },
    { label: 'AI Legal Chat', path: '/citizen/chat', icon: FiMessageSquare },
    { label: 'Generate Documents', path: '/citizen/documents', icon: FiFileText },
    { label: 'Complaint Assistant', path: '/citizen/complaint', icon: FiFilePlus },
    { label: 'Rights Library', path: '/citizen/rights', icon: FiBookOpen },
    { label: 'Document Scanner', path: '/citizen/scanner', icon: FiCamera },
    { label: 'Nearby Courts', path: '/citizen/nearby?type=court', icon: FiMapPin },
    { label: 'Nearby Police Stations', path: '/citizen/nearby?type=police', icon: FiMapPin },
    { label: 'Nearby Legal Aid', path: '/citizen/nearby?type=center', icon: FiMapPin },
    { label: 'Book Lawyer', path: '/citizen/lawyers', icon: FiUsers },
    { label: 'Appointments', path: '/citizen/dashboard', icon: FiCalendar, state: 'appointments' },
    { label: 'Chat History', path: '/citizen/chat', icon: FiClock },
    { label: 'Saved Documents', path: '/citizen/documents', icon: FiFolder },
    { label: 'Bookmarks', path: '/citizen/rights', icon: FiBookmark },
    { label: 'Settings', path: '/citizen/settings', icon: FiSettings },
    { label: 'Profile', path: '/citizen/profile', icon: FiUser },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-[1.02]'
        : 'text-slate-650 dark:text-slate-350 hover:bg-blue-50 dark:hover:bg-blue-950/20 hover:text-blue-600 dark:hover:text-blue-400'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200/60 dark:border-slate-800/60 px-4 py-6 transition-colors">
      {/* Brand Header */}
      <div className="flex items-center gap-2 px-3 mb-6">
        <span className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
          Δ
        </span>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
          Nyaya<span className="text-blue-600">AI</span>
          <span className="text-[10px] uppercase ml-1.5 px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-extrabold tracking-wider align-middle">Citizen</span>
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
              onClick={() => {
                setMobileSidebarOpen(false);
                if (item.state === 'appointments') {
                  setTimeout(() => {
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                  }, 150);
                }
              }}
              end={item.path === '/citizen/dashboard'}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Area */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-4 space-y-3">
        {/* Quick theme toggler */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <FiSun className="h-4 w-4 text-amber-500" /> : <FiMoon className="h-4 w-4 text-blue-600" />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 px-3 py-2 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/30 dark:border-blue-900/10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-sm shrink-0">
            {user?.name ? user.name.charAt(0) : 'C'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate font-sans">
              {user?.name || 'Citizen User'}
            </h4>
            <p className="text-[9px] text-blue-600 dark:text-blue-400 font-extrabold uppercase">
              Citizen Client
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
        >
          <FiLogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex transition-colors duration-300 font-sans">
      <CommandPalette />
      <ToastContainer />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-screen fixed left-0 top-0 z-30 shrink-0 select-none">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div onClick={() => setMobileSidebarOpen(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="relative w-64 max-w-xs h-full animate-slide-in">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 min-h-screen">
        {/* Navbar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-4 lg:px-8 py-3.5 select-none transition-colors">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-550 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-blue-900 dark:text-blue-100 font-sans">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Help */}
            <button 
              onClick={() => {
                const event = new KeyboardEvent('keydown', { ctrlKey: true, key: 'k' });
                window.dispatchEvent(event);
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Search Actions</span>
              <kbd className="font-mono bg-slate-100 dark:bg-slate-700/60 px-1 rounded text-[10px]">Ctrl+K</kbd>
            </button>

            {/* Notifications */}
            <button
              onClick={() => setNotifDrawerOpen(true)}
              className="relative p-2 rounded-xl text-slate-550 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <FiBell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-sm">
                  {user?.name ? user.name.charAt(0) : 'C'}
                </div>
                <FiChevronDown className={`h-4 w-4 text-slate-400 hidden sm:block transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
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
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-850 p-2 shadow-2xl border border-slate-200/80 dark:border-slate-800/80 z-40"
                    >
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/60 mb-1.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{user?.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/citizen/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <FiUser className="h-4 w-4 text-slate-400" />
                        <span>Profile Account</span>
                      </Link>
                      <Link
                        to="/citizen/settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <FiSettings className="h-4 w-4 text-slate-400" />
                        <span>Settings</span>
                      </Link>
                      <div className="border-t border-slate-100 dark:border-slate-800/60 my-1.5" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 text-left"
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
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-blue-50/20 dark:bg-slate-950">
          <Outlet />
        </main>
      </div>

      {/* Notifications Drawer */}
      <Drawer
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        title="Notifications"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850">
            <span className="text-xs text-slate-450 font-bold">{unreadCount} Unread Notifications</span>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs text-blue-600 font-bold hover:underline"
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
                  className={`py-3.5 flex gap-3 cursor-pointer group transition-colors ${!notif.read ? 'bg-blue-50/30 dark:bg-blue-950/10 px-2 rounded-xl' : ''}`}
                >
                  <div className={`h-2 w-2 rounded-full mt-2 shrink-0 ${
                    notif.type === 'success' ? 'bg-green-500' :
                    notif.type === 'info' ? 'bg-blue-500' : 'bg-slate-350'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-850 dark:text-white">
                      {notif.title}
                    </h4>
                    <p className="text-xxs text-slate-500 dark:text-slate-400 mt-1 leading-normal font-sans">
                      {notif.description}
                    </p>
                    <span className="text-[9px] text-slate-400 mt-1 block">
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
    </div>
  );
};

export default CitizenLayout;
