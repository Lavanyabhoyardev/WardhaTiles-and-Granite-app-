import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PhoneFrame } from '../components/mobile/PhoneFrame';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { MobileBottomNav } from '../components/mobile/MobileBottomNav';
import { Toast } from '../components/common/Toast';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const isGateway = location.pathname === '/';

  return (
    <PhoneFrame>
      {!isGateway && <MobileHeader />}
      
      {/* Scrollable Mobile Page Body Area */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-none bg-[#F8FAFC]">
        <Outlet />
      </div>

      {!isGateway && <MobileBottomNav />}
      <Toast />
    </PhoneFrame>
  );
};
