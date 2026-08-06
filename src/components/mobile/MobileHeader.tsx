import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Layers, ArrowLeft, UserCheck, Building2, Globe } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { AppLanguage } from '../../utils/appTranslations';

const LANG_OPTIONS: { id: AppLanguage; label: string; short: string }[] = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'hi', label: 'हिन्दी', short: 'HI' },
  { id: 'mr', label: 'मराठी', short: 'MR' },
];

export const MobileHeader: React.FC = () => {
  const { role, setRole, leads, appLanguage, setAppLanguage } = useRole();
  const location = useLocation();
  const navigate = useNavigate();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const isHomeOrGateway =
    location.pathname === '/' ||
    location.pathname === '/customer' ||
    location.pathname === '/contractor';

  const handleToggleRole = () => {
    const nextRole = role === 'customer' ? 'contractor' : 'customer';
    setRole(nextRole);
    navigate(nextRole === 'customer' ? '/customer' : '/contractor');
  };

  // Close language popup when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const currentLang = LANG_OPTIONS.find((l) => l.id === appLanguage) || LANG_OPTIONS[0];

  return (
    <div className="bg-white border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between z-30 shrink-0 select-none shadow-sm">
      <div className="flex items-center gap-2.5">
        {!isHomeOrGateway ? (
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <Link to="/" className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-md">
            <Layers className="w-4 h-4" />
          </Link>
        )}

        <div>
          <div className="flex items-center gap-1">
            <span className="font-black text-sm tracking-tight text-slate-900">WTGCA</span>
            <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1 rounded">VERIFIED</span>
          </div>
          <p className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">Wardha Stoneworks</p>
        </div>
      </div>

      {/* Right Side: Lang Switch + Role Toggle */}
      <div className="flex items-center gap-1.5">
        {/* Language Quick Switch — only show for contractor role */}
        {role === 'contractor' && (
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold border border-slate-200 transition-colors"
              title="Change App Language"
            >
              <Globe className="w-3 h-3 text-blue-600" />
              <span>{currentLang.short}</span>
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 w-32">
                {LANG_OPTIONS.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => {
                      setAppLanguage(lang.id);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold transition-colors ${
                      appLanguage === lang.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang.label}</span>
                    {appLanguage === lang.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Role Switcher Pill */}
        <button
          onClick={handleToggleRole}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-black transition-all ${
            role === 'customer'
              ? 'bg-blue-50 text-blue-700 border border-blue-200'
              : 'bg-amber-100 text-amber-900 border border-amber-300'
          }`}
        >
          {role === 'customer' ? (
            <>
              <Building2 className="w-3 h-3 text-blue-600" />
              Customer
            </>
          ) : (
            <>
              <UserCheck className="w-3 h-3 text-amber-600" />
              Contractor
            </>
          )}
        </button>
      </div>
    </div>
  );
};