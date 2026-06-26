import { GitBranch } from "lucide-react";

export function Navigation() {
  return (
    <nav className="fixed top-0 inset-x-0 h-16 bg-black/80 backdrop-blur-md border-b border-white/[0.04] z-50">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-white" strokeWidth={2} />
          <span className="text-sm font-medium tracking-wide text-white">GitLens</span>
        </div>

      </div>
    </nav>
  );
}
