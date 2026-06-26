"use client";

import { BookOpen, GitBranch, Users, Layers, Shield, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  owner: string;
  repo: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ owner, repo, activeTab, setActiveTab }: SidebarProps) {
  const tabs = [
    { id: "readme", label: "README", icon: BookOpen },
    { id: "architecture", label: "Architecture", icon: GitBranch },
    { id: "onboarding", label: "Onboarding", icon: Users },
    { id: "stack", label: "Tech Stack", icon: Layers },
    { id: "security", label: "Security Context", icon: Shield },
  ];

  return (
    <motion.aside 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full md:w-[240px] flex-shrink-0 flex flex-col gap-6"
    >
      {/* Repo Identity */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-[#1a1a1a] border border-white/[0.08] flex items-center justify-center overflow-hidden">
            <span className="text-white/40 text-xs font-mono">{owner.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h2 className="text-sm font-medium text-white leading-tight truncate max-w-[180px]">
              {owner}/{repo}
            </h2>
            <a 
              href={`https://github.com/${owner}/${repo}`} 
              target="_blank" 
              rel="noreferrer"
              className="text-xs text-white/30 hover:text-violet-400 flex items-center gap-1 transition-colors mt-0.5 w-fit"
            >
              View on GitHub <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex md:flex-col gap-0.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-150 active:scale-[0.98] whitespace-nowrap ${
                isActive 
                  ? "bg-white/[0.05] text-white" 
                  : "text-white/40 hover:text-white hover:bg-white/[0.03]"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-white/60" : "text-white/20"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}
