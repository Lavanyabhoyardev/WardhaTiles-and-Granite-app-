import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PhoneFrame } from '../components/mobile/PhoneFrame';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { MobileBottomNav } from '../components/mobile/MobileBottomNav';
import { Toast } from '../components/common/Toast';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const isGateway = location.pathname === '/';
  const isOnboarding = location.pathname.startsWith('/contractor/onboarding');

  return (
    <PhoneFrame>
      {!isGateway && !isOnboarding && <MobileHeader />}
      
      {/* Scrollable Mobile Page Body Area */}
      <div className={`flex-1 overflow-y-auto scrollbar-none bg-[#F8FAFC] ${isOnboarding ? 'p-0' : 'p-4'}`}>
        <Outlet />
      </div>

      {!isGateway && !isOnboarding && <MobileBottomNav />}
      <Toast />
    </PhoneFrame>
  );
};
