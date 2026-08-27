'use client';

import React, { useState } from 'react';
import { ProjectLifecycleStage } from '@/lib/types';
import { projects } from '@/content/projects';
import { Shield, CheckCircle, FileCheck, Lock, ArrowRight, UserCheck, Eye, Terminal } from 'lucide-react';

interface ExamLifecycleProps {
  stages?: ProjectLifecycleStage[];
}

export function ExamLifecycle({ stages: propStages }: ExamLifecycleProps) {
  const stages = propStages || projects.find((p) => p.slug === 'proctorsync')?.lifecycle || [];
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const currentStage = stages.find((s) => s.step === selectedStep) || stages[0];

  if (!currentStage) return null;

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 sm:p-8 space-y-8 shadow-xl font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>ProctorSync Architecture</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground font-sans mt-1">
            The 14-Stage High-Stakes Examination Lifecycle
          </h3>
          <p className="text-xs sm:text-sm text-foreground/70 font-sans mt-1 max-w-2xl">
            ProctorSync governs the entire examination workflow from question blueprint creation to encrypted package sealing, candidate kiosk delivery, and long-term forensic archival.
          </p>
        </div>

        <div className="shrink-0 text-xs px-3 py-1.5 rounded-lg bg-surface-card border border-surface-border text-foreground/80">
          Stage <strong className="text-brand-400">{currentStage.step}</strong> of {stages.length}
        </div>
      </div>

      {/* Horizontal Stage Stepper (Scrollable) */}
      <div className="overflow-x-auto pb-3">
        <div className="flex items-center gap-2 min-w-max">
          {stages.map((stage) => {
            const isSelected = stage.step === selectedStep;
            const isPast = stage.step < selectedStep;

            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStep(stage.step)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all duration-150 border ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/80 shadow-md shadow-cyan-500/10'
                    : isPast
                    ? 'bg-surface-card text-foreground/80 border-surface-border hover:border-surface-border/80'
                    : 'bg-surface/60 text-foreground/50 border-surface-border/60 hover:text-foreground/80'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isSelected
                      ? 'bg-cyan-400 text-slate-950'
                      : isPast
                      ? 'bg-surface-elevated text-foreground/60'
                      : 'bg-surface text-foreground/40'
                  }`}
                >
                  {stage.step}
                </span>
                <span className="font-medium">{stage.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Card */}
      <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-6 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-surface-border/60">
          <div>
            <span className="text-[10px] text-cyan-400 font-bold uppercase">
              STAGE {currentStage.step} OF 14
            </span>
            <h4 className="text-lg font-bold text-foreground font-sans mt-0.5">
              {currentStage.name}
            </h4>
          </div>

          {currentStage.securityRole && (
            <div className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded bg-surface border border-surface-border text-brand-300">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Role: {currentStage.securityRole}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-foreground/80 leading-relaxed font-sans">
          {currentStage.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {currentStage.validation && (
            <div className="p-3 rounded-xl bg-surface border border-surface-border space-y-1">
              <span className="text-[10px] text-foreground/50 uppercase font-bold">
                Integrity & Validation Check
              </span>
              <div className="text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{currentStage.validation}</span>
              </div>
            </div>
          )}

          {currentStage.artifacts && currentStage.artifacts.length > 0 && (
            <div className="p-3 rounded-xl bg-surface border border-surface-border space-y-1">
              <span className="text-[10px] text-foreground/50 uppercase font-bold">
                Generated Sealed Artifacts
              </span>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {currentStage.artifacts.map((a, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-surface-card text-[11px] text-cyan-300 border border-surface-border flex items-center gap-1"
                  >
                    <FileCheck className="w-3 h-3" />
                    <span>{a}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
