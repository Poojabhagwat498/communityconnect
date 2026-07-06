import React, { useState, useEffect, useRef } from "react";
import { initialProfiles, initialChats, initialSubmissions, initialActivities } from "./data";
import { Profile, Chat, DocumentSubmission, AdminActivity, Perspective, Message, ScheduledMessage } from "./types";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import BrowseProfiles from "./components/BrowseProfiles";
import ProfileDetails from "./components/ProfileDetails";
import PricingPlans from "./components/PricingPlans";
import VerificationFlow from "./components/VerificationFlow";
import AdminDashboard from "./components/AdminDashboard";
import Conversations from "./components/Conversations";
import MemberSidebar from "./components/MemberSidebar";
import SplashScreen from "./components/SplashScreen";
import { Search, MessageSquare, ShieldCheck, Award, LogOut, Settings, Bell, Star, AlertCircle, Heart, Bookmark, X, Clock, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";

export default function App() {
  // Splash Screen Intro State
  const [showSplash, setShowSplash] = useState(true);

  // Navigation & Role states
  const [perspective, setPerspective] = useState<Perspective>("GUEST");
  const [memberTab, setMemberTab] = useState<"SEARCH" | "CHATS" | "VERIFY" | "PLANS">("SEARCH");
  
  // App data state (for real-time update reactivity!)
  const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [recentProfiles, setRecentProfiles] = useState<Profile[]>([]);
  const [pulsingProfileId, setPulsingProfileId] = useState<string | null>(null);
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [scheduledMessages, setScheduledMessages] = useState<ScheduledMessage[]>([]);
  const [submissions, setSubmissions] = useState<DocumentSubmission[]>(initialSubmissions);
  const [activities, setActivities] = useState<AdminActivity[]>(initialActivities);
  
  // Dynamic User Profile States
  const [userName, setUserName] = useState("Siddharth Iyer");
  const [userPhoto, setUserPhoto] = useState("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80");
  const [authInitialMode, setAuthInitialMode] = useState<"LOGIN" | "REGISTER">("LOGIN");

  // User Match state (simulate logged-in user)
  const [savedProfileIds, setSavedProfileIds] = useState<string[]>([]);
  const [interestedProfileIds, setInterestedProfileIds] = useState<string[]>([]);
  const [userPlan, setUserPlan] = useState("Basic Foundation");
  const [verificationStatus, setVerificationStatus] = useState<"NONE" | "PENDING" | "APPROVED" | "REJECTED">("NONE");

  // Who Viewed Your Profile visitors state
  const [visitors, setVisitors] = useState<Array<{ profile: Profile; viewedAt: string }>>(() => {
    const visitor1 = initialProfiles.find(p => p.id === "ananya-iyer") || initialProfiles[1];
    const visitor2 = initialProfiles.find(p => p.id === "ananya-sharma") || initialProfiles[3] || initialProfiles[1];
    
    const visitor3: Profile = {
      id: "priya-sharma",
      name: "Priya Sharma",
      age: 26,
      height: "5'4\"",
      community: "Brahmin",
      religion: "Hindu",
      education: "Masters in Finance",
      occupation: "Investment Analyst",
      income: "₹18L - ₹25L",
      company: "HDFC Bank",
      location: "Mumbai, MH",
      bio: "A warm, family-oriented individual who loves classical singing and Hindustani music. Looking for an understanding partner.",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      lifestyle: ["Vegetarian", "Non-Smoker", "Teetotaler"],
      hobbies: ["Classical Music", "Singing", "Cooking"],
      verified: true,
      isPremium: true,
      activeStatus: "Active 1h ago"
    };

    return [
      { profile: visitor1, viewedAt: "12m ago" },
      { profile: visitor3, viewedAt: "2h ago" },
      { profile: visitor2, viewedAt: "Yesterday" }
    ];
  });

  // Profile completion states
  const [userBio, setUserBio] = useState<string>("");
  const [userDegree, setUserDegree] = useState<string>("");
  const [userCollege, setUserCollege] = useState<string>("");
  const [userRole, setUserRole] = useState<string>("");
  const [userCompany, setUserCompany] = useState<string>("");
  const [userLifestyle, setUserLifestyle] = useState<string[]>([]);

  // Notifications state
  const [notifications, setNotifications] = useState<any[]>(() => {
    const saved = localStorage.getItem("community_connect_notifications");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse notifications", e);
      }
    }
    return [
      {
        id: "notif-welcome-1",
        pollId: "poll-3",
        title: "🤝 Community Initiative Match",
        message: "New poll: What community planning initiative should CommunityConnect coordinate next?",
        matchReason: "Aligned with your interest in regional social meetups & cultural heritage festivals",
        matchType: "COMMUNITY",
        timestamp: Date.now() - 15 * 60 * 1000,
        isRead: false
      }
    ];
  });

  const [showBellDropdown, setShowBellDropdown] = useState(false);

  // Helper: check if a poll matches user settings
  const matchesUserProfile = (poll: any, userProfile: any) => {
    const category = poll.category;
    const questionLower = poll.question.toLowerCase();
    const optionsText = poll.options.map((o: any) => o.text.toLowerCase()).join(" ");
    const text = `${questionLower} ${optionsText}`;

    // Read settings from localStorage
    const prefTraditions = localStorage.getItem("pulse_pref_traditions") !== "false";
    const prefLifestyle = localStorage.getItem("pulse_pref_lifestyle") !== "false";
    const prefCommunity = localStorage.getItem("pulse_pref_community") !== "false";
    const prefOnlyMatch = localStorage.getItem("pulse_pref_only_match") !== "false";

    // Muted checks
    if (category === "TRADITION" && !prefTraditions) return null;
    if (category === "LIFESTYLE" && !prefLifestyle) return null;
    if (category === "COMMUNITY" && !prefCommunity) return null;

    // General matching
    if (!prefOnlyMatch) {
      return {
        isMatch: true,
        reason: `Matches your subscribed category: ${category === "TRADITION" ? "Wedding Traditions" : category === "LIFESTYLE" ? "Lifestyle Preference" : "Community Planning"}`,
        type: category
      };
    }

    // Community / traditions match
    if (category === "TRADITION" || text.includes("vedic") || text.includes("sangeet") || text.includes("baraat") || text.includes("phera") || text.includes("tradition") || text.includes("brahmin") || text.includes("hindu")) {
      const userCommunity = userProfile.community || "Brahmin";
      return {
        isMatch: true,
        reason: `Aligned with your ${userCommunity} community & heritage traditions!`,
        type: "TRADITION"
      };
    }

    // Lifestyle/diet match
    const lifestyleKeywords = ["career", "diet", "veg", "non-veg", "teetotaler", "smoke", "drink", "spouse", "nurturing", "homemaker", "income", "work-life", "dual"];
    if (category === "LIFESTYLE" || lifestyleKeywords.some(kw => text.includes(kw))) {
      const userDiet = userProfile.lifestyle?.includes("Vegetarian") ? "Vegetarian" : "Custom Diet";
      return {
        isMatch: true,
        reason: `Aligned with your lifestyle profile (${userDiet} & progressive balance)`,
        type: "LIFESTYLE"
      };
    }

    // Community initiative match
    const hobbyKeywords = ["music", "picnic", "meet", "workshop", "festival", "cultural", "heritage", "social", "art"];
    if (category === "COMMUNITY" || hobbyKeywords.some(kw => text.includes(kw))) {
      const topHobby = userProfile.hobbies?.[0] || "Classical Music";
      return {
        isMatch: true,
        reason: `Aligned with your active community planning interests (${topHobby})`,
        type: "COMMUNITY"
      };
    }

    return null;
  };

  // Play micro chime sound
  const playSweetMatrimonyChime = () => {
    const soundPref = localStorage.getItem("pulse_pref_sound") !== "false";
    if (!soundPref) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      gain1.gain.setValueAtTime(0.12, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.3);
      
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
        gain2.gain.setValueAtTime(0.1, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.5);
      }, 150);
    } catch (e) {
      console.warn("Audio chime block", e);
    }
  };

  // Persistent saving of notifications
  useEffect(() => {
    localStorage.setItem("community_connect_notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Background poller & change listener
  useEffect(() => {
    if (perspective !== "MEMBER" && perspective !== "ADMIN") return;

    let seenPolls = new Set<string>();
    const savedSeen = localStorage.getItem("community_connect_seen_polls");
    if (savedSeen) {
      try {
        const parsed = JSON.parse(savedSeen);
        if (Array.isArray(parsed)) seenPolls = new Set(parsed);
      } catch (e) {
        console.error(e);
      }
    }

    const checkNewPolls = async (isFirstLoad = false) => {
      try {
        const res = await fetch("/api/polls");
        if (!res.ok) return;
        const polls = await res.json();
        if (!Array.isArray(polls)) return;

        let hasNewUpdates = false;
        let updatedNotifications = [...notifications];

        const userProfile = {
          name: userName,
          community: "Brahmin",
          religion: "Hindu",
          lifestyle: userLifestyle.length > 0 ? userLifestyle : ["Vegetarian", "Non-Smoker", "Teetotaler"],
          hobbies: ["Classical Music", "Reading", "Yoga"]
        };

        polls.forEach((poll) => {
          if (!seenPolls.has(poll.id)) {
            seenPolls.add(poll.id);
            hasNewUpdates = true;

            const match = matchesUserProfile(poll, userProfile);
            if (match && match.isMatch) {
              const newNotif = {
                id: `notif-${Date.now()}-${poll.id}`,
                pollId: poll.id,
                title: match.type === "TRADITION" ? "🌸 Heritage Tradition Match" : match.type === "LIFESTYLE" ? "🥗 Lifestyle Match" : "🤝 Community Initiative Match",
                message: `New poll posted: "${poll.question}"`,
                matchReason: match.reason,
                matchType: match.type,
                timestamp: Date.now(),
                isRead: false
              };
              
              if (!updatedNotifications.some(n => n.pollId === poll.id)) {
                updatedNotifications = [newNotif, ...updatedNotifications];
                
                if (!isFirstLoad) {
                  addToast(`New Pulse Match Alert: "${poll.question.substring(0, 45)}..."`, "save");
                  playSweetMatrimonyChime();
                }
              }
            }
          }
        });

        if (hasNewUpdates) {
          localStorage.setItem("community_connect_seen_polls", JSON.stringify(Array.from(seenPolls)));
          setNotifications(updatedNotifications);
        }
      } catch (err) {
        console.error("Poller error", err);
      }
    };

    checkNewPolls(true);

    const pollInterval = setInterval(() => {
      checkNewPolls(false);
    }, 8000);

    const handleSettingsUpdate = () => {
      checkNewPolls(false);
    };
    window.addEventListener("pulse-settings-updated", handleSettingsUpdate);

    return () => {
      clearInterval(pollInterval);
      window.removeEventListener("pulse-settings-updated", handleSettingsUpdate);
    };
  }, [perspective, userName, userLifestyle, notifications]);

  // Click handler for pulse notifications
  const handleNotificationClick = (notif: any) => {
    // Mark as read
    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true } : n));
    setShowBellDropdown(false);
    
    if (memberTab !== "SEARCH") {
      setMemberTab("SEARCH");
    }
    
    setTimeout(() => {
      const el = document.getElementById(`poll-card-${notif.pollId}`) || document.getElementById(`community-pulse-root`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-brand-gold", "ring-offset-2", "transition-all", "duration-1000");
        setTimeout(() => {
          el.classList.remove("ring-2", "ring-brand-gold", "ring-offset-2");
        }, 3000);
      }
    }, 200);
  };

  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: string; message: string; type: "success" | "info" | "heart" | "save" }[]>([]);

  const addToast = (message: string, type: "success" | "info" | "heart" | "save" = "success") => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Session inactivity auto-logout tracking (30 minutes)
  const lastActivityRef = useRef<number>(Date.now());

  useEffect(() => {
    if (perspective !== "MEMBER" && perspective !== "ADMIN") {
      return;
    }

    // Reset inactivity timestamp on entry to active session
    lastActivityRef.current = Date.now();

    const updateActivity = () => {
      lastActivityRef.current = Date.now();
    };

    // Listen to standard interaction events
    const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];
    events.forEach((evt) => window.addEventListener(evt, updateActivity, { passive: true }));

    // Check inactivity every 5 seconds
    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      if (elapsed >= 30 * 60 * 1000) {
        setPerspective("GUEST");
        setSelectedProfile(null);
        addToast("Logged out automatically due to 30 minutes of inactivity to protect your secure connection.", "info");
      }
    }, 5000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, updateActivity));
      clearInterval(interval);
    };
  }, [perspective]);

  const handleForceInactivity = () => {
    lastActivityRef.current = Date.now() - 31 * 60 * 1000;
    setPerspective("GUEST");
    setSelectedProfile(null);
    addToast("Security Auto-Logout Triggered: Simulated 30 minutes of inactivity.", "info");
  };

  const handleSelectProfile = (profile: Profile) => {
    setSelectedProfile(profile);
    setRecentProfiles((prev) => {
      const filtered = prev.filter((p) => p.id !== profile.id);
      return [profile, ...filtered].slice(0, 3);
    });
  };

  // Profile completion callbacks
  const handleUpdateBio = (bio: string) => {
    setUserBio(bio);
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} updated "About Me": "${bio.slice(0, 40)}${bio.length > 40 ? "..." : ""}"`,
      timestamp: "Just now",
      type: "register"
    };
    setActivities((act) => [newAct, ...act]);
  };

  const handleUpdateEducation = (degree: string, college: string) => {
    setUserDegree(degree);
    setUserCollege(college);
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} completed education details: ${degree} at ${college}`,
      timestamp: "Just now",
      type: "register"
    };
    setActivities((act) => [newAct, ...act]);
  };

  const handleUpdateOccupation = (role: string, company: string) => {
    setUserRole(role);
    setUserCompany(company);
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} completed professional details: ${role} at ${company}`,
      timestamp: "Just now",
      type: "register"
    };
    setActivities((act) => [newAct, ...act]);
  };

  const handleUpdateLifestyle = (lifestyle: string[]) => {
    setUserLifestyle(lifestyle);
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} set lifestyle habits: ${lifestyle.join(", ")}`,
      timestamp: "Just now",
      type: "register"
    };
    setActivities((act) => [newAct, ...act]);
  };

  // Interaction handlers
  const handleSendInterest = (profileId: string) => {
    const exists = interestedProfileIds.includes(profileId);
    if (exists) return;

    const target = profiles.find((p) => p.id === profileId) || visitors.find((v) => v.profile.id === profileId)?.profile;
    if (target) {
      addToast(`Interest request sent to ${target.name}! Their family will be notified.`, "heart");
      
      const newAct: AdminActivity = {
        id: `act-${Date.now()}`,
        text: `${userName} sent custom connect request to ${target.name}`,
        timestamp: "Just now",
        type: "register"
      };
      setActivities((act) => [newAct, ...act]);
      
      // Trigger heart pulsing animation
      setPulsingProfileId(profileId);
      setTimeout(() => {
        setPulsingProfileId(null);
      }, 1500);
    }
    setInterestedProfileIds((prev) => [...prev, profileId]);
  };

  const handleSaveProfile = (profileId: string) => {
    const target = profiles.find((p) => p.id === profileId);
    const isSaved = savedProfileIds.includes(profileId);
    if (isSaved) {
      if (target) {
        addToast(`Removed ${target.name} from saved profiles.`, "info");
      }
      setSavedProfileIds((prev) => prev.filter((id) => id !== profileId));
    } else {
      if (target) {
        addToast(`Successfully saved ${target.name}'s profile to your bookmarks.`, "save");
      }
      setSavedProfileIds((prev) => [...prev, profileId]);
    }
  };

  const handleSelectPlan = (planName: string) => {
    setUserPlan(planName);
    
    // Admin log
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} upgraded membership to ${planName}`,
      timestamp: "Just now",
      type: "purchase"
    };
    setActivities((act) => [newAct, ...act]);
  };

  const handleVerifyCompleted = (docType: string, docNumber: string) => {
    setVerificationStatus("PENDING");

    // Add submission record dynamically for Admin review queue
    const newSub: DocumentSubmission = {
      id: `sub-${Date.now()}`,
      memberId: userName.toLowerCase().replace(/\s+/g, "-"),
      memberName: userName,
      dob: "14 Oct 1996",
      gender: "Male",
      docType: docType,
      docNumber: `XXXX XXXX ${docNumber}`,
      status: "PENDING",
      submittedAt: "Just now",
      frontImage: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=800&q=80",
      backImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80",
      notes: "Automatic system checks indicate Name matches registered records perfectly.",
      confidence: 96
    };
    setSubmissions((prev) => [newSub, ...prev]);

    // Admin log
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} uploaded verification document (${docType})`,
      timestamp: "Just now",
      type: "upload"
    };
    setActivities((act) => [newAct, ...act]);
  };

  const handleResetVerification = () => {
    setVerificationStatus("NONE");
    // Clear out Siddharth Iyer submissions
    setSubmissions((prev) => prev.filter((s) => s.memberId !== "siddharth-iyer"));
  };

  // Start Chat directly from details
  const handleStartChat = (profile: Profile) => {
    // Check if chat exists, if not create
    const existingChat = chats.find((c) => c.id === `${profile.id}-chat` || c.id === profile.id);
    if (existingChat) {
      setActiveChatId(existingChat.id);
    } else {
      const newChat: Chat = {
        id: profile.id,
        partnerName: profile.name,
        partnerPhoto: profile.photo,
        isVerified: profile.verified,
        lastMessage: "Chat started securely.",
        timestamp: "Now",
        unread: false,
        online: true,
        messages: [
          { id: "1", senderId: "partner", text: `Namaste Siddharth! Thank you for the interest connection. I'd love to learn more about you.`, timestamp: "12:00 PM" }
        ]
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newChat.id);
      
      // Trigger a rewarding connection confetti burst!
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    setMemberTab("CHATS");
  };

  // Send message with reactive simulation reply
  const handleSendMessage = React.useCallback((chatId: string, text: string) => {
    setChats((prevChats) => {
      return prevChats.map((chat) => {
        if (chat.id === chatId) {
          const newMsg: Message = {
            id: `msg-${Date.now()}`,
            senderId: "me",
            text: text,
            timestamp: "Now"
          };
          const updatedMsgs = [...chat.messages, newMsg];

          // Trigger simulated reply from partner after 1.5s
          setTimeout(() => {
            setChats((currentChats) => {
              return currentChats.map((c) => {
                if (c.id === chatId) {
                  const replyMsg: Message = {
                    id: `msg-reply-${Date.now()}`,
                    senderId: "partner",
                    text: `Thank you for your message, Siddharth. My parents and I appreciate your thoughts. Let's schedule a brief time to talk on the phone this weekend.`,
                    timestamp: "Just now"
                  };
                  return {
                    ...c,
                    messages: [...c.messages, replyMsg],
                    lastMessage: replyMsg.text,
                    timestamp: "Just now",
                    unread: true
                  };
                }
                return c;
              });
            });
          }, 1500);

          return {
            ...chat,
            messages: updatedMsgs,
            lastMessage: text,
            timestamp: "Now"
          };
        }
        return chat;
      });
    });
  }, []);

  // Handle message scheduling
  const handleScheduleMessage = React.useCallback((chatId: string, text: string, time: string, type: "starter" | "meeting" | "general") => {
    const newScheduled: ScheduledMessage = {
      id: `scheduled-${Date.now()}`,
      chatId,
      text,
      scheduledTime: time,
      type,
      isSent: false
    };
    setScheduledMessages((prev) => [...prev, newScheduled]);

    // Add activity log entry
    const targetChat = chats.find(c => c.id === chatId);
    const partnerName = targetChat ? targetChat.partnerName : "Partner";
    const newAct: AdminActivity = {
      id: `act-${Date.now()}`,
      text: `${userName} scheduled a ${type === "starter" ? "conversation starter" : type === "meeting" ? "meeting request" : "message"} for ${partnerName}`,
      timestamp: "Just now",
      type: "register"
    };
    setActivities((act) => [newAct, ...act]);

    addToast(`Successfully scheduled ${type === "starter" ? "starter message" : type === "meeting" ? "meeting request" : "message"}!`, "success");
  }, [userName, chats]);

  const handleCancelScheduledMessage = React.useCallback((msgId: string) => {
    setScheduledMessages((prev) => prev.filter((m) => m.id !== msgId));
    addToast("Scheduled message cancelled successfully.", "info");
  }, []);

  // Check for due scheduled messages
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setScheduledMessages((prevScheduled) => {
        const due = prevScheduled.filter((msg) => !msg.isSent && new Date(msg.scheduledTime) <= now);
        if (due.length === 0) return prevScheduled;

        due.forEach((msg) => {
          handleSendMessage(msg.chatId, msg.text);
        });

        return prevScheduled.filter((msg) => !due.some((d) => d.id === msg.id));
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [handleSendMessage]);

  // Admin decision handlers
  const handleApproveSub = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "APPROVED" } : s))
    );

    const sub = submissions.find((s) => s.id === id);
    if (sub) {
      if (sub.memberId === userName.toLowerCase().replace(/\s+/g, "-")) {
        setVerificationStatus("APPROVED");
      }
      // Admin activity log
      const newAct: AdminActivity = {
        id: `act-${Date.now()}`,
        text: `Admin APPROVED document submission for ${sub.memberName}`,
        timestamp: "Just now",
        type: "upload"
      };
      setActivities((act) => [newAct, ...act]);
    }
  };

  const handleRejectSub = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "REJECTED" } : s))
    );

    const sub = submissions.find((s) => s.id === id);
    if (sub) {
      if (sub.memberId === userName.toLowerCase().replace(/\s+/g, "-")) {
        setVerificationStatus("REJECTED");
      }
      // Admin activity log
      const newAct: AdminActivity = {
        id: `act-${Date.now()}`,
        text: `Admin REJECTED document submission for ${sub.memberName}`,
        timestamp: "Just now",
        type: "upload"
      };
      setActivities((act) => [newAct, ...act]);
    }
  };

  return (
    <div id="applet-main-container" className="min-h-screen bg-brand-surface text-brand-on-surface flex flex-col font-sans overflow-x-hidden">
      
      {/* 🔬 Perspective Switcher Panel */}
      <div className="bg-[#eae8e3] border-b border-brand-outline/25 px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-inner">
        <div className="flex items-center gap-2 text-brand-primary">
          <Settings className="w-4 h-4 text-brand-primary animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-bold tracking-wider uppercase text-[10px]">Developer Simulation Hub</span>
        </div>
        
        <div className="flex bg-[#fcfaf5] border border-brand-outline/15 rounded-sm p-0.5">
          <button
            onClick={() => {
              setPerspective("GUEST");
              setSelectedProfile(null);
            }}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              perspective === "GUEST" ? "bg-brand-primary text-white" : "text-brand-on-surface-variant hover:bg-brand-surface"
            }`}
          >
            Guest (Landing)
          </button>
          <button
            onClick={() => {
              setPerspective("MEMBER");
              setSelectedProfile(null);
            }}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              perspective === "MEMBER" ? "bg-brand-primary text-white" : "text-brand-on-surface-variant hover:bg-brand-surface"
            }`}
          >
            Vetted Member
          </button>
          <button
            onClick={() => {
              setPerspective("ADMIN");
              setSelectedProfile(null);
            }}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
              perspective === "ADMIN" ? "bg-brand-primary text-white" : "text-brand-on-surface-variant hover:bg-brand-surface"
            }`}
          >
            Safety Admin Panel
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-[10px] text-brand-on-surface-variant font-medium">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-brand-gold" />
            <span>Interactive Prototype: Click roles to traverse all screens dynamically!</span>
          </div>

          <button
            onClick={() => setShowSplash(true)}
            className="px-2.5 py-1 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-brand-primary border border-[#D4AF37]/40 rounded-sm text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 shrink-0 animate-pulse hover:animate-none"
            title="Replay the luxury Apple-inspired full screen logo animation"
          >
            <Play className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
            <span>Replay Logo Intro</span>
          </button>
          
          {(perspective === "MEMBER" || perspective === "ADMIN") && (
            <button
              onClick={handleForceInactivity}
              className="px-2 py-1 bg-brand-gold/15 hover:bg-brand-gold/25 text-brand-primary border border-brand-gold/40 hover:border-brand-primary/40 rounded-sm text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 shrink-0 animate-pulse hover:animate-none"
              title="Click to instantly trigger 30m inactivity auto-logout"
            >
              <Clock className="w-3.5 h-3.5 text-brand-gold" />
              <span>Simulate 30m Inactivity</span>
            </button>
          )}
        </div>
      </div>

      {/* RENDER MODE: GUEST */}
      {perspective === "GUEST" && (
        <LandingPage 
          onGetStarted={(mode) => {
            setAuthInitialMode(mode || "REGISTER");
            setPerspective("AUTH");
          }} 
        />
      )}

      {/* RENDER MODE: AUTH */}
      {perspective === "AUTH" && (
        <AuthPage
          onBack={() => setPerspective("GUEST")}
          initialMode={authInitialMode}
          onLoginSuccess={(role, customUser) => {
            if (customUser) {
              setUserName(customUser.name);
              setUserPhoto(customUser.photo);
              setUserBio(customUser.bio);
              setUserDegree(customUser.degree);
              setUserCollege(customUser.college);
              setUserRole(customUser.role);
              setUserCompany(customUser.company);
              setUserLifestyle(customUser.lifestyle);
              setVerificationStatus("NONE"); // fresh register starts with unverified status
            } else {
              // Quick log-in demo overrides
              if (role === "MEMBER") {
                setUserName("Siddharth Iyer");
                setUserPhoto("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80");
                setUserBio("");
                setUserDegree("");
                setUserCollege("");
                setUserRole("");
                setUserCompany("");
                setUserLifestyle([]);
                setVerificationStatus("NONE");
              }
            }
            setPerspective(role);
          }}
        />
      )}

      {/* RENDER MODE: VETTED MEMBER */}
      {perspective === "MEMBER" && (
        <div className="flex-grow flex flex-col min-h-screen">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white border-b border-brand-outline/10 px-6 py-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-6">
              <span
                onClick={() => {
                  setSelectedProfile(null);
                  setMemberTab("SEARCH");
                }}
                className="font-serif text-2xl font-bold tracking-tight text-brand-primary cursor-pointer hover:opacity-85"
              >
                CommunityConnect
              </span>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-bold">
                <button
                  onClick={() => { setSelectedProfile(null); setMemberTab("SEARCH"); }}
                  className={`cursor-pointer transition-colors ${memberTab === "SEARCH" ? "text-brand-primary border-b border-brand-primary pb-1" : "text-brand-on-surface-variant hover:text-brand-primary"}`}
                >
                  Browse Matches
                </button>
                <button
                  onClick={() => { setSelectedProfile(null); setMemberTab("CHATS"); }}
                  className={`cursor-pointer transition-colors relative ${memberTab === "CHATS" ? "text-brand-primary border-b border-brand-primary pb-1" : "text-brand-on-surface-variant hover:text-brand-primary"}`}
                >
                  Your Messages
                  {chats.some(c => c.unread) && (
                    <span className="absolute -top-1 -right-2.5 w-2 h-2 bg-brand-primary rounded-full"></span>
                  )}
                </button>
                <button
                  onClick={() => { setSelectedProfile(null); setMemberTab("VERIFY"); }}
                  className={`cursor-pointer transition-colors flex items-center gap-1 ${memberTab === "VERIFY" ? "text-brand-primary border-b border-brand-primary pb-1" : "text-brand-on-surface-variant hover:text-brand-primary"}`}
                >
                  Verify Profile
                  {verificationStatus === "APPROVED" && (
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                  )}
                </button>
                <button
                  onClick={() => { setSelectedProfile(null); setMemberTab("PLANS"); }}
                  className={`cursor-pointer transition-colors flex items-center gap-1 ${memberTab === "PLANS" ? "text-brand-primary border-b border-brand-primary pb-1" : "text-brand-on-surface-variant hover:text-brand-primary"}`}
                >
                  Premium Packages
                  <Star className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                </button>
              </nav>
            </div>

            {/* Profile Menu Actions */}
            <div className="flex items-center gap-4">
              {/* Community Pulse Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowBellDropdown(!showBellDropdown)}
                  className="relative p-2 text-brand-on-surface-variant hover:text-brand-primary hover:bg-brand-surface-lowest rounded-full transition-all cursor-pointer active:scale-95"
                  title="Community Pulse Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.some(n => !n.isRead) && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-gold rounded-full ring-2 ring-white animate-pulse"></span>
                  )}
                </button>

                {showBellDropdown && (
                  <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-brand-outline/10 shadow-xl rounded-md overflow-hidden z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                    {/* Header */}
                    <div className="bg-[#FAF8F5] p-3 border-b border-brand-outline/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-brand-primary">
                        <Bell className="w-4 h-4 text-brand-gold" />
                        <span className="font-serif font-bold text-xs">Community Pulse Matches</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {notifications.some(n => !n.isRead) && (
                          <button
                            onClick={() => setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))}
                            className="text-[10px] text-brand-primary hover:underline font-bold cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                        <button
                          onClick={() => setNotifications([])}
                          className="text-[10px] text-brand-on-surface-variant/80 hover:text-brand-primary font-bold cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </div>

                    {/* Notification list */}
                    <div className="max-h-80 overflow-y-auto divide-y divide-brand-outline/5">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-brand-on-surface-variant/80">
                          <p className="text-xs italic">No matched notifications yet.</p>
                          <p className="text-[10px] mt-1">Adjust your settings in the sidebar to match broader polls!</p>
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => handleNotificationClick(notif)}
                            className={`p-3 text-left hover:bg-brand-gold/5 transition-colors cursor-pointer relative ${!notif.isRead ? "bg-brand-gold/5/45 border-l-2 border-brand-gold" : ""}`}
                          >
                            <div className="flex justify-between items-start gap-1">
                              <span className="font-bold text-[11px] text-brand-primary flex items-center gap-1">
                                {notif.matchType === "TRADITION" ? "🌸" : notif.matchType === "LIFESTYLE" ? "🥗" : "🤝"}
                                {notif.title}
                              </span>
                              <span className="text-[9px] text-brand-on-surface-variant/80 font-mono shrink-0">
                                {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-xs text-brand-on-surface font-medium mt-1 leading-normal">
                              {notif.message}
                            </p>
                            <div className="mt-1.5 p-1.5 bg-[#FAF8F5] border border-brand-gold/15 rounded-xs">
                              <p className="text-[9px] text-brand-primary/95 leading-normal italic font-medium">
                                🎯 Match: {notif.matchReason}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Footer */}
                    <div className="p-2 border-t border-brand-outline/5 bg-[#FAF8F5] text-center">
                      <p className="text-[9px] text-brand-on-surface-variant/80 font-medium">
                        Settings are live! Match criteria based on your Brahmin profile, habits & interests.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="text-right hidden sm:block">
                <p className="font-serif text-xs font-bold text-brand-primary flex items-center gap-1 justify-end">
                  {userName}
                  {verificationStatus === "APPROVED" && (
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald fill-brand-emerald/15" />
                  )}
                </p>
                <p className="text-[10px] text-brand-on-surface-variant/80 font-semibold">{userPlan}</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-brand-outline/20 overflow-hidden shrink-0">
                <img
                  src={userPhoto}
                  alt={`${userName} Profile`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button
                onClick={() => setPerspective("GUEST")}
                className="text-brand-on-surface-variant hover:text-brand-primary transition-colors cursor-pointer"
                title="Logout Sim"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          </header>

          {/* Main App Body Router */}
          <main className="flex-grow bg-brand-surface py-6">
            <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-6">
              
              {/* MEMBER SIDEBAR - Show when browsing tabs to allow continuous gamified progress updates */}
              {!selectedProfile && (
                <div className="w-full lg:w-80 shrink-0">
                  <MemberSidebar
                    userName={userName}
                    userPhoto={userPhoto}
                    userBio={userBio}
                    userDegree={userDegree}
                    userCollege={userCollege}
                    userRole={userRole}
                    userCompany={userCompany}
                    userLifestyle={userLifestyle}
                    verificationStatus={verificationStatus}
                    userPlan={userPlan}
                    onUpdateBio={handleUpdateBio}
                    onUpdateEducation={handleUpdateEducation}
                    onUpdateOccupation={handleUpdateOccupation}
                    onUpdateLifestyle={handleUpdateLifestyle}
                    onNavigateToTab={(tab) => {
                      setSelectedProfile(null);
                      setMemberTab(tab);
                    }}
                    recentProfiles={recentProfiles}
                    onSelectProfile={handleSelectProfile}
                    visitors={visitors}
                    interestedProfileIds={interestedProfileIds}
                    onSendInterest={handleSendInterest}
                  />
                </div>
              )}

              {/* MAIN MODULE ROUTER CONTENT */}
              <div className="flex-grow min-w-0">
                <AnimatePresence mode="wait">
                  {selectedProfile ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ProfileDetails
                        profile={selectedProfile}
                        onBack={() => setSelectedProfile(null)}
                        onSendInterest={handleSendInterest}
                        onSaveProfile={handleSaveProfile}
                        onStartChat={handleStartChat}
                        savedProfileIds={savedProfileIds}
                        interestedProfileIds={interestedProfileIds}
                        pulsingProfileId={pulsingProfileId}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={memberTab}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {memberTab === "SEARCH" && (
                        <BrowseProfiles
                          profiles={profiles}
                          onSelectProfile={handleSelectProfile}
                          onSendInterest={handleSendInterest}
                          onSaveProfile={handleSaveProfile}
                          savedProfileIds={savedProfileIds}
                          interestedProfileIds={interestedProfileIds}
                          pulsingProfileId={pulsingProfileId}
                          currentUserProfile={{
                            name: userName,
                            age: 29,
                            height: "5'9\"",
                            community: "Brahmin",
                            religion: "Hindu",
                            education: `${userDegree || "B.Tech"} ${userCollege ? "from " + userCollege : ""}`,
                            occupation: `${userRole || "Software Engineer"} ${userCompany ? "at " + userCompany : ""}`,
                            income: "₹20L - ₹30L",
                            location: "Bangalore, KA",
                            bio: userBio || "Passionate professional balancing deep family values with modern progress.",
                            lifestyle: userLifestyle.length > 0 ? userLifestyle : ["Vegetarian", "Non-Smoker", "Teetotaler"],
                            hobbies: ["Classical Music", "Reading", "Yoga"]
                          }}
                        />
                      )}

                       {memberTab === "CHATS" && (
                        <Conversations
                          chats={chats}
                          activeChatId={activeChatId}
                          onSelectChat={setActiveChatId}
                          onSendMessage={handleSendMessage}
                          scheduledMessages={scheduledMessages}
                          onScheduleMessage={handleScheduleMessage}
                          onCancelScheduledMessage={handleCancelScheduledMessage}
                        />
                      )}

                      {memberTab === "VERIFY" && (
                        <VerificationFlow
                          onVerifyCompleted={handleVerifyCompleted}
                          currentStatus={verificationStatus}
                          onResetVerification={handleResetVerification}
                        />
                      )}

                      {memberTab === "PLANS" && (
                        <PricingPlans
                          currentPlan={userPlan}
                          onSelectPlan={handleSelectPlan}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </main>

          {/* Mobile Bottom Navigation Bar */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-outline/10 py-2.5 px-4 flex justify-around items-center z-40 shadow-lg">
            <button
              onClick={() => { setSelectedProfile(null); setMemberTab("SEARCH"); }}
              className={`flex flex-col items-center gap-1 cursor-pointer ${memberTab === "SEARCH" ? "text-brand-primary" : "text-brand-on-surface-variant/60"}`}
            >
              <Search className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-wider">Search</span>
            </button>

            <button
              onClick={() => { setSelectedProfile(null); setMemberTab("CHATS"); }}
              className={`flex flex-col items-center gap-1 cursor-pointer relative ${memberTab === "CHATS" ? "text-brand-primary" : "text-brand-on-surface-variant/60"}`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-wider">Messages</span>
              {chats.some(c => c.unread) && (
                <span className="absolute top-0 right-1 w-2 h-2 bg-brand-primary rounded-full"></span>
              )}
            </button>

            <button
              onClick={() => { setSelectedProfile(null); setMemberTab("VERIFY"); }}
              className={`flex flex-col items-center gap-1 cursor-pointer ${memberTab === "VERIFY" ? "text-brand-primary" : "text-brand-on-surface-variant/60"}`}
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-wider">Verify</span>
            </button>

            <button
              onClick={() => { setSelectedProfile(null); setMemberTab("PLANS"); }}
              className={`flex flex-col items-center gap-1 cursor-pointer ${memberTab === "PLANS" ? "text-brand-primary" : "text-brand-on-surface-variant/60"}`}
            >
              <Award className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-wider">Plans</span>
            </button>
          </div>
        </div>
      )}

      {/* RENDER MODE: ADMIN DASHBOARD */}
      {perspective === "ADMIN" && (
        <div className="flex-grow flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-brand-primary text-white px-6 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-brand-gold fill-brand-gold/15 animate-pulse" />
              <span className="font-serif text-xl font-bold tracking-tight">
                CommunityConnect Operations Panel
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="bg-[#065f46] text-white px-3 py-1 rounded-sm font-mono uppercase tracking-widest text-[9px] font-bold">
                Level-3 Admin Authenticated
              </span>
              <button
                onClick={() => setPerspective("MEMBER")}
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-sm font-bold uppercase tracking-wider text-[9px] transition-colors cursor-pointer"
              >
                Back To Member UI
              </button>
            </div>
          </header>

          {/* Admin Body */}
          <main className="flex-grow bg-brand-surface py-6">
            <AdminDashboard
              submissions={submissions}
              activities={activities}
              onApprove={handleApproveSub}
              onReject={handleRejectSub}
            />
          </main>
        </div>
      )}

      {/* Toast Notification Overlay Container */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="pointer-events-auto bg-white border border-brand-outline/20 p-4 rounded-sm shadow-xl flex items-start gap-3 relative overflow-hidden"
            >
              {/* Left visual bar accent */}
              <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                toast.type === "heart" ? "bg-brand-emerald" :
                toast.type === "save" ? "bg-brand-gold" :
                toast.type === "info" ? "bg-brand-on-surface-variant/40" : "bg-brand-primary"
              }`} />
              
              <div className="shrink-0 mt-0.5">
                {toast.type === "heart" && (
                  <Heart className="w-5 h-5 text-brand-emerald fill-brand-emerald/10" />
                )}
                {toast.type === "save" && (
                  <Bookmark className="w-5 h-5 text-brand-gold fill-brand-gold/10" />
                )}
                {toast.type === "info" && (
                  <AlertCircle className="w-5 h-5 text-brand-on-surface-variant/60" />
                )}
                {toast.type === "success" && (
                  <ShieldCheck className="w-5 h-5 text-brand-primary" />
                )}
              </div>
              
              <div className="flex-grow space-y-1">
                <p className="text-xs font-serif font-bold text-brand-primary leading-tight">
                  {toast.type === "heart" ? "Connection Requested" :
                   toast.type === "save" ? "Profile Bookmarked" :
                   toast.type === "info" ? "Bookmark Cleared" : "Notification"}
                </p>
                <p className="text-xs text-brand-on-surface-variant font-medium leading-relaxed">
                  {toast.message}
                </p>
              </div>

              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-brand-on-surface-variant/40 hover:text-brand-on-surface-variant shrink-0 mt-0.5 p-0.5 hover:bg-brand-surface/50 rounded-sm transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 🎬 Premium Logo Intro Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
