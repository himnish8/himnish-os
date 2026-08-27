'use client';

import React from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { ArrowRight, Shield, Layers, BarChart3, Lock, CheckCircle2 } from 'lucide-react';

interface FlagshipCardProps {
  project: Project;
  reversed?: boolean;
}

export function FlagshipCard({ project, reversed }: FlagshipCardProps) {
  // Visual accent per flagship
  const getThemeAccents = () => {
    switch (project.slug) {
      case 'proctorsync':
        return {
          glow: 'from-sky-500/10 via-blue-500/5 to-transparent',
          borderHover: 'hover:border-sky-400/50',
          badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
          icon: Shield,
        };
      case 'wealthwise':
        return {
          glow: 'from-emerald-500/10 via-teal-500/5 to-transparent',
          borderHover: 'hover:border-emerald-400/50',
          badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          icon: BarChart3,
        };
      default:
        return {
          glow: 'from-brand-500/10 to-transparent',
          borderHover: 'hover:border-brand-400/50',
          badgeBg: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
          icon: Layers,
        };
    }
  };

  const accents = getThemeAccents();
  const Icon = accents.icon;

  return (
    <div
      className={`group relative rounded-2xl bg-surface border border-surface-border ${accents.borderHover} transition-all duration-300 overflow-hidden shadow-xl hover:shadow-2xl`}
    >
      {/* Background ambient gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accents.glow} pointer-events-none`} />

      <div className="relative p-6 sm:p-8 lg:p-10">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top metadata */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono font-bold text-foreground/40">
                FLAGSHIP {project.number}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${accents.badgeBg}`}>
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3" />
                {project.status}
              </span>
            </div>

            {/* Title & Tagline */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-brand-400 transition-colors">
                {project.name}
              </h2>
              <p className="text-sm sm:text-base font-medium text-foreground/80 mt-1">
                {project.tagline}
              </p>
            </div>

            {/* Summary */}
            <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed font-sans">
              {project.summary}
            </p>

            {/* Key Stats Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {project.stats.map((stat, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-surface-card border border-surface-border">
                  <div className="text-xs font-mono font-bold text-brand-400">{stat.value}</div>
                  <div className="text-[11px] font-medium text-foreground/80 truncate">{stat.label}</div>
                  {stat.note && (
                    <div className="text-[9px] text-foreground/40 truncate">{stat.note}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded bg-surface-elevated text-foreground/60 text-[11px] font-mono border border-surface-border"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 6 && (
                <span className="px-2 py-1 rounded bg-surface-elevated text-foreground/40 text-[11px] font-mono border border-surface-border">
                  +{project.technologies.length - 6} more
                </span>
              )}
            </div>

            {/* Call to Action */}
            <div className="pt-2">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground font-medium text-xs sm:text-sm border border-surface-border hover:border-brand-400/40 transition-all duration-150 group-hover:bg-brand-500/10 group-hover:text-brand-300 font-mono"
              >
                <span>Read Architectural Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Visual Architecture Preview Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative rounded-xl bg-surface-card border border-surface-border p-5 space-y-4 shadow-inner font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/60">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-brand-400" />
                  <span className="font-semibold text-foreground/90 uppercase">{project.name} Scope</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">Verified System</span>
              </div>

              {/* Dynamic preview list based on project */}
              {project.slug === 'proctorsync' && (
                <div className="space-y-2">
                  <div className="p-2 rounded bg-surface border border-surface-border text-sky-400 flex justify-between">
                    <span>14-Stage Exam Lifecycle</span>
                    <span className="text-foreground/40">Complete Flow</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>17 Isolated Workspaces</span>
                    <span className="text-foreground/40">Least Privilege</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>4-Tier MFA Cascade</span>
                    <span className="text-foreground/40">Fail-Closed</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>Encrypted Package Sync</span>
                    <span className="text-foreground/40">AES-256 GCM</span>
                  </div>
                </div>
              )}

              {project.slug === 'wealthwise' && (
                <div className="space-y-2">
                  <div className="p-2 rounded bg-surface border border-surface-border text-emerald-400 flex justify-between">
                    <span>Sub-Cent Fixed Precision</span>
                    <span className="text-foreground/40">Zero IEEE 754 Drift</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>Calm Analytical UI</span>
                    <span className="text-foreground/40">Zero Neon Trading</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>Multi-Horizon Goals</span>
                    <span className="text-foreground/40">Trajectory Curves</span>
                  </div>
                  <div className="p-2 rounded bg-surface border border-surface-border text-foreground/75 flex justify-between">
                    <span>Privacy Architecture</span>
                    <span className="text-foreground/40">Field Encryption</span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-between items-center text-[10px] text-foreground/40">
                <span>Domain: {project.domains[0]}</span>
                <Link href={`/work/${project.slug}`} className="text-brand-400 hover:underline">
                  Inspect →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
