import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MessageSquare, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { Contractor } from '../../types';

interface ContractorCardProps {
  contractor: Contractor;
  onOpenQuoteModal?: (contractor: Contractor) => void;
}

export const ContractorCard: React.FC<ContractorCardProps> = ({ contractor }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all h-[260px] select-none">
      {/* Cover Image + Overlay Verified Badge & Rating */}
      <div className="relative h-28 overflow-hidden bg-slate-900 shrink-0">
        <img
          src={contractor.coverImage}
          alt={contractor.businessName}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          <span className="bg-slate-900/80 text-amber-300 text-[9px] font-black px-2 py-0.5 rounded-md backdrop-blur-md flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-amber-400" />
            Verified {contractor.badgeTier}
          </span>
        </div>

        {/* Rating Floating Pill */}
        <div className="absolute top-2 right-2 bg-white text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
          <span>{contractor.rating}</span>
          <span className="text-slate-400 font-normal">({contractor.reviewCount})</span>
        </div>

        {/* Name & City on Image Bottom */}
        <div className="absolute bottom-2 left-3 right-3 text-white">
          <h3 className="text-xs font-black truncate leading-tight">{contractor.name}</h3>
          <p className="text-[10px] text-slate-300 font-medium truncate flex items-center gap-1">
            <MapPin className="w-2.5 h-2.5 text-blue-400" />
            {contractor.city} • {contractor.experienceYears} Yrs Exp
          </p>
        </div>
      </div>

      {/* Middle Specs */}
      <div className="p-2.5 flex items-center justify-between text-xs bg-slate-50 border-y border-slate-100 font-semibold">
        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 font-bold uppercase block">WTGCA ID</span>
          <span className="text-slate-800 text-[11px] font-bold truncate block max-w-[120px]">{contractor.associationId}</span>
        </div>

        <div className="text-right space-y-0.5">
          <span className="text-[9px] text-slate-400 font-bold uppercase block">Rate Range</span>
          <span className="text-blue-700 font-extrabold text-[11px]">
            ₹{contractor.pricePerSqFtMin} - ₹{contractor.pricePerSqFtMax} <span className="text-[9px] text-slate-400 font-normal">/ sqft</span>
          </span>
        </div>
      </div>

      {/* Bottom Actions: View Profile, Review & Chat */}
      <div className="p-2 bg-white grid grid-cols-3 gap-1.5 shrink-0">
        <button
          onClick={() => navigate(`/customer/contractor/${contractor.id}`)}
          className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold rounded-xl transition-colors flex items-center justify-center gap-1 truncate"
        >
          <span>Profile</span>
          <ArrowRight className="w-2.5 h-2.5 text-slate-500 shrink-0" />
        </button>

        <button
          onClick={() => navigate('/customer/review', { state: { contractorId: contractor.id } })}
          className="py-1.5 px-2 bg-amber-50 hover:bg-amber-100 text-amber-800 text-[10px] font-bold rounded-xl border border-amber-300 transition-all shadow-xs flex items-center justify-center gap-1 truncate"
        >
          <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500 shrink-0" />
          <span>Review</span>
        </button>

        <button
          onClick={() => navigate(`/customer/chat/${contractor.id}`)}
          className="py-1.5 px-2 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-1 truncate"
        >
          <MessageSquare className="w-2.5 h-2.5 text-amber-300 shrink-0" />
          <span>Chat</span>
        </button>
      </div>
    </div>
  );
};
