import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Users, ShieldAlert, CheckCircle, Sparkles, Heart, Bookmark, MessageSquare, Loader2, Copy, Check, RefreshCw, Volume2, VolumeX, Play, Pause, Square, ShieldCheck, Info, X, Compass, GitBranch, Award, BookOpen, HeartHandshake, Video, Mic, Upload, Film, Trash2, Music } from "lucide-react";
import { Profile } from "../types";

export interface MigrationMarker {
  id: string;
  city: string;
  coordinates: { x: number; y: number };
  era: string;
  title: string;
  description: string;
  media?: {
    type: "audio" | "video";
    url: string;
    title: string;
    duration: string;
  };
}
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

interface ProfileDetailsProps {
  profile: Profile;
  onBack: () => void;
  onSendInterest: (profileId: string) => void;
  onSaveProfile: (profileId: string) => void;
  onStartChat: (profile: Profile) => void;
  savedProfileIds: string[];
  interestedProfileIds: string[];
  pulsingProfileId?: string | null;
}

export default function ProfileDetails({
  profile,
  onBack,
  onSendInterest,
  onSaveProfile,
  onStartChat,
  savedProfileIds,
  interestedProfileIds,
  pulsingProfileId
}: ProfileDetailsProps) {
  const [calculating, setCalculating] = useState(false);
  const [compatibility, setCompatibility] = useState<{
    score: number;
    analysis: string;
    keyMatches: string[];
    icebreakers: string[];
  } | null>(null);

  const [draftTone, setDraftTone] = useState<"TRADITIONAL" | "PROFESSIONAL" | "CASUAL">("TRADITIONAL");
  const [drafting, setDrafting] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState<{
    draft: string;
    tips: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [showTrustScore, setShowTrustScore] = useState(false);

  // Heritage & Family Background View States
  const [heritageView, setHeritageView] = useState<"tree" | "timeline" | "storyboard">("tree");
  const [selectedHeritageNode, setSelectedHeritageNode] = useState<"roots" | "trunk" | "branches" | "legacy">("trunk");

  // Family Heritage Storyboard States
  const [profileMarkers, setProfileMarkers] = useState<MigrationMarker[]>([]);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

  // Media Player States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(120);

  // Upload/Attach States
  const [showAttachForm, setShowAttachForm] = useState(false);
  const [newClipTitle, setNewClipTitle] = useState("");
  const [newClipType, setNewClipType] = useState<"audio" | "video">("audio");
  const [isSimulatingUpload, setIsSimulatingUpload] = useState(false);
  const [isSimulatingRecord, setIsSimulatingRecord] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [attachError, setAttachError] = useState("");
  const [localToast, setLocalToast] = useState<string | null>(null);

  // Time Formatter helper
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Setup migration markers when profile changes
  useEffect(() => {
    const isBrahmin = (profile.community || "").toLowerCase().includes("brahmin");
    const isJat = (profile.community || "").toLowerCase().includes("jat");
    const isKhatri = (profile.community || "").toLowerCase().includes("khatri");

    let markers: MigrationMarker[] = [];

    if (isBrahmin) {
      markers = [
        {
          id: "m1",
          city: "Varanasi, UP",
          coordinates: { x: 55, y: 44 },
          era: "Ancestral Origins (Pre-1950)",
          title: "Sanskrit Scholarly Base",
          description: "Generations of Sanskrit educators and spiritual guides serving in Varanasi. Preserved ancient oral scriptures and classical rituals.",
          media: {
            type: "audio",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
            title: "Traditional Vedic Chant Recitations",
            duration: "1:45"
          }
        },
        {
          id: "m2",
          city: "Delhi NCR",
          coordinates: { x: 42, y: 32 },
          era: "Establishment Era (1978)",
          title: "Educational Resettlement",
          description: "Shifted to Delhi NCR to build administrative careers. Established a multi-generational family estate and community library trust.",
          media: {
            type: "video",
            url: "https://assets.mixkit.co/videos/preview/mixkit-holding-hands-and-walking-in-a-park-42416-large.mp4",
            title: "Traditional Family Sangeet & Puja",
            duration: "2:10"
          }
        },
        {
          id: "m3",
          city: "Mumbai, MH",
          coordinates: { x: 30, y: 65 },
          era: "Modern Era (2012)",
          title: "Current Financial Hub Base",
          description: "The current generational home. Deeply focused on balancing high global corporate exposure with timeless values, classical arts, and music.",
          media: undefined
        }
      ];
    } else if (isJat) {
      markers = [
        {
          id: "m1",
          city: "Rohtak, HR",
          coordinates: { x: 39, y: 28 },
          era: "Ancestral Origins (Pre-1960)",
          title: "Estates & Agrarian Legacy",
          description: "Centuries-long management of local farmlands and defense postings in Rohtak, Haryana. Famed for simple, highly disciplined living.",
          media: {
            type: "audio",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
            title: "Traditional Haryanvi Folk Chorus",
            duration: "2:24"
          }
        },
        {
          id: "m2",
          city: "Delhi NCR",
          coordinates: { x: 42, y: 32 },
          era: "Development Era (1985)",
          title: "Civil & Defense HQ",
          description: "Relocating to the capital to take up active defense commissions and administrative postings. Built the family's main foundation.",
          media: {
            type: "video",
            url: "https://assets.mixkit.co/videos/preview/mixkit-family-having-fun-at-home-with-balloons-42340-large.mp4",
            title: "Defense Honors Ceremony Reel",
            duration: "1:52"
          }
        }
      ];
    } else if (isKhatri) {
      markers = [
        {
          id: "m1",
          city: "Rawalpindi",
          coordinates: { x: 26, y: 15 },
          era: "Ancestral Origins (Pre-1947)",
          title: "Saraswat Enterprise Foundation",
          description: "Illustrious roots of enterprising excellence in undivided Punjab. Acclaimed for bold educational pursuits and strong kinship bonds.",
          media: {
            type: "audio",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
            title: "Partition Resettlement Memories",
            duration: "3:40"
          }
        },
        {
          id: "m2",
          city: "Amritsar, PB",
          coordinates: { x: 34, y: 24 },
          era: "Rebuilding Era (1948)",
          title: "Punjab Civic Re-establishment",
          description: "Settled in Amritsar to build educational honors and trade houses. Maintained high scholastic standing and temple service rituals.",
          media: {
            type: "video",
            url: "https://assets.mixkit.co/videos/preview/mixkit-happy-family-together-smiling-at-the-camera-42352-large.mp4",
            title: "Amritsar Golden Temple Seva Log",
            duration: "2:15"
          }
        },
        {
          id: "m3",
          city: "Bengaluru, KA",
          coordinates: { x: 42, y: 84 },
          era: "Modern Era (2015)",
          title: "Global Tech & Business Era",
          description: "Branching into South India's startup ecosystem. Siddharth leads technology teams while ensuring regular family visits to Northern roots.",
          media: undefined
        }
      ];
    } else {
      markers = [
        {
          id: "m1",
          city: "Amritsar, Punjab",
          coordinates: { x: 34, y: 24 },
          era: "Ancestral Origins (Pre-1965)",
          title: "Agrarian Foundations",
          description: "Strong agricultural lineage of agricultural and professional advocates based out of Punjab.",
          media: {
            type: "audio",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
            title: "Heritage Baisakhi Folk Memories",
            duration: "2:50"
          }
        },
        {
          id: "m2",
          city: "Delhi NCR",
          coordinates: { x: 42, y: 32 },
          era: "Modern Era (1994)",
          title: "Urban Expansion Base",
          description: "The family shifted to Delhi to focus on civil services and modern corporate pursuits.",
          media: {
            type: "video",
            url: "https://assets.mixkit.co/videos/preview/mixkit-holding-hands-and-walking-in-a-park-42416-large.mp4",
            title: "Family Legacy Documentary Vlog",
            duration: "3:40"
          }
        }
      ];
    }

    setProfileMarkers(markers);
    setSelectedMarkerId(markers[0]?.id || null);
    setIsPlaying(false);
    setPlaybackTime(0);
    setShowAttachForm(false);
    setNewClipTitle("");
    setAttachError("");
  }, [profile.id]);

  // Audio/Video simulated player tick
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setPlaybackTime((prev) => {
          const marker = profileMarkers.find((m) => m.id === selectedMarkerId);
          if (!marker || !marker.media) {
            setIsPlaying(false);
            return 0;
          }
          const parts = marker.media.duration.split(":");
          const totalSecs = parseInt(parts[0], 10) * 60 + parseInt(parts[1] || "0", 10);
          setPlaybackDuration(totalSecs);

          if (prev >= totalSecs) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, selectedMarkerId, profileMarkers]);

  // Recording simulate tick
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulatingRecord) {
      timer = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isSimulatingRecord]);

  // Drag and Drop Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setNewClipTitle(file.name.split(".")[0]);
      setNewClipType(file.type.includes("video") ? "video" : "audio");
      triggerLocalToast(`Staged file: ${file.name}`);
    }
  };

  // Toast trigger
  const triggerLocalToast = (msg: string) => {
    setLocalToast(msg);
    setTimeout(() => setLocalToast(null), 4000);
  };

  // Publish attached media
  const handleAttachMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClipTitle.trim()) {
      setAttachError("Please enter a title for your heritage story.");
      return;
    }

    setIsSimulatingUpload(true);
    setAttachError("");

    setTimeout(() => {
      setProfileMarkers((prev) =>
        prev.map((m) => {
          if (m.id === selectedMarkerId) {
            return {
              ...m,
              media: {
                type: newClipType,
                url: newClipType === "video"
                  ? "https://assets.mixkit.co/videos/preview/mixkit-happy-family-together-smiling-at-the-camera-42352-large.mp4"
                  : "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                title: newClipTitle,
                duration: newClipType === "video" ? "2:40" : "1:45"
              }
            };
          }
          return m;
        })
      );

      setIsSimulatingUpload(false);
      setShowAttachForm(false);
      setNewClipTitle("");
      
      // confetti
      if (typeof window !== "undefined") {
        confetti({
          particleCount: 60,
          spread: 50,
          origin: { y: 0.85 }
        });
      }

      triggerLocalToast(`Published "${newClipTitle}" story successfully!`);
    }, 1500);
  };

  // Dynamic Heritage Details mapped to Profile traits
  const heritageData = React.useMemo(() => {
    const isBrahmin = (profile.community || "").toLowerCase().includes("brahmin");
    const isJat = (profile.community || "").toLowerCase().includes("jat");
    const isKhatri = (profile.community || "").toLowerCase().includes("khatri");

    let ancestralTown = "Amritsar, Punjab";
    let gotraLineage = "Sodhi Clan";
    let communityRole = "Generations of respected community advocates & agrarian leaders";
    let traditionalFeast = "Joint Baisakhi & Lohri festive celebrations with the entire clan";
    let devotionalCustom = "Morning Japji Sahib recitation & volunteering at Gurdwara langars";
    let dietaryCustom = "Traditional rich North Indian vegetarian cuisine & organic farm heritage";
    let rootsDescription = "The family traces their historical roots back to prominent agrarian and professional lineages of North India. Known for high ethical standing, deep respect for elders, and robust community kinship bonds.";

    if (isBrahmin) {
      ancestralTown = "Varanasi region, Uttar Pradesh";
      gotraLineage = "Kashyap Gotra";
      communityRole = "Generations of respected educators, sanskrit scholars & civil advisors";
      traditionalFeast = "Auspicious Ganga Dussehra puja & grand Diwali gathering of extended family";
      devotionalCustom = "Daily morning Sandhyavandanam prayers & lamps lit at the domestic shrine";
      dietaryCustom = "Strict pure Sattvik vegetarian diet with a preservation of ancestral spices";
      rootsDescription = "Hailing from sacred, high-pedigree spiritual and scholastic lineages of Uttar Pradesh. Highly respected for preserving classical values, sacred oral traditions, and philanthropic contributions.";
    } else if (isJat) {
      ancestralTown = "Rohtak district, Haryana";
      gotraLineage = "Sheoran Clan";
      communityRole = "A legacy of serving in defense services and managing ancestral estates";
      traditionalFeast = "Traditional annual community harvest prayers and family unity feasts";
      devotionalCustom = "Morning yoga & offering prayers for community wellbeing and health";
      dietaryCustom = "Wholesome, high-protein traditional vegetarian diet with home-churned butter";
      rootsDescription = "Deeply rooted in the proud, courageous, and disciplined farming & defense lineages of Haryana. Acclaimed for simple living, high moral code, and unflinching support for extended kin.";
    } else if (isKhatri) {
      ancestralTown = "Rawalpindi / Lahore heritage";
      gotraLineage = "Kapoor Clan (Saraswat lineage)";
      communityRole = "A family of distinguished entrepreneurs, industrialists, and civil servants";
      traditionalFeast = "Grand Lohri gatherings & hereditary ancestral community assemblies";
      devotionalCustom = "Morning mindfulness, Hanuman Chalisa recitations, and seasonal charities";
      dietaryCustom = "Rich Punjabi heritage meals with traditional sweets cooked on wooden embers";
      rootsDescription = "An illustrious lineage originating from highly enterprising, scholarly, and professional Khatri backgrounds. Famous for their modern progressive spirit harmoniously balanced with deep ancestral values.";
    }

    return {
      roots: {
        title: "Ancestral Roots",
        subtitle: "Ancestral Origins & Lineage",
        icon: <Compass className="w-4 h-4" />,
        badge: "Native Grounding",
        description: rootsDescription,
        details: [
          { label: "Ancestral Hometown", value: ancestralTown },
          { label: "Heritage Lineage", value: gotraLineage },
          { label: "Community Status", value: communityRole }
        ]
      },
      trunk: {
        title: "Core Value Pillars",
        subtitle: "Inherited Values",
        icon: <BookOpen className="w-4 h-4" />,
        badge: "Unflinching Integrity",
        description: "Intellectual depth, moral honesty, and deep-seated humility define the family's core character. Achievements are grounded in high scholastic pursuits, absolute transparency in professional ventures, and deep-rooted respect for parental advice.",
        details: [
          { label: "Primary Pillar", value: "Respect for Parental Guidance & Mutual Consent" },
          { label: "Intellectual Focus", value: "Generational pursuit of advanced degrees and honest labor" },
          { label: "Behavioral Code", value: "Absolute humility, modesty in speech, and civic responsibility" }
        ]
      },
      branches: {
        title: "Traditional Practices",
        subtitle: "Festivals & Household Customs",
        icon: <HeartHandshake className="w-4 h-4" />,
        badge: "Cultural Continuity",
        description: "The family strongly believes in cultural preservation as a source of peace. Traditional daily customs, classical values, and joint celebration of regional festivals serve as milestones to keep the family connected across generations.",
        details: [
          { label: "Key Milestone Fest", value: traditionalFeast },
          { label: "Household Custom", value: devotionalCustom },
          { label: "Heritage Gastronomy", value: dietaryCustom }
        ]
      },
      legacy: {
        title: "Future Legacy",
        subtitle: "Generational Aspirations",
        icon: <Award className="w-4 h-4" />,
        badge: "Progressive Harmony",
        description: "Pioneering the future while keeping the ancestral torch shining. The family encourages the younger generation to embrace global progressive careers in technology, healthcare, and research, but always wrapped in traditional humility.",
        details: [
          { label: "Generational Vision", value: "Balancing high global exposure with timeless character" },
          { label: "Next-Gen Mandate", value: "Nurturing children who respect ancient heritage & scientific pursuit" },
          { label: "Charitable Outreach", value: "Running educational sponsorships and girl-child welfare funds" }
        ]
      },
      milestones: [
        {
          year: "1965",
          title: "Ancestral Foundation Established",
          desc: "Grandparents shifted to their main urban estate, founding a local heritage trust and establishing a free medical check-up unit for community members."
        },
        {
          year: "1994",
          title: "Generational Expansion",
          desc: "Parents built the main current family home and graduated as gold-medalists, cementing a family tradition of top-tier academic rankings."
        },
        {
          year: "2016",
          title: "Continuous Educational Milestones",
          desc: "Celebrated three consecutive generations of graduating from premier national or international universities with supreme honors."
        },
        {
          year: "Present",
          title: "Legacy Preservation Activism",
          desc: "Active patrons of classical art forms, organizing annual community service camps, and offering student heritage scholarships."
        }
      ]
    };
  }, [profile]);

  // Text-to-Speech (Listen to Bio)
  const [ttsState, setTtsState] = useState<"stopped" | "playing" | "paused">("stopped");
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        // Try to select an Indian-English (en-IN) voice or polite English voice
        const inVoice = availableVoices.find(v => v.lang.includes("en-IN") || v.lang.toLowerCase().includes("in"));
        const enVoice = inVoice || availableVoices.find(v => v.lang.toLowerCase().includes("en")) || availableVoices[0];
        if (enVoice) {
          setSelectedVoice(enVoice);
        }
      };
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }

    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Clean up speech when target profile changes
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setTtsState("stopped");
    }
  }, [profile.id]);

  const handleSpeakBio = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (ttsState === "playing") {
      window.speechSynthesis.pause();
      setTtsState("paused");
    } else if (ttsState === "paused") {
      window.speechSynthesis.resume();
      setTtsState("playing");
    } else {
      window.speechSynthesis.cancel();
      const utteranceText = `Introducing ${profile.name}. ${profile.age} years old from ${profile.location}. Here is ${profile.name}'s bio: ${profile.bio}`;
      const utterance = new SpeechSynthesisUtterance(utteranceText);
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.rate = 0.92; // Polite, warm cadence

      utterance.onend = () => {
        setTtsState("stopped");
      };
      utterance.onerror = () => {
        setTtsState("stopped");
      };

      window.speechSynthesis.speak(utterance);
      setTtsState("playing");
    }
  };

  const handleStopSpeak = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setTtsState("stopped");
    }
  };

  const isSaved = savedProfileIds.includes(profile.id);
  const isInterested = interestedProfileIds.includes(profile.id);

  // Helper to calculate score breakdown components dynamically for transparency
  const getScoreBreakdown = (scoreValue: number) => {
    // 1. Lifestyle Match calculation
    let lifestyleScore = 15; // base
    const userLifestyle = ["Vegetarian", "Non-Smoker", "Early Riser"];
    const targetLifestyle = profile.lifestyle || [];
    const overlap = userLifestyle.filter((val) =>
      targetLifestyle.some((tVal) => tVal.toLowerCase().trim() === val.toLowerCase().trim())
    );
    lifestyleScore += Math.min(25, overlap.length * 10);
    
    const userHobbies = ["Classical Music", "Yoga", "Hiking"];
    const targetHobbies = profile.hobbies || [];
    const hobbyOverlap = userHobbies.filter((h) =>
      targetHobbies.some((th) => th.toLowerCase().trim() === h.toLowerCase().trim())
    );
    lifestyleScore += Math.min(6, hobbyOverlap.length * 3);

    // 2. Education Match calculation
    let educationScore = 15;
    const userEdu = "b.tech & mba";
    const targetEdu = (profile.education || "").toLowerCase();
    if (userEdu === targetEdu) {
      educationScore = 30;
    } else {
      const eduKeywords = ["b.tech", "mba", "m.tech", "b.e", "m.s", "bba", "ph.d", "b.sc", "m.sc", "b.com", "m.com", "mbbs", "md", "ca", "law", "design", "master", "bachelor"];
      const matched = eduKeywords.filter(kw => userEdu.includes(kw) && targetEdu.includes(kw));
      if (matched.length > 0) {
        educationScore = 26;
      } else if (
        targetEdu.includes("master") || targetEdu.includes("mba") || targetEdu.includes("tech")
      ) {
        educationScore = 25;
      } else {
        educationScore = 18;
      }
    }

    // 3. Community Match calculation
    let communityScore = 15;
    const userComm = "brahmin";
    const targetComm = (profile.community || "").toLowerCase();
    if (userComm === targetComm) {
      communityScore = 30;
    } else {
      communityScore = 22;
    }

    const rawSum = lifestyleScore + educationScore + communityScore;
    const scaleFactor = scoreValue / rawSum;

    const finalLifestyle = Math.max(15, Math.round(lifestyleScore * scaleFactor));
    const finalEducation = Math.max(15, Math.round(educationScore * scaleFactor));
    const finalCommunity = Math.max(15, scoreValue - finalLifestyle - finalEducation);

    return {
      lifestyle: finalLifestyle,
      education: finalEducation,
      community: finalCommunity,
      total: scoreValue
    };
  };

  const handleCalculateCompatibility = async () => {
    setCalculating(true);
    // Use our own user profile for comparison
    const mockUserProfile = {
      name: "Siddharth Iyer",
      age: 29,
      community: "Brahmin",
      religion: "Hindu",
      education: "B.Tech & MBA",
      occupation: "Software Director",
      lifestyle: ["Vegetarian", "Non-Smoker", "Early Riser"],
      hobbies: ["Classical Music", "Yoga", "Hiking"],
      bio: "Progressive professional with deep respect for Indian classical arts and values. Family-minded and focused on balanced growth."
    };

    try {
      const res = await fetch("/api/compatibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userProfile: mockUserProfile,
          targetProfile: profile
        })
      });
      const data = await res.json();
      setCompatibility(data);
    } catch (err) {
      console.error(err);
    } finally {
      setCalculating(false);
    }
  };

  const handleGenerateDraft = async () => {
    setDrafting(true);
    setCopied(false);
    const mockUserProfile = {
      name: "Siddharth Iyer",
      age: 29,
      community: "Brahmin",
      religion: "Hindu",
      education: "B.Tech & MBA",
      occupation: "Software Director",
      lifestyle: ["Vegetarian", "Non-Smoker", "Early Riser"],
      hobbies: ["Classical Music", "Yoga", "Hiking"],
      bio: "Progressive professional with deep respect for Indian classical arts and values. Family-minded and focused on balanced growth."
    };

    try {
      const res = await fetch("/api/intro-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userProfile: mockUserProfile,
          targetProfile: profile,
          tone: draftTone
        })
      });
      const data = await res.json();
      setGeneratedDraft(data);
    } catch (err) {
      console.error(err);
    } finally {
      setDrafting(false);
    }
  };

  const handleCopyDraft = () => {
    if (!generatedDraft) return;
    navigator.clipboard.writeText(generatedDraft.draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="profile-details-view" className="max-w-4xl mx-auto px-4 py-6 pb-24 font-sans">
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-brand-primary hover:text-brand-primary-container font-semibold uppercase tracking-wider mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to search results
      </button>

      {/* Main Profile Showcase */}
      <div className="bg-white border border-brand-outline/15 rounded-sm shadow-sm overflow-hidden mb-8">
        
        {/* Visual Header Block */}
        <div className="relative h-96 bg-brand-surface-container overflow-hidden">
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          {/* Heart pulsing animation overlay */}
          <AnimatePresence>
            {pulsingProfileId === profile.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-20 pointer-events-none"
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
                  <span className="font-serif font-bold text-sm tracking-wide text-white drop-shadow-md bg-[#2c1d11]/95 px-3.5 py-1 rounded-sm border border-brand-outline/25">
                    Interest Request Sent!
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Key details overlay */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide">
                {profile.name}
              </h2>
              {profile.verified && (
                <div className="bg-brand-emerald text-white px-2.5 py-1 rounded-sm flex items-center gap-1 shadow">
                  <CheckCircle className="w-3 h-3 fill-white text-brand-emerald" />
                  <span className="text-[9px] uppercase tracking-wider font-bold">Verified Match</span>
                </div>
              )}
            </div>
            
            <p className="text-sm text-white/90 font-medium">
              {profile.age} Yrs &bull; {profile.height} &bull; {profile.occupation} &bull; {profile.location}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-2 h-2 bg-brand-emerald rounded-full animate-pulse"></span>
              <span className="text-xs text-brand-emerald font-mono font-medium">{profile.activeStatus}</span>
            </div>
          </div>
        </div>

        {/* Content Tabs area */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Core Info */}
          <div className="md:col-span-8 space-y-8">
            
            {/* Bio with Text-to-Speech Voice-Over */}
            <div className="bg-[#FAF8F5] border border-brand-outline/15 rounded-sm p-6 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between gap-4 border-b border-brand-outline/10 pb-3">
                <h3 className="font-serif text-lg font-bold text-brand-primary">
                  Personal Bio
                </h3>
                
                {/* Audio voice-over controls */}
                <div className="flex items-center gap-2">
                  {ttsState !== "stopped" && (
                    <button
                      onClick={handleStopSpeak}
                      className="p-2 text-brand-primary hover:text-brand-on-surface bg-white hover:bg-brand-surface border border-brand-outline/10 rounded-sm text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all"
                      title="Stop audio"
                    >
                      <Square className="w-3 h-3 fill-current text-brand-primary" />
                    </button>
                  )}
                  
                  <button
                    onClick={handleSpeakBio}
                    className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer border ${
                      ttsState === "playing"
                        ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                        : ttsState === "paused"
                        ? "bg-brand-gold/15 text-brand-primary border-brand-gold/30 hover:bg-brand-gold/25"
                        : "bg-white hover:bg-brand-surface text-brand-primary border-brand-outline/15"
                    }`}
                  >
                    {ttsState === "playing" ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                        <span>Playing</span>
                      </>
                    ) : ttsState === "paused" ? (
                      <>
                        <Play className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                        <span>Resume</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-brand-gold" />
                        <span>Listen to Profile</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="relative">
                <p className="text-sm text-brand-on-surface-variant leading-relaxed font-light italic">
                  "{profile.bio}"
                </p>

                {/* Animated soundwave visualizer when speaking */}
                {ttsState === "playing" && (
                  <div className="absolute -bottom-1 right-0 flex items-end gap-0.5 h-3.5">
                    <span className="w-0.5 bg-brand-gold rounded-full animate-[bounce_0.8s_infinite_100ms]" style={{ height: "40%" }} />
                    <span className="w-0.5 bg-brand-gold rounded-full animate-[bounce_0.8s_infinite_300ms]" style={{ height: "100%" }} />
                    <span className="w-0.5 bg-brand-gold rounded-full animate-[bounce_0.8s_infinite_200ms]" style={{ height: "65%" }} />
                    <span className="w-0.5 bg-brand-gold rounded-full animate-[bounce_0.8s_infinite_400ms]" style={{ height: "80%" }} />
                  </div>
                )}
              </div>

              {/* Optional Voice Customizer if multiple English-capable voices are found */}
              {voices.length > 1 && (
                <div className="flex items-center gap-1.5 text-[10px] text-brand-on-surface-variant bg-white/50 border border-brand-outline/5 px-2 py-1 rounded-sm w-fit mt-2">
                  <span className="font-semibold uppercase tracking-wider text-brand-gold text-[9px]">Voice:</span>
                  <select
                    value={selectedVoice?.voiceURI || ""}
                    onChange={(e) => {
                      const voice = voices.find(v => v.voiceURI === e.target.value);
                      if (voice) {
                        setSelectedVoice(voice);
                        if (ttsState !== "stopped") {
                          handleStopSpeak();
                        }
                      }
                    }}
                    className="bg-transparent border-none text-[10px] text-brand-primary font-medium focus:outline-none cursor-pointer max-w-[180px] truncate"
                  >
                    {voices.filter(v => v.lang.toLowerCase().includes("en")).map(v => (
                      <option key={v.voiceURI} value={v.voiceURI} className="text-xs text-brand-primary bg-white">
                        {v.name.replace("Google", "").replace("Microsoft", "").trim()} ({v.lang})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Gemini Compatibility Checker widget */}
            <div className="bg-brand-surface border border-brand-gold/30 p-6 rounded-sm shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-gold/10 rounded-sm flex items-center justify-center text-brand-gold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-brand-primary">Heritage & Value Compatibility</h4>
                    <p className="text-xs text-brand-on-surface-variant">Check profile synergy and cultural alignment powered by Gemini.</p>
                  </div>
                </div>

                {!compatibility && (
                  <button
                    onClick={handleCalculateCompatibility}
                    disabled={calculating}
                    className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary-container disabled:bg-brand-outline/30 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-sm cursor-pointer transition-colors flex items-center justify-center gap-2 shrink-0"
                  >
                    {calculating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-brand-gold fill-brand-gold" />
                        Run Compatibility
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Compatibility Result Box */}
              <AnimatePresence>
                {compatibility && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t border-brand-outline/10 space-y-4"
                  >
                    {(() => {
                      const breakdown = getScoreBreakdown(compatibility.score);
                      const R = 22;
                      const C = 2 * Math.PI * R;
                      
                      const lenLifestyle = (breakdown.lifestyle / compatibility.score) * C;
                      const lenEducation = (breakdown.education / compatibility.score) * C;
                      const lenCommunity = (breakdown.community / compatibility.score) * C;

                      return (
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white border border-brand-outline/10 p-5 rounded-sm">
                          {/* Left: Overall Compatibility Score */}
                          <div className="flex items-center gap-4">
                            {/* Circular meter */}
                            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                              <svg className="w-16 h-16 transform -rotate-90">
                                <circle cx="32" cy="32" r="28" fill="transparent" stroke="#eae8e3" strokeWidth="4" />
                                <circle
                                  cx="32"
                                  cy="32"
                                  r="28"
                                  fill="transparent"
                                  stroke="#D4AF37"
                                  strokeWidth="4"
                                  strokeDasharray={`${2 * Math.PI * 28}`}
                                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - compatibility.score / 100)}`}
                                  className="transition-all duration-1000 ease-out"
                                />
                              </svg>
                              <span className="absolute font-serif text-base font-bold text-brand-primary">
                                {compatibility.score}%
                              </span>
                            </div>
                            <div>
                              <h5 className="font-bold text-xs uppercase tracking-wider text-brand-primary">Premium Verdict</h5>
                              <p className="text-xs text-brand-emerald font-semibold font-mono flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse"></span>
                                Highly Aligned Match
                              </p>
                              <p className="text-[10px] text-brand-on-surface-variant mt-0.5">Calculated using heritage values & bio analysis.</p>
                            </div>
                          </div>

                          {/* Right: Small Donut Chart Breakdown */}
                          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-brand-outline/15 pt-4 md:pt-0 md:pl-6 shrink-0">
                            {/* Multi-segmented Donut Chart */}
                            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                              <svg className="w-14 h-14 transform -rotate-90">
                                {/* Segment 1: Lifestyle */}
                                <circle
                                  cx="28"
                                  cy="28"
                                  r={R}
                                  fill="transparent"
                                  stroke="#D4AF37"
                                  strokeWidth="5"
                                  strokeDasharray={`${lenLifestyle} ${C - lenLifestyle}`}
                                  strokeDashoffset="0"
                                />
                                {/* Segment 2: Education */}
                                <circle
                                  cx="28"
                                  cy="28"
                                  r={R}
                                  fill="transparent"
                                  stroke="#1b3d36"
                                  strokeWidth="5"
                                  strokeDasharray={`${lenEducation} ${C - lenEducation}`}
                                  strokeDashoffset={-lenLifestyle}
                                />
                                {/* Segment 3: Community */}
                                <circle
                                  cx="28"
                                  cy="28"
                                  r={R}
                                  fill="transparent"
                                  stroke="#8C7853"
                                  strokeWidth="5"
                                  strokeDasharray={`${lenCommunity} ${C - lenCommunity}`}
                                  strokeDashoffset={-(lenLifestyle + lenEducation)}
                                />
                              </svg>
                              <div className="absolute flex flex-col items-center justify-center">
                                <Sparkles className="w-3 h-3 text-brand-gold fill-brand-gold" />
                              </div>
                            </div>

                            {/* Legends with detailed breakdown */}
                            <div className="grid grid-cols-1 gap-1">
                              <div className="flex items-center gap-2 text-[10px] font-medium text-brand-on-surface-variant">
                                <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0"></span>
                                <span className="font-semibold text-brand-primary">Lifestyle Match:</span>
                                <span className="font-mono bg-[#FAF8F5] px-1 border border-brand-outline/10 rounded-sm text-[9px]">{breakdown.lifestyle} pts</span>
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-medium text-brand-on-surface-variant">
                                <span className="w-2 h-2 rounded-full bg-[#1b3d36] shrink-0"></span>
                                <span className="font-semibold text-brand-primary">Education Match:</span>
                                <span className="font-mono bg-[#FAF8F5] px-1 border border-brand-outline/10 rounded-sm text-[9px]">{breakdown.education} pts</span>
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-medium text-brand-on-surface-variant">
                                <span className="w-2 h-2 rounded-full bg-[#8C7853] shrink-0"></span>
                                <span className="font-semibold text-brand-primary">Community Match:</span>
                                <span className="font-mono bg-[#FAF8F5] px-1 border border-brand-outline/10 rounded-sm text-[9px]">{breakdown.community} pts</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <p className="text-xs text-brand-on-surface-variant leading-relaxed bg-white border border-brand-outline/10 p-3.5 rounded-sm italic">
                      {compatibility.analysis}
                    </p>

                    {/* Core Shared Strengths */}
                    <div className="space-y-2">
                      <h6 className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Mutual Strengths</h6>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {compatibility.keyMatches?.map((match, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-xs text-brand-on-surface font-medium">
                            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0"></span>
                            <span>{match}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Custom Conversation Ice-Breakers */}
                    <div className="space-y-2 bg-brand-gold/5 border border-brand-gold/15 p-4 rounded-sm">
                      <h6 className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">Suggested Icebreakers</h6>
                      <div className="space-y-2">
                        {compatibility.icebreakers?.map((text, idx) => (
                          <p key={idx} className="text-xs text-brand-on-surface-variant font-light leading-relaxed pl-3 border-l-2 border-brand-gold">
                            "{text}"
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* AI Introduction Draft Generator */}
            <div className="bg-white border border-brand-gold/25 p-6 rounded-sm shadow-sm relative space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-primary/5 rounded-sm flex items-center justify-center text-brand-primary shrink-0">
                  <MessageSquare className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-brand-primary flex flex-wrap items-center gap-2">
                    AI Introduction Draft
                    <span className="bg-brand-primary/10 text-brand-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Gemini Powered
                    </span>
                  </h4>
                  <p className="text-xs text-brand-on-surface-variant mt-1">
                    Generate a polite, personalized, and culturally appropriate opening greeting based on your shared attributes and background.
                  </p>
                </div>
              </div>

              {/* Tone selection tabs */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-gold font-bold block">
                  Select Greeting Vibe
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["TRADITIONAL", "PROFESSIONAL", "CASUAL"] as const).map((tone) => (
                    <button
                      key={tone}
                      onClick={() => {
                        setDraftTone(tone);
                        setGeneratedDraft(null);
                      }}
                      className={`py-2 px-1 text-[11px] md:text-xs font-semibold rounded-sm border cursor-pointer text-center transition-all ${
                        draftTone === tone
                          ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                          : "bg-brand-surface border-brand-outline/10 text-brand-on-surface hover:bg-[#eae8e3]"
                      }`}
                    >
                      {tone === "TRADITIONAL" && "Traditional"}
                      {tone === "PROFESSIONAL" && "Professional"}
                      {tone === "CASUAL" && "Casual & Hobbies"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                {!generatedDraft ? (
                  <button
                    onClick={handleGenerateDraft}
                    disabled={drafting}
                    className="w-full bg-brand-primary hover:bg-brand-primary-container disabled:bg-brand-outline/30 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-sm cursor-pointer transition-colors flex items-center justify-center gap-2"
                  >
                    {drafting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
                        Drafting customized intro...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-brand-gold fill-brand-gold animate-pulse" />
                        Generate Draft Greeting
                      </>
                    )}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <textarea
                        readOnly
                        value={generatedDraft.draft}
                        className="w-full min-h-[140px] text-xs leading-relaxed text-brand-primary bg-brand-surface border border-brand-outline/15 rounded-sm p-4 pb-12 focus:outline-none resize-none font-serif select-all"
                      />
                      <button
                        onClick={handleCopyDraft}
                        className="absolute bottom-3 right-3 bg-white hover:bg-brand-surface border border-brand-outline/10 text-brand-primary px-3 py-1.5 rounded-sm text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-brand-emerald" />
                            <span className="text-brand-emerald font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Draft</span>
                          </>
                        )}
                      </button>
                    </div>

                    {generatedDraft.tips && (
                      <div className="bg-[#fcfaf5] border-l-2 border-brand-gold p-3 rounded-r-sm text-xs space-y-1">
                        <span className="font-bold text-brand-primary text-[10px] uppercase tracking-wider block">
                          Matchmaker's Etiquette Tip
                        </span>
                        <p className="text-brand-on-surface-variant font-light italic">
                          "{generatedDraft.tips}"
                        </p>
                      </div>
                    )}

                    <button
                      onClick={() => setGeneratedDraft(null)}
                      className="text-xs text-brand-primary hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Try another tone or regenerate
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Education & Profession */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-primary border-b border-brand-outline/10 pb-2">
                Education & Professional Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex gap-3 bg-[#fbf9f4] p-3 rounded-sm border border-brand-outline/5">
                  <GraduationCap className="w-5 h-5 text-brand-primary shrink-0" />
                  <div>
                    <p className="font-bold text-brand-primary">Education Degree</p>
                    <p className="text-brand-on-surface-variant">{profile.educationDetails?.degree || profile.education}</p>
                    <p className="text-[10px] text-brand-on-surface-variant/70 italic">{profile.educationDetails?.college || "Premier Institute"}</p>
                  </div>
                </div>

                <div className="flex gap-3 bg-[#fbf9f4] p-3 rounded-sm border border-brand-outline/5">
                  <Briefcase className="w-5 h-5 text-brand-primary shrink-0" />
                  <div>
                    <p className="font-bold text-brand-primary">Profession & Role</p>
                    <p className="text-brand-on-surface-variant">{profile.professionDetails?.role || profile.occupation}</p>
                    <p className="text-[10px] text-brand-on-surface-variant/70 italic">{profile.professionDetails?.company || profile.company}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Family Details */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-brand-primary border-b border-brand-outline/10 pb-2">
                Family Background
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="bg-brand-surface p-3.5 rounded-sm">
                  <p className="text-[10px] text-brand-on-surface-variant uppercase tracking-wider font-semibold mb-1">Father</p>
                  <p className="font-medium text-brand-primary">{profile.familyDetails?.father || "Professional"}</p>
                </div>
                <div className="bg-brand-surface p-3.5 rounded-sm">
                  <p className="text-[10px] text-brand-on-surface-variant uppercase tracking-wider font-semibold mb-1">Mother</p>
                  <p className="font-medium text-brand-primary">{profile.familyDetails?.mother || "Educator"}</p>
                </div>
                <div className="bg-brand-surface p-3.5 rounded-sm">
                  <p className="text-[10px] text-brand-on-surface-variant uppercase tracking-wider font-semibold mb-1">Siblings</p>
                  <p className="font-medium text-brand-primary">{profile.familyDetails?.siblings || "None"}</p>
                </div>
                <div className="bg-brand-surface p-3.5 rounded-sm">
                  <p className="text-[10px] text-brand-on-surface-variant uppercase tracking-wider font-semibold mb-1">Family Type</p>
                  <p className="font-medium text-brand-primary">{profile.familyDetails?.familyType || "Nuclear"}</p>
                </div>
              </div>
            </div>

            {/* Family Values & Heritage Background Section */}
            <div className="bg-white border border-brand-outline/10 p-5 rounded-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-outline/10 pb-3">
                <div className="space-y-0.5">
                  <h3 className="font-serif text-base font-bold text-brand-primary flex items-center gap-2">
                    <Compass className="w-5 h-5 text-brand-gold" />
                    Family Values & Heritage Background
                  </h3>
                  <p className="text-[10px] text-brand-on-surface-variant font-medium">
                    Explore core ancestral values, historical timeline, and traditional practices
                  </p>
                </div>

                 {/* View Switcher */}
                <div className="flex bg-[#FAF8F5] border border-brand-outline/15 p-1 rounded-sm self-start sm:self-auto flex-wrap gap-1">
                  <button
                    onClick={() => setHeritageView("tree")}
                    className={`px-3 py-1 rounded-xs text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      heritageView === "tree"
                        ? "bg-brand-primary text-white shadow-xs"
                        : "text-brand-primary hover:bg-brand-outline/5"
                    }`}
                  >
                    Interactive Tree
                  </button>
                  <button
                    onClick={() => setHeritageView("timeline")}
                    className={`px-3 py-1 rounded-xs text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      heritageView === "timeline"
                        ? "bg-brand-primary text-white shadow-xs"
                        : "text-brand-primary hover:bg-brand-outline/5"
                    }`}
                  >
                    Timeline & Practices
                  </button>
                  <button
                    onClick={() => setHeritageView("storyboard")}
                    className={`px-3 py-1 rounded-xs text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                      heritageView === "storyboard"
                        ? "bg-brand-primary text-white shadow-xs"
                        : "text-brand-primary hover:bg-[#eae8e3] text-brand-primary"
                    }`}
                  >
                    <MapPin className="w-2.5 h-2.5 text-brand-gold" />
                    Heritage Storyboard
                  </button>
                </div>
              </div>

              {heritageView === "tree" ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Beautiful Interactive SVG & Node Tree Diagram */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center bg-[#FAF8F5]/50 border border-brand-outline/5 rounded-sm p-4 relative overflow-hidden min-h-[300px]">
                    {/* Background abstract tree design */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-brand-primary">
                        <path d="M50 90 L50 20 M50 60 L20 40 M50 50 L80 30 M50 40 L30 20 M50 30 L70 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    {/* Central Connecting Vertical Line */}
                    <div className="absolute top-10 bottom-10 left-1/2 w-[2px] bg-gradient-to-b from-brand-gold/10 via-brand-gold/60 to-brand-gold/10 -translate-x-1/2" />

                    {/* Tree Nodes */}
                    <div className="relative w-full h-full flex flex-col justify-between gap-6 z-10 py-2">
                      {[
                        { key: "legacy", label: "Future Legacy", level: "Branches & Leaves", color: "bg-[#1b3d36]" },
                        { key: "branches", label: "Traditional Practices", level: "Inner Limbs", color: "bg-[#8C7853]" },
                        { key: "trunk", label: "Core Value Pillars", level: "The Main Trunk", color: "bg-[#D4AF37]" },
                        { key: "roots", label: "Ancestral Roots", level: "Deep Grounding", color: "bg-brand-primary" }
                      ].map((node, idx) => {
                        const isSelected = selectedHeritageNode === node.key;
                        return (
                          <motion.button
                            key={node.key}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedHeritageNode(node.key as any)}
                            className={`flex items-center gap-3 w-full max-w-[210px] mx-auto p-2 border rounded-sm cursor-pointer transition-all ${
                              isSelected
                                ? "bg-white border-brand-gold shadow-md shadow-brand-gold/5 ring-1 ring-brand-gold"
                                : "bg-white/90 hover:bg-white border-brand-outline/10 shadow-xs"
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 ${node.color}`}>
                              {node.key === "roots" && <Compass className="w-4 h-4" />}
                              {node.key === "trunk" && <BookOpen className="w-4 h-4" />}
                              {node.key === "branches" && <HeartHandshake className="w-4 h-4" />}
                              {node.key === "legacy" && <Award className="w-4 h-4" />}
                            </div>
                            <div className="text-left">
                              <p className="text-[10px] font-bold text-brand-primary leading-tight">{node.label}</p>
                              <p className="text-[8px] text-brand-on-surface-variant/75 uppercase tracking-wider font-semibold">{node.level}</p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Detailed Node Info Card */}
                  <div className="md:col-span-7 flex flex-col justify-between bg-brand-surface border border-brand-outline/10 p-5 rounded-sm">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedHeritageNode}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-brand-gold/15 border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-gold">
                              {heritageData[selectedHeritageNode].icon}
                            </div>
                            <div>
                              <h4 className="font-serif font-bold text-brand-primary text-sm">
                                {heritageData[selectedHeritageNode].title}
                              </h4>
                              <p className="text-[9px] uppercase tracking-wider text-brand-gold font-bold">
                                {heritageData[selectedHeritageNode].subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="bg-brand-primary/5 border border-brand-primary/10 text-brand-primary text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-xs">
                            {heritageData[selectedHeritageNode].badge}
                          </span>
                        </div>

                        <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                          {heritageData[selectedHeritageNode].description}
                        </p>

                        <div className="space-y-2 border-t border-brand-outline/10 pt-3">
                          <p className="text-[9px] uppercase tracking-widest font-bold text-brand-primary">Verified Lineage Markers</p>
                          <div className="space-y-2">
                            {heritageData[selectedHeritageNode].details.map((detail, idx) => (
                              <div key={idx} className="bg-white/60 border border-brand-outline/5 p-2 rounded-sm flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0 mt-1.5" />
                                <div>
                                  <p className="text-[9px] text-brand-on-surface-variant font-bold uppercase tracking-wider">{detail.label}</p>
                                  <p className="text-[11px] text-brand-primary font-medium mt-0.5">{detail.value}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-4 pt-3 border-t border-brand-outline/5 flex items-center justify-between text-[10px] text-brand-on-surface-variant/85 italic bg-brand-primary/5 -mx-5 -mb-5 p-3 rounded-b-sm">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                        Heritage verified by Matchmaker Council
                      </span>
                      <button 
                        onClick={() => {
                          const nodes: ("roots"|"trunk"|"branches"|"legacy")[] = ["roots", "trunk", "branches", "legacy"];
                          const currentIdx = nodes.indexOf(selectedHeritageNode);
                          const nextNode = nodes[(currentIdx + 1) % nodes.length];
                          setSelectedHeritageNode(nextNode);
                        }}
                        className="text-brand-gold hover:text-brand-primary font-bold uppercase tracking-wider text-[9px] cursor-pointer"
                      >
                        Next Node &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              ) : heritageView === "timeline" ? (
                // Timeline & Traditional Practices View
                <div className="space-y-6">
                  {/* Traditional Practices Checklist */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-sm font-bold text-brand-primary flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-brand-gold" />
                      Joint Cultural Practices & Observances
                    </h4>
                    <p className="text-[10px] text-brand-on-surface-variant leading-relaxed">
                      Core traditional observances preserving family custom levels.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        {
                          title: "Vegetarian Ancestry",
                          desc: "Preserving purely vegetarian culinary practices across generations.",
                          freq: "Daily Habit"
                        },
                        {
                          title: "Morning Prayers/Mindfulness",
                          desc: "Devoting early hours to meditation, mantras, or spiritual chants.",
                          freq: "Daily Custom"
                        },
                        {
                          title: "Festive Congregations",
                          desc: "Visiting native hometowns together during annual harvest festivals.",
                          freq: "Annual Ritual"
                        }
                      ].map((practice, pIdx) => {
                        return (
                          <div 
                            key={pIdx} 
                            className="bg-[#FAF8F5] border border-brand-outline/10 p-3 rounded-sm flex flex-col justify-between hover:border-brand-gold/30 transition-colors"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="bg-brand-primary/5 text-brand-primary text-[8px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-xs">
                                  {practice.freq}
                                </span>
                                <span className="w-2 h-2 rounded-full bg-brand-emerald"></span>
                              </div>
                              <h5 className="font-bold text-xs text-brand-primary">{practice.title}</h5>
                              <p className="text-[10px] text-brand-on-surface-variant font-light leading-snug">{practice.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Historical Heritage Milestones */}
                  <div className="space-y-3 border-t border-brand-outline/10 pt-4">
                    <h4 className="font-serif text-sm font-bold text-brand-primary flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-brand-gold" />
                      Family Heritage Milestones
                    </h4>

                    <div className="relative pl-6 border-l border-brand-outline/15 space-y-5 ml-2 pt-1">
                      {heritageData.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="relative group">
                          {/* Circle on the line */}
                          <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-brand-gold group-hover:bg-brand-gold transition-colors" />
                          
                          <div className="bg-brand-surface hover:bg-[#fbf9f4] border border-brand-outline/5 p-3 rounded-sm transition-all">
                            <span className="font-mono text-[10px] font-bold text-brand-gold bg-[#FAF8F5] border border-brand-outline/10 px-1.5 py-0.5 rounded-xs">
                              {milestone.year}
                            </span>
                            <h5 className="font-bold text-xs text-brand-primary mt-1.5">{milestone.title}</h5>
                            <p className="text-[10px] text-brand-on-surface-variant font-light leading-relaxed mt-1">{milestone.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Family Heritage Storyboard Layout!
                <div className="space-y-6">
                  {/* Local self-contained toast */}
                  <AnimatePresence>
                    {localToast && (
                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-4 right-4 z-50 bg-brand-primary text-white text-xs font-semibold px-4 py-3 rounded shadow-lg border border-brand-gold/30 flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-brand-gold animate-spin" />
                        <span>{localToast}</span>
                        <button type="button" onClick={() => setLocalToast(null)} className="ml-2 hover:text-brand-gold">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="bg-[#FAF8F5] border border-brand-outline/10 p-4 rounded-sm">
                    <div className="flex items-center gap-2 text-brand-primary font-bold text-xs mb-1">
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                      <h4>Oral History & Migration Mapping</h4>
                    </div>
                    <p className="text-[11px] text-brand-on-surface-variant leading-relaxed">
                      This dynamic storyboard traces the geographic migration of the family lineage across generations. Click on any pulsing marker on the map to view ancestral milestones, play oral folklore recordings, or attach your own media stories.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in">
                    {/* Left: Beautiful Interactive SVG Map */}
                    <div className="lg:col-span-6 flex flex-col justify-between bg-[#FCFAF5] border border-brand-outline/15 rounded-sm p-4 relative min-h-[380px] shadow-inner">
                      {/* Grid overlays */}
                      <div className="absolute inset-0 pointer-events-none opacity-20">
                        <div className="w-full h-full" style={{
                          backgroundImage: "radial-gradient(circle, #8C7853 1px, transparent 1px)",
                          backgroundSize: "24px 24px"
                        }} />
                      </div>

                      <div className="flex items-center justify-between z-10">
                        <span className="font-mono text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-primary/5 px-2 py-0.5 rounded-xs border border-brand-gold/10">
                          Ancestral Map Grid
                        </span>
                        <span className="text-[10px] text-brand-on-surface-variant font-medium flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 text-brand-gold" />
                          Lineage Tracker
                        </span>
                      </div>

                      {/* Map Stage Container */}
                      <div className="w-full h-[280px] relative mt-2 flex items-center justify-center border border-brand-outline/5 rounded-xs bg-[#FAF8F5]/80 overflow-hidden">
                        <svg viewBox="0 0 100 100" className="w-full h-full text-brand-primary relative z-10" preserveAspectRatio="none">
                          <style>{`
                            @keyframes dash {
                              to {
                                stroke-dashoffset: -20;
                              }
                            }
                            .animate-dash-line {
                              animation: dash 10s linear infinite;
                            }
                          `}</style>
                          {/* Antique Map Coordinates lines */}
                          <line x1="0" y1="25" x2="100" y2="25" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />
                          <line x1="0" y1="50" x2="100" y2="50" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />
                          <line x1="0" y1="75" x2="100" y2="75" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />
                          <line x1="25" y1="0" x2="25" y2="100" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />
                          <line x1="50" y1="0" x2="50" y2="100" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />
                          <line x1="75" y1="0" x2="75" y2="100" stroke="#EAE8E3" strokeWidth="0.25" strokeDasharray="2 2" />

                          {/* Compass Rose */}
                          <g transform="translate(85, 20)" className="opacity-40">
                            <circle cx="0" cy="0" r="10" fill="none" stroke="#8C7853" strokeWidth="0.5" />
                            <circle cx="0" cy="0" r="12" fill="none" stroke="#8C7853" strokeWidth="0.25" strokeDasharray="1 1" />
                            <polygon points="0,-12 3,-3 0,0" fill="#8C7853" />
                            <polygon points="0,-12 -3,-3 0,0" fill="#D4AF37" />
                            <polygon points="0,12 3,3 0,0" fill="#D4AF37" />
                            <polygon points="0,12 -3,3 0,0" fill="#8C7853" />
                            <polygon points="12,0 3,3 0,0" fill="#8C7853" />
                            <polygon points="12,0 3,-3 0,0" fill="#D4AF37" />
                            <polygon points="-12,0 -3,3 0,0" fill="#D4AF37" />
                            <polygon points="-12,0 -3,-3 0,0" fill="#8C7853" />
                            <text x="0" y="-15" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#8C7853" className="font-mono">N</text>
                            <text x="0" y="20" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#8C7853" className="font-mono">S</text>
                          </g>

                          {/* Route paths connecting markers */}
                          {profileMarkers.map((marker, mIdx) => {
                            if (mIdx === 0) return null;
                            const prev = profileMarkers[mIdx - 1];
                            return (
                              <line
                                key={`line-${marker.id}`}
                                x1={prev.coordinates.x}
                                y1={prev.coordinates.y}
                                x2={marker.coordinates.x}
                                y2={marker.coordinates.y}
                                stroke="#D4AF37"
                                strokeWidth="1.5"
                                strokeDasharray="3 3"
                                className="animate-dash-line"
                              />
                            );
                          })}

                          {/* Render pins on top */}
                          {profileMarkers.map((marker) => {
                            const isSelected = selectedMarkerId === marker.id;
                            return (
                              <g
                                key={marker.id}
                                transform={`translate(${marker.coordinates.x}, ${marker.coordinates.y})`}
                                onClick={() => {
                                  setSelectedMarkerId(marker.id);
                                  setIsPlaying(false);
                                  setPlaybackTime(0);
                                  setShowAttachForm(false);
                                  setAttachError("");
                                }}
                                className="cursor-pointer group"
                              >
                                {isSelected && (
                                  <>
                                    <circle r="7" fill="none" stroke="#D4AF37" strokeWidth="1" className="animate-ping" />
                                    <circle r="11" fill="none" stroke="#D4AF37" strokeWidth="0.5" className="opacity-40 animate-pulse" />
                                  </>
                                )}
                                <circle
                                  r="4.5"
                                  fill={isSelected ? "#1b3d36" : "#D4AF37"}
                                  stroke="#FCFAF5"
                                  strokeWidth="1.5"
                                  className="transition-transform duration-300 group-hover:scale-125"
                                />
                                <text
                                  y="-8"
                                  textAnchor="middle"
                                  fontSize="4.5"
                                  fontWeight="extrabold"
                                  fill={isSelected ? "#1b3d36" : "#8C7853"}
                                  className="font-mono uppercase select-none drop-shadow-sm pointer-events-none"
                                >
                                  {marker.city.split(",")[0]}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        {/* Traditional styled frame border */}
                        <div className="absolute inset-0 border-4 border-[#eae6db]/30 pointer-events-none rounded-xs" />
                      </div>

                      {/* Timeline flow controls */}
                      <div className="flex items-center justify-between border-t border-brand-outline/10 pt-3 z-10">
                        <div className="flex gap-1.5 overflow-x-auto py-0.5">
                          {profileMarkers.map((marker, idx) => (
                            <button
                              key={marker.id}
                              type="button"
                              onClick={() => {
                                setSelectedMarkerId(marker.id);
                                setIsPlaying(false);
                                setPlaybackTime(0);
                                setShowAttachForm(false);
                                setAttachError("");
                              }}
                              className={`px-2 py-1 rounded-xs text-[9px] font-mono font-bold uppercase border tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                                selectedMarkerId === marker.id
                                  ? "bg-brand-primary text-white border-brand-primary shadow-xs"
                                  : "bg-[#FAF8F5] text-brand-primary border-brand-outline/10 hover:bg-[#eae8e3]"
                              }`}
                            >
                              Step {idx + 1}: {marker.city.split(",")[0]}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Selected Marker Storyboard Hub */}
                    <div className="lg:col-span-6 flex flex-col bg-white border border-brand-outline/10 rounded-sm p-5 shadow-xs relative">
                      {(() => {
                        const marker = profileMarkers.find((m) => m.id === selectedMarkerId);
                        if (!marker) {
                          return (
                            <div className="flex flex-col items-center justify-center h-full text-center py-10">
                              <MapPin className="w-10 h-10 text-brand-outline/25 mb-2 animate-bounce" />
                              <p className="text-xs text-brand-on-surface-variant font-medium">Select a migration marker to begin</p>
                            </div>
                          );
                        }

                        return (
                          <div className="space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-3">
                              {/* Era and location */}
                              <div className="flex items-center justify-between border-b border-brand-outline/5 pb-2.5">
                                <div className="space-y-0.5">
                                  <span className="font-mono text-[9px] font-bold text-brand-gold uppercase tracking-wider bg-[#FAF8F5] border border-brand-outline/10 px-2 py-0.5 rounded-xs">
                                    {marker.era}
                                  </span>
                                  <h3 className="font-serif text-base font-bold text-brand-primary mt-1 flex items-center gap-1">
                                    <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                                    {marker.city}
                                  </h3>
                                </div>
                                <span className="text-[10px] text-brand-on-surface-variant font-mono italic">
                                  Lineage Marker
                                </span>
                              </div>

                              <div className="space-y-1">
                                <h4 className="font-bold text-xs text-brand-primary">{marker.title}</h4>
                                <p className="text-[11px] text-brand-on-surface-variant font-light leading-relaxed">
                                  {marker.description}
                                </p>
                              </div>

                              {/* Media Player or Attach option */}
                              {!showAttachForm && (
                                <div className="mt-4 pt-2">
                                  {marker.media ? (
                                    <div className="bg-[#FAF8F5] border border-brand-outline/15 rounded-md p-4 space-y-3 relative overflow-hidden">
                                      {/* Background ambient pattern */}
                                      <div className="absolute right-2 bottom-2 opacity-5 pointer-events-none">
                                        <Compass className="w-24 h-24 text-brand-primary" />
                                      </div>

                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <div className="p-1.5 bg-brand-primary/5 rounded-xs text-brand-gold">
                                            {marker.media.type === "video" ? (
                                              <Film className="w-4 h-4" />
                                            ) : (
                                              <Music className="w-4 h-4" />
                                            )}
                                          </div>
                                          <div>
                                            <p className="text-[10px] text-brand-on-surface-variant font-semibold uppercase tracking-wider">
                                              Playing Oral {marker.media.type} Story
                                            </p>
                                            <p className="text-xs font-bold text-brand-primary line-clamp-1">{marker.media.title}</p>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setProfileMarkers((prev) =>
                                              prev.map((m) => {
                                                if (m.id === marker.id) {
                                                  return { ...m, media: undefined };
                                                }
                                                return m;
                                              })
                                            );
                                            setIsPlaying(false);
                                            setPlaybackTime(0);
                                            triggerLocalToast("Cleared oral history clip from marker.");
                                          }}
                                          className="text-brand-on-surface-variant/60 hover:text-red-600 p-1 rounded-full hover:bg-red-50 transition-colors"
                                          title="Remove Media"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>

                                      {/* Customized visual player viewport */}
                                      <div className="border border-brand-outline/10 rounded-sm overflow-hidden bg-brand-primary relative aspect-video flex flex-col items-center justify-center">
                                        {marker.media.type === "video" ? (
                                          <div className="w-full h-full relative flex items-center justify-center">
                                            {/* HTML5 video preview or custom animated visual */}
                                            {isPlaying ? (
                                              <video
                                                src={marker.media.url}
                                                className="w-full h-full object-cover"
                                                autoPlay
                                                muted
                                                loop
                                              />
                                            ) : (
                                              <div className="absolute inset-0 bg-[#1b3d36]/90 flex flex-col items-center justify-center p-4 text-center">
                                                <Film className="w-8 h-8 text-brand-gold opacity-50 mb-1.5 animate-pulse" />
                                                <p className="text-[10px] text-brand-gold font-mono uppercase tracking-widest font-bold">
                                                  Video Legacy Ready
                                                </p>
                                                <p className="text-[9px] text-white/70 max-w-[80%] mt-1 italic">
                                                  "{marker.media.title}"
                                                </p>
                                              </div>
                                            )}
                                            {/* Scanlines / Retro aesthetic */}
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 pointer-events-none" />
                                            {isPlaying && (
                                              <div className="absolute top-2 left-2 bg-red-600 text-white text-[7px] font-mono font-bold px-1 py-0.5 rounded-xs animate-pulse flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                                PLAY
                                              </div>
                                            )}
                                          </div>
                                        ) : (
                                          /* Audio Waveform Viz */
                                          <div className="flex items-center justify-center h-24 gap-[3px] px-6">
                                            {Array.from({ length: 22 }).map((_, i) => {
                                              const heights = [20, 35, 12, 45, 18, 55, 25, 30, 10, 40, 60, 45, 20, 35, 15, 50, 25, 42, 10, 30, 15, 25];
                                              const hVal = heights[i % heights.length];
                                              return (
                                                <motion.div
                                                  key={i}
                                                  animate={isPlaying ? {
                                                    height: [10, hVal, 10]
                                                  } : {
                                                    height: 10
                                                  }}
                                                  transition={{
                                                    duration: 1.2,
                                                    repeat: Infinity,
                                                    delay: i * 0.05,
                                                    ease: "easeInOut"
                                                  }}
                                                  className="w-[3px] bg-brand-gold rounded-full"
                                                  style={{ height: "10px" }}
                                                />
                                              );
                                            })}
                                          </div>
                                        )}
                                      </div>

                                      {/* Controls and duration scrub bar */}
                                      <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                          <button
                                            type="button"
                                            onClick={() => setIsPlaying(!isPlaying)}
                                            className="p-2 rounded-full bg-brand-primary text-white hover:bg-brand-primary/90 hover:scale-105 transition-all cursor-pointer shadow-xs"
                                          >
                                            {isPlaying ? (
                                              <Pause className="w-4 h-4 text-brand-gold" />
                                            ) : (
                                              <Play className="w-4 h-4 fill-brand-gold text-brand-gold" />
                                            )}
                                          </button>

                                          {/* Duration bar */}
                                          <div className="flex-1 space-y-1">
                                            <div className="h-1.5 bg-brand-outline/20 rounded-full overflow-hidden relative cursor-pointer"
                                              onClick={(e) => {
                                                const rect = e.currentTarget.getBoundingClientRect();
                                                const clickX = e.clientX - rect.left;
                                                const width = rect.width;
                                                const percent = clickX / width;
                                                setPlaybackTime(Math.floor(percent * playbackDuration));
                                              }}
                                            >
                                              <div
                                                className="h-full bg-brand-gold transition-all duration-300"
                                                style={{ width: `${(playbackTime / playbackDuration) * 100}%` }}
                                              />
                                            </div>
                                            <div className="flex justify-between text-[8px] font-mono text-brand-on-surface-variant font-bold">
                                              <span>{formatTime(playbackTime)}</span>
                                              <span>{marker.media.duration}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    /* Empty Story state - attach button */
                                    <div className="border border-dashed border-brand-outline/20 rounded-md p-6 text-center bg-[#FAF8F5]/30 flex flex-col items-center justify-center space-y-3">
                                      <div className="p-3 bg-brand-primary/5 rounded-full text-brand-gold">
                                        <Mic className="w-6 h-6 animate-pulse" />
                                      </div>
                                      <div className="space-y-1">
                                        <p className="text-xs font-bold text-brand-primary">No Oral Record Attached</p>
                                        <p className="text-[10px] text-brand-on-surface-variant leading-relaxed max-w-[85%] mx-auto">
                                          Record or upload traditional folk singing, partition anecdotes, or family estate home videos to this historical point.
                                        </p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => setShowAttachForm(true)}
                                        className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                                      >
                                        <Upload className="w-3.5 h-3.5 text-brand-gold" />
                                        Attach Oral History Clip
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Attach Story form */}
                              {showAttachForm && (
                                <motion.form
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  onSubmit={handleAttachMedia}
                                  className="border border-brand-outline/15 rounded-md p-4 bg-[#FAF8F5] space-y-3.5"
                                >
                                  <div className="flex items-center justify-between border-b border-brand-outline/5 pb-2">
                                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider flex items-center gap-1.5">
                                      <Upload className="w-4 h-4 text-brand-gold" />
                                      Attach Ancestral Story
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setShowAttachForm(false);
                                        setIsSimulatingRecord(false);
                                        setAttachError("");
                                      }}
                                      className="text-brand-on-surface-variant hover:text-brand-primary p-1"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </div>

                                  {attachError && (
                                    <div className="bg-red-50 border border-red-100 p-2 rounded-xs text-[10px] text-red-700 flex items-center gap-1.5">
                                      <Info className="w-3.5 h-3.5 shrink-0" />
                                      <span>{attachError}</span>
                                    </div>
                                  )}

                                  <div className="space-y-3">
                                    {/* Title Field */}
                                    <div className="space-y-1">
                                      <label className="text-[9px] uppercase tracking-wider font-bold text-brand-primary block">
                                        Story / Title
                                      </label>
                                      <input
                                        type="text"
                                        placeholder="e.g., Grandfather's Varanasi Recitations"
                                        value={newClipTitle}
                                        onChange={(e) => setNewClipTitle(e.target.value)}
                                        className="w-full bg-white border border-brand-outline/15 px-2.5 py-1.5 rounded-xs text-xs focus:outline-none focus:border-brand-primary text-brand-primary"
                                      />
                                    </div>

                                    {/* Media Type selectors */}
                                    <div className="space-y-1">
                                      <label className="text-[9px] uppercase tracking-wider font-bold text-brand-primary block">
                                        Media Type
                                      </label>
                                      <div className="grid grid-cols-2 gap-2">
                                        <button
                                          type="button"
                                          onClick={() => setNewClipType("audio")}
                                          className={`py-1.5 rounded-xs text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                            newClipType === "audio"
                                              ? "bg-brand-primary text-white border-brand-primary"
                                              : "bg-white text-brand-primary border-brand-outline/10 hover:bg-[#eae8e3]"
                                          }`}
                                        >
                                          <Mic className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
                                          Voice / Audio
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setNewClipType("video")}
                                          className={`py-1.5 rounded-xs text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                            newClipType === "video"
                                              ? "bg-brand-primary text-white border-brand-primary"
                                              : "bg-white text-brand-primary border-brand-outline/10 hover:bg-[#eae8e3]"
                                          }`}
                                        >
                                          <Film className="w-3.5 h-3.5 text-brand-gold" />
                                          Legacy Video
                                        </button>
                                      </div>
                                    </div>

                                    {/* Interactive Recording or Preset Themes */}
                                    <div className="border border-brand-outline/10 rounded-sm p-3 bg-white space-y-2">
                                      <span className="text-[8px] font-bold uppercase tracking-widest text-brand-gold">
                                        Interactive Attachment Methods
                                      </span>

                                      <div className="space-y-2">
                                        {/* Method A: Live Record Simulator */}
                                        <div className="border border-brand-outline/5 rounded-xs p-2.5 bg-[#FAF8F5] flex flex-col items-center justify-center space-y-2">
                                          {isSimulatingRecord ? (
                                            <div className="flex flex-col items-center space-y-1 text-center">
                                              <div className="w-6 h-6 rounded-full bg-red-600 animate-ping flex items-center justify-center">
                                                <div className="w-2.5 h-2.5 rounded-full bg-white" />
                                              </div>
                                              <p className="text-[10px] font-mono font-bold text-red-600">
                                                RECORDING LIVE... {formatTime(recordingSeconds)}
                                              </p>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setIsSimulatingRecord(false);
                                                  setNewClipTitle(newClipTitle || `Oral Recitation ${formatTime(recordingSeconds)}`);
                                                  triggerLocalToast("Oral recording captured! Ready to publish.");
                                                }}
                                                className="bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs cursor-pointer shadow-xs"
                                              >
                                                Stop & Save
                                              </button>
                                            </div>
                                          ) : (
                                            <div className="flex items-center justify-between w-full">
                                              <div className="space-y-0.5 text-left">
                                                <p className="text-[9px] font-bold text-brand-primary">Simulated Heritage Studio</p>
                                                <p className="text-[8px] text-brand-on-surface-variant font-light">
                                                  Use microphone/webcam to save an oral diary entry.
                                                </p>
                                              </div>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setIsSimulatingRecord(true);
                                                  setRecordingSeconds(0);
                                                }}
                                                className="bg-brand-primary hover:bg-brand-primary/95 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs flex items-center gap-1.5 cursor-pointer border border-brand-gold/20 animate-pulse"
                                              >
                                                <Mic className="w-3.5 h-3.5 text-brand-gold" />
                                                Record
                                              </button>
                                            </div>
                                          )}
                                        </div>

                                        {/* Method B: Choose standard family theme preset */}
                                        <div className="space-y-1 text-left">
                                          <p className="text-[9px] font-bold text-brand-primary flex items-center gap-1">
                                            <Sparkles className="w-3 h-3 text-brand-gold" />
                                            Or Choose a Preserved Family Theme Template
                                          </p>
                                          <div className="grid grid-cols-2 gap-1.5">
                                            {[
                                              { title: "Grandmother's Wedding Song Recitation", type: "audio" as const },
                                              { title: "Partition Crossing Oral History Log", type: "audio" as const },
                                              { title: "Ancestral Temple Puja Ceremony Vlog", type: "video" as const },
                                              { title: "Saraswat Legacy Document Archives Tour", type: "video" as const }
                                            ].map((theme, tIdx) => (
                                              <button
                                                key={tIdx}
                                                type="button"
                                                onClick={() => {
                                                  setNewClipTitle(theme.title);
                                                  setNewClipType(theme.type);
                                                  triggerLocalToast(`Applied template: "${theme.title}"`);
                                                }}
                                                className="p-1.5 border border-brand-outline/5 rounded-xs bg-[#FAF8F5] text-[8px] text-brand-primary font-medium hover:border-brand-gold/30 text-left truncate hover:bg-brand-surface cursor-pointer"
                                                title={theme.title}
                                              >
                                                + {theme.title}
                                              </button>
                                            ))}
                                          </div>
                                        </div>

                                        {/* Method C: Drag & Drop Area */}
                                        <div
                                          onDragEnter={handleDrag}
                                          onDragOver={handleDrag}
                                          onDragLeave={handleDrag}
                                          onDrop={handleDrop}
                                          className={`border border-dashed p-3 rounded-xs text-center transition-all cursor-pointer ${
                                            dragActive
                                              ? "bg-brand-primary/5 border-brand-gold"
                                              : "bg-white border-brand-outline/10 hover:bg-[#FAF8F5]"
                                          }`}
                                        >
                                          <Upload className="w-5 h-5 mx-auto text-brand-gold opacity-50 mb-1" />
                                          <p className="text-[8px] text-brand-on-surface-variant">
                                            Drag & drop audio/video file, or click to browse
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="pt-2 flex gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setShowAttachForm(false);
                                        setNewClipTitle("");
                                        setAttachError("");
                                      }}
                                      className="flex-1 border border-brand-outline/15 text-brand-primary text-[10px] font-bold uppercase tracking-wider py-2 rounded-xs hover:bg-[#eae8e3] cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="submit"
                                      disabled={isSimulatingUpload}
                                      className="flex-1 bg-brand-primary hover:bg-brand-primary/95 text-white text-[10px] font-bold uppercase tracking-wider py-2 rounded-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs border border-brand-gold/20"
                                    >
                                      {isSimulatingUpload ? (
                                        <>
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                          Publishing...
                                        </>
                                      ) : (
                                        <>
                                          <Check className="w-3.5 h-3.5 text-brand-gold" />
                                          Publish Story
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </motion.form>
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Key Attributes Panel */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Quick Profile Overview box */}
            <div className="bg-[#fcfaf5] border border-brand-outline/10 p-5 rounded-sm space-y-4">
              <h4 className="font-serif text-base font-bold text-brand-primary">Match Parameters</h4>
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-brand-outline/5 pb-2">
                  <span className="text-brand-on-surface-variant">Community</span>
                  <span className="font-bold text-brand-primary">{profile.community}</span>
                </div>
                <div className="flex justify-between border-b border-brand-outline/5 pb-2">
                  <span className="text-brand-on-surface-variant">Religion</span>
                  <span className="font-bold text-brand-primary">{profile.religion}</span>
                </div>
                <div className="flex justify-between border-b border-brand-outline/5 pb-2">
                  <span className="text-brand-on-surface-variant">Annual Income</span>
                  <span className="font-bold text-brand-primary">{profile.income}</span>
                </div>
                <div className="flex justify-between border-b border-brand-outline/5 pb-2">
                  <span className="text-brand-on-surface-variant">Mother Tongue</span>
                  <span className="font-bold text-brand-primary">Hindi / English</span>
                </div>
              </div>
            </div>

            {/* Lifestyle & Hobbies tags */}
            <div className="bg-white border border-brand-outline/10 p-5 rounded-sm space-y-4">
              <h4 className="font-serif text-base font-bold text-brand-primary">Lifestyle & Habits</h4>
              
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold">Lifestyle</p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.lifestyle.map((item, i) => (
                      <span key={i} className="bg-brand-surface text-brand-primary text-[10px] font-medium px-2.5 py-1 rounded-sm border border-brand-outline/5">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-semibold">Hobbies & Interests</p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.hobbies.map((item, i) => (
                      <span key={i} className="bg-[#f5f3ee] text-brand-primary text-[10px] font-medium px-2.5 py-1 rounded-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Trust & Verification markers */}
            <div className="bg-white border border-brand-outline/10 p-5 rounded-sm space-y-4">
              <h4 className="font-serif text-base font-bold text-brand-primary">Security & Screening</h4>
              
              {/* Member Trust Score Badge */}
              <div className="bg-[#FAF8F5] border border-brand-gold/35 p-3 rounded-sm flex items-center justify-between gap-3 relative">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-brand-primary/5 rounded-full flex items-center justify-center text-brand-primary shrink-0 relative border border-brand-gold/20">
                    <ShieldCheck className="w-4 h-4 text-brand-gold" />
                    {profile.verified && (
                      <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-brand-emerald rounded-full border border-white flex items-center justify-center">
                        <span className="w-1 h-1 bg-white rounded-full" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-brand-primary">Member Trust Score</h5>
                    <p className="text-[9px] text-brand-on-surface-variant font-semibold uppercase tracking-wider">Heritage Index Verified</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-0.5">
                  <span className="font-serif text-base font-bold text-brand-primary">{profile.verified ? "96%" : "82%"}</span>
                  <button
                    onClick={() => setShowTrustScore(true)}
                    className="text-[9px] uppercase tracking-wider font-bold text-brand-gold hover:text-brand-primary transition-all flex items-center gap-1 cursor-pointer bg-brand-gold/10 px-1.5 py-0.5 rounded-xs"
                  >
                    <span>Breakdown</span>
                    <Info className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              {/* Trust Score Popover Modal */}
              <AnimatePresence>
                {showTrustScore && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
                    onClick={() => setShowTrustScore(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      className="bg-white border border-brand-outline/25 rounded-sm shadow-2xl p-5 w-full max-w-sm relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Close button */}
                      <button
                        onClick={() => setShowTrustScore(false)}
                        className="absolute top-4 right-4 p-1 text-brand-on-surface-variant/70 hover:text-brand-primary hover:bg-brand-surface rounded-sm cursor-pointer transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Header */}
                      <div className="flex items-center gap-2.5 border-b border-brand-outline/10 pb-2.5 mb-3">
                        <ShieldCheck className="w-5 h-5 text-brand-gold" />
                        <div>
                          <h4 className="font-serif font-bold text-brand-primary text-sm">
                            Member Trust Score: {profile.verified ? "96%" : "82%"}
                          </h4>
                          <p className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">Verified Background Pillars</p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-[10px] text-brand-on-surface-variant leading-relaxed mb-3">
                        We screen and crosscheck critical background credentials to foster a safe, authentic, and high-trust community.
                      </p>

                      {/* Radar Chart */}
                      <div className="w-full h-[180px] mb-3 bg-[#FAF8F5]/40 border border-brand-outline/5 rounded-sm flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="68%" data={[
                            { subject: 'Identity Checked', value: profile.verified ? 100 : 85 },
                            { subject: 'Edu Verified', value: profile.educationDetails ? 95 : 80 },
                            { subject: 'Ref Validated', value: profile.familyDetails ? 90 : 70 },
                            { subject: 'Lifestyle', value: profile.lifestyle && profile.lifestyle.length > 2 ? 90 : 75 },
                            { subject: 'Community Cleared', value: profile.community ? 95 : 85 },
                          ]}>
                            <PolarGrid stroke="#eae8e3" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#1b3d36', fontSize: 8, fontWeight: '500' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#8C7853', fontSize: 7 }} axisLine={false} />
                            <Radar
                              name="Trust Score"
                              dataKey="value"
                              stroke="#D4AF37"
                              fill="#D4AF37"
                              fillOpacity={0.4}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Pillars list */}
                      <div className="space-y-1.5 text-[10px] font-medium text-brand-on-surface-variant border-t border-brand-outline/10 pt-2.5">
                        <div className="flex justify-between items-center bg-[#FAF8F5] px-2 py-1.5 rounded-xs border border-brand-outline/5">
                          <span className="text-brand-primary">Government Identity Proof</span>
                          <span className={`font-mono font-bold ${profile.verified ? 'text-brand-emerald' : 'text-brand-gold'}`}>
                            {profile.verified ? 'Verified (100%)' : 'Screened (85%)'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-[#FAF8F5] px-2 py-1.5 rounded-xs border border-brand-outline/5">
                          <span className="text-brand-primary">Educational Credentials</span>
                          <span className="font-mono font-bold text-brand-emerald">
                            {profile.educationDetails ? 'Verified (95%)' : 'Verified (80%)'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-[#FAF8F5] px-2 py-1.5 rounded-xs border border-brand-outline/5">
                          <span className="text-brand-primary">References & family tree</span>
                          <span className="font-mono font-bold text-brand-emerald">
                            {profile.familyDetails ? 'Verified (90%)' : 'Screened (70%)'}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowTrustScore(false)}
                        className="w-full mt-3.5 bg-brand-primary hover:bg-brand-primary-container text-white py-2 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Dismiss Report
                      </button>

                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="space-y-3 text-xs pt-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-brand-emerald/15 rounded-full flex items-center justify-center text-brand-emerald">
                    <CheckCircle className="w-3.5 h-3.5 fill-brand-emerald text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-primary">ID Screened</p>
                    <p className="text-[10px] text-brand-on-surface-variant">Government identity verified</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-brand-emerald/15 rounded-full flex items-center justify-center text-brand-emerald">
                    <CheckCircle className="w-3.5 h-3.5 fill-brand-emerald text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-primary">Education Checked</p>
                    <p className="text-[10px] text-brand-on-surface-variant">Degrees cross-referenced</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-brand-emerald/15 rounded-full flex items-center justify-center text-brand-emerald">
                    <CheckCircle className="w-3.5 h-3.5 fill-brand-emerald text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-primary">Manual Profile Review</p>
                    <p className="text-[10px] text-brand-on-surface-variant">Screened by matching board</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Action bar at base */}
        <div className="bg-brand-surface-low border-t border-brand-outline/15 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onSendInterest(profile.id)}
              className={`flex-grow sm:flex-none px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                isInterested
                  ? "bg-brand-emerald text-white"
                  : "bg-brand-primary hover:bg-brand-primary-container text-white"
              }`}
            >
              {isInterested ? "Interest Sent ✓" : "Connect Now"}
            </button>
            
            <button
              onClick={() => onSaveProfile(profile.id)}
              className={`px-4 py-3 border rounded-sm text-xs font-semibold cursor-pointer transition-colors ${
                isSaved
                  ? "bg-[#eae8e3] border-brand-primary text-brand-primary"
                  : "border-brand-outline/30 text-brand-on-surface-variant hover:bg-brand-surface"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-brand-primary text-brand-primary" : ""}`} />
            </button>
          </div>

          <button
            onClick={() => onStartChat(profile)}
            className="w-full sm:w-auto bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary/5 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Write Custom Message
          </button>
        </div>

      </div>
    </div>
  );
}
