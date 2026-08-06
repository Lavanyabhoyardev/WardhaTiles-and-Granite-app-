import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, ChevronLeft, Globe, Shield, Bell, HelpCircle, LogOut } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const CustomerSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useRole();
  const [selectedLanguage, setSelectedLanguage] = useState<'English' | 'Hindi' | 'Marathi'>('English');

  const handleLanguageChange = (lang: 'English' | 'Hindi' | 'Marathi') => {
    setSelectedLanguage(lang);
    showToast(`Language set to ${lang}`);
  };

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/customer/profile')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-blue-600" />
              <span>App Settings</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">Preferences, language & privacy</p>
          </div>
        </div>
      </div>

      {/* Language Selector */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Select App Language</h3>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          {(['English', 'Hindi', 'Marathi'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`py-2.5 rounded-xl font-extrabold border transition-all ${
                selectedLanguage === lang
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {lang === 'English' ? 'English' : lang === 'Hindi' ? 'हिन्दी' : 'मराठी'}
            </button>
          ))}
        </div>
      </div>

      {/* Preferences List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100 text-xs">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-900">Push Notifications</span>
          </div>
          <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
        </div>

        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-900">Privacy & Terms</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-400">WTGCA v2.4</span>
        </div>

        <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => showToast('Connecting to Helpline +91 7152 240980...')}>
          <div className="flex items-center gap-3">
            <HelpCircle className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-900">Helpline Support</span>
          </div>
          <span className="text-xs font-extrabold text-blue-600">Call Us</span>
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          showToast('Logged out of Customer App');
          navigate('/');
        }}
        className="w-full py-3 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 rounded-2xl font-bold text-xs flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out to Switch Portal</span>
      </button>
    </div>
  );
};
