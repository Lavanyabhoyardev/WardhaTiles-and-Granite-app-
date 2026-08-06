import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Search,
  MessageSquare,
  FileText,
  User,
  LayoutDashboard,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

export const MobileBottomNav: React.FC = () => {
  const { role, conversations, leads, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const location = useLocation();

  const totalUnreadChats = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
  const pendingLeadsCount = leads.filter((l) => l.status === 'pending').length;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around z-40 shrink-0 select-none shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">
      {role === 'customer' ? (
        <>
          {/* CUSTOMER MODE NAVIGATION */}
          <Link
            to="/customer"
            className={`flex flex-col items-center gap-1 transition-all ${
              isActive('/customer') ? 'text-blue-600 font-black scale-105' : 'text-slate-500 font-semibold'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </Link>

          <Link
            to="/customer/contractors"
            className={`flex flex-col items-center gap-1 transition-all ${
              isActive('/customer/contractors') ? 'text-blue-600 font-black scale-105' : 'text-slate-500 font-semibold'
            }`}
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px]">Search</span>
          </Link>

          <Link
            to="/customer/chats"
            className={`flex flex-col items-center gap-1 transition-all relative ${
              isActive('/customer/chats') || location.pathname.startsWith('/customer/chat/')
                ? 'text-blue-600 font-black scale-105'
                : 'text-slate-500 font-semibold'
            }`}
          >
            <div className="relative">
              <MessageSquare className="w-5 h-5" />
              {totalUnreadChats > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {totalUnreadChats}
                </span>
              )}
            </div>
            <span className="text-[10px]">Chats</span>
          </Link>

          <Link
            to="/customer/inquiries"
            className={`flex flex-col items-center gap-1 transition-all ${
              isActive('/customer/inquiries') ? 'text-blue-600 font-black scale-105' : 'text-slate-500 font-semibold'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-[10px]">Projects</span>
          </Link>

          <Link
            to="/customer/profile"
            className={`flex flex-col items-center gap-1 transition-all ${
              isActive('/customer/profile') ? 'text-blue-600 font-black scale-105' : 'text-slate-500 font-semibold'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </Link>
        </>
      ) : (
        <>
          {/* CONTRACTOR MODE NAVIGATION */}
          <Link
            to="/contractor"
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              isActive('/contractor') ? 'text-blue-600 font-bold' : 'text-slate-500 font-medium'
            }`}
          >
            <LayoutDashboard className="w-[18px] h-[18px]" />
            <span className="text-[10px]">{t.home}</span>
          </Link>

          <Link
            to="/contractor/leads"
            className={`flex flex-col items-center gap-0.5 transition-colors relative ${
              isActive('/contractor/leads') ? 'text-blue-600 font-bold' : 'text-slate-500 font-medium'
            }`}
          >
            <div className="relative">
              <FileText className="w-[18px] h-[18px]" />
              {pendingLeadsCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {pendingLeadsCount}
                </span>
              )}
            </div>
            <span className="text-[10px]">{t.leads}</span>
          </Link>

          {/* CONTRACTOR CHATS ITEM */}
          <Link
            to="/contractor/chats"
            className={`flex flex-col items-center gap-0.5 transition-colors relative ${
              isActive('/contractor/chats') || location.pathname.startsWith('/contractor/chat/')
                ? 'text-blue-600 font-bold'
                : 'text-slate-500 font-medium'
            }`}
          >
            <div className="relative">
              <MessageSquare className="w-[18px] h-[18px]" />
              {totalUnreadChats > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {totalUnreadChats}
                </span>
              )}
            </div>
            <span className="text-[10px]">{t.chats}</span>
          </Link>

          <Link
            to="/contractor/projects"
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              isActive('/contractor/projects') ? 'text-blue-600 font-bold' : 'text-slate-500 font-medium'
            }`}
          >
            <Layers className="w-[18px] h-[18px]" />
            <span className="text-[10px]">{t.portfolio}</span>
          </Link>

          <Link
            to="/contractor/digital-id"
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              isActive('/contractor/digital-id') ? 'text-blue-600 font-bold' : 'text-slate-500 font-medium'
            }`}
          >
            <ShieldCheck className="w-[18px] h-[18px]" />
            <span className="text-[10px]">{t.qrCard}</span>
          </Link>
        </>
      )}
    </div>
  );
};
