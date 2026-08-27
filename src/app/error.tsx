'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home, Terminal } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to server console / telemetry without leaking user data
    console.error('[HIMNISH.OS] Unhandled application boundary exception:', error.message);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 font-mono text-xs">
      <div className="w-full max-w-lg p-8 rounded-3xl bg-[#0a0e14] border border-surface-border shadow-2xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>RUNTIME_EXCEPTION // 500</span>
          </div>
          <span className="text-[10px] text-emerald-400">FAIL-SAFE ENGAGED</span>
        </div>

        <div className="space-y-2 font-sans">
          <h1 className="text-2xl font-bold text-foreground">
            Something went wrong.
          </h1>
          <p className="text-foreground/75 text-xs leading-relaxed">
            The workstation intercepted an unexpected runtime exception. Sensitive error details and stack traces have been quarantined to safeguard system boundaries.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#05070a] border border-surface-border text-cyan-300 font-mono text-[11px]">
          <code>&gt; process.status: RECOVERABLE (Fail-Safe Protocol Active)</code>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-surface-border/60">
          <button
            onClick={() => reset()}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Operation</span>
          </button>
          <Link
            href="/"
            className="px-3.5 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground border border-surface-border transition-colors flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Workstation</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
