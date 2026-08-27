'use client';

import React, { useState, useEffect } from 'react';

export function BootSequence() {
  const [showBoot, setShowBoot] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Check if previously booted in this session
    const hasBooted = sessionStorage.getItem('hw_booted');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasBooted || prefersReducedMotion) {
      return;
    }

    setShowBoot(true);

    const bootSteps = [
      'Initializing HIMNISH.OS kernel...',
      'Mounting verified systems catalog (01. ProctorSync, 02. WealthWise, 03. Smart IoT, 04. TrackMyWallet)...',
      'Configuring fail-closed authorization boundaries...',
      'Calibrating interactive computing workstation...',
      'System Ready.',
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < bootSteps.length) {
        setLogs((prev) => [...prev, bootSteps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsComplete(true);
          sessionStorage.setItem('hw_booted', 'true');
          setTimeout(() => setShowBoot(false), 300);
        }, 400);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  const handleSkip = () => {
    setIsComplete(true);
    sessionStorage.setItem('hw_booted', 'true');
    setTimeout(() => setShowBoot(false), 100);
  };

  if (!showBoot) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#05070a] text-foreground font-mono flex items-center justify-center p-6 transition-opacity duration-300 ${
        isComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-lg p-6 rounded-2xl bg-[#0a0e14] border border-surface-border shadow-2xl space-y-4">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border text-xs text-foreground/50">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-bold text-foreground tracking-wider">HIMNISH.OS // BOOT_SEQUENCE</span>
          </div>
          <button
            onClick={handleSkip}
            className="text-[11px] text-cyan-400 hover:underline px-2 py-0.5 rounded bg-surface-card border border-surface-border"
          >
            Skip [ESC]
          </button>
        </div>

        {/* Console Log Stream */}
        <div className="space-y-1.5 text-xs text-foreground/80 min-h-[120px]">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-cyan-400">›</span>
              <span className={idx === logs.length - 1 ? 'text-cyan-300 font-bold' : ''}>
                {log}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-surface-border flex items-center justify-between text-[10px] text-foreground/40">
          <span>Target: Portfolio Environment</span>
          <span className="text-emerald-400">v1.4.0-RELEASE</span>
        </div>
      </div>
    </div>
  );
}
