import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import { BadgeTier } from '../../types';

interface VerifiedBadgeProps {
  tier?: BadgeTier;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  tier = 'Gold',
  showText = true,
  size = 'md',
}) => {
  const getTierStyles = () => {
    switch (tier) {
      case 'Gold':
        return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-amber-500/20';
      case 'Silver':
        return 'bg-gradient-to-r from-slate-400 to-slate-600 text-white shadow-slate-500/20';
      case 'Bronze':
        return 'bg-gradient-to-r from-amber-700 to-amber-900 text-white shadow-amber-900/20';
      default:
        return 'bg-blue-600 text-white';
    }
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full shadow-md ${getTierStyles()} ${textSizes[size]}`}
      title={`WTGCA Official ${tier} Verified Contractor`}
    >
      <ShieldCheck className={iconSizes[size]} />
      {showText && <span>WTGCA {tier} Verified</span>}
    </span>
  );
};
