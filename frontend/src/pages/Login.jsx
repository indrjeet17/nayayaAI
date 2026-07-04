import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { FiMail, FiLock, FiAlertCircle, FiArrowRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import Button from '../components/ui/Button';

export const Login = () => {
  const { login } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const loggedUser = await login(data.email, data.password);
      showToast('Logged in successfully', 'success');
      
      if (loggedUser.role === 'citizen') {
        navigate('/citizen/dashboard');
      } else if (loggedUser.role === 'lawyer') {
        navigate('/lawyer/dashboard');
      } else if (loggedUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      showToast('Invalid credentials. Use citizen@test.com, lawyer@test.com, or admin@test.com with 123456.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    showToast('Redirecting to Google auth...', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Headings */}
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-extrabold tracking-tight text-white font-sans">
          Welcome back
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Access your legal aid platform.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-350 mb-1.5">Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="email"
              placeholder="name@example.com"
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-slate-700/80 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs font-sans transition-colors"
            />
          </div>
          {errors.email && (
            <span className="flex items-center gap-1 text-[10px] text-red-400 mt-1 font-medium">
              <FiAlertCircle className="h-3 w-3" />
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-350">Password</label>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Reset code sent to your email', 'info'); }} className="text-xxs font-semibold text-primary hover:underline">
              Forgot Password?
            </a>
          </div>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="password"
              placeholder="••••••••"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-slate-700/80 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs font-sans transition-colors"
            />
          </div>
          {errors.password && (
            <span className="flex items-center gap-1 text-[10px] text-red-400 mt-1 font-medium">
              <FiAlertCircle className="h-3 w-3" />
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Remember me checkbox */}
        <div className="flex items-center">
          <input
            id="rememberMe"
            type="checkbox"
            {...register('rememberMe')}
            className="h-4 w-4 rounded border-slate-700 bg-slate-800 text-primary focus:ring-primary"
          />
          <label htmlFor="rememberMe" className="ml-2 block text-xxs text-slate-400 select-none">
            Remember my account on this device
          </label>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          className="w-full py-2.5 text-xs font-bold"
          disabled={loading}
          icon={FiArrowRight}
          iconPosition="right"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative my-4 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-800" />
        </div>
        <span className="relative px-3 bg-slate-900 text-xxs text-slate-500 select-none uppercase tracking-wider">
          Or Continue With
        </span>
      </div>

      {/* Google Login Button */}
      <button
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-750 bg-slate-850 hover:bg-slate-800 text-slate-300 font-semibold text-xs font-sans transition-colors"
      >
        <FcGoogle className="h-5 w-5" />
        <span>Login with Google</span>
      </button>

      {/* Footer link */}
      <div className="text-center text-xxs text-slate-400 pt-2">
        Don't have an account?{' '}
        <Link to="/signup" className="font-semibold text-primary hover:underline">
          Sign up for free
        </Link>
      </div>
    </div>
  );
};

export default Login;
