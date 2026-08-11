import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Contractor,
  Lead,
  Project,
  BadgeTier,
  ChatMessage,
  Conversation,
  ProjectTimelineStage,
  Review,
  CustomerUser,
  SubscriptionMembership,
  InsurancePolicy,
  ComplaintRecord,
  ReportRecord,
  BroadcastNotification,
  AppLanguage,
  AccidentReport,
  StandardRate
} from '../types';
import contractorsData from '../data/contractors.json';
import leadsData from '../data/leads.json';
import projectsData from '../data/projects.json';
import chatsData from '../data/chats.json';
import initialReviewsData from '../data/reviews.json';
import {
  mockCustomers,
  mockMemberships,
  mockInsurancePolicies,
  mockComplaints,
  mockReports,
  mockBroadcastNotifications,
  mockAccidentReports,
  mockStandardRates
} from '../data/adminData';

interface RoleContextType {
  role: 'customer' | 'contractor';
  setRole: (role: 'customer' | 'contractor') => void;
  activeContractorId: string;
  setActiveContractorId: (id: string) => void;
  favorites: string[];
  toggleFavorite: (contractorId: string) => void;
  isFavorite: (contractorId: string) => boolean;
  contractors: Contractor[];
  updateContractorProfile: (updated: Partial<Contractor>) => void;
  leads: Lead[];
  addLead: (newLead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  updateLead: (leadId: string, update: Partial<Lead>) => void;
  projects: Project[];
  addProject: (newProject: Omit<Project, 'id'>) => void;
  deleteProject: (projectId: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  activeSubscriptionTier: BadgeTier;
  setActiveSubscriptionTier: (tier: BadgeTier) => void;

  // CHAT CONVERSATION STATE
  conversations: Conversation[];
  messages: ChatMessage[];
  sendMessage: (
    contractorId: string,
    text: string,
    type?: 'text' | 'image' | 'requirement' | 'quote' | 'agreement' | 'warranty',
    attachmentUrl?: string,
    quoteData?: ChatMessage['quoteData']
  ) => void;
  updateTimelineStage: (convId: string, stage: ProjectTimelineStage) => void;

  // REVIEW STATE
  reviews: Review[];
  submittedReviews: Record<string, boolean>;
  addReview: (newReview: Omit<Review, 'id' | 'date'>) => void;
  deleteReview: (reviewId: string) => void;

  // GLOBAL LANGUAGE STATE
  appLanguage: AppLanguage;
  setAppLanguage: (lang: AppLanguage) => void;

  // LABOUR ACCIDENT REPORTING MODULE
  accidentReports: AccidentReport[];
  addAccidentReport: (report: Omit<AccidentReport, 'id' | 'referenceNo' | 'createdDate'>) => AccidentReport;
  updateAccidentStatus: (id: string, status: AccidentReport['status'], assignedOfficer?: string) => void;

  // ADMIN STATE & ACTIONS
  customers: CustomerUser[];
  memberships: SubscriptionMembership[];
  insurancePolicies: InsurancePolicy[];
  complaints: ComplaintRecord[];
  reports: ReportRecord[];
  broadcastNotifications: BroadcastNotification[];
  standardRates: StandardRate[];
  addStandardRate: (minRate: number, maxRate: number, unit?: string, isActive?: boolean) => void;
  updateStandardRate: (id: string, update: Partial<StandardRate>) => void;
  toggleStandardRateActive: (id: string) => void;
  deleteStandardRate: (id: string) => void;
  getActiveStandardRates: () => StandardRate[];
  updateCustomerStatus: (id: string, status: CustomerUser['status']) => void;
  deleteCustomer: (id: string) => void;
  updateContractorVerification: (id: string, verificationStatus: 'Approved' | 'Pending' | 'Suspended' | 'Rejected') => void;
  fileComplaint: (newComplaint: { customerName: string; customerPhone?: string; contractorName: string; issueType: string; description: string }) => void;
  updateComplaintStatus: (id: string, status: ComplaintRecord['status'], actionReport?: string) => void;
  updateComplaintActionReport: (id: string, actionReport: string) => void;
  updateReportStatus: (id: string, status: ReportRecord['status']) => void;
  sendBroadcastNotification: (title: string, message: string, targetAudience: BroadcastNotification['targetAudience']) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<'customer' | 'contractor'>('customer');
  const [activeContractorId, setActiveContractorId] = useState<string>('c1');
  const [favorites, setFavorites] = useState<string[]>(['c1']);
  const [contractors, setContractors] = useState<Contractor[]>(
    (contractorsData as Contractor[]).map((c) => ({
      ...c,
      kycStatus: c.kycStatus || 'Verified',
      verificationStatus: c.verificationStatus || 'Approved',
      subscriptionPlan: c.badgeTier === 'Gold' ? 'Gold Premier (₹14,999/yr)' : c.badgeTier === 'Silver' ? 'Silver Verified (₹8,999/yr)' : 'Bronze Standard (₹4,999/yr)'
    }))
  );
  const [leads, setLeads] = useState<Lead[]>(leadsData as Lead[]);
  const [projects, setProjects] = useState<Project[]>(projectsData as Project[]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSubscriptionTier, setActiveSubscriptionTier] = useState<BadgeTier>('With Insurance');

  // Chat state
  const [conversations, setConversations] = useState<Conversation[]>(chatsData.conversations as Conversation[]);
  const [messages, setMessages] = useState<ChatMessage[]>(chatsData.initialMessages as ChatMessage[]);

  // Review state
  const [reviews, setReviews] = useState<Review[]>(initialReviewsData as Review[]);
  const [submittedReviews, setSubmittedReviews] = useState<Record<string, boolean>>({
    'p1': true // default demo review submitted for project p1
  });

  // Admin state
  const [customers, setCustomers] = useState<CustomerUser[]>(mockCustomers);
  const [memberships, setMemberships] = useState<SubscriptionMembership[]>(mockMemberships);
  const [insurancePolicies, setInsurancePolicies] = useState<InsurancePolicy[]>(mockInsurancePolicies);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(mockComplaints);
  const [reports, setReports] = useState<ReportRecord[]>(mockReports);
  const [broadcastNotifications, setBroadcastNotifications] = useState<BroadcastNotification[]>(mockBroadcastNotifications);
  // Global Language state
  const [appLanguage, setAppLanguageState] = useState<AppLanguage>('en');

  // Labour Accident state
  const [accidentReports, setAccidentReports] = useState<AccidentReport[]>(mockAccidentReports as AccidentReport[]);

  const setAppLanguage = (lang: AppLanguage) => {
    setAppLanguageState(lang);
    const msg =
      lang === 'hi'
        ? 'भाषा सफलतापूर्वक अपडेट की गई'
        : lang === 'mr'
        ? 'भाषा यशस्वीरीत्या अपडेट केली'
        : 'Language Updated Successfully';
    showToast(msg);
  };

  const addAccidentReport = (
    reportData: Omit<AccidentReport, 'id' | 'referenceNo' | 'createdDate'>
  ): AccidentReport => {
    const refNum = `ACC-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const newReport: AccidentReport = {
      ...reportData,
      id: `acc-${Date.now()}`,
      referenceNo: refNum,
      createdDate: new Date().toLocaleString(),
    };
    setAccidentReports((prev) => [newReport, ...prev]);
    showToast(`Accident Report ${refNum} Submitted Successfully!`);
    return newReport;
  };

  const updateAccidentStatus = (
    id: string,
    status: AccidentReport['status'],
    assignedOfficer?: string
  ) => {
    setAccidentReports((prev) =>
      prev.map((acc) =>
        acc.id === id
          ? {
              ...acc,
              status,
              ...(assignedOfficer ? { assignedOfficer } : {}),
            }
          : acc
      )
    );
    showToast(`Accident Report status updated to ${status}`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleFavorite = (contractorId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(contractorId);
      const updated = exists ? prev.filter((id) => id !== contractorId) : [...prev, contractorId];
      showToast(exists ? 'Removed from saved contractors' : 'Contractor saved to favorites!');
      return updated;
    });
  };

  const isFavorite = (contractorId: string) => favorites.includes(contractorId);

  const updateContractorProfile = (updated: Partial<Contractor>) => {
    setContractors((prev) =>
      prev.map((c) => {
        if (c.id === activeContractorId) {
          const nextName = updated.name ?? c.name;
          return { ...c, ...updated, businessName: nextName };
        }
        return c;
      })
    );
    showToast('Contractor profile updated successfully!');
  };

  const addLead = (newLeadData: Omit<Lead, 'id' | 'date' | 'status'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `LEAD-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    setLeads((prev) => [newLead, ...prev]);
    showToast('Quote request submitted! Contractor notified.');
  };

  const updateLead = (leadId: string, update: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, ...update } : l))
    );
    showToast('Lead status updated!');
  };

  const addProject = (newProjectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...newProjectData,
      id: `proj_${Date.now()}`,
    };
    setProjects((prev) => [newProject, ...prev]);
    showToast('New project published to portfolio!');
  };

  const deleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    showToast('Project removed from showcase.');
  };

  const sendMessage = (
    contractorId: string,
    text: string,
    type: 'text' | 'image' | 'requirement' | 'quote' | 'agreement' | 'warranty' = 'text',
    attachmentUrl?: string,
    quoteData?: ChatMessage['quoteData']
  ) => {
    let conv = conversations.find((c) => c.contractorId === contractorId);
    let convId = conv ? conv.id : `conv_${contractorId}`;

    const senderRole = role === 'contractor' ? contractorId : 'user';
    const senderTitle = role === 'contractor' ? (contractors.find((c) => c.id === contractorId)?.name || 'Contractor') : 'Customer';

    if (!conv) {
      const contractorObj = contractors.find((c) => c.id === contractorId);
      conv = {
        id: convId,
        contractorId,
        contractorName: contractorObj?.name || 'Contractor',
        contractorBusiness: contractorObj?.businessName || 'Wardha Mason',
        contractorPhoto: contractorObj?.photo || '',
        customerName: 'Aditya Deshmukh',
        customerPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        projectName: 'Customer Masonry Request',
        lastMessage: text,
        lastMessageTime: 'Just now',
        unreadCount: 0,
        isOnline: true,
        timelineStage: 'New Request',
      };
      setConversations((prev) => [conv!, ...prev]);
    } else {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                lastMessage: text || (type === 'quote' ? 'Quotation Sent (₹)' : type === 'image' ? 'Sent an image' : 'Attachment'),
                lastMessageTime: 'Just now',
              }
            : c
        )
      );
    }

    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      conversationId: convId,
      senderId: senderRole,
      senderName: senderTitle,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type,
      attachmentUrl,
      quoteData,
      isRead: true,
    };

    setMessages((prev) => [...prev, newMsg]);
  };

  const updateTimelineStage = (convId: string, stage: ProjectTimelineStage) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, timelineStage: stage } : c))
    );
    showToast(`Project stage updated to "${stage}"!`);
  };

  const addReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    const reviewId = `rev_${Date.now()}`;
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const fullReview: Review = {
      ...newReviewData,
      id: reviewId,
      date: formattedDate,
      verifiedCustomer: true,
    };

    setReviews((prev) => [fullReview, ...prev]);

    if (newReviewData.projectId) {
      setSubmittedReviews((prev) => ({ ...prev, [newReviewData.projectId!]: true }));
    }

    // Update contractor rating & review count
    setContractors((prev) =>
      prev.map((c) => {
        if (c.id === newReviewData.contractorId) {
          const currentTotal = c.rating * c.reviewCount;
          const newCount = c.reviewCount + 1;
          const newRating = Number(((currentTotal + newReviewData.rating) / newCount).toFixed(1));
          return { ...c, rating: newRating, reviewCount: newCount };
        }
        return c;
      })
    );

    showToast('Thank you! Your contractor review has been published.');
  };

  const deleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    showToast('Review removed from system.');
  };

  // Admin Actions
  const updateCustomerStatus = (id: string, status: CustomerUser['status']) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    showToast(`Customer status updated to ${status}`);
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    showToast('Customer record removed.');
  };

  const updateContractorVerification = (id: string, verificationStatus: 'Approved' | 'Pending' | 'Suspended' | 'Rejected') => {
    setContractors((prev) => prev.map((c) => (c.id === id ? { ...c, verificationStatus } : c)));
    showToast(`Contractor verification updated to ${verificationStatus}`);
  };

  const fileComplaint = (newComplaint: { customerName: string; customerPhone?: string; contractorName: string; issueType: string; description: string }) => {
    const randomTicket = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: ComplaintRecord = {
      id: `cmp-${Date.now()}`,
      ticketNo: randomTicket,
      customerName: newComplaint.customerName,
      customerPhone: newComplaint.customerPhone || '+91 98765 43210',
      contractorName: newComplaint.contractorName,
      issueType: newComplaint.issueType,
      description: newComplaint.description,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };
    setComplaints((prev) => [newRecord, ...prev]);
    showToast(`Complaint ${randomTicket} submitted successfully! Received by WTGCA Admin.`);
  };

  const updateComplaintStatus = (id: string, status: ComplaintRecord['status'], actionReport?: string) => {
    const today = new Date().toISOString().split('T')[0];
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status, ...(actionReport ? { actionReport, actionReportDate: today } : {}) } : c))
    );
    showToast(`Complaint status updated to ${status}`);
  };

  const updateComplaintActionReport = (id: string, actionReport: string) => {
    const today = new Date().toISOString().split('T')[0];
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, actionReport, actionReportDate: today, status: 'Resolved' } : c))
    );
    showToast('Action report saved and updated for customer visibility!');
  };

  const updateReportStatus = (id: string, status: ReportRecord['status']) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Report case status updated to ${status}`);
  };

  const sendBroadcastNotification = (title: string, message: string, targetAudience: BroadcastNotification['targetAudience']) => {
    const newBroadcast: BroadcastNotification = {
      id: `bn-${Date.now()}`,
      title,
      message,
      targetAudience,
      sentDate: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      sentBy: 'WTGCA Admin Executive',
    };
    setBroadcastNotifications((prev) => [newBroadcast, ...prev]);
    showToast(`Broadcast notification sent to ${targetAudience}!`);
  };

  // Standard Rates State & Actions
  const [standardRates, setStandardRates] = useState<StandardRate[]>(mockStandardRates);

  const addStandardRate = (minRate: number, maxRate: number, unit = 'sq.ft.', isActive = true) => {
    const today = new Date().toISOString().split('T')[0];
    const newRate: StandardRate = {
      id: `rate-${Date.now()}`,
      minRate,
      maxRate,
      unit,
      isActive,
      createdAt: today,
      updatedAt: today,
    };
    setStandardRates((prev) => [...prev, newRate]);
    showToast(`New Standard Rate ₹${minRate} - ₹${maxRate} / ${unit} created!`);
  };

  const updateStandardRate = (id: string, update: Partial<StandardRate>) => {
    const today = new Date().toISOString().split('T')[0];
    setStandardRates((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...update, updatedAt: today } : r))
    );
    showToast('Standard rate updated successfully!');
  };

  const toggleStandardRateActive = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    setStandardRates((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextActive = !r.isActive;
          showToast(`Standard rate ${nextActive ? 'Enabled' : 'Disabled'}`);
          return { ...r, isActive: nextActive, updatedAt: today };
        }
        return r;
      })
    );
  };

  const deleteStandardRate = (id: string) => {
    setStandardRates((prev) => prev.filter((r) => r.id !== id));
    showToast('Standard rate deleted.');
  };

  const getActiveStandardRates = () => {
    return standardRates.filter((r) => r.isActive);
  };

  return (
    <RoleContext.Provider
      value={{
        role,
        setRole,
        activeContractorId,
        setActiveContractorId,
        favorites,
        toggleFavorite,
        isFavorite,
        contractors,
        updateContractorProfile,
        leads,
        addLead,
        updateLead,
        projects,
        addProject,
        deleteProject,
        toastMessage,
        showToast,
        activeSubscriptionTier,
        setActiveSubscriptionTier,
        conversations,
        messages,
        sendMessage,
        updateTimelineStage,
        reviews,
        submittedReviews,
        addReview,
        deleteReview,
        appLanguage,
        setAppLanguage,
        accidentReports,
        addAccidentReport,
        updateAccidentStatus,
        customers,
        memberships,
        insurancePolicies,
        complaints,
        reports,
        broadcastNotifications,
        standardRates,
        addStandardRate,
        updateStandardRate,
        toggleStandardRateActive,
        deleteStandardRate,
        getActiveStandardRates,
        updateCustomerStatus,
        deleteCustomer,
        updateContractorVerification,
        fileComplaint,
        updateComplaintStatus,
        updateComplaintActionReport,
        updateReportStatus,
        sendBroadcastNotification,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};

