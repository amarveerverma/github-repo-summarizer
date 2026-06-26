"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Hero/Navigation";
import { CommandInput } from "@/components/Hero/CommandInput";
import { Sidebar } from "@/components/Cockpit/Sidebar";
import { SignalFlow } from "@/components/Cockpit/SignalFlow";
import { Intelligence } from "@/components/Cockpit/Intelligence";
import type { Summary } from "@/lib/parser";

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [summaryData, setSummaryData] = useState<{ owner: string; repo: string; summary: Summary } | null>(null);
  const [activeTab, setActiveTab] = useState("readme");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze repository");
      }

      setSummaryData({
        owner: data.owner,
        repo: data.repo,
        summary: data.summary,
      });
      setActiveTab("readme");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-violet-500/30 selection:text-white flex flex-col pt-16">
      <Navigation />

      <main className="flex-1 flex flex-col max-w-7xl w-full mx-auto px-6 relative">
        <AnimatePresence mode="wait">
          {!summaryData ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              className="flex-1 flex items-center justify-center"
            >
              <div className="w-full">
                <CommandInput 
                  value={repoUrl} 
                  onChange={setRepoUrl} 
                  onSubmit={handleSubmit} 
                  isLoading={isLoading} 
                />
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm max-w-2xl"
                  >
                    {error}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="cockpit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex-1 py-10 flex flex-col gap-8"
            >
              {/* Morphed Header Bar */}
              <motion.div 
                layoutId="command-bar"
                className="flex items-center bg-[#0a0a0a] border border-white/[0.04] rounded-lg px-4 py-2 w-full max-w-md shadow-sm"
              >
                <div className="text-white/40 text-sm truncate flex-1">{repoUrl}</div>
                <button 
                  onClick={() => { setSummaryData(null); setRepoUrl(""); }}
                  className="text-xs font-medium text-white/60 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] px-3 py-1.5 rounded transition-colors"
                >
                  New Analysis
                </button>
              </motion.div>

              {/* Three Column Layout */}
              <div className="flex flex-col md:flex-row lg:items-start gap-8 lg:gap-10">
                <Sidebar 
                  owner={summaryData.owner} 
                  repo={summaryData.repo} 
                  activeTab={activeTab} 
                  setActiveTab={setActiveTab} 
                />
                <SignalFlow 
                  summary={summaryData.summary} 
                  activeTab={activeTab} 
                />
                <Intelligence />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
