import React, { useState } from 'react';
import {
  Bell, Lock, Shield,
  Smartphone, User, CreditCard,
  Trash2, Save, ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    browser: false,
    sms: true,
    newsletter: true
  });

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success('Setting updated');
  };

  return (
    <div className="max-w-4xl space-y-8 pb-20">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-gray-500">Manage your account preferences and security settings.</p>
      </div>

      {/* Notifications Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Bell size={20} className="text-primary-600" />
            Notification Preferences
          </h2>
        </div>
        <div className="p-8 space-y-6">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900 capitalize">{key} Notifications</p>
                <p className="text-sm text-gray-500">Receive alerts via {key} about property updates.</p>
              </div>
              <button
                onClick={() => handleToggle(key)}
                className={`w-12 h-6 rounded-full transition-colors relative ${value ? 'bg-primary-600' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${value ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Lock size={20} className="text-primary-600" />
            Security & Privacy
          </h2>
        </div>
        <div className="p-8 space-y-4">
          <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors text-left group">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Shield size={18} /></div>
              <div>
                <p className="font-bold text-gray-900">Change Password</p>
                <p className="text-sm text-gray-500">Last changed 3 months ago</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-primary-600" />
          </button>

          <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors text-left group">
            <div className="flex items-center gap-4">
              <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><Smartphone size={18} /></div>
              <div>
                <p className="font-bold text-gray-900">Two-Factor Authentication</p>
                <p className="text-sm text-gray-500 text-red-500">Currently disabled</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-primary-600" />
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50/50 rounded-3xl border border-red-100 overflow-hidden">
        <div className="p-8">
          <h2 className="text-lg font-bold text-red-600 flex items-center gap-2 mb-2">
            <Trash2 size={20} />
            Danger Zone
          </h2>
          <p className="text-sm text-red-500 mb-6">Once you delete your account, there is no going back. Please be certain.</p>
          <button className="bg-red-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-red-700 transition-all flex items-center gap-2">
            Delete My Account
          </button>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button className="px-8 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all">Cancel</button>
        <button
          onClick={() => toast.success('All changes saved!')}
          className="bg-primary-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 flex items-center gap-2"
        >
          <Save size={20} />
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;
