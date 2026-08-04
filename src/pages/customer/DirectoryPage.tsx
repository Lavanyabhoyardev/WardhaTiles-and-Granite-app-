import React, { useState } from 'react';
import { Search, Filter, RotateCcw, ShieldCheck, MapPin } from 'lucide-react';
import { ContractorCard } from '../../components/customer/ContractorCard';
import { CategoryPills } from '../../components/customer/CategoryPills';
import { QuoteRequestModal } from '../../components/customer/QuoteRequestModal';
import { useRole } from '../../context/RoleContext';
import { Contractor } from '../../types';

export const DirectoryPage: React.FC = () => {
  const { contractors } = useRole();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedBadge, setSelectedBadge] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(250);
  const [activeQuoteContractor, setActiveQuoteContractor] = useState<Contractor | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const cities = ['All', 'Wardha', 'Hinganghat', 'Deoli', 'Arvi'];

  const filteredContractors = contractors.filter((c) => {
    const matchesSearch =
      c.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.area.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory ? c.specialties.includes(selectedCategory) : true;
    const matchesCity = selectedCity === 'All' ? true : c.city.toLowerCase() === selectedCity.toLowerCase();
    const matchesBadge = selectedBadge === 'All' ? true : c.badgeTier === selectedBadge;
    const matchesPrice = c.pricePerSqFtMin <= maxPrice;

    return matchesSearch && matchesCategory && matchesCity && matchesBadge && matchesPrice;
  });

  return (
    <div className="space-y-4 pb-6">
      {/* Mobile Search & Filter Toolbar */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search contractor, area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-2xl border border-slate-300 text-xs font-semibold bg-white focus:outline-none"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-2xl border text-xs font-bold flex items-center gap-1 shrink-0 ${
              showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>
        </div>

        {/* Category horizontal scroll */}
        <CategoryPills
          selectedCategoryId={selectedCategory}
          onSelectCategory={(id) => setSelectedCategory(id)}
        />

        {/* Expandable Filter Box */}
        {showFilters && (
          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-lg space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">City / Region</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Badge Level</label>
                <select
                  value={selectedBadge}
                  onChange={(e) => setSelectedBadge(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
                >
                  <option value="All">All Badges</option>
                  <option value="Gold">Gold</option>
                  <option value="Silver">Silver</option>
                  <option value="Bronze">Bronze</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-700">
                <span>Max Starting Rate</span>
                <span>₹{maxPrice}/sqft</span>
              </div>
              <input
                type="range"
                min="45"
                max="250"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>
          </div>
        )}
      </div>

      {/* Directory Contractor Cards */}
      <div className="space-y-4">
        {filteredContractors.map((contractor) => (
          <ContractorCard
            key={contractor.id}
            contractor={contractor}
            onOpenQuoteModal={(c) => setActiveQuoteContractor(c)}
          />
        ))}
      </div>

      {/* Quote Request Modal */}
      <QuoteRequestModal
        contractor={activeQuoteContractor}
        isOpen={!!activeQuoteContractor}
        onClose={() => setActiveQuoteContractor(null)}
      />
    </div>
  );
};
