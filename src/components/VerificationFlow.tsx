import React, { useState, useEffect } from "react";
import { FileText, ShieldAlert, Upload, CheckCircle2, AlertCircle, FileSpreadsheet, Compass, Loader2, RefreshCw, Camera, Sparkles, ThumbsUp, Star, Trash2, Shield, Eye, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";

interface VerificationFlowProps {
  onVerifyCompleted: (docType: string, docNumber: string) => void;
  currentStatus: "NONE" | "PENDING" | "APPROVED" | "REJECTED";
  onResetVerification?: () => void;
}

export default function VerificationFlow({
  onVerifyCompleted,
  currentStatus,
  onResetVerification
}: VerificationFlowProps) {
  const [step, setStep] = useState<"SELECT" | "UPLOAD" | "SUCCESS">(
    currentStatus === "NONE" ? "SELECT" : "SUCCESS"
  );
  const [selectedDoc, setSelectedDoc] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Sub tab for document verification vs photo review tool
  const [activeSubTab, setActiveSubTab] = useState<"ID_VERIFY" | "PHOTO_REVIEW">("ID_VERIFY");

  // AI Profile Photo Feedback States
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>("");
  const [photoType, setPhotoType] = useState<string>("");
  const [photoReviewDragActive, setPhotoReviewDragActive] = useState(false);
  const [photoAnalysisLoading, setPhotoAnalysisLoading] = useState(false);
  const [photoAnalysisResult, setPhotoAnalysisResult] = useState<{
    score: number;
    lightingRating: number;
    lightingFeedback: string;
    compositionRating: number;
    compositionFeedback: string;
    backgroundRating: number;
    backgroundFeedback: string;
    groomingRating: number;
    groomingFeedback: string;
    expressionRating: number;
    expressionFeedback: string;
    matrimonialVerdict: string;
    suggestions: string[];
  } | null>(null);

  // Trigger confetti explosion when currentStatus changes to APPROVED
  useEffect(() => {
    if (currentStatus === "APPROVED") {
      // Create a nice burst
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      // A secondary delayed burst for premium feel!
      const timer = setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.7 }
        });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [currentStatus]);

  const handlePhotoUpload = (file: File) => {
    if (!file) return;
    setPhotoName(file.name);
    setPhotoType(file.type);
    setPhotoAnalysisResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzePhoto = async () => {
    if (!photoPreview) return;
    setPhotoAnalysisLoading(true);

    try {
      const res = await fetch("/api/photo-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: photoPreview,
          filename: photoName,
          fileType: photoType,
        }),
      });
      const data = await res.json();
      setPhotoAnalysisResult(data);
      
      // Trigger a celebratory confetti shower if they get an exceptional matrimonial visibility score!
      if (data.score >= 85) {
        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPhotoAnalysisLoading(false);
    }
  };

  const handleSimulatePhoto = (type: "optimal" | "shadow" | "selfie") => {
    let mockName = "optimal_traditional_portrait.jpg";
    let mockType = "image/jpeg";
    
    // Using high quality royalty free headshot URLs that match matrimonial criteria
    let mockUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400";

    if (type === "shadow") {
      mockName = "shadowy_unfocused_night_shot.jpg";
      mockUrl = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400";
    } else if (type === "selfie") {
      mockName = "casual_car_selfie_with_sunglasses.jpg";
      mockUrl = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400";
    }

    setPhotoName(mockName);
    setPhotoType(mockType);
    setPhotoPreview(mockUrl);
    setPhotoAnalysisResult(null);
  };

  // Form Fields
  const [fullName, setFullName] = useState("Arjun Srinivasan Iyer");
  const [docNumber, setDocNumber] = useState("5521");

  const docTypes = [
    { id: "aadhaar", label: "Aadhaar Card", desc: "12-digit Indian national identity card with biometric pairing." },
    { id: "pan", label: "Permanent Account Number (PAN) Card", desc: "Income tax department identity document." },
    { id: "passport", label: "Indian Passport", desc: "Official international travel booklet with biometric photo." },
    { id: "license", label: "Driving License", desc: "State issued motor vehicle authorization record." }
  ];

  const handleSelectDoc = (label: string) => {
    setSelectedDoc(label);
    setStep("UPLOAD");
  };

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
    simulateUpload();
  };

  const simulateUpload = () => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    
    // Call the server API for doc review (simulated review data generated using Gemini)
    try {
      await fetch("/api/document-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileName: fullName,
          docType: selectedDoc || "Aadhaar Card",
          docNumber: `XXXX XXXX ${docNumber}`
        })
      });
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => {
      setSubmitting(false);
      onVerifyCompleted(selectedDoc || "Aadhaar Card", docNumber);
      setStep("SUCCESS");
    }, 1500);
  };

  return (
    <div id="verification-flow-root" className="max-w-2xl mx-auto px-4 py-8 pb-24 font-sans">
      
      {/* Dynamic Step Wizard */}
      <div className="flex items-center justify-center gap-2 mb-10 text-xs font-semibold text-brand-on-surface-variant uppercase tracking-widest">
        <span className={`${step === "SELECT" ? "text-brand-primary font-bold" : "text-brand-on-surface-variant/40"}`}>1. Select Type</span>
        <span className="text-brand-on-surface-variant/20">&rarr;</span>
        <span className={`${step === "UPLOAD" ? "text-brand-primary font-bold" : "text-brand-on-surface-variant/40"}`}>2. Upload Card</span>
        <span className="text-brand-on-surface-variant/20">&rarr;</span>
        <span className={`${step === "SUCCESS" || currentStatus !== "NONE" ? "text-brand-primary font-bold" : "text-brand-on-surface-variant/40"}`}>3. Review Pending</span>
      </div>

      <AnimatePresence mode="wait">
        
        {/* STEP 1: Select Document */}
        {step === "SELECT" && currentStatus === "NONE" && (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="text-center max-w-md mx-auto space-y-2 mb-4">
              <h3 className="font-serif text-2xl font-bold text-brand-primary">Select Identity Document</h3>
              <p className="text-xs sm:text-sm text-brand-on-surface-variant font-light">
                To guarantee premium matching integrity and protect our community, please connect an official government identification.
              </p>
            </div>

            <div className="space-y-3">
              {docTypes.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => handleSelectDoc(doc.label)}
                  className="w-full text-left bg-white border border-brand-outline/10 hover:border-brand-primary p-5 rounded-sm hover:shadow-md transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif text-base font-bold text-brand-primary group-hover:text-brand-primary-container">
                      {doc.label}
                    </h4>
                    <p className="text-xs text-brand-on-surface-variant font-light">
                      {doc.desc}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-brand-outline/15 flex items-center justify-center shrink-0 group-hover:border-brand-primary text-transparent group-hover:text-brand-primary font-bold text-sm transition-colors">
                    &rarr;
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 2: Upload Documents */}
        {step === "UPLOAD" && currentStatus === "NONE" && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="text-center max-w-md mx-auto space-y-2">
              <h3 className="font-serif text-2xl font-bold text-brand-primary">Upload {selectedDoc}</h3>
              <p className="text-xs text-brand-on-surface-variant font-light">
                Please upload clear, legible pictures of your {selectedDoc}. Text must be fully readable.
              </p>
            </div>

            {/* Input fields to simulate Aadhaar info */}
            <div className="bg-white border border-brand-outline/10 p-5 rounded-sm space-y-4 shadow-sm">
              <h4 className="font-serif text-sm font-bold text-brand-primary">Document Metadata Confirmation</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-brand-on-surface-variant">Full Legal Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2.5 text-xs focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-semibold text-brand-on-surface-variant">Last 4 digits of Card</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={docNumber}
                    onChange={(e) => setDocNumber(e.target.value)}
                    placeholder="e.g. 5521"
                    className="bg-brand-surface border border-brand-outline/15 rounded-sm p-2.5 text-xs focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Drag & Drop Canvas */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={simulateUpload}
              className={`border-2 border-dashed rounded-sm p-10 text-center cursor-pointer transition-all ${
                dragActive ? "border-brand-primary bg-brand-primary/5" : "border-brand-outline/20 hover:border-brand-primary bg-white"
              }`}
            >
              <Upload className="w-10 h-10 text-brand-outline mx-auto mb-3 opacity-65" />
              <p className="font-serif text-sm font-bold text-brand-primary">Drag and drop card images here</p>
              <p className="text-xs text-brand-on-surface-variant font-light mt-1">Or click to select files from your computer</p>
              
              {uploadProgress > 0 && (
                <div className="max-w-xs mx-auto mt-6 space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-brand-primary uppercase">
                    <span>Aadhaar_Front.jpg</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-[#eae8e3] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-brand-emerald h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick pre-completed template simulator */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  simulateUpload();
                  setFullName("Arjun Srinivasan Iyer");
                  setDocNumber("5521");
                }}
                className="text-xs text-brand-primary hover:underline font-medium cursor-pointer"
              >
                💡 Simulate quick demo upload (Auto-fill Arjun Srinivasan Iyer)
              </button>
            </div>

            {/* Terms of Privacy guarantee */}
            <div className="flex gap-3 bg-[#f5f3ee] p-4 rounded-sm border border-brand-outline/10 text-xs text-brand-on-surface-variant font-light">
              <ShieldAlert className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <span className="font-bold text-brand-primary">Privacy Guarantee:</span> Your document is fully encrypted, audited by authorized screening officers, and will never be shared with other platform members or search engines.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex justify-between gap-4 pt-4 border-t border-brand-outline/10">
              <button
                onClick={() => setStep("SELECT")}
                className="px-6 py-3 border border-brand-outline/20 text-brand-on-surface-variant text-xs uppercase tracking-wider rounded-sm hover:bg-brand-surface cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={uploadProgress < 100 || submitting}
                className="flex-grow bg-brand-primary hover:bg-brand-primary-container disabled:bg-brand-outline/30 text-white text-xs font-bold uppercase tracking-widest py-3 rounded-sm cursor-pointer transition-colors flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
                    Submitting For Verification...
                  </>
                ) : (
                  "Submit for Verification"
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Success or Current Pending State */}
        {(step === "SUCCESS" || currentStatus !== "NONE") && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 text-center"
          >
            {currentStatus === "PENDING" || currentStatus === "NONE" ? (
              <div className="bg-white border border-brand-outline/15 rounded-sm p-8 shadow-sm space-y-6">
                <div className="w-16 h-16 bg-[#fef3c7] rounded-full flex items-center justify-center text-amber-600 mx-auto animate-pulse">
                  <RefreshCw className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block bg-[#fef3c7] text-[#92400e] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                    Verification Pending Review
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-brand-primary">Document Approval Pending</h3>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed font-light max-w-md mx-auto">
                    Your {selectedDoc || "Aadhaar Card"} (ending in XXXX {docNumber}) was successfully submitted. Our Trust & Safety Board is cross-referencing your profile details with public databases.
                  </p>
                </div>

                <div className="bg-brand-surface-low p-4 rounded-sm border border-brand-outline/5 text-xs text-brand-on-surface-variant text-left space-y-2 max-w-md mx-auto font-mono">
                  <div className="flex justify-between">
                    <span>Submission ID:</span>
                    <span className="font-bold">CC-ID-85942</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Submitted On:</span>
                    <span className="font-bold">Today, 2:45 PM UTC</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. Response Time:</span>
                    <span className="font-bold text-brand-emerald">Under 15 minutes</span>
                  </div>
                </div>

                <p className="text-xs text-brand-on-surface-variant/75 italic">
                  💡 Tip: You can switch your simulator perspective to <span className="font-bold text-brand-primary">ADMIN</span> in the panel to review and approve this document submission!
                </p>
              </div>
            ) : currentStatus === "APPROVED" ? (
              <div className="bg-white border border-brand-outline/15 rounded-sm p-8 shadow-sm space-y-6">
                <div className="w-16 h-16 bg-brand-emerald/15 rounded-full flex items-center justify-center text-brand-emerald mx-auto">
                  <CheckCircle2 className="w-8 h-8 fill-brand-emerald text-white" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block bg-brand-emerald/10 text-brand-emerald text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                    Account Fully Verified
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-brand-primary">Verification Approved</h3>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed font-light max-w-md mx-auto">
                    Namaste Arjun! Your profile is now marked with the exclusive "Verified Identity" badge. This unlocks high-priority visibility and unlimited interaction requests.
                  </p>
                </div>

                {onResetVerification && (
                  <button
                    onClick={onResetVerification}
                    className="text-xs text-brand-primary hover:underline font-semibold cursor-pointer"
                  >
                    Reset Verification Demo
                  </button>
                )}
              </div>
            ) : (
              <div className="bg-white border border-brand-outline/15 rounded-sm p-8 shadow-sm space-y-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block bg-red-100 text-red-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                    Review Rejected
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-brand-primary">Verification Rejected</h3>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed font-light max-w-md mx-auto">
                    The submitted image quality was too low or legal name mismatched. Please upload a clear photo of your identification card to retry.
                  </p>
                </div>

                <button
                  onClick={() => {
                    if (onResetVerification) onResetVerification();
                    setStep("SELECT");
                  }}
                  className="bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-sm cursor-pointer"
                >
                  Retry Upload
                </button>
              </div>
            )}
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
