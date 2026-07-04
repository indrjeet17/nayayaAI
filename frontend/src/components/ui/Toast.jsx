import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';

export const Toast = ({ id, message, type, onClose }) => {
  const styles = {
    info: {
      bg: 'bg-white dark:bg-slate-800 border-blue-500/30',
      text: 'text-slate-800 dark:text-slate-200',
      icon: FiInfo,
      iconColor: 'text-blue-500',
    },
    success: {
      bg: 'bg-white dark:bg-slate-800 border-green-500/30',
      text: 'text-slate-800 dark:text-slate-200',
      icon: FiCheckCircle,
      iconColor: 'text-green-500',
    },
    warning: {
      bg: 'bg-white dark:bg-slate-800 border-amber-500/30',
      text: 'text-slate-800 dark:text-slate-200',
      icon: FiAlertTriangle,
      iconColor: 'text-amber-500',
    },
    danger: {
      bg: 'bg-white dark:bg-slate-800 border-red-500/30',
      text: 'text-slate-800 dark:text-slate-200',
      icon: FiAlertCircle,
      iconColor: 'text-red-500',
    },
  };

  const config = styles[type] || styles.info;
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } }}
      className={`flex items-center gap-3 p-4 rounded-xl border shadow-xl ${config.bg} max-w-sm w-full`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${config.iconColor}`} />
      <p className={`text-sm font-medium flex-1 ${config.text}`}>{message}</p>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
      >
        <FiX className="h-4 w-4" />
      </button>
    </motion.div>
  );
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useNotification();

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast
              id={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
