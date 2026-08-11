import React from 'react';
import { Link } from 'react-router-dom';
import {
  QrCode,
  Users,
  Briefcase,
  CreditCard,
  ChevronRight,
  ShieldCheck,
  Building2,
  FileText,
  MapPin,
  Clock,
  ArrowRight,
  UserCheck,
  AlertTriangle
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { DigitalMembershipCard } from '../../components/contractor/DigitalMembershipCard';
import { getTranslation } from '../../utils/appTranslations';

export const ContractorDashboardPage: React.FC = () => {
  const { activeContractorId, contractors, leads, activeSubscriptionTier, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];
  const pendingLeads = leads.filter((l) => l.status === 'pending');
  const todayLeadsCount = leads.length;

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* 1. COMPACT TOP PROFILE CARD */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={contractor.photo}
              alt={contractor.name}
              className="w-11 h-11 rounded-xl object-cover border border-slate-200"
            />
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 border border-white">
              <ShieldCheck className="w-3 h-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-bold text-slate-900">{contractor.name}</h1>
              <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 font-semibold text-[10px] rounded border border-blue-200">
                {activeSubscriptionTier} Member
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate max-w-[180px]">
              {contractor.city} • {contractor.experienceYears} Yrs Exp
            </p>
          </div>
        </div>

        {/* Today's Leads Badge */}
        <div className="text-right bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">
          <span className="text-[9px] font-medium text-slate-500 uppercase block">{t.todaysLeads}</span>
          <span className="text-sm font-bold text-blue-600">{todayLeadsCount} New</span>
        </div>
      </div>

      {/* 2. QUICK ACTIONS (COMPACT SQUARE ICON CARDS) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.quickActions}</h2>
          <Link
            to="/contractor/accidents"
            className="text-[11px] font-semibold text-rose-600 flex items-center gap-1 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-200"
          >
            <AlertTriangle className="w-3 h-3" />
            <span>{t.reportAccident}</span>
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <Link
            to="/contractor/digital-id"
            className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center gap-1.5 hover:border-blue-500 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <QrCode className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-slate-800">{t.qrCard}</span>
          </Link>

          <Link
            to="/contractor/workers"
            className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center gap-1.5 hover:border-blue-500 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-slate-800">{t.workers}</span>
          </Link>

          <Link
            to="/contractor/accidents"
            className="bg-white p-2.5 rounded-2xl border border-rose-200 shadow-xs flex flex-col items-center justify-center text-center gap-1.5 hover:border-rose-500 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-slate-800">{t.accident}</span>
          </Link>

          <Link
            to="/contractor/subscription"
            className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center gap-1.5 hover:border-blue-500 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-semibold text-slate-800">{t.plan}</span>
          </Link>
        </div>
      </div>

      {/* 3. COMPACT RECENT LEADS */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.newRequirements}</h2>
          <Link to="/contractor/leads" className="text-[11px] font-semibold text-blue-600 flex items-center gap-0.5">
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {leads.slice(0, 3).map((lead) => (
            <div
              key={lead.id}
              className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-2"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold text-slate-900">{lead.customerName}</h3>
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                    {lead.projectCategory}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {lead.location}
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-slate-800">₹{lead.budget.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link
                to="/contractor/leads"
                className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs shrink-0"
              >
                Respond
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 4. COMPACT OFFICIAL MEMBERSHIP ID CARD */}
      <div className="space-y-2 pt-1">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Official Digital ID</h2>
        <DigitalMembershipCard contractor={contractor} />
      </div>
    </div>
  );
};
