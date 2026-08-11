export type BadgeTier = 'With Insurance' | 'Without Insurance' | 'Gold' | 'Silver' | 'Bronze';

export type LeadStatus = 'pending' | 'quoted' | 'accepted' | 'declined';

export type ProjectTimelineStage =
  | 'New Request'
  | 'Quotation Sent'
  | 'Accepted'
  | 'Work Started'
  | 'Ongoing'
  | 'Completed'
  | 'Warranty Issued';

export type ReviewReason =
  | 'Poor Work Quality'
  | 'Delay in Completion'
  | 'Overcharging'
  | 'Misbehaviour'
  | 'Fraud'
  | 'Other';

export interface StandardRate {
  id: string;
  minRate: number;
  maxRate: number;
  unit: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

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
  kycStatus?: 'Verified' | 'Pending' | 'Rejected' | 'Under Review';
  verificationStatus?: 'Approved' | 'Pending' | 'Suspended' | 'Rejected';
  subscriptionPlan?: string;
  workType?: string;
  standardRateId?: string;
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
  status?: 'Completed' | 'Ongoing' | 'Featured' | 'New' | 'Cancelled';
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
  contractorPhoto?: string;
  contractorName?: string;
  projectId?: string;
  projectName?: string;
  completedDate?: string;
  customerName: string;
  rating: number;
  reason?: ReviewReason;
  comment: string;
  photos?: string[];
  date: string;
  projectType?: string;
  verifiedCustomer?: boolean;
}

export interface Subscription {
  id: string;
  tier: BadgeTier;
  name: string;
  pricePerYear: number;
  features: string[];
  isPopular?: boolean;
}

export interface SubscriptionMembership {
  id: string;
  contractorId: string;
  contractorName: string;
  membershipType: 'With Insurance' | 'Without Insurance' | 'Gold Premier' | 'Silver Verified' | 'Bronze Standard';
  purchaseDate: string;
  expiryDate: string;
  paymentStatus: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
  amount: number;
  status: 'Active' | 'Expired' | 'Pending Renewal';
}

export interface InsurancePolicy {
  id: string;
  contractorId: string;
  contractorName: string;
  workersCovered: number;
  coverageAmount: number;
  premium: number;
  policyStatus: 'Active' | 'Pending' | 'Expired';
  policyExpiry: string;
}

export interface CustomerUser {
  id: string;
  profile: string;
  name: string;
  mobile: string;
  city: string;
  status: 'Active' | 'Blocked' | 'Pending';
  projectsCount: number;
  reviewsGiven: number;
  registrationDate: string;
}

export interface ComplaintRecord {
  id: string;
  ticketNo: string;
  customerName: string;
  customerPhone?: string;
  contractorName: string;
  issueType: string;
  description: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed';
  assignedTo?: string;
  actionReport?: string;
  actionReportDate?: string;
}

export interface ReportRecord {
  id: string;
  reportNo: string;
  reporterName: string;
  contractorName: string;
  reason: string;
  details: string;
  date: string;
  status: 'Open' | 'Under Investigation' | 'Warning Issued' | 'Suspended' | 'Banned' | 'Closed';
}

export interface BroadcastNotification {
  id: string;
  title: string;
  message: string;
  targetAudience: 'All Customers' | 'All Contractors' | 'Selected Users';
  sentDate: string;
  sentBy: string;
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

export type AppLanguage = 'en' | 'hi' | 'mr';

export interface AccidentReport {
  id: string;
  referenceNo: string;
  workerName: string;
  workerId: string;
  contractorId: string;
  contractorName: string;
  projectName: string;
  siteLocation: string;
  date: string;
  time: string;
  accidentType: 'Minor' | 'Major' | 'Fatal';
  description: string;
  hospitalName?: string;
  policeComplaint?: string;
  witnessName?: string;
  photos: string[];
  videos: string[];
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Insurance Processing' | 'Closed' | 'Rejected';
  insuranceStatus?: 'Active' | 'Claim Filed' | 'Disbursed' | 'None';
  policyNumber?: string;
  coverageAmount?: number;
  assignedOfficer?: string;
  createdDate: string;
}

