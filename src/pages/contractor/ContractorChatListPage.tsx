import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Pin, MessageSquare, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

export const ContractorChatListPage: React.FC = () => {
  const navigate = useNavigate();
  const { conversations, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter((c) => {
    const nameMatch = (c.customerName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const projectMatch = (c.projectName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const msgMatch = c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    return nameMatch || projectMatch || msgMatch;
  });

  const pinnedConversations = filteredConversations.filter((c) => c.isPinned);
  const otherConversations = filteredConversations.filter((c) => !c.isPinned);

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif] select-none">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.customerConversations}</h1>
          <p className="text-xs text-slate-500 font-medium">{t.chatsSub}</p>
        </div>
        <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2.5 py-1 rounded-full border border-amber-300 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
          Pro Partner
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder={t.searchCustomerProject}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-2xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none"
        />
      </div>

      {/* Conversations List */}
      {filteredConversations.length > 0 ? (
        <div className="space-y-4">
          {/* PINNED CHATS SECTION */}
          {pinnedConversations.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                <Pin className="w-3 h-3 text-amber-500" />
                <span>{t.pinnedConversations}</span>
              </div>
              <div className="space-y-2">
                {pinnedConversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => navigate(`/contractor/chat/${conv.id}`)}
                    className="p-3 bg-white rounded-2xl border border-amber-200/80 shadow-sm hover:shadow-md cursor-pointer transition-all flex items-center gap-3 active:scale-[0.99]"
                  >
                    <div className="relative shrink-0">
                      <img
                        src={conv.customerPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                        alt={conv.customerName}
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-400/40"
                      />
                      {conv.isOnline && (
                        <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white absolute -bottom-0.5 -right-0.5 shadow-sm" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-black text-slate-900 truncate">{conv.customerName || 'Aditya Deshmukh'}</h3>
                        <span className="text-[10px] text-slate-400 font-semibold shrink-0">{conv.lastMessageTime}</span>
                      </div>
                      <p className="text-[10px] text-blue-700 font-bold truncate">{conv.projectName}</p>
                      <p className="text-[11px] text-slate-500 truncate font-medium">
                        {conv.id === 'conv_c1' ? t.dummyContractorMsg3 : conv.id === 'conv_c2' ? t.dummyContractorMsg4 : conv.id === 'conv_c3' ? t.dummyContractorMsg5 : conv.lastMessage}
                      </p>
                    </div>

                    {conv.unreadCount > 0 && (
                      <span className="w-5 h-5 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full flex items-center justify-center shrink-0 shadow-md">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REGULAR CHATS SECTION */}
          <div className="space-y-2">
            {pinnedConversations.length > 0 && (
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block pt-1">
                {t.recentChats}
              </span>
            )}
            <div className="space-y-2">
              {otherConversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => navigate(`/contractor/chat/${conv.id}`)}
                  className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all flex items-center gap-3 active:scale-[0.99]"
                >
                  <div className="relative shrink-0">
                    <img
                      src={conv.customerPhoto || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'}
                      alt={conv.customerName}
                      className="w-12 h-12 rounded-2xl object-cover ring-1 ring-slate-200"
                    />
                    {conv.isOnline && (
                      <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white absolute -bottom-0.5 -right-0.5 shadow-sm" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900 truncate">{conv.customerName}</h3>
                      <span className="text-[10px] text-slate-400 font-semibold shrink-0">{conv.lastMessageTime}</span>
                    </div>
                    <p className="text-[10px] text-blue-600 font-bold truncate">{conv.projectName}</p>
                      <p className="text-[11px] text-slate-500 truncate font-medium">
                        {conv.id === 'conv_c1' ? t.dummyContractorMsg3 : conv.id === 'conv_c2' ? t.dummyContractorMsg4 : conv.id === 'conv_c3' ? t.dummyContractorMsg5 : conv.lastMessage}
                      </p>
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="w-5 h-5 bg-blue-600 text-white text-[10px] font-black rounded-full flex items-center justify-center shrink-0 shadow-md">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3 shadow-sm my-6">
          <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200 shadow-inner">
            <MessageSquare className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">{t.noConversations}</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed pt-1">
              {t.noConversationsSub}
            </p>
          </div>
          <button
            onClick={() => navigate('/contractor/leads')}
            className="px-5 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-2xl shadow-md inline-flex items-center gap-1.5"
          >
            <span>{t.browseLeads}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
