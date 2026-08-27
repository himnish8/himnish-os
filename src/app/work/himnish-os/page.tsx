'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { CodeDiffViewer } from '@/components/cse/CodeDiffViewer';
import { SystemResourceInspector } from '@/components/cse/SystemResourceInspector';
import { XRayOverlay } from '@/components/system/XRayOverlay';
import { useSystemMode } from '@/components/system/ModeProvider';
import { Terminal, Cpu, Layers, Shield, Sparkles, ArrowRight, CheckCircle2, Zap, Layout } from 'lucide-react';

export default function HimnishOsCaseStudy() {
  const project = getProjectBySlug('himnish-os');
  const { toggleXRay, isXRayActive, setTerminalOpen } = useSystemMode();

  if (!project) return null;
  const cs = project.caseStudy!;

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header Console */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/60 hover:text-cyan-400 transition-colors"
          >
            <span>← /work</span>
          </Link>

          <div className="flex items-center gap-2">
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
            <button
              onClick={() => setTerminalOpen(true)}
              className="px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400 font-mono text-xs font-bold hover:bg-cyan-500/30 transition-all flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Launch CLI [T]</span>
            </button>
          </div>
        </div>

        {/* Engineering Console Header */}
        <div className="p-6 rounded-2xl bg-surface border border-surface-border font-mono space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pb-4 border-b border-surface-border/60">
            <div>
              <span className="text-foreground/40 block">PROJECT</span>
              <span className="text-cyan-400 font-bold">05 // HIMNISH.OS</span>
            </div>
            <div>
              <span className="text-foreground/40 block">STATUS</span>
              <span className="text-emerald-300 font-bold">COMPLETE [STABLE]</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DOMAIN</span>
              <span className="text-foreground font-bold">SYSTEMS / INTERACTIVE COMPUTING</span>
            </div>
            <div>
              <span className="text-foreground/40 block">LATENCY</span>
              <span className="text-violet-300 font-bold">&lt;1MS CLIENT DISPATCH</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-sans tracking-tight">
              HIMNISH.OS
            </h1>
            <p className="text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-4xl">
              {project.tagline} — A bespoke personal computing environment and architecture laboratory demonstrating real systems thinking, state machines, and algorithmic depth.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border/60">
            <div className="space-y-0.5">
              <span className="text-[10px] text-foreground/50 uppercase">STATIC ROUTES</span>
              <div className="text-base font-bold text-cyan-300">21 Pre-rendered</div>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-foreground/50 uppercase">CLI LATENCY</span>
              <div className="text-base font-bold text-emerald-400">&lt;1 ms Dispatch</div>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-foreground/50 uppercase">TYPE SAFETY</span>
              <div className="text-base font-bold text-cyan-300">100% Strict TS</div>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-foreground/50 uppercase">SHARED BUNDLE</span>
              <div className="text-base font-bold text-violet-300">~105 KB JS</div>
            </div>
          </div>
        </div>
      </div>

      {/* 01. Problem vs Solution */}
      <XRayOverlay name="Section: Problem & Architectural Solution" renderType="server" dataBinding="project.caseStudy">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
            <div className="text-xs font-mono text-rose-400 font-bold uppercase">
              THE PROBLEM WITH CONVENTIONAL PORTFOLIOS
            </div>
            <h3 className="text-lg font-bold text-foreground font-sans">
              Static Marketing Sites Fail to Demonstrate Engineering Ability
            </h3>
            <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-sans">
              {cs.problemStatement}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
            <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
              THE HIMNISH.OS ARCHITECTURAL PARADIGM
            </div>
            <h3 className="text-lg font-bold text-foreground font-sans">
              The Portfolio Itself as an Operating System & Workstation
            </h3>
            <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-sans">
              {cs.solutionOverview}
            </p>
          </div>
        </section>
      </XRayOverlay>

      {/* 02. Architectural Pillars */}
      <XRayOverlay name="Section: Key Architectural Pillars" renderType="server" dataBinding="project.caseStudy.keyArchitecturalPillars">
        <section className="space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              02. CORE SYSTEM ARCHITECTURE
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              Key Engineering Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cs.keyArchitecturalPillars.map((p) => (
              <div key={p.title} className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
                <h3 className="font-bold text-foreground text-base">{p.title}</h3>
                <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-surface-border/60">
                  {p.metricsOrConcepts.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded bg-surface-card text-[10px] font-mono text-cyan-300 border border-surface-border">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </XRayOverlay>

      {/* 03. Live OS Telemetry & Concurrency Gauges */}
      <section className="space-y-4">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            03. LIVE OPERATING SYSTEM GAUGES
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Embedded OS Kernel & Thread Monitor
          </h2>
        </div>
        <SystemResourceInspector />
      </section>

      {/* 04. Code Refactoring Diff */}
      <section className="space-y-4">
        <CodeDiffViewer
          title="Deterministic Allowlist CLI Engine vs Unsafe eval() or Heavy 3rd-Party Shells"
          category="CLIENT-SIDE TERMINAL PARSER & SECURITY"
          explanation="Generic portfolio terminal mockups either load 250KB+ terminal libraries with heavy canvas dependencies or risk arbitrary code evaluation. HIMNISH.OS implements a deterministic trie-based allowlist dispatcher with zero external dependencies and sub-millisecond execution."
          beforeLabel="VULNERABLE / BLOATED (HEAVY XTERM OR UNSAFE EVAL)"
          beforeCode={`// Heavy third-party terminal or unsafe eval() parser
import { Terminal } from 'xterm'; // +250 KB JS bundle bloat

function handleCommand(rawInput) {
  try {
    const result = eval(rawInput); // High vulnerability risk
    term.write(result);
  } catch (err) {
    term.write(err.message);
  }
}`}
          afterLabel="ENGINEERED (DETERMINISTIC ALLOWLIST DISPATCHER + TRIE COMPLETION)"
          afterCode={`// Lightweight zero-dependency allowlist dispatcher (<1ms latency)
export function executeAllowlistedCommand(
  rawInput: string,
  state: SystemContext
): CommandOutput {
  const tokenized = tokenizeInput(rawInput.trim().toLowerCase());
  const handler = ALLOWLIST_REGISTRY.get(tokenized.command);

  if (!handler) {
    return {
      type: 'error',
      text: \`Command not recognized: "\${tokenized.command}". Type "help" for supported commands.\`
    };
  }

  // Pure deterministic state transition or deep navigation dispatch
  return handler.execute(tokenized.args, state);
}`}
        />
      </section>

      {/* 05. Engineering Decisions */}
      <section className="space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            05. ARCHITECTURAL DECISIONS & TRADEOFFS
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Engineering Rationale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cs.engineeringDecisions.map((d) => (
            <div key={d.decision} className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
              <h3 className="font-bold text-foreground text-base">{d.decision}</h3>
              <div className="space-y-1.5 text-xs font-sans">
                <div><strong className="text-foreground/50 font-mono text-[11px] block">CONTEXT:</strong> <span className="text-foreground/80">{d.context}</span></div>
                <div><strong className="text-foreground/50 font-mono text-[11px] block">TRADEOFF:</strong> <span className="text-foreground/80">{d.tradeoff}</span></div>
                <div><strong className="text-emerald-400 font-mono text-[11px] block">OUTCOME:</strong> <span className="text-emerald-300">{d.outcome}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Architecture Lab Link */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            06. ARCHITECTURE LAB
          </div>
          <h3 className="text-xl font-bold text-foreground">
            Inspect HIMNISH.OS Node Graph in Architecture Lab
          </h3>
          <p className="text-xs text-foreground/70 font-sans mt-1">
            Explore the client state machine, CLI dispatcher, and failure resilience nodes.
          </p>
        </div>
        <Link
          href="/lab?system=himnish-os"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-md shrink-0"
        >
          <span>Explore Architecture →</span>
        </Link>
      </section>
    </div>
  );
}
