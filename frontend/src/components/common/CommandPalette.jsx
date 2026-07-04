import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiHome, FiMessageSquare, FiFileText, FiBookOpen, FiUser, FiMoon, FiSun, FiLogOut, FiNavigation } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { logout, isAuthenticated } = useAuth();
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch('');
    }
  }, [isOpen]);

  const items = [
    { icon: FiHome, label: 'Go to Dashboard', shortcut: 'G D', action: () => navigate('/dashboard') },
    { icon: FiMessageSquare, label: 'AI Legal Chat', shortcut: 'G C', action: () => navigate('/dashboard/chat') },
    { icon: FiFileText, label: 'Smart Document Generator', shortcut: 'G S', action: () => navigate('/dashboard/documents') },
    { icon: FiBookOpen, label: 'Legal Rights Library', shortcut: 'G L', action: () => navigate('/dashboard/rights') },
    { icon: FiUser, label: 'View Profile', shortcut: 'G P', action: () => navigate('/dashboard/profile') },
    { icon: theme === 'dark' ? FiSun : FiMoon, label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, shortcut: 'T T', action: () => toggleTheme() },
    ...(isAuthenticated ? [{ icon: FiLogOut, label: 'Sign Out / Log Out', shortcut: 'Q Q', action: () => logout() }] : []),
  ];

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = (action) => {
    action();
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center p-4 pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm dark:bg-black/70"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center border-b border-slate-100 dark:border-slate-800 px-4 py-3.5">
              <FiSearch className="h-5 w-5 text-slate-400 mr-3" />
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 border-none outline-none focus:ring-0 text-sm font-sans"
              />
              <span className="text-xxs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 font-mono select-none">ESC</span>
            </div>

            {/* List Actions */}
            <div className="max-h-72 overflow-y-auto p-2">
              {filteredItems.length > 0 ? (
                <div className="space-y-0.5">
                  {filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAction(item.action)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors text-sm group"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
                          <span>{item.label}</span>
                        </div>
                        {item.shortcut && (
                          <kbd className="text-xxs font-mono bg-slate-50 dark:bg-slate-850 px-1.5 py-0.5 rounded text-slate-400 select-none">
                            {item.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                  <FiNavigation className="h-6 w-6 text-slate-350 dark:text-slate-500 mb-2 animate-bounce" />
                  <p className="text-xs text-slate-400">No commands found for "{search}"</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 px-4 py-2 bg-slate-50 dark:bg-slate-950/20 text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <span>↑↓</span> to navigate
                <kbd className="font-mono ml-2">↵</kbd> to select
              </span>
              <span>
                Shortcut: <kbd className="font-mono bg-slate-200 dark:bg-slate-800 px-1 rounded text-xxs">Ctrl+K</kbd>
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
