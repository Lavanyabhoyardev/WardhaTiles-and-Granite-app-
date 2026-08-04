import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Layers, ArrowLeft, ShieldCheck, UserCheck, Building2, Bell } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const MobileHeader: React.FC = () => {
  const { role, setRole, activeContractorId, contractors, leads } = useRole();
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeOrGateway = location.pathname === '/' || location.pathname === '/customer' || location.pathname === '/contractor';
  const pendingLeadsCount = leads.filter((l) => l.status === 'pending').length;

  const handleToggleRole = () => {
    const nextRole = role === 'customer' ? 'contractor' : 'customer';
    setRole(nextRole);
    navigate(nextRole === 'customer' ? '/customer' : '/contractor');
  };

  return (
    <div className="bg-white border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between z-30 shrink-0 select-none shadow-sm">
      <div className="flex items-center gap-2.5">
        {!isHomeOrGateway ? (
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <Link to="/" className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-md">
            <Layers className="w-4 h-4" />
          </Link>
        )}

        <div>
          <div className="flex items-center gap-1">
            <span className="font-black text-sm tracking-tight text-slate-900">WTGCA</span>
            <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1 rounded">VERIFIED</span>
          </div>
          <p className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">
            Wardha Stoneworks
          </p>
        </div>
      </div>

      {/* Role Switcher Pill */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleToggleRole}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-black transition-all ${
            role === 'customer'
              ? 'bg-blue-50 text-blue-700 border border-blue-200'
              : 'bg-amber-100 text-amber-900 border border-amber-300'
          }`}
        >
          {role === 'customer' ? (
            <>
              <Building2 className="w-3 h-3 text-blue-600" />
              Customer
            </>
          ) : (
            <>
              <UserCheck className="w-3 h-3 text-amber-600" />
              Contractor
            </>
          )}
        </button>
      </div>
    </div>
  );
};
