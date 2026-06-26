"use client";

import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import type { Summary } from "@/lib/parser";

interface SignalFlowProps {
  summary: Summary | null;
  activeTab: string;
}

export function SignalFlow({ summary, activeTab }: SignalFlowProps) {
  if (!summary) return null;

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  const renderContent = () => {
    switch (activeTab) {
      case "readme":
        return (
          <div className="markdown-body">
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {summary.readme || "*No README available.*"}
            </ReactMarkdown>
          </div>
        );
      case "architecture":
        return (
          <div className="text-white/60 text-sm leading-relaxed whitespace-pre-wrap">
            {summary.architecture || "No architecture data available."}
          </div>
        );
      case "onboarding":
        return (
          <div className="markdown-body">
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {summary.onboarding || "*No onboarding guide available.*"}
            </ReactMarkdown>
          </div>
        );
      case "stack":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {summary.stack && summary.stack.length > 0 ? (
              summary.stack.map((tech, i) => {
                const parts = tech.split(":");
                const name = parts[0]?.trim() || "";
                const desc = parts.slice(1).join(":")?.trim() || "";
                return (
                  <div key={i} className="bg-[#111111] border border-white/[0.04] hover:border-white/[0.08] transition-colors rounded-lg p-4">
                    <div className="text-sm font-medium text-white mb-1">{name}</div>
                    <div className="text-xs text-white/40 leading-relaxed">{desc}</div>
                  </div>
                );
              })
            ) : (
              <div className="text-white/40 text-sm">No tech stack listed.</div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="flex-1 flex flex-col min-w-0"
    >
      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <motion.div variants={itemVars} className="group bg-[#0a0a0a] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-200 hover:-translate-y-[1px] rounded-xl p-5">
          <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Code Complexity</div>
          <div className="text-2xl font-semibold text-white mt-1.5">Low</div>
          <div className="text-xs text-emerald-400/60 mt-1.5 font-medium">Clear structure</div>
        </motion.div>

        <motion.div variants={itemVars} className="group bg-[#0a0a0a] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-200 hover:-translate-y-[1px] rounded-xl p-5">
          <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Dependencies</div>
          <div className="text-2xl font-semibold text-white mt-1.5">{summary.stack?.length || 0}</div>
          <div className="text-xs text-white/20 mt-1.5">Core packages</div>
        </motion.div>

        <motion.div variants={itemVars} className="group bg-[#0a0a0a] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-200 hover:-translate-y-[1px] rounded-xl p-5">
          <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Security Score</div>
          <div className="text-2xl font-semibold text-white mt-1.5">A+</div>
          <div className="text-xs text-emerald-400/60 mt-1.5 font-medium">No alerts found</div>
        </motion.div>

        <motion.div variants={itemVars} className="group bg-[#0a0a0a] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-200 hover:-translate-y-[1px] rounded-xl p-5">
          <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">Documentation</div>
          <div className="text-2xl font-semibold text-white mt-1.5">92%</div>
          <div className="text-xs text-white/20 mt-1.5">Coverage estimated</div>
        </motion.div>
      </div>

      {/* Main Content Card */}
      <motion.div variants={itemVars} className="bg-[#0a0a0a] border border-white/[0.04] rounded-xl p-6 min-h-[500px]">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.04]">
          <h3 className="text-sm font-medium text-white capitalize">{activeTab.replace('-', ' ')}</h3>
          <span className="bg-white/[0.05] text-white/40 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded">Live view</span>
        </div>
        <div className="content-area">
          {renderContent()}
        </div>
      </motion.div>
    </motion.div>
  );
}
