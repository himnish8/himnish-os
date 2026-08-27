'use client';

import React from 'react';
import { Layers, Terminal } from 'lucide-react';

interface ModeSwitchProps {
  mode: 'overview' | 'technical';
  onChange: (mode: 'overview' | 'technical') => void;
}

export function ModeSwitch({ mode, onChange }: ModeSwitchProps) {
  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-surface-card border border-surface-border shadow-inner">
      <button
        onClick={() => onChange('overview')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
          mode === 'overview'
            ? 'bg-surface-elevated text-brand-400 font-semibold shadow-sm border border-surface-border'
            : 'text-foreground/60 hover:text-foreground'
        }`}
      >
        <Layers className="w-3.5 h-3.5" />
        <span>Product Overview</span>
      </button>

      <button
        onClick={() => onChange('technical')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
          mode === 'technical'
            ? 'bg-brand-500/15 text-brand-400 font-semibold shadow-sm border border-brand-500/30'
            : 'text-foreground/60 hover:text-foreground'
        }`}
      >
        <Terminal className="w-3.5 h-3.5" />
        <span>Technical Architecture</span>
      </button>
    </div>
  );
}
