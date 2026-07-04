import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import CommandPalette from '../components/common/CommandPalette';
import ToastContainer from '../components/ui/Toast';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans select-none">
      <CommandPalette />
      <ToastContainer />
      
      {/* Background radial glow meshes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.12),transparent_50%)] pointer-events-none z-0" />
      
      <div className="relative z-10 w-full max-w-5xl flex rounded-3xl bg-slate-900/50 backdrop-blur-md border border-slate-800/80 shadow-2xl overflow-hidden min-h-[580px]">
        {/* Left Side: Illustrative branding panel (hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-tr from-primary to-secondary p-12 flex-col justify-between relative">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <Link to="/" className="flex items-center gap-2 text-white relative z-10">
            <span className="h-9 w-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
              Δ
            </span>
            <span className="text-xl font-bold tracking-tight">NyayaAI</span>
          </Link>
          
          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              Instant Legal Guidance at Your Fingertips.
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed font-light">
              Create an account or sign in to get started drafting complaints, generating RTIs, chatting with our AI legal assistant, and locating local advocates.
            </p>
          </div>
          
          <div className="text-xs text-white/60 relative z-10">
            © {new Date().getFullYear()} NyayaAI Platform. Secure connection.
          </div>
        </div>

        {/* Right Side: Centered Forms Panel */}
        <div className="w-full md:w-1/2 bg-slate-900/90 flex flex-col justify-center p-8 sm:p-12 relative">
          <div className="absolute top-6 right-8 md:hidden">
            <Link to="/" className="text-sm font-semibold text-slate-400 hover:text-white">
              Home
            </Link>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
