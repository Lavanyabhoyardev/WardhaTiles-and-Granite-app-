import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, ShieldCheck, Download, Share2, RotateCw } from 'lucide-react';
import { Contractor } from '../../types';
import { useRole } from '../../context/RoleContext';

interface DigitalMembershipCardProps {
  contractor: Contractor;
}

export const DigitalMembershipCard: React.FC<DigitalMembershipCardProps> = ({ contractor }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { showToast } = useRole();

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast('WTGCA Digital Membership Card downloaded!');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: `${contractor.name} - WTGCA Verified`,
        text: `Official WTGCA card for ${contractor.name}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      showToast('WTGCA Digital ID link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-3 font-['Inter',sans-serif] text-slate-900">
      {/* CARD WRAPPER - Occupies around 55-60% width on mobile */}
      <div className="perspective-1000 max-w-[260px] mx-auto">
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative w-full h-[175px] rounded-2xl cursor-pointer transform-style-3d shadow-sm"
        >
          {/* FRONT SIDE */}
          <div
            className={`absolute inset-0 w-full h-full p-3.5 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between ${
              isFlipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            } transition-opacity duration-200`}
          >
            {/* Top Row: Association Logo & Verified Badge */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded bg-blue-600 text-white font-bold text-[9px] flex items-center justify-center">
                  W
                </div>
                <span className="text-[10px] font-bold text-slate-900 tracking-tight">WTGCA MEMBER</span>
              </div>
              <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-semibold rounded flex items-center gap-0.5 border border-emerald-200">
                <ShieldCheck className="w-2.5 h-2.5" /> Verified
              </span>
            </div>

            {/* Middle Row: Contractor Details */}
            <div className="flex items-center gap-2.5 py-1">
              <img
                src={contractor.photo}
                alt={contractor.name}
                className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
              />
              <div className="space-y-0.5 min-w-0">
                <h3 className="text-xs font-bold text-slate-900 truncate">{contractor.name}</h3>
                <p className="text-[10px] text-slate-500 truncate">{contractor.city} • {contractor.experienceYears} Yrs Exp</p>
                <span className="text-[9px] font-medium text-blue-600 block">ID: {contractor.associationId}</span>
              </div>
            </div>

            {/* Bottom Row: Validity & Tier */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[9px]">
              <span className="font-medium text-slate-500">Tier: <strong className="text-slate-800 font-semibold">{contractor.badgeTier}</strong></span>
              <span className="font-semibold text-emerald-600">Valid 2027</span>
            </div>
          </div>

          {/* BACK SIDE (QR CODE) */}
          <div
            className={`absolute inset-0 w-full h-full p-3.5 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-between rotate-180 ${
              !isFlipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            } transition-opacity duration-200`}
          >
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-900">Digital Seal QR</p>
              <p className="text-[8px] text-slate-400">Scan for legal credentials</p>
            </div>

            <div className="p-1.5 bg-slate-50 rounded-xl border border-slate-200">
              <QrCode className="w-16 h-16 text-slate-800" />
            </div>

            <span className="text-[8px] font-mono text-slate-500">ID: {contractor.associationId}</span>
          </div>
        </motion.div>
      </div>

      {/* COMPACT BUTTONS BELOW CARD */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl flex items-center gap-1 transition-colors"
        >
          <RotateCw className="w-3.5 h-3.5 text-blue-600" />
          <span>Flip</span>
        </button>

        <button
          onClick={handleDownload}
          className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-xs transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </button>

        <button
          onClick={handleShare}
          className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl flex items-center gap-1 transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};
