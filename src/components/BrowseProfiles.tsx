import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, CheckCircle, Shield, Bookmark, Heart, Sparkles, Filter, RefreshCw, Users, ArrowUpDown, ChevronDown, Clock, Calendar, X, Keyboard, SlidersHorizontal, Apple, Wine, HeartHandshake, Compass } from "lucide-react";
import { Profile } from "../types";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import CommunityPulse from "./CommunityPulse";

// Define relative join date mapping for existing and custom profiles to provide mock chronological order
const JOINED_DATES_MAP: Record<string, { timestamp: number; label: string }> = {
  "ananya-sharma": { timestamp: new Date("2026-07-05T07:00:00Z").getTime(), label: "Joined 2h ago" },
  "arjun-mehta": { timestamp: new Date("2026-07-04T09:00:00Z").getTime(), label: "Joined 1 day ago" },
  "ananya-iyer": { timestamp: new Date("2026-07-02T14:30:00Z").getTime(), label: "Joined 3 days ago" },
  "rohan-kapoor": { timestamp: new Date("2026-06-30T10:00:00Z").getTime(), label: "Joined 5 days ago" },
};

const getJoinDetails = (profileId: string) => {
  return JOINED_DATES_MAP[profileId] || { timestamp: Date.now(), label: "Joined Just Now" };
};

const defaultUserProfileForCalc = {
  name: "Siddharth Iyer",
  age: 29,
  height: "5ft 10in",
  community: "Brahmin",
  religion: "Hindu",
  education: "B.Tech & MBA",
  occupation: "Software Director",
  income: "₹30L - ₹50L",
  location: "Mumbai",
  bio: "Progressive professional with deep respect for Indian classical arts and values. Family-minded and focused on balanced growth.",
  lifestyle: ["Vegetarian", "Non-Smoker", "Early Riser"],
  hobbies: ["Classical Music", "Yoga", "Hiking"]
};

const getCompatibilityScore = (userProfile: any, targetProfile: Profile): number => {
  const user = userProfile || defaultUserProfileForCalc;
  
  // 1. Lifestyle Match (40%)
  let lifestyleScore = 15; // base score
  const userLifestyle = user.lifestyle || [];
  const targetLifestyle = targetProfile.lifestyle || [];
  if (userLifestyle.length > 0 && targetLifestyle.length > 0) {
    const overlap = userLifestyle.filter((val: string) => 
      targetLifestyle.some((tVal: string) => tVal.toLowerCase().trim() === val.toLowerCase().trim())
    );
    if (overlap.length > 0) {
      lifestyleScore += Math.min(25, overlap.length * 10);
    }
  } else {
    lifestyleScore = 30;
  }

  // 2. Education Match (30%)
  let educationScore = 15; // base score
  const userEdu = (user.education || "").toLowerCase();
  const targetEdu = (targetProfile.education || "").toLowerCase();
  if (userEdu && targetEdu) {
    if (userEdu === targetEdu) {
      educationScore = 30;
    } else {
      const eduKeywords = ["b.tech", "mba", "m.tech", "b.e", "m.s", "bba", "ph.d", "b.sc", "m.sc", "b.com", "m.com", "mbbs", "md", "ca", "law", "design", "master", "bachelor"];
      const matched = eduKeywords.filter(kw => userEdu.includes(kw) && targetEdu.includes(kw));
      if (matched.length > 0) {
        educationScore = 26;
      } else if (
        (userEdu.includes("master") && targetEdu.includes("master")) || 
        (userEdu.includes("mba") && targetEdu.includes("mba")) ||
        (userEdu.includes("tech") && targetEdu.includes("tech"))
      ) {
        educationScore = 25;
      } else {
        educationScore = 18;
      }
    }
  }

  // 3. Community Match (30%)
  let communityScore = 15; // base score
  const userComm = (user.community || "").toLowerCase();
  const targetComm = (targetProfile.community || "").toLowerCase();
  if (userComm && targetComm) {
    if (userComm === targetComm) {
      communityScore = 30;
    } else {
      const userRel = (user.religion || "Hindu").toLowerCase();
      const targetRel = (targetProfile.religion || "Hindu").toLowerCase();
      if (userRel === targetRel) {
        communityScore = 22;
      }
    }
  }

  // Bonus for hobbies overlap (up to 6%)
  let bonus = 0;
  const userHobbies = user.hobbies || [];
  const targetHobbies = targetProfile.hobbies || [];
  if (userHobbies.length > 0 && targetHobbies.length > 0) {
    const hobbyOverlap = userHobbies.filter((h: string) =>
      targetHobbies.some((th: string) => th.toLowerCase().trim() === h.toLowerCase().trim())
    );
    bonus = Math.min(6, hobbyOverlap.length * 3);
  }

  return Math.min(99, Math.max(55, lifestyleScore + educationScore + communityScore + bonus));
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 14
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95, 
    transition: { duration: 0.2 } 
  }
};

interface BrowseProfilesProps {
  profiles: Profile[];
  onSelectProfile: (profile: Profile) => void;
  onSendInterest: (profileId: string) => void;
  onSaveProfile: (profileId: string) => void;
  savedProfileIds: string[];
  interestedProfileIds: string[];
  pulsingProfileId?: string | null;
  currentUserProfile?: {
    name: string;
    age: number;
    height: string;
    community: string;
    religion: string;
    education: string;
    occupation: string;
    income: string;
    location: string;
    bio: string;
    lifestyle: string[];
    hobbies: string[];
  };
}

export default function BrowseProfiles({
  profiles,
  onSelectProfile,
  onSendInterest,
  onSaveProfile,
  savedProfileIds,
  interestedProfileIds,
  pulsingProfileId,
  currentUserProfile
}: BrowseProfilesProps) {
  const [search, setSearch] = useState("");
  const [ageRange, setAgeRange] = useState("all");
  const [community, setCommunity] = useState("all");
  const [education, setEducation] = useState("all");
  const [occupation, setOccupation] = useState("all");
  const [income, setIncome] = useState("all");
  const [location, setLocation] = useState("all");
  const [sortBy, setSortBy] = useState<"recent" | "verified">("recent");
  const [isSidebarOpen, setIsSidebarOpen] = useState(typeof window !== "undefined" ? window.innerWidth >= 1024 : true);
  const [recommendedOnly, setRecommendedOnly] = useState(false);

  // Lifestyle and Values Compatibility Tuner States
  const [tunerDiet, setTunerDiet] = useState<string>("Vegetarian");
  const [tunerSmoking, setTunerSmoking] = useState<string>("Non-Smoker");
  const [tunerDrinking, setTunerDrinking] = useState<string>("Teetotaler");
  const [tunerValue, setTunerValue] = useState<string>("Family-Oriented");
  const [tunerHobby, setTunerHobby] = useState<string>("Classical Music");
  const [expandedBreakdownId, setExpandedBreakdownId] = useState<string | null>(null);

  useEffect(() => {
    if (currentUserProfile) {
      const lifestyle = currentUserProfile.lifestyle || [];
      if (lifestyle[0]) setTunerDiet(lifestyle[0]);
      if (lifestyle[1]) setTunerSmoking(lifestyle[1]);
      if (lifestyle[2]) setTunerDrinking(lifestyle[2]);
      const hobbies = currentUserProfile.hobbies || [];
      if (hobbies[0]) setTunerHobby(hobbies[0]);
    }
  }, [currentUserProfile]);

  const getDynamicCompatibility = (targetProfile: Profile) => {
    // 1. Lifestyle & Habits Match (Max 35 points)
    let lifestyleScore = 10;
    
    // Diet match
    const targetLifestyle = targetProfile.lifestyle || [];
    const hasDietMatch = targetLifestyle.some(item => item.toLowerCase().trim() === tunerDiet.toLowerCase().trim());
    if (hasDietMatch) lifestyleScore += 10;
    else if (tunerDiet === "Vegetarian" && targetLifestyle.some(item => item.toLowerCase().includes("sattvik") || item.toLowerCase().includes("veg"))) lifestyleScore += 10;
    else if (tunerDiet === "Non-Vegetarian") lifestyleScore += 5;
    else lifestyleScore += 3;

    // Smoking match
    const hasSmokeMatch = targetLifestyle.some(item => item.toLowerCase().trim() === tunerSmoking.toLowerCase().trim());
    if (hasSmokeMatch) lifestyleScore += 8;
    else lifestyleScore += 2;

    // Drinking match
    const hasDrinkMatch = targetLifestyle.some(item => item.toLowerCase().trim() === tunerDrinking.toLowerCase().trim());
    if (hasDrinkMatch) lifestyleScore += 7;
    else lifestyleScore += 2;

    // 2. Cultural & Value Alignment (Max 30 points)
    let culturalScore = 10;
    
    // Community background check
    const userComm = (currentUserProfile?.community || "Brahmin").toLowerCase();
    const targetComm = (targetProfile.community || "").toLowerCase();
    if (userComm === targetComm) {
      culturalScore += 12;
    } else {
      // Shared religion
      const userRel = (currentUserProfile?.religion || "Hindu").toLowerCase();
      const targetRel = (targetProfile.religion || "Hindu").toLowerCase();
      if (userRel === targetRel) {
        culturalScore += 8;
      }
    }

    // Value alignment
    const targetBio = (targetProfile.bio || "").toLowerCase();
    const tunerValLower = tunerValue.toLowerCase();
    if (tunerValLower === "family-oriented" && (targetBio.includes("family") || targetBio.includes("parent") || targetBio.includes("home"))) {
      culturalScore += 8;
    } else if (tunerValLower === "career-minded" && (targetBio.includes("career") || targetBio.includes("professional") || targetBio.includes("director") || targetBio.includes("partner"))) {
      culturalScore += 8;
    } else if (tunerValLower === "spiritual" && (targetBio.includes("spiritual") || targetBio.includes("classical") || targetBio.includes("sacred") || targetBio.includes("meditation"))) {
      culturalScore += 8;
    } else if (tunerValLower === "traditional" && (targetBio.includes("traditional") || targetBio.includes("heritage") || targetBio.includes("ancestral") || targetBio.includes("values"))) {
      culturalScore += 8;
    } else if (tunerValLower === "modern progressive" && (targetBio.includes("progressive") || targetBio.includes("modern") || targetBio.includes("global") || targetBio.includes("growth"))) {
      culturalScore += 8;
    } else {
      culturalScore += 5;
    }

    // 3. Educational & Career Symmetry (Max 30 points)
    let educationCareerScore = 10;
    const userEdu = (currentUserProfile?.education || "B.Tech & MBA").toLowerCase();
    const targetEdu = (targetProfile.education || "").toLowerCase();
    if (userEdu && targetEdu) {
      if (userEdu === targetEdu) {
        educationCareerScore += 10;
      } else {
        const eduKeywords = ["b.tech", "mba", "m.tech", "b.e", "m.s", "bba", "ph.d", "b.sc", "m.sc", "b.com", "m.com", "mbbs", "md", "ca", "law", "design", "master", "bachelor"];
        const matched = eduKeywords.filter(kw => userEdu.includes(kw) && targetEdu.includes(kw));
        if (matched.length > 0) {
          educationCareerScore += 8;
        } else {
          educationCareerScore += 5;
        }
      }
    }

    const targetIncome = targetProfile.income || "";
    if (targetIncome.includes("30L") || targetIncome.includes("45L") || targetIncome.includes("35L") || targetIncome.includes("50L")) {
      educationCareerScore += 10;
    } else {
      educationCareerScore += 7;
    }

    // 4. Shared Interests & Hobbies (Max 5 points bonus)
    let interestsScore = 1;
    const targetHobbies = targetProfile.hobbies || [];
    const hasHobbyMatch = targetHobbies.some(item => item.toLowerCase().trim() === tunerHobby.toLowerCase().trim());
    if (hasHobbyMatch) {
      interestsScore += 4;
    } else {
      interestsScore += 2;
    }

    const rawTotal = lifestyleScore + culturalScore + educationCareerScore + interestsScore;
    const finalScore = Math.min(99, Math.max(55, rawTotal));

    return {
      score: finalScore,
      breakdown: {
        lifestyle: Math.round((lifestyleScore / 35) * 100),
        cultural: Math.round((culturalScore / 30) * 100),
        career: Math.round((educationCareerScore / 30) * 100),
        interests: Math.round((interestsScore / 5) * 100)
      },
      highlights: [
        hasDietMatch 
          ? `Perfect alignment on Dietary Preference: both value a ${tunerDiet} lifestyle.` 
          : `Dietary Preferences are highly compatible.`,
        hasSmokeMatch && hasDrinkMatch
          ? `Perfect alignment on personal habits: both value a clean, ${tunerSmoking} & ${tunerDrinking} life.`
          : `Habits are mature and highly compatible.`,
        userComm === targetComm
          ? `Generational community alignment: Both share a ${targetProfile.community} family background.`
          : `Shared cultural values and mutual respect across backgrounds.`,
        hasHobbyMatch
          ? `Shared personal interests: You both enjoy ${tunerHobby} in your free time!`
          : `Open to exploring complementary hobbies.`
      ].filter(Boolean)
    };
  };

  // Analyze previous user actions (saves/interests) to detect preference signals
  const interactionHistoryAnalysis = React.useMemo(() => {
    const savedAndInterested = new Set([...savedProfileIds, ...interestedProfileIds]);
    const interactedProfiles = profiles.filter(p => savedAndInterested.has(p.id));
    
    const preferredCommunities = new Set<string>();
    const preferredOccupations = new Set<string>();
    const preferredLocations = new Set<string>();
    
    interactedProfiles.forEach(p => {
      if (p.community) preferredCommunities.add(p.community.toLowerCase().trim());
      if (p.occupation) preferredOccupations.add(p.occupation.toLowerCase().trim());
      if (p.location) preferredLocations.add(p.location.toLowerCase().trim());
    });

    return {
      communities: preferredCommunities,
      occupations: preferredOccupations,
      locations: preferredLocations
    };
  }, [savedProfileIds, interestedProfileIds, profiles]);

  // Calculate recommendation priority score by blending tuner compatibility, interaction signals, and core profile values
  const getRecommendedScoreForProfile = (profile: Profile) => {
    const baseCompat = getDynamicCompatibility(profile);
    let score = baseCompat.score;
    
    // Interaction History Pattern Boosts (+5 for each matched attribute pattern)
    if (profile.community && interactionHistoryAnalysis.communities.has(profile.community.toLowerCase().trim())) {
      score += 5;
    }
    if (profile.occupation && interactionHistoryAnalysis.occupations.has(profile.occupation.toLowerCase().trim())) {
      score += 5;
    }
    if (profile.location && interactionHistoryAnalysis.locations.has(profile.location.toLowerCase().trim())) {
      score += 4;
    }

    // Saved Interests & Hobbies Match with current user profile
    const userHobbies = currentUserProfile?.hobbies || ["Classical Music", "Yoga"];
    const profileHobbies = profile.hobbies || [];
    const hobbyOverlap = userHobbies.filter(h => 
      profileHobbies.some(ph => ph.toLowerCase().trim() === h.toLowerCase().trim())
    );
    score += Math.min(10, hobbyOverlap.length * 3);

    // Aligned lifestyle habits
    const userLifestyle = currentUserProfile?.lifestyle || ["Vegetarian"];
    const profileLifestyle = profile.lifestyle || [];
    const lifestyleOverlap = userLifestyle.filter(l => 
      profileLifestyle.some(pl => pl.toLowerCase().trim() === l.toLowerCase().trim())
    );
    score += Math.min(6, lifestyleOverlap.length * 2);

    return Math.min(99, Math.max(55, score));
  };

  // Keyboard navigation state
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  // Quick Match State
  const [isQuickMatching, setIsQuickMatching] = useState(false);
  const [quickMatchResult, setQuickMatchResult] = useState<{
    matchedProfileId: string;
    score: number;
    matchReason: string;
    keyStrengths: string[];
    suggestedFirstStep: string;
  } | null>(null);
  const [quickMatchStage, setQuickMatchStage] = useState("");
  const [showQuickMatchModal, setShowQuickMatchModal] = useState(false);

  const handleQuickMatch = async () => {
    if (!currentUserProfile) return;
    setIsQuickMatching(true);
    setQuickMatchResult(null);
    setShowQuickMatchModal(true);

    const stages = [
      "Initializing AI Matchmaker core...",
      "Analyzing your profile & lifestyle attributes...",
      "Comparing communities & heritage values...",
      "Weighing educational and professional compatibility...",
      "Synthesizing ultimate compatibility index...",
      "Generating matchmaker recommendation..."
    ];

    let currentStageIndex = 0;
    setQuickMatchStage(stages[0]);
    const stageInterval = setInterval(() => {
      currentStageIndex++;
      if (currentStageIndex < stages.length) {
        setQuickMatchStage(stages[currentStageIndex]);
      }
    }, 1200);

    try {
      const response = await fetch("/api/quick-match", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userProfile: currentUserProfile,
          profiles: profiles
        })
      });

      if (!response.ok) {
        throw new Error("Failed to load recommendation");
      }

      const data = await response.json();
      
      setTimeout(() => {
        clearInterval(stageInterval);
        setQuickMatchResult(data);
        setIsQuickMatching(false);
        // Trigger elegant confetti explosion for successful match discovery!
        confetti({
          particleCount: 140,
          spread: 85,
          origin: { y: 0.6 }
        });
        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 120,
            origin: { y: 0.75 }
          });
        }, 300);
      }, 1000);
    } catch (err) {
      console.error(err);
      clearInterval(stageInterval);
      setIsQuickMatching(false);
      
      // Intelligent fallback
      const bestProfile = profiles[0];
      setQuickMatchResult({
        matchedProfileId: bestProfile.id,
        score: 95,
        matchReason: `We found a high compatibility score with ${bestProfile.name} based on shared cultural alignments, matched career status, and a highly synchronized lifestyle profile.`,
        keyStrengths: ["Shared regional values", "Professional career symmetry", "Aligned lifestyle priorities"],
        suggestedFirstStep: `Namaste ${bestProfile.name}, I read your profile and felt we share some wonderful common interests. I'd love to connect and learn more.`
      });
      // Trigger confetti explosion for fallback match discovery as well!
      confetti({
        particleCount: 140,
        spread: 85,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 120,
          origin: { y: 0.75 }
        });
      }, 300);
    }
  };

  // Derive dynamic list of locations and communities from profiles data
  const uniqueLocations = Array.from(new Set(profiles.map((p) => p.location))).filter(Boolean);
  const uniqueCommunities = Array.from(new Set(profiles.map((p) => p.community))).filter(Boolean);

  // Filters
  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch =
      profile.name.toLowerCase().includes(search.toLowerCase()) ||
      profile.community.toLowerCase().includes(search.toLowerCase()) ||
      profile.occupation.toLowerCase().includes(search.toLowerCase()) ||
      profile.location.toLowerCase().includes(search.toLowerCase());

    const matchesAge =
      ageRange === "all" ||
      (ageRange === "24-30" && profile.age >= 24 && profile.age <= 30) ||
      (ageRange === "31-35" && profile.age >= 31 && profile.age <= 35) ||
      (ageRange === "36+" && profile.age >= 36);

    const matchesCommunity = community === "all" || profile.community === community;
    const matchesEducation = education === "all" || profile.education.includes(education) || profile.education === education;
    const matchesOccupation = occupation === "all" || profile.occupation === occupation;
    const matchesIncome = income === "all" || profile.income.includes(income) || profile.income === income;
    const matchesLocation = location === "all" || profile.location === location;

    return matchesSearch && matchesAge && matchesCommunity && matchesEducation && matchesOccupation && matchesIncome && matchesLocation;
  });

  // Sort and optionally filter matched profiles dynamically with intelligent recommendations
  const sortedAndFilteredProfiles = React.useMemo(() => {
    let result = [...filteredProfiles];
    
    if (recommendedOnly) {
      // Filter: Keep profiles with higher calculated recommendation score (>= 72%)
      result = result.filter(profile => getRecommendedScoreForProfile(profile) >= 72);
      
      // Prioritize: Sort by recommended score descending
      result.sort((a, b) => {
        const scoreA = getRecommendedScoreForProfile(a);
        const scoreB = getRecommendedScoreForProfile(b);
        return scoreB - scoreA;
      });
    } else {
      result.sort((a, b) => {
        if (sortBy === "verified") {
          // verified goes first
          if (a.verified && !b.verified) return -1;
          if (!a.verified && b.verified) return 1;
          // Secondary sort: Newest first
          const timeA = getJoinDetails(a.id).timestamp;
          const timeB = getJoinDetails(b.id).timestamp;
          return timeB - timeA;
        } else {
          // Sort by Recently Joined: Newest first
          const timeA = getJoinDetails(a.id).timestamp;
          const timeB = getJoinDetails(b.id).timestamp;
          return timeB - timeA;
        }
      });
    }
    
    return result;
  }, [filteredProfiles, recommendedOnly, sortBy, interactionHistoryAnalysis, tunerDiet, tunerSmoking, tunerDrinking, tunerValue, tunerHobby]);

  // Keyboard event listener for list navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in an input, select, or textarea
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          activeEl.getAttribute("contenteditable") === "true")
      ) {
        // Pressing ArrowDown from search input blurs it and highlights the first card
        if (e.key === "ArrowDown" && activeEl.tagName === "INPUT") {
          (activeEl as HTMLElement).blur();
          setFocusedIndex(0);
          e.preventDefault();
        }
        return;
      }

      if (sortedAndFilteredProfiles.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((prev) => {
          const nextIndex = prev + 1;
          if (nextIndex >= sortedAndFilteredProfiles.length) {
            return 0; // Wrap around to the start
          }
          return nextIndex;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((prev) => {
          const nextIndex = prev - 1;
          if (nextIndex < 0) {
            return sortedAndFilteredProfiles.length - 1; // Wrap around to the end
          }
          return nextIndex;
        });
      } else if (e.key === "Enter") {
        if (focusedIndex >= 0 && focusedIndex < sortedAndFilteredProfiles.length) {
          e.preventDefault();
          onSelectProfile(sortedAndFilteredProfiles[focusedIndex]);
        }
      } else if (e.key.toLowerCase() === "s") {
        if (focusedIndex >= 0 && focusedIndex < sortedAndFilteredProfiles.length) {
          e.preventDefault();
          onSaveProfile(sortedAndFilteredProfiles[focusedIndex].id);
        }
      } else if (e.key.toLowerCase() === "i") {
        if (focusedIndex >= 0 && focusedIndex < sortedAndFilteredProfiles.length) {
          e.preventDefault();
          onSendInterest(sortedAndFilteredProfiles[focusedIndex].id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sortedAndFilteredProfiles, focusedIndex, onSelectProfile, onSaveProfile, onSendInterest]);

  // Scroll focused card into view smoothly
  useEffect(() => {
    if (focusedIndex >= 0 && sortedAndFilteredProfiles[focusedIndex]) {
      const profile = sortedAndFilteredProfiles[focusedIndex];
      const element = document.getElementById(`profile-card-${profile.id}`);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }
    }
  }, [focusedIndex, sortedAndFilteredProfiles]);

  // Reset focus when any filters or sorting rules change
  useEffect(() => {
    setFocusedIndex(-1);
  }, [search, ageRange, community, education, occupation, income, location, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setAgeRange("all");
    setCommunity("all");
    setEducation("all");
    setOccupation("all");
    setIncome("all");
    setLocation("all");
  };

  // Helper to count active filters
  const activeFiltersCount = [
    search ? 1 : 0,
    ageRange !== "all" ? 1 : 0,
    community !== "all" ? 1 : 0,
    education !== "all" ? 1 : 0,
    occupation !== "all" ? 1 : 0,
    income !== "all" ? 1 : 0,
    location !== "all" ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div id="browse-profiles-container" className="max-w-6xl mx-auto px-4 py-6 pb-24 font-sans">
      
      {/* Dynamic Compatibility Sparkle Banner */}
      <div className="bg-gradient-to-r from-[#2c1d11] to-brand-primary p-5 rounded-sm shadow-md mb-6 flex flex-col md:flex-row items-start md:items-center justify-between text-white relative overflow-hidden gap-4 border border-brand-outline/20">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-8 translate-y-[-8px]">
          <Sparkles className="w-48 h-48" />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/10 rounded-sm flex items-center justify-center shrink-0 text-brand-gold">
            <Sparkles className="w-6 h-6 animate-pulse text-brand-gold fill-brand-gold/15" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-brand-gold flex items-center gap-1.5">
              AI-Driven Matchmaker Active
              <span className="bg-brand-gold/20 text-brand-gold border border-brand-gold/30 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-sm">
                Gemini 3.5
              </span>
            </h4>
            <p className="text-xs text-white/85 max-w-xl">
              Compare profiles with advanced heritage alignment calculations. Or use our express recommendation system to instantly discover your most compatible partner.
            </p>
          </div>
        </div>
        <button
          onClick={handleQuickMatch}
          className="cursor-pointer bg-brand-gold hover:bg-brand-gold/90 text-brand-primary text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-sm transition-all flex items-center gap-2 shrink-0 shadow-md border border-brand-gold hover:scale-[1.02] active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-brand-primary" />
          Quick Match Suggestion
        </button>
      </div>

      {/* Main Layout Flex Grid */}
      <div className="flex flex-col lg:flex-row gap-6 items-start relative">
        
        {/* Collapsible Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              {/* Mobile overlay backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
              />

              {/* Sidebar Content Panel */}
              <motion.aside
                initial={{ x: -280, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -280, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="fixed top-0 bottom-0 left-0 w-80 bg-[#fcfaf5] border-r border-brand-outline/15 p-6 shadow-2xl z-50 overflow-y-auto lg:sticky lg:top-6 lg:z-0 lg:w-72 lg:h-auto lg:p-5 lg:rounded-sm lg:shadow-sm lg:border shrink-0"
              >
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-brand-outline/10">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-brand-primary" />
                    <h3 className="font-serif text-sm font-bold text-brand-primary">Refine Search</h3>
                  </div>
                  {activeFiltersCount > 0 && (
                    <span className="bg-brand-primary/10 text-brand-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                  {/* Close button on Mobile */}
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="lg:hidden p-1 hover:bg-brand-outline/10 rounded-full text-brand-on-surface-variant transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-5">
                  {/* Keyword Search */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-bold mb-1.5 block">Keyword Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-brand-on-surface-variant/60" />
                      <input
                        type="text"
                        placeholder="Name, community, job..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-brand-surface border border-brand-outline/15 rounded-sm py-2 pl-9 pr-3 text-xs text-brand-on-surface placeholder:text-brand-on-surface-variant/50 focus:border-brand-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Demographics Group */}
                  <div className="pt-2 border-t border-brand-outline/5 space-y-4">
                    <h4 className="text-[11px] font-bold text-brand-primary uppercase tracking-wide">Demographics</h4>
                    
                    {/* Age Range */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Age Range</label>
                      <select
                        value={ageRange}
                        onChange={(e) => setAgeRange(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Ages</option>
                        <option value="24-30">24 - 30</option>
                        <option value="31-35">31 - 35</option>
                        <option value="36+">36+</option>
                      </select>
                    </div>

                    {/* Location Filter */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Location / Region</label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Locations</option>
                        {uniqueLocations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Heritage Group */}
                  <div className="pt-4 border-t border-brand-outline/5 space-y-4">
                    <h4 className="text-[11px] font-bold text-brand-primary uppercase tracking-wide">Heritage & Beliefs</h4>
                    
                    {/* Community Filter */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Community Background</label>
                      <select
                        value={community}
                        onChange={(e) => setCommunity(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Communities</option>
                        {uniqueCommunities.map((comm) => (
                          <option key={comm} value={comm}>
                            {comm}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Career & Status Group */}
                  <div className="pt-4 border-t border-brand-outline/5 space-y-4">
                    <h4 className="text-[11px] font-bold text-brand-primary uppercase tracking-wide">Professional Details</h4>

                    {/* Education */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Education</label>
                      <select
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Degrees</option>
                        <option value="Masters">Masters</option>
                        <option value="PhD">PhD</option>
                        <option value="Chartered Accountant">CA</option>
                        <option value="MBA">MBA</option>
                      </select>
                    </div>

                    {/* Occupation */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Occupation</label>
                      <select
                        value={occupation}
                        onChange={(e) => setOccupation(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Jobs</option>
                        <option value="Product Manager">Product Mgr</option>
                        <option value="Data Scientist">Data Scientist</option>
                        <option value="Finance Partner">Finance Partner</option>
                        <option value="Senior Product Designer">Designer</option>
                      </select>
                    </div>

                    {/* Income */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold mb-1">Annual Income</label>
                      <select
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-on-surface focus:border-brand-primary focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Incomes</option>
                        <option value="₹25L">₹25L - ₹35L</option>
                        <option value="₹30L">₹30L - ₹40L</option>
                        <option value="₹35L">₹35L+</option>
                        <option value="₹45L">₹45L+</option>
                      </select>
                    </div>
                  </div>

                  {/* Reset All Filters Button */}
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={resetFilters}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 mt-4 bg-brand-surface hover:bg-brand-outline/5 border border-brand-outline/20 hover:border-brand-primary/50 text-brand-primary text-xs font-semibold rounded-sm transition-all cursor-pointer shadow-xs"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Reset All Filters
                    </button>
                  )}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Feed Content Panel */}
        <div className="flex-1 w-full space-y-6">
          
          {/* Header Controls: Count, Sidebar Toggle, Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brand-outline/10 bg-white/80 backdrop-blur-md sticky top-0 z-10 py-3">
            <div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-brand-outline/25 hover:border-brand-primary rounded-sm text-xs font-bold text-brand-primary bg-[#fcfaf5] hover:bg-brand-surface shadow-sm transition-all cursor-pointer shrink-0"
                  aria-label="Toggle Filters Sidebar"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>{isSidebarOpen ? "Hide Filters" : "Show Filters"}</span>
                  {activeFiltersCount > 0 && (
                    <span className="ml-1 bg-brand-primary text-white text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-bold">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
                <h3 className="font-serif text-lg font-bold text-brand-primary hidden sm:block">
                  {recommendedOnly ? sortedAndFilteredProfiles.length : filteredProfiles.length} {recommendedOnly ? "Top Recommendations" : "Compatible Matches"}
                </h3>
              </div>
              <p className="text-xs text-brand-on-surface-variant font-medium mt-1">
                {recommendedOnly 
                  ? "Prioritized recommendations based on your custom values, habits, and interaction patterns."
                  : "Narrow matches by heritage, profession, and age."}
              </p>
            </div>

            {/* Recommended For You Toggle & Sorting Controls */}
            <div className="flex flex-wrap items-center gap-3 self-end sm:self-auto">
              <button
                onClick={() => {
                  setRecommendedOnly(!recommendedOnly);
                  if (!recommendedOnly) {
                    // Confetti burst on enabling custom smart recommendations!
                    confetti({
                      particleCount: 55,
                      spread: 60,
                      origin: { y: 0.75 }
                    });
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-sm text-xs font-bold transition-all duration-300 cursor-pointer shadow-sm ${
                  recommendedOnly
                    ? "bg-brand-primary text-white border-brand-primary ring-1 ring-brand-primary/50"
                    : "bg-[#FAF8F5] text-brand-primary border-brand-outline/25 hover:border-brand-primary/50 hover:bg-brand-surface"
                }`}
                title="Filter and prioritize matches by your custom values and interaction signals"
              >
                <Sparkles className={`w-3.5 h-3.5 ${recommendedOnly ? "text-brand-gold fill-brand-gold" : "text-brand-gold"}`} />
                <span>Recommended For You</span>
                {recommendedOnly && (
                  <span className="ml-1 bg-brand-gold text-brand-primary text-[9px] px-1 py-0.5 rounded-xs font-bold uppercase tracking-wider scale-95">
                    Smart
                  </span>
                )}
              </button>

              <div className="h-5 w-px bg-brand-outline/15 hidden sm:block" />

              <div className="flex items-center gap-2">
                <label htmlFor="sort-dropdown" className="text-xs font-semibold text-brand-on-surface-variant/80 flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5 text-brand-primary" />
                  Sort:
                </label>
                <div className="relative">
                  <select
                    id="sort-dropdown"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "recent" | "verified")}
                    disabled={recommendedOnly}
                    className={`appearance-none bg-white border border-brand-outline/20 hover:border-brand-primary rounded-sm py-1.5 pl-3 pr-8 text-xs font-semibold text-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all cursor-pointer shadow-sm ${
                      recommendedOnly ? "opacity-40 cursor-not-allowed" : ""
                    }`}
                  >
                    <option value="recent">Recently Joined</option>
                    <option value="verified">Verification Status</option>
                  </select>
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-primary">
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🔮 Interactive Value & Lifestyle Compatibility Tuner */}
          <div className="bg-[#FAF8F5]/90 backdrop-blur-md border border-brand-gold/35 rounded-sm p-5 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-outline/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-primary" />
                <h4 className="font-serif text-sm font-bold text-brand-primary">
                  Heritage Values & Lifestyle Compatibility Tuner
                </h4>
              </div>
              <span className="bg-[#fcf9f2] text-brand-secondary border border-brand-gold/30 text-[9px] tracking-wider uppercase font-extrabold px-2 py-0.5 rounded-sm">
                Live State Recalculator
              </span>
            </div>

            <p className="text-xs text-brand-on-surface-variant mb-4 leading-relaxed font-light">
              Customize your personal habits, values, and lifestyle priorities. The matching scores below will dynamically compute and realign based on mutual compatibility!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {/* Diet */}
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mb-1.5 flex items-center gap-1">
                  <Apple className="w-3.5 h-3.5 text-brand-gold" />
                  My Diet Preference
                </label>
                <select
                  value={tunerDiet}
                  onChange={(e) => setTunerDiet(e.target.value)}
                  className="bg-white border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer font-medium hover:bg-brand-surface transition-colors"
                >
                  <option value="Vegetarian">Pure Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Eggetarian">Eggetarian</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>

              {/* Smoking */}
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                  Smoking Habit
                </label>
                <select
                  value={tunerSmoking}
                  onChange={(e) => setTunerSmoking(e.target.value)}
                  className="bg-white border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer font-medium hover:bg-brand-surface transition-colors"
                >
                  <option value="Non-Smoker">Non-Smoker</option>
                  <option value="Occasional">Occasional</option>
                  <option value="Regular">Regular</option>
                </select>
              </div>

              {/* Drinking */}
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mb-1.5 flex items-center gap-1">
                  <Wine className="w-3.5 h-3.5 text-brand-gold" />
                  Drinking Habit
                </label>
                <select
                  value={tunerDrinking}
                  onChange={(e) => setTunerDrinking(e.target.value)}
                  className="bg-white border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer font-medium hover:bg-brand-surface transition-colors"
                >
                  <option value="Teetotaler">Teetotaler</option>
                  <option value="Occasional">Occasional</option>
                  <option value="Regular">Regular</option>
                </select>
              </div>

              {/* Core Values */}
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mb-1.5 flex items-center gap-1">
                  <HeartHandshake className="w-3.5 h-3.5 text-brand-gold" />
                  Core Philosophy
                </label>
                <select
                  value={tunerValue}
                  onChange={(e) => setTunerValue(e.target.value)}
                  className="bg-white border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer font-medium hover:bg-brand-surface transition-colors"
                >
                  <option value="Family-Oriented">Family-Oriented</option>
                  <option value="Career-Minded">Career-Minded</option>
                  <option value="Spiritual">Spiritual Alignment</option>
                  <option value="Traditional">Traditional Heritage</option>
                  <option value="Modern Progressive">Modern Progressive</option>
                </select>
              </div>

              {/* Hobbies */}
              <div className="flex flex-col">
                <label className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mb-1.5 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-brand-gold" />
                  Key Interest
                </label>
                <select
                  value={tunerHobby}
                  onChange={(e) => setTunerHobby(e.target.value)}
                  className="bg-white border border-brand-outline/15 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer font-medium hover:bg-brand-surface transition-colors"
                >
                  <option value="Classical Music">Classical Music</option>
                  <option value="Yoga">Yoga & Meditation</option>
                  <option value="Hiking">Hiking & Outdoor</option>
                  <option value="Reading">Literature & Arts</option>
                  <option value="Cooking">Traditional Cooking</option>
                  <option value="Travel">Heritage Travel</option>
                </select>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts Legend */}
          <div className="bg-[#f5f3ee]/60 border border-brand-outline/10 rounded-sm p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-brand-on-surface-variant font-medium">
            <div className="flex items-center gap-2">
              <span className="bg-brand-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-xs flex items-center gap-1 shrink-0">
                <Keyboard className="w-3 h-3" />
                SHORTCUTS
              </span>
              <p className="text-xs text-brand-on-surface-variant font-medium">Navigate the matches with your keyboard seamlessly.</p>
            </div>
            <div className="flex items-center gap-3.5 flex-wrap">
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-brand-outline/25 px-1.5 py-0.5 rounded-sm shadow-xs font-mono font-bold text-brand-primary text-[10px]">↑/↓</kbd>
                <span>Browse</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-brand-outline/25 px-1.5 py-0.5 rounded-sm shadow-xs font-mono font-bold text-brand-primary text-[10px]">Enter</kbd>
                <span>View Details</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-brand-outline/25 px-1.5 py-0.5 rounded-sm shadow-xs font-mono font-bold text-brand-primary text-[10px]">S</kbd>
                <span>Save</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-brand-outline/25 px-1.5 py-0.5 rounded-sm shadow-xs font-mono font-bold text-brand-primary text-[10px]">I</kbd>
                <span>Send Interest</span>
              </span>
            </div>
          </div>

          {/* 📊 Community Pulse Interactive Polls Section */}
          <CommunityPulse currentUserName={currentUserProfile?.name || "Siddharth Iyer"} />

      {/* Profile List Grid */}
      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${sortBy}-${ageRange}-${community}-${education}-${occupation}-${income}-${search}-${recommendedOnly}`}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="space-y-8"
          >
            {sortedAndFilteredProfiles.map((profile, index) => {
              const isSaved = savedProfileIds.includes(profile.id);
              const isInterested = interestedProfileIds.includes(profile.id);
              const isFocused = index === focusedIndex;
              const dynamicScore = getDynamicCompatibility(profile);
              const recommendationScore = getRecommendedScoreForProfile(profile);
              const compatibilityScore = recommendedOnly ? recommendationScore : dynamicScore.score;

              return (
                <motion.div
                  id={`profile-card-${profile.id}`}
                  key={profile.id}
                  layout
                  variants={cardVariants}
                  className={`bg-white border rounded-sm shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col md:flex-row group relative ${
                    isFocused
                      ? "border-brand-primary ring-2 ring-brand-primary/40 scale-[1.01] shadow-md bg-[#fcfaf5]"
                      : "border-brand-outline/10"
                  }`}
                >
                  {/* Heart pulsing animation overlay when interest is successfully sent */}
                  <AnimatePresence>
                    {pulsingProfileId === profile.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-20 pointer-events-none"
                      >
                        <motion.div
                          initial={{ scale: 0.3, opacity: 0 }}
                          animate={{ 
                            scale: [0.3, 1.2, 1.0, 1.15, 1.0],
                            opacity: [0, 1, 1, 1, 0],
                          }}
                          transition={{ 
                            duration: 1.4,
                            ease: "easeInOut",
                            times: [0, 0.25, 0.45, 0.7, 1.0]
                          }}
                          className="flex flex-col items-center gap-3"
                        >
                          <div className="bg-white/95 p-5 rounded-full shadow-2xl border border-brand-primary/10 flex items-center justify-center">
                            <Heart className="w-14 h-14 text-brand-primary fill-brand-primary animate-pulse" />
                          </div>
                          <span className="font-serif font-bold text-sm tracking-wide text-white drop-shadow-md bg-[#2c1d11]/90 px-3 py-1 rounded-sm border border-brand-outline/25">
                            Interest Request Sent!
                          </span>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                {/* Photo frame */}
                <div 
                  className="relative md:w-80 h-72 md:h-auto overflow-hidden shrink-0 cursor-pointer"
                  onClick={() => onSelectProfile(profile)}
                >
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Verified Identity Badge overlay */}
                  {profile.verified && (
                    <div className="absolute top-4 left-4 bg-[#065f46]/90 text-white backdrop-blur-sm px-3 py-1.5 rounded-sm flex items-center gap-1.5 shadow-md">
                      <Shield className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                      <span className="text-[9px] uppercase tracking-widest font-bold font-sans">
                        Verified Identity
                      </span>
                    </div>
                  )}
                  {/* Premium Tag Overlay */}
                  {profile.isPremium && (
                    <div className="absolute top-4 right-4 bg-brand-gold/90 text-brand-primary font-bold backdrop-blur-sm px-2.5 py-1 rounded-sm text-[9px] uppercase tracking-wider shadow-sm">
                      Elite Member
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 md:hidden text-white">
                    <p className="text-xs font-mono">{profile.activeStatus}</p>
                  </div>
                </div>

                {/* Profile Core Details */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-3">
                    {/* Name and Location Header */}
                    <div className="flex items-start justify-between">
                      <div 
                        className="space-y-1 cursor-pointer"
                        onClick={() => onSelectProfile(profile)}
                      >
                        <h4 className="font-serif text-2xl font-bold text-brand-primary hover:text-brand-primary-container transition-colors flex flex-wrap items-center gap-2">
                          {profile.name}
                          <span className="inline-flex items-center gap-1 bg-[#fcf9f2] text-brand-secondary border border-brand-gold/30 px-2 py-0.5 rounded-sm text-xs font-bold shadow-xs">
                            <Sparkles className="w-3.5 h-3.5 text-brand-gold fill-brand-gold shrink-0" />
                            <span>{compatibilityScore}% Match</span>
                          </span>
                          {recommendedOnly && (
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2 py-0.5 rounded-sm text-[10px] font-bold shadow-xs uppercase tracking-wider">
                              ★ Recommended Match
                            </span>
                          )}
                          {isFocused && (
                            <span className="bg-brand-primary text-white text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-sm animate-pulse shrink-0">
                              Active Focus
                            </span>
                          )}
                        </h4>
                        <p className="text-xs text-brand-on-surface-variant font-medium flex items-center gap-1.5 flex-wrap">
                          <span>{profile.age} Yrs</span>
                          <span>&bull;</span>
                          <span>{profile.height}</span>
                          <span>&bull;</span>
                          <span>{profile.education}</span>
                          <span>&bull;</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-brand-primary font-semibold bg-[#f0eee9] px-1.5 py-0.5 rounded-sm">
                            <Clock className="w-3 h-3 text-brand-primary" />
                            {getJoinDetails(profile.id).label}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-brand-on-surface-variant text-xs font-medium">
                        <MapPin className="w-3.5 h-3.5 text-brand-outline" />
                        <span>{profile.location}</span>
                      </div>
                    </div>

                    {/* Premium Tags row */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="bg-[#f0eee9] text-brand-primary px-3 py-1 rounded-sm text-xs font-medium">
                        {profile.community}
                      </span>
                      <span className="bg-[#f0eee9] text-brand-primary px-3 py-1 rounded-sm text-xs font-medium">
                        {profile.occupation}
                      </span>
                      <span className="bg-brand-surface text-brand-secondary px-3 py-1 rounded-sm text-xs font-medium border border-brand-gold/20">
                        {profile.lifestyle[0]}
                      </span>
                    </div>

                    {/* Snippet Bio */}
                    <p className="text-xs text-brand-on-surface-variant leading-relaxed line-clamp-3 italic pt-1">
                      "{profile.bio}"
                    </p>

                    {/* View Compatibility Breakdown Toggle */}
                    <button
                      onClick={() => setExpandedBreakdownId(expandedBreakdownId === profile.id ? null : profile.id)}
                      className="text-xs font-bold uppercase tracking-wider text-brand-gold hover:text-brand-primary transition-colors flex items-center gap-1.5 cursor-pointer py-1 mt-2 self-start"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold fill-brand-gold/20" />
                      <span>{expandedBreakdownId === profile.id ? "Hide Detailed Score" : "View Detailed Score"}</span>
                    </button>

                    {/* Expanded Dynamic Compatibility Breakdown */}
                    <AnimatePresence>
                      {expandedBreakdownId === profile.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="bg-[#fcfaf5] border border-brand-gold/20 rounded-sm p-4 mt-2 space-y-4 text-xs relative overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-lg pointer-events-none" />
                          
                          <div className="flex items-center justify-between border-b border-brand-outline/10 pb-2">
                            <h5 className="font-serif font-bold text-brand-primary flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                              Alignment Analysis
                            </h5>
                            <span className="text-[10px] uppercase font-bold text-brand-gold font-mono">
                              Total Match: {compatibilityScore}%
                            </span>
                          </div>

                          {/* Interactive Bars representing dynamic weightings */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {/* Lifestyle Sync */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-semibold text-brand-on-surface-variant">
                                <span className="uppercase">Lifestyle Synchronization</span>
                                <span>{dynamicScore.breakdown.lifestyle}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-[#eae8e3] rounded-full overflow-hidden shadow-inner">
                                <div 
                                  className="h-full bg-brand-gold rounded-full transition-all duration-700" 
                                  style={{ width: `${dynamicScore.breakdown.lifestyle}%` }}
                                />
                              </div>
                            </div>

                            {/* Heritage Alignment */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-semibold text-brand-on-surface-variant">
                                <span className="uppercase">Cultural & Value Accord</span>
                                <span>{dynamicScore.breakdown.cultural}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-[#eae8e3] rounded-full overflow-hidden shadow-inner">
                                <div 
                                  className="h-full bg-brand-primary rounded-full transition-all duration-700" 
                                  style={{ width: `${dynamicScore.breakdown.cultural}%` }}
                                />
                              </div>
                            </div>

                            {/* Career Symmetry */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-semibold text-brand-on-surface-variant">
                                <span className="uppercase">Academic & Professional Match</span>
                                <span>{dynamicScore.breakdown.career}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-[#eae8e3] rounded-full overflow-hidden shadow-inner">
                                <div 
                                  className="h-full bg-brand-secondary rounded-full transition-all duration-700" 
                                  style={{ width: `${dynamicScore.breakdown.career}%` }}
                                />
                              </div>
                            </div>

                            {/* Interests Overlap */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-semibold text-brand-on-surface-variant">
                                <span className="uppercase">Interests & Hobbies Synergy</span>
                                <span>{dynamicScore.breakdown.interests}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-[#eae8e3] rounded-full overflow-hidden shadow-inner">
                                <div 
                                  className="h-full bg-emerald-600 rounded-full transition-all duration-700" 
                                  style={{ width: `${dynamicScore.breakdown.interests}%` }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Match Details Highlights Bullet points */}
                          <div className="space-y-1.5 border-t border-brand-outline/5 pt-3">
                            <h6 className="text-[10px] uppercase font-bold text-brand-primary tracking-wider mb-1">Alignment Highlights</h6>
                            <div className="grid grid-cols-1 gap-1.5">
                              {dynamicScore.highlights.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-1.5 text-xs text-brand-on-surface-variant">
                                  <span className="text-brand-emerald shrink-0">✓</span>
                                  <span className="font-light italic leading-relaxed">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Custom Auto-Generated Opening greeting */}
                          <div className="bg-[#FAF8F5] border border-brand-gold/15 p-3 rounded-sm mt-1">
                            <span className="text-[9px] uppercase tracking-wider text-brand-gold font-bold block mb-1">
                              Recommended Match Opening Greeting
                            </span>
                            <p className="text-[11px] text-brand-primary italic font-serif leading-relaxed">
                              {recommendedOnly 
                                ? `"Namaste ${profile.name}, I was recommended your profile due to our high compatibility and shared focus on ${tunerValue} principles, a ${tunerDiet} lifestyle, and our mutual appreciation for ${tunerHobby}. I would love to connect and introduce our families."`
                                : `"Namaste ${profile.name}, I noticed we share highly compatible values, especially our focus on a ${tunerDiet} lifestyle and interests like ${tunerHobby}. I would love to connect and learn more about your family background."`}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-brand-outline/5">
                    <button
                      onClick={() => onSendInterest(profile.id)}
                      className={`flex-grow py-3 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-2 ${
                        isInterested
                          ? "bg-brand-emerald text-white shadow-inner"
                          : "bg-brand-primary hover:bg-brand-primary-container text-white shadow-sm hover:shadow"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isInterested ? "fill-white" : ""}`} />
                      {isInterested ? "Interest Sent" : "Send Interest"}
                    </button>
                    <button
                      onClick={() => onSaveProfile(profile.id)}
                      className={`px-4 py-3 border rounded-sm text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                        isSaved
                          ? "bg-[#f5f3ee] border-brand-primary text-brand-primary"
                          : "border-brand-outline/30 text-brand-on-surface-variant hover:bg-brand-surface"
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-brand-primary text-brand-primary" : ""}`} />
                      <span>{isSaved ? "Saved" : "Save"}</span>
                    </button>
                  </div>
                </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-16 bg-white border border-brand-outline/10 rounded-sm p-8">
            <Users className="w-12 h-12 text-brand-outline mx-auto opacity-40 mb-3" />
            <h4 className="font-serif text-lg font-bold text-brand-primary mb-1">No Matching Profiles</h4>
            <p className="text-xs text-brand-on-surface-variant max-w-sm mx-auto leading-relaxed">
              We couldn't find profiles with those precise filters. Try adjusting your parameters or clear current search.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm cursor-pointer"
            >
              Show All Profiles
            </button>
          </div>
        )}
      </div>
      </div>
      </div>

      {/* Quick Match Modal popup */}
      <AnimatePresence>
        {showQuickMatchModal && (
          <div className="fixed inset-0 flex items-center justify-center z-55 p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isQuickMatching) setShowQuickMatchModal(false);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#fcfaf5] border border-brand-outline/25 rounded-sm shadow-2xl max-w-2xl w-full overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#2c1d11] to-brand-primary p-5 text-white flex items-center justify-between border-b border-brand-outline/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-brand-gold fill-brand-gold/15" />
                  <h3 className="font-serif text-base font-bold text-brand-gold">Gemini Matchmaker Recommendation</h3>
                </div>
                {!isQuickMatching && (
                  <button
                    onClick={() => setShowQuickMatchModal(false)}
                    className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Content area */}
              <div className="p-6 overflow-y-auto flex-grow space-y-6">
                {isQuickMatching ? (
                  /* Loading State */
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                    <div className="relative flex items-center justify-center">
                      <div className="w-20 h-20 border-4 border-brand-gold/20 border-t-brand-gold rounded-full animate-spin"></div>
                      <Sparkles className="w-8 h-8 text-brand-gold fill-brand-gold/10 absolute animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-base font-bold text-brand-primary animate-pulse">Consulting Matchmaker Agent</h4>
                      <p className="text-xs text-brand-on-surface-variant font-mono h-4">{quickMatchStage}</p>
                    </div>
                    <p className="text-[11px] text-brand-on-surface-variant/70 italic max-w-xs leading-relaxed">
                      Gemini is reviewing communities, lifestyles, and shared professional achievements to suggest your ultimate counterpart...
                    </p>
                  </div>
                ) : quickMatchResult ? (
                  /* Loaded state */
                  (() => {
                    const matchedProfile = profiles.find(p => p.id === quickMatchResult.matchedProfileId) || profiles[0];
                    const isSaved = savedProfileIds.includes(matchedProfile.id);
                    const isInterested = interestedProfileIds.includes(matchedProfile.id);

                    return (
                      <div className="space-y-6">
                        {/* Match Hero Header Card */}
                        <div className="bg-white border border-brand-outline/10 rounded-sm p-4 flex flex-col md:flex-row gap-4 items-center md:items-start shadow-sm">
                          {/* Photo with match badge */}
                          <div className="relative shrink-0 w-28 h-28 rounded-sm overflow-hidden border border-brand-outline/15">
                            <img
                              src={matchedProfile.photo}
                              alt={matchedProfile.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-1.5 left-1.5 bg-brand-primary text-brand-gold text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm">
                              {quickMatchResult.score}% Match
                            </div>
                          </div>

                          {/* Fast info */}
                          <div className="text-center md:text-left space-y-1.5 flex-grow">
                            <div className="flex flex-col md:flex-row md:items-center gap-1.5 justify-center md:justify-start">
                              <h4 className="font-serif text-lg font-bold text-brand-primary flex items-center gap-1.5 justify-center md:justify-start">
                                {matchedProfile.name}
                                {matchedProfile.verified && (
                                  <CheckCircle className="w-4 h-4 text-brand-emerald fill-brand-emerald/10" />
                                )}
                              </h4>
                              {matchedProfile.isPremium && (
                                <span className="inline-block bg-brand-gold/15 text-brand-primary border border-brand-gold/30 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm shrink-0 self-center md:self-auto">
                                  Premium Partner
                                </span>
                              )}
                            </div>
                            
                            <p className="text-xs text-brand-on-surface font-semibold">
                              {matchedProfile.age} yrs • {matchedProfile.height} • {matchedProfile.community} • {matchedProfile.location}
                            </p>
                            <p className="text-xs text-brand-on-surface-variant font-medium">
                              {matchedProfile.occupation} • {matchedProfile.education}
                            </p>
                          </div>
                        </div>

                        {/* Match Reason Text */}
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold text-brand-primary uppercase tracking-wider">Matchmaker's Analysis</h5>
                          <p className="text-xs text-brand-on-surface-variant leading-relaxed bg-white border border-brand-outline/10 p-4 rounded-sm shadow-inner italic">
                            "{quickMatchResult.matchReason}"
                          </p>
                        </div>

                        {/* Key Strengths Grid */}
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold text-brand-primary uppercase tracking-wider">Heritage & Value Alignment</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {quickMatchResult.keyStrengths.map((strength, idx) => (
                              <div key={idx} className="flex items-center gap-2 bg-brand-primary/5 border border-brand-primary/10 px-3 py-2 rounded-sm">
                                <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                                <span className="text-xs font-semibold text-brand-primary">{strength}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Icebreaker */}
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold text-brand-primary uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-brand-gold fill-brand-gold/10" />
                            AI Recommended First Step
                          </h5>
                          <div className="bg-brand-surface border border-brand-primary/10 rounded-sm p-4 relative space-y-3">
                            <p className="text-xs text-brand-on-surface leading-relaxed pr-8 font-serif italic font-medium">
                              "{quickMatchResult.suggestedFirstStep}"
                            </p>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(quickMatchResult.suggestedFirstStep);
                                const btn = document.getElementById("copy-btn");
                                if (btn) {
                                  btn.innerText = "Copied to clipboard!";
                                  setTimeout(() => {
                                    btn.innerText = "Copy Icebreaker Message";
                                  }, 2000);
                                }
                              }}
                              id="copy-btn"
                              className="cursor-pointer text-[10px] uppercase tracking-wider font-bold text-brand-primary hover:text-brand-primary-container flex items-center gap-1 font-semibold"
                            >
                              Copy Icebreaker Message
                            </button>
                          </div>
                        </div>

                        {/* Modal Action Footer buttons */}
                        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-brand-outline/10">
                          <button
                            onClick={() => {
                              setShowQuickMatchModal(false);
                              onSelectProfile(matchedProfile);
                            }}
                            className="cursor-pointer flex-1 bg-brand-primary hover:bg-brand-primary-container text-white py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm text-center transition-all shadow-sm"
                          >
                            View Full Profile
                          </button>
                          <button
                            onClick={() => onSendInterest(matchedProfile.id)}
                            disabled={isInterested}
                            className={`cursor-pointer flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm text-center transition-all flex items-center justify-center gap-2 border shadow-sm ${
                              isInterested
                                ? "bg-brand-surface text-brand-on-surface-variant border-brand-outline/15 cursor-not-allowed"
                                : "bg-white hover:bg-brand-surface text-brand-primary border-brand-primary"
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isInterested ? "fill-brand-emerald text-brand-emerald" : ""}`} />
                            <span>{isInterested ? "Request Sent" : "Connect Instantly"}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <p className="text-xs text-center text-brand-on-surface-variant">Something went wrong. Please try again.</p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
