import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { 
  FiUser, FiLock, FiBookOpen, FiBookmark, 
  FiFileText, FiCamera, FiCheck, FiSettings, FiCheckCircle 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import * as mockDb from '../utils/mockData';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);

  // Edit details form states
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 98765 43210',
    bio: 'Citizen of India looking to simplify real estate and tenancy legal requirements.',
  });

  // Security password states
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const tabList = [
    { id: 'personal', label: 'Personal Information' },
    { id: 'history', label: 'Saved Library History' },
    { id: 'security', label: 'Security & Access' },
  ];

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ name: profileForm.name, email: profileForm.email });
      showToast('Profile updated successfully', 'success');
    } catch (err) {
      showToast('Profile update failed', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      showToast('New passwords do not match', 'warning');
      return;
    }
    showToast('Account password updated successfully', 'success');
    setSecurityForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleInputChange = (form, field, val) => {
    if (form === 'profile') {
      setProfileForm((prev) => ({ ...prev, [field]: val }));
    } else {
      setSecurityForm((prev) => ({ ...prev, [field]: val }));
    }
  };

  return (
    <div className="space-y-6 select-none max-w-4xl mx-auto">
      
      {/* Top Navigation Tabs */}
      <Tabs 
        tabs={tabList} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
        variant="pill" 
      />

      {/* Dynamic Tab Panes */}
      <div className="min-h-[300px]">
        {activeTab === 'personal' && (
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Personal Account Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateDetails} className="space-y-4">
                
                {/* Avatar header layout */}
                <div className="flex items-center gap-4 py-2">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary text-white font-bold text-xl flex items-center justify-center shadow-lg">
                    {profileForm.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{profileForm.name}</h4>
                    <p className="text-xxs text-slate-400 capitalize">Account role: {user?.role}</p>
                    <button type="button" onClick={() => showToast('Avatar updates are mock templates', 'info')} className="text-[10px] text-primary font-bold hover:underline mt-1 block">Change Photo</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Full Name</label>
                    <input
                      value={profileForm.name}
                      onChange={(e) => handleInputChange('profile', 'name', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => handleInputChange('profile', 'email', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Phone Number</label>
                    <input
                      value={profileForm.phone}
                      onChange={(e) => handleInputChange('profile', 'phone', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Short Biography Bio</label>
                    <textarea
                      rows={1}
                      value={profileForm.bio}
                      onChange={(e) => handleInputChange('profile', 'bio', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary font-sans"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button type="submit" disabled={loading} className="text-xs font-semibold py-2">
                    {loading ? 'Saving updates...' : 'Save Profile Changes'}
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === 'history' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Bookmarked legal articles */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-1.5">
                  <FiBookmark className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                  Bookmarked Guides
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockDb.mockArticles.filter((a) => a.bookmarked).map((art) => (
                  <div key={art.id} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                    <span className="text-[9px] bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 font-bold px-1.5 py-0.5 rounded uppercase">{art.category}</span>
                    <h5 className="font-bold text-slate-900 dark:text-white pt-1">{art.title}</h5>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Scanned/Drafted templates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-1.5">
                  <FiFileText className="h-4.5 w-4.5 text-primary" />
                  Saved Document Drafts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockDb.mockRecentDocuments.map((doc) => (
                  <div key={doc.id} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800 text-xs flex justify-between items-center">
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white">{doc.title}</h5>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">{doc.type} • {doc.date}</span>
                    </div>
                    <span className="text-xxs px-2 py-0.5 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 font-bold rounded-full">{doc.status}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>
        )}

        {activeTab === 'security' && (
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Change Password Credentials</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
                
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Current Password</label>
                  <input
                    type="password"
                    value={securityForm.currentPassword}
                    onChange={(e) => handleInputChange('security', 'currentPassword', e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">New Password</label>
                  <input
                    type="password"
                    value={securityForm.newPassword}
                    onChange={(e) => handleInputChange('security', 'newPassword', e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={securityForm.confirmPassword}
                    onChange={(e) => handleInputChange('security', 'confirmPassword', e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <Button type="submit" className="text-xs font-semibold py-2">
                    Update Account Credentials
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        )}
      </div>

    </div>
  );
};

export default Profile;
