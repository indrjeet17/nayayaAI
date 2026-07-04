import React from 'react';
import { FiFolderOpen } from 'react-icons/fi';
import { Button } from './Button';

export const EmptyState = ({
  title = 'No records found',
  description = 'There is no data to show in this view right now.',
  icon: Icon = FiFolderOpen,
  actionText,
  onActionClick,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/30 dark:bg-slate-900/10 ${className}`}>
      <div className="h-12 w-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-200">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-450 mt-1 max-w-sm leading-relaxed">{description}</p>
      {actionText && onActionClick && (
        <Button
          variant="outline"
          size="sm"
          onClick={onActionClick}
          className="mt-4"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
