import React, { useState } from "react";
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  User, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Heart, 
  Sparkles, 
  ArrowLeft, 
  AlertCircle, 
  CheckCircle,
  Eye,
  EyeOff,
  UserCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthPageProps {
  onBack: () => void;
  initialMode?: "LOGIN" | "REGISTER";
  onLoginSuccess: (role: "MEMBER" | "ADMIN", customUser?: {
    name: string;
    email: string;
    bio: string;
    degree: string;
    college: string;
    role: string;
    company: string;
    lifestyle: string[];
    photo: string;
  }) => void;
}

// Set of preset premium profile images for the registration avatar picker
const PRESET_AVATARS = [
  { id: "1", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", label: "Professional Groom" },
  { id: "2", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", label: "Modern Bride" },
  { id: "3", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80", label: "Classic Groom" },
  { id: "4", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80", label: "Elegant Bride" },
  { id: "5", url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80", label: "Siddharth (Default)" },
  { id: "6", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", label: "Contemporary Bride" }
];

export default function AuthPage({ onBack, initialMode = "LOGIN", onLoginSuccess }: AuthPageProps) {
  const [authMode, setAuthMode] = useState<"LOGIN" | "REGISTER">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // --- LOGIN STATES ---
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // --- REGISTER STATES ---
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regGender, setRegGender] = useState("Male");
  const [regCommunity, setRegCommunity] = useState("Iyer");
  const [regReligion, setRegReligion] = useState("Hindu");
  const [regLocation, setRegLocation] = useState("Mumbai, MH");
  const [regPhoto, setRegPhoto] = useState(PRESET_AVATARS[0].url);
  
  // Registration optional fields (to gamify onboarding right from registration!)
  const [regBio, setRegBio] = useState("");
  const [regDegree, setRegDegree] = useState("");
  const [regCollege, setRegCollege] = useState("");
  const [regRole, setRegRole] = useState("");
  const [regCompany, setRegCompany] = useState("");
  const [regLifestyle, setRegLifestyle] = useState<string[]>([]);

  // Toggle lifestyle selection
  const handleToggleLifestyle = (tag: string) => {
    setRegLifestyle(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Preset Account Quick-Login helper
  const handleQuickLogin = (email: string, pass: string) => {
    setLoginEmail(email);
    setLoginPassword(pass);
    setErrorMsg(null);
  };

  // Main Login Handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMsg("Please fill in both Email and Password fields.");
      return;
    }

    // Demo Admin logic
    if (loginEmail === "admin@communityconnect.org") {
      if (loginPassword === "admin123") {
        setSuccessMsg("Admin authentication successful! Accessing operations portal...");
        setTimeout(() => {
          onLoginSuccess("ADMIN");
        }, 1200);
      } else {
        setErrorMsg("Incorrect admin password. (Try 'admin123')");
      }
      return;
    }

    // Demo Member logic
    if (loginEmail === "member@communityconnect.org" || loginEmail === "siddharth@iyer.org") {
      setSuccessMsg("Welcome back, Siddharth Iyer! Loading your profile...");
      setTimeout(() => {
        onLoginSuccess("MEMBER");
      }, 1200);
      return;
    }

    // General fallback
    setSuccessMsg("Login successful! Entering community...");
    setTimeout(() => {
      onLoginSuccess("MEMBER");
    }, 1200);
  };

  // Main Registration Handler
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!regName.trim()) {
      setErrorMsg("Please enter your Full Name.");
      return;
    }
    if (!regEmail.trim() || !regPassword.trim()) {
      setErrorMsg("Please fill in both Email and Password to secure your account.");
      return;
    }

    setSuccessMsg(`Account created for ${regName} successfully! Accessing matches...`);
    setTimeout(() => {
      onLoginSuccess("MEMBER", {
        name: RegNameFormatter(regName),
        email: regEmail,
        bio: regBio,
        degree: regDegree,
        college: regCollege,
        role: regRole,
        company: regCompany,
        lifestyle: regLifestyle,
        photo: regPhoto
      });
    }, 1500);
  };

  // Helper helper
  const RegNameFormatter = (val: string) => {
    return val.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 select-none">
      
      {/* Back button */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-brand-primary-container transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Home
      </button>

      <div className="bg-white border border-brand-outline/10 rounded-sm shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
        
        {/* Left Informative Column (Branding & Trust) */}
        <div className="md:col-span-5 bg-brand-primary text-white p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle design patterns */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-x-12 -translate-y-12"></div>
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-brand-gold/10 rounded-full blur-xl -translate-x-12 translate-y-12"></div>

          <div className="space-y-6 relative z-10">
            <span className="text-serif text-xl font-bold tracking-tight text-brand-gold">
              CommunityConnect
            </span>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-bold leading-snug">
                Where Heritage Meets Modern Matchmaking
              </h3>
              <p className="text-white/80 text-xs leading-relaxed font-light">
                Join a secure, values-first circle of vetted families. Authenticate with verified credentials to safeguard respect and integrity.
              </p>
            </div>
          </div>

          {/* Core Trust Pillars */}
          <div className="space-y-4 pt-10 relative z-10">
            <div className="flex gap-3 items-start">
              <div className="bg-white/10 p-1.5 rounded-sm shrink-0">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <h5 className="font-serif text-xs font-bold text-brand-gold">Government ID Verification</h5>
                <p className="text-[10px] text-white/70 leading-relaxed font-light">Every active matches profile undergoes multi-factor screening.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="bg-white/10 p-1.5 rounded-sm shrink-0">
                <Heart className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <h5 className="font-serif text-xs font-bold text-brand-gold">Shared Values & Customs</h5>
                <p className="text-[10px] text-white/70 leading-relaxed font-light">Filter matches precisely by lineage, language, and cultural upbringing.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="bg-white/10 p-1.5 rounded-sm shrink-0">
                <Sparkles className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <h5 className="font-serif text-xs font-bold text-brand-gold">Onboarding Milestones</h5>
                <p className="text-[10px] text-white/70 leading-relaxed font-light">Complete verification, education, and bio triggers to earn trust points.</p>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-white/40 pt-8 border-t border-white/10 mt-6 font-mono">
            SECURE INTEGRITY CONTROL PROTOCOL v4.1
          </div>
        </div>

        {/* Right Active Interactive Auth Form Column */}
        <div className="md:col-span-7 p-8 flex flex-col justify-between">
          <div>
            
            {/* Form Toggle Tabs */}
            <div className="flex border-b border-brand-outline/10 mb-6">
              <button
                onClick={() => {
                  setAuthMode("LOGIN");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 text-center pb-3.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === "LOGIN"
                    ? "text-brand-primary border-b-2 border-brand-primary"
                    : "text-brand-on-surface-variant/55 hover:text-brand-primary"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setAuthMode("REGISTER");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 text-center pb-3.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  authMode === "REGISTER"
                    ? "text-brand-primary border-b-2 border-brand-primary"
                    : "text-brand-on-surface-variant/55 hover:text-brand-primary"
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Error Notification Block */}
            <AnimatePresence mode="wait">
              {errorMsg && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-sm text-xs mb-4 flex items-start gap-2.5 font-medium"
                >
                  <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}

              {successMsg && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-sm text-xs mb-4 flex items-start gap-2.5 font-semibold"
                >
                  <CheckCircle className="w-4.5 h-4.5 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Render Login Mode */}
            {authMode === "LOGIN" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-brand-on-surface-variant/40" />
                    <input
                      type="email"
                      placeholder="E.g., member@communityconnect.org"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Security Password
                    </label>
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[10px] text-brand-primary hover:underline font-bold"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 w-4.5 h-4.5 text-brand-on-surface-variant/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold uppercase tracking-wider py-3 rounded-sm transition-all duration-200 mt-2 cursor-pointer shadow-md"
                >
                  Sign In Securely
                </button>

                {/* Quick Simulation Access Shortcuts */}
                <div className="bg-[#fcfbf9] border border-brand-outline/10 p-3 rounded-sm mt-6">
                  <p className="text-[10px] font-bold text-brand-primary uppercase tracking-wider mb-2 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-brand-gold" />
                    Developer Rapid Simulation Access:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleQuickLogin("member@communityconnect.org", "password123")}
                      className="text-left p-1.5 rounded-sm border border-brand-outline/5 hover:border-brand-primary bg-white text-brand-on-surface hover:bg-brand-surface transition-colors cursor-pointer"
                    >
                      <span className="font-bold block text-brand-primary">Demo Member</span>
                      <span className="text-[9px] text-brand-on-surface-variant/70 block">Siddharth Iyer Account</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickLogin("admin@communityconnect.org", "admin123")}
                      className="text-left p-1.5 rounded-sm border border-brand-outline/5 hover:border-brand-primary bg-white text-brand-on-surface hover:bg-brand-surface transition-colors cursor-pointer"
                    >
                      <span className="font-bold block text-[#155e75]">Demo Security Admin</span>
                      <span className="text-[9px] text-brand-on-surface-variant/70 block">Review ID Uploads / Logs</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Render Register Mode */}
            {authMode === "REGISTER" && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                
                {/* Visual indicator of what registration achieves */}
                <div className="bg-[#f2f7f5] border border-[#d1e7dd] text-[#0f5132] p-2.5 rounded-sm text-[10px] font-medium flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-brand-emerald animate-pulse shrink-0" />
                  <span>Registering lets you build your own custom profile and tracks progress live in the side panel!</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-4.5 h-4.5 text-brand-on-surface-variant/40" />
                      <input
                        type="text"
                        placeholder="E.g., Arjun Kulkarni"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full text-xs pl-10 pr-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Gender
                    </label>
                    <select
                      value={regGender}
                      onChange={(e) => setRegGender(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="E.g., arjun@heritage.org"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Choose Password
                    </label>
                    <input
                      type="password"
                      placeholder="Minimum 6 characters"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none focus:border-brand-primary"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Religion
                    </label>
                    <input
                      type="text"
                      placeholder="Hindu"
                      value={regReligion}
                      onChange={(e) => setRegReligion(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      Caste / Community
                    </label>
                    <input
                      type="text"
                      placeholder="Kulkarni / Maratha"
                      value={regCommunity}
                      onChange={(e) => setRegCommunity(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80">
                      City / Location
                    </label>
                    <input
                      type="text"
                      placeholder="Pune, MH"
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-brand-outline/15 rounded-sm bg-[#ffffff] text-brand-on-surface"
                    />
                  </div>
                </div>

                {/* PREMIUM AVATAR SELECTOR (Gives a highly polished visual feel!) */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-brand-on-surface-variant/80 block">
                    Choose Your Avatar Portrait
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {PRESET_AVATARS.map((avatar) => (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() => setRegPhoto(avatar.url)}
                        className={`relative rounded-full overflow-hidden border-2 cursor-pointer transition-all aspect-square shrink-0 ${
                          regPhoto === avatar.url 
                            ? "border-brand-primary scale-110 shadow-md" 
                            : "border-transparent hover:border-brand-outline-variant hover:scale-105"
                        }`}
                        title={avatar.label}
                      >
                        <img 
                          src={avatar.url} 
                          alt={avatar.label} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                        {regPhoto === avatar.url && (
                          <div className="absolute inset-0 bg-brand-primary/20 flex items-center justify-center">
                            <CheckCircle className="w-4 h-4 text-white fill-brand-primary/40" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SEPARATOR AND EXTRAS to gamify instantly! */}
                <div className="border-t border-brand-outline/10 pt-4 mt-2">
                  <p className="text-[10px] font-bold text-brand-primary uppercase tracking-wider mb-3">
                    🚀 Onboarding Credentials (Pre-fill for Progress Boost)
                  </p>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70">
                        About Me / Bio
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Brief line about yourself, your career, and values..."
                        value={regBio}
                        onChange={(e) => setRegBio(e.target.value)}
                        className="w-full text-xs p-2 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest text-brand-on-surface focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block">
                          Highest Degree
                        </label>
                        <input
                          type="text"
                          placeholder="E.g., MBA Finance"
                          value={regDegree}
                          onChange={(e) => setRegDegree(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block">
                          Alma Mater / College
                        </label>
                        <input
                          type="text"
                          placeholder="E.g., IIM Bangalore"
                          value={regCollege}
                          onChange={(e) => setRegCollege(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block">
                          Professional Role
                        </label>
                        <input
                          type="text"
                          placeholder="E.g., Product Manager"
                          value={regRole}
                          onChange={(e) => setRegRole(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block">
                          Company / Workplace
                        </label>
                        <input
                          type="text"
                          placeholder="E.g., Tata Consultancy Services"
                          value={regCompany}
                          onChange={(e) => setRegCompany(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 border border-brand-outline/15 rounded-sm bg-brand-surface-lowest"
                        />
                      </div>
                    </div>

                    {/* Pre-select lifestyle choices */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider font-bold text-brand-on-surface-variant/70 block">
                        Select Diet & Habits
                      </label>
                      <div className="flex gap-1.5 flex-wrap">
                        {["Vegetarian", "Non-Vegetarian", "Vegan", "Teetotaler", "Non-Smoker"].map(tag => {
                          const selected = regLifestyle.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => handleToggleLifestyle(tag)}
                              className={`px-2 py-1 text-[10px] font-medium rounded-sm border cursor-pointer transition-colors ${
                                selected 
                                  ? "bg-brand-primary text-white border-brand-primary" 
                                  : "border-brand-outline/20 text-brand-on-surface-variant/80 hover:bg-brand-surface"
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-sm transition-all duration-200 mt-4 cursor-pointer shadow-md"
                >
                  Create Profile & View Matches
                </button>
              </form>
            )}

          </div>

          <div className="text-center text-[10px] text-brand-on-surface-variant/50 pt-4 border-t border-brand-outline/10">
            By accessing CommunityConnect, you verify you are of legal matrimonial age (21+ for men, 18+ for women).
          </div>
        </div>

      </div>

    </div>
  );
}
