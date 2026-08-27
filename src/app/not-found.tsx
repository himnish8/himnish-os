'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, Home, ArrowLeft, Layers } from 'lucide-react';
import { useSystemMode } from '@/components/system/ModeProvider';

export default function NotFound() {
  const { setTerminalOpen } = useSystemMode();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 font-mono text-xs">
      <div className="w-full max-w-lg p-8 rounded-3xl bg-[#0a0e14] border border-surface-border shadow-2xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
          <div className="flex items-center gap-2 text-rose-400 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <span>SYSTEM_EXCEPTION // 404</span>
          </div>
          <span className="text-[10px]">STATUS: UNRESOLVED</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            RouteNotFoundError
          </h1>
          <p className="text-foreground/75 font-sans text-xs leading-relaxed">
            The requested resource appears to have escaped the system boundary or does not exist in the current namespace.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-[#05070a] border border-surface-border text-cyan-300">
          <code>&gt; cd / && status --check</code>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-surface-border/60">
          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Workstation</span>
          </Link>
          <button
            onClick={() => setTerminalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground border border-surface-border transition-colors flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Terminal [T]</span>
          </button>
          <Link
            href="/work"
            className="px-3.5 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground border border-surface-border transition-colors flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Explore Work</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
