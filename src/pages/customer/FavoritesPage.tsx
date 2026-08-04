import React, { useState } from 'react';
import { Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { ContractorCard } from '../../components/customer/ContractorCard';
import { QuoteRequestModal } from '../../components/customer/QuoteRequestModal';
import { Contractor } from '../../types';
import { Link } from 'react-router-dom';

export const FavoritesPage: React.FC = () => {
  const { favorites, contractors } = useRole();
  const [activeQuoteContractor, setActiveQuoteContractor] = useState<Contractor | null>(null);

  const favoritedContractors = contractors.filter((c) => favorites.includes(c.id));

  return (
    <div className="space-y-8 pb-16">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full border border-rose-200 flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-rose-600" />
            Bookmarked List
          </span>
          <span className="text-xs text-slate-500 font-semibold">{favoritedContractors.length} Contractors Saved</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Saved Contractors</h1>
        <p className="text-sm text-slate-600">Quick access to your preferred WTGCA verified tile & granite specialists.</p>
      </div>

      {favoritedContractors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoritedContractors.map((contractor) => (
            <ContractorCard
              key={contractor.id}
              contractor={contractor}
              onOpenQuoteModal={(c) => setActiveQuoteContractor(c)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-4">
          <Heart className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No saved contractors yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click the heart icon on any contractor card to bookmark them here for easy comparison and quote requests.
          </p>
          <Link
            to="/customer/contractors"
            className="inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Explore Directory
          </Link>
        </div>
      )}

      {/* Quote Request Modal */}
      <QuoteRequestModal
        contractor={activeQuoteContractor}
        isOpen={!!activeQuoteContractor}
        onClose={() => setActiveQuoteContractor(null)}
      />
    </div>
  );
};
