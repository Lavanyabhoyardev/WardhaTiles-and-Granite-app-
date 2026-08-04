import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Layers, ShieldCheck, UserCheck, Building2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useRole } from '../context/RoleContext';

export const GatewayPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleSelectRole = (role: 'customer' | 'contractor') => {
    setRole(role);
    if (role === 'customer') {
      navigate('/customer');
    } else {
      navigate('/contractor');
    }
  };

  return (
    <div className="min-h-full flex flex-col justify-between p-4 space-y-6 text-slate-900 font-['Inter',sans-serif]">
      {/* Mobile App Header */}
      <div className="text-center space-y-3 pt-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-500/30">
          <Layers className="w-7 h-7" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-extrabold uppercase">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          Wardha Stoneworks Official App
        </div>

        <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
          WTGCA Association Portal
        </h1>

        <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
          Choose your role to enter the Wardha Tiles & Granite Contractors Association mobile platform.
        </p>
      </div>

      {/* Role Selector Cards */}
      <div className="space-y-4 my-auto">
        {/* CUSTOMER APP CARD */}
        <motion.div
          whileTap={{ scale: 0.98 }}
          onClick={() => handleSelectRole('customer')}
          className="p-5 rounded-3xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white shadow-xl cursor-pointer space-y-3 border border-blue-700 relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-white/10 text-amber-300 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-amber-300 uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full">
              CUSTOMER
            </span>
          </div>

          <div>
            <h2 className="text-lg font-black tracking-tight">I Want to Hire a Contractor</h2>
            <p className="text-[11px] text-blue-200 leading-relaxed pt-1">
              Find verified Wardha granite & tile masons, calculate sq.ft costs, and request rate quotes.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs font-bold text-amber-300">
            <span>Enter Customer App</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* CONTRACTOR APP CARD */}
        <motion.div
          whileTap={{ scale: 0.98 }}
          onClick={() => handleSelectRole('contractor')}
          className="p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white shadow-xl cursor-pointer space-y-3 border border-amber-500/40 relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-400/30">
              CONTRACTOR
            </span>
          </div>

          <div>
            <h2 className="text-lg font-black tracking-tight">I am a Verified Mason</h2>
            <p className="text-[11px] text-slate-300 leading-relaxed pt-1">
              Manage incoming customer leads, respond with quotes, showcase portfolio, and show Digital QR ID.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs font-bold text-amber-400">
            <span>Enter Contractor Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-[10px] text-slate-400 font-semibold space-y-1 pb-2">
        <p>© {new Date().getFullYear()} WTGCA Secretariat • Civil Lines, Wardha</p>
        <p className="text-slate-500">100% Local Mason Verification Guarantee</p>
      </div>
    </div>
  );
};
