import React from 'react';

export const Loader = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} animate-spin rounded-full border-t-primary border-r-transparent border-b-secondary border-l-transparent`}
        style={{ borderWidth: size === 'sm' ? '2px' : size === 'md' ? '3px' : '4px' }}
      />
    </div>
  );
};

export const ScreenLoader = () => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors">
    <Loader size="lg" />
    <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400 animate-pulse font-sans">
      Loading NyayaAI...
    </p>
  </div>
);

export default Loader;
