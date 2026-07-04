import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import CommandPalette from '../components/common/CommandPalette';
import ToastContainer from '../components/ui/Toast';
import { motion } from 'framer-motion';

export const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Global Command Palette (accessible via Ctrl+K) */}
      <CommandPalette />
      
      {/* Global Toasts Container */}
      <ToastContainer />

      {/* Main Header */}
      <Navbar />

      {/* Content wrapper */}
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex-grow pt-16"
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AppLayout;
