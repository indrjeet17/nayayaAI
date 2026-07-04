import React from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi';

export const Alert = ({
  type = 'info', // 'success' | 'error' | 'warning' | 'info'
  title,
  children,
  className = '',
}) => {
  const styles = {
    info: {
      container: 'bg-blue-50/80 border-blue-200 dark:bg-blue-950/20 dark:border-blue-900/50 text-blue-800 dark:text-blue-200',
      icon: FiInfo,
    },
    success: {
      container: 'bg-green-50/80 border-green-200 dark:bg-green-950/20 dark:border-green-900/50 text-green-800 dark:text-green-200',
      icon: FiCheckCircle,
    },
    warning: {
      container: 'bg-amber-50/80 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900/50 text-amber-800 dark:text-amber-200',
      icon: FiAlertTriangle,
    },
    error: {
      container: 'bg-red-50/80 border-red-200 dark:bg-red-950/20 dark:border-red-900/50 text-red-800 dark:text-red-205',
      icon: FiAlertCircle,
    },
  };

  const config = styles[type] || styles.info;
  const Icon = config.icon;

  return (
    <div className={`p-4 border rounded-xl flex gap-3 ${config.container} ${className}`} role="alert">
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div>
        {title && <h4 className="font-semibold text-sm mb-1">{title}</h4>}
        <div className="text-sm opacity-90 leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

export default Alert;
