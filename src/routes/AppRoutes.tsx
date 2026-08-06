import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { GatewayPage } from '../pages/GatewayPage';

// Customer Pages
import { CustomerHomePage } from '../pages/customer/CustomerHomePage';
import { DirectoryPage } from '../pages/customer/DirectoryPage';
import { ContractorDetailPage } from '../pages/customer/ContractorDetailPage';
import { InquiriesPage } from '../pages/customer/InquiriesPage';
import { FavoritesPage } from '../pages/customer/FavoritesPage';
import { ChatListPage } from '../pages/customer/ChatListPage';
import { ChatDetailPage } from '../pages/customer/ChatDetailPage';
import { ProfilePage } from '../pages/customer/ProfilePage';
import { GiveReviewPage } from '../pages/customer/GiveReviewPage';
import { CustomerComplaintsPage } from '../pages/customer/CustomerComplaintsPage';
import { CustomerNotificationsPage } from '../pages/customer/CustomerNotificationsPage';
import { CustomerSettingsPage } from '../pages/customer/CustomerSettingsPage';

// Contractor Pages
import { ContractorDashboardPage } from '../pages/contractor/ContractorDashboardPage';
import { ContractorOnboardingPage } from '../pages/contractor/ContractorOnboardingPage';
import { ProfileManagerPage } from '../pages/contractor/ProfileManagerPage';
import { LeadsManagerPage } from '../pages/contractor/LeadsManagerPage';
import { ProjectsManagerPage } from '../pages/contractor/ProjectsManagerPage';
import { DigitalIdPage } from '../pages/contractor/DigitalIdPage';
import { SubscriptionPage } from '../pages/contractor/SubscriptionPage';
import { ContractorChatListPage } from '../pages/contractor/ContractorChatListPage';
import { ContractorChatDetailPage } from '../pages/contractor/ContractorChatDetailPage';
import { WorkerManagerPage } from '../pages/contractor/WorkerManagerPage';
import { ContractorApprovalStatusPage } from '../pages/contractor/ContractorApprovalStatusPage';
import { ContractorNotificationsPage } from '../pages/contractor/ContractorNotificationsPage';
import { ContractorSettingsPage } from '../pages/contractor/ContractorSettingsPage';
import { ContractorLanguagePage } from '../pages/contractor/ContractorLanguagePage';
import { LabourAccidentPage } from '../pages/contractor/LabourAccidentPage';

// Admin Web Dashboard Page
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Role Selector Gateway Screen */}
      <Route path="/" element={<GatewayPage />} />

      {/* Standalone Desktop Web Admin Dashboard (outside mobile frame) */}
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/*" element={<AdminDashboardPage />} />

      {/* Main Shared Mobile App Layout */}
      <Route element={<MainLayout />}>
        {/* Customer Portal */}
        <Route path="/customer" element={<CustomerHomePage />} />
        <Route path="/customer/contractors" element={<DirectoryPage />} />
        <Route path="/customer/contractor/:id" element={<ContractorDetailPage />} />
        <Route path="/customer/inquiries" element={<InquiriesPage />} />
        <Route path="/customer/favorites" element={<FavoritesPage />} />
        <Route path="/customer/chats" element={<ChatListPage />} />
        <Route path="/customer/chat/:contractorId" element={<ChatDetailPage />} />
        <Route path="/customer/profile" element={<ProfilePage />} />
        <Route path="/customer/complaints" element={<CustomerComplaintsPage />} />
        <Route path="/customer/review/:projectId" element={<GiveReviewPage />} />
        <Route path="/customer/review" element={<GiveReviewPage />} />
        <Route path="/customer/notifications" element={<CustomerNotificationsPage />} />
        <Route path="/customer/settings" element={<CustomerSettingsPage />} />

        {/* Contractor Portal */}
        <Route path="/contractor" element={<ContractorDashboardPage />} />
        <Route path="/contractor/onboarding" element={<ContractorOnboardingPage />} />
        <Route path="/contractor/approval-status" element={<ContractorApprovalStatusPage />} />
        <Route path="/contractor/workers" element={<WorkerManagerPage />} />
        <Route path="/contractor/accidents" element={<LabourAccidentPage />} />
        <Route path="/contractor/chats" element={<ContractorChatListPage />} />
        <Route path="/contractor/chat/:chatId" element={<ContractorChatDetailPage />} />
        <Route path="/contractor/profile" element={<ProfileManagerPage />} />
        <Route path="/contractor/leads" element={<LeadsManagerPage />} />
        <Route path="/contractor/projects" element={<ProjectsManagerPage />} />
        <Route path="/contractor/digital-id" element={<DigitalIdPage />} />
        <Route path="/contractor/subscription" element={<SubscriptionPage />} />
        <Route path="/contractor/notifications" element={<ContractorNotificationsPage />} />
        <Route path="/contractor/settings" element={<ContractorSettingsPage />} />
        <Route path="/contractor/language" element={<ContractorLanguagePage />} />
      </Route>

      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
