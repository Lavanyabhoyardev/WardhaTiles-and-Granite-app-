import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Layers,
  UserCheck,
  Building2,
  Heart,
  FileText,
  ShieldCheck,
  CreditCard,
  Grid,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Search,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const Navbar: React.FC = () => {
  const { role, setRole, favorites, leads, activeContractorId, contractors } = useRole();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeContractor = contractors.find((c) => c.id === activeContractorId);
  const pendingLeadsCount = leads.filter((l) => l.status === 'pending').length;

  const handleRoleToggle = (targetRole: 'customer' | 'contractor') => {
    setRole(targetRole);
    if (targetRole === 'customer') {
      navigate('/customer');
    } else {
      navigate('/contractor');
    }
  };

  const isLinkActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-all duration-300">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-mx-auto flex justify-between items-center mx-auto">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-amber-400/30 text-[10px]">
              OFFICIAL PLATFORM
            </span>
            <span className="hidden sm:inline font-medium">
              Wardha Tiles & Granite Contractors Association (WTGCA)
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-blue-200">
            <span className="hidden md:inline">Helpline: +91 (07152) 244-890</span>
            <span className="flex items-center gap-1 font-semibold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              100% Verified Local Stonemasons
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-300">
              <Layers className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  WTGCA
                </span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded border border-amber-300">
                  VERIFIED
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-semibold tracking-wide uppercase">
                Wardha Stoneworks Portal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {role === 'customer' ? (
              <>
                <Link
                  to="/customer"
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isLinkActive('/customer')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Home Hub
                </Link>
                <Link
                  to="/customer/contractors"
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isLinkActive('/customer/contractors')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Find Contractors
                </Link>
                <Link
                  to="/customer/inquiries"
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isLinkActive('/customer/inquiries')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  My Inquiries
                </Link>
                <Link
                  to="/customer/favorites"
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isLinkActive('/customer/favorites')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                  Saved ({favorites.length})
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/contractor"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isLinkActive('/contractor')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/contractor/leads"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isLinkActive('/contractor/leads')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Leads & Quotes
                  {pendingLeadsCount > 0 && (
                    <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                      {pendingLeadsCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/contractor/projects"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isLinkActive('/contractor/projects')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Portfolio
                </Link>
                <Link
                  to="/contractor/profile"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isLinkActive('/contractor/profile')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Profile
                </Link>
                <Link
                  to="/contractor/digital-id"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isLinkActive('/contractor/digital-id')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  Digital QR ID
                </Link>
                <Link
                  to="/contractor/subscription"
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isLinkActive('/contractor/subscription')
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  Subscription
                </Link>
              </>
            )}
          </nav>

          {/* Role Switcher Pill & Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Persona Toggle */}
            <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center gap-1 border border-slate-300/60 shadow-inner">
              <button
                onClick={() => handleRoleToggle('customer')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  role === 'customer'
                    ? 'bg-white text-blue-600 shadow-md scale-105'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Customer
              </button>
              <button
                onClick={() => handleRoleToggle('contractor')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  role === 'contractor'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 scale-105'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                Contractor
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-card border-b border-slate-200 p-4 space-y-3 animate-in slide-in-from-top duration-300">
          <div className="p-3 bg-blue-50 rounded-2xl flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Select Your Role:
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  handleRoleToggle('customer');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  role === 'customer' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => {
                  handleRoleToggle('contractor');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  role === 'contractor' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'
                }`}
              >
                Contractor
              </button>
            </div>
          </div>

          <div className="space-y-1">
            {role === 'customer' ? (
              <>
                <Link
                  to="/customer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Home Hub
                </Link>
                <Link
                  to="/customer/contractors"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Find Contractors
                </Link>
                <Link
                  to="/customer/inquiries"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  My Inquiries
                </Link>
                <Link
                  to="/customer/favorites"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Saved ({favorites.length})
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/contractor"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Dashboard Overview
                </Link>
                <Link
                  to="/contractor/leads"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Leads & Quotes ({pendingLeadsCount})
                </Link>
                <Link
                  to="/contractor/projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Project Portfolio
                </Link>
                <Link
                  to="/contractor/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Edit Profile
                </Link>
                <Link
                  to="/contractor/digital-id"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Digital QR ID
                </Link>
                <Link
                  to="/contractor/subscription"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Subscription Plans
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
