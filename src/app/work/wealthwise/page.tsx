'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { WealthWiseDataView } from '@/components/visualizations/WealthWiseDataView';
import { CodeDiffViewer } from '@/components/cse/CodeDiffViewer';
import { XRayOverlay } from '@/components/system/XRayOverlay';
import { useSystemMode } from '@/components/system/ModeProvider';
import { DollarSign, Database, TrendingUp, PieChart, Shield, Lock, ArrowRight, Layout, Code2 } from 'lucide-react';

export default function WealthWiseCaseStudy() {
  const project = getProjectBySlug('wealthwise');
  const [viewMode, setViewMode] = useState<'product' | 'data'>('product');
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

            {/* Product vs Data View Switch */}
            <div className="flex items-center p-1 rounded-xl bg-surface border border-surface-border font-mono text-xs">
              <button
                onClick={() => setViewMode('product')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                  viewMode === 'product'
                    ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                <span>PRODUCT VIEW</span>
              </button>
              <button
                onClick={() => setViewMode('data')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                  viewMode === 'data'
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>DATA VIEW</span>
              </button>
            </div>
          </div>
        </div>

        {/* Engineering Console Header */}
        <div className="p-6 rounded-2xl bg-surface border border-surface-border font-mono space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pb-4 border-b border-surface-border/60">
            <div>
              <span className="text-foreground/40 block">PROJECT</span>
              <span className="text-emerald-400 font-bold">02 // WEALTHWISE</span>
            </div>
            <div>
              <span className="text-foreground/40 block">STATUS</span>
              <span className="text-brand-300 font-bold">PROJECT [VERIFIED]</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DOMAIN</span>
              <span className="text-foreground font-bold">FINTECH / WEALTHTECH</span>
            </div>
            <div>
              <span className="text-foreground/40 block">PRECISION</span>
              <span className="text-cyan-300 font-bold">FIXED-POINT DECIMAL</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-sans tracking-tight">
              WealthWise
            </h1>
            <p className="text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-4xl">
              {cs.heroTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border/60">
            {project.stats.map((s) => (
              <div key={s.label} className="space-y-0.5">
                <span className="text-[11px] text-foreground/50">{s.label}</span>
                <div className="text-xl font-bold text-emerald-300">{s.value}</div>
                <span className="text-[10px] text-foreground/40">{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'data' ? (
        <WealthWiseDataView />
      ) : (
        <div className="space-y-16">
          {/* 00. My Role & Personal Contributions */}
          <section className="p-6 rounded-2xl bg-[#080b11] border border-cyan-500/30 space-y-4 font-mono text-xs shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11px]">
                MY ROLE & PERSONAL CONTRIBUTIONS
              </span>
              <span className="text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                FINTECH ARCHITECT & FULL-STACK ENGINEER
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-foreground/80 font-sans text-xs">
              <div className="space-y-1">
                <strong className="text-foreground font-mono text-[11px] block">Numerical Modeling</strong>
                <p>Engineered the sub-cent BigInt fixed-point arithmetic model to eliminate cumulative floating-point rounding drift.</p>
              </div>
              <div className="space-y-1">
                <strong className="text-foreground font-mono text-[11px] block">Data Hierarchy Architecture</strong>
                <p>Designed the structured entity model: User → Financial Profile → Categorized Accounts → Goals → Multi-horizon Analytics.</p>
              </div>
              <div className="space-y-1">
                <strong className="text-foreground font-mono text-[11px] block">UI & Chart Performance</strong>
                <p>Implemented LTTB decimation algorithms for smooth 60 FPS rendering across large multi-year financial datasets.</p>
              </div>
            </div>
          </section>

          {/* Problem & Disciplined Design */}
          <XRayOverlay name="Section: Problem & Visual Restraint" renderType="server" dataBinding="project.caseStudy.problemStatement">
            <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-4">
              <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
                01. PROBLEM & PHILOSOPHY
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                Eliminating Floating-Point Drift and Speculative Noise
              </h2>
              <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
                {cs.problemStatement}
              </p>
            </section>
          </XRayOverlay>

          {/* Key Architectural Pillars */}
          <XRayOverlay name="Section: FinTech Architectural Pillars" renderType="server" dataBinding="project.caseStudy.keyArchitecturalPillars">
            <section className="space-y-6">
              <div className="border-b border-surface-border pb-3">
                <div className="text-xs font-mono text-brand-400 font-bold uppercase">
                  02. ARCHITECTURAL PILLARS
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Foundations of High-Trust Wealth Management
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cs.keyArchitecturalPillars.map((p) => (
                  <div key={p.title} className="p-6 rounded-2xl bg-surface border border-surface-border space-y-3">
                    <h3 className="font-bold text-foreground text-base">{p.title}</h3>
                    <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-surface-border/60">
                      {p.metricsOrConcepts.map((m) => (
                        <span key={m} className="px-2 py-0.5 rounded bg-surface-card text-[10px] font-mono text-emerald-300 border border-surface-border">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </XRayOverlay>

          {/* 03. Architectural Refactoring Diff */}
          <section className="space-y-4">
            <CodeDiffViewer
              title="Fixed-Point Sub-Cent Arithmetic vs IEEE 754 Floating-Point Drift"
              category="NUMERICAL PRECISION & FINTECH LEDGER"
              explanation="Standard JavaScript float addition (0.1 + 0.2 === 0.30000000000000004) introduces cumulative financial ledger discrepancies. WealthWise normalizes monetary values into fixed-point integers (scaled by 1,000,000) for zero-error multi-currency balancing."
              beforeLabel="VULNERABLE (IEEE 754 FLOATS)"
              beforeCode={`// Floating-point math prone to precision drift & roundoff bugs
function calculatePortfolioBalance(transactions) {
  let total = 0.0;
  for (const tx of transactions) {
    total += tx.amount; // e.g. 19.99 + 0.01 -> 20.000000000000004
  }
  return total.toFixed(2); // String coercion risks truncate errors
}`}
              afterLabel="ENGINEERED (FIXED-POINT INTEGER MICRO-UNITS)"
              afterCode={`// Sub-cent exact BigInt integer ledger model
export class MonetaryAmount {
  private readonly microUnits: bigint; // 1.00 USD = 1,000,000n

  constructor(units: bigint) {
    this.microUnits = units;
  }

  static fromDecimalString(val: string): MonetaryAmount {
    const [whole, fraction = ''] = val.split('.');
    const padded = fraction.padEnd(6, '0').slice(0, 6);
    return new MonetaryAmount(BigInt(whole) * 1_000_000n + BigInt(padded));
  }

  add(other: MonetaryAmount): MonetaryAmount {
    return new MonetaryAmount(this.microUnits + other.microUnits);
  }

  formatDisplay(currency = 'USD'): string {
    const whole = this.microUnits / 1_000_000n;
    const cents = (this.microUnits % 1_000_000n) / 10_000n;
    return \`\${currency} \${whole.toLocaleString()}.\${cents.toString().padStart(2, '0')}\`;
  }
}`}
            />
          </section>

          {/* Architecture Lab Link */}
          <section className="p-8 rounded-2xl bg-surface border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
                03. DATA PIPELINE
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Inspect WealthWise Data Flow in Architecture Lab
              </h3>
            </div>
            <Link
              href="/lab?system=wealthwise"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-md shrink-0"
            >
              <span>Explore Architecture →</span>
            </Link>
          </section>
        </div>
      )}
    </div>
  );
}
