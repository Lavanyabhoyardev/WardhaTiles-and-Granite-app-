import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronLeft } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { getTranslation } from '../../utils/appTranslations';

export const ContractorNotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { broadcastNotifications, appLanguage } = useRole();
  const t = getTranslation(appLanguage);

  const mockContractorNotifications = [
    {
      id: 'cn1',
      title: appLanguage === 'en' ? 'New Lead Request: Italian Marble Tiling' : appLanguage === 'hi' ? 'नई लीड: इटालियन मार्बल टाइलिंग' : 'नवीन लीड: इटालियन मार्बल टाइलिंग',
      message: appLanguage === 'en' ? 'Aditya Deshmukh in Wardha City requested a custom estimate for 2,400 Sq.Ft.' : appLanguage === 'hi' ? 'आदित्य देशमुख ने 2,400 स्क्वेयर फ़ीट के लिए कस्टम अनुमान मांगा।' : 'आदित्य देशमुख यांनी 2,400 चौरस फुटांसाठी अंदाज मागितला.',
      time: appLanguage === 'en' ? '5 mins ago' : appLanguage === 'hi' ? '5 मिनट पहले' : '5 मिनिटांपूर्वी',
      type: 'lead',
      unread: true,
    },
    {
      id: 'cn2',
      title: appLanguage === 'en' ? 'KYC Gold Badge Approved!' : appLanguage === 'hi' ? 'KYC गोल्ड बैज स्वीकृत!' : 'KYC गोल्ड बॅज मंजूर!',
      message: appLanguage === 'en' ? 'Your Aadhaar and business documents have been verified by the WTGCA Committee.' : appLanguage === 'hi' ? 'आपके आधार और व्यवसाय दस्तावेजों को WTGCA समिति ने सत्यापित कर लिया है।' : 'तुमचे आधार व व्यवसाय कागदपत्रे WTGCA समितीने पडताळली.',
      time: appLanguage === 'en' ? '3 hours ago' : appLanguage === 'hi' ? '3 घंटे पहले' : '3 तासांपूर्वी',
      type: 'kyc',
      unread: false,
    },
    {
      id: 'cn3',
      title: appLanguage === 'en' ? '5-Star Review Received' : appLanguage === 'hi' ? '5 स्टार रिव्यू मिला' : '5 स्टार रिव्ह्यू मिळाला',
      message: appLanguage === 'en' ? 'Sanjay Meghrajani left a 5-star review: "Excellent lippage-free tile alignment!"' : appLanguage === 'hi' ? 'संजय मेघराजनी ने 5 स्टार रिव्यू दिया।' : 'संजय मेघराजनी यांनी 5 स्टार रिव्ह्यू दिला.',
      time: appLanguage === 'en' ? '1 day ago' : appLanguage === 'hi' ? '1 दिन पहले' : '1 दिवसापूर्वी',
      type: 'review',
      unread: false,
    },
  ];

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header */}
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
              <Bell className="w-4 h-4 text-blue-600" />
              <span>{t.notificationsTitle}</span>
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">{t.notificationsSub}</p>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {mockContractorNotifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-3xl border transition-all space-y-2 ${
              n.unread ? 'bg-amber-50/60 border-amber-200 shadow-sm' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-full">
                {n.type} notification
              </span>
              <span className="text-[10px] font-semibold text-slate-400">{n.time}</span>
            </div>
            <h3 className="text-xs font-black text-slate-900">{n.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
          </div>
        ))}

        {/* Broadcast Notifications from Admin */}
        {broadcastNotifications.map((b) => (
          <div key={b.id} className="p-4 rounded-3xl bg-blue-50/70 border border-blue-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                Secretariat Notice
              </span>
              <span className="text-[10px] font-semibold text-blue-600">{b.sentDate}</span>
            </div>
            <h3 className="text-xs font-black text-slate-900">{b.title}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">{b.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
