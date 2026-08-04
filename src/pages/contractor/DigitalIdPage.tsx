import React from 'react';
import { ShieldCheck, Download, Share2, Printer, Award, CheckCircle2 } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { DigitalMembershipCard } from '../../components/contractor/DigitalMembershipCard';

export const DigitalIdPage: React.FC = () => {
  const { activeContractorId, contractors, showToast } = useRole();
  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div className="text-center space-y-2 border-b border-slate-200 pb-4">
        <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          WTGCA Official Digital QR Credential
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Contractor Digital Membership Card</h1>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">
          Present this official QR code ID to homeowners, architects, and building authorities to verify your WTGCA association standing.
        </p>
      </div>

      <div className="py-6">
        <DigitalMembershipCard contractor={contractor} />
      </div>

      {/* Verification Instructions & Perks */}
      <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200 shadow-md space-y-4">
        <h3 className="text-base font-bold text-slate-900">How to Use Your WTGCA Digital QR Card</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 font-medium">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-blue-700 text-sm">1. Display on Site</span>
            <p>Show homeowners the QR code on your mobile phone before initiating site measurements.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-amber-700 text-sm">2. Instant Verification</span>
            <p>Scanning leads directly to your verified credentials, GST license number, and customer reviews.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="font-extrabold text-emerald-700 text-sm">3. Legal Protection</span>
            <p>Associated members are covered under WTGCA trade dispute resolution terms in Wardha.</p>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <button
            onClick={handlePrint}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-2xl shadow-md flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print Physical Card Badge
          </button>
        </div>
      </div>
    </div>
  );
};
