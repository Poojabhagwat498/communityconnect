import React from "react";
import { Check, Sparkles, ShieldCheck, Star, Info } from "lucide-react";
import { motion } from "motion/react";

interface PricingPlansProps {
  currentPlan: string;
  onSelectPlan: (planName: string) => void;
}

export default function PricingPlans({ currentPlan, onSelectPlan }: PricingPlansProps) {
  const plans = [
    {
      id: "basic",
      name: "Basic Foundation",
      price: "₹0",
      period: "3 Months",
      description: "Ideal for exploring the community and understanding the core platform features.",
      features: [
        "Create verified profile",
        "Browse compatible members",
        "Send interest request to anyone",
        "Accept incoming invitations",
        "Basic safety screening indicators"
      ],
      perks: [
        "Standard safety screening checks",
        "Browse verified matrimony members",
        "Send unlimited interest invitations",
        "Basic support response"
      ],
      cta: "Current Free Account",
      isPremium: false,
      color: "border-brand-outline/20",
      accent: "text-brand-on-surface-variant",
      buttonBg: "border border-brand-outline/40 hover:bg-brand-surface text-brand-primary"
    },
    {
      id: "silver",
      name: "Silver Active Seeker",
      price: "₹3,400",
      period: "3 Months",
      description: "For active searchers seeking direct connection channels and detailed profile parameters.",
      features: [
        "Everything in Basic Foundation",
        "Unlock 15 direct contact details",
        "Express matching filters active",
        "Initiate premium priority chats",
        "Standard verification checks verified",
        "Highlight profile to compatible matches"
      ],
      perks: [
        "15 direct contact detail reveals",
        "Unlock express matching algorithms",
        "Priority profile search recommendations",
        "Premium direct chat access",
        "Verified trust badge checkmark"
      ],
      cta: "Upgrade to Silver",
      isPremium: true,
      color: "border-brand-outline/30 bg-[#fcfaf5]",
      accent: "text-brand-primary",
      buttonBg: "bg-brand-primary hover:bg-brand-primary-container text-white"
    },
    {
      id: "gold",
      name: "Gold Premium Excellence",
      price: "₹6,800",
      period: "3 Months",
      description: "Our gold-tier service designed for families seeking complete assistance and priority support.",
      features: [
        "Everything in Silver Active Seeker",
        "Unlock 40 direct contact details",
        "Dedicated Matchmaker consultation",
        "Unlimited custom messages with anyone",
        "Priority Trust-Safety Verification Badge",
        "Introductory parental introduction calls",
        "24/7 dedicated support representative"
      ],
      perks: [
        "40 direct contact detail reveals",
        "Personalised Matchmaker assistance",
        "Dedicated 24/7 Priority Support",
        "Parent-to-Parent connection calls",
        "Top priority profile visibility boost"
      ],
      cta: "Select Gold Plan",
      isPremium: true,
      isGold: true,
      color: "border-2 border-brand-gold bg-white relative",
      accent: "text-brand-gold",
      buttonBg: "bg-brand-gold hover:bg-[#c29e2f] text-brand-primary font-bold"
    }
  ];

  return (
    <div id="pricing-plans-root" className="max-w-6xl mx-auto px-4 py-8 pb-24 font-sans">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold font-mono">Premium Access</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-primary">
          Choose the perfect path to your life partner.
        </h2>
        <p className="text-brand-on-surface-variant font-light text-xs sm:text-sm leading-relaxed">
          All plans are designed to guarantee high-integrity, serious interactions with complete privacy control.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const isActive = currentPlan.toLowerCase() === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`rounded-sm p-8 shadow-sm flex flex-col justify-between transition-all duration-300 ${plan.color} ${
                plan.isGold ? "shadow-md hover:shadow-lg" : "hover:shadow-md"
              }`}
            >
              {plan.isGold && (
                <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-primary text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm shadow flex items-center gap-1">
                  <Star className="w-3 h-3 fill-brand-primary" />
                  Most Selected Plan
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 relative">
                    <p className="text-xs uppercase tracking-wider text-brand-on-surface-variant font-semibold">
                      {plan.name}
                    </p>
                    
                    {/* Interactive Hover Tooltip Trigger */}
                    <div className="relative group/tooltip cursor-help inline-block">
                      <Info className="w-4 h-4 text-brand-on-surface-variant/50 hover:text-brand-primary transition-colors" />
                      
                      {/* Tooltip Box */}
                      <div className="absolute right-0 top-6 w-64 bg-brand-primary text-white text-xs rounded-sm p-4 shadow-xl border border-brand-gold/30 hidden group-hover/tooltip:block z-50 pointer-events-none transition-all duration-200">
                        <div className="space-y-2">
                          <p className="font-bold text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1">
                            <Sparkles className="w-3 h-3 fill-brand-gold text-brand-gold" />
                            Premium Perks Breakdown
                          </p>
                          <hr className="border-brand-gold/15" />
                          <ul className="space-y-1.5 text-left">
                            {plan.perks.map((perk, perkIdx) => (
                              <li key={perkIdx} className="flex items-start gap-1.5 text-[11px] leading-tight">
                                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0 mt-1" />
                                <span className="text-brand-surface/90 font-medium">{perk}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {/* Triangle arrow at the top right */}
                        <div className="absolute -top-1 right-1 w-2 h-2 bg-brand-primary transform rotate-45 border-t border-l border-brand-gold/30" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-4xl font-bold text-brand-primary">{plan.price}</span>
                    <span className="text-xs text-brand-on-surface-variant">/ {plan.period}</span>
                  </div>
                  <p className="text-xs text-brand-on-surface-variant font-light leading-relaxed pt-2">
                    {plan.description}
                  </p>
                </div>

                <hr className="border-brand-outline/10" />

                {/* Features List */}
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-wider text-brand-primary font-bold">What's Included</p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-brand-on-surface">
                        <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                        <span className="font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-6 border-t border-brand-outline/5">
                <button
                  onClick={() => !isActive && onSelectPlan(plan.name)}
                  disabled={isActive}
                  className={`w-full py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${plan.buttonBg} ${
                    isActive ? "bg-brand-surface-container text-brand-on-surface-variant cursor-default border border-transparent shadow-inner font-semibold opacity-70" : ""
                  }`}
                >
                  {isActive ? "Your Active Plan" : plan.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Policy Guarantee Banner */}
      <div className="mt-16 bg-[#f5f3ee] border border-brand-outline/15 rounded-sm p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-emerald shrink-0 border border-brand-outline/10 shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-brand-primary">100% Trust Guarantee</h4>
            <p className="text-xs text-brand-on-surface-variant leading-relaxed max-w-xl">
              Should you decide to close your account, we offer pro-rata refunds for active seekers within 14 days of upgrade. No questions asked.
            </p>
          </div>
        </div>
        <button className="text-xs font-bold text-brand-primary uppercase tracking-wider hover:underline cursor-pointer">
          Read Refund Policy &rarr;
        </button>
      </div>
    </div>
  );
}
