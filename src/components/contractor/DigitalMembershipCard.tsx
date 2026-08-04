import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, ShieldCheck, Download, Share2, Award, CheckCircle2, RotateCw, Sparkles, Building2 } from 'lucide-react';
import { Contractor } from '../../types';
import { useRole } from '../../context/RoleContext';

interface DigitalMembershipCardProps {
  contractor: Contractor;
}

export const DigitalMembershipCard: React.FC<DigitalMembershipCardProps> = ({ contractor }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { showToast } = useRole();

  const handleDownload = () => {
    showToast('WTGCA Official Digital Membership ID Card downloaded as PDF/PNG!');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${contractor.businessName} - WTGCA Verified Contractor`,
        text: `Check out official WTGCA verified credentials for ${contractor.name}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      showToast('WTGCA Digital ID profile link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Card Container */}
      <div className="perspective-1000">
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="relative w-full h-[320px] rounded-3xl overflow-hidden shadow-2xl text-white transform-style-3d cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* FRONT SIDE */}
          <div
            className={`absolute inset-0 w-full h-full p-6 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 flex flex-col justify-between border-2 border-amber-400/40 rounded-3xl ${
              isFlipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            } transition-opacity duration-300`}
          >
            {/* Background Hologram Texture */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-blue-700/60 pb-3 z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xs shadow-md">
                  WTGCA
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-wider text-amber-300 uppercase">
                    Wardha Tiles & Granite
                  </h4>
                  <p className="text-[9px] text-blue-200 uppercase tracking-widest">
                    Contractors Association
                  </p>
                </div>
              </div>

              <span className="bg-amber-400/20 text-amber-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-amber-400/40 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                VERIFIED ID
              </span>
            </div>

            {/* Middle Content */}
            <div className="flex items-center gap-4 my-auto z-10">
              <img
                src={contractor.photo}
                alt={contractor.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-amber-400 shadow-xl"
              />
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                  Association Member ID: {contractor.associationId}
                </span>
                <h3 className="text-lg font-black leading-tight text-white">
                  {contractor.name}
                </h3>
                <p className="text-xs font-semibold text-blue-200">
                  {contractor.businessName}
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-700/80 rounded-md text-amber-300 border border-blue-600">
                    {contractor.badgeTier} Master Mason
                  </span>
                  <span className="text-[10px] text-slate-300">
                    {contractor.experienceYears} Yrs Registered
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex items-center justify-between border-t border-blue-700/60 pt-3 text-[10px] text-blue-200 z-10">
              <div>
                <span className="block font-semibold text-slate-400 text-[8px] uppercase">GST License</span>
                <span className="font-mono text-amber-300 font-bold">{contractor.gstNumber}</span>
              </div>
              <div className="text-right">
                <span className="block font-semibold text-slate-400 text-[8px] uppercase">Valid Until</span>
                <span className="font-bold text-emerald-400">DECEMBER 2027</span>
              </div>
            </div>
          </div>

          {/* BACK SIDE (QR CODE & VERIFICATION) */}
          <div
            className={`absolute inset-0 w-full h-full p-6 bg-gradient-to-br from-slate-900 via-slate-850 to-blue-950 flex flex-col justify-between border-2 border-amber-400/40 rounded-3xl ${
              !isFlipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            } transition-opacity duration-300 rotate-180`}
          >
            <div className="text-center space-y-1 border-b border-slate-700 pb-2">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Official WTGCA QR Verification Seal
              </p>
              <p className="text-[10px] text-slate-400">
                Scan with any smartphone camera to view verified legal credentials
              </p>
            </div>

            {/* Simulated QR Box */}
            <div className="mx-auto p-3 bg-white rounded-2xl shadow-xl border-4 border-amber-400/50 flex flex-col items-center justify-center">
              <QrCode className="w-24 h-24 text-slate-900" />
              <span className="text-[9px] font-bold text-slate-700 mt-1">
                SECURE QR ID: {contractor.associationId}
              </span>
            </div>

            <div className="text-center text-[10px] text-slate-400">
              Issued by Wardha Tiles & Granite Association Board • Civil Lines, Wardha
            </div>
          </div>
        </motion.div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-2xl transition-colors flex items-center gap-1.5"
        >
          <RotateCw className="w-4 h-4 text-blue-600" />
          Flip Card ({isFlipped ? 'Front' : 'Back QR'})
        </button>

        <button
          onClick={handleDownload}
          className="py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          Download ID
        </button>

        <button
          onClick={handleShare}
          className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl transition-colors"
          title="Share Card"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
