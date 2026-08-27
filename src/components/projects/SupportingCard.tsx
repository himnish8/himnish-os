'use client';

import React from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { ArrowRight, Cpu, Wallet, CheckCircle2 } from 'lucide-react';

interface SupportingCardProps {
  project: Project;
}

export function SupportingCard({ project }: SupportingCardProps) {
  const isIot = project.slug === 'smart-iot-dustbin';
  const Icon = isIot ? Cpu : Wallet;
  const accentColor = isIot ? 'border-violet-500/30 hover:border-violet-400/60' : 'border-emerald-500/30 hover:border-emerald-400/60';
  const badgeColor = isIot ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';

  return (
    <div className={`group rounded-2xl bg-surface border border-surface-border ${accentColor} p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 shadow-lg hover:shadow-xl`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-foreground/40">
              PROJECT {project.number}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${badgeColor}`}>
              {project.category}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <CheckCircle2 className="w-3 h-3" />
            {project.status}
          </span>
        </div>

        {/* Title */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-surface-card border border-surface-border shrink-0 mt-0.5">
            <Icon className="w-5 h-5 text-brand-400" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-brand-400 transition-colors">
              {project.name}
            </h3>
            <p className="text-xs font-medium text-foreground/75 mt-0.5">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
          {project.summary}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {project.stats.slice(0, 2).map((stat, idx) => (
            <div key={idx} className="p-2 rounded-lg bg-surface-card border border-surface-border text-left">
              <div className="text-xs font-mono font-bold text-brand-400">{stat.value}</div>
              <div className="text-[10px] text-foreground/70 truncate">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-surface-elevated text-foreground/60 text-[10px] font-mono border border-surface-border"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-surface-border/60 mt-6 flex items-center justify-between">
        <span className="text-[11px] font-mono text-foreground/40">
          Architecture Verified
        </span>
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-400 hover:text-brand-300 transition-colors"
        >
          <span>Explore Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
