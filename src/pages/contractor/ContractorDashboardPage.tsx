import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Award, Eye, ShieldCheck, ArrowRight, Layers } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { VerifiedBadge } from '../../components/common/VerifiedBadge';
import { DigitalMembershipCard } from '../../components/contractor/DigitalMembershipCard';

export const ContractorDashboardPage: React.FC = () => {
  const { activeContractorId, contractors, leads, projects, activeSubscriptionTier } = useRole();

  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];
  const pendingLeads = leads.filter((l) => l.status === 'pending');

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif]">
      {/* Mobile Contractor Header Card */}
      <div className="rounded-3xl p-4 bg-gradient-to-br from-blue-900 to-indigo-950 text-white shadow-xl space-y-3 border border-blue-700">
        <div className="flex items-center justify-between">
          <VerifiedBadge tier={activeSubscriptionTier} size="sm" />
          <span className="text-[10px] text-blue-200 font-bold">ID: {contractor.associationId}</span>
        </div>

        <div>
          <h1 className="text-xl font-black">{contractor.name}</h1>
          <p className="text-xs text-blue-200">{contractor.businessName}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link
            to="/contractor/digital-id"
            className="py-2 px-3 bg-amber-400 text-slate-950 text-[11px] font-black rounded-xl text-center shadow-md flex items-center justify-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Digital QR Card
          </Link>
          <Link
            to="/contractor/leads"
            className="py-2 px-3 bg-white/10 text-white text-[11px] font-bold rounded-xl text-center border border-white/20 flex items-center justify-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            Leads ({pendingLeads.length})
          </Link>
        </div>
      </div>

      {/* Mobile Stat Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Profile Views</span>
          <p className="text-lg font-black text-blue-700">1,240</p>
        </div>

        <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Leads</span>
          <p className="text-lg font-black text-amber-600">{leads.length}</p>
        </div>
      </div>

      {/* Lead Requests Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase">Recent Lead Requests</h2>
          <Link to="/contractor/leads" className="text-xs font-bold text-blue-600 flex items-center gap-1">
            <span>All ({leads.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {leads.slice(0, 2).map((lead) => (
            <div key={lead.id} className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold text-blue-600">
                <span>{lead.projectCategory} • {lead.areaSqFt} Sq.Ft</span>
                <span className="text-slate-400">{lead.date}</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{lead.customerName}</h4>
                  <p className="text-[10px] text-slate-500">{lead.location} • ₹{lead.budget.toLocaleString('en-IN')}</p>
                </div>
                <Link
                  to="/contractor/leads"
                  className="px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-xl shadow-md"
                >
                  Respond
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Digital QR Card Section */}
      <div className="space-y-2 pt-2">
        <h2 className="text-sm font-extrabold text-slate-900 uppercase">Official Association ID</h2>
        <DigitalMembershipCard contractor={contractor} />
      </div>
    </div>
  );
};
