import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Send,
  Paperclip,
  Camera,
  ShieldCheck,
  CheckCheck,
  FileText,
  Phone,
  Image as ImageIcon,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';
import { ChatMessage } from '../../types';

export const ChatDetailPage: React.FC = () => {
  const { contractorId } = useParams<{ contractorId: string }>();
  const navigate = useNavigate();
  const { contractors, conversations, messages, sendMessage, showToast, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const contractor = contractors.find((c) => c.id === contractorId) || contractors[0];
  const conv = conversations.find((c) => c.contractorId === contractor.id);
  const convId = conv ? conv.id : `conv_${contractor.id}`;

  const currentMessages = messages.filter((m) => m.conversationId === convId);

  const [inputMsg, setInputMsg] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const getLocalizedMsgText = (msg: ChatMessage) => {
    if (msg.id === 'm1') return t.dummyCustomerMsg1;
    if (msg.id === 'm2') return t.dummyContractorMsg1;
    if (msg.id === 'm3') return t.dummyContractorMsg2;
    if (msg.id === 'm4') return t.dummyContractorMsg3;
    return msg.text;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    sendMessage(contractor.id, inputMsg.trim(), 'text');
    setInputMsg('');
  };

  const handleSendSamplePhoto = () => {
    sendMessage(
      contractor.id,
      'Sending photo of my living room flooring area requirement.',
      'image',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    );
    showToast('Requirement photo attached to chat!');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] -mx-4 -my-4 bg-[#F1F5F9] font-['Inter',sans-serif]">
      {/* Sub-Header: Contractor Info & Call */}
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between z-10 shrink-0 shadow-sm">
        <div className="flex items-center gap-2.5">
          <button onClick={() => navigate('/customer/chats')} className="p-1 rounded-lg text-slate-600 hover:bg-slate-100">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <img src={contractor.photo} alt={contractor.name} className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200" />
          <div>
            <h3 className="text-xs font-bold text-slate-900 truncate">{contractor.name}</h3>
            <p className="text-[9px] text-emerald-600 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {t.online} • {contractor.businessName}
            </p>
          </div>
        </div>

        <a
          href={`tel:${contractor.phone}`}
          className="p-2 bg-emerald-50 text-emerald-700 rounded-xl font-bold text-xs flex items-center gap-1"
        >
          <Phone className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Pinned WTGCA Protection Notice */}
      <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-[10px] text-amber-900 font-medium flex items-center gap-1.5 shrink-0">
        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
        <span>WTGCA Trade Protection: Rate quotes exchanged here are legally binding under association rules.</span>
      </div>

      {/* Messages Scroll View */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {currentMessages.map((msg) => {
          const isUser = msg.senderId === 'user';
          const msgText = getLocalizedMsgText(msg);
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl p-3 text-xs space-y-1.5 shadow-sm ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-br-xs'
                    : 'bg-white text-slate-900 border border-slate-200/80 rounded-bl-xs'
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

                {/* Quote PDF Card Attachment */}
                {msg.type === 'quote' && msg.quoteData && (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 text-slate-900 space-y-1 mt-1">
                    <div className="flex items-center justify-between text-[10px] font-black text-amber-900 uppercase">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-amber-600" />
                        {t.pdfQuote}
                      </span>
                      <span>{msg.quoteData.areaSqFt} Sq.Ft</span>
                    </div>
                    <p className="text-sm font-black text-blue-700">₹{msg.quoteData.amount.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-slate-600 italic">{msg.quoteData.notes}</p>
                  </div>
                )}

                {/* Timestamp & Read Receipt */}
                <div className={`flex items-center justify-end gap-1 text-[9px] ${isUser ? 'text-blue-100' : 'text-slate-400'}`}>
                  <span>{msg.timestamp}</span>
                  {isUser && <CheckCheck className="w-3.5 h-3.5 text-amber-300" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Input Action Bar */}
      <form onSubmit={handleSend} className="bg-white border-t border-slate-200 p-2 flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={handleSendSamplePhoto}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
          title="Attach photo"
        >
          <Camera className="w-4 h-4" />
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
    </div>
  );
};
