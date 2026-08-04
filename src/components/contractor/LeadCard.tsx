import React, { useState } from 'react';
import { Phone, Mail, MapPin, Calendar, CheckCircle2, Clock, Send, IndianRupee, FileText } from 'lucide-react';
import { Lead } from '../../types';
import { useRole } from '../../context/RoleContext';

interface LeadCardProps {
  lead: Lead;
}

export const LeadCard: React.FC<LeadCardProps> = ({ lead }) => {
  const { updateLead } = useRole();
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteAmount, setQuoteAmount] = useState<number>(lead.quotedAmount || lead.budget || 50000);
  const [contractorNotes, setContractorNotes] = useState(lead.contractorNotes || '');

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    updateLead(lead.id, {
      status: 'quoted',
      quotedAmount: Number(quoteAmount),
      contractorNotes,
    });
    setShowQuoteForm(false);
  };

  const handleStatusChange = (status: 'accepted' | 'declined') => {
    updateLead(lead.id, { status });
  };

  const getStatusBadge = () => {
    switch (lead.status) {
      case 'pending':
        return (
          <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Pending Action
          </span>
        );
      case 'quoted':
        return (
          <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-3 py-1 rounded-full border border-blue-300 flex items-center gap-1">
            <Send className="w-3.5 h-3.5" />
            Quote Sent (₹{lead.quotedAmount?.toLocaleString('en-IN')})
          </span>
        );
      case 'accepted':
        return (
          <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Deal Accepted
          </span>
        );
      case 'declined':
        return (
          <span className="bg-rose-100 text-rose-800 text-xs font-extrabold px-3 py-1 rounded-full border border-rose-300">
            Declined
          </span>
        );
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200/80 shadow-md space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Lead #{lead.id} • {lead.date}
          </span>
          <h3 className="text-lg font-bold text-slate-900">{lead.customerName}</h3>
        </div>
        <div>{getStatusBadge()}</div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-slate-50 rounded-2xl text-xs">
        <div>
          <span className="text-slate-400 font-semibold block text-[10px] uppercase">Work Type</span>
          <span className="font-bold text-slate-800">{lead.projectCategory}</span>
        </div>
        <div>
          <span className="text-slate-400 font-semibold block text-[10px] uppercase">Project Area</span>
          <span className="font-bold text-slate-800">{lead.areaSqFt} Sq.Ft</span>
        </div>
        <div>
          <span className="text-slate-400 font-semibold block text-[10px] uppercase">Customer Budget</span>
          <span className="font-bold text-emerald-700">₹{lead.budget.toLocaleString('en-IN')}</span>
        </div>
        <div>
          <span className="text-slate-400 font-semibold block text-[10px] uppercase">Location</span>
          <span className="font-bold text-slate-800 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-blue-600" />
            {lead.location}
          </span>
        </div>
      </div>

      {/* Customer Message */}
      <div className="p-3 bg-blue-50/50 rounded-2xl border border-blue-100 text-xs space-y-1">
        <span className="font-bold text-blue-900 flex items-center gap-1">
          <FileText className="w-3.5 h-3.5 text-blue-600" />
          Customer Requirement Message:
        </span>
        <p className="text-slate-700 leading-relaxed italic">{lead.message}</p>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
        <a href={`tel:${lead.customerPhone}`} className="flex items-center gap-1.5 hover:text-blue-600">
          <Phone className="w-4 h-4 text-emerald-600" />
          {lead.customerPhone}
        </a>
        <a href={`mailto:${lead.customerEmail}`} className="flex items-center gap-1.5 hover:text-blue-600">
          <Mail className="w-4 h-4 text-blue-600" />
          {lead.customerEmail}
        </a>
      </div>

      {/* Contractor Quote Form (Toggle) */}
      {showQuoteForm ? (
        <form onSubmit={handleSendQuote} className="p-4 bg-slate-100 rounded-2xl space-y-3">
          <h4 className="text-xs font-bold text-slate-800 uppercase">Send Official Rate Quotation</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Your Total Quoted Price (₹)</label>
              <input
                type="number"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Estimate Note / Breakdown</label>
              <input
                type="text"
                value={contractorNotes}
                onChange={(e) => setContractorNotes(e.target.value)}
                placeholder="e.g. Includes Laticrete adhesive + labor charges"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowQuoteForm(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md"
            >
              Submit & Send Quote
            </button>
          </div>
        </form>
      ) : (
        /* Action Buttons */
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
          {lead.status === 'pending' && (
            <button
              onClick={() => setShowQuoteForm(true)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Send Estimate Quote
            </button>
          )}

          {lead.status === 'quoted' && (
            <div className="flex gap-2">
              <button
                onClick={() => handleStatusChange('accepted')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-2xl shadow-md"
              >
                Mark as Accepted
              </button>
              <button
                onClick={() => handleStatusChange('declined')}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-2xl"
              >
                Decline
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
