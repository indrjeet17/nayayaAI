import React from 'react';
import { Outlet } from 'react-router-dom';
import ToastContainer from '../components/ui/Toast';
import CommandPalette from '../components/common/CommandPalette';

export const GuestLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <CommandPalette />
      <ToastContainer />
      <div className="flex-grow">
        <Outlet />
      </div>
    </div>
  );
};

export default GuestLayout;
