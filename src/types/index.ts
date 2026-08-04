export type BadgeTier = 'Gold' | 'Silver' | 'Bronze';

export type LeadStatus = 'pending' | 'quoted' | 'accepted' | 'declined';

export type ProjectTimelineStage =
  | 'New Request'
  | 'Quotation Sent'
  | 'Accepted'
  | 'Work Started'
  | 'Ongoing'
  | 'Completed'
  | 'Warranty Issued';

export interface Contractor {
  id: string;
  name: string;
  businessName: string;
  photo: string;
  coverImage: string;
  badgeTier: BadgeTier;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  city: string;
  area: string;
  pricePerSqFtMin: number;
  pricePerSqFtMax: number;
  phone: string;
  whatsapp: string;
  email: string;
  gstNumber: string;
  associationId: string;
  yearJoined: number;
  specialties: string[];
  totalSqftInstalled: number;
  completedProjectsCount: number;
  bio: string;
  isVerified?: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  description: string;
  averageRateMin: number;
  averageRateMax: number;
}

export interface Project {
  id: string;
  contractorId: string;
  contractorName: string;
  title: string;
  description: string;
  category: string;
  mainImage: string;
  gallery: string[];
  areaSqFt: number;
  location: string;
  completionDate: string;
  clientType: 'Residential' | 'Commercial' | 'Industrial';
  materialsUsed: string[];
  estimatedCost: number;
  status?: 'Completed' | 'Ongoing' | 'Featured';
}

export interface Lead {
  id: string;
  contractorId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  location: string;
  areaSqFt: number;
  projectCategory: string;
  budget: number;
  message: string;
  status: LeadStatus;
  quotedAmount?: number;
  contractorNotes?: string;
  date: string;
}

export interface Review {
  id: string;
  contractorId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Subscription {
  id: string;
  tier: BadgeTier;
  name: string;
  pricePerYear: number;
  features: string[];
  isPopular?: boolean;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'quote' | 'requirement' | 'agreement' | 'warranty';
  attachmentUrl?: string;
  quoteData?: {
    areaSqFt: number;
    materialCost: number;
    labourCost: number;
    amount: number;
    durationDays: number;
    validityDays: number;
    notes: string;
  };
  agreementData?: {
    status: 'Sent' | 'Signed' | 'Work Started';
    signedDate?: string;
  };
  isRead: boolean;
}

export interface Conversation {
  id: string;
  contractorId: string;
  contractorName: string;
  contractorBusiness?: string;
  contractorPhoto: string;
  customerName?: string;
  customerPhoto?: string;
  customerPhone?: string;
  projectName?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  isPinned?: boolean;
  timelineStage?: ProjectTimelineStage;
  requirementData?: {
    category: string;
    location: string;
    areaSqFt: number;
    budget: number;
    requestedDate: string;
  };
}
