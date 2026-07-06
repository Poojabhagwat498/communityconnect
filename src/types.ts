export interface Profile {
  id: string;
  name: string;
  age: number;
  height: string;
  community: string;
  religion: string;
  education: string;
  occupation: string;
  income: string;
  company: string;
  location: string;
  bio: string;
  photo: string;
  lifestyle: string[];
  hobbies: string[];
  verified: boolean;
  isPremium: boolean;
  activeStatus: string;
  educationDetails?: {
    degree: string;
    college: string;
  };
  professionDetails?: {
    role: string;
    company: string;
  };
  familyDetails?: {
    father: string;
    mother: string;
    siblings: string;
    familyType: string;
  };
  safetyMarkers?: {
    screened: boolean;
    phoneHidden: boolean;
    educationVerified: boolean;
  };
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ScheduledMessage {
  id: string;
  chatId: string;
  text: string;
  scheduledTime: string; // ISO string
  type: "starter" | "meeting" | "general";
  isSent: boolean;
}

export interface Chat {
  id: string;
  partnerName: string;
  partnerPhoto: string;
  isVerified: boolean;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: Message[];
  online: boolean;
}

export interface DocumentSubmission {
  id: string;
  memberId: string;
  memberName: string;
  dob: string;
  gender: string;
  docType: string;
  docNumber: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  submittedAt: string;
  frontImage: string;
  backImage: string;
  notes?: string;
  confidence?: number;
}

export interface AdminActivity {
  id: string;
  text: string;
  timestamp: string;
  type: "purchase" | "upload" | "register";
}

export type Perspective = "GUEST" | "AUTH" | "MEMBER" | "ADMIN";

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  category: "TRADITION" | "LIFESTYLE" | "COMMUNITY";
  creatorName: string;
  options: PollOption[];
  totalVotes: number;
  createdAt: number;
}

export interface PulseNotification {
  id: string;
  pollId: string;
  title: string;
  message: string;
  matchReason: string;
  matchType: "TRADITION" | "LIFESTYLE" | "COMMUNITY";
  timestamp: number;
  isRead: boolean;
}

