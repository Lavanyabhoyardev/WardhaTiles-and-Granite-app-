import React, { useState, useRef } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Award, X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import subscriptionsData from '../../data/subscriptions.json';
import { BadgeTier } from '../../types';
import { getTranslation } from '../../utils/appTranslations';

export const SubscriptionPage: React.FC = () => {
  const { activeSubscriptionTier, setActiveSubscriptionTier, showToast, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState<any | null>(null);
  
  // Track active slide / tab
  const initialIndex = subscriptionsData.findIndex((p) => p.tier === activeSubscriptionTier);
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex >= 0 ? initialIndex : 1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleConfirmPayment = () => {
    if (selectedPlanForUpgrade) {
      setActiveSubscriptionTier(selectedPlanForUpgrade.tier as BadgeTier);
      showToast(`Upgraded to WTGCA ${selectedPlanForUpgrade.name}!`);
      setSelectedPlanForUpgrade(null);
    }
  };

  const scrollToPlan = (index: number) => {
    setActiveIndex(index);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const child = container.children[index] as HTMLElement;
      if (child) {
        child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  return (
    <div className="space-y-5 pb-16 font-['Inter',sans-serif] text-slate-900 select-none max-w-md mx-auto sm:max-w-xl">
      {/* Top Header */}
      <div className="text-center space-y-1.5 pt-1 px-4">
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200">
          <Award className="w-3 h-3" />
          <span>WTGCA Association Membership</span>
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{t.membershipPlans}</h1>
        <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
          {t.membershipSub}
        </p>
      </div>

      {/* Plan Navigation Pill Tabs */}
      <div className="flex items-center justify-center p-1 bg-slate-100 rounded-2xl mx-4 gap-1 text-xs">
        {subscriptionsData.map((plan, idx) => {
          const isSelected = activeIndex === idx;
          const isCurrentTier = activeSubscriptionTier === plan.tier;
          return (
            <button
              key={plan.id}
              onClick={() => scrollToPlan(idx)}
              className={`flex-1 py-2 px-2 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-1 ${
                isSelected
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{plan.tier}</span>
              {plan.isPopular && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title="Most Popular" />
              )}
              {isCurrentTier && (
                <span className="text-[9px] px-1 py-0.2 bg-emerald-100 text-emerald-800 rounded font-bold">
                  Active
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Horizontal Snap Scroll Carousel (1 Large Card per View) */}
      <div className="relative px-4">
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 pt-1"
          onScroll={(e) => {
            const container = e.currentTarget;
            const scrollPos = container.scrollLeft;
            const cardWidth = container.clientWidth * 0.9;
            if (cardWidth > 0) {
              const newIndex = Math.round(scrollPos / cardWidth);
              if (newIndex >= 0 && newIndex < subscriptionsData.length && newIndex !== activeIndex) {
                setActiveIndex(newIndex);
              }
            }
          }}
        >
          {subscriptionsData.map((plan, idx) => {
            const isActiveCurrentPlan = activeSubscriptionTier === plan.tier;
            const isFocused = activeIndex === idx;

            return (
              <div
                key={plan.id}
                className={`w-[92%] sm:w-full shrink-0 snap-center rounded-3xl p-5 bg-white border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                  isFocused || isActiveCurrentPlan
                    ? 'border-blue-600 border-2 shadow-md'
                    : 'border-slate-200 shadow-xs opacity-90'
                }`}
              >
                {/* Card Header */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                      </div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
                        {plan.tier} Membership Tier
                      </span>
                    </div>

                    {/* Badge INSIDE card header */}
                    {plan.isPopular ? (
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold flex items-center gap-1 shrink-0">
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        <span>Most Popular</span>
                      </span>
                    ) : isActiveCurrentPlan ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold shrink-0">
                        {t.currentPlan}
                      </span>
                    ) : null}
                  </div>

                  {/* Pricing & Validity */}
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl font-black text-slate-900">
                        {plan.pricePerYear === 0 ? 'FREE' : `₹${plan.pricePerYear.toLocaleString('en-IN')}`}
                      </span>
                      {plan.pricePerYear > 0 && (
                        <span className="text-xs text-slate-500 font-semibold ml-1">/ year</span>
                      )}
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">{t.validity}</span>
                      <span className="text-xs font-bold text-blue-700">12 Months</span>
                    </div>
                  </div>

                  {/* 4-6 Benefits */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {t.includedBenefits}
                    </span>
                    <ul className="space-y-2 text-xs text-slate-700 font-medium">
                      {plan.features.slice(0, 6).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Compact CTA Button */}
                <div className="pt-2">
                  {isActiveCurrentPlan ? (
                    <button
                      disabled
                      className="w-full py-2.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-200 flex items-center justify-center gap-1.5 cursor-default"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{t.currentPlan}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setSelectedPlanForUpgrade(plan)}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1"
                    >
                      <span>{t.choosePlan} ({plan.tier})</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Swipe Indicators / Navigation Arrows */}
        <div className="flex items-center justify-between pt-2 px-2">
          <button
            onClick={() => scrollToPlan(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            className={`p-1.5 rounded-full border text-slate-600 transition-colors ${
              activeIndex === 0 ? 'opacity-30 cursor-not-allowed border-slate-200' : 'bg-white border-slate-300 hover:bg-slate-50'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {subscriptionsData.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => scrollToPlan(dotIdx)}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === dotIdx ? 'w-5 bg-blue-600' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => scrollToPlan(Math.min(subscriptionsData.length - 1, activeIndex + 1))}
            disabled={activeIndex === subscriptionsData.length - 1}
            className={`p-1.5 rounded-full border text-slate-600 transition-colors ${
              activeIndex === subscriptionsData.length - 1
                ? 'opacity-30 cursor-not-allowed border-slate-200'
                : 'bg-white border-slate-300 hover:bg-slate-50'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Simulated Payment Confirmation Modal */}
      {selectedPlanForUpgrade && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Confirm Subscription Upgrade</h3>
              </div>
              <button onClick={() => setSelectedPlanForUpgrade(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-2 border border-slate-200">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-500">Plan Name:</span>
                <span className="font-bold text-slate-900">{selectedPlanForUpgrade.name}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-slate-500">Annual Dues:</span>
                <span className="font-bold text-blue-700">₹{selectedPlanForUpgrade.pricePerYear.toLocaleString('en-IN')} / year</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Tax Status:</span>
                <span>Zero GST / Direct Annual Membership</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700 block">Payment Method</span>
              <div className="p-2.5 border border-blue-200 bg-blue-50/50 rounded-xl font-semibold text-blue-900 flex items-center justify-between">
                <span>UPI / Netbanking / WTGCA Counter</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
            </div>

            <button
              onClick={handleConfirmPayment}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs"
            >
              Confirm & Activate Plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
