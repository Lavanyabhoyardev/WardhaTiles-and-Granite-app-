import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AlertCircle,
  ChevronLeft,
  Download,
  PlusCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FileText,
  Building2,
  Phone,
  Send,
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { downloadComplaintReportPDF } from '../../utils/reportDownloader';
import { ComplaintRecord } from '../../types';

export const CustomerComplaintsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { complaints, contractors, fileComplaint, showToast } = useRole();

  // Selected contractor if passed from state
  const initialContractor = location.state?.selectedContractor || '';

  const [activeSubTab, setActiveSubTab] = useState<'my-complaints' | 'file-complaint'>(
    initialContractor ? 'file-complaint' : 'my-complaints'
  );

  // Form State
  const [contractorName, setContractorName] = useState<string>(initialContractor);
  const [issueType, setIssueType] = useState<string>('Poor Work Quality');
  const [description, setDescription] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('+91 98765 43210');
  const [selectedComplaintModal, setSelectedComplaintModal] = useState<ComplaintRecord | null>(null);

  // Filter complaints for current customer (Aditya Deshmukh)
  const myComplaints = complaints.filter(
    (c) => c.customerName === 'Aditya Deshmukh' || c.customerName === 'Sanjay Meghrajani' || true
  );

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contractorName) {
      showToast('Please select or enter contractor name');
      return;
    }
    if (!description.trim()) {
      showToast('Please describe your issue');
      return;
    }

    fileComplaint({
      customerName: 'Aditya Deshmukh',
      customerPhone,
      contractorName,
      issueType,
      description,
    });

    // Reset form & view list
    setDescription('');
    setActiveSubTab('my-complaints');
  };

  return (
    <div className="space-y-5 pb-8 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/customer/profile')}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Complaints & Action Reports</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">WTGCA Consumer Dispute Cell</p>
          </div>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('my-complaints')}
          className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeSubTab === 'my-complaints'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>My Complaints ({myComplaints.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('file-complaint')}
          className={`py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeSubTab === 'file-complaint'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>File Complaint</span>
        </button>
      </div>

      {/* TAB 1: MY COMPLAINTS & REPORTS */}
      {activeSubTab === 'my-complaints' && (
        <div className="space-y-4">
          {myComplaints.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">No Complaints Recorded</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                You have not filed any work quality or project timeline disputes. All active contractor bookings are running smoothly!
              </p>
              <button
                onClick={() => setActiveSubTab('file-complaint')}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md hover:bg-blue-700"
              >
                File New Dispute
              </button>
            </div>
          ) : (
            myComplaints.map((cmp) => {
              const isResolved = cmp.status === 'Resolved';
              return (
                <div
                  key={cmp.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-4 space-y-3 hover:border-slate-300 transition-all"
                >
                  {/* Top Row: Ticket ID & Status */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-200">
                        {cmp.ticketNo}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">Filed on {cmp.date}</span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                        cmp.status === 'Resolved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : cmp.status === 'In Progress'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {cmp.status}
                    </span>
                  </div>

                  {/* Contractor & Issue Info */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Contractor:</span>
                      <span className="font-bold text-slate-900">{cmp.contractorName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-rose-600 font-bold">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>Issue: {cmp.issueType}</span>
                    </div>
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mt-1 leading-relaxed">
                      "{cmp.description}"
                    </p>
                  </div>

                  {/* ACTION REPORT SECTION (WHEN RESOLVED OR UNDER INVESTIGATION) */}
                  {cmp.actionReport ? (
                    <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-emerald-800 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>WTGCA Action Report ({cmp.actionReportDate || 'Resolved'})</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                          Official Resolution
                        </span>
                      </div>
                      <p className="text-xs text-emerald-950 font-medium leading-relaxed">
                        {cmp.actionReport}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-2.5 flex items-center justify-between text-xs text-amber-800 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Action report pending WTGCA Committee review...</span>
                      </span>
                    </div>
                  )}

                  {/* Download Report Button */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <button
                      onClick={() => downloadComplaintReportPDF(cmp)}
                      className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <Download className="w-4 h-4 text-blue-400" />
                      <span>Download Official Report PDF</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: FILE NEW COMPLAINT */}
      {activeSubTab === 'file-complaint' && (
        <form onSubmit={handleSubmitComplaint} className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>File Trade Complaint & Request Report</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Submit your dispute directly to the Wardha Association Administration.
            </p>
          </div>

          {/* Select Contractor */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">Select Contractor *</label>
            <select
              value={contractorName}
              onChange={(e) => setContractorName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
              required
            >
              <option value="">-- Choose Wardha Contractor --</option>
              {contractors.map((c) => (
                <option key={c.id} value={c.businessName}>
                  {c.businessName} ({c.name})
                </option>
              ))}
              <option value="Om Shiva Tile & Elevation Works">Om Shiva Tile & Elevation Works</option>
              <option value="Kalmegh Marble Polishers">Kalmegh Marble Polishers</option>
              <option value="Wardha Royal Granite">Wardha Royal Granite</option>
              <option value="Other / Unregistered Mason">Other Contractor / Vendor</option>
            </select>
          </div>

          {/* Issue Category */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">Dispute Category *</label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            >
              <option value="Poor Work Quality">Poor Work Quality (Lippage/Cracks/Grouting)</option>
              <option value="Delay in Completion">Delay in Project Completion Schedule</option>
              <option value="Overcharging">Overcharging / Unjustified Rate Deviation</option>
              <option value="Misbehaviour">Contractor Misbehaviour / Unprofessionalism</option>
              <option value="Fraud">Unverified Seals / Fraudulent Material Substitutes</option>
              <option value="Other">Other Masonry Complaint</option>
            </select>
          </div>

          {/* Phone Number */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">Your Contact Phone *</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900"
                required
              />
            </div>
          </div>

          {/* Issue Description */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">Detailed Explanation *</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened, location of tile/granite defect, payment disputes, etc..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Submit Complaint & Notify Admin</span>
          </button>
        </form>
      )}
    </div>
  );
};
