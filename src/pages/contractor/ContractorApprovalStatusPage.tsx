import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  RefreshCw,
  PhoneCall,
  ArrowRight,
  Building2,
  FileText,
  UserCheck
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const ContractorApprovalStatusPage: React.FC = () => {
  const navigate = useNavigate();
  const { activeContractorId, contractors, showToast } = useRole();
  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  const [currentStatus, setCurrentStatus] = useState<'Pending' | 'Approved' | 'Rejected'>(
    (contractor.verificationStatus as any) || 'Approved'
  );

  const handleSimulateStatusToggle = (status: 'Pending' | 'Approved' | 'Rejected') => {
    setCurrentStatus(status);
    showToast(`Simulated status change to: ${status}`);
  };

  return (
    <div className="space-y-5 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/contractor')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>WTGCA Verification Status</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">Official KYC Verification Tracking</p>
          </div>
        </div>
      </div>

      {/* Simulator Switcher for Prototype Testing */}
      <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-2xl space-y-1.5 text-xs">
        <span className="font-extrabold text-amber-900 block text-[10px] uppercase">
          🧪 Prototype Status Simulator (Switch State)
        </span>
        <div className="grid grid-cols-3 gap-2">
          {(['Pending', 'Approved', 'Rejected'] as const).map((st) => (
            <button
              key={st}
              onClick={() => handleSimulateStatusToggle(st)}
              className={`py-1.5 rounded-xl font-bold border text-center transition-all ${
                currentStatus === st
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-700 border-amber-300 hover:bg-amber-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN STATUS CONTAINER */}
      {currentStatus === 'Approved' && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-3xl p-6 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
              OFFICIALLY APPROVED
            </span>
            <h2 className="text-xl font-black text-slate-900 pt-2">KYC Verification Active</h2>
            <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
              Your business credentials and Aadhaar ID have been verified by the Wardha Association Committee.
            </p>
          </div>

          <div className="p-3 bg-white rounded-2xl border border-emerald-200 text-xs text-left space-y-1">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">WTGCA ID:</span>
              <span className="text-slate-900">{contractor.associationId}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Badge Tier:</span>
              <span className="text-amber-600">{contractor.badgeTier} Gold Verified</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/contractor')}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <span>Proceed to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {currentStatus === 'Pending' && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-6 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-amber-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-amber-500/30">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
              UNDER REVIEW
            </span>
            <h2 className="text-xl font-black text-slate-900 pt-2">Verification in Progress</h2>
            <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
              Your Aadhaar and selfie photos are currently being verified by the WTGCA Secretariat Desk. Estimated approval time: 2-4 hours.
            </p>
          </div>

          <div className="p-3 bg-white rounded-2xl border border-amber-200 text-xs text-left space-y-2">
            <span className="font-extrabold text-slate-900 block border-b pb-1">Verification Progress:</span>
            <div className="space-y-1.5 font-semibold text-slate-600">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Aadhaar ID Validation Complete</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Live Facial Match Verified</span>
              </div>
              <div className="flex items-center gap-2 text-amber-600 font-bold">
                <Clock className="w-4 h-4 animate-spin" />
                <span>Committee Official Seal Approval</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => showToast('Refreshed verification status')}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh Status</span>
          </button>
        </div>
      )}

      {currentStatus === 'Rejected' && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-3xl p-6 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-rose-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-500/30">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs">
              ACTION REQUIRED
            </span>
            <h2 className="text-xl font-black text-slate-900 pt-2">Verification Flagged</h2>
            <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
              Your Aadhaar back photo was blurry or could not be verified automatically. Please re-upload clear photos.
            </p>
          </div>

          <button
            onClick={() => navigate('/contractor/onboarding')}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Re-upload Documents & Re-submit</span>
          </button>
        </div>
      )}
    </div>
  );
};
