'use client';

import React from 'react';
import Link from 'next/link';
import { HeroSection } from '@/components/hero/HeroSection';
import { ProjectEvolution } from '@/components/projects/ProjectEvolution';
import { FlagshipCard } from '@/components/projects/FlagshipCard';
import { SupportingCard } from '@/components/projects/SupportingCard';
import { ExamLifecycle } from '@/components/visualizations/ExamLifecycle';
import { useSystemMode } from '@/components/system/ModeProvider';
import { projects } from '@/content/projects';
import { capabilities } from '@/content/capabilities';
import { engineeringNotes } from '@/content/notes';
import { profile } from '@/content/profile';
import { ArrowRight, Terminal, Layers, Shield, Sparkles, BookOpen, ExternalLink, Cpu, FileText, ArrowDown, CheckCircle2, Zap } from 'lucide-react';

export default function HomePage() {
  const { mode, toggleMode, setTerminalOpen } = useSystemMode();

  const proctorSync = projects.find((p) => p.slug === 'proctorsync')!;
  const wealthWise = projects.find((p) => p.slug === 'wealthwise')!;
  const smartIot = projects.find((p) => p.slug === 'smart-iot-dustbin')!;
  const trackWallet = projects.find((p) => p.slug === 'trackmywallet')!;
  const himnishOs = projects.find((p) => p.slug === 'himnish-os');

  const primaryProjects = [proctorSync, wealthWise, smartIot, trackWallet];

  // ----------------------------------------------------
  // FULL PROGRESSIVE ENGINEERING WORKSTATION
  // ----------------------------------------------------
  return (
    <div className="space-y-24 pb-24">
      {/* 01. Master Hero Section */}
      <HeroSection />

      {/* 02. Flagship Systems Showcase */}
      <section id="selected-systems" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-surface-border pb-4">
          <div>
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              FLAGSHIP SYSTEMS CATALOG // 01 – 04
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-foreground mt-1">
              Engineered Systems
            </h2>
            <p className="text-sm text-foreground/60 mt-1 font-mono">
              Enterprise platforms, financial infrastructure, edge AI, and connected hardware.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground text-xs font-mono font-bold border border-surface-border transition-colors"
          >
            <span>View All Work & File System →</span>
          </Link>
        </div>

        {/* Project 01: ProctorSync */}
        <div className="space-y-6">
          <FlagshipCard project={proctorSync} />
          {/* Interactive Exam Lifecycle Preview */}
          <div className="p-6 rounded-2xl bg-surface border border-surface-border space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <span className="text-xs font-mono font-bold text-foreground">
                ProctorSync // 14-Stage Examination Lifecycle
              </span>
              <span className="text-[11px] font-mono text-cyan-400">Interactive Pipeline</span>
            </div>
            <ExamLifecycle />
          </div>
        </div>

        {/* Project 02: WealthWise */}
        <div className="space-y-4">
          <SupportingCard project={wealthWise} />
        </div>

        {/* Project 03 & 04 Grid: Smart IoT Dustbin & TrackMyWallet */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SupportingCard project={smartIot} />
          <SupportingCard project={trackWallet} />
        </div>
      </section>

      {/* 03. Core Competencies: What I Actually Do */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-surface-border pb-4">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
            TECHNICAL DISCIPLINES
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1">
            What I Actually Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.slice(0, 4).map((cap) => (
            <div key={cap.id} className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-foreground font-sans">{cap.title}</h3>
              <p className="text-xs text-foreground/75 leading-relaxed font-sans">{cap.description}</p>
              <div className="pt-2 border-t border-surface-border/60 flex flex-wrap gap-1">
                {cap.coreConcepts.slice(0, 3).map((concept) => (
                  <span key={concept} className="px-2 py-0.5 rounded bg-surface-card text-[10px] font-mono text-foreground/60 border border-surface-border">
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Engineering Depth Invitation: Architecture Lab & Notes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-surface to-[#080b11] border border-cyan-500/30 space-y-6 shadow-2xl">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase">
              <Zap className="w-4 h-4" />
              <span>WANT TO SEE HOW I THINK ABOUT ARCHITECTURE?</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-foreground font-sans">
              Explore the Architecture Lab & Algorithm Sandbox
            </h2>
            <p className="text-xs sm:text-sm text-foreground/75 font-sans leading-relaxed">
              Inspect multi-tier system topologies, simulate failure mode resilience, test token-bucket rate limiters, and explore technical engineering notes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 font-mono text-xs">
            <Link
              href="/lab"
              className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>Launch Architecture Lab →</span>
            </Link>
            <Link
              href="/notes"
              className="px-5 py-3 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground font-bold border border-surface-border transition-colors flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Read Engineering Notes</span>
            </Link>
            <button
              onClick={() => setTerminalOpen(true)}
              className="px-5 py-3 rounded-xl bg-surface-card hover:bg-surface-elevated text-cyan-300 font-bold border border-surface-border transition-colors flex items-center gap-2"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Open CLI [T]</span>
            </button>
          </div>
        </div>
      </section>

      {/* 06. Git-Style Project Evolution Tree */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <ProjectEvolution />
      </section>
    </div>
  );
}
