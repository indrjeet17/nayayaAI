import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiAlertTriangle } from 'react-icons/fi';
import Button from '../components/ui/Button';

export const Maintenance = () => {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.06),transparent_50%)] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-2xl p-8 text-center space-y-6"
      >
        <div className="h-16 w-16 rounded-2xl bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center mx-auto">
          <FiCpu className="h-8 w-8 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">System Optimizations</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
            NyayaAI is undergoing scheduled statutory database indexing and algorithm updates. We will be back online shortly.
          </p>
        </div>

        {/* Progress simulation bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
            <span>DATABASE SYNCING</span>
            <span>85% Completed</span>
          </div>
          <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-[85%] rounded-full" />
          </div>
        </div>

        <div className="pt-2">
          <Button 
            onClick={() => window.location.reload()} 
            className="w-full text-xs font-bold py-3"
            variant="outline"
          >
            Check Status Again
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Maintenance;
