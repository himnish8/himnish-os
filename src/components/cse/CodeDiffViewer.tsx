'use client';

import React, { useState } from 'react';
import { Code2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface CodeDiffViewerProps {
  title: string;
  category: string;
  explanation: string;
  beforeLabel?: string;
  beforeCode: string;
  afterLabel?: string;
  afterCode: string;
}

export function CodeDiffViewer({
  title,
  category,
  explanation,
  beforeLabel = 'NAIVE / VULNERABLE APPROACH',
  beforeCode,
  afterLabel = 'ENGINEERED ARCHITECTURE (HIMNISH)',
  afterCode,
}: CodeDiffViewerProps) {
  const [view, setView] = useState<'side-by-side' | 'engineered-only'>('side-by-side');

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-2xl text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="space-y-0.5">
          <div className="text-[10px] text-cyan-400 font-bold uppercase">{category}</div>
          <h3 className="text-sm font-bold text-foreground font-sans">{title}</h3>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-card border border-surface-border text-[11px]">
          <button
            onClick={() => setView('side-by-side')}
            className={`px-2.5 py-1 rounded transition-all ${
              view === 'side-by-side' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-foreground/60'
            }`}
          >
            Diff Comparison
          </button>
          <button
            onClick={() => setView('engineered-only')}
            className={`px-2.5 py-1 rounded transition-all ${
              view === 'engineered-only' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-foreground/60'
            }`}
          >
            Engineered Only
          </button>
        </div>
      </div>

      <p className="text-foreground/75 font-sans text-xs leading-relaxed">
        {explanation}
      </p>

      {/* Code Blocks */}
      <div className={`grid gap-4 ${view === 'side-by-side' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Before */}
        {view === 'side-by-side' && (
          <div className="p-4 rounded-xl bg-[#0a0507] border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-1.5 text-rose-400 font-bold text-[11px] pb-2 border-b border-rose-500/20">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{beforeLabel}</span>
            </div>
            <pre className="text-rose-300/90 text-xs overflow-x-auto p-1 leading-relaxed whitespace-pre-wrap">
              {beforeCode}
            </pre>
          </div>
        )}

        {/* After / Engineered */}
        <div className="p-4 rounded-xl bg-[#030906] border border-emerald-500/40 space-y-2">
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px] pb-2 border-b border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{afterLabel}</span>
          </div>
          <pre className="text-emerald-300 text-xs overflow-x-auto p-1 leading-relaxed whitespace-pre-wrap">
            {afterCode}
          </pre>
        </div>
      </div>
    </div>
  );
}
