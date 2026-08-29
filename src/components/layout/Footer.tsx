'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, ArrowUp } from 'lucide-react';
import { useSystemMode } from '@/components/system/ModeProvider';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { profile } from '@/content/profile';

export function Footer() {
  const { mode } = useSystemMode();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-surface-border bg-[#030508] text-foreground/70 text-xs font-mono print:hidden no-print">
      {/* Top System Health Line */}
      <div className="border-b border-surface-border/60 bg-[#080b11]/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-foreground font-bold">SYSTEM: ONLINE</span>
            </div>
            <span className="text-foreground/40 hidden sm:inline">•</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-foreground/50">PRIMARY SYSTEMS:</span>
              <span className="text-cyan-400 font-bold">4 ALLOCATED</span>
            </div>
            <span className="text-foreground/40 hidden sm:inline">•</span>
            <div className="hidden md:flex items-center gap-1.5">
              <span className="text-foreground/50">ACTIVE MODE:</span>
              <span className="text-amber-400 uppercase font-semibold">{mode}</span>
            </div>
          </div>

          {/* Build Pipeline representation */}
          <div className="hidden lg:flex items-center gap-1.5 text-[10px] text-foreground/50">
            <span>PIPELINE:</span>
            <span className="text-foreground/70">SOURCE</span>
            <span>→</span>
            <span className="text-foreground/70">TYPECHECK</span>
            <span>→</span>
            <span className="text-foreground/70">LINT</span>
            <span>→</span>
            <span className="text-foreground/70">BUILD</span>
            <span>→</span>
            <span className="text-emerald-400">DEPLOY [OK]</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Identity */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-foreground tracking-wider">HIMNISH WALI // ENGINEERING</span>
          </div>
          <p className="text-foreground/60 text-xs font-sans max-w-md leading-relaxed">
            Building intelligent systems for difficult real-world problems. Spanning enterprise platforms, FinTech precision, AI inference, and connected IoT telemetry.
          </p>
          <div className="text-[11px] text-foreground/40 font-mono">
            Available for full-time software engineering and systems architecture roles.
          </div>
        </div>

        {/* System Navigation */}
        <div className="space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-foreground/40">
            NAVIGATION
          </div>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/" className="hover:text-cyan-400 transition-colors">Home (HIMNISH.OS)</Link></li>
            <li><Link href="/work" className="hover:text-cyan-400 transition-colors">Systems Directory</Link></li>
            <li><Link href="/lab" className="hover:text-cyan-400 transition-colors">Architecture Lab</Link></li>
            <li><Link href="/terminal" className="hover:text-cyan-400 transition-colors">Interactive CLI</Link></li>
            <li><Link href="/notes" className="hover:text-cyan-400 transition-colors">Engineering Notes</Link></li>
          </ul>
        </div>

        {/* Channels */}
        <div className="space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-foreground/40">
            CONNECT
          </div>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About Himnish</Link></li>
            <li><Link href="/resume" className="hover:text-cyan-400 transition-colors">Résumé (Human & JSON)</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact Inquiries</Link></li>
            <li>
              <a
                href={profile.verifiedLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 fill-current" />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a
                href={profile.verifiedLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 fill-current" />
                <span>LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal / Version */}
      <div className="border-t border-surface-border py-4 bg-[#030508]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-foreground/40">
          <div>
            © {new Date().getFullYear()} Himnish Wali. Designed & engineered from first principles.
          </div>
          <div className="flex items-center gap-3">
            <span>Next.js App Router (React 19)</span>
            <span>•</span>
            <span>TypeScript Strict</span>
            <span>•</span>
            <span className="text-emerald-400">Zero Third-Party Telemetry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
