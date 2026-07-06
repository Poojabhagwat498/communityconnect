import React from "react";
import { Shield, Users, Calendar, Award, Lock, Sparkles, Heart, Share2, AtSign } from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onGetStarted: (initialMode?: "LOGIN" | "REGISTER") => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-brand-surface font-sans flex flex-col selection:bg-brand-outline-variant selection:text-brand-primary overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-surface/95 backdrop-blur-md border-b border-brand-outline/10 px-4 sm:px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full gap-4 overflow-hidden">
        <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-primary shrink-0">
          CommunityConnect
        </span>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => onGetStarted("LOGIN")}
            className="border border-brand-primary text-brand-primary hover:bg-brand-primary/5 font-bold text-[10px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-sm transition-all duration-300 cursor-pointer text-center"
          >
            Sign In
          </button>
          <button
            onClick={() => onGetStarted("REGISTER")}
            className="bg-brand-primary hover:bg-brand-primary-container text-brand-on-primary font-bold text-[10px] sm:text-xs uppercase tracking-wider px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer text-center"
          >
            Join Free
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Banner with Background Image */}
        <div 
          className="relative min-h-[85vh] bg-cover bg-center flex flex-col justify-center px-6 md:px-16 text-white py-16"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(87, 0, 19, 0.45), rgba(40, 0, 8, 0.85)), url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80')`
          }}
        >
          <div className="max-w-3xl mx-auto text-center md:text-left">
            <span className="inline-block bg-brand-gold text-brand-primary font-serif font-semibold tracking-wider text-xs px-4 py-1.5 uppercase rounded-sm mb-6 shadow-sm">
              Premium Matrimony
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
              Find your life partner within your community.
            </h1>
            <p className="text-white/90 text-base md:text-lg leading-relaxed mb-10 max-w-2xl font-light">
              Experience a matchmaking journey built on heritage, trust, and shared values. Designed for those seeking serious, lasting connections.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button
                onClick={() => onGetStarted("REGISTER")}
                className="w-full sm:w-auto bg-white hover:bg-brand-surface text-brand-primary font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-sm shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                Create Profile
              </button>
              <button
                onClick={() => onGetStarted("LOGIN")}
                className="w-full sm:w-auto bg-transparent border border-white hover:bg-white/15 text-white font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-sm transition-all duration-300 cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#f5f3ee] border-b border-brand-outline/10 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <p className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">50k<span className="text-brand-gold">+</span></p>
            <p className="text-xs text-brand-on-surface-variant uppercase tracking-wider font-medium">Verified Profiles</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">120<span className="text-brand-gold">+</span></p>
            <p className="text-xs text-brand-on-surface-variant uppercase tracking-wider font-medium">Communities</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">85%</p>
            <p className="text-xs text-brand-on-surface-variant uppercase tracking-wider font-medium">Match Accuracy</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">15k<span className="text-brand-gold">+</span></p>
            <p className="text-xs text-brand-on-surface-variant uppercase tracking-wider font-medium">Success Stories</p>
          </div>
        </div>
      </section>

      {/* Why CommunityConnect Section */}
      <section id="why-section" className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">
            Why CommunityConnect?
          </h2>
          <p className="text-brand-on-surface-variant text-base md:text-lg leading-relaxed font-light">
            We combine modern technology with traditional matchmaking principles to ensure your search for a life partner is dignified and effective.
          </p>
        </div>

        {/* Grid of Perks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Verified Profiles */}
          <div className="bg-white border border-brand-outline/10 p-8 rounded-sm shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-brand-emerald/10 rounded-sm flex items-center justify-center text-brand-emerald">
                <Shield className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold tracking-wider text-brand-emerald uppercase font-mono">Security First</p>
              <h3 className="font-serif text-xl font-bold text-brand-primary">Verified Profiles</h3>
              <p className="text-sm text-brand-on-surface-variant leading-relaxed">
                Every member undergoes a multi-step identity verification process. Our 'Verified Identity' badge ensures you are connecting with real people who share your serious intent.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-outline/5 space-y-2">
              <div className="flex items-center gap-2 text-xs text-brand-on-surface-variant font-medium">
                <span className="w-1.5 h-1.5 bg-brand-emerald rounded-full"></span>
                <span>Government ID Verification</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-brand-on-surface-variant font-medium">
                <span className="w-1.5 h-1.5 bg-brand-emerald rounded-full"></span>
                <span>Manual Profile Screening</span>
              </div>
            </div>
          </div>

          {/* 2. Niche Community Matching */}
          <div className="bg-brand-primary text-white p-8 rounded-sm shadow-md flex flex-col justify-between hover:-translate-y-1 transition-all">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center text-brand-gold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold leading-tight">Niche Community Matching</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Connect with individuals who share your specific cultural heritage, beliefs, and family values. Choose from thousands of community-focused profiles.
              </p>
            </div>
            <button 
              onClick={onGetStarted}
              className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold hover:text-white transition-colors cursor-pointer group text-left"
            >
              Explore Communities <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </button>
          </div>

          {/* 3. In-Person Events */}
          <div className="bg-[#f0eee9] border border-brand-outline/10 p-8 rounded-sm shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-brand-primary/5 rounded-sm flex items-center justify-center text-brand-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-primary">In-Person Events</h3>
              <p className="text-sm text-brand-on-surface-variant leading-relaxed">
                Exclusive, curated gatherings for our members to meet in a safe, professional, and relaxed environment. Engage face-to-face and find direct spark.
              </p>
            </div>
          </div>

          {/* 4. Priority Concierge Service */}
          <div className="bg-white border-2 border-brand-gold p-8 rounded-sm shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-sm flex items-center justify-center text-brand-gold">
                <Award className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold tracking-wider text-brand-gold uppercase font-mono">Elite Tier</p>
              <h3 className="font-serif text-xl font-bold text-brand-primary">Priority Concierge Service</h3>
              <p className="text-sm text-brand-on-surface-variant leading-relaxed">
                For those who value discretion and personalized assistance. Our dedicated matchmakers work directly with you and your family to find your perfect partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Story Section */}
      <section className="bg-brand-surface-container py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <div className="rounded-sm overflow-hidden shadow-xl aspect-16/10">
              <img
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80"
                alt="Sarah and David Matrimony Success"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Elegant Quote Overlay card */}
            <div className="absolute -bottom-8 -right-4 bg-white border-l-4 border-brand-primary p-6 shadow-lg max-w-sm rounded-sm">
              <p className="italic text-sm text-brand-on-surface leading-relaxed mb-3">
                "CommunityConnect prioritized our values, making the journey to finding each other effortless and respectful."
              </p>
              <p className="text-xs font-bold text-brand-primary tracking-wider uppercase">— Sarah & David</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pl-6 mt-8 lg:mt-0">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-primary leading-tight">
              Built for serious connections.
            </h2>
            <p className="text-brand-on-surface-variant leading-relaxed font-light text-base">
              We understand that marriage is a significant milestone. Our platform is tailored for individuals and families who view matchmaking as a journey of shared heritage and mutual respect.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 bg-brand-primary/5 rounded-sm flex items-center justify-center shrink-0 text-brand-primary">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-primary mb-1">Privacy First</h4>
                  <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                    Your photos and details are only visible to verified members you choose to interact with. Complete command over your digital privacy.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 bg-brand-primary/5 rounded-sm flex items-center justify-center shrink-0 text-brand-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-primary mb-1">Compatibility Engine</h4>
                  <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                    Advanced algorithms that prioritize lifestyle, ambition, and core family values to ensure long-term harmony.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-brand-surface border-t border-brand-outline/10 py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-primary leading-tight">
            Begin your story today.
          </h2>
          <p className="text-brand-on-surface-variant font-light text-base md:text-lg leading-relaxed">
            Join a community of like-minded professionals and families. Your life partner is closer than you think.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-4">
            <button
              onClick={() => onGetStarted("REGISTER")}
              className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary-container text-brand-on-primary font-bold px-10 py-4 rounded-sm shadow-md transition-colors cursor-pointer text-sm"
            >
              Create Free Profile
            </button>
            <button
              onClick={() => onGetStarted("LOGIN")}
              className="w-full sm:w-auto bg-transparent border border-brand-primary hover:bg-brand-primary/5 text-brand-primary font-bold px-10 py-4 rounded-sm transition-colors cursor-pointer text-sm"
            >
              Access Member Account
            </button>
          </div>
          <p className="text-xs text-brand-on-surface-variant/70 italic font-mono pt-2">
            No credit card required to explore. 100% secure.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#eae8e3] border-t border-brand-outline/20 py-16 px-6 text-brand-on-surface-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand block */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-bold text-brand-primary tracking-tight">
              CommunityConnect
            </span>
            <p className="text-sm font-light leading-relaxed max-w-sm">
              Elevating the matchmaking experience through trust and community. Connecting hearts across generations with elegance and safety.
            </p>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-brand-primary">Company</h4>
            <ul className="space-y-2 text-sm font-light">
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">About Us</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Success Stories</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Community Blog</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Careers</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-brand-primary">Support</h4>
            <ul className="space-y-2 text-sm font-light">
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Help Center</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Safety Tips</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Terms of Use</a></li>
            </ul>
          </div>

          {/* Social connections */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-brand-primary">Connect</h4>
            <div className="flex gap-2">
              <button className="w-10 h-10 bg-white hover:bg-brand-primary/10 rounded-sm flex items-center justify-center text-brand-primary transition-colors border border-brand-outline/10 shadow-sm cursor-pointer">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 bg-white hover:bg-brand-primary/10 rounded-sm flex items-center justify-center text-brand-primary transition-colors border border-brand-outline/10 shadow-sm cursor-pointer">
                <AtSign className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Copy bar */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-brand-outline/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>© 2026 CommunityConnect Matrimonial Services. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Security</a>
            <a href="#landing-page-root" className="hover:text-brand-primary transition-colors">Compliance</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
