'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface ModeContextType {
  mode: 'engineering' | 'recruiter';
  setMode: (mode: 'engineering' | 'recruiter') => void;
  toggleMode: () => void;
  isRecruiterModalOpen: boolean;
  setRecruiterModalOpen: (open: boolean) => void;
  isXRayActive: boolean;
  toggleXRay: () => void;
  isTerminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  isShortcutsOpen: boolean;
  setShortcutsOpen: (open: boolean) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<'engineering' | 'recruiter'>('engineering');
  const [isRecruiterModalOpen, setRecruiterModalOpenState] = useState<boolean>(false);
  const [isXRayActive, setIsXRayActive] = useState<boolean>(false);
  const [isTerminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [lastKeyPressed, setLastKeyPressed] = useState<{ key: string; time: number } | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const savedMode = localStorage.getItem('hw_mode') as 'engineering' | 'recruiter' | null;
    if (savedMode) setModeState(savedMode);
  }, []);

  const setMode = (newMode: 'engineering' | 'recruiter') => {
    setModeState(newMode);
    localStorage.setItem('hw_mode', newMode);
  };

  const setRecruiterModalOpen = (open: boolean) => {
    setRecruiterModalOpenState(open);
    if (open) {
      setMode('recruiter');
    } else {
      setMode('engineering');
    }
  };

  const toggleMode = () => {
    if (isRecruiterModalOpen) {
      setRecruiterModalOpen(false);
    } else {
      setRecruiterModalOpen(true);
    }
  };

  const toggleXRay = () => {
    setIsXRayActive((prev) => !prev);
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if (isInput) return;

      const now = Date.now();

      // Terminal shortcut 'T'
      if (e.key === 't' || e.key === 'T') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          setTerminalOpen((prev) => !prev);
          return;
        }
      }

      // Shortcut help '?'
      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }

      // Quick two-key combos (G + H, G + W, G + L, G + A, G + R)
      if (lastKeyPressed && lastKeyPressed.key === 'g' && now - lastKeyPressed.time < 1000) {
        if (e.key === 'h' || e.key === 'H') {
          e.preventDefault();
          router.push('/');
          setLastKeyPressed(null);
          return;
        }
        if (e.key === 'w' || e.key === 'W') {
          e.preventDefault();
          router.push('/work');
          setLastKeyPressed(null);
          return;
        }
        if (e.key === 'l' || e.key === 'L') {
          e.preventDefault();
          router.push('/lab');
          setLastKeyPressed(null);
          return;
        }
        if (e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          router.push('/about');
          setLastKeyPressed(null);
          return;
        }
        if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          router.push('/resume');
          setLastKeyPressed(null);
          return;
        }
      }

      if (e.key === 'g' || e.key === 'G') {
        setLastKeyPressed({ key: 'g', time: now });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lastKeyPressed, router]);

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        isRecruiterModalOpen,
        setRecruiterModalOpen,
        isXRayActive,
        toggleXRay,
        isTerminalOpen,
        setTerminalOpen,
        isShortcutsOpen,
        setShortcutsOpen,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useSystemMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useSystemMode must be used within a ModeProvider');
  }
  return context;
}
