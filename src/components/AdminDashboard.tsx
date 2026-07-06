import React, { useState } from "react";
import { ShieldAlert, CheckCircle, XCircle, TrendingUp, Users, ShieldCheck, Activity, Award, ArrowUpRight, BarChart3, Clock, Loader2, Sparkles } from "lucide-react";
import { DocumentSubmission, AdminActivity } from "../types";
import { motion } from "motion/react";
import RegistrationsChart from "./RegistrationsChart";

interface AdminDashboardProps {
  submissions: DocumentSubmission[];
  activities: AdminActivity[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export default function AdminDashboard({
  submissions,
  activities,
  onApprove,
  onReject
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"REVIEWS" | "ANALYTICS">("REVIEWS");
  const [selectedSubId, setSelectedSubId] = useState<string | null>(
    submissions.length > 0 ? submissions[0].id : null
  );

  const selectedSub = submissions.find((s) => s.id === selectedSubId);

  // Statistics Metrics
  const metrics = [
    { label: "Total Members", value: "48,251", change: "+12% this month", icon: Users, color: "text-brand-primary bg-brand-primary/5" },
    { label: "Total Verified", value: "39,120", change: "+18% this month", icon: ShieldCheck, color: "text-brand-emerald bg-brand-emerald/10" },
    { label: "Active Matches", value: "8,452", change: "+24% this month", icon: Activity, color: "text-blue-600 bg-blue-50" },
    { label: "Total Revenue", value: "₹34.5L", change: "+15% this month", icon: Award, color: "text-brand-gold bg-brand-gold/10" }
  ];

  // Top communities data
  const topCommunities = [
    { name: "Aggarwal", count: 12400, percentage: 85 },
    { name: "Brahmin", count: 10100, percentage: 70 },
    { name: "Kshatriya", count: 8200, percentage: 55 },
    { name: "Shafi", count: 5400, percentage: 38 }
  ];

  // Growth Trend Chart Data
  // SVG Area calculations
  const chartData = [24000, 28000, 31000, 35000, 39120];
  const chartLabels = ["Jun", "Jul", "Aug", "Sep", "Oct"];

  return (
    <div id="admin-dashboard-root" className="max-w-6xl mx-auto px-4 py-6 pb-24 font-sans">
      
      {/* Title Header with tab togglers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-brand-outline/10 pb-4">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-primary">
            CC Trust & Operations Center
          </h2>
          <p className="text-xs text-brand-on-surface-variant font-light">
            Real-time regulatory compliance, manual reviews, and telemetry analysis.
          </p>
        </div>

        <div className="flex bg-brand-surface-low border border-brand-outline/10 p-1 rounded-sm self-start md:self-center">
          <button
            onClick={() => setActiveTab("REVIEWS")}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer transition-all ${
              activeTab === "REVIEWS" ? "bg-brand-primary text-white" : "text-brand-on-surface-variant hover:bg-brand-surface"
            }`}
          >
            Identity Reviews ({submissions.filter(s => s.status === "PENDING").length})
          </button>
          <button
            onClick={() => setActiveTab("ANALYTICS")}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer transition-all ${
              activeTab === "ANALYTICS" ? "bg-brand-primary text-white" : "text-brand-on-surface-variant hover:bg-brand-surface"
            }`}
          >
            Telemetry & Analytics
          </button>
        </div>
      </div>

      {/* RENDER TAB 1: REVIEWS */}
      {activeTab === "REVIEWS" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Review Queue List */}
          <div className="lg:col-span-4 bg-white border border-brand-outline/10 p-4 rounded-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-brand-primary pb-2 border-b border-brand-outline/5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-outline" />
              Pending Submissions
            </h3>

            <div className="space-y-2.5 max-h-[500px] overflow-y-auto">
              {submissions.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubId(sub.id)}
                  className={`w-full text-left p-3.5 rounded-sm border transition-all flex items-center justify-between cursor-pointer ${
                    selectedSubId === sub.id
                      ? "border-brand-primary bg-brand-surface"
                      : "border-brand-outline/10 bg-white hover:bg-brand-surface-low"
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-serif text-sm font-bold text-brand-primary">{sub.memberName}</p>
                    <p className="text-[10px] text-brand-on-surface-variant font-medium">{sub.docType} &bull; {sub.docNumber}</p>
                    <p className="text-[9px] text-brand-on-surface-variant/70 italic">{sub.submittedAt}</p>
                  </div>

                  <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-1 rounded-sm ${
                    sub.status === "PENDING"
                      ? "bg-amber-100 text-amber-800"
                      : sub.status === "APPROVED"
                      ? "bg-brand-emerald/10 text-brand-emerald"
                      : "bg-red-100 text-red-800"
                  }`}>
                    {sub.status}
                  </span>
                </button>
              ))}

              {submissions.length === 0 && (
                <div className="text-center py-12 text-brand-on-surface-variant/60">
                  <CheckCircle className="w-8 h-8 mx-auto text-brand-emerald mb-2" />
                  <p className="text-xs font-semibold">Queue Fully Cleared</p>
                  <p className="text-[10px] font-light mt-1">No pending documents to review currently.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Selected Review Detail (Screen 8) */}
          <div className="lg:col-span-8 bg-white border border-brand-outline/10 p-4 sm:p-6 rounded-sm shadow-sm space-y-6 overflow-hidden max-w-full">
            {selectedSub ? (
              <div className="space-y-6">
                
                {/* Header Profile Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-outline/5 pb-4">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider bg-brand-gold/15 text-brand-primary font-bold px-2 py-0.5 rounded-sm">
                      Identity Review Queue
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-brand-primary">{selectedSub.memberName}</h3>
                    <p className="text-xs text-brand-on-surface-variant font-medium">
                      Date of Birth: <span className="font-bold text-brand-primary">{selectedSub.dob}</span> &bull; Gender: <span className="font-bold text-brand-primary">{selectedSub.gender}</span>
                    </p>
                  </div>
                  <span className="text-xs text-brand-on-surface-variant/80 font-mono italic">
                    Submitted {selectedSub.submittedAt}
                  </span>
                </div>

                {/* Verification Document Image Mockups */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Front image card */}
                  <div className="space-y-1.5">
                    <p className="text-[10px] uppercase tracking-widest text-brand-on-surface-variant font-bold">Front Card Document</p>
                    <div className="border border-brand-outline/15 rounded-sm aspect-16/10 bg-[#eae8e3] overflow-hidden relative group">
                      <img
                        src={selectedSub.frontImage}
                        alt="Aadhaar Front View"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      {/* Aadhaar Vector UI overlay inside card mock */}
                      <div className="absolute inset-0 bg-white/10 flex flex-col justify-between p-4 text-xs font-mono select-none">
                        <div className="flex justify-between items-start text-[8px] bg-white/95 p-1 rounded border border-brand-outline/10 max-w-[190px]">
                          <div>
                            <p className="font-bold text-brand-primary font-serif">GOVERNMENT OF INDIA</p>
                            <p className="font-bold">{selectedSub.memberName}</p>
                            <p>DOB: {selectedSub.dob}</p>
                            <p>GENDER: {selectedSub.gender}</p>
                          </div>
                          <div className="w-8 h-10 bg-brand-surface border shrink-0"></div>
                        </div>
                        <p className="text-center font-bold text-base tracking-widest bg-white/90 p-1 border border-brand-outline/10 text-brand-primary">
                          {selectedSub.docNumber}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Back image card */}
                  <div className="space-y-1.5">
                    <p className="text-[10px] uppercase tracking-widest text-brand-on-surface-variant font-bold">Back Card Document</p>
                    <div className="border border-brand-outline/15 rounded-sm aspect-16/10 bg-[#eae8e3] overflow-hidden relative group">
                      <img
                        src={selectedSub.backImage}
                        alt="Aadhaar Back View"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      {/* Aadhaar Vector back address overlay */}
                      <div className="absolute inset-0 bg-white/10 flex flex-col justify-between p-4 text-[7px] font-mono select-none">
                        <div className="bg-white/95 p-1.5 rounded border border-brand-outline/10 max-w-[200px]">
                          <p className="font-bold border-b border-brand-outline/10 pb-0.5 mb-1 text-brand-primary">ADDRESS REGISTER</p>
                          <p>To: 401, Harmony Crest, Pali Hill, Bandra West, Mumbai, Maharashtra - 400050</p>
                        </div>
                        <p className="text-[9px] font-bold bg-white/95 p-1 rounded border self-end">UNIQUE INDENT NO: CC-85942-A</p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Gemini AI OCR Automated Assistant Insights Panel */}
                <div className="bg-brand-surface border border-brand-gold/30 p-5 rounded-sm space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-brand-gold/5 rounded-full blur-xl pointer-events-none"></div>
                  
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-gold animate-pulse fill-brand-gold" />
                    <h4 className="font-serif text-sm font-bold text-brand-primary">Gemini trust & safety companion</h4>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-[#e0f2fe] text-[#0369a1] font-mono font-bold px-2 py-0.5 rounded-sm">
                      OCR Match Confidence: {selectedSub.confidence || 98}%
                    </span>
                    <span className="text-xs text-brand-emerald font-bold flex items-center gap-1 font-mono">
                      <CheckCircle className="w-3.5 h-3.5 fill-brand-emerald text-white" /> Name Verification matches profile
                    </span>
                  </div>

                  <p className="text-xs text-brand-on-surface-variant font-light leading-relaxed pl-3.5 border-l-2 border-brand-gold italic">
                    "{selectedSub.notes || "System verification: Document signature matches profile parameters. Name matched exactly: '" + selectedSub.memberName + "'. No digital tampering or photo edits detected. Recommended verdict: APPROVED."}"
                  </p>
                </div>

                {/* Manual Decision Buttons Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-brand-outline/15">
                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <button
                      onClick={() => onApprove(selectedSub.id)}
                      disabled={selectedSub.status !== "PENDING"}
                      className="bg-brand-emerald hover:bg-brand-emerald/90 disabled:bg-brand-outline/30 text-white px-4 sm:px-6 py-3 sm:py-3.5 min-h-[44px] rounded-sm text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm flex-1 min-w-0 w-full whitespace-normal break-words text-center"
                    >
                      <CheckCircle className="w-4 h-4 fill-white text-brand-emerald shrink-0" />
                      Approve Document
                    </button>
                    <button
                      onClick={() => onReject(selectedSub.id)}
                      disabled={selectedSub.status !== "PENDING"}
                      className="bg-red-600 hover:bg-red-700 disabled:bg-brand-outline/30 text-white px-4 sm:px-6 py-3 sm:py-3.5 min-h-[44px] rounded-sm text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-sm flex-1 min-w-0 w-full whitespace-normal break-words text-center"
                    >
                      <XCircle className="w-4 h-4 shrink-0" />
                      Reject Document
                    </button>
                  </div>

                  <span className={`text-xs font-mono font-bold uppercase md:text-right ${
                    selectedSub.status === "PENDING"
                      ? "text-amber-600 animate-pulse"
                      : selectedSub.status === "APPROVED"
                      ? "text-brand-emerald"
                      : "text-red-600"
                  }`}>
                    Review status: {selectedSub.status}
                  </span>
                </div>

              </div>
            ) : (
              <div className="text-center py-24 text-brand-on-surface-variant/65">
                <CheckCircle className="w-12 h-12 text-brand-emerald mx-auto opacity-35 mb-3" />
                <h4 className="font-serif text-lg font-bold text-brand-primary">Review Completed</h4>
                <p className="text-xs font-light max-w-sm mx-auto leading-relaxed mt-1">
                  All pending document reviews have been processed. New submissions will show up in the left queue.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* RENDER TAB 2: ANALYTICS */}
      {activeTab === "ANALYTICS" && (
        <div className="space-y-8">
          
          {/* Key Metric cards row (KPIs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric, i) => (
              <div key={i} className="bg-white border border-brand-outline/10 p-5 rounded-sm shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-brand-on-surface-variant/90 font-medium uppercase tracking-wider">
                    {metric.label}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${metric.color}`}>
                    <metric.icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <p className="font-serif text-2xl font-bold text-brand-primary">{metric.value}</p>
                  <p className="text-[10px] text-brand-emerald font-semibold font-mono flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {metric.change}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* D3 User Onboarding Timeline velocity (Last 7 Days) */}
          <div className="mt-8">
            <RegistrationsChart />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8">
            
            {/* Visual Growth Trend Chart Card (Screen 9) */}
            <div className="lg:col-span-8 bg-white border border-brand-outline/10 p-6 rounded-sm shadow-sm space-y-6 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 border-b border-brand-outline/5">
                <div>
                  <h4 className="font-serif text-lg font-bold text-brand-primary">Growth Trends</h4>
                  <p className="text-xs text-brand-on-surface-variant font-light">Verified user onboarding trend month-over-month.</p>
                </div>
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded-sm">
                  Active Seeking
                </span>
              </div>

              {/* Handcrafted Responsive High-Contrast SVG Trend Chart */}
              <div className="relative h-64 w-full">
                <svg className="w-full h-full" viewBox="0 0 500 220" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#eae8e3" strokeDasharray="3,3" />
                  <line x1="0" y1="70" x2="500" y2="70" stroke="#eae8e3" strokeDasharray="3,3" />
                  <line x1="0" y1="120" x2="500" y2="120" stroke="#eae8e3" strokeDasharray="3,3" />
                  <line x1="0" y1="170" x2="500" y2="170" stroke="#eae8e3" strokeDasharray="3,3" />

                  {/* Shaded Area under the curve */}
                  <path
                    d="M 20 200 L 125 170 L 250 140 L 375 100 L 480 50 L 480 200 Z"
                    fill="url(#gradient-maroon)"
                    opacity="0.15"
                  />

                  {/* Main Line */}
                  <path
                    d="M 20 200 L 125 170 L 250 140 L 375 100 L 480 50"
                    fill="none"
                    stroke="#570013"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Circular Nodes */}
                  <circle cx="20" cy="200" r="5" fill="#570013" stroke="#fff" strokeWidth="2" />
                  <circle cx="125" cy="170" r="5" fill="#570013" stroke="#fff" strokeWidth="2" />
                  <circle cx="250" cy="140" r="5" fill="#570013" stroke="#fff" strokeWidth="2" />
                  <circle cx="375" cy="100" r="5" fill="#570013" stroke="#fff" strokeWidth="2" />
                  <circle cx="480" cy="50" r="6" fill="#D4AF37" stroke="#fff" strokeWidth="2" />

                  {/* Interactive Tooltip Overlay mockup */}
                  <g transform="translate(400, 15)">
                    <rect width="90" height="30" rx="3" fill="#570013" />
                    <text x="45" y="18" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">Oct: 39,120 Verf</text>
                  </g>

                  {/* Definitions for Gradient */}
                  <defs>
                    <linearGradient id="gradient-maroon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#570013" />
                      <stop offset="100%" stopColor="#fbf9f4" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* X-Axis labels under chart */}
                <div className="flex justify-between text-[10px] font-mono text-brand-on-surface-variant/75 pt-3">
                  <span>Jun (24k)</span>
                  <span>Jul (28k)</span>
                  <span>Aug (31k)</span>
                  <span>Sep (35k)</span>
                  <span className="font-bold text-brand-primary">Oct (39.1k)</span>
                </div>
              </div>

              <p className="text-[11px] text-brand-on-surface-variant/80 italic font-light pt-2">
                * Data aggregates live from verified National Aadhaar & PAN registries. Matching index currently running at peak efficiency.
              </p>
            </div>

            {/* Right Panel: Top Communities & Activities */}
            <div className="lg:col-span-4 bg-white border border-brand-outline/10 p-6 rounded-sm shadow-sm space-y-6 flex flex-col justify-between">
              
              {/* Top Community signups */}
              <div className="space-y-4">
                <div className="border-b border-brand-outline/5 pb-2">
                  <h4 className="font-serif text-base font-bold text-brand-primary">Top Communities</h4>
                  <p className="text-[10px] text-brand-on-surface-variant font-light">Onboarded user cultural distribution.</p>
                </div>

                <div className="space-y-3.5 text-xs">
                  {topCommunities.map((community, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between font-medium">
                        <span className="text-brand-on-surface-variant">{community.name}</span>
                        <span className="font-bold text-brand-primary">{(community.count / 1000).toFixed(1)}k members</span>
                      </div>
                      <div className="w-full bg-[#eae8e3] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-brand-primary h-full transition-all duration-500"
                          style={{ width: `${community.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live telemetry logs feed */}
              <div className="space-y-3 pt-4 border-t border-brand-outline/5">
                <h5 className="text-[10px] uppercase tracking-wider text-brand-primary font-bold">CC Operations Stream</h5>
                <div className="space-y-2">
                  {activities.map((act) => (
                    <div key={act.id} className="flex gap-2.5 text-[10px] text-brand-on-surface-variant leading-normal">
                      <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0 mt-1"></span>
                      <p className="flex-grow">
                        {act.text} <span className="font-semibold text-brand-outline font-mono">({act.timestamp})</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
