import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, ChevronLeft, ChevronRight, Globe, Shield, Bell, HelpCircle, LogOut, UserCheck, RefreshCw } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

export const ContractorSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { appLanguage, setAppLanguage, showToast } = useRole();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const t = getTranslation(appLanguage);

  const handleLanguageChange = (lang: 'en' | 'hi' | 'mr') => {
    setAppLanguage(lang);
    setShowLanguageModal(true);
  };

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/contractor/profile')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-blue-600" />
              <span>{t.settings}</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500 font-sans">Business profile & app configuration</p>
          </div>
        </div>
      </div>

      {/* Language Menu Navigation Card */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3">
        <button
          onClick={() => navigate('/contractor/language')}
          className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-slate-900 block">{t.language}</span>
              <span className="text-[11px] text-slate-500 font-medium">
                {appLanguage === 'en' ? '🇬🇧 English' : appLanguage === 'hi' ? '🇮🇳 हिन्दी' : '🇮🇳 मराठी'}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        <div className="grid grid-cols-3 gap-2 text-xs pt-1">
          {[
            { id: 'en', label: 'English', flag: '🇬🇧' },
            { id: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
            { id: 'mr', label: 'मराठी', flag: '🇮🇳' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleLanguageChange(item.id as any)}
              className={`py-2 rounded-xl font-extrabold border transition-all flex items-center justify-center gap-1 ${
                appLanguage === item.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{item.flag}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Confirmation Dialog Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 text-center shadow-xl border border-slate-200">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Globe className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {appLanguage === 'hi'
                  ? 'भाषा सफलतापूर्वक अपडेट की गई'
                  : appLanguage === 'mr'
                  ? 'भाषा यशस्वीरीत्या अपडेट केली'
                  : 'Language Updated Successfully'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {appLanguage === 'hi'
                  ? 'ठेकेदार ऐप अब आपकी चयनित भाषा में प्रदर्शित होगा।'
                  : appLanguage === 'mr'
                  ? 'कंत्राटदार ॲप आता तुमच्या निवडलेल्या भाषेत प्रदर्शित होईल.'
                  : 'The Contractor App is now using your selected language.'}
              </p>
            </div>

            <button
              onClick={() => setShowLanguageModal(false)}
              className="w-full py-2.5 bg-blue-600 text-white font-semibold text-xs rounded-xl shadow-xs"
            >
              OK / ठीक है
            </button>
          </div>
        </div>
      )}

      {/* KYC Re-Verification Quick Action */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-4 rounded-3xl space-y-3 border border-slate-800 shadow-md">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider">KYC VERIFICATION</span>
          <UserCheck className="w-4 h-4 text-amber-400" />
        </div>
        <p className="text-xs text-slate-300">
          Need to update your Aadhaar card or business category? Restart onboarding wizard anytime.
        </p>
        <button
          onClick={() => navigate('/contractor/onboarding')}
          className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Launch KYC Onboarding Wizard</span>
        </button>
      </div>

      {/* Logout */}
      <button
        onClick={() => {
          showToast('Logged out of Contractor App');
          navigate('/');
        }}
        className="w-full py-3 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 rounded-2xl font-bold text-xs flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out to Gateway</span>
      </button>
    </div>
  );
};
