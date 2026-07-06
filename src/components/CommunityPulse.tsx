import React, { useState, useEffect } from "react";
import { Vote, Plus, X, BarChart3, HelpCircle, Check, Loader2, Sparkles, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Poll, PollOption } from "../types";

interface CommunityPulseProps {
  currentUserName: string;
}

export default function CommunityPulse({ currentUserName }: CommunityPulseProps) {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "TRADITION" | "LIFESTYLE" | "COMMUNITY">("ALL");
  const [votedChoices, setVotedChoices] = useState<Record<string, string>>({}); // pollId -> optionId
  const [isCreating, setIsCreating] = useState(false);
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState<"TRADITION" | "LIFESTYLE" | "COMMUNITY">("TRADITION");
  const [options, setOptions] = useState<string[]>(["", ""]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load polls from the API
  const fetchPolls = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/polls");
      if (!res.ok) throw new Error("Failed to fetch polls");
      const data = await res.json();
      setPolls(data);
    } catch (err: any) {
      console.error(err);
      setError("Unable to load polls. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPolls();
    // Load voted polls from localStorage
    const savedVoted = localStorage.getItem("community_connect_voted_polls");
    if (savedVoted) {
      try {
        setVotedChoices(JSON.parse(savedVoted));
      } catch (e) {
        console.error("Failed to parse voted polls", e);
      }
    }
  }, []);

  const handleVote = async (pollId: string, optionId: string) => {
    if (votedChoices[pollId]) return; // Already voted

    try {
      // Optimistic update
      setPolls(prevPolls =>
        prevPolls.map(poll => {
          if (poll.id === pollId) {
            return {
              ...poll,
              totalVotes: poll.totalVotes + 1,
              options: poll.options.map(opt =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
              )
            };
          }
          return poll;
        })
      );

      // Save state locally
      const updatedVotes = { ...votedChoices, [pollId]: optionId };
      setVotedChoices(updatedVotes);
      localStorage.setItem("community_connect_voted_polls", JSON.stringify(updatedVotes));

      // Send to server
      const res = await fetch(`/api/polls/${pollId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionId })
      });

      if (!res.ok) {
        throw new Error("Failed to cast vote on server");
      }

      // Sync exact state from server
      const updatedPoll = await res.json();
      setPolls(prevPolls =>
        prevPolls.map(p => (p.id === pollId ? updatedPoll : p))
      );
    } catch (err) {
      console.error("Error casting vote:", err);
      // Revert local state if needed (optional, we keep the optimistic vote for smoother UX)
    }
  };

  const handleAddOptionField = () => {
    if (options.length >= 5) return;
    setOptions([...options, ""]);
  };

  const handleRemoveOptionField = (index: number) => {
    if (options.length <= 2) return;
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleOptionChange = (index: number, val: string) => {
    const updated = [...options];
    updated[index] = val;
    setOptions(updated);
  };

  const handleCreatePollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    const filteredOptions = options.map(o => o.trim()).filter(Boolean);
    if (filteredOptions.length < 2) {
      alert("Please provide at least 2 valid poll choices.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          category,
          creatorName: currentUserName || "Siddharth Iyer",
          options: filteredOptions
        })
      });

      if (!res.ok) throw new Error("Failed to create poll");

      const createdPoll = await res.json();
      setPolls(prev => [createdPoll, ...prev]);

      // Reset form
      setQuestion("");
      setOptions(["", ""]);
      setIsCreating(false);
    } catch (err) {
      console.error(err);
      alert("Error creating community poll. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredPolls = polls.filter(poll => {
    if (categoryFilter === "ALL") return true;
    return poll.category === categoryFilter;
  });

  const getCategoryColor = (cat: "TRADITION" | "LIFESTYLE" | "COMMUNITY") => {
    switch (cat) {
      case "TRADITION":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "LIFESTYLE":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "COMMUNITY":
        return "bg-sky-100 text-sky-800 border-sky-200";
    }
  };

  const getCategoryLabel = (cat: "TRADITION" | "LIFESTYLE" | "COMMUNITY") => {
    switch (cat) {
      case "TRADITION":
        return "Wedding Traditions";
      case "LIFESTYLE":
        return "Lifestyle Preference";
      case "COMMUNITY":
        return "Community Planning";
    }
  };

  return (
    <div id="community-pulse-root" className="bg-white border border-brand-outline/10 rounded-sm shadow-xs p-5 md:p-6 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-outline/10 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
            <Vote className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-brand-primary flex items-center gap-1.5">
              Community Pulse
              <span className="bg-brand-primary/15 text-brand-primary border border-brand-primary/20 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-sm">
                Interactive Polls
              </span>
            </h3>
            <p className="text-xs text-brand-on-surface-variant font-medium">
              Share your perspective, vote, and see how the community aligns on traditions & planning.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCreating(!isCreating)}
          className="cursor-pointer bg-brand-primary hover:bg-brand-primary-container text-brand-on-primary text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-sm transition-all flex items-center gap-1.5 self-start sm:self-auto shadow-xs"
        >
          {isCreating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isCreating ? "Cancel" : "Create Poll"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* Creation Form */}
        {isCreating && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleCreatePollSubmit}
            className="bg-[#faf8f5] border border-brand-outline/15 rounded-sm p-4 mb-6 space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-sm font-bold text-brand-primary flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                Launch a New Community Poll
              </h4>
              <span className="text-[10px] font-bold uppercase text-brand-gold">Creator: {currentUserName}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-bold mb-1 block">
                  Poll Question / Topic
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Which wedding celebration style do you prefer?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full bg-white border border-brand-outline/20 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-bold mb-1 block">
                  Category Type
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-white border border-brand-outline/20 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none cursor-pointer"
                >
                  <option value="TRADITION">Wedding Traditions</option>
                  <option value="LIFESTYLE">Lifestyle Preference</option>
                  <option value="COMMUNITY">Community Planning</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-wider text-brand-on-surface-variant font-bold block">
                Choices / Options (min 2, max 5)
              </label>
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs text-brand-on-surface-variant font-bold w-4">{idx + 1}.</span>
                  <input
                    type="text"
                    required
                    placeholder={`Option choice #${idx + 1}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                    className="flex-grow bg-white border border-brand-outline/20 rounded-sm p-2 text-xs text-brand-primary focus:border-brand-primary focus:outline-none transition-colors"
                  />
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOptionField(idx)}
                      className="p-1.5 hover:bg-red-50 text-red-500 rounded-sm transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}

              {options.length < 5 && (
                <button
                  type="button"
                  onClick={handleAddOptionField}
                  className="text-xs text-brand-primary font-bold flex items-center gap-1 hover:underline cursor-pointer mt-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add choice option
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-brand-outline/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-3.5 py-1.5 text-xs font-semibold text-brand-on-surface-variant hover:bg-brand-outline/5 transition-colors cursor-pointer rounded-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold px-4 py-1.5 rounded-sm transition-colors flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Launching...
                  </>
                ) : (
                  "Publish Poll"
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Category Pills Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="text-[10px] uppercase font-bold tracking-wider text-brand-on-surface-variant flex items-center gap-1 mr-1">
          <Filter className="w-3 h-3 text-brand-primary" />
          Categories:
        </span>
        {(["ALL", "TRADITION", "LIFESTYLE", "COMMUNITY"] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`cursor-pointer px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 border ${
              categoryFilter === cat
                ? "bg-brand-primary text-white border-brand-primary shadow-xs"
                : "bg-white text-brand-on-surface-variant border-brand-outline/15 hover:bg-brand-surface hover:text-brand-primary"
            }`}
          >
            {cat === "ALL" ? "All Pulse Topics" : getCategoryLabel(cat as any)}
          </button>
        ))}
      </div>

      {/* Polls Container */}
      {isLoading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-brand-on-surface-variant">
          <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
          <p className="text-xs font-semibold">Syncing Community Pulse polls...</p>
        </div>
      ) : error ? (
        <div className="py-6 text-center text-red-500 font-medium text-xs">
          {error}
        </div>
      ) : filteredPolls.length === 0 ? (
        <div className="py-12 text-center border border-dashed border-brand-outline/20 rounded-sm bg-brand-surface/40">
          <HelpCircle className="w-8 h-8 mx-auto text-brand-on-surface-variant/40 mb-2" />
          <p className="text-xs font-bold text-brand-primary">No polls found in this category.</p>
          <p className="text-[11px] text-brand-on-surface-variant mt-1">Be the first to launch a poll for the community!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredPolls.map((poll) => {
            const hasVoted = !!votedChoices[poll.id];
            const selectedOptionId = votedChoices[poll.id];

            return (
              <div
                key={poll.id}
                id={`poll-card-${poll.id}`}
                className="bg-brand-surface/40 border border-brand-outline/15 rounded-sm p-4 flex flex-col justify-between hover:border-brand-primary/30 transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${getCategoryColor(poll.category)}`}>
                      {getCategoryLabel(poll.category)}
                    </span>
                    <span className="text-[10px] text-brand-on-surface-variant font-medium">
                      Asked by <span className="font-bold text-brand-primary">{poll.creatorName}</span>
                    </span>
                  </div>

                  <h4 className="font-serif text-sm font-bold text-brand-primary mb-4 leading-snug">
                    {poll.question}
                  </h4>

                  {/* Poll Option List */}
                  <div className="space-y-2.5">
                    {poll.options.map((option) => {
                      const percentage = poll.totalVotes > 0 ? Math.round((option.votes / poll.totalVotes) * 100) : 0;
                      const isOptionSelected = selectedOptionId === option.id;

                      return (
                        <button
                          key={option.id}
                          disabled={hasVoted}
                          onClick={() => handleVote(poll.id, option.id)}
                          className={`w-full text-left rounded-sm p-2.5 text-xs font-medium transition-all relative overflow-hidden flex items-center justify-between border ${
                            hasVoted
                              ? "cursor-default border-brand-outline/10 bg-white"
                              : "cursor-pointer border-brand-outline/15 bg-white hover:border-brand-primary/50 hover:bg-brand-surface/80 hover:shadow-xs active:scale-99"
                          }`}
                        >
                          {/* Animated Vote Share Bar */}
                          {hasVoted && (
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ type: "spring", stiffness: 80, damping: 15 }}
                              className={`absolute inset-y-0 left-0 ${
                                isOptionSelected ? "bg-brand-primary/10" : "bg-brand-outline/5"
                              } pointer-events-none`}
                            />
                          )}

                          <span className="relative z-10 flex items-center gap-2 pr-6 text-brand-primary leading-tight">
                            {hasVoted && isOptionSelected && (
                              <Check className="w-4 h-4 text-brand-primary shrink-0" />
                            )}
                            {option.text}
                          </span>

                          <span className="relative z-10 shrink-0 font-mono text-[11px] font-bold text-brand-primary">
                            {hasVoted ? `${percentage}%` : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-brand-outline/5 pt-3 mt-4 text-[10px] text-brand-on-surface-variant font-medium">
                  <span className="flex items-center gap-1">
                    <BarChart3 className="w-3.5 h-3.5 text-brand-primary" />
                    {poll.totalVotes} responses
                  </span>
                  {hasVoted ? (
                    <span className="text-brand-emerald font-semibold flex items-center gap-0.5">
                      <Check className="w-3 h-3" /> Vote Recorded
                    </span>
                  ) : (
                    <span className="text-brand-gold font-bold flex items-center gap-0.5 animate-pulse">
                      <Vote className="w-3.5 h-3.5" /> Cast Vote
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
