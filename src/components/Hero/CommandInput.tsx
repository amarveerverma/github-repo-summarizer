"use client";

import { motion } from "framer-motion";
import { Link as LinkIcon } from "lucide-react";

interface CommandInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export function CommandInput({ value, onChange, onSubmit, isLoading }: CommandInputProps) {
  return (
    <div className="w-full max-w-3xl flex flex-col items-start pt-32 pb-24">
      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white leading-[1.1] mb-6">
        Understand any repository<br />
        <span className="text-white/30">instantly</span>
      </h1>

      {/* Subheadline */}
      <p className="text-lg text-white/40 max-w-lg mb-10 leading-relaxed">
        Extract architecture, tech stack, onboarding guides, and README intelligence from any public GitHub repository.
      </p>

      {/* Input Group */}
      <form onSubmit={onSubmit} className="w-full flex flex-col md:flex-row gap-4 items-start">
        <motion.div 
          layoutId="command-bar"
          className="relative flex-1 flex items-center bg-[#0a0a0a] border border-white/[0.08] hover:border-white/[0.12] focus-within:border-white/[0.2] focus-within:shadow-[0_0_0_1px_rgba(255,255,255,0.05)] rounded-lg transition-colors overflow-hidden w-full max-w-2xl"
        >
          <div className="pl-4 pr-3 flex items-center justify-center">
            <LinkIcon className="w-5 h-5 text-white/20" />
          </div>
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="github.com/owner/repo"
            className="flex-1 bg-transparent border-none text-white placeholder:text-white/20 text-base py-3 outline-none"
            required
            disabled={isLoading}
          />
          <div className="pr-2 py-2">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-white text-black text-sm font-medium px-5 py-1.5 rounded-md hover:bg-white/90 active:scale-[0.97] transition-all duration-75 disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  Analyzing
                  <span className="flex gap-0.5">
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="w-1 h-1 rounded-full bg-black/60"></motion.span>
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1 h-1 rounded-full bg-black/60"></motion.span>
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1 h-1 rounded-full bg-black/60"></motion.span>
                  </span>
                </>
              ) : (
                "Analyze"
              )}
            </button>
          </div>
        </motion.div>

      </form>
    </div>
  );
}
