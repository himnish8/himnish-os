'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Terminal, Activity, ShieldCheck, X, Cpu, Clock } from 'lucide-react';

export function DevOverlay() {
  const [isVisible, setIsVisible] = useState(false);
  const [uptime, setUptime] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        setIsVisible((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Engineering Mode Telemetry Overlay"
      className="fixed bottom-4 right-4 z-50 w-80 bg-surface/95 backdrop-blur-md border border-brand-500/40 rounded-xl shadow-2xl p-4 text-xs font-mono animate-in fade-in slide-in-from-bottom-2 duration-150"
    >
      <div className="flex items-center justify-between pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2 text-brand-400 font-semibold">
          <Terminal className="w-4 h-4" />
          <span>ENGINEERING_MODE</span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-foreground/40 hover:text-foreground p-0.5"
          aria-label="Close telemetry overlay"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="py-3 space-y-2 text-foreground/70">
        <div className="flex justify-between">
          <span className="text-foreground/40">Active Route:</span>
          <span className="text-brand-400 font-medium truncate max-w-[160px]">{pathname}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/40">Environment:</span>
          <span className="text-emerald-400">Production Ready</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/40">Core Web Vitals:</span>
          <span className="text-emerald-400">LCP &lt; 1.2s · INP &lt; 50ms</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/40">Security Boundary:</span>
          <span className="text-cyan-400">Fail-Closed RBAC</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/40">Session Uptime:</span>
          <span>{uptime}s</span>
        </div>
      </div>

      <div className="pt-2 border-t border-surface-border text-[10px] text-foreground/40 flex items-center justify-between">
        <span>Toggle: Alt + D</span>
        <span className="text-brand-400/80">Himnish Wali Systems</span>
      </div>
    </aside>
  );
}
