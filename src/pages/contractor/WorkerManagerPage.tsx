import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserPlus,
  ShieldCheck,
  ChevronLeft,
  Search,
  Phone,
  CheckCircle2,
  AlertTriangle,
  X,
  Building2,
  Award,
  FileText,
  DollarSign
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

interface Worker {
  id: string;
  name: string;
  phone: string;
  role: 'Master Mason' | 'Tile Setter' | 'Granite Cutter' | 'Helper' | 'Polisher';
  dailyRate: number;
  aadhaarNo: string;
  experienceYears: number;
  insuranceStatus: 'Active' | 'Pending' | 'Expired';
  policyNo: string;
  joinedDate: string;
}

export const WorkerManagerPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const [workers, setWorkers] = useState<Worker[]>([
    {
      id: 'w1',
      name: 'Ramesh Patil',
      phone: '+91 98223 45678',
      role: 'Master Mason',
      dailyRate: 950,
      aadhaarNo: '7890 •••• 1234',
      experienceYears: 12,
      insuranceStatus: 'Active',
      policyNo: 'WTGCA-INS-8819',
      joinedDate: '12 Jan 2023',
    },
    {
      id: 'w2',
      name: 'Sanjay Pawar',
      phone: '+91 97654 32109',
      role: 'Tile Setter',
      dailyRate: 850,
      aadhaarNo: '4567 •••• 8901',
      experienceYears: 8,
      insuranceStatus: 'Active',
      policyNo: 'WTGCA-INS-8820',
      joinedDate: '05 May 2023',
    },
    {
      id: 'w3',
      name: 'Ganesh Deshmukh',
      phone: '+91 99887 76655',
      role: 'Granite Cutter',
      dailyRate: 900,
      aadhaarNo: '1234 •••• 5678',
      experienceYears: 10,
      insuranceStatus: 'Pending',
      policyNo: 'WTGCA-INS-PENDING',
      joinedDate: '18 Nov 2024',
    },
    {
      id: 'w4',
      name: 'Anil Shinde',
      phone: '+91 94231 11223',
      role: 'Helper',
      dailyRate: 500,
      aadhaarNo: '8901 •••• 2345',
      experienceYears: 3,
      insuranceStatus: 'Active',
      policyNo: 'WTGCA-INS-8821',
      joinedDate: '02 Feb 2024',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [isAddWorkerOpen, setIsAddWorkerOpen] = useState(false);
  const [selectedWorkerDetails, setSelectedWorkerDetails] = useState<Worker | null>(null);

  // New Worker Form State
  const [newWorkerName, setNewWorkerName] = useState('');
  const [newWorkerPhone, setNewWorkerPhone] = useState('');
  const [newWorkerRole, setNewWorkerRole] = useState<Worker['role']>('Master Mason');
  const [newWorkerRate, setNewWorkerRate] = useState('850');
  const [newWorkerAadhaar, setNewWorkerAadhaar] = useState('');

  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkerName || !newWorkerPhone || !newWorkerAadhaar) {
      showToast('Please fill all worker details');
      return;
    }

    const createdWorker: Worker = {
      id: `w${Date.now()}`,
      name: newWorkerName,
      phone: newWorkerPhone,
      role: newWorkerRole,
      dailyRate: parseInt(newWorkerRate) || 800,
      aadhaarNo: `${newWorkerAadhaar.slice(0, 4)} •••• ${newWorkerAadhaar.slice(-4)}`,
      experienceYears: 5,
      insuranceStatus: 'Active',
      policyNo: `WTGCA-INS-${Math.floor(1000 + Math.random() * 9000)}`,
      joinedDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    };

    setWorkers([createdWorker, ...workers]);
    showToast(`Worker ${newWorkerName} registered with active WTGCA Insurance!`);
    setIsAddWorkerOpen(false);
    setNewWorkerName('');
    setNewWorkerPhone('');
    setNewWorkerAadhaar('');
  };

  const filteredWorkers = workers.filter((w) => {
    const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase()) || w.phone.includes(searchTerm);
    const matchesRole = roleFilter === 'All' || w.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/contractor')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-600" />
              <span>{t.workerTeam}</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">{t.workerSub}</p>
          </div>
        </div>

        <button
          onClick={() => setIsAddWorkerOpen(true)}
          className="py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-md transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          <span className="hidden sm:inline">{t.addWorker}</span>
        </button>
      </div>

      {/* Labour Accident Banner */}
      <div className="bg-rose-50 border border-rose-200 p-3 rounded-2xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-rose-950">{t.accidentTitle}</h3>
            <p className="text-[10px] text-rose-700 font-medium">{t.accidentSub}</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/contractor/accidents')}
          className="py-1.5 px-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl shrink-0 shadow-xs"
        >
          {t.reportAccident}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">{t.totalTeam}</span>
          <p className="text-lg font-black text-slate-900">{workers.length}</p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">{t.insuredMasons}</span>
          <p className="text-lg font-black text-emerald-600">
            {workers.filter((w) => w.insuranceStatus === 'Active').length} {t.active}
          </p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">{t.dailyRate}</span>
          <p className="text-lg font-black text-blue-600">
            ₹
            {Math.round(
              workers.reduce((acc, w) => acc + w.dailyRate, 0) / (workers.length || 1)
            )}
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-2.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search worker by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
        >
          <option value="All">All Roles</option>
          <option value="Master Mason">Master Mason</option>
          <option value="Tile Setter">Tile Setter</option>
          <option value="Granite Cutter">Granite Cutter</option>
          <option value="Helper">Helper</option>
        </select>
      </div>

      {/* Workers Cards List */}
      <div className="space-y-3">
        {filteredWorkers.map((w) => (
          <div
            key={w.id}
            onClick={() => setSelectedWorkerDetails(w)}
            className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm hover:border-blue-300 transition-all cursor-pointer space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 font-black flex items-center justify-center text-sm border border-blue-200">
                  {w.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">{w.name}</h3>
                  <p className="text-[11px] font-semibold text-slate-500">{w.role} • {w.experienceYears} Yrs Exp</p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Insured</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-2xl text-xs border border-slate-100">
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase block">Daily Rate</span>
                <span className="font-extrabold text-slate-900">₹{w.dailyRate} / day</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase block">WTGCA Policy</span>
                <span className="font-mono text-[10px] font-bold text-blue-700">{w.policyNo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD WORKER MODAL */}
      {isAddWorkerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleAddWorker}
            className="bg-white rounded-3xl p-5 max-w-md w-full space-y-4 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <UserPlus className="w-4 h-4 text-blue-600" />
                <span>Register Site Mason / Helper</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddWorkerOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Deshmukh"
                  value={newWorkerName}
                  onChange={(e) => setNewWorkerName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:border-blue-600"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Mobile Phone *</label>
                <input
                  type="text"
                  placeholder="+91 98000 00000"
                  value={newWorkerPhone}
                  onChange={(e) => setNewWorkerPhone(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:border-blue-600"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Mason Skill Role</label>
                  <select
                    value={newWorkerRole}
                    onChange={(e) => setNewWorkerRole(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                  >
                    <option value="Master Mason">Master Mason</option>
                    <option value="Tile Setter">Tile Setter</option>
                    <option value="Granite Cutter">Granite Cutter</option>
                    <option value="Helper">Helper</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Daily Wage (₹)</label>
                  <input
                    type="number"
                    value={newWorkerRate}
                    onChange={(e) => setNewWorkerRate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">12-Digit Aadhaar Card No *</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012"
                  value={newWorkerAadhaar}
                  onChange={(e) => setNewWorkerAadhaar(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Register Worker & Activate Group Insurance</span>
            </button>
          </form>
        </div>
      )}

      {/* WORKER DETAILS MODAL */}
      {selectedWorkerDetails && (
        <div
          onClick={() => setSelectedWorkerDetails(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-5 max-w-md w-full space-y-4 shadow-2xl border border-slate-200 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-sm">Worker Official Profile</h3>
              <button onClick={() => setSelectedWorkerDetails(null)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-base">{selectedWorkerDetails.name}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  {selectedWorkerDetails.role}
                </span>
              </div>
              <p className="text-slate-600 font-semibold">{selectedWorkerDetails.phone}</p>
              <p className="text-slate-500 font-mono text-[11px]">Aadhaar: {selectedWorkerDetails.aadhaarNo}</p>
            </div>

            <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-blue-950 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>WTGCA Accident Policy Active</span>
                </span>
                <span className="text-[10px] font-bold text-blue-700">{selectedWorkerDetails.policyNo}</span>
              </div>
              <p className="text-[11px] text-blue-900">
                Covered under ₹2,00,000 Group On-Site Accident & Disability Protection.
              </p>
            </div>

            <button
              onClick={() => setSelectedWorkerDetails(null)}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
