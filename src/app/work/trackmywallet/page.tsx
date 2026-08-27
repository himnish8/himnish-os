'use client';

import React from 'react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { LedgerTimeline } from '@/components/visualizations/LedgerTimeline';
import { XRayOverlay } from '@/components/system/XRayOverlay';
import { useSystemMode } from '@/components/system/ModeProvider';
import { Wallet, Users, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export default function TrackMyWalletCaseStudy() {
  const project = getProjectBySlug('trackmywallet');
  const { toggleXRay, isXRayActive } = useSystemMode();

  if (!project) return null;
  const cs = project.caseStudy!;

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Console Header */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/60 hover:text-brand-400 transition-colors"
          >
            <span>← /work</span>
          </Link>

          <button
            onClick={toggleXRay}
            className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all ${
              isXRayActive
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
            }`}
          >
            [X-RAY {isXRayActive ? 'ON' : 'OFF'}]
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-surface-border font-mono space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pb-4 border-b border-surface-border/60">
            <div>
              <span className="text-foreground/40 block">PROJECT</span>
              <span className="text-blue-400 font-bold">04 // TRACKMYWALLET</span>
            </div>
            <div>
              <span className="text-foreground/40 block">STATUS</span>
              <span className="text-brand-300 font-bold">PROJECT [VERIFIED]</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DOMAIN</span>
              <span className="text-foreground font-bold">PERSONAL FINTECH</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DATA MODEL</span>
              <span className="text-cyan-300 font-bold">BILATERAL LEDGER</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-sans tracking-tight">
              TrackMyWallet
            </h1>
            <p className="text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-4xl">
              {cs.heroTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border/60">
            {project.stats.map((s) => (
              <div key={s.label} className="space-y-0.5">
                <span className="text-[11px] text-foreground/50">{s.label}</span>
                <div className="text-xl font-bold text-blue-300">{s.value}</div>
                <span className="text-[10px] text-foreground/40">{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 00. My Role & Personal Contributions */}
      <section className="p-6 rounded-2xl bg-[#080b11] border border-cyan-500/30 space-y-4 font-mono text-xs shadow-xl">
        <div className="flex items-center justify-between pb-2 border-b border-surface-border">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11px]">
            MY ROLE & PERSONAL CONTRIBUTIONS
          </span>
          <span className="text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
            FULL-STACK ARCHITECT & DEVELOPER
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-foreground/80 font-sans text-xs">
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Relationship Ledger Design</strong>
            <p>Architected contact-centric bilateral double-sided balance equations separating &ldquo;I am Owed&rdquo; from &ldquo;I Owe&rdquo;.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Offline-First Persistence</strong>
            <p>Implemented client IndexedDB local caches for instant transaction logging with asynchronous cloud backup.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Repayment State Machine</strong>
            <p>Designed the partial repayment settlement lifecycle with chronological immutable audit history.</p>
          </div>
        </div>
      </section>

      {/* 01. Bilateral Ledger Simulation */}
      <XRayOverlay name="Component: LedgerTimeline" renderType="client" dataBinding="bilateral.transactionHistory">
        <section className="space-y-4">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-blue-400 font-bold uppercase">
              01. BILATERAL TRANSACTION TIMELINE
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Contact-Centric Lending & Repayments
            </h2>
          </div>

          <LedgerTimeline />
        </section>
      </XRayOverlay>

      {/* 02. Problem & Philosophy */}
      <XRayOverlay name="Section: Problem & Human-First UI" renderType="server" dataBinding="project.caseStudy.problemStatement">
        <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-4">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            02. PROBLEM & APPROACH
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Clear Financial Boundaries for Peer-to-Peer Loans
          </h2>
          <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
            {cs.problemStatement}
          </p>
        </section>
      </XRayOverlay>
    </div>
  );
}
