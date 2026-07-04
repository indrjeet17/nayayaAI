import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiAlertCircle } from 'react-icons/fi';
import Button from '../components/ui/Button';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_50%)] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md rounded-3xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 shadow-2xl p-8 text-center space-y-6"
      >
        <div className="h-16 w-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto animate-bounce">
          <FiAlertCircle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-5xl font-extrabold tracking-tight text-white font-mono">404</h1>
          <h3 className="text-base font-bold text-slate-200">Page Not Found</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            The page you are looking for doesn't exist or has been relocated. Check the URL spelling.
          </p>
        </div>

        <div className="pt-2">
          <Button 
            onClick={() => navigate('/')} 
            className="w-full text-xs font-bold py-3 flex justify-center items-center gap-1.5"
            icon={FiHome}
          >
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
