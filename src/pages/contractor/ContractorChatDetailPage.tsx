import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Send,
  Phone,
  Camera,
  FileText,
  CheckCheck,
  Calculator,
  ShieldCheck,
  ChevronRight,
  Download,
  FileCheck,
  Sparkles,
  Info,
  X,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { ProjectTimelineStage, ChatMessage } from '../../types';
import { DigitalAgreementModal } from '../../components/common/DigitalAgreementModal';
import { WarrantyGeneratorModal } from '../../components/common/WarrantyGeneratorModal';
import { getTranslation } from '../../utils/appTranslations';

export const ContractorChatDetailPage: React.FC = () => {
  const { chatId } = useParams<{ chatId: string }>();
  const navigate = useNavigate();
  const { conversations, messages, sendMessage, updateTimelineStage, showToast, activeContractorId, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const conv = conversations.find((c) => c.id === chatId || c.contractorId === activeContractorId) || conversations[0];
  const currentMessages = messages.filter((m) => m.conversationId === conv.id);

  const [inputMsg, setInputMsg] = useState('');
  const [showQuoteSheet, setShowQuoteSheet] = useState(false);
  const [showRequirementModal, setShowRequirementModal] = useState(false);
  const [showAgreementModal, setShowAgreementModal] = useState(false);
  const [showWarrantyModal, setShowWarrantyModal] = useState(false);

  // Quote Form State inside sheet
  const [materialCost, setMaterialCost] = useState<number>(98000);
  const [labourCost, setLabourCost] = useState<number>(49000);
  const [durationDays, setDurationDays] = useState<number>(6);
  const [validityDays, setValidityDays] = useState<number>(15);
  const [quoteNotes, setQuoteNotes] = useState<string>('Includes Black Galaxy Granite, double moulding edge polish & Laticrete adhesive');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const timelineStages: ProjectTimelineStage[] = [
    'New Request',
    'Quotation Sent',
    'Accepted',
    'Work Started',
    'Ongoing',
    'Completed',
    'Warranty Issued',
  ];

  const getStageTranslation = (stageName: string) => {
    switch (stageName) {
      case 'New Request': return t.stageNewRequest;
      case 'Quotation Sent': return t.stageQuotationSent;
      case 'Accepted': return t.stageAccepted;
      case 'Work Started': return t.stageWorkStarted;
      case 'Ongoing': return t.stageOngoing;
      case 'Completed': return t.stageCompleted;
      case 'Warranty Issued': return t.stageWarrantyIssued;
      default: return stageName;
    }
  };

  const quickReplies = [
    t.quickThankYou,
    t.quickShareMeasurements,
    t.quickPleaseSharePhotos,
    t.quickVisitTomorrow,
    t.quickQuotationSent,
    t.quickWorkStartWeekend,
  ];

  const getLocalizedMsgText = (msg: ChatMessage) => {
    if (msg.id === 'm1') return t.dummyCustomerMsg1;
    if (msg.id === 'm2') return t.dummyContractorMsg1;
    if (msg.id === 'm3') return t.dummyContractorMsg2;
    if (msg.id === 'm4') return t.dummyContractorMsg3;
    return msg.text;
  };

  const handleSendText = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMsg.trim()) return;

    sendMessage(conv.contractorId, inputMsg.trim(), 'text');
    setInputMsg('');
  };

  const handleQuickReply = (text: string) => {
    sendMessage(conv.contractorId, text, 'text');
  };

  const handleSendQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    const totalAmount = materialCost + labourCost;

    sendMessage(
      conv.contractorId,
      `Official WTGCA Rate Quote for ${conv.requirementData?.areaSqFt || 1200} Sq.Ft`,
      'quote',
      undefined,
      {
        areaSqFt: conv.requirementData?.areaSqFt || 1200,
        materialCost,
        labourCost,
        amount: totalAmount,
        durationDays,
        validityDays,
        notes: quoteNotes,
      }
    );

    updateTimelineStage(conv.id, 'Quotation Sent');
    setShowQuoteSheet(false);
    showToast(t.quickQuotationSent);
  };

  const handleSendAgreement = () => {
    sendMessage(
      conv.contractorId,
      'WTGCA Legal Agreement Draft generated for signing.',
      'agreement'
    );
    updateTimelineStage(conv.id, 'Accepted');
    showToast(t.sysAgreementSigned);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] -mx-4 -my-4 bg-[#F1F5F9] font-['Inter',sans-serif] select-none">
      {/* 1. CONTRACTOR CHAT HEADER */}
      <div className="bg-slate-900 text-white px-3 py-2.5 flex items-center justify-between z-20 shrink-0 shadow-md">
        <div className="flex items-center gap-2.5">
          <button onClick={() => navigate('/contractor/chats')} className="p-1.5 rounded-xl bg-white/10 text-slate-200">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <img
            src={conv.customerPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
            alt={conv.customerName}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-amber-400/40"
          />
          <div>
            <h3 className="text-xs font-black text-white truncate">{conv.customerName}</h3>
            <p className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.online} • Customer
            </p>
          </div>
        </div>

        <a
          href={`tel:${conv.customerPhone || '+919876543210'}`}
          className="p-2 bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center shadow-sm"
        >
          <Phone className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 2. PINNED REQUIREMENT SUMMARY CARD */}
      {conv.requirementData && (
        <div className="p-3 bg-white border-b border-slate-200 shadow-sm shrink-0 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-black text-blue-700 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              {t.customerRequirementSummary}
            </span>
            <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-black text-[9px]">
              {conv.requirementData.areaSqFt} Sq.Ft
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div>
              <h4 className="font-bold text-slate-900">{conv.requirementData.category}</h4>
              <p className="text-[10px] text-slate-500">{conv.requirementData.location} • Budget: ₹{conv.requirementData.budget.toLocaleString('en-IN')}</p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowRequirementModal(true)}
                className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-xl border border-slate-200"
              >
                {t.view}
              </button>
              <button
                onClick={() => setShowQuoteSheet(true)}
                className="px-2.5 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-xl shadow-sm flex items-center gap-1"
              >
                <Calculator className="w-3 h-3 text-amber-300" />
                {t.sendQuote}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. PROJECT TIMELINE TRACKER BAR */}
      <div className="bg-slate-800 text-slate-200 px-3 py-1.5 border-b border-slate-700 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 text-[9px] font-bold">
        <span className="text-amber-400 shrink-0 font-extrabold">{t.stage}:</span>
        {timelineStages.map((stage) => {
          const isActive = conv.timelineStage === stage;
          return (
            <button
              key={stage}
              onClick={() => updateTimelineStage(conv.id, stage)}
              className={`px-2 py-0.5 rounded-full shrink-0 transition-all ${
                isActive ? 'bg-amber-400 text-slate-950 font-black shadow-sm' : 'bg-slate-700 text-slate-300'
              }`}
            >
              {getStageTranslation(stage)}
            </button>
          );
        })}
      </div>

      {/* 4. MESSAGES SCROLL VIEW */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {currentMessages.map((msg) => {
          const isContractor = msg.senderId === conv.contractorId;
          const msgText = getLocalizedMsgText(msg);
          return (
            <div key={msg.id} className={`flex ${isContractor ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-3 text-xs space-y-2 shadow-sm ${
                  isContractor
                    ? 'bg-slate-900 text-white rounded-br-xs border border-slate-800'
                    : 'bg-white text-slate-900 border border-slate-200 rounded-bl-xs'
                }`}
              >
                {/* Text Content */}
                {msgText && <p className="leading-relaxed font-medium">{msgText}</p>}

                {/* Attachment Image */}
                {msg.type === 'image' && msg.attachmentUrl && (
                  <div className="rounded-xl overflow-hidden mt-1 border border-white/20">
                    <img src={msg.attachmentUrl} alt="Attached" className="w-full h-36 object-cover" />
                  </div>
                )}

                {/* Quotation Card */}
                {msg.type === 'quote' && msg.quoteData && (
                  <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 rounded-xl space-y-2 shadow-md">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
                      <span>{t.wtgcaRateQuotation}</span>
                      <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded text-[9px]">
                        {msg.quoteData.areaSqFt} Sq.Ft
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span>{t.materialCostLabel.replace(' (₹)', '')}:</span>
                        <span>₹{msg.quoteData.materialCost?.toLocaleString('en-IN') || '98,000'}</span>
                      </div>
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span>{t.labourCostLabel.replace(' (₹)', '')}:</span>
                        <span>₹{msg.quoteData.labourCost?.toLocaleString('en-IN') || '49,000'}</span>
                      </div>
                      <div className="flex justify-between text-xs font-black pt-1 border-t border-slate-950/20">
                        <span>{t.totalEstimatedQuote}:</span>
                        <span className="text-sm">₹{msg.quoteData.amount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <p className="text-[10px] italic leading-tight text-slate-900 font-medium">
                      "{msg.quoteData.notes}"
                    </p>

                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button
                        onClick={() => showToast('Quotation PDF downloaded!')}
                        className="py-1.5 bg-slate-950 text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1"
                      >
                        <Download className="w-3 h-3 text-amber-400" />
                        {t.pdfQuote}
                      </button>
                      <button
                        onClick={handleSendAgreement}
                        className="py-1.5 bg-white text-slate-950 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 shadow-sm"
                      >
                        <FileCheck className="w-3 h-3 text-blue-600" />
                        {t.sendAgreement}
                      </button>
                    </div>
                  </div>
                )}

                {/* Timestamp & Read Receipts */}
                <div className={`flex items-center justify-end gap-1 text-[9px] ${isContractor ? 'text-slate-400' : 'text-slate-400'}`}>
                  <span>{msg.timestamp}</span>
                  {isContractor && <CheckCheck className="w-3.5 h-3.5 text-amber-400" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* 5. QUICK REPLIES ROW */}
      <div className="bg-white border-t border-slate-200 p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
        <span className="text-[9px] font-black text-slate-400 uppercase shrink-0">Quick:</span>
        {quickReplies.map((reply) => (
          <button
            key={reply}
            onClick={() => handleQuickReply(reply)}
            className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-xl text-[10px] font-bold shrink-0 border border-slate-200 transition-colors"
          >
            {reply}
          </button>
        ))}
      </div>

      {/* 6. INPUT ACTION BAR */}
      <form onSubmit={handleSendText} className="bg-white border-t border-slate-200 p-2 flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setShowQuoteSheet(true)}
          className="p-2 bg-amber-100 text-amber-900 rounded-xl font-bold text-xs flex items-center gap-1 shrink-0"
          title={t.sendQuote}
        >
          <Calculator className="w-4 h-4 text-amber-600" />
        </button>

        <button
          type="button"
          onClick={() => setShowAgreementModal(true)}
          className="p-2 bg-blue-100 text-blue-900 rounded-xl font-bold text-xs flex items-center gap-1 shrink-0"
          title={t.agreement}
        >
          <FileCheck className="w-4 h-4 text-blue-600" />
        </button>

        <button
          type="button"
          onClick={() => setShowWarrantyModal(true)}
          className="p-2 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs flex items-center gap-1 shrink-0"
          title={t.warranty}
        >
          <Sparkles className="w-4 h-4 text-emerald-600" />
        </button>

        <input
          type="text"
          placeholder={t.writeMessage}
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          className="flex-1 px-3 py-2 bg-slate-100 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="p-2.5 bg-blue-600 text-white rounded-xl shadow-md font-bold text-xs hover:bg-blue-700 transition-all shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* SEND QUOTE SHEET MODAL */}
      {showQuoteSheet && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-end justify-center p-0">
          <div className="bg-white rounded-t-3xl w-full max-w-sm p-4 space-y-3 text-slate-900 shadow-2xl animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div>
                <h3 className="text-sm font-black text-slate-900">{t.sendItemizedQuote}</h3>
                <p className="text-[10px] text-slate-500">{t.officialWtgcaQuoteBuilder}</p>
              </div>
              <button onClick={() => setShowQuoteSheet(false)} className="p-1 rounded-full bg-slate-100">
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            <form onSubmit={handleSendQuotation} className="space-y-3 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{t.materialCostLabel}</label>
                  <input
                    type="number"
                    value={materialCost}
                    onChange={(e) => setMaterialCost(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{t.labourCostLabel}</label>
                  <input
                    type="number"
                    value={labourCost}
                    onChange={(e) => setLabourCost(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{t.estDurationDays}</label>
                  <input
                    type="number"
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{t.quoteValidityDays}</label>
                  <input
                    type="number"
                    value={validityDays}
                    onChange={(e) => setValidityDays(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">{t.scopeNotes}</label>
                <textarea
                  value={quoteNotes}
                  onChange={(e) => setQuoteNotes(e.target.value)}
                  rows={2}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-200 flex justify-between items-center text-xs font-black">
                <span>{t.totalEstimatedQuote}:</span>
                <span className="text-sm text-blue-700">₹{(materialCost + labourCost).toLocaleString('en-IN')}</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-2xl shadow-md text-xs"
              >
                {t.sendOfficialQuoteCard}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DIGITAL AGREEMENT & WARRANTY MODALS */}
      <DigitalAgreementModal
        isOpen={showAgreementModal}
        onClose={() => setShowAgreementModal(false)}
        customerName={conv.customerName}
      />

      <WarrantyGeneratorModal
        isOpen={showWarrantyModal}
        onClose={() => setShowWarrantyModal(false)}
        customerName={conv.customerName}
      />
    </div>
  );
};
