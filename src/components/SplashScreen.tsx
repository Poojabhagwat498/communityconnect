import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import confetti from "canvas-confetti";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Finding Perfect Matches...");
  const [isCompleted, setIsCompleted] = useState(false);
  const [logoGlow, setLogoGlow] = useState(false);

  // Status text progression based on progress percentage
  useEffect(() => {
    if (progress < 28) {
      setLoadingText("Finding Perfect Matches...");
    } else if (progress < 55) {
      setLoadingText("Verifying Credentials & Profiles...");
    } else if (progress < 80) {
      setLoadingText("Connecting Community Families...");
    } else {
      setLoadingText("Preparing Your Sacred Journey...");
    }
  }, [progress]);

  // Loading progress interval (completes in ~5.5s)
  useEffect(() => {
    const startTime = Date.now();
    const duration = 5200; // 5.2 seconds for progress bar

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const computedProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(computedProgress);

      if (computedProgress >= 100) {
        clearInterval(timer);
        triggerEndSequence();
      }
    }, 40);

    return () => clearInterval(timer);
  }, []);

  const triggerEndSequence = () => {
    // 1. Trigger brief logo glow pulse
    setLogoGlow(true);

    // 2. Explode elegant multi-color heart-themed confetti
    setTimeout(() => {
      // Elegant blast from the center
      confetti({
        particleCount: 140,
        spread: 100,
        origin: { y: 0.55 },
        colors: ["#D4AF37", "#FFB7C5", "#FF69B4", "#570013", "#1b3d36", "#FFFFFF"],
        gravity: 0.85,
        scalar: 1.1,
      });

      // Side bursts for extra cinematic quality
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ["#D4AF37", "#FFB7C5", "#FF69B4"],
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ["#D4AF37", "#FFB7C5", "#FF69B4"],
        });
      }, 150);
    }, 200);

    // 3. Smooth blur fade transition out of splash screen
    setTimeout(() => {
      setIsCompleted(true);
      setTimeout(() => {
        onComplete();
      }, 900); // Allow exit blur animation to complete
    }, 1100);
  };

  // Generate 24 random initial golden dust particles moving towards center (100, 95)
  const incomingParticles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i * 15 * Math.PI) / 180;
      const distance = 160 + Math.random() * 80;
      const startX = Math.cos(angle) * distance;
      const startY = Math.sin(angle) * distance;
      temp.push({
        id: i,
        startX,
        startY,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 1.2,
        size: 2 + Math.random() * 3
      });
    }
    return temp;
  }, []);

  // Generate 18 floating romantic background sparks and hearts
  const floatingSparks = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 18; i++) {
      temp.push({
        id: i,
        left: `${5 + Math.random() * 90}%`,
        bottom: `${-10 - Math.random() * 10}%`,
        size: 8 + Math.random() * 14,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 5,
        type: i % 3 === 0 ? "heart" : "sparkle"
      });
    }
    return temp;
  }, []);

  return (
    <AnimatePresence>
      {!isCompleted && (
        <motion.div
          id="splash-screen-container"
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center overflow-hidden bg-white select-none"
          exit={{ 
            opacity: 0, 
            filter: "blur(20px)",
            scale: 1.05,
            transition: { duration: 0.85, ease: [0.43, 0.13, 0.23, 0.96] } 
          }}
        >
          {/* Moving luxurious Rose Gold and Royal Blue gradient backgrounds */}
          <div 
            className="absolute inset-0 opacity-[0.24] pointer-events-none transition-all duration-1000"
            style={{
              background: "radial-gradient(circle at 15% 15%, #FFB7C5 0%, transparent 45%), radial-gradient(circle at 85% 85%, #4169E1 0%, transparent 45%), radial-gradient(circle at 50% 50%, #FFFDF0 0%, #FFFFFF 100%)",
              backgroundSize: "200% 200%",
              animation: "gradientMotion 12s ease-in-out infinite"
            }}
          />

          {/* Inline custom CSS for hardware accelerated complex animations */}
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes gradientMotion {
              0% { background-position: 0% 50% }
              50% { background-position: 100% 50% }
              100% { background-position: 0% 50% }
            }
            @keyframes softPulse {
              0%, 100% { transform: scale(1); opacity: 0.4; }
              50% { transform: scale(1.05); opacity: 0.7; }
            }
            .metallic-text-gold {
              background: linear-gradient(135deg, #B38728 0%, #FBF5B7 25%, #DAA520 50%, #FBF5B7 75%, #AA7C11 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .glow-filter-gold {
              filter: drop-shadow(0 0 12px rgba(212, 175, 55, 0.4));
            }
          ` }} />

          {/* Floating sparks and hearts in the background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {floatingSparks.map((spark) => (
              <motion.div
                key={spark.id}
                initial={{ y: "100vh", opacity: 0, x: 0 }}
                animate={{
                  y: "-110vh",
                  opacity: [0, 0.8, 0.8, 0],
                  x: [0, Math.sin(spark.id) * 40, -Math.sin(spark.id) * 40, 0],
                }}
                transition={{
                  duration: spark.duration,
                  delay: spark.delay,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute text-brand-gold/30"
                style={{
                  left: spark.left,
                  width: spark.size,
                  height: spark.size,
                }}
              >
                {spark.type === "heart" ? (
                  <Heart className="w-full h-full fill-current text-rose-300/40" />
                ) : (
                  <Sparkles className="w-full h-full text-brand-gold/45" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Central Logo and Circle Interactive Stage */}
          <div className="relative flex flex-col items-center justify-center z-10 scale-90 sm:scale-100">
            
            {/* Logo Wrapper with conditional completion glow */}
            <motion.div
              animate={{ 
                scale: logoGlow ? 1.08 : 1,
                filter: logoGlow ? "drop-shadow(0 0 35px rgba(212, 175, 55, 0.8))" : "drop-shadow(0 4px 15px rgba(0, 0, 0, 0.02))"
              }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              className={`relative w-64 h-64 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-2xl ${logoGlow ? 'glow-filter-gold' : ''}`}
            >
              {/* Rotating abstract circular ring backplane */}
              <div 
                className="absolute inset-2 border border-brand-gold/15 rounded-full"
                style={{ animation: "softPulse 6s ease-in-out infinite" }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-dashed border-royal-blue/10 rounded-full"
              />

              {/* Step 2: Incoming Golden Dust Particles converging to center */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                {incomingParticles.map((particle) => (
                  <motion.circle
                    key={particle.id}
                    cx="128"
                    cy="128"
                    r={particle.size}
                    fill="#D4AF37"
                    initial={{ x: particle.startX, y: particle.startY, opacity: 0 }}
                    animate={{ x: 0, y: -15, opacity: [0, 1, 1, 0] }}
                    transition={{
                      delay: particle.delay,
                      duration: particle.duration,
                      ease: [0.16, 1, 0.3, 1],
                      repeat: Infinity,
                      repeatDelay: 0.5
                    }}
                  />
                ))}
              </svg>

              {/* Main SVG: Heart Path and Interlocking Wedding Rings */}
              <svg 
                viewBox="0 0 200 200" 
                className="w-56 h-56 relative overflow-visible"
              >
                <defs>
                  {/* Luxury metallic gold gradient */}
                  <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#AA7C11" />
                    <stop offset="25%" stopColor="#FBF5B7" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="75%" stopColor="#FFFDD0" />
                    <stop offset="100%" stopColor="#B38728" />
                  </linearGradient>

                  {/* Elegant rose gold gradient */}
                  <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B76E79" />
                    <stop offset="40%" stopColor="#FFD1DC" />
                    <stop offset="70%" stopColor="#E0B0FF" />
                    <stop offset="100%" stopColor="#B76E79" />
                  </linearGradient>

                  {/* Royal deep blue gradient */}
                  <linearGradient id="royalBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                </defs>

                {/* Step 3: Heart Shape - Animated symmetric curved lines */}
                {/* Left curve */}
                <motion.path
                  d="M 100,150 C 60,115 32,92 32,60 C 32,35 52,15 77,15 C 91,15 100,26 100,34"
                  fill="none"
                  stroke="url(#roseGold)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.4, duration: 2.2, ease: [0.43, 0.13, 0.23, 0.96] }}
                />

                {/* Right curve */}
                <motion.path
                  d="M 100,150 C 140,115 168,92 168,60 C 168,35 148,15 123,15 C 109,15 100,26 100,34"
                  fill="none"
                  stroke="url(#royalBlue)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.4, duration: 2.2, ease: [0.43, 0.13, 0.23, 0.96] }}
                />

                {/* Step 4: Inside the heart - Two rotating and interlocking wedding rings */}
                {/* Ring 1 (Left-oriented) */}
                <motion.g
                  initial={{ scale: 0, rotate: -180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 15, opacity: 1 }}
                  transition={{ delay: 2.0, duration: 1.6, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  {/* Subtle drop shadow */}
                  <circle
                    cx="88"
                    cy="85"
                    r="19"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeOpacity="0.08"
                    transform="translate(1, 2)"
                  />
                  <circle
                    cx="88"
                    cy="85"
                    r="19"
                    fill="none"
                    stroke="url(#goldMetallic)"
                    strokeWidth="3.5"
                  />
                  {/* Shiny diamond mount on left ring */}
                  <polygon
                    points="88,61 92,66 88,71 84,66"
                    fill="#FFFFFF"
                    stroke="#D4AF37"
                    strokeWidth="0.5"
                  />
                </motion.g>

                {/* Ring 2 (Right-oriented, interlocking) */}
                <motion.g
                  initial={{ scale: 0, rotate: 180, opacity: 0 }}
                  animate={{ scale: 1, rotate: -15, opacity: 1 }}
                  transition={{ delay: 2.2, duration: 1.6, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  {/* Subtle drop shadow */}
                  <circle
                    cx="112"
                    cy="85"
                    r="19"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3.5"
                    strokeOpacity="0.08"
                    transform="translate(1, 2)"
                  />
                  <circle
                    cx="112"
                    cy="85"
                    r="19"
                    fill="none"
                    stroke="url(#goldMetallic)"
                    strokeWidth="3.5"
                  />
                  {/* Intricate pattern overlay */}
                  <circle
                    cx="112"
                    cy="85"
                    r="16"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="0.5"
                    strokeDasharray="2 3"
                    strokeOpacity="0.75"
                  />
                </motion.g>

                {/* Sparkling star bursts around interlocking center */}
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.2, 0.9, 1], opacity: [0, 1, 1, 1] }}
                  transition={{ delay: 3.2, duration: 0.8 }}
                >
                  <path 
                    d="M 100,68 L 100,78 M 95,73 L 105,73 M 97,70 L 103,76 M 97,76 L 103,70" 
                    stroke="#D4AF37" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                  />
                </motion.g>
              </svg>

              {/* Shimmer light sweep bar that crosses over the logo */}
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "200%" }}
                transition={{ delay: 3.5, duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
                className="absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 z-20 pointer-events-none"
              />
            </motion.div>

            {/* Step 6: Brand Name text fade-in */}
            <div className="text-center mt-8 space-y-2">
              <motion.h1
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 2.8, duration: 0.8, ease: "easeOut" }}
                className="font-serif text-3xl sm:text-4xl font-bold tracking-wide text-brand-primary drop-shadow-xs"
              >
                Community <span className="metallic-text-gold font-normal italic">Matrimony</span>
              </motion.h1>

              {/* Step 7: Subtitle text */}
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 0.85 }}
                transition={{ delay: 3.3, duration: 0.8, ease: "easeOut" }}
                className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-brand-on-surface-variant font-medium"
              >
                Connecting Hearts • Building Families
              </motion.p>
            </div>

            {/* Step 11: Glowing Glassmorphic Horizontal Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.6, duration: 0.7 }}
              className="mt-12 w-64 flex flex-col items-center space-y-3"
            >
              {/* Glassmorphic progress track */}
              <div className="relative w-full h-1.5 bg-[#FAF8F5] border border-brand-outline/10 rounded-full overflow-hidden shadow-inner">
                {/* Glowing fill */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 rounded-full bg-gradient-to-r from-brand-gold via-brand-primary to-brand-gold-container"
                  style={{ 
                    width: `${progress}%`,
                    boxShadow: "0 0 10px rgba(212, 175, 55, 0.6)"
                  }}
                  transition={{ ease: "easeOut" }}
                />
              </div>

              {/* Step 12: Changing Loading & Percentage Counter */}
              <div className="flex items-center justify-between w-full text-[10px] font-bold uppercase tracking-wider text-brand-on-surface-variant/80">
                <span className="animate-pulse">{loadingText}</span>
                <span className="font-mono text-brand-gold bg-[#FAF8F5] border border-brand-outline/5 px-1.5 py-0.5 rounded-sm">
                  {progress}%
                </span>
              </div>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
