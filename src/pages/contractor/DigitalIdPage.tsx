import React from 'react';
import { ShieldCheck, Printer } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { DigitalMembershipCard } from '../../components/contractor/DigitalMembershipCard';
import { getTranslation } from '../../utils/appTranslations';

export const DigitalIdPage: React.FC = () => {
  const { activeContractorId, contractors, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div className="text-center space-y-2 border-b border-slate-200 pb-4">
        <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          {t.wtgcaCredential}
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.digitalMembershipCard}</h1>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">{t.digitalIdSub}</p>
      </div>

      <div className="py-6">
        <DigitalMembershipCard contractor={contractor} />
      </div>

      <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200 shadow-md space-y-4">
        <h3 className="text-base font-bold text-slate-900">{t.howToUseQr}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 font-medium">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-blue-700 text-sm">{t.qrStep1Title}</span>
            <p>{t.qrStep1Desc}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-amber-700 text-sm">{t.qrStep2Title}</span>
            <p>{t.qrStep2Desc}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-emerald-700 text-sm">{t.qrStep3Title}</span>
            <p>{t.qrStep3Desc}</p>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-2xl shadow-md flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            {t.printCard}
          </button>
        </div>
      </div>
    </div>
  );
};
