import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  FiHome, FiMessageSquare, FiFileText, FiBookOpen, FiCamera, 
  FiFilePlus, FiUsers, FiMapPin, FiUser, FiSettings, FiLogOut, 
  FiCpu, FiSun, FiMoon, FiShield
} from 'react-icons/fi';

export const Sidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: FiHome, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'AI Legal Chat', path: '/dashboard/chat', icon: FiMessageSquare, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'Smart Generator', path: '/dashboard/documents', icon: FiFileText, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'Rights Library', path: '/dashboard/rights', icon: FiBookOpen, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'OCR Scanner', path: '/dashboard/scanner', icon: FiCamera, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'Complaint Assistant', path: '/dashboard/complaint', icon: FiFilePlus, roles: ['citizen', 'admin'] },
    { label: 'Consultations', path: '/dashboard/lawyers', icon: FiUsers, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'Nearby Services', path: '/dashboard/nearby', icon: FiMapPin, roles: ['citizen', 'admin'] },
    { label: 'Admin Panel', path: '/dashboard/admin', icon: FiShield, roles: ['admin'] },
    { label: 'My Profile', path: '/dashboard/profile', icon: FiUser, roles: ['citizen', 'lawyer', 'admin'] },
    { label: 'Settings', path: '/dashboard/settings', icon: FiSettings, roles: ['citizen', 'lawyer', 'admin'] },
  ];

  const filteredItems = navItems.filter((item) => item.roles.includes(user?.role));

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]'
        : 'text-slate-650 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-950 dark:hover:text-white'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 px-4 py-6 transition-colors">
      {/* Brand Header */}
      <div className="flex items-center gap-2 px-3 mb-8">
        <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md">
          Δ
        </span>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
          Nyaya<span className="text-gradient">AI</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {filteredItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={idx}
              to={item.path}
              onClick={onCloseMobile}
              end={item.path === '/dashboard'}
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
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <FiSun className="h-4 w-4 text-amber-500" /> : <FiMoon className="h-4 w-4 text-primary" />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
          <span className="text-xxs opacity-40 font-sans uppercase">Theme</span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800/40">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary/30 to-secondary/30 flex items-center justify-center font-semibold text-primary text-sm shrink-0">
            {user?.name ? user.name.charAt(0) : 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate font-sans">
              {user?.name || 'User'}
            </h4>
            <p className="text-[10px] text-slate-400 font-medium capitalize truncate">
              {user?.role || 'Citizen'}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 hover:text-red-600 transition-colors"
        >
          <FiLogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className="hidden lg:block w-64 h-screen fixed left-0 top-0 z-30 shrink-0 select-none">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (visible on trigger) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            onClick={onCloseMobile}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />
          {/* Drawer content */}
          <div className="relative w-64 max-w-xs h-full animate-slide-in">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
