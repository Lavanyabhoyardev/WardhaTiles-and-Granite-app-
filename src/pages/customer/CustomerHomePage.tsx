import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { CategoryPills } from '../../components/customer/CategoryPills';
import { ContractorCard } from '../../components/customer/ContractorCard';
import { useRole } from '../../context/RoleContext';

export const CustomerHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { contractors } = useRole();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContractors = contractors.filter((c) => {
    const matchesCategory = selectedCategory ? c.specialties.includes(selectedCategory) : true;
    const matchesSearch =
      c.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredContractors = filteredContractors.slice(0, 2);
  const topRatedContractors = [...filteredContractors].sort((a, b) => b.rating - a.rating).slice(0, 2);
  const recentContractors = [...filteredContractors].reverse().slice(0, 2);

  return (
    <div className="space-y-5 pb-6 font-['Inter',sans-serif]">
      {/* 1. SEARCH BAR */}
      <div className="space-y-1 pt-1">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-black text-slate-900 tracking-tight">Find Masons in Wardha</h1>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            WTGCA Verified
          </span>
        </div>

        <div
          onClick={() => navigate('/customer/contractors')}
          className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 text-slate-400 cursor-pointer active:bg-slate-50 transition-colors"
        >
          <Search className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="text-xs font-semibold">Search granite, vitrified tile, area...</span>
        </div>
      </div>

      {/* 2. CATEGORIES */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">Categories</h2>
        </div>
        <CategoryPills
          selectedCategoryId={selectedCategory}
          onSelectCategory={(id) => setSelectedCategory(id)}
        />
      </div>

      {/* 3. FEATURED CONTRACTORS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">Featured Masons</h2>
          <button
            onClick={() => navigate('/customer/contractors')}
            className="text-[11px] font-bold text-blue-600 flex items-center gap-1"
          >
            <span>See All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {featuredContractors.map((contractor) => (
            <ContractorCard key={contractor.id} contractor={contractor} />
          ))}
        </div>
      </div>

      {/* 4. TOP RATED CONTRACTORS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">Top Rated</h2>
          <button
            onClick={() => navigate('/customer/contractors')}
            className="text-[11px] font-bold text-blue-600 flex items-center gap-1"
          >
            <span>See All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {topRatedContractors.map((contractor) => (
            <ContractorCard key={`top_${contractor.id}`} contractor={contractor} />
          ))}
        </div>
      </div>

      {/* 5. RECENT CONTRACTORS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">Newly Verified</h2>
        </div>

        <div className="space-y-3">
          {recentContractors.map((contractor) => (
            <ContractorCard key={`recent_${contractor.id}`} contractor={contractor} />
          ))}
        </div>
      </div>
    </div>
  );
};
