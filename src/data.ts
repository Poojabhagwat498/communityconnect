import { Profile, Chat, DocumentSubmission, AdminActivity } from "./types";

export const initialProfiles: Profile[] = [
  {
    id: "arjun-mehta",
    name: "Arjun Mehta",
    age: 31,
    height: "5'11\"",
    community: "Aggarwal",
    religion: "Hindu",
    education: "MBA",
    occupation: "Product Manager",
    income: "₹25L - ₹35L",
    company: "Tech Mahindra",
    location: "Mumbai, MH",
    bio: "Focused and career-driven professional who values family traditions as much as modern growth. Looking for an independent partner who is career-oriented, family-minded, and shares progressive views with respect for our roots.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    lifestyle: ["Vegetarian", "Non-Smoker", "Yoga Practitioner", "Teetotaler"],
    hobbies: ["Photography", "Financial Blogging", "Playing Squash", "Weekend Treks"],
    verified: true,
    isPremium: true,
    activeStatus: "Active 5m ago",
    educationDetails: {
      degree: "MBA in General Management",
      college: "FMS Delhi"
    },
    professionDetails: {
      role: "Lead Product Manager",
      company: "Tech Mahindra"
    },
    familyDetails: {
      father: "Business Owner (Textiles)",
      mother: "Homemaker",
      siblings: "2 Elder Sisters (Married)",
      familyType: "Joint Family, Modern-Traditional"
    },
    safetyMarkers: {
      screened: true,
      phoneHidden: true,
      educationVerified: true
    }
  },
  {
    id: "ananya-iyer",
    name: "Ananya Iyer",
    age: 28,
    height: "5'6\"",
    community: "Brahmin",
    religion: "Hindu",
    education: "PhD",
    occupation: "Data Scientist",
    income: "₹30L - ₹40L",
    company: "NVIDIA India",
    location: "Bangalore, KA",
    bio: "An research scientist who balances her love for algorithms with deep classical music training. Passionate about art history, travel, and fine dining. I believe in mutual respect, continuous learning, and sharing beautiful laughs through our journeys.",
    photo: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    lifestyle: ["Vegetarian", "Non-Smoker", "Early Riser", "Occasional Drinker"],
    hobbies: ["Classical Music", "Bharatanatyam", "Reading Sci-Fi", "Oil Painting"],
    verified: true,
    isPremium: false,
    activeStatus: "Online",
    educationDetails: {
      degree: "PhD in Machine Learning",
      college: "IISc Bangalore"
    },
    professionDetails: {
      role: "Senior Research Scientist",
      company: "NVIDIA India"
    },
    familyDetails: {
      father: "Retired Scientist (ISRO)",
      mother: "Carnatic Music Teacher",
      siblings: "No Siblings",
      familyType: "Nuclear, Traditional-Modern"
    },
    safetyMarkers: {
      screened: true,
      phoneHidden: true,
      educationVerified: true
    }
  },
  {
    id: "rohan-kapoor",
    name: "Rohan Kapoor",
    age: 34,
    height: "6'0\"",
    community: "Kshatriya",
    religion: "Hindu",
    education: "Chartered Accountant",
    occupation: "Finance Partner",
    income: "₹45L - ₹60L",
    company: "PwC India",
    location: "Delhi, NCR",
    bio: "A disciplined finance professional with a passion for high-altitude running and fitness. I live life with high energy and deep integrity. I'm searching for a compassionate partner with independent aspirations and a strong sense of family loyalty.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    lifestyle: ["Non-Vegetarian", "Non-Smoker", "Fitness Enthusiast", "Teetotaler"],
    hobbies: ["Marathon Running", "Gourmet Cooking", "Playing Chess", "Historical Reads"],
    verified: true,
    isPremium: true,
    activeStatus: "Active yesterday",
    educationDetails: {
      degree: "CA & B.Com (Hons)",
      college: "SRCC, ICAI"
    },
    professionDetails: {
      role: "Associate Finance Partner",
      company: "PwC India"
    },
    familyDetails: {
      father: "Retired Banker (SBI)",
      mother: "Sanskrit Scholar",
      siblings: "1 Elder Brother (Director at KPMG)",
      familyType: "Nuclear, Traditional"
    },
    safetyMarkers: {
      screened: true,
      phoneHidden: true,
      educationVerified: true
    }
  },
  {
    id: "ananya-sharma",
    name: "Ananya Sharma",
    age: 28,
    height: "5'6\"",
    community: "Brahmin",
    religion: "Hindu",
    education: "Masters",
    occupation: "Senior Product Designer",
    income: "₹35L+",
    company: "Google India",
    location: "Mumbai, MH",
    bio: "I am a balanced individual who values heritage as much as modern progress. A Senior Product Designer by profession, I find joy in creating meaningful experiences. I'm looking for someone who is grounded, ambitious, and shares a deep respect for family values while maintaining their own individuality. I love traveling to historical sites and exploring contemporary art galleries.",
    photo: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
    lifestyle: ["Vegetarian", "Non-Smoker", "Occasional Drinker", "Early Riser"],
    hobbies: ["Classical Music", "Yoga", "Oil Painting", "Hiking"],
    verified: true,
    isPremium: true,
    activeStatus: "Active 2h ago",
    educationDetails: {
      degree: "Masters in Interaction Design",
      college: "IIT Bombay"
    },
    professionDetails: {
      role: "Senior Product Designer",
      company: "Google India"
    },
    familyDetails: {
      father: "Retired Army Officer",
      mother: "Professor of Literature",
      siblings: "1 Younger Brother (Engineer)",
      familyType: "Nuclear, Modern-Traditional"
    },
    safetyMarkers: {
      screened: true,
      phoneHidden: true,
      educationVerified: true
    }
  }
];

export const initialChats: Chat[] = [
  {
    id: "ishaan-malhotra",
    partnerName: "Ishaan Malhotra",
    partnerPhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    isVerified: true,
    lastMessage: "I really enjoyed reading your profile and shared values.",
    timestamp: "10:45 AM",
    unread: true,
    online: true,
    messages: [
      { id: "1", senderId: "partner", text: "Namaste! I came across your profile and found a lot of resonance, especially our shared love for historical architecture.", timestamp: "10:30 AM" },
      { id: "2", senderId: "me", text: "Namaste Ishaan! Thank you. I appreciate you reaching out. Yes, exploring monuments is one of my favorite weekend releases.", timestamp: "10:40 AM" },
      { id: "3", senderId: "partner", text: "I really enjoyed reading your profile and shared values.", timestamp: "10:45 AM" }
    ]
  },
  {
    id: "ananya-iyer-chat",
    partnerName: "Ananya Iyer",
    partnerPhoto: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80",
    isVerified: true,
    lastMessage: "Yes, my family is originally from Chennai but we settled in Bangalore.",
    timestamp: "Yesterday",
    unread: false,
    online: true,
    messages: [
      { id: "1", senderId: "partner", text: "Namaste! It was wonderful reading your profile on CommunityConnect. I noticed we both share an interest in classical music and traditional art galleries. How long have you been practicing the flute?", timestamp: "10:42 AM" },
      { id: "2", senderId: "me", text: "Thank you for reaching out, Ananya. I've been playing for about six years now. It started as a hobby but has become a significant part of my routine. I'd love to hear about your favorite galleries in the city!", timestamp: "10:45 AM" },
      { id: "3", senderId: "partner", text: "Yes, my family is originally from Chennai but we settled in Bangalore. Let's talk about the Carnatic scene!", timestamp: "Yesterday" }
    ]
  },
  {
    id: "vikram-singh",
    partnerName: "Vikram Singh",
    partnerPhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    isVerified: false,
    lastMessage: "Thank you for accepting my connect request. Have a good week!",
    timestamp: "Mon",
    unread: false,
    online: true,
    messages: [
      { id: "1", senderId: "partner", text: "Hi, I saw your profile and thought our professional aspirations align wonderfully.", timestamp: "Sunday" },
      { id: "2", senderId: "me", text: "Thank you, Vikram. Best wishes for your search.", timestamp: "Sunday" },
      { id: "3", senderId: "partner", text: "Thank you for accepting my connect request. Have a good week!", timestamp: "Mon" }
    ]
  },
  {
    id: "priya-sharma",
    partnerName: "Priya Sharma",
    partnerPhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    isVerified: true,
    lastMessage: "Hello! My parents were asking if we could schedule an introductory call.",
    timestamp: "Sun",
    unread: true,
    online: false,
    messages: [
      { id: "1", senderId: "partner", text: "Hello! My parents were asking if we could schedule an introductory call.", timestamp: "Sun" }
    ]
  },
  {
    id: "kabir-das",
    partnerName: "Kabir Das",
    partnerPhoto: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&w=200&q=80",
    isVerified: false,
    lastMessage: "That sounds like a great plan. Let's coordinate with the elders.",
    timestamp: "Oct 12",
    unread: false,
    online: false,
    messages: [
      { id: "1", senderId: "partner", text: "Hi, our family is happy with the match details.", timestamp: "Oct 10" },
      { id: "2", senderId: "me", text: "Great, let's meet up soon.", timestamp: "Oct 11" },
      { id: "3", senderId: "partner", text: "That sounds like a great plan. Let's coordinate with the elders.", timestamp: "Oct 12" }
    ]
  }
];

export const initialSubmissions: DocumentSubmission[] = [
  {
    id: "sub-1",
    memberId: "arjun-srinivasan",
    memberName: "Arjun Srinivasan Iyer",
    dob: "14 July 1992",
    gender: "Male",
    docType: "Aadhaar Card",
    docNumber: "XXXX XXXX 5521",
    status: "PENDING",
    submittedAt: "Oct 24, 2023 - 08:50 AM",
    frontImage: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=800&q=80", // card photo
    backImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80",
    notes: "",
    confidence: 98
  }
];

export const initialActivities: AdminActivity[] = [
  { id: "act-1", text: "Aditi Sharma purchased Gold Membership", timestamp: "2 minutes ago", type: "purchase" },
  { id: "act-2", text: "Rahul Mehra uploaded ID Documents", timestamp: "15 minutes ago", type: "upload" },
  { id: "act-3", text: "Priya Kapoor registered in 'Delhi Professionals'", timestamp: "1 hour ago", type: "register" }
];
