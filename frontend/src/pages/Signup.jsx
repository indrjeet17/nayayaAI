import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { FiMail, FiLock, FiUser, FiAlertCircle, FiShield, FiBriefcase } from 'react-icons/fi';
import Button from '../components/ui/Button';

export const Signup = () => {
  const { signup } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('citizen'); // 'citizen' | 'lawyer'

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    }
  });

  const watchPassword = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const loggedUser = await signup(data.name, data.email, data.password, selectedRole);
      showToast('Account registered successfully', 'success');
      if (loggedUser.role === 'citizen') {
        navigate('/citizen/dashboard');
      } else if (loggedUser.role === 'lawyer') {
        navigate('/lawyer/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      showToast('Registration failed. Try again.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Headings */}
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-extrabold tracking-tight text-white font-sans">
          Create an account
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Begin simplifying your legal needs today.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Role Selection Grid */}
        <div>
          <label className="block text-xs font-semibold text-slate-350 mb-2">Select Your Role</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedRole('citizen')}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all focus:outline-none ${
                selectedRole === 'citizen'
                  ? 'border-primary bg-primary/10 text-white shadow-lg shadow-primary/10'
                  : 'border-slate-800 bg-slate-850/60 text-slate-400 hover:border-slate-700'
              }`}
            >
              <FiUser className={`h-5 w-5 mb-1 ${selectedRole === 'citizen' ? 'text-primary' : 'text-slate-500'}`} />
              <span className="text-[10px] font-bold">Citizen / Client</span>
              <span className="text-[8px] opacity-60 mt-0.5">Need Legal Guidance</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('lawyer')}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all focus:outline-none ${
                selectedRole === 'lawyer'
                  ? 'border-secondary bg-secondary/10 text-white shadow-lg shadow-secondary/10'
                  : 'border-slate-800 bg-slate-850/60 text-slate-400 hover:border-slate-700'
              }`}
            >
              <FiBriefcase className={`h-5 w-5 mb-1 ${selectedRole === 'lawyer' ? 'text-secondary' : 'text-slate-500'}`} />
              <span className="text-[10px] font-bold">Legal Practitioner</span>
              <span className="text-[8px] opacity-60 mt-0.5">Verified Advocate</span>
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-350 mb-1.5">Full Name</label>
          <div className="relative">
            <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Aarav Patel"
              {...register('name', { required: 'Name is required' })}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-slate-700/80 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs font-sans transition-colors"
            />
          </div>
          {errors.name && (
            <span className="flex items-center gap-1 text-[10px] text-red-400 mt-1 font-medium">
              <FiAlertCircle className="h-3 w-3" />
              {errors.name.message}
            </span>
          )}
        </div>

        {/* Email Address */}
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

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-slate-350 mb-1.5">Password</label>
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

        {/* Confirm Password */}
        <div>
          <label className="block text-xs font-semibold text-slate-350 mb-1.5">Confirm Password</label>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (val) => val === watchPassword || 'Passwords do not match',
              })}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-slate-700/80 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs font-sans transition-colors"
            />
          </div>
          {errors.confirmPassword && (
            <span className="flex items-center gap-1 text-[10px] text-red-400 mt-1 font-medium">
              <FiAlertCircle className="h-3 w-3" />
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          className="w-full py-2.5 text-xs font-bold mt-2"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </Button>
      </form>

      {/* Footer link */}
      <div className="text-center text-xxs text-slate-400 pt-2">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Signup;
