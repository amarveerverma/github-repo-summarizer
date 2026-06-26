"use client";

import { motion } from "framer-motion";

export function Intelligence() {
  return (
    <motion.aside 
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full lg:w-[280px] flex-shrink-0 flex flex-col"
    >
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-sm font-medium text-white">GitLens Intelligence</h3>
        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></div>
      </div>

      <div className="bg-[#0a0a0a] border border-white/[0.04] hover:border-white/[0.08] transition-colors duration-200 rounded-xl p-4">
        <div className="text-xs text-white/30 uppercase tracking-wider font-medium mb-2">Recommended Action</div>
        <p className="text-sm text-white/60 leading-relaxed">
          Consider modularizing the architecture to isolate the core logic. Standardize dependency management.
        </p>
      </div>

      <div className="mt-6">
        <div className="text-xs text-white/30 uppercase tracking-wider font-medium mb-2">Signal Summary</div>
        <p className="text-sm text-white/40 leading-relaxed">
          Security trends stable. Good test coverage indicated by standard file structure patterns.
        </p>
      </div>

      <div className="mt-6">
        <div className="text-xs text-white/30 uppercase tracking-wider font-medium mb-3">Decision Log</div>
        <div className="flex flex-col gap-3">
          <div className="border-l-2 border-white/[0.06] pl-3 py-1">
            <p className="text-sm text-white/60">Repository Parsed</p>
            <p className="text-xs text-white/30 mt-0.5">Just now</p>
          </div>
          <div className="border-l-2 border-white/[0.06] pl-3 py-1">
            <p className="text-sm text-white/60">Intelligence Generated</p>
            <p className="text-xs text-white/30 mt-0.5">Just now</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
