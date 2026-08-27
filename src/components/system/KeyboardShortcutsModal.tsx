'use client';

import React from 'react';
import { useSystemMode } from './ModeProvider';
import { X, Keyboard } from 'lucide-react';

export function KeyboardShortcutsModal() {
  const { isShortcutsOpen, setShortcutsOpen } = useSystemMode();

  if (!isShortcutsOpen) return null;

  const SHORTCUTS = [
    { key: 'G H', desc: 'Navigate to Home' },
    { key: 'G W', desc: 'Navigate to Work / Systems' },
    { key: 'G L', desc: 'Navigate to Architecture Lab' },
    { key: 'G A', desc: 'Navigate to About Himnish' },
    { key: 'G R', desc: 'Navigate to Resume' },
    { key: 'T', desc: 'Toggle Interactive Terminal' },
    { key: '⌘ / Ctrl + K', desc: 'Global Command & System Search' },
    { key: '?', desc: 'Toggle this Shortcuts Menu' },
    { key: 'ESC', desc: 'Close any active overlay' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150 font-mono">
      <div className="w-full max-w-md p-6 rounded-2xl bg-[#0a0e14] border border-surface-border shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs">
            <Keyboard className="w-4 h-4" />
            <span>KEYBOARD_NAVIGATION_MAP</span>
          </div>
          <button
            onClick={() => setShortcutsOpen(false)}
            className="p-1 rounded text-foreground/40 hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs">
          {SHORTCUTS.map((s, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-surface-card border border-surface-border">
              <span className="text-foreground/70">{s.desc}</span>
              <kbd className="px-2 py-0.5 rounded bg-surface-elevated text-brand-300 font-bold border border-surface-border text-[11px]">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-surface-border text-[10px] text-foreground/40 text-center">
          Keyboard-first workstation navigation enabled
        </div>
      </div>
    </div>
  );
}
