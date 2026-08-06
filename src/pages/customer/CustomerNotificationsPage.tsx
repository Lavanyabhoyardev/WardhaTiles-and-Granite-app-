import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronLeft, CheckCircle2, Send, AlertTriangle, ShieldCheck, Clock } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

export const CustomerNotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { broadcastNotifications } = useRole();

  const mockNotifications = [
    {
      id: 'n1',
      title: 'Quotation Received from Om Shiva Tiles',
      message: 'Rajesh Pawar sent a formal estimate of ₹1,85,000 for your Italian Marble tiling request.',
      time: '10 mins ago',
      type: 'quote',
      unread: true,
    },
    {
      id: 'n2',
      title: 'WTGCA Action Report Updated',
      message: 'Resolution report #WTGCA-2026-901 for your trade complaint has been published by Committee.',
      time: '2 hours ago',
      type: 'complaint',
      unread: false,
    },
    {
      id: 'n3',
      title: 'Project Marked Completed',
      message: 'Your project at Civil Lines has been marked finished. Please leave a star rating review!',
      time: '1 day ago',
      type: 'project',
      unread: false,
    },
  ];

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header */}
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
              <Bell className="w-4 h-4 text-blue-600" />
              <span>Notifications & Alerts</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">Project updates & official announcements</p>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {mockNotifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-3xl border transition-all space-y-2 ${
              n.unread ? 'bg-blue-50/50 border-blue-200 shadow-sm' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded-full border border-blue-200">
                {n.type} update
              </span>
              <span className="text-[10px] font-semibold text-slate-400">{n.time}</span>
            </div>
            <h3 className="text-xs font-black text-slate-900">{n.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
          </div>
        ))}

        {/* Broadcast Notifications from Admin */}
        {broadcastNotifications.map((b) => (
          <div key={b.id} className="p-4 rounded-3xl bg-amber-50/70 border border-amber-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-full">
                WTGCA Announcement
              </span>
              <span className="text-[10px] font-semibold text-amber-700">{b.sentDate}</span>
            </div>
            <h3 className="text-xs font-black text-slate-900">{b.title}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">{b.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
