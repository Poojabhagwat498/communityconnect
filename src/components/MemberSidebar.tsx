import React, { useState, useMemo } from "react";
import { 
  ShieldCheck, 
  GraduationCap, 
  Briefcase, 
  Heart, 
  User, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles, 
  Edit3,
  Check,
  X,
  AlertCircle,
  Clock,
  Calendar,
  Flame,
  Eye,
  Bell,
  Sliders
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Profile } from "../types";

interface MemberSidebarProps {
  userName: string;
  userPhoto: string;
  userBio: string;
  userDegree: string;
  userCollege: string;
  userRole: string;
  userCompany: string;
  userLifestyle: string[];
  verificationStatus: "NONE" | "PENDING" | "APPROVED" | "REJECTED";
  userPlan: string;
  
  onUpdateBio: (bio: string) => void;
  onUpdateEducation: (degree: string, college: string) => void;
  onUpdateOccupation: (role: string, company: string) => void;
  onUpdateLifestyle: (lifestyle: string[]) => void;
  onNavigateToTab: (tab: "SEARCH" | "CHATS" | "VERIFY" | "PLANS") => void;
  recentProfiles?: Profile[];
  onSelectProfile?: (profile: Profile) => void;
  visitors?: Array<{ profile: Profile; viewedAt: string }>;
  interestedProfileIds?: string[];
  onSendInterest?: (profileId: string) => void;
}

export default function MemberSidebar({
  userName,
  userPhoto,
  userBio,
  userDegree,
  userCollege,
  userRole,
  userCompany,
  userLifestyle,
  verificationStatus,
  userPlan,
  onUpdateBio,
  onUpdateEducation,
  onUpdateOccupation,
  onUpdateLifestyle,
  onNavigateToTab,
  recentProfiles = [],
  onSelectProfile,
  visitors = [],
  interestedProfileIds = [],
  onSendInterest
}: MemberSidebarProps) {
  // Accordion active state for editors: "bio" | "education" | "occupation" | "lifestyle" | null
  const [activeEditor, setActiveEditor] = useState<"bio" | "education" | "occupation" | "lifestyle" | null>(null);

  // Community Pulse alert preferences
  const [prefTraditions, setPrefTraditions] = useState(() => localStorage.getItem("pulse_pref_traditions") !== "false");
  const [prefLifestyle, setPrefLifestyle] = useState(() => localStorage.getItem("pulse_pref_lifestyle") !== "false");
  const [prefCommunity, setPrefCommunity] = useState(() => localStorage.getItem("pulse_pref_community") !== "false");
  const [prefOnlyMatch, setPrefOnlyMatch] = useState(() => localStorage.getItem("pulse_pref_only_match") !== "false");
  const [prefSound, setPrefSound] = useState(() => localStorage.getItem("pulse_pref_sound") !== "false");

  const updatePreference = (key: string, value: boolean, setter: (v: boolean) => void) => {
    setter(value);
    localStorage.setItem(key, String(value));
    window.dispatchEvent(new Event("pulse-settings-updated"));
  };

  // Small Calendar Heat-map of activity logs (past 28 days)
  const [activityLog, setActivityLog] = useState<{ [key: string]: { intensity: number; description: string } }>(() => {
    const data: { [key: string]: { intensity: number; description: string } } = {};
    const today = new Date();
    
    // Seed past days with realistic matrimony activities to represent a gorgeous heatmap
    for (let i = 27; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toDateString();
      
      let intensity = 0;
      let description = "No activity recorded";
      
      if (i > 0) {
        const rand = Math.random();
        if (rand > 0.7) {
          intensity = 3;
          description = "Updated heritage card & connected with match";
        } else if (rand > 0.45) {
          intensity = 2;
          description = "Sent interest invitation & viewed bio";
        } else if (rand > 0.2) {
          intensity = 1;
          description = "Browsed match profiles";
        }
      }
      
      data[dateStr] = { intensity, description };
    }
    return data;
  });

  const handleCheckIn = () => {
    const todayStr = new Date().toDateString();
    setActivityLog(prev => ({
      ...prev,
      [todayStr]: {
        intensity: 3,
        description: "Checked in! Active status logged for today."
      }
    }));
  };

  const getStreak = () => {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 28; i++) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dayStr = d.toDateString();
      const log = activityLog[dayStr];
      if (log && log.intensity > 0) {
        streak++;
      } else {
        if (i === 0) continue; // If today isn't checked in yet, don't break streak
        break;
      }
    }
    return streak;
  };

  const activeDaysCount = useMemo(() => {
    const logs = Object.values(activityLog) as { intensity: number; description: string }[];
    return logs.filter(log => log.intensity > 0).length;
  }, [activityLog]);

  const daysArray = useMemo(() => {
    return Array.from({ length: 28 }, (_, idx) => {
      const d = new Date();
      d.setDate(new Date().getDate() - (27 - idx)); // oldest first
      return d;
    });
  }, []);

  // Form states
  const [tempBio, setTempBio] = useState(userBio);
  const [tempDegree, setTempDegree] = useState(userDegree);
  const [tempCollege, setTempCollege] = useState(userCollege);
  const [tempRole, setTempRole] = useState(userRole);
  const [tempCompany, setTempCompany] = useState(userCompany);
  const [tempLifestyle, setTempLifestyle] = useState<string[]>(userLifestyle);

  // Quick action to open editor with filled state
  const openEditor = (type: "bio" | "education" | "occupation" | "lifestyle") => {
    if (activeEditor === type) {
      setActiveEditor(null);
    } else {
      setActiveEditor(type);
      // Pre-fill states
      if (type === "bio") setTempBio(userBio);
      if (type === "education") {
        setTempDegree(userDegree);
        setTempCollege(userCollege);
      }
      if (type === "occupation") {
        setTempRole(userRole);
        setTempCompany(userCompany);
      }
      if (type === "lifestyle") {
        setTempLifestyle([...userLifestyle]);
      }
    }
  };

  // Save Handlers
  const handleSaveBio = () => {
    onUpdateBio(tempBio);
    setActiveEditor(null);
  };

  const handleSaveEducation = () => {
    onUpdateEducation(tempDegree, tempCollege);
    setActiveEditor(null);
  };

  const handleSaveOccupation = () => {
    onUpdateOccupation(tempRole, tempCompany);
    setActiveEditor(null);
  };

  const handleSaveLifestyle = () => {
    onUpdateLifestyle(tempLifestyle);
    setActiveEditor(null);
  };

  // Lifestyle toggle helper
  const toggleLifestyleTag = (tag: string) => {
    setTempLifestyle((prev) => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Progress metrics calculation
  const hasBio = userBio.trim().length > 5;
  const hasEducation = userDegree.trim().length > 0 && userCollege.trim().length > 0;
  const hasOccupation = userRole.trim().length > 0 && userCompany.trim().length > 0;
  const hasLifestyle = userLifestyle.length > 0;
  const hasVerification = verificationStatus === "APPROVED";

  // Calculate percentage (20% for each)
  let percentage = 0;
  if (hasBio) percentage += 20;
  if (hasEducation) percentage += 20;
  if (hasOccupation) percentage += 20;
  if (hasLifestyle) percentage += 20;
  if (hasVerification) percentage += 20;

  // Gamified motivation messages based on percentage completed
  const getMotivationalText = () => {
    if (percentage === 0) return "Begin your journey to 5x higher matches!";
    if (percentage === 20) return "Great start! Fill in your details to stand out.";
    if (percentage === 40) return "Profile power rising! Add education & job next.";
    if (percentage === 60) return "Strong progress! Vetted profiles gain trust.";
    if (percentage === 80) return "Almost complete! Verify your ID for 100% power! 🚀";
    return "Outstanding! Ultimate Trust level unlocked! 🎉";
  };

  // Style helper for percentage bar
  const getProgressColor = () => {
    if (percentage <= 20) return "bg-red-500";
    if (percentage <= 60) return "bg-brand-gold";
    if (percentage <= 80) return "bg-brand-secondary";
    return "bg-brand-emerald";
  };

  return (
    <div id="member-sidebar-root" className="bg-white border border-brand-outline/10 p-5 rounded-sm shadow-sm flex flex-col gap-6 select-none">
      
      {/* 👤 User Quick Profile Card */}
      <div className="flex items-center gap-3 pb-4 border-b border-brand-outline/10">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-brand-primary overflow-hidden shrink-0">
            <img
              src={userPhoto}
              alt={`${userName} Profile`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {hasVerification && (
            <div className="absolute -bottom-1 -right-1 bg-brand-emerald text-white p-0.5 rounded-full shadow-md" title="Govt ID Verified">
              <ShieldCheck className="w-4 h-4 fill-brand-emerald/15" />
            </div>
          )}
        </div>
        
        <div className="flex-grow min-w-0">
          <h4 className="font-serif text-sm font-bold text-brand-primary flex items-center gap-1">
            {userName}
            {hasVerification && (
              <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
            )}
          </h4>
          <p className="text-[10px] text-brand-on-surface-variant/80 font-semibold uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3 h-3 text-brand-gold" />
            {userPlan}
          </p>
        </div>
      </div>

      {/* 📈 Interactive Profile Completion Widget */}
      <div className="bg-[#fdfcf9] border border-brand-outline/10 p-4 rounded-sm flex flex-col gap-3 relative overflow-hidden">
        {percentage === 100 && (
          <div className="absolute top-0 right-0 bg-brand-emerald text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-sm flex items-center gap-0.5">
            <Sparkles className="w-2 h-2 animate-bounce" />
            COMPLETED
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            Profile Strength
          </span>
          <span className="text-xs font-mono font-bold text-brand-primary bg-brand-surface px-1.5 py-0.5 rounded-sm">
            {percentage}%
          </span>
        </div>

        {/* Animated Bar Container */}
        <div className="w-full bg-brand-surface-dim/30 h-2.5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`h-full rounded-full transition-all ${getProgressColor()}`}
          />
        </div>

        <p className="text-[10px] leading-relaxed text-brand-on-surface-variant font-medium italic">
          {getMotivationalText()}
        </p>
      </div>

      {/* 🎯 Interactive Task Checklist & Editors */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant/80 font-bold mb-1">
          Complete tasks to level up:
        </span>

        {/* Task 1: About Me */}
        <div className="border border-brand-outline/5 rounded-sm overflow-hidden bg-brand-surface-lowest">
          <button
            onClick={() => openEditor("bio")}
            className="w-full text-left p-3 flex items-center justify-between text-xs font-semibold hover:bg-brand-surface-low transition-colors"
          >
            <div className="flex items-center gap-2">
              {hasBio ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-brand-outline/30 flex items-center justify-center text-[8px] text-brand-outline font-bold shrink-0">
                  20%
                </div>
              )}
              <span className={hasBio ? "text-brand-on-surface/75 line-through decoration-brand-on-surface-variant/30" : "text-brand-on-surface"}>
                About Me (Bio)
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-brand-primary">
              <span className="font-bold">{hasBio ? "Edit" : "Add"}</span>
              {activeEditor === "bio" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {activeEditor === "bio" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-3 pb-3 border-t border-brand-outline/5 bg-white"
              >
                <div className="pt-2 flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70">
                    Write 1-2 lines introducing yourself:
                  </label>
                  <textarea
                    rows={3}
                    placeholder="E.g., Compassionate software professional who balances modern enterprise goals with a love for classical philosophy and cricket."
                    value={tempBio}
                    onChange={(e) => setTempBio(e.target.value)}
                    className="w-full text-xs p-2 border border-brand-outline/15 rounded-sm bg-[#faf9f6] text-brand-on-surface placeholder:text-brand-on-surface-variant/40 focus:outline-none focus:border-brand-primary"
                  />
                  <div className="flex justify-end gap-1.5 mt-1">
                    <button
                      onClick={() => setActiveEditor(null)}
                      className="px-2 py-1 text-[10px] font-bold text-brand-on-surface-variant hover:bg-brand-surface rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveBio}
                      className="px-2.5 py-1 text-[10px] font-bold text-white bg-brand-primary hover:bg-brand-primary-container rounded-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Save (Bio)
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task 2: Education */}
        <div className="border border-brand-outline/5 rounded-sm overflow-hidden bg-brand-surface-lowest">
          <button
            onClick={() => openEditor("education")}
            className="w-full text-left p-3 flex items-center justify-between text-xs font-semibold hover:bg-brand-surface-low transition-colors"
          >
            <div className="flex items-center gap-2">
              {hasEducation ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-brand-outline/30 flex items-center justify-center text-[8px] text-brand-outline font-bold shrink-0">
                  20%
                </div>
              )}
              <span className={hasEducation ? "text-brand-on-surface/75 line-through decoration-brand-on-surface-variant/30" : "text-brand-on-surface"}>
                Education Credentials
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-brand-primary">
              <span className="font-bold">{hasEducation ? "Edit" : "Add"}</span>
              {activeEditor === "education" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {activeEditor === "education" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-3 pb-3 border-t border-brand-outline/5 bg-white"
              >
                <div className="pt-2 flex flex-col gap-2">
                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block mb-0.5">
                      Degree / Course
                    </label>
                    <input
                      type="text"
                      placeholder="E.g., B.Tech in Electronics"
                      value={tempDegree}
                      onChange={(e) => setTempDegree(e.target.value)}
                      className="w-full text-xs p-1.5 border border-brand-outline/15 rounded-sm bg-[#faf9f6] text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block mb-0.5">
                      College / University
                    </label>
                    <input
                      type="text"
                      placeholder="E.g., IIT Bombay"
                      value={tempCollege}
                      onChange={(e) => setTempCollege(e.target.value)}
                      className="w-full text-xs p-1.5 border border-brand-outline/15 rounded-sm bg-[#faf9f6] text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div className="flex justify-end gap-1.5 mt-1">
                    <button
                      onClick={() => setActiveEditor(null)}
                      className="px-2 py-1 text-[10px] font-bold text-brand-on-surface-variant hover:bg-brand-surface rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEducation}
                      className="px-2.5 py-1 text-[10px] font-bold text-white bg-brand-primary hover:bg-brand-primary-container rounded-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Save (Education)
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task 3: Occupation */}
        <div className="border border-brand-outline/5 rounded-sm overflow-hidden bg-brand-surface-lowest">
          <button
            onClick={() => openEditor("occupation")}
            className="w-full text-left p-3 flex items-center justify-between text-xs font-semibold hover:bg-brand-surface-low transition-colors"
          >
            <div className="flex items-center gap-2">
              {hasOccupation ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-brand-outline/30 flex items-center justify-center text-[8px] text-brand-outline font-bold shrink-0">
                  20%
                </div>
              )}
              <span className={hasOccupation ? "text-brand-on-surface/75 line-through decoration-brand-on-surface-variant/30" : "text-brand-on-surface"}>
                Occupation & Company
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-brand-primary">
              <span className="font-bold">{hasOccupation ? "Edit" : "Add"}</span>
              {activeEditor === "occupation" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {activeEditor === "occupation" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-3 pb-3 border-t border-brand-outline/5 bg-white"
              >
                <div className="pt-2 flex flex-col gap-2">
                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block mb-0.5">
                      Your Professional Role
                    </label>
                    <input
                      type="text"
                      placeholder="E.g., Senior Systems Architect"
                      value={tempRole}
                      onChange={(e) => setTempRole(e.target.value)}
                      className="w-full text-xs p-1.5 border border-brand-outline/15 rounded-sm bg-[#faf9f6] text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block mb-0.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="E.g., Google India"
                      value={tempCompany}
                      onChange={(e) => setTempCompany(e.target.value)}
                      className="w-full text-xs p-1.5 border border-brand-outline/15 rounded-sm bg-[#faf9f6] text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div className="flex justify-end gap-1.5 mt-1">
                    <button
                      onClick={() => setActiveEditor(null)}
                      className="px-2 py-1 text-[10px] font-bold text-brand-on-surface-variant hover:bg-brand-surface rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveOccupation}
                      className="px-2.5 py-1 text-[10px] font-bold text-white bg-brand-primary hover:bg-brand-primary-container rounded-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Save (Job)
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task 4: Lifestyle Preferences */}
        <div className="border border-brand-outline/5 rounded-sm overflow-hidden bg-brand-surface-lowest">
          <button
            onClick={() => openEditor("lifestyle")}
            className="w-full text-left p-3 flex items-center justify-between text-xs font-semibold hover:bg-brand-surface-low transition-colors"
          >
            <div className="flex items-center gap-2">
              {hasLifestyle ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-brand-outline/30 flex items-center justify-center text-[8px] text-brand-outline font-bold shrink-0">
                  20%
                </div>
              )}
              <span className={hasLifestyle ? "text-brand-on-surface/75 line-through decoration-brand-on-surface-variant/30" : "text-brand-on-surface"}>
                Lifestyle Preferences
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-brand-primary">
              <span className="font-bold">{hasLifestyle ? "Edit" : "Add"}</span>
              {activeEditor === "lifestyle" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {activeEditor === "lifestyle" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-3 pb-3 border-t border-brand-outline/5 bg-white"
              >
                <div className="pt-2 flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70">
                    Select Your Lifestyle Attributes:
                  </label>
                  
                  {/* Select Diet */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] uppercase tracking-wider text-brand-outline font-bold">Dietary Habit</span>
                    <div className="flex gap-1 flex-wrap">
                      {["Vegetarian", "Non-Vegetarian", "Vegan"].map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleLifestyleTag(tag)}
                          className={`px-2 py-1 text-[10px] font-medium rounded-sm border cursor-pointer transition-colors ${
                            tempLifestyle.includes(tag) 
                              ? "bg-brand-primary text-white border-brand-primary" 
                              : "border-brand-outline/20 text-brand-on-surface-variant hover:bg-brand-surface"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Smoking */}
                  <div className="flex flex-col gap-1 mt-1">
                    <span className="text-[8px] uppercase tracking-wider text-brand-outline font-bold">Smoking Habits</span>
                    <div className="flex gap-1 flex-wrap">
                      {["Non-Smoker", "Light Smoker", "Regular Smoker"].map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleLifestyleTag(tag)}
                          className={`px-2 py-1 text-[10px] font-medium rounded-sm border cursor-pointer transition-colors ${
                            tempLifestyle.includes(tag) 
                              ? "bg-brand-primary text-white border-brand-primary" 
                              : "border-brand-outline/20 text-brand-on-surface-variant hover:bg-brand-surface"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Drinking */}
                  <div className="flex flex-col gap-1 mt-1">
                    <span className="text-[8px] uppercase tracking-wider text-brand-outline font-bold">Drinking Habits</span>
                    <div className="flex gap-1 flex-wrap">
                      {["Teetotaler", "Occasional Drinker", "Regular Drinker"].map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleLifestyleTag(tag)}
                          className={`px-2 py-1 text-[10px] font-medium rounded-sm border cursor-pointer transition-colors ${
                            tempLifestyle.includes(tag) 
                              ? "bg-brand-primary text-white border-brand-primary" 
                              : "border-brand-outline/20 text-brand-on-surface-variant hover:bg-brand-surface"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-1.5 mt-2 pt-2 border-t border-brand-outline/5">
                    <button
                      onClick={() => setActiveEditor(null)}
                      className="px-2 py-1 text-[10px] font-bold text-brand-on-surface-variant hover:bg-brand-surface rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveLifestyle}
                      className="px-2.5 py-1 text-[10px] font-bold text-white bg-brand-primary hover:bg-brand-primary-container rounded-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Save Habits
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task 5: Safety Verification */}
        <div className="border border-brand-outline/5 rounded-sm overflow-hidden bg-brand-surface-lowest">
          <div className="p-3 flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-2">
              {hasVerification ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 fill-brand-emerald/10" />
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border border-brand-outline/30 flex items-center justify-center text-[8px] text-brand-outline font-bold shrink-0">
                  20%
                </div>
              )}
              <span className={hasVerification ? "text-brand-on-surface/75 line-through decoration-brand-on-surface-variant/30" : "text-brand-on-surface"}>
                Government ID Verification
              </span>
            </div>
            
            {hasVerification ? (
              <span className="text-[10px] font-bold text-brand-emerald flex items-center gap-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Approved
              </span>
            ) : verificationStatus === "PENDING" ? (
              <span className="text-[10px] font-bold text-brand-gold animate-pulse">
                Pending
              </span>
            ) : (
              <button
                onClick={() => onNavigateToTab("VERIFY")}
                className="text-[10px] font-bold text-brand-primary hover:underline bg-brand-surface px-2 py-1 rounded-sm cursor-pointer"
              >
                Verify Now
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 🔥 Recent Activity Small Calendar Heat-map */}
      <div className="bg-white border border-brand-outline/10 p-3.5 rounded-sm text-xs flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-brand-outline/10 pb-2.5">
          <h5 className="font-serif font-bold text-brand-primary flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-brand-gold" />
            Recent Activity Heat-Map
          </h5>
          
          <div className="flex items-center gap-1 bg-[#FAF8F5] border border-brand-gold/25 px-1.5 py-0.5 rounded-sm text-[10px] font-bold text-brand-primary">
            <Flame className="w-3 h-3 text-brand-gold fill-brand-gold shrink-0" />
            <span>{getStreak()} Day Streak</span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] leading-relaxed text-brand-on-surface-variant font-medium">
            Keep your search momentum high. Consistency boosts your visibility score!
          </p>

          <div className="flex justify-between items-center text-[10px] text-brand-on-surface-variant/80 px-0.5">
            <span className="font-semibold">Last 28 Days: <span className="font-bold text-brand-primary font-mono">{activeDaysCount}/28 active</span></span>
            <span className="text-[9px] font-bold text-brand-gold">M T W T F S S</span>
          </div>

          {/* Heat-map Grid */}
          <div className="grid grid-cols-7 gap-1.5 justify-items-center bg-[#fafafa]/50 border border-brand-outline/5 p-2 rounded-xs">
            {daysArray.map((dayDate) => {
              const dateStr = dayDate.toDateString();
              const log = activityLog[dateStr] || { intensity: 0, description: "No activity" };
              const formattedDate = dayDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });
              
              let colorClass = "bg-[#fdfcf9] border border-brand-outline/10 hover:border-brand-primary/40";
              if (log.intensity === 1) {
                colorClass = "bg-brand-gold/20 border border-brand-gold/30 hover:scale-105 shadow-2xs";
              } else if (log.intensity === 2) {
                colorClass = "bg-brand-gold/50 border border-brand-gold/45 hover:scale-105 shadow-2xs";
              } else if (log.intensity === 3) {
                colorClass = "bg-brand-primary border-brand-primary hover:scale-105 shadow-xs";
              }

              return (
                <div key={dateStr} className="relative group cursor-pointer">
                  <div className={`w-5 h-5 rounded-xs transition-all duration-200 ${colorClass}`} />
                  
                  {/* Tooltip Box */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[9px] rounded-sm p-2 w-40 pointer-events-none hidden group-hover:block z-50 text-center shadow-md border border-brand-gold/30">
                    <p className="font-bold tracking-wide">{formattedDate}</p>
                    <hr className="border-brand-gold/15 my-1" />
                    <p className="text-brand-surface/95 leading-normal font-light">{log.description}</p>
                    {/* Arrow down */}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-primary rotate-45 border-b border-r border-brand-gold/30" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Log Presence button / status */}
          {(() => {
            const todayStr = new Date().toDateString();
            const isTodayActive = activityLog[todayStr]?.intensity > 0;
            return !isTodayActive ? (
              <button
                onClick={handleCheckIn}
                className="w-full py-1.5 bg-[#fcf9f2] hover:bg-brand-gold/10 text-brand-primary border border-brand-gold/35 hover:border-brand-primary/30 rounded-sm text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-98"
              >
                <Flame className="w-3.5 h-3.5 text-brand-gold fill-brand-gold animate-bounce" />
                <span>Log Today's Presence</span>
              </button>
            ) : (
              <div className="w-full py-1.5 bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald rounded-sm text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 fill-brand-emerald/15" />
                <span>Today's Presence Logged</span>
              </div>
            );
          })()}
        </div>
      </div>

      {/* 👀 Who Viewed Your Profile Section */}
      <div className="bg-white border border-brand-outline/10 p-3.5 rounded-sm text-xs flex flex-col gap-2.5">
        <h5 className="font-serif font-bold text-brand-primary flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            Who Viewed Your Profile
          </div>
          <span className="text-[9px] bg-brand-gold/10 text-brand-primary px-1.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
            {visitors.length} Visitors
          </span>
        </h5>
        
        {visitors.length === 0 ? (
          <p className="text-[10px] text-brand-on-surface-variant/75 italic leading-normal">
            No profile visitors recorded yet. Complete your profile to get discovered!
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {visitors.map(({ profile, viewedAt }) => {
              const hasConnected = interestedProfileIds.includes(profile.id);
              return (
                <div
                  key={profile.id}
                  className="w-full flex items-center justify-between gap-2.5 p-2 rounded-sm border border-brand-outline/5 hover:border-brand-primary/20 bg-brand-surface-lowest/40 transition-all duration-200 group"
                >
                  <button
                    onClick={() => onSelectProfile?.(profile)}
                    className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                    title={`View ${profile.name}'s details`}
                  >
                    <div className="w-9 h-9 rounded-full border border-brand-primary/20 overflow-hidden shrink-0 group-hover:border-brand-primary/50 transition-colors relative">
                      <img
                        src={profile.photo}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {profile.isPremium && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-brand-gold rounded-full border border-white flex items-center justify-center text-[6px] text-white" title="Premium Member">
                          ★
                        </span>
                      )}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-serif text-xs font-bold text-brand-primary group-hover:text-brand-primary-container truncate transition-colors">
                          {profile.name}
                        </span>
                        {profile.verified && (
                          <ShieldCheck className="w-3 h-3 text-brand-emerald shrink-0 fill-brand-emerald/10" />
                        )}
                      </div>
                      <p className="text-[9px] text-brand-on-surface-variant/80 truncate font-mono">
                        {profile.age} yrs • {profile.location.split(",")[0]}
                      </p>
                      <span className="text-[8px] text-brand-gold/85 font-semibold font-mono block mt-0.5">
                        Viewed {viewedAt}
                      </span>
                    </div>
                  </button>

                  <div className="shrink-0">
                    {hasConnected ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-[9px] font-bold text-brand-emerald bg-brand-emerald/10 border border-brand-emerald/15 rounded-sm">
                        <Check className="w-2.5 h-2.5" />
                        Sent
                      </span>
                    ) : (
                      <button
                        onClick={() => onSendInterest?.(profile.id)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[9px] font-bold text-white bg-brand-primary hover:bg-brand-primary-container rounded-sm transition-all shadow-xs cursor-pointer active:scale-95 hover:shadow-sm"
                      >
                        <Heart className="w-2.5 h-2.5 fill-white/10 shrink-0" />
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 🕒 Recent Views Section */}
      <div className="bg-white border border-brand-outline/10 p-3.5 rounded-sm text-xs flex flex-col gap-2.5">
        <h5 className="font-serif font-bold text-brand-primary flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-brand-gold" />
          Recent Matches Viewed
        </h5>
        {recentProfiles.length === 0 ? (
          <p className="text-[10px] text-brand-on-surface-variant/75 italic leading-normal">
            No profiles visited recently. Start browsing to quickly find and revisit your matches here.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {recentProfiles.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectProfile?.(p)}
                className="w-full text-left flex items-center gap-2.5 p-1.5 rounded-sm border border-brand-outline/5 hover:border-brand-primary/35 hover:bg-brand-surface-lowest transition-all duration-200 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full border border-brand-primary/20 overflow-hidden shrink-0 group-hover:border-brand-primary/50 transition-colors">
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-serif text-xs font-bold text-brand-primary group-hover:text-brand-primary-container truncate transition-colors">
                      {p.name}
                    </span>
                    {p.verified && (
                      <ShieldCheck className="w-3 h-3 text-brand-emerald shrink-0 fill-brand-emerald/10" />
                    )}
                  </div>
                  <p className="text-[9px] text-brand-on-surface-variant/80 truncate font-mono">
                    {p.age} yrs • {p.occupation.split(" at ")[0]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 📊 Community Pulse Settings & Preferences Panel */}
      <div className="bg-white border border-brand-outline/10 p-3.5 rounded-sm text-xs flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-brand-outline/10 pb-2">
          <h5 className="font-serif font-bold text-brand-primary flex items-center gap-1.5">
            <Bell className="w-3.5 h-3.5 text-brand-gold animate-bounce" style={{ animationDuration: '3s' }} />
            Pulse Notification Settings
          </h5>
          <span className="text-[9px] font-bold text-brand-gold uppercase bg-brand-gold/15 px-1.5 py-0.5 rounded-sm">
            Active
          </span>
        </div>

        <p className="text-[10px] leading-relaxed text-brand-on-surface-variant font-medium">
          Customize how you are alerted for new community planning polls, traditions, or lifestyle feedback requests.
        </p>

        <div className="space-y-2 pt-1">
          {/* Smart Match Only */}
          <label className="flex items-start gap-2.5 cursor-pointer group bg-[#FCFAF5] p-2 border border-brand-gold/15 rounded-sm transition-all hover:bg-brand-gold/5">
            <input
              type="checkbox"
              checked={prefOnlyMatch}
              onChange={(e) => updatePreference("pulse_pref_only_match", e.target.checked, setPrefOnlyMatch)}
              className="mt-0.5 rounded border-brand-outline/30 text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
            <div className="flex-grow">
              <span className="font-bold text-[11px] text-brand-primary flex items-center gap-1">
                🎯 Smart Profile Match Only
              </span>
              <p className="text-[9px] text-brand-on-surface-variant/85 leading-normal mt-0.5">
                Only alert me if a poll directly matches my community (<span className="font-semibold text-brand-primary">Brahmin</span>), dietary/lifestyle habits, or hobbies.
              </p>
            </div>
          </label>

          {/* Alert categories */}
          <div className="space-y-1.5 pl-0.5 pt-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-brand-on-surface-variant/70 block mb-1">
              Notify me about:
            </span>

            <label className="flex items-center gap-2 cursor-pointer text-xs text-brand-on-surface">
              <input
                type="checkbox"
                checked={prefTraditions}
                onChange={(e) => updatePreference("pulse_pref_traditions", e.target.checked, setPrefTraditions)}
                className="rounded border-brand-outline/30 text-brand-primary focus:ring-brand-primary cursor-pointer"
              />
              <span className="font-medium text-[11px]">Wedding Traditions polls</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs text-brand-on-surface">
              <input
                type="checkbox"
                checked={prefLifestyle}
                onChange={(e) => updatePreference("pulse_pref_lifestyle", e.target.checked, setPrefLifestyle)}
                className="rounded border-brand-outline/30 text-brand-primary focus:ring-brand-primary cursor-pointer"
              />
              <span className="font-medium text-[11px]">Lifestyle Preference polls</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs text-brand-on-surface">
              <input
                type="checkbox"
                checked={prefCommunity}
                onChange={(e) => updatePreference("pulse_pref_community", e.target.checked, setPrefCommunity)}
                className="rounded border-brand-outline/30 text-brand-primary focus:ring-brand-primary cursor-pointer"
              />
              <span className="font-medium text-[11px]">Community Planning polls</span>
            </label>
          </div>

          {/* Sound alert */}
          <div className="border-t border-brand-outline/5 pt-2 mt-2">
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[10px] font-bold text-brand-on-surface-variant/90">
                Play soft chime on matched alerts
              </span>
              <div className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefSound}
                  onChange={(e) => updatePreference("pulse_pref_sound", e.target.checked, setPrefSound)}
                  className="sr-only peer"
                />
                <div className="w-7 h-4 bg-brand-outline/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-brand-primary"></div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* 🔮 Real-time Profile Status Summary */}
      <div className="bg-[#fcfaf5] border border-brand-outline/10 p-3.5 rounded-sm text-xs flex flex-col gap-2">
        <h5 className="font-serif font-bold text-brand-primary flex items-center gap-1">
          <User className="w-3.5 h-3.5" />
          {userName.split(" ")[0]}'s Heritage Card
        </h5>
        <div className="space-y-1.5 text-[11px] text-brand-on-surface/90">
          <div>
            <span className="font-bold text-brand-on-surface-variant/70">Bio: </span>
            {hasBio ? (
              <span className="font-medium text-brand-on-surface">{userBio}</span>
            ) : (
              <span className="text-red-500 italic">Not set</span>
            )}
          </div>
          <div>
            <span className="font-bold text-brand-on-surface-variant/70">Education: </span>
            {hasEducation ? (
              <span className="font-medium text-brand-on-surface">{userDegree} ({userCollege})</span>
            ) : (
              <span className="text-red-500 italic">Not set</span>
            )}
          </div>
          <div>
            <span className="font-bold text-brand-on-surface-variant/70">Profession: </span>
            {hasOccupation ? (
              <span className="font-medium text-brand-on-surface">{userRole} at {userCompany}</span>
            ) : (
              <span className="text-red-500 italic">Not set</span>
            )}
          </div>
          <div>
            <span className="font-bold text-brand-on-surface-variant/70">Lifestyle: </span>
            {hasLifestyle ? (
              <span className="font-medium text-brand-on-surface">{userLifestyle.join(", ")}</span>
            ) : (
              <span className="text-red-500 italic">Not set</span>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
