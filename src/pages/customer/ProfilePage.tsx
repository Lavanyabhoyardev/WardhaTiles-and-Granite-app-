import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, Heart, FileText, AlertCircle, Settings, LogOut, ShieldCheck, ChevronRight } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole, favorites, leads, showToast } = useRole();

  const handleLogout = () => {
    setRole('customer');
    showToast('Logged out of customer session.');
    navigate('/');
  };

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif]">
      {/* Profile Photo & Info */}
      <div className="p-4 bg-white rounded-3xl border border-slate-200 shadow-sm flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center shadow-md">
          AD
        </div>
        <div className="space-y-0.5">
          <h2 className="text-base font-black text-slate-900">Aditya Deshmukh</h2>
          <p className="text-xs text-slate-500 font-semibold flex items-center gap-1">
            <Phone className="w-3 h-3 text-emerald-600" />
            +91 9876543210
          </p>
          <span className="inline-block bg-blue-50 text-blue-700 text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-200">
            Verified Customer
          </span>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden text-xs font-semibold">
        {/* Saved Contractors */}
        <div
          onClick={() => navigate('/customer/favorites')}
          className="p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <Heart className="w-4 h-4" />
            </div>
            <span>Saved Contractors ({favorites.length})</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>

        {/* My Projects / Inquiries */}
        <div
          onClick={() => navigate('/customer/inquiries')}
          className="p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <FileText className="w-4 h-4" />
            </div>
            <span>My Project Inquiries ({leads.length})</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>

        {/* Complaints & Disputes */}
        <div
          onClick={() => showToast('WTGCA Dispute Helpdesk: No active complaints filed.')}
          className="p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <AlertCircle className="w-4 h-4" />
            </div>
            <span>Trade Complaints & Disputes</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>

        {/* Settings */}
        <div
          onClick={() => showToast('App preferences updated.')}
          className="p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-100 text-slate-600">
              <Settings className="w-4 h-4" />
            </div>
            <span>App Settings</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>

        {/* Logout */}
        <div
          onClick={handleLogout}
          className="p-3.5 flex items-center justify-between hover:bg-rose-50 text-rose-600 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
              <LogOut className="w-4 h-4" />
            </div>
            <span className="font-bold">Logout Session</span>
          </div>
          <ChevronRight className="w-4 h-4 text-rose-400" />
        </div>
      </div>

      <div className="text-center text-[10px] text-slate-400 font-semibold pt-2">
        WTGCA Android App • Version 2.4.0 (Build 9042)
      </div>
    </div>
  );
};
