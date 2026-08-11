import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  CreditCard,
  ShieldCheck,
  AlertCircle,
  Flag,
  Briefcase,
  Star,
  Bell,
  Settings,
  Search,
  Filter,
  Eye,
  Trash2,
  Ban,
  CheckCircle2,
  XCircle,
  Download,
  Building2,
  DollarSign,
  TrendingUp,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Send,
  Calendar,
  X,
  Menu,
  Clock,
  AlertTriangle,
  Lock,
  Crown,
  Tag,
  Plus,
  Edit,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { CustomerUser, Contractor, SubscriptionMembership, InsurancePolicy, ComplaintRecord, Review, Project, StandardRate } from '../../types';
import { downloadComplaintReportPDF } from '../../utils/reportDownloader';

type AdminRole = 'Admin' | 'SuperAdmin';

type SidebarTab =
  | 'Dashboard'
  | 'Customers'
  | 'Contractors'
  | 'Membership'
  | 'Insurance'
  | 'Projects'
  | 'Complaints'
  | 'Reviews'
  | 'Disciplinary'
  | 'Workers'
  | 'AccidentReports'
  | 'Notifications'
  | 'Settings'
  | 'Standard Rates';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    customers,
    updateCustomerStatus,
    deleteCustomer,
    contractors,
    updateContractorVerification,
    memberships,
    insurancePolicies,
    complaints,
    updateComplaintStatus,
    updateComplaintActionReport,
    projects,
    reviews,
    deleteReview,
    broadcastNotifications,
    sendBroadcastNotification,
    accidentReports,
    updateAccidentStatus,
    standardRates,
    addStandardRate,
    updateStandardRate,
    toggleStandardRateActive,
    deleteStandardRate,
    showToast,
  } = useRole();

  // Standard Rates Modal State
  const [isRateModalOpen, setIsRateModalOpen] = useState<boolean>(false);
  const [editingRate, setEditingRate] = useState<StandardRate | null>(null);
  const [rateFormMin, setRateFormMin] = useState<number | ''>('');
  const [rateFormMax, setRateFormMax] = useState<number | ''>('');
  const [rateFormUnit, setRateFormUnit] = useState<string>('sq.ft.');
  const [rateFormIsActive, setRateFormIsActive] = useState<boolean>(true);

  const [adminRole, setAdminRole] = useState<AdminRole>('SuperAdmin');
  const isSuperAdmin = adminRole === 'SuperAdmin';

  // Tooltip-wrapped disabled button for Admin-only restricted actions
  const RestrictedButton: React.FC<{ label: string; icon?: React.ReactNode; className?: string; onClick?: () => void }> = ({ label, icon, className, onClick }) => {
    if (isSuperAdmin) {
      return (
        <button onClick={onClick} className={className}>
          {icon}{label}
        </button>
      );
    }
    return (
      <div className="relative group inline-block">
        <button
          disabled
          className={`${className} opacity-40 cursor-not-allowed`}
        >
          <Lock className="w-3 h-3 mr-1 inline" />{label}
        </button>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-slate-900 text-white text-[10px] font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap z-50 shadow-xl">
          Only Super Admin can perform this action.
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
        </div>
      </div>
    );
  };

  const [activeTab, setActiveTab] = useState<SidebarTab>('Dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [projectFilter, setProjectFilter] = useState<'All' | 'New' | 'Ongoing' | 'Completed' | 'Cancelled'>('All');

  // Modal State
  const [activeModalItem, setActiveModalItem] = useState<{ type: string; data: any } | null>(null);

  // Action Report Modal State for Resolved Complaints
  const [actionReportModalCmp, setActionReportModalCmp] = useState<ComplaintRecord | null>(null);
  const [actionReportInput, setActionReportInput] = useState<string>('');

  // Broadcast Form
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastTarget, setBroadcastTarget] = useState<'All Customers' | 'All Contractors' | 'Selected Users'>('All Customers');

  // KPI Calculations
  const totalCustomers = customers.length;
  const verifiedContractors = contractors.filter((c) => c.verificationStatus === 'Approved').length;
  const pendingApprovals = contractors.filter((c) => c.verificationStatus === 'Pending').length;
  const activeMemberships = memberships.filter((m) => m.status === 'Active').length;
  const openComplaints = complaints.filter((c) => c.status !== 'Closed').length;
  const totalRevenue = memberships.reduce((acc, m) => acc + m.amount, 0) + insurancePolicies.reduce((acc, i) => acc + i.premium, 0);

  // Average Rating
  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)).toFixed(1);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) {
      showToast('Please fill in title and message.');
      return;
    }
    sendBroadcastNotification(broadcastTitle, broadcastMessage, broadcastTarget);
    setBroadcastTitle('');
    setBroadcastMessage('');
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] flex flex-col font-['Inter',sans-serif] select-none">
      {/* TOP NAVBAR */}
      <header className="h-16 bg-white border-b border-[#E5E7EB] px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        {/* Left: Mobile Menu Toggle & Branding */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="md:hidden p-2 rounded-xl text-[#111827] hover:bg-gray-100 border border-[#E5E7EB] transition-colors"
            title="Toggle Mobile Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white font-bold shrink-0">
            <Building2 className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div>
            <h1 className="text-xs md:text-sm font-bold text-[#111827] tracking-tight truncate max-w-[140px] sm:max-w-none">
              WTGCA Enterprise Admin
            </h1>
            <p className="text-[10px] md:text-[11px] text-[#6B7280] hidden sm:block">Wardha Association Control Panel</p>
          </div>
        </div>

        {/* Middle: Global Search (Desktop) */}
        <div className="relative w-64 lg:w-80 hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Global search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-all"
          />
        </div>

        {/* Right: Date, App Switcher, Role Switch, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-[#6B7280] font-medium border-r border-[#E5E7EB] pr-3">
            <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
            <span>{currentDate}</span>
          </div>

          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#F8FAFC] hover:bg-gray-100 text-[#111827] border border-[#E5E7EB] rounded-xl text-xs font-semibold transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="hidden sm:inline">Mobile App</span>
          </button>

          {/* ── ROLE SEGMENTED SWITCH ── */}
          <div className="flex items-center bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-0.5 text-[11px] font-bold gap-0.5">
            <button
              onClick={() => setAdminRole('Admin')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
                adminRole === 'Admin'
                  ? 'bg-white text-[#111827] shadow-sm border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Admin
            </button>
            <button
              onClick={() => setAdminRole('SuperAdmin')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
                adminRole === 'SuperAdmin'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <Crown className="w-3 h-3" />
              Super Admin
            </button>
          </div>

          <button className="relative p-1.5 sm:p-2 text-[#6B7280] hover:text-[#111827] rounded-xl hover:bg-gray-100 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full" />
          </button>

          <div className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-[#E5E7EB]">
            <div className="relative">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs shrink-0">
                {isSuperAdmin ? 'SA' : 'AD'}
              </div>
              {isSuperAdmin && (
                <Crown className="w-3 h-3 text-amber-400 absolute -top-1 -right-1" />
              )}
            </div>
            <div className="hidden xl:block text-left text-xs">
              <p className="font-semibold text-[#111827]">{isSuperAdmin ? 'Super Admin' : 'Administrator'}</p>
              <p className={`text-[10px] font-semibold ${ isSuperAdmin ? 'text-[#2563EB]' : 'text-[#F59E0B]' }`}>
                {isSuperAdmin ? 'Read + Write' : 'Read Only'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE BACKDROP OVERLAY */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* RESPONSIVE SIDEBAR DRAWER */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E5E7EB] p-4 flex flex-col justify-between transition-transform duration-200 ease-in-out md:static md:translate-x-0 md:w-60 md:p-3 shrink-0 ${
            isMobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="space-y-3 md:space-y-1">
            <div className="flex items-center justify-between md:hidden pb-2 border-b border-[#E5E7EB]">
              <span className="text-xs font-bold text-[#111827]">Navigation Menu</span>
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1 rounded-lg text-[#6B7280] hover:text-[#111827]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] px-3 py-1.5">
              Main Menu
            </div>

            <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-180px)] md:max-h-none scrollbar-none">
              {[
                { label: 'Dashboard', icon: LayoutDashboard },
                { label: 'Customers', icon: Users },
                { label: 'Contractors', icon: UserCheck },
                { label: 'Membership', icon: CreditCard },
                { label: 'Insurance', icon: ShieldCheck },
                { label: 'Projects', icon: Briefcase },
                { label: 'Complaints', icon: AlertCircle, tab: 'Complaints' },
                { label: 'Labour Accidents', icon: AlertTriangle, tab: 'AccidentReports' },
                { label: 'Reviews', icon: Star, tab: 'Reviews' },
                { label: 'Disciplinary', icon: Flag },
                { label: 'Workers', icon: Users },
                { label: 'Notifications', icon: Bell },
                { label: 'Settings', icon: Settings },
                { label: 'Standard Rates', icon: Tag },
              ].map((menu) => {
                const Icon = menu.icon;
                const targetTab = (menu as any).tab || menu.label;
                const isActive = activeTab === targetTab;
                return (
                  <button
                    key={menu.label}
                    onClick={() => {
                      setActiveTab(targetTab as SidebarTab);
                      setSearchTerm('');
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 md:py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#2563EB] font-bold border-l-4 border-[#2563EB]'
                        : 'text-[#6B7280] hover:text-[#111827] hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#2563EB]' : 'text-[#6B7280]'}`} />
                    <span>{menu.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-[11px] text-[#6B7280] space-y-1 mt-auto">
            <p className="font-semibold text-[#111827]">System Status</p>
            <p className="flex items-center gap-1 text-[10px] text-[#22C55E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" /> Operational v2.4
            </p>
          </div>
        </aside>

        {/* MAIN BODY AREA */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">

          {/* ========================================================= */}
          {/* 1. DASHBOARD OVERVIEW */}
          {/* ========================================================= */}
          {activeTab === 'Dashboard' && (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Dashboard Overview</h2>
                <p className="text-xs text-[#6B7280]">Key performance indicators and operational activity across Wardha District.</p>
              </div>

              {/* 6 KPI CARDS */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                {/* 1. Total Customers */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Total Customers</span>
                    <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">{totalCustomers}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">Users</span>
                    <span className="text-[#22C55E] font-semibold">↑ +12%</span>
                  </div>
                </div>

                {/* 2. Verified Contractors */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Verified</span>
                    <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22C55E] shrink-0" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">{verifiedContractors}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">Masons</span>
                    <span className="text-[#22C55E] font-semibold">↑ +8%</span>
                  </div>
                </div>

                {/* 3. Pending Approval */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Pending</span>
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F59E0B] shrink-0" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">{pendingApprovals}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">KYC</span>
                    <span className="text-[#F59E0B] font-semibold">Action</span>
                  </div>
                </div>

                {/* 4. Active Memberships */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Memberships</span>
                    <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">{activeMemberships}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">Plans</span>
                    <span className="text-[#22C55E] font-semibold">↑ +15%</span>
                  </div>
                </div>

                {/* 5. Open Complaints */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Complaints</span>
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EF4444] shrink-0" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#111827]">{openComplaints}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">Tickets</span>
                    <span className="text-[#EF4444] font-semibold">2 Open</span>
                  </div>
                </div>

                {/* 6. Revenue */}
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB] shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span className="text-[10px] sm:text-[11px] font-medium truncate">Revenue</span>
                    <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22C55E] shrink-0" />
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-[#111827] truncate">₹{totalRevenue.toLocaleString('en-IN')}</p>
                  <div className="text-[10px] sm:text-[11px] text-[#6B7280] flex items-center justify-between pt-1 border-t border-[#E5E7EB]/50">
                    <span className="hidden sm:inline">Total</span>
                    <span className="text-[#22C55E] font-semibold">↑ +18%</span>
                  </div>
                </div>
              </div>

              {/* SECTIONS 1, 2, 3 TABLES & SECTION 4 REVENUE CHART */}
              <div className="space-y-6 pt-2">
                {/* SECTION 1: RECENT CONTRACTOR REGISTRATIONS */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden space-y-3 p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">Recent Contractor Registrations</h3>
                      <p className="text-xs text-[#6B7280]">Contractors awaiting verification and credential checks.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('Contractors')}
                      className="text-xs font-semibold text-[#2563EB] hover:underline text-left sm:text-right"
                    >
                      View All Contractors →
                    </button>
                  </div>

                  <div className="overflow-x-auto scrollbar-none">
                    <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                      <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                        <tr>
                          <th className="py-2.5 px-3">Photo</th>
                          <th className="py-2.5 px-3">Name</th>
                          <th className="py-2.5 px-3">City</th>
                          <th className="py-2.5 px-3">KYC</th>
                          <th className="py-2.5 px-3">Membership</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {contractors.slice(0, 4).map((c) => (
                          <tr key={c.id} className="hover:bg-[#F8FAFC]">
                            <td className="py-2.5 px-3">
                              <img src={c.photo} alt={c.name} className="w-8 h-8 rounded-full object-cover border border-[#E5E7EB]" />
                            </td>
                            <td className="py-2.5 px-3">
                              <p className="font-semibold text-[#111827]">{c.businessName}</p>
                              <p className="text-[11px] text-[#6B7280]">{c.name}</p>
                            </td>
                            <td className="py-2.5 px-3 text-[#6B7280]">{c.city}</td>
                            <td className="py-2.5 px-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-[#22C55E] border border-emerald-200">
                                Verified
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-[#6B7280]">{c.badgeTier}</td>
                            <td className="py-2.5 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                  c.verificationStatus === 'Approved'
                                    ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                    : c.verificationStatus === 'Pending'
                                    ? 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                                    : 'bg-red-50 text-[#EF4444] border border-red-200'
                                }`}
                              >
                                {c.verificationStatus}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right space-x-1">
                              {c.verificationStatus !== 'Approved' && (
                                <RestrictedButton
                                  label="Approve"
                                  onClick={() => updateContractorVerification(c.id, 'Approved')}
                                  className="px-2.5 py-1 bg-[#2563EB] text-white rounded text-[11px] font-medium hover:bg-blue-700"
                                />
                              )}
                              <RestrictedButton
                                label="Reject"
                                onClick={() => updateContractorVerification(c.id, 'Rejected')}
                                className="px-2.5 py-1 bg-white text-[#EF4444] border border-[#E5E7EB] hover:bg-red-50 rounded text-[11px] font-medium"
                              />
                              <button
                                onClick={() => setActiveModalItem({ type: 'contractor', data: c })}
                                className="px-2 py-1 bg-[#F8FAFC] text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB] rounded text-[11px]"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION 2: RECENT COMPLAINTS TABLE */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden space-y-3 p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">Recent Complaints</h3>
                      <p className="text-xs text-[#6B7280]">Customer quality and service disputes requiring oversight.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('Complaints')}
                      className="text-xs font-semibold text-[#2563EB] hover:underline text-left sm:text-right"
                    >
                      View All Complaints →
                    </button>
                  </div>

                  <div className="overflow-x-auto scrollbar-none">
                    <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                      <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                        <tr>
                          <th className="py-2.5 px-3">Complaint ID</th>
                          <th className="py-2.5 px-3">Customer</th>
                          <th className="py-2.5 px-3">Contractor</th>
                          <th className="py-2.5 px-3">Reason</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 px-3">Download Report</th>
                          <th className="py-2.5 px-3">Action Report (Customer Visible)</th>
                          <th className="py-2.5 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {complaints.slice(0, 4).map((cmp) => (
                          <tr key={cmp.id} className="hover:bg-[#F8FAFC]">
                            <td className="py-2.5 px-3 font-mono font-medium text-[#2563EB]">{cmp.ticketNo}</td>
                            <td className="py-2.5 px-3 font-medium">{cmp.customerName}</td>
                            <td className="py-2.5 px-3 text-[#6B7280]">{cmp.contractorName}</td>
                            <td className="py-2.5 px-3 text-[#EF4444] font-medium">{cmp.issueType}</td>
                            <td className="py-2.5 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                  cmp.status === 'Resolved'
                                    ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                    : 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                                }`}
                              >
                                {cmp.status}
                              </span>
                            </td>
                            <td className="py-2.5 px-3">
                              <button
                                onClick={() => downloadComplaintReportPDF(cmp)}
                                className="px-2 py-1 bg-blue-50 text-[#2563EB] border border-blue-200 hover:bg-blue-100 rounded text-[11px] font-medium flex items-center gap-1"
                              >
                                <Download className="w-3 h-3" />
                                <span>Report PDF</span>
                              </button>
                            </td>
                            <td className="py-2.5 px-3 max-w-xs truncate text-[#6B7280]">
                              {cmp.actionReport ? (
                                <span className="text-emerald-700 font-medium flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="truncate">{cmp.actionReport}</span>
                                </span>
                              ) : (
                                <span className="text-slate-400 italic">Pending resolution...</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-right space-x-1">
                              <button
                                onClick={() => {
                                  setActionReportModalCmp(cmp);
                                  setActionReportInput(cmp.actionReport || '');
                                }}
                                className="px-2.5 py-1 bg-[#2563EB] text-white rounded text-[11px] font-medium hover:bg-blue-700"
                              >
                                {cmp.actionReport ? 'Edit Report' : 'Action Report'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION 3: RECENT MEMBERSHIP PAYMENTS TABLE */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden space-y-3 p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">Recent Membership Payments</h3>
                      <p className="text-xs text-[#6B7280]">Subscription renewals and membership transactions.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('Membership')}
                      className="text-xs font-semibold text-[#2563EB] hover:underline text-left sm:text-right"
                    >
                      View All Subscriptions →
                    </button>
                  </div>

                  <div className="overflow-x-auto scrollbar-none">
                    <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                      <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                        <tr>
                          <th className="py-2.5 px-3">Contractor</th>
                          <th className="py-2.5 px-3">Plan</th>
                          <th className="py-2.5 px-3">Amount</th>
                          <th className="py-2.5 px-3">Purchase Date</th>
                          <th className="py-2.5 px-3">Expiry Date</th>
                          <th className="py-2.5 px-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {memberships.slice(0, 4).map((sub) => (
                          <tr key={sub.id} className="hover:bg-[#F8FAFC]">
                            <td className="py-2.5 px-3 font-semibold text-[#111827]">{sub.contractorName}</td>
                            <td className="py-2.5 px-3 text-[#2563EB] font-medium">{sub.membershipType}</td>
                            <td className="py-2.5 px-3 font-bold text-[#111827]">₹{sub.amount.toLocaleString('en-IN')}</td>
                            <td className="py-2.5 px-3 text-[#6B7280]">{sub.purchaseDate}</td>
                            <td className="py-2.5 px-3 text-[#6B7280]">{sub.expiryDate}</td>
                            <td className="py-2.5 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                  sub.status === 'Active'
                                    ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                    : 'bg-red-50 text-[#EF4444] border border-red-200'
                                }`}
                              >
                                {sub.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION 4: REVENUE CHART */}
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-4 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">Monthly Revenue Trend</h3>
                      <p className="text-xs text-[#6B7280]">Total collection from membership plans & trade insurance.</p>
                    </div>
                    <span className="text-xs font-bold text-[#22C55E] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 self-start sm:self-auto">
                      Total: ₹{totalRevenue.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Clean Monthly Bar Chart */}
                  <div className="h-44 w-full flex flex-col justify-end pt-4 overflow-x-auto scrollbar-none">
                    <div className="flex-1 flex items-end justify-between gap-2 sm:gap-3 px-1 min-w-[280px]">
                      {[
                        { month: 'Jan', val: 120000, height: '45%' },
                        { month: 'Feb', val: 145000, height: '55%' },
                        { month: 'Mar', val: 160000, height: '62%' },
                        { month: 'Apr', val: 180000, height: '70%' },
                        { month: 'May', val: 175000, height: '68%' },
                        { month: 'Jun', val: 210000, height: '82%' },
                        { month: 'Jul', val: 245000, height: '95%' },
                      ].map((item) => (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
                          <span className="text-[9px] sm:text-[10px] text-[#6B7280] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            ₹{(item.val / 1000).toFixed(0)}k
                          </span>
                          <div className="w-full bg-blue-50 rounded-t-md relative overflow-hidden h-28 sm:h-32 flex items-end">
                            <div
                              style={{ height: item.height }}
                              className="w-full bg-[#2563EB] rounded-t-md transition-all group-hover:bg-blue-700"
                            />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-medium text-[#6B7280]">{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 2. CUSTOMERS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Customers' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Customer Management</h2>
                  <p className="text-xs text-[#6B7280]">Directory of registered property owners and home builders.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => showToast('Exported customer CSV report.')}
                    className="px-3 py-1.5 bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#111827] rounded-xl text-xs font-medium flex items-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5 text-[#6B7280]" />
                    <span>Export</span>
                  </button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="bg-white p-3 rounded-xl border border-[#E5E7EB] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                  <input
                    type="text"
                    placeholder="Search by customer name, phone, city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#6B7280] font-medium shrink-0">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full sm:w-auto p-1.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs text-[#111827]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Blocked">Blocked</option>
                  </select>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Photo</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">City</th>
                        <th className="p-3">Projects</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {customers
                        .filter(
                          (c) =>
                            (statusFilter === 'All' || c.status === statusFilter) &&
                            (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              c.mobile.includes(searchTerm) ||
                              c.city.toLowerCase().includes(searchTerm.toLowerCase()))
                        )
                        .map((cust) => (
                          <tr key={cust.id} className="hover:bg-[#F8FAFC]">
                            <td className="p-3">
                              <img src={cust.profile} alt={cust.name} className="w-8 h-8 rounded-full object-cover border border-[#E5E7EB]" />
                            </td>
                            <td className="p-3 font-semibold">{cust.name}</td>
                            <td className="p-3 text-[#6B7280] font-mono">{cust.mobile}</td>
                            <td className="p-3 text-[#6B7280]">{cust.city}</td>
                            <td className="p-3 font-semibold">{cust.projectsCount}</td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                  cust.status === 'Active'
                                    ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                    : 'bg-red-50 text-[#EF4444] border border-red-200'
                                }`}
                              >
                                {cust.status}
                              </span>
                            </td>
                            <td className="p-3 text-right space-x-1">
                              <RestrictedButton
                                label={cust.status === 'Active' ? 'Block' : 'Unblock'}
                                onClick={() => updateCustomerStatus(cust.id, cust.status === 'Active' ? 'Blocked' : 'Active')}
                                className="px-2.5 py-1 bg-white border border-[#E5E7EB] text-[#111827] hover:bg-gray-50 rounded text-[11px]"
                              />
                              <RestrictedButton
                                label="Delete"
                                onClick={() => deleteCustomer(cust.id)}
                                className="px-2 py-1 bg-red-50 text-[#EF4444] border border-red-200 hover:bg-red-100 rounded text-[11px]"
                              />
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 3. CONTRACTORS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Contractors' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Contractor Directory</h2>
                <p className="text-xs text-[#6B7280]">Registry of Wardha granite, marble, and tile masons.</p>
              </div>

              {/* Data Table */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Photo</th>
                        <th className="p-3">Business Name</th>
                        <th className="p-3">Owner</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Experience</th>
                        <th className="p-3">Rating</th>
                        <th className="p-3">KYC</th>
                        <th className="p-3">Membership</th>
                        <th className="p-3">Verification</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {contractors.map((c) => (
                        <tr key={c.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3">
                            <img src={c.photo} alt={c.name} className="w-8 h-8 rounded-lg object-cover border border-[#E5E7EB]" />
                          </td>
                          <td className="p-3 font-bold text-[#111827]">{c.businessName}</td>
                          <td className="p-3 text-[#6B7280]">{c.name}</td>
                          <td className="p-3 text-[#6B7280]">{c.specialties?.[0] || 'Granite & Tiles'}</td>
                          <td className="p-3 font-semibold">{c.experienceYears} Yrs</td>
                          <td className="p-3 font-semibold text-[#F59E0B]">⭐ {c.rating}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-[#22C55E] border border-emerald-200">
                              Verified
                            </span>
                          </td>
                          <td className="p-3 text-[#2563EB] font-medium">{c.badgeTier}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                c.verificationStatus === 'Approved'
                                  ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                  : c.verificationStatus === 'Pending'
                                  ? 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                                  : 'bg-red-50 text-[#EF4444] border border-red-200'
                              }`}
                            >
                              {c.verificationStatus}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1">
                            {c.verificationStatus !== 'Approved' && (
                              <RestrictedButton
                                label="Approve"
                                onClick={() => updateContractorVerification(c.id, 'Approved')}
                                className="px-2.5 py-1 bg-[#2563EB] text-white hover:bg-blue-700 rounded text-[11px] font-medium"
                              />
                            )}
                            <RestrictedButton
                              label="Reject"
                              onClick={() => updateContractorVerification(c.id, 'Rejected')}
                              className="px-2 py-1 bg-white border border-[#E5E7EB] text-[#EF4444] hover:bg-red-50 rounded text-[11px]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 4. MEMBERSHIP PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Membership' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Membership Subscriptions</h2>
                <p className="text-xs text-[#6B7280]">Contractor annual membership tiers and payment status.</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Plan</th>
                        <th className="p-3">Purchase Date</th>
                        <th className="p-3">Expiry</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Renew</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {memberships.map((m) => (
                        <tr key={m.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-semibold">{m.contractorName}</td>
                          <td className="p-3 text-[#2563EB] font-medium">{m.membershipType}</td>
                          <td className="p-3 text-[#6B7280]">{m.purchaseDate}</td>
                          <td className="p-3 text-[#6B7280]">{m.expiryDate}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                m.status === 'Active'
                                  ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                  : 'bg-red-50 text-[#EF4444] border border-red-200'
                              }`}
                            >
                              {m.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => showToast(`Renewal notice sent to ${m.contractorName}`)}
                              className="px-3 py-1 bg-[#2563EB] text-white hover:bg-blue-700 rounded text-[11px] font-medium"
                            >
                              Renew Notice
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 5. INSURANCE PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Insurance' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Trade Protection Insurance</h2>
                <p className="text-xs text-[#6B7280]">Group worker accident & liability policies.</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Workers</th>
                        <th className="p-3">Coverage</th>
                        <th className="p-3">Premium</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {insurancePolicies.map((pol) => (
                        <tr key={pol.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-semibold">{pol.contractorName}</td>
                          <td className="p-3 text-[#2563EB] font-semibold">{pol.workersCovered} Masons</td>
                          <td className="p-3 font-bold text-[#22C55E]">₹{(pol.coverageAmount / 100000).toFixed(1)} Lakhs</td>
                          <td className="p-3 font-semibold">₹{pol.premium.toLocaleString('en-IN')}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-[#22C55E] border border-emerald-200">
                              {pol.policyStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 6. PROJECTS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Projects' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Project Registry</h2>
                  <p className="text-xs text-[#6B7280]">All residential and commercial tiling projects in Wardha.</p>
                </div>
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E5E7EB] overflow-x-auto scrollbar-none">
                  {(['All', 'New', 'Ongoing', 'Completed', 'Cancelled'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setProjectFilter(tab)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors shrink-0 ${
                        projectFilter === tab
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#6B7280] hover:text-[#111827]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Project Title</th>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Location</th>
                        <th className="p-3">Estimated Cost</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {projects
                        .filter((p) => projectFilter === 'All' || (p.status || 'Completed') === projectFilter)
                        .map((p) => (
                          <tr key={p.id} className="hover:bg-[#F8FAFC]">
                            <td className="p-3 font-semibold">{p.title}</td>
                            <td className="p-3 text-[#6B7280]">{p.contractorName}</td>
                            <td className="p-3 text-[#2563EB] font-medium">{p.category}</td>
                            <td className="p-3 text-[#6B7280]">{p.location}</td>
                            <td className="p-3 font-bold">₹{p.estimatedCost.toLocaleString('en-IN')}</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-[#22C55E] border border-emerald-200">
                                {p.status || 'Completed'}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 7. COMPLAINTS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Complaints' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Complaints & Action Reports Desk</h2>
                <p className="text-xs text-[#6B7280]">
                  Trade complaints received directly from Customer App, action reports, and downloadable PDF reports.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Complaint ID</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Reason</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Download Report</th>
                        <th className="p-3">Action Report (Visible to Customer)</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {complaints.map((cmp) => (
                        <tr key={cmp.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-mono font-medium text-[#2563EB]">{cmp.ticketNo}</td>
                          <td className="p-3">
                            <p className="font-semibold text-[#111827]">{cmp.customerName}</p>
                            <p className="text-[10px] text-[#6B7280]">{cmp.customerPhone || '+91 98765 43210'}</p>
                          </td>
                          <td className="p-3 font-medium text-[#111827]">{cmp.contractorName}</td>
                          <td className="p-3 text-[#EF4444] font-medium">{cmp.issueType}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                cmp.status === 'Resolved'
                                  ? 'bg-emerald-50 text-[#22C55E] border border-emerald-200'
                                  : 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                              }`}
                            >
                              {cmp.status}
                            </span>
                          </td>
                          <td className="p-3">
                            <button
                              onClick={() => downloadComplaintReportPDF(cmp)}
                              className="px-2.5 py-1 bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 border border-[#2563EB]/30 rounded text-[11px] font-semibold flex items-center gap-1 transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download PDF</span>
                            </button>
                          </td>
                          <td className="p-3 max-w-xs truncate">
                            {cmp.actionReport ? (
                              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                                <span className="truncate text-xs">{cmp.actionReport}</span>
                              </div>
                            ) : (
                              <span className="text-[#6B7280] italic text-[11px]">No action report entered yet</span>
                            )}
                          </td>
                          <td className="p-3 text-right space-x-1">
                            <button
                              onClick={() => {
                                setActionReportModalCmp(cmp);
                                setActionReportInput(cmp.actionReport || '');
                              }}
                              className="px-2.5 py-1 bg-[#2563EB] text-white hover:bg-blue-700 rounded text-[11px] font-medium"
                            >
                              {cmp.actionReport ? 'Edit Action Report' : '+ Add Action Report'}
                            </button>

                            {cmp.status !== 'Resolved' && (
                              <button
                                onClick={() => updateComplaintStatus(cmp.id, 'Resolved')}
                                className="px-2.5 py-1 bg-[#22C55E] text-white hover:bg-green-600 rounded text-[11px] font-medium"
                              >
                                Resolve
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 8.5. LABOUR ACCIDENT REPORTS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'AccidentReports' && (
            <div className="space-y-4 font-['Inter',sans-serif]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111827] flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Labour Accident Reports & Insurance Claims
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    Review construction site injury reports submitted by verified contractors for WTGCA Welfare insurance.
                  </p>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-xs flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-[#6B7280]">Total Reports:</span>
                  <span className="font-bold text-[#111827]">{accidentReports.length} Cases</span>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Reference ID</th>
                        <th className="p-3">Worker</th>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Project</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Severity</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {accidentReports.map((acc) => (
                        <tr
                          key={acc.id}
                          onClick={() => setActiveModalItem({ type: 'AccidentDetails', data: acc })}
                          className="hover:bg-[#F8FAFC] cursor-pointer"
                        >
                          <td className="p-3 font-mono font-bold text-[#2563EB]">{acc.referenceNo}</td>
                          <td className="p-3 font-semibold text-[#111827]">
                            {acc.workerName} ({acc.workerId})
                          </td>
                          <td className="p-3 text-[#6B7280]">{acc.contractorName}</td>
                          <td className="p-3 text-[#6B7280]">{acc.projectName}</td>
                          <td className="p-3 text-[#6B7280]">{acc.date}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                acc.accidentType === 'Fatal'
                                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                                  : acc.accidentType === 'Major'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                  : 'bg-blue-100 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {acc.accidentType}
                            </span>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                acc.status === 'Submitted'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : acc.status === 'Under Review'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {acc.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveModalItem({ type: 'AccidentDetails', data: acc });
                              }}
                              className="px-2.5 py-1 bg-[#2563EB] text-white hover:bg-blue-700 rounded text-[11px] font-medium"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 9. REVIEWS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Reviews' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Customer Reviews Moderation</h2>
                  <p className="text-xs text-[#6B7280]">Review feedback ratings and remove fraudulent or policy-violating reviews.</p>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-xl border border-[#E5E7EB] text-xs flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-[#6B7280]">Average Rating:</span>
                  <span className="font-bold text-[#111827]">⭐ {avgRating} / 5.0</span>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Contractor</th>
                        <th className="p-3">Rating</th>
                        <th className="p-3">Reason Tag</th>
                        <th className="p-3">Comment</th>
                        <th className="p-3">Date</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {reviews.map((rev) => (
                        <tr key={rev.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-semibold">{rev.customerName}</td>
                          <td className="p-3 text-[#6B7280]">{rev.contractorName}</td>
                          <td className="p-3 font-bold text-[#F59E0B]">⭐ {rev.rating}.0</td>
                          <td className="p-3">
                            {rev.reason ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-red-50 text-[#EF4444] border border-red-200">
                                {rev.reason}
                              </span>
                            ) : (
                              <span className="text-[#6B7280]">-</span>
                            )}
                          </td>
                          <td className="p-3 text-[#6B7280] max-w-xs truncate italic">"{rev.comment}"</td>
                          <td className="p-3 text-[#6B7280]">{rev.date}</td>
                          <td className="p-3 text-right">
                            <RestrictedButton
                              label="Remove Fake Review"
                              onClick={() => deleteReview(rev.id)}
                              className="px-2.5 py-1 bg-red-50 text-[#EF4444] border border-red-200 hover:bg-red-100 rounded text-[11px] font-medium"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* DISCIPLINARY RECORDS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Disciplinary' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Disciplinary & Compliance Records</h2>
                <p className="text-xs text-[#6B7280]">Official warnings, contractor suspensions, license cancellations, and timeline history.</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                  <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
                    <Flag className="w-4 h-4 text-[#EF4444]" />
                    <span>Contractor Penalties & Disciplinary Log</span>
                  </h3>
                  <RestrictedButton
                    label="+ Issue Warning / Suspension"
                    onClick={() => showToast('Issue Warning Notice modal triggered')}
                    className="px-3 py-1.5 bg-[#EF4444] text-white font-semibold text-xs rounded-xl hover:bg-red-700 shadow-xs"
                  />
                </div>

                <div className="space-y-3 text-xs">
                  {[
                    {
                      id: 'd1',
                      contractor: 'Om Shiva Tile & Elevation Works',
                      action: 'Official Warning Issued',
                      reason: 'Minor grout lippage complaint #WTGCA-881',
                      date: '02 Aug 2026',
                      status: 'Warning Active',
                      badge: 'bg-amber-50 text-[#F59E0B] border-amber-200',
                    },
                    {
                      id: 'd2',
                      contractor: 'Wardha Royal Granite',
                      action: '7-Day Profile Suspension',
                      reason: 'Delay in completing customer project timeline exceeding 30 days',
                      date: '15 Jul 2026',
                      status: 'Resolved',
                      badge: 'bg-emerald-50 text-[#22C55E] border-emerald-200',
                    },
                  ].map((log) => (
                    <div key={log.id} className="p-3.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${log.badge}`}>
                            {log.action}
                          </span>
                          <span className="font-bold text-[#111827]">{log.contractor}</span>
                        </div>
                        <p className="text-[#6B7280] pt-1">{log.reason}</p>
                      </div>
                      <span className="text-[11px] text-[#6B7280] font-mono shrink-0">{log.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* WORKERS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Workers' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Site Workers & Group Insurance Directory</h2>
                <p className="text-xs text-[#6B7280]">Registry of registered masons, tile cutters, polishers, and active insurance policies.</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Worker Name</th>
                        <th className="p-3">Skill Role</th>
                        <th className="p-3">Contractor Team</th>
                        <th className="p-3">Aadhaar Verification</th>
                        <th className="p-3">Insurance Policy #</th>
                        <th className="p-3">Daily Wage</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {[
                        { name: 'Ramesh Patil', role: 'Master Mason', team: 'Om Shiva Tiles', aadhaar: 'Verified ✓', policy: 'WTGCA-INS-8819', rate: '₹950/day' },
                        { name: 'Sanjay Pawar', role: 'Tile Setter', team: 'Wardha Royal Granite', aadhaar: 'Verified ✓', policy: 'WTGCA-INS-8820', rate: '₹850/day' },
                        { name: 'Ganesh Deshmukh', role: 'Granite Cutter', team: 'Kalmegh Polishers', aadhaar: 'Verified ✓', policy: 'WTGCA-INS-8821', rate: '₹900/day' },
                      ].map((w, idx) => (
                        <tr key={idx} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-bold text-[#111827]">{w.name}</td>
                          <td className="p-3 text-[#2563EB] font-medium">{w.role}</td>
                          <td className="p-3 text-[#6B7280]">{w.team}</td>
                          <td className="p-3 text-[#22C55E] font-semibold">{w.aadhaar}</td>
                          <td className="p-3 font-mono text-[#6B7280]">{w.policy}</td>
                          <td className="p-3 font-bold">{w.rate}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-[#22C55E] border border-emerald-200">
                              Active Insured
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 10. NOTIFICATIONS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Notifications' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Broadcast Announcements</h2>
                <p className="text-xs text-[#6B7280]">Dispatch system notifications to customers or registered contractor networks.</p>
              </div>

              <form onSubmit={handleSendBroadcast} className="bg-white p-4 sm:p-6 rounded-xl border border-[#E5E7EB] shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
                  <Send className="w-4 h-4 text-[#2563EB]" />
                  <span>New Broadcast Message</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-[#111827]">Target Audience</label>
                    <select
                      value={broadcastTarget}
                      onChange={(e) => setBroadcastTarget(e.target.value as any)}
                      className="w-full p-2 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                    >
                      <option value="All Customers">All Customers</option>
                      <option value="All Contractors">All Contractors</option>
                      <option value="Selected Users">Selected Users</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-[#111827]">Title</label>
                    <input
                      type="text"
                      placeholder="Notification title..."
                      value={broadcastTitle}
                      onChange={(e) => setBroadcastTitle(e.target.value)}
                      className="w-full p-2 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#111827]">Message Details</label>
                  <textarea
                    rows={3}
                    placeholder="Enter broadcast message content..."
                    value={broadcastMessage}
                    onChange={(e) => setBroadcastMessage(e.target.value)}
                    className="w-full p-2 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-semibold w-full sm:w-auto"
                >
                  Send Announcement
                </button>
              </form>

              {/* Sent Broadcasts History */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden space-y-3 p-4 sm:p-5">
                <h3 className="text-sm font-bold text-[#111827]">Sent Broadcast History</h3>
                <div className="space-y-2">
                  {broadcastNotifications.map((b) => (
                    <div key={b.id} className="p-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                          {b.targetAudience}
                        </span>
                        <p className="font-bold text-[#111827] pt-1">{b.title}</p>
                        <p className="text-[#6B7280]">{b.message}</p>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-[#6B7280] font-mono shrink-0">{b.sentDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 11. SETTINGS PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Settings' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827]">System & Association Settings</h2>
                <p className="text-xs text-[#6B7280]">Configure membership pricing, secretariat contact details, and languages.</p>
              </div>

              {/* Secretariat Information */}
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E5E7EB] shadow-sm space-y-3 text-xs">
                <h3 className="font-bold text-[#111827] text-sm">WTGCA Secretariat Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#6B7280] font-medium block mb-1">Association Name</label>
                    <input
                      type="text"
                      defaultValue="Wardha Tiles & Granite Contractors Association"
                      className="w-full p-2 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[#6B7280] font-medium block mb-1">Registration #</label>
                    <input
                      type="text"
                      defaultValue="MH/WRD/2024/09812"
                      className="w-full p-2 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Membership Pricing Editor */}
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E5E7EB] shadow-sm space-y-3 text-xs">
                <h3 className="font-bold text-[#111827] text-sm">Membership Tier Rates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl space-y-1">
                    <p className="font-bold text-[#2563EB]">Without Insurance</p>
                    <p className="text-base font-black text-[#111827]">₹5,000 / yr</p>
                    <p className="text-[11px] text-[#6B7280]">Basic Membership Without Insurance</p>
                  </div>
                  <div className="p-4 bg-amber-50/50 border border-amber-300 rounded-xl space-y-1 relative">
                    <span className="absolute top-3 right-3 text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                      Recommended
                    </span>
                    <p className="font-bold text-amber-800">With Insurance</p>
                    <p className="text-base font-black text-[#111827]">₹10,000 / yr</p>
                    <p className="text-[11px] text-amber-950 font-medium">Membership With Insurance Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* STANDARD RATES MANAGEMENT PAGE */}
          {/* ========================================================= */}
          {activeTab === 'Standard Rates' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111827]">Standard Rates Management</h2>
                  <p className="text-xs text-[#6B7280]">
                    Configure admin-approved standard rate options for contractor KYC onboarding. Contractors select from active tiers.
                  </p>
                </div>
                <RestrictedButton
                  label="+ Add Standard Rate"
                  onClick={() => {
                    setEditingRate(null);
                    setRateFormMin('');
                    setRateFormMax('');
                    setRateFormUnit('sq.ft.');
                    setRateFormIsActive(true);
                    setIsRateModalOpen(true);
                  }}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 shrink-0"
                />
              </div>

              {/* Notice Banner */}
              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3 text-xs text-blue-900">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Admin-Enforced Rate Policy</p>
                  <p className="text-[11px] text-blue-700 mt-0.5">
                    Contractors cannot manually input custom pricing. They must choose from active standard rates configured below. Disabling a rate hides it from future KYC onboarding dropdowns without affecting existing contractor records.
                  </p>
                </div>
              </div>

              {/* Standard Rates Table */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-none">
                  <table className="w-full text-left text-xs text-[#111827] whitespace-nowrap">
                    <thead className="bg-[#F8FAFC] text-[11px] font-semibold text-[#6B7280] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="p-3">Display Label</th>
                        <th className="p-3">Min Rate (₹)</th>
                        <th className="p-3">Max Rate (₹)</th>
                        <th className="p-3">Unit</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Created / Updated</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {standardRates.map((rate) => (
                        <tr key={rate.id} className="hover:bg-[#F8FAFC]">
                          <td className="p-3 font-bold text-[#2563EB] text-sm">
                            ₹{rate.minRate} - ₹{rate.maxRate} / {rate.unit}
                          </td>
                          <td className="p-3 font-semibold text-[#111827]">₹{rate.minRate}</td>
                          <td className="p-3 font-semibold text-[#111827]">₹{rate.maxRate}</td>
                          <td className="p-3 text-[#6B7280]">{rate.unit}</td>
                          <td className="p-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                                rate.isActive
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}
                            >
                              {rate.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="p-3 text-[#6B7280] text-[11px] font-mono">
                            {rate.updatedAt || rate.createdAt}
                          </td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              onClick={() => toggleStandardRateActive(rate.id)}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold border ${
                                rate.isActive
                                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              }`}
                            >
                              {rate.isActive ? 'Disable' : 'Enable'}
                            </button>
                            <button
                              onClick={() => {
                                setEditingRate(rate);
                                setRateFormMin(rate.minRate);
                                setRateFormMax(rate.maxRate);
                                setRateFormUnit(rate.unit);
                                setRateFormIsActive(rate.isActive);
                                setIsRateModalOpen(true);
                              }}
                              className="px-2.5 py-1 bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200 rounded text-[11px] font-semibold"
                            >
                              Edit
                            </button>
                            <RestrictedButton
                              label="Delete"
                              onClick={() => deleteStandardRate(rate.id)}
                              className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 rounded text-[11px] font-semibold"
                            />
                          </td>
                        </tr>
                      ))}
                      {standardRates.length === 0 && (
                        <tr>
                          <td colSpan={7} className="p-6 text-center text-[#6B7280]">
                            No standard rates configured yet. Click "+ Add Standard Rate" above.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* DETAIL MODAL FOR ACCIDENT REPORTS AND OTHER ITEMS */}
      {activeModalItem && (
        <div
          onClick={() => setActiveModalItem(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E5E7EB] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 space-y-4 shadow-2xl text-xs font-['Inter',sans-serif]"
          >
            {activeModalItem.type === 'AccidentDetails' ? (
              <div className="space-y-4">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                  <div>
                    <h3 className="font-bold text-[#111827] text-base flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                      <span>Accident Report: {activeModalItem.data.referenceNo}</span>
                    </h3>
                    <p className="text-[11px] text-[#6B7280]">
                      Submitted on {activeModalItem.data.createdDate || activeModalItem.data.date}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveModalItem(null)}
                    className="p-1 rounded-lg text-[#6B7280] hover:text-[#111827]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Status & Severity Badges */}
                <div className="flex items-center justify-between bg-[#F8FAFC] p-3 rounded-xl border border-[#E5E7EB]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#6B7280] font-medium">Severity:</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        activeModalItem.data.accidentType === 'Fatal'
                          ? 'bg-rose-100 text-rose-800'
                          : activeModalItem.data.accidentType === 'Major'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {activeModalItem.data.accidentType}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#6B7280] font-medium">Current Status:</span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#2563EB] text-white">
                      {activeModalItem.data.status}
                    </span>
                  </div>
                </div>

                {/* 4-Stage Timeline */}
                <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Processing Timeline</span>
                  <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                    {['Submitted', 'Under Review', 'Insurance Processing', 'Closed'].map((stage, idx) => {
                      const stages = ['Submitted', 'Under Review', 'Insurance Processing', 'Closed'];
                      const currentIdx = stages.indexOf(activeModalItem.data.status);
                      const isDone = idx <= (currentIdx >= 0 ? currentIdx : 1);
                      return (
                        <div
                          key={stage}
                          className={`p-2 rounded-lg font-semibold border ${
                            isDone
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-white text-gray-400 border-gray-200'
                          }`}
                        >
                          {stage}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Worker & Project Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Worker Information</span>
                    <p className="font-bold text-[#111827]">{activeModalItem.data.workerName}</p>
                    <p className="text-[#6B7280]">ID: {activeModalItem.data.workerId}</p>
                  </div>
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Project & Contractor</span>
                    <p className="font-bold text-[#111827]">{activeModalItem.data.projectName}</p>
                    <p className="text-[#6B7280]">Contractor: {activeModalItem.data.contractorName}</p>
                    <p className="text-[#6B7280]">Site: {activeModalItem.data.siteLocation}</p>
                  </div>
                </div>

                {/* Description & Additional Info */}
                <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Accident Details & Medical Care</span>
                  <p className="text-[#111827] italic font-medium leading-relaxed">"{activeModalItem.data.description}"</p>
                  <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 text-[#6B7280]">
                    <span>Hospital: <strong className="text-[#111827]">{activeModalItem.data.hospitalName || 'N/A'}</strong></span>
                    <span>Police Ref: <strong className="text-[#111827]">{activeModalItem.data.policeComplaint || 'N/A'}</strong></span>
                    <span>Witness: <strong className="text-[#111827]">{activeModalItem.data.witnessName || 'N/A'}</strong></span>
                  </div>
                </div>

                {/* Insurance Link Section */}
                <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2563EB] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      <span>WTGCA Group Insurance Linked Policy</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {activeModalItem.data.insuranceStatus || 'Active'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <div>
                      <span className="text-[#6B7280] block">Policy Number</span>
                      <strong className="font-mono text-[#111827]">{activeModalItem.data.policyNumber || 'WTGCA-INS-884210'}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block">Coverage Amount</span>
                      <strong className="text-emerald-700">₹{(activeModalItem.data.coverageAmount || 200000).toLocaleString('en-IN')}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block">Claim Status</span>
                      <strong className="text-[#2563EB]">Under Processing</strong>
                    </div>
                  </div>
                </div>

                {/* Evidence Upload Preview */}
                <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Uploaded Evidence (Photos & Videos)</span>
                  <div className="flex items-center gap-3">
                    {(activeModalItem.data.photos || []).map((url: string, i: number) => (
                      <img key={i} src={url} alt="Evidence" className="w-16 h-16 rounded-lg object-cover border border-[#E5E7EB]" />
                    ))}
                    {(activeModalItem.data.videos || []).length > 0 && (
                      <div className="w-16 h-16 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center font-bold text-[10px]">
                        Video ({activeModalItem.data.videos.length})
                      </div>
                    )}
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="pt-2 border-t border-[#E5E7EB] space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#6B7280] block">Admin Actions</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        updateAccidentStatus(activeModalItem.data.id, 'Approved');
                        setActiveModalItem(null);
                      }}
                      className="py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs"
                    >
                      Approve & Process Insurance Claim
                    </button>
                    <button
                      onClick={() => {
                        updateAccidentStatus(activeModalItem.data.id, 'Under Review');
                        showToast('Requested additional site evidence from contractor');
                      }}
                      className="py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs"
                    >
                      Request More Info
                    </button>
                    <button
                      onClick={() => {
                        const officer = prompt('Assign WTGCA Safety Officer:', activeModalItem.data.assignedOfficer || 'Shri S. K. Deshmukh');
                        if (officer) {
                          updateAccidentStatus(activeModalItem.data.id, activeModalItem.data.status, officer);
                        }
                      }}
                      className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl"
                    >
                      Assign Officer
                    </button>
                    <button
                      onClick={() => {
                        showToast('Downloading complete evidence package (PDF + Media ZIP)...');
                      }}
                      className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Download Attachments</span>
                    </button>
                    <button
                      onClick={() => {
                        updateAccidentStatus(activeModalItem.data.id, 'Rejected');
                        setActiveModalItem(null);
                      }}
                      className="py-2 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl border border-rose-200"
                    >
                      Reject Claim
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                  <h3 className="font-bold text-[#111827] text-sm capitalize">
                    {activeModalItem.type} Information
                  </h3>
                  <button
                    onClick={() => setActiveModalItem(null)}
                    className="p-1 rounded-lg text-[#6B7280] hover:text-[#111827]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <pre className="bg-[#F8FAFC] p-3 rounded-lg overflow-x-auto text-[11px] text-[#111827] font-mono border border-[#E5E7EB]">
                  {JSON.stringify(activeModalItem.data, null, 2)}
                </pre>

                <button
                  onClick={() => setActiveModalItem(null)}
                  className="w-full py-2 bg-[#2563EB] text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTION REPORT EDITOR MODAL */}
      {actionReportModalCmp && (
        <div
          onClick={() => setActionReportModalCmp(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-[#E5E7EB] max-w-lg w-full p-4 sm:p-6 space-y-4 shadow-2xl text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div>
                <h3 className="font-bold text-[#111827] text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                  <span>Action Report for Ticket {actionReportModalCmp.ticketNo}</span>
                </h3>
                <p className="text-[11px] text-[#6B7280]">
                  This action report will be displayed directly to customer <span className="font-semibold text-[#111827]">{actionReportModalCmp.customerName}</span>.
                </p>
              </div>
              <button
                onClick={() => setActionReportModalCmp(null)}
                className="p-1 rounded-lg text-[#6B7280] hover:text-[#111827]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E5E7EB] space-y-1">
              <p className="font-bold text-[#111827]">Dispute Details:</p>
              <p className="text-[#6B7280]">Contractor: <span className="font-semibold text-[#111827]">{actionReportModalCmp.contractorName}</span></p>
              <p className="text-[#6B7280]">Issue: <span className="font-semibold text-[#EF4444]">{actionReportModalCmp.issueType}</span></p>
              <p className="text-[#6B7280]">Description: "{actionReportModalCmp.description}"</p>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#111827]">Action Taken / Resolution Summary *</label>
              <textarea
                rows={4}
                value={actionReportInput}
                onChange={(e) => setActionReportInput(e.target.value)}
                placeholder="Enter official WTGCA investigation summary, contractor penalties, schedule rectification, or refund details..."
                className="w-full p-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg text-xs font-medium focus:outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => {
                  if (!actionReportInput.trim()) {
                    showToast('Please enter action report content.');
                    return;
                  }
                  updateComplaintActionReport(actionReportModalCmp.id, actionReportInput.trim());
                  setActionReportModalCmp(null);
                }}
                className="flex-1 py-2.5 bg-[#22C55E] hover:bg-green-600 text-white rounded-lg font-bold text-xs shadow-sm transition-colors"
              >
                Save Action Report & Resolve Ticket
              </button>
              <button
                onClick={() => setActionReportModalCmp(null)}
                className="px-4 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] text-[#6B7280] hover:text-[#111827] rounded-lg font-semibold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT STANDARD RATE MODAL */}
      {isRateModalOpen && (
        <div
          onClick={() => setIsRateModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E5E7EB] max-w-md w-full p-5 space-y-4 shadow-2xl text-xs font-['Inter',sans-serif]"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <h3 className="font-bold text-[#111827] text-sm flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#2563EB]" />
                <span>{editingRate ? 'Edit Standard Rate' : 'Add New Standard Rate'}</span>
              </h3>
              <button
                onClick={() => setIsRateModalOpen(false)}
                className="p-1 rounded-lg text-[#6B7280] hover:text-[#111827]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form inputs */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Minimum Rate (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={rateFormMin}
                    onChange={(e) => setRateFormMin(e.target.value ? Number(e.target.value) : '')}
                    placeholder="e.g. 40"
                    className="w-full bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Maximum Rate (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={rateFormMax}
                    onChange={(e) => setRateFormMax(e.target.value ? Number(e.target.value) : '')}
                    placeholder="e.g. 65"
                    className="w-full bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pricing Unit *
                </label>
                <input
                  type="text"
                  value={rateFormUnit}
                  onChange={(e) => setRateFormUnit(e.target.value)}
                  placeholder="e.g. sq.ft."
                  className="w-full bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="rateActiveCheck"
                  checked={rateFormIsActive}
                  onChange={(e) => setRateFormIsActive(e.target.checked)}
                  className="w-4 h-4 text-[#2563EB] rounded"
                />
                <label htmlFor="rateActiveCheck" className="text-xs font-bold text-slate-700">
                  Active (Available in contractor KYC onboarding dropdown)
                </label>
              </div>

              {/* Live Preview */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Live Preview Label</span>
                <span className="text-sm font-black text-[#2563EB]">
                  ₹{rateFormMin || '0'} - ₹{rateFormMax || '0'} / {rateFormUnit || 'sq.ft.'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => {
                  if (typeof rateFormMin !== 'number' || typeof rateFormMax !== 'number') {
                    showToast('Please enter valid minimum and maximum rates.');
                    return;
                  }
                  if (rateFormMin <= 0 || rateFormMax <= 0) {
                    showToast('Rates must be positive numbers.');
                    return;
                  }
                  if (rateFormMin >= rateFormMax) {
                    showToast('Minimum rate must be less than maximum rate.');
                    return;
                  }
                  if (!rateFormUnit.trim()) {
                    showToast('Please specify a unit (e.g. sq.ft.).');
                    return;
                  }

                  if (editingRate) {
                    updateStandardRate(editingRate.id, {
                      minRate: rateFormMin,
                      maxRate: rateFormMax,
                      unit: rateFormUnit.trim(),
                      isActive: rateFormIsActive,
                    });
                  } else {
                    addStandardRate(rateFormMin, rateFormMax, rateFormUnit.trim(), rateFormIsActive);
                  }
                  setIsRateModalOpen(false);
                }}
                className="flex-1 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-sm transition-colors"
              >
                {editingRate ? 'Update Rate' : 'Save Standard Rate'}
              </button>
              <button
                onClick={() => setIsRateModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 rounded-xl font-semibold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
