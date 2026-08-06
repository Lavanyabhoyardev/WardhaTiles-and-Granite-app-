import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { LeadCard } from '../../components/contractor/LeadCard';
import { getTranslation } from '../../utils/appTranslations';

export const LeadsManagerPage: React.FC = () => {
  const { leads, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredLeads = leads.filter((lead) => {
    return filterStatus === 'All' ? true : lead.status === filterStatus;
  });

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif]">
      <div>
        <h1 className="text-xl font-black text-slate-900">{t.customerLeads}</h1>
        <p className="text-xs text-slate-500">{t.leadsSubtitle}</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(['All', 'pending', 'quoted', 'accepted'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold capitalize shrink-0 transition-all ${
              filterStatus === status
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Leads List */}
      <div className="space-y-3">
        {filteredLeads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
};
