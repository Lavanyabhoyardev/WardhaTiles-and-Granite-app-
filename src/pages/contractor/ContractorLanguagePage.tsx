import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ChevronLeft, Check, CheckCircle2 } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { AppLanguage, getTranslation } from '../../utils/appTranslations';

export const ContractorLanguagePage: React.FC = () => {
  const navigate = useNavigate();
  const { appLanguage, setAppLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingLang, setPendingLang] = useState<AppLanguage | null>(null);

  const languages: { id: AppLanguage; label: string; flag: string; nativeName: string }[] = [
    { id: 'en', label: 'English', flag: '🇬🇧', nativeName: 'English' },
    { id: 'hi', label: 'Hindi', flag: '🇮🇳', nativeName: 'हिन्दी' },
    { id: 'mr', label: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
  ];

  const handleSelectLanguage = (langId: AppLanguage) => {
    if (langId === appLanguage) return;
    setPendingLang(langId);
    setShowConfirmModal(true);
  };

  const confirmLanguageChange = () => {
    if (pendingLang) {
      setAppLanguage(pendingLang);
      setShowConfirmModal(false);
    }
  };

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none max-w-md mx-auto">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/contractor/settings')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-blue-600" />
              <span>{t.language}</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-500">{t.selectAppLanguage}</p>
          </div>
        </div>
      </div>

      {/* Language Options List */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
          {t.selectAppLanguage}
        </h2>

        <div className="space-y-2">
          {languages.map((lang) => {
            const isSelected = appLanguage === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => handleSelectLanguage(lang.id)}
                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-600 text-blue-900 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <span className="text-sm font-bold block">{lang.nativeName}</span>
                    <span className="text-xs text-slate-500 font-medium">{lang.label}</span>
                  </div>
                </div>

                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Confirmation Dialog Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 text-center shadow-xl border border-slate-200 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                Language Updated Successfully
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                The Contractor App is updating all menus, buttons, and navigation labels.
              </p>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                {t.cancel}
              </button>
              <button
                onClick={confirmLanguageChange}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
