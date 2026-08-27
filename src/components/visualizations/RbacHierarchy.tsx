'use client';

import React, { useState } from 'react';
import { Shield, Lock, AlertTriangle, Key, Users, CheckCircle2, ArrowDown } from 'lucide-react';

interface RbacProps {
  rbacModel?: {
    hierarchy: string[];
    failClosedRule: string;
    principles: string[];
  };
  mfaHierarchy?: {
    level: string;
    policy: string;
    enforcement: string;
  }[];
}

export function RbacHierarchy({ rbacModel, mfaHierarchy }: RbacProps) {
  const [activeTab, setActiveTab] = useState<'rbac' | 'mfa'>('rbac');

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header with Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>Security Engineering</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            Enterprise RBAC & MFA Policy Cascade
          </h3>
        </div>

        <div className="flex items-center p-1 rounded-lg bg-surface-card border border-surface-border">
          <button
            onClick={() => setActiveTab('rbac')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
              activeTab === 'rbac'
                ? 'bg-brand-500/15 text-brand-400 font-semibold border border-brand-500/30'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            RBAC Pipeline
          </button>
          <button
            onClick={() => setActiveTab('mfa')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
              activeTab === 'mfa'
                ? 'bg-brand-500/15 text-brand-400 font-semibold border border-brand-500/30'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            4-Tier MFA Cascade
          </button>
        </div>
      </div>

      {activeTab === 'rbac' ? (
        <div className="space-y-6">
          {/* RBAC Visual Pipeline */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-foreground/40 font-semibold">
              Fail-Closed Request Evaluation Pipeline
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {rbacModel?.hierarchy.map((step, idx) => (
                <div
                  key={idx}
                  className="relative p-3.5 rounded-xl bg-surface-card border border-surface-border text-xs space-y-1.5 group hover:border-brand-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-brand-400">
                    <span>STEP 0{idx + 1}</span>
                    <Lock className="w-3 h-3 text-brand-400/60" />
                  </div>
                  <div className="font-semibold text-foreground text-xs">{step}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Fail-Closed Rule Box */}
          {rbacModel?.failClosedRule && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="text-xs font-mono font-bold text-rose-400 uppercase">
                  Fail-Closed Authorization Rule
                </h5>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  {rbacModel.failClosedRule}
                </p>
              </div>
            </div>
          )}

          {/* Security Principles */}
          {rbacModel?.principles && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {rbacModel.principles.map((principle, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-surface border border-surface-border text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{principle}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-foreground/40 font-semibold mb-2">
            Cascading Policy Hierarchy (Strongest Policy Wins)
          </div>

          <div className="space-y-3">
            {mfaHierarchy?.map((tier, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-cyan-400/40 transition-colors"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">LEVEL 0{idx + 1}</span>
                    <h5 className="text-sm font-semibold text-foreground">{tier.level}</h5>
                  </div>
                  <p className="text-xs text-foreground/70">{tier.policy}</p>
                </div>

                <div className="shrink-0 px-3 py-1 rounded bg-surface border border-surface-border text-[11px] font-mono text-cyan-300">
                  {tier.enforcement}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-border text-xs text-foreground/60 leading-relaxed font-mono">
            <strong className="text-foreground">Policy Resolution Guarantee:</strong> If a candidate opts for single-factor login, but the tenant requires 2FA and the exam action requires Step-Up WebAuthn, the system automatically mandates the Step-Up challenge before unlocking cryptographic keys.
          </div>
        </div>
      )}
    </div>
  );
}
