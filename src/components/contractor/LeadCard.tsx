import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Clock, Send, MessageSquare, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Lead } from '../../types';
import { useRole } from '../../context/RoleContext';

interface LeadCardProps {
  lead: Lead;
}

export const LeadCard: React.FC<LeadCardProps> = ({ lead }) => {
  const { updateLead, showToast } = useRole();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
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
    showToast('Quote sent successfully to customer!');
  };

  const handleReject = () => {
    updateLead(lead.id, { status: 'declined' });
    showToast('Lead request declined');
    setIsExpanded(false);
  };

  const renderStatusBadge = () => {
    switch (lead.status) {
      case 'pending':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Pending</span>;
      case 'quoted':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">Quoted ₹{lead.quotedAmount?.toLocaleString('en-IN')}</span>;
      case 'accepted':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Accepted</span>;
      case 'declined':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-500 border border-slate-200">Declined</span>;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs font-['Inter',sans-serif] text-slate-900 transition-all">
      {/* CLOSED COMPACT LEAD VIEW */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-3 flex items-center justify-between gap-2 cursor-pointer hover:bg-slate-50/80 rounded-2xl"
      >
        <div className="space-y-0.5 min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-bold text-slate-900 truncate">{lead.customerName}</h3>
            {renderStatusBadge()}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
            <span className="text-slate-800 font-semibold">{lead.projectCategory}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5 truncate">
              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
              {lead.location}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span className="font-bold text-blue-600">₹{lead.budget.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 font-mono">• {lead.date}</span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs shrink-0"
        >
          {isExpanded ? 'Hide' : 'Respond'}
        </button>
      </div>

      {/* EXPANDED DETAILED CARD (Single Clean View) */}
      {isExpanded && (
        <div className="p-3 border-t border-slate-100 bg-slate-50/60 rounded-b-2xl space-y-3 text-xs">
          {/* Requirement Message */}
          <div className="p-2.5 bg-white rounded-xl border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Requirement</span>
            <p className="text-slate-700 text-[11px] leading-relaxed">{lead.message || 'No additional details provided.'}</p>
          </div>

          {/* Customer Info & Budget Single Row */}
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 bg-white rounded-xl border border-slate-200 space-y-0.5">
              <span className="text-[9px] font-bold text-slate-400 uppercase block">Customer Contact</span>
              <p className="font-semibold text-slate-800">{lead.customerPhone}</p>
            </div>
            <div className="p-2 bg-white rounded-xl border border-slate-200 space-y-0.5">
              <span className="text-[9px] font-bold text-slate-400 uppercase block">Budget & Area</span>
              <p className="font-semibold text-blue-600">₹{lead.budget.toLocaleString('en-IN')} ({lead.areaSqFt} Sq.Ft)</p>
            </div>
          </div>

          {/* Rate Quote Form inside expanded card */}
          {showQuoteForm ? (
            <form onSubmit={handleSendQuote} className="p-3 bg-white rounded-xl border border-blue-200 space-y-2">
              <span className="text-[10px] font-bold text-blue-700 uppercase block">Send Rate Quote</span>
              <div className="space-y-2">
                <input
                  type="number"
                  placeholder="Quoted Amount (₹)"
                  value={quoteAmount}
                  onChange={(e) => setQuoteAmount(Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900"
                  required
                />
                <input
                  type="text"
                  placeholder="Note (e.g. Includes materials & fitting)"
                  value={contractorNotes}
                  onChange={(e) => setContractorNotes(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white font-semibold text-xs rounded-lg shadow-xs"
                >
                  Submit Quote
                </button>
                <button
                  type="button"
                  onClick={() => setShowQuoteForm(false)}
                  className="px-3 py-2 bg-slate-100 text-slate-600 font-semibold text-xs rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Action Buttons: Respond, Chat, Reject */
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setShowQuoteForm(true)}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs"
              >
                Respond (Quote)
              </button>
              <button
                onClick={() => navigate('/contractor/chats')}
                className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs rounded-xl flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>Chat</span>
              </button>
              <button
                onClick={handleReject}
                className="py-2 px-3 bg-slate-100 hover:bg-rose-50 text-rose-600 font-medium text-xs rounded-xl"
              >
                Reject
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
