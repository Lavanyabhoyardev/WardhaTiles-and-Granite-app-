import React, { useState } from 'react';
import { Calculator, ArrowRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CostCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [selectedStone, setSelectedStone] = useState<'granite' | 'vitrified' | 'marble' | 'epoxy'>('granite');
  const [sqft, setSqft] = useState<number>(1000);

  const stoneRates = {
    granite: { name: 'Black Galaxy / Rajasthan Granite', rateMin: 70, rateMax: 180, unit: 'sq.ft' },
    vitrified: { name: '800x1600mm Vitrified Tiles', rateMin: 45, rateMax: 110, unit: 'sq.ft' },
    marble: { name: 'Italian Marble & Diamond Polish', rateMin: 120, rateMax: 320, unit: 'sq.ft' },
    epoxy: { name: 'Epoxy Grouting & Waterproofing', rateMin: 35, rateMax: 85, unit: 'sq.ft' },
  };

  const currentStone = stoneRates[selectedStone];
  const minCost = sqft * currentStone.rateMin;
  const maxCost = sqft * currentStone.rateMax;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 text-white shadow-2xl relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
            <Calculator className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Smart Budget Estimator
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Calculate Your Stonework Project Cost
            </h3>
          </div>
        </div>

        {/* Stone selector tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(['granite', 'vitrified', 'marble', 'epoxy'] as const).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedStone(key)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold capitalize transition-all ${
                selectedStone === key
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-105'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* Sqft Slider & Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-blue-200">Total Project Floor / Wall Area:</span>
            <span className="text-amber-300 font-extrabold text-sm">{sqft} Sq.Ft</span>
          </div>
          <input
            type="range"
            min="100"
            max="10000"
            step="50"
            value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            className="w-full h-2 bg-blue-900 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
          <div className="flex justify-between text-[10px] text-blue-300">
            <span>100 sq.ft (Bathroom)</span>
            <span>1,000 sq.ft (Flat)</span>
            <span>5,000+ sq.ft (Villa)</span>
          </div>
        </div>

        {/* Calculated Result Box */}
        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-blue-200 block font-medium">Estimated Material + Labor Budget:</span>
            <div className="text-2xl sm:text-3xl font-black text-amber-300 tracking-tight">
              ₹{minCost.toLocaleString('en-IN')} - ₹{maxCost.toLocaleString('en-IN')}
            </div>
            <span className="text-[11px] text-slate-300 font-medium">
              Average Wardha market rate: ₹{currentStone.rateMin}-{currentStone.rateMax} / sq.ft
            </span>
          </div>

          <button
            onClick={() => navigate('/customer/contractors')}
            className="w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-2xl shadow-xl shadow-amber-400/20 transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
          >
            <span>Find Contractors for this Budget</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
