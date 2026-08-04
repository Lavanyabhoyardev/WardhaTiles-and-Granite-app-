import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Contractor, Lead, Project, BadgeTier, ChatMessage, Conversation, ProjectTimelineStage } from '../types';
import contractorsData from '../data/contractors.json';
import leadsData from '../data/leads.json';
import projectsData from '../data/projects.json';
import chatsData from '../data/chats.json';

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
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<'customer' | 'contractor'>('customer');
  const [activeContractorId, setActiveContractorId] = useState<string>('c1');
  const [favorites, setFavorites] = useState<string[]>(['c1']);
  const [contractors, setContractors] = useState<Contractor[]>(contractorsData as Contractor[]);
  const [leads, setLeads] = useState<Lead[]>(leadsData as Lead[]);
  const [projects, setProjects] = useState<Project[]>(projectsData as Project[]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSubscriptionTier, setActiveSubscriptionTier] = useState<BadgeTier>('Gold');

  // Chat state
  const [conversations, setConversations] = useState<Conversation[]>(chatsData.conversations as Conversation[]);
  const [messages, setMessages] = useState<ChatMessage[]>(chatsData.initialMessages as ChatMessage[]);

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
      prev.map((c) => (c.id === activeContractorId ? { ...c, ...updated } : c))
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
