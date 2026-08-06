import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Search, ShieldCheck } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

export const ChatListPage: React.FC = () => {
  const navigate = useNavigate();
  const { conversations, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  return (
    <div className="space-y-3 pb-6 font-['Inter',sans-serif]">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.customerConversations}</h1>
          <p className="text-xs text-slate-500 font-medium">{t.chatsSub}</p>
        </div>
        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2.5 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          {t.disputeProtected}
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder={t.searchConversations}
          className="w-full pl-9 pr-3 py-2 rounded-2xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none"
        />
      </div>

      {/* Conversation List */}
      <div className="space-y-2 pt-1">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => navigate(`/customer/chat/${conv.contractorId}`)}
            className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all flex items-center gap-3 active:scale-[0.99]"
          >
            {/* Avatar & Online Dot */}
            <div className="relative shrink-0">
              <img
                src={conv.contractorPhoto}
                alt={conv.contractorName}
                className="w-12 h-12 rounded-2xl object-cover ring-1 ring-slate-200"
              />
              {conv.isOnline && (
                <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white absolute -bottom-0.5 -right-0.5 shadow-sm" />
              )}
            </div>

            {/* Middle Details */}
            <div className="flex-1 min-w-0 space-y-0.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 truncate">{conv.contractorName}</h3>
                <span className="text-[10px] text-slate-400 font-semibold shrink-0">{conv.lastMessageTime}</span>
              </div>
              <p className="text-[11px] text-slate-500 truncate font-medium">
                {conv.id === 'conv_c1' ? t.dummyContractorMsg3 : conv.id === 'conv_c2' ? t.dummyContractorMsg4 : conv.id === 'conv_c3' ? t.dummyContractorMsg5 : conv.lastMessage}
              </p>
            </div>

            {/* Unread Badge */}
            {conv.unreadCount > 0 && (
              <span className="w-5 h-5 bg-blue-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shrink-0 shadow-md">
                {conv.unreadCount}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
