import React from 'react';
import { motion } from 'framer-motion';

export const Tabs = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pill', // 'pill' | 'underline'
  className = '',
}) => {
  return (
    <div className={`flex relative border-b border-slate-100 dark:border-slate-800/80 ${variant === 'pill' ? 'bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border-none' : ''} ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`relative flex-1 py-2 text-sm font-medium transition-colors focus:outline-none z-10 ${
              variant === 'underline' 
                ? `pb-3 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 ${isActive ? 'text-primary dark:text-primary' : ''}`
                : `rounded-lg text-center ${isActive ? 'text-slate-900 dark:text-slate-100' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`
            }`}
          >
            {tab.label}
            {isActive && variant === 'underline' && (
              <motion.div
                layoutId="activeUnderlineTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            {isActive && variant === 'pill' && (
              <motion.div
                layoutId="activePillTab"
                className="absolute inset-0 bg-white dark:bg-slate-850 rounded-lg shadow-sm border border-slate-200/20 -z-10"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
