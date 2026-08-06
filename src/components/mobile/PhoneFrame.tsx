import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Signal, Battery, Layers, ShieldCheck, UserCheck, Building2, Sparkles, Smartphone } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const { role, setRole } = useRole();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 sm:p-8 font-['Inter',sans-serif] relative overflow-hidden select-none">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Presentation Canvas Header */}
      <div className="max-w-xl text-center space-y-2 mb-6 z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>WTGCA Native Android Prototype</span>
          <span className="text-slate-600">•</span>
          <span className="text-amber-400 font-mono">390x844 Viewport</span>
        </div>

        <div className="flex items-center justify-center gap-3 pt-1">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Layers className="w-4 h-4" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Wardha Tiles & Granite App
          </h1>
        </div>

        {/* Quick Role Switcher on Desktop Canvas (outside phone) */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <span className="text-xs text-slate-400 font-semibold">Active Portal:</span>
          <div className="bg-slate-900/90 p-1 rounded-2xl border border-slate-800 flex items-center gap-1 shadow-lg">
            <button
              onClick={() => setRole('customer')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                role === 'customer'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              Customer App
            </button>
            <button
              onClick={() => setRole('contractor')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                role === 'contractor'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Contractor App
            </button>
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/40"
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              Admin Web Portal
            </Link>
          </div>
        </div>
      </div>

      {/* HARDWARE PHONE MOCKUP CONTAINER */}
      <div className="relative z-20 transition-transform duration-300">
        {/* Outer Titanium Bezel */}
        <div className="w-[390px] h-[820px] sm:w-[410px] sm:h-[844px] bg-slate-900 rounded-[52px] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.8),0_0_0_12px_#1e293b,0_0_0_14px_#0f172a] relative border border-slate-700/50">

          {/* Side Hardware Buttons */}
          {/* Mute Switch */}
          <div className="absolute top-24 -left-[16px] w-[4px] h-7 bg-slate-700 rounded-l-md" />
          {/* Volume Up */}
          <div className="absolute top-36 -left-[16px] w-[4px] h-12 bg-slate-700 rounded-l-md" />
          {/* Volume Down */}
          <div className="absolute top-52 -left-[16px] w-[4px] h-12 bg-slate-700 rounded-l-md" />
          {/* Power Button */}
          <div className="absolute top-40 -right-[16px] w-[4px] h-16 bg-slate-700 rounded-r-md" />

          {/* INNER PHONE SCREEN CONTAINER */}
          <div className="w-full h-full bg-[#F8FAFC] rounded-[42px] overflow-hidden relative flex flex-col justify-between text-slate-900 border border-slate-800/40">

            {/* STATUS BAR (Top inside phone screen) */}
            <div className="h-10 bg-slate-900 text-white px-7 flex items-center justify-between text-xs font-bold z-50 shrink-0 select-none border-b border-slate-800/60">
              {/* Clock */}
              <span className="text-[11px] font-semibold text-slate-200">9:41</span>

              {/* Dynamic Island / Camera Cutout */}
              <div className="w-24 h-4 bg-black rounded-full flex items-center justify-end px-2 gap-1.5 shadow-inner">
                <div className="w-2 h-2 rounded-full bg-blue-900/60 ring-1 ring-blue-500/40" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Status Icons */}
              <div className="flex items-center gap-1.5 text-slate-300">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* PHONE SCREEN MAIN APP CONTENT AREA */}
            <div className="flex-1 overflow-y-auto relative flex flex-col justify-between scrollbar-none bg-[#F8FAFC]">
              {children}
            </div>

            {/* ANDROID HOME INDICATOR (Bottom Bar inside phone screen) */}
            <div className="h-4 bg-slate-900 flex items-center justify-center shrink-0 z-50">
              <div className="w-32 h-1 bg-slate-600 rounded-full" />
            </div>

          </div>
        </div>
      </div>

      {/* Presentation Canvas Footer Instructions */}
      <div className="mt-6 text-center text-xs text-slate-500 font-medium z-10 flex items-center gap-2">
        <Smartphone className="w-4 h-4 text-blue-400" />
        <span>Click tabs & buttons inside the smartphone screen to navigate app</span>
      </div>
    </div>
  );
};
