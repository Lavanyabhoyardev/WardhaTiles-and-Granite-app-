import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Heart,
  MessageSquare,
  Calculator,
  AlertCircle,
  Flag,
  ShieldCheck,
  Star,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { RatingStars } from '../../components/common/RatingStars';
import { QuoteRequestModal } from '../../components/customer/QuoteRequestModal';
import reviewsData from '../../data/reviews.json';
import categoriesData from '../../data/categories.json';

export const ContractorDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { contractors, projects, reviews, toggleFavorite, isFavorite, showToast } = useRole();

  const contractor = contractors.find((c) => c.id === id) || contractors[0];
  const favorited = isFavorite(contractor.id);
  const contractorProjects = projects.filter((p) => p.contractorId === contractor.id || p.contractorId === 'c1');
  const contractorReviews = reviews.filter((r) => r.contractorId === contractor.id || r.contractorId === 'c1');

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);
  const [showMoreDetails, setShowMoreDetails] = useState(false);

  const handleReport = () => {
    showToast('Report submitted to WTGCA Ethics Board.');
  };

  const handleComplaint = () => {
    navigate('/customer/complaints', { state: { selectedContractor: contractor.businessName } });
  };

  return (
    <div className="space-y-4 pb-20 relative font-['Inter',sans-serif]">
      {/* 1. HEADER */}
      <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
        <div className="relative h-36 bg-slate-900">
          <img
            src={contractor.coverImage}
            alt={contractor.businessName}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

          <button
            onClick={() => toggleFavorite(contractor.id)}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
              favorited ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
          </button>

          <div className="absolute bottom-3 left-3 right-3 flex items-end gap-3 text-white">
            <img
              src={contractor.photo}
              alt={contractor.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-md shrink-0"
            />
            <div className="space-y-0.5 min-w-0">
              <span className="bg-amber-400/20 text-amber-300 text-[9px] font-black px-2 py-0.5 rounded border border-amber-400/40 inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-amber-400" />
                Verified {contractor.badgeTier}
              </span>
              <h1 className="text-sm font-black truncate">{contractor.businessName}</h1>
              <p className="text-[10px] text-slate-300 font-medium truncate">
                {contractor.name} • {contractor.experienceYears} Yrs Exp • {contractor.city}
              </p>
            </div>
          </div>
        </div>

        {/* PRICE RANGE & RATING BAR */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 font-bold text-slate-900">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>{contractor.rating}</span>
            <span className="text-[10px] text-slate-400 font-normal">({contractor.reviewCount} reviews)</span>
          </div>

          <div className="text-right">
            <span className="text-[9px] text-slate-400 font-bold uppercase block">Starting Rate</span>
            <span className="font-extrabold text-blue-700">
              ₹{contractor.pricePerSqFtMin} - ₹{contractor.pricePerSqFtMax} <span className="text-[9px] text-slate-400 font-normal">/ sqft</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. GALLERY */}
      <div className="space-y-2">
        <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Project Gallery</h3>
        <div className="grid grid-cols-3 gap-2">
          {contractorProjects.slice(0, 3).map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedGalleryImg(proj.mainImage)}
              className="bg-slate-100 rounded-xl overflow-hidden h-20 cursor-pointer border border-slate-200"
            >
              <img src={proj.mainImage} alt={proj.title} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. ABOUT */}
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-1.5 text-xs">
        <h3 className="font-black text-slate-800 uppercase text-[10px] tracking-wider">About</h3>
        <p className="text-slate-600 leading-relaxed font-medium text-xs">{contractor.bio}</p>
      </div>

      {/* 4. SERVICES */}
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2 text-xs">
        <h3 className="font-black text-slate-800 uppercase text-[10px] tracking-wider">Services</h3>
        <div className="flex flex-wrap gap-1.5">
          {contractor.specialties.map((specId) => {
            const cat = categoriesData.find((c) => c.id === specId);
            return (
              <span key={specId} className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg border border-blue-200 font-bold text-[10px]">
                {cat?.name || specId}
              </span>
            );
          })}
        </div>
      </div>

      {/* 5. REVIEWS */}
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <h3 className="font-black text-slate-800 uppercase text-[10px] tracking-wider">Customer Reviews</h3>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full">
              {contractorReviews.length}
            </span>
          </div>
          <button
            onClick={() => navigate('/customer/review', { state: { contractorId: contractor.id } })}
            className="px-3 py-1 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-xs flex items-center gap-1 transition-transform active:scale-95"
          >
            <Star className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>Give Review</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {contractorReviews.map((rev) => (
            <div key={rev.id} className="p-3 bg-slate-50 rounded-2xl space-y-1.5 border border-slate-100">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-900">{rev.customerName}</span>
                <div className="flex items-center gap-1">
                  <RatingStars rating={rev.rating} size="sm" />
                  <span className="text-[9px] text-slate-400 font-medium ml-1">{rev.date}</span>
                </div>
              </div>

              {rev.reason && (
                <div className="inline-block bg-rose-100 text-rose-800 text-[9px] font-extrabold px-2 py-0.5 rounded border border-rose-200">
                  Reason: {rev.reason}
                </div>
              )}

              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{rev.comment}</p>

              {rev.photos && rev.photos.length > 0 && (
                <div className="flex items-center gap-1.5 pt-1 overflow-x-auto scrollbar-none">
                  {rev.photos.map((pUrl, i) => (
                    <img
                      key={i}
                      src={pUrl}
                      alt="Review proof"
                      onClick={() => setSelectedGalleryImg(pUrl)}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200 cursor-pointer"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* EXPANDABLE SECTION (Hidden Info) */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
        <button
          onClick={() => setShowMoreDetails(!showMoreDetails)}
          className="w-full p-3 flex items-center justify-between text-xs font-bold text-slate-700"
        >
          <span>More Verification Details & Terms</span>
          {showMoreDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showMoreDetails && (
          <div className="p-3.5 border-t border-slate-200 text-xs space-y-2 text-slate-600 bg-white">
            <p>GST License: <span className="font-mono font-bold text-slate-900">{contractor.gstNumber}</span></p>
            <p>WTGCA Registration ID: <span className="font-bold text-slate-900">{contractor.associationId}</span></p>
            <p>Total Installed Volume: <span className="font-bold text-slate-900">{(contractor.totalSqftInstalled / 1000).toFixed(0)}k Sq.Ft</span></p>
          </div>
        )}
      </div>

      {/* 6. BUTTONS: CHAT, REQUEST QUOTE, GIVE REVIEW, COMPLAINT, REPORT */}
      <div className="space-y-2 pt-1">
        <button
          onClick={() => navigate('/customer/review', { state: { contractorId: contractor.id } })}
          className="w-full py-3 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-950 font-black text-xs rounded-2xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-98"
        >
          <Star className="w-4 h-4 fill-slate-950 text-slate-950" />
          <span>Write a Customer Review</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => navigate(`/customer/chat/${contractor.id}`)}
            className="py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-2xl shadow-md flex items-center justify-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4 text-amber-300" />
            <span>Chat Now</span>
          </button>

          <button
            onClick={() => setIsQuoteModalOpen(true)}
            className="py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black rounded-2xl shadow-md flex items-center justify-center gap-1.5"
          >
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>Request Quote</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            onClick={handleComplaint}
            className="py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl border border-amber-300 flex items-center justify-center gap-1"
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>File Complaint</span>
          </button>

          <button
            onClick={handleReport}
            className="py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl border border-rose-200 flex items-center justify-center gap-1"
          >
            <Flag className="w-3.5 h-3.5 text-rose-600" />
            <span>Report Profile</span>
          </button>
        </div>
      </div>

      {/* Quote Modal */}
      <QuoteRequestModal
        contractor={contractor}
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />

      {/* Gallery Modal */}
      {selectedGalleryImg && (
        <div
          onClick={() => setSelectedGalleryImg(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <img src={selectedGalleryImg} alt="Gallery view" className="max-w-xs max-h-[70vh] rounded-2xl object-contain shadow-2xl" />
        </div>
      )}
    </div>
  );
};
