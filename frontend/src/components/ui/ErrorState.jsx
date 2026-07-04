import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import { Button } from './Button';

export const ErrorState = ({
  title = 'Something went wrong',
  description = 'An error occurred while loading this section. Please try again.',
  onRetry,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-red-100 dark:border-red-950/30 rounded-2xl bg-red-50/10 dark:bg-red-950/5 ${className}`}>
      <div className="h-12 w-12 rounded-xl bg-red-50 dark:bg-red-950/20 flex items-center justify-center text-red-500 mb-4">
        <FiAlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-red-900 dark:text-red-300">{title}</h3>
      <p className="text-xs text-red-750 dark:text-red-400 mt-1 max-w-sm leading-relaxed">{description}</p>
      {onRetry && (
        <Button
          variant="danger"
          size="sm"
          onClick={onRetry}
          className="mt-4"
        >
          Retry Connection
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
