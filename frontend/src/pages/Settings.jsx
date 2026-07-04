import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiSettings, FiVolume2, FiLock, FiTrash2, FiGlobe, FiAlertTriangle } from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

export const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useNotification();
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Settings states
  const [language, setLanguage] = useState('en');
  const [notifs, setNotifs] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushAlerts: true,
  });

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleNotifToggle = (key) => {
    setNotifs((prev) => {
      const newVal = !prev[key];
      showToast(`${key.replace(/Alerts/, ' notifications')} ${newVal ? 'enabled' : 'disabled'}`, 'info');
      return { ...prev, [key]: newVal };
    });
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    showToast(`Language updated successfully`, 'success');
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== 'DELETE') {
      showToast('Please type DELETE to confirm', 'warning');
      return;
    }
    showToast('Processing account deletion request...', 'danger');
    await new Promise(r => setTimeout(r, 1200));
    setDeleteModalOpen(false);
    logout();
    navigate('/');
    showToast('Your account has been deleted', 'success');
  };

  return (
    <div className="space-y-6 select-none max-w-xl mx-auto">
      
      {/* 1. Global Themes & Translation Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FiGlobe className="h-4.5 w-4.5 text-primary" />
            General Interface Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Dark Mode */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800/80">
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Dark Visual Theme</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Toggle dark theme styling classes</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={isDark}
                onChange={toggleTheme}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-655 peer-checked:bg-primary" />
            </label>
          </div>

          {/* Language selection */}
          <div className="flex items-center justify-between py-2">
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Preferred Language</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Language of AI prompts and document forms</p>
            </div>
            <select
              value={language}
              onChange={handleLanguageChange}
              className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none font-sans"
            >
              <option value="en">English (UK/IN)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* 2. Push notification preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FiVolume2 className="h-4.5 w-4.5 text-secondary" />
            Notification Push Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Email notifications */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800/80">
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Email Consultation Reminders</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Receive schedules and document drafts via email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifs.emailAlerts}
                onChange={() => handleNotifToggle('emailAlerts')}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-655 peer-checked:bg-secondary" />
            </label>
          </div>

          {/* SMS notifications */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800/80">
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">SMS Updates</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">SMS text notices for booking approvals</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifs.smsAlerts}
                onChange={() => handleNotifToggle('smsAlerts')}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-655 peer-checked:bg-secondary" />
            </label>
          </div>

          {/* In-app pushes */}
          <div className="flex items-center justify-between py-2">
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">In-App Alerts</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Toast messages and top banner notifications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifs.pushAlerts}
                onChange={() => handleNotifToggle('pushAlerts')}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-655 peer-checked:bg-secondary" />
            </label>
          </div>
        </CardContent>
      </Card>

      {/* 3. Privacy & Danger Zone */}
      <Card className="border-red-150/40 dark:border-red-950/20 bg-red-50/5 dark:bg-red-950/5">
        <CardHeader>
          <CardTitle className="text-base text-red-750 dark:text-red-300 flex items-center gap-2">
            <FiLock className="h-4.5 w-4.5" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-xxs leading-relaxed text-slate-500 dark:text-slate-400 font-sans">
            Permanently deleting your account deletes saved document drafts, OCR scan records, and calendar consultations instantly. This action is irreversible.
          </p>
          <div className="pt-2">
            <Button variant="danger" size="sm" onClick={() => setDeleteModalOpen(true)} icon={FiTrash2}>
              Delete NyayaAI Account
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Delete Account Modal Warning */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Account Deletion"
        size="sm"
      >
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl flex gap-3 text-red-800 dark:text-red-200">
            <FiAlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-xxs leading-relaxed font-sans">
              <strong>Caution:</strong> This will erase all documents. This action cannot be undone.
            </p>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-2">Type "DELETE" below to verify</label>
            <input
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500 font-mono"
            />
          </div>

          <div className="pt-2 flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Keep Account
            </Button>
            <Button variant="danger" onClick={handleDeleteAccount} disabled={deleteConfirmText !== 'DELETE'} icon={FiTrash2}>
              Confirm Deletion
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default Settings;
