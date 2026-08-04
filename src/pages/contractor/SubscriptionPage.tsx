import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Sparkles, Award, ArrowRight, X } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import subscriptionsData from '../../data/subscriptions.json';
import { BadgeTier } from '../../types';

export const SubscriptionPage: React.FC = () => {
  const { activeSubscriptionTier, setActiveSubscriptionTier, showToast } = useRole();
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState<any | null>(null);

  const handleConfirmPayment = () => {
    if (selectedPlanForUpgrade) {
      setActiveSubscriptionTier(selectedPlanForUpgrade.tier as BadgeTier);
      showToast(`Subscription upgraded successfully to WTGCA ${selectedPlanForUpgrade.name}!`);
      setSelectedPlanForUpgrade(null);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="text-center space-y-2 max-w-xl mx-auto border-b border-slate-200 pb-4">
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 inline-flex items-center gap-1">
          <Award className="w-3.5 h-3.5" />
          WTGCA Association Membership Dues
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Subscription Plans & Perks</h1>
        <p className="text-sm text-slate-500">
          Elevate your stonework business with priority lead placement, official verified association badges, and commercial contract access.
        </p>
      </div>

      {/* Plans Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {subscriptionsData.map((plan) => {
          const isActive = activeSubscriptionTier === plan.tier;
          return (
            <div
              key={plan.id}
              className={`glass-card rounded-3xl p-8 bg-white border transition-all duration-300 relative flex flex-col justify-between ${
                plan.isPopular
                  ? 'border-amber-400 shadow-2xl scale-105 ring-2 ring-amber-400/50'
                  : 'border-slate-200 shadow-md'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                  Most Popular For Contractors
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{plan.tier} Tier</span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">
                      {plan.pricePerYear === 0 ? 'FREE' : `₹${plan.pricePerYear.toLocaleString('en-IN')}`}
                    </span>
                    {plan.pricePerYear > 0 && <span className="text-xs text-slate-500 font-semibold">/ year</span>}
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-slate-600 font-medium border-t border-slate-100 pt-4">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                {isActive ? (
                  <button
                    disabled
                    className="w-full py-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-2xl border border-emerald-300 flex items-center justify-center gap-1.5 cursor-default"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Current Active Plan
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedPlanForUpgrade(plan)}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all"
                  >
                    Upgrade to {plan.tier}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Payment Renewal Modal */}
      {selectedPlanForUpgrade && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">WTGCA Membership Dues Payment</h3>
              </div>
              <button onClick={() => setSelectedPlanForUpgrade(null)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl text-xs space-y-2 border border-slate-200">
              <div className="flex justify-between font-semibold">
                <span>Selected Plan:</span>
                <span className="font-bold text-slate-900">{selectedPlanForUpgrade.name}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Annual Dues:</span>
                <span className="font-bold text-blue-700">₹{selectedPlanForUpgrade.pricePerYear.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-[10px]">
                <span>GST Tax (18% Included):</span>
                <span>Wardha Secretariat Accounts</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-700 block">Simulated Payment Method</span>
              <div className="p-3 border border-blue-500 bg-blue-50/50 rounded-xl text-xs font-bold text-blue-900 flex items-center justify-between">
                <span>UPI / Netbanking / WTGCA Counter</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
            </div>

            <button
              onClick={handleConfirmPayment}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-emerald-500/20"
            >
              Confirm & Activate Plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
