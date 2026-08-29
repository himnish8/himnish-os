'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSystemMode } from './ModeProvider';
import { MobileNav } from '@/components/layout/MobileNav';
import { Terminal, Search, Sparkles, Menu } from 'lucide-react';

const PRIMARY_LINKS = [
  { label: 'WORK', href: '/work' },
  { label: 'ABOUT', href: '/about' },
  { label: 'RÉSUMÉ', href: '/resume' },
  { label: 'CONTACT', href: '/contact' },
];

const EXPLORE_LINKS = [
  { label: 'LAB', href: '/lab' },
  { label: 'NOTES', href: '/notes' },
];

export function SystemBar() {
  const pathname = usePathname();
  const { mode, toggleMode, setTerminalOpen, setShortcutsOpen } = useSystemMode();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isStatusPopoverOpen, setStatusPopoverOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 print:hidden no-print ${
          isScrolled
            ? 'bg-[#030508]/95 backdrop-blur-md border-b border-surface-border py-2.5 shadow-2xl shadow-black/60'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand / Name Identifier */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 rounded-lg bg-surface-card border border-cyan-500/30 group-hover:border-cyan-400 flex items-center justify-center transition-all duration-150 shadow-md shadow-cyan-950/40">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-wider text-foreground group-hover:text-cyan-400 transition-colors">
                  HIMNISH WALI
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#0e131d] text-cyan-300 border border-cyan-500/20">
                  SOFTWARE ENGINEER
                </span>
              </div>
            </Link>
          </div>

          {/* Primary Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#080b11]/90 backdrop-blur-md px-3 py-1 rounded-full border border-surface-border shadow-inner font-mono text-xs">
            {PRIMARY_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1 rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 font-bold border border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                      : 'text-foreground/70 hover:text-foreground hover:bg-surface-hover'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <span className="text-foreground/20 px-1">|</span>

            {/* Deep Engineering Links */}
            {EXPLORE_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-1 rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 font-bold border border-emerald-500/40'
                      : 'text-foreground/50 hover:text-emerald-300'
                  }`}
                  title={`${link.label} — Deep Architecture Exploration`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Terminal Trigger */}
            <button
              onClick={() => setTerminalOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-card hover:bg-surface-elevated text-foreground/75 hover:text-cyan-300 text-[11px] font-mono border border-surface-border transition-colors"
              title="Open Terminal (Shortcut: T)"
            >
              <span className="text-cyan-400 font-bold">&gt;_</span>
              <span>CLI [T]</span>
            </button>

            {/* Recruiter Quick View Toggle */}
            <button
              onClick={toggleMode}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all border ${
                mode === 'recruiter'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400 font-bold shadow-sm shadow-amber-500/20'
                  : 'bg-surface-card text-foreground/80 hover:text-amber-300 border-surface-border'
              }`}
              title="Toggle Recruiter 60-Second Quick View"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{mode === 'recruiter' ? '60S QUICK VIEW' : '60S VIEW'}</span>
            </button>

            {/* Status Indicator */}
            <div className="relative" ref={popoverRef}>
              <button
                onClick={() => setStatusPopoverOpen((prev) => !prev)}
                onMouseEnter={() => setStatusPopoverOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-card hover:bg-surface-elevated text-xs font-mono text-foreground/80 border border-surface-border transition-colors"
                title="System Status"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="hidden xl:inline text-[11px]">ONLINE</span>
              </button>

              {/* Status Popover Panel */}
              {isStatusPopoverOpen && (
                <div
                  onMouseLeave={() => setStatusPopoverOpen(false)}
                  className="absolute right-0 mt-2 w-64 p-4 rounded-2xl bg-[#080b11]/98 border border-surface-border shadow-2xl backdrop-blur-md text-xs font-mono space-y-3 z-50 animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-surface-border text-foreground/50 text-[10px] uppercase font-bold">
                    <span>HIMNISH.OS OVERVIEW</span>
                    <span className="text-emerald-400">READY</span>
                  </div>

                  <div className="space-y-1.5 text-foreground/80">
                    <div className="flex justify-between">
                      <span className="text-foreground/50">Primary Projects:</span>
                      <span className="text-cyan-400 font-bold">4 Systems</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/50">Flagship System:</span>
                      <span className="text-emerald-400 font-bold">ProctorSync</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/50">Architecture Lab:</span>
                      <span className="text-sky-300">Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground/50">Active Mode:</span>
                      <span className="text-amber-400 uppercase font-semibold">{mode}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-surface-border flex justify-between items-center text-[10px] text-foreground/40">
                    <span>Press &lsquo;?&rsquo; for Shortcuts</span>
                    <button
                      onClick={() => setShortcutsOpen(true)}
                      className="text-cyan-400 hover:underline"
                    >
                      View All
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Command Palette */}
            <button
              onClick={triggerCommandPalette}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-card hover:bg-surface-elevated text-foreground/75 hover:text-foreground border border-surface-border text-xs transition-colors"
              title="Search (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1 py-0.2 text-[10px] font-mono bg-[#030508] text-foreground/60 rounded border border-surface-border">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded-lg bg-surface-card text-foreground/80 hover:text-foreground border border-surface-border"
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={[
          ...PRIMARY_LINKS,
          ...EXPLORE_LINKS,
          { label: 'TERMINAL', href: '/terminal' },
        ]}
        onOpenSearch={triggerCommandPalette}
      />
    </>
  );
}
