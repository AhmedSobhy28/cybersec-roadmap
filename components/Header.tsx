'use client';
import { useProgress } from '@/context/ProgressContext';
import { ShieldCheck } from 'lucide-react';

export default function Header() {
  const { percent } = useProgress();
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-mono text-sm tracking-wide text-gray-200">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="hidden sm:inline">CyberSec</span>
          <span className="text-muted">// Roadmap</span>
        </a>
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
            className="hidden sm:flex items-center gap-1 text-xs text-muted font-mono border border-border rounded-md px-2 py-1 hover:border-primary/50 hover:text-primary transition-colors"
          >
            <span>⌘K</span> Search
          </button>
          <div className="hidden sm:block w-28 h-1.5 rounded-full bg-surface2 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" style={{ width: `${percent}%` }} />
          </div>
          <span className="font-mono text-xs text-primary">Progress: {percent}%</span>
        </div>
      </div>
    </header>
  );
}