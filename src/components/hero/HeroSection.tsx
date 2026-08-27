'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Sparkles, FileText, Terminal as TerminalIcon } from 'lucide-react';
import { CapabilityNetwork } from './CapabilityNetwork';
import { useSystemMode } from '@/components/system/ModeProvider';
import { profile } from '@/content/profile';

export function HeroSection() {
  const { toggleMode, mode } = useSystemMode();

  const scrollToSystems = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const elem = document.getElementById('selected-systems');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Top Narrative */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Identity Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#080b11] border border-surface-border text-xs font-mono text-cyan-400 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wider">HIMNISH WALI</span>
            <span className="text-foreground/40">•</span>
            <span className="text-foreground/70">SOFTWARE ENGINEER</span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.12] font-sans">
            I build systems for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">difficult real-world problems.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-2xl mx-auto font-normal font-sans">
            {profile.heroSupportingText}
          </p>

          {/* 3 Dominant Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 font-mono text-xs sm:text-sm">
            {/* Primary Action 1: View Work */}
            <a
              href="#selected-systems"
              onClick={scrollToSystems}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all duration-150 shadow-lg shadow-cyan-500/20"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            {/* Primary Action 2: Recruiter 60-Second Profile */}
            <button
              onClick={toggleMode}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-bold border border-amber-500/40 transition-colors duration-150 shadow-md shadow-amber-500/10"
              title="Toggle 60-Second Recruiter Summary"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{mode === 'recruiter' ? 'Active: 60s View' : 'Recruiter? 60s Overview →'}</span>
            </button>

            {/* Primary Action 3: Download / View Résumé */}
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground/90 font-bold border border-surface-border hover:border-cyan-400/40 transition-colors duration-150"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Résumé (PDF)</span>
            </Link>
          </div>
        </div>

        {/* Interactive Capability Graph */}
        <div className="mt-12 sm:mt-16">
          <div className="text-center mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/40">
              Interactive 5-Domain Architecture Topology
            </span>
          </div>
          <CapabilityNetwork />
        </div>
      </div>
    </section>
  );
}
