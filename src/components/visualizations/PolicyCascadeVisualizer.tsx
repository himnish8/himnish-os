'use client';

import React, { useState } from 'react';
import { Shield, Key, Lock, CheckCircle2, ArrowDown } from 'lucide-react';

export function PolicyCascadeVisualizer() {
  const [platformPolicy, setPlatformPolicy] = useState<'OPTIONAL' | 'REQUIRED_MFA' | 'REQUIRED_HARDWARE_KEY'>('OPTIONAL');
  const [orgPolicy, setOrgPolicy] = useState<'OPTIONAL' | 'REQUIRED_MFA'>('REQUIRED_MFA');
  const [rolePolicy, setRolePolicy] = useState<'OPTIONAL' | 'REQUIRED_MFA' | 'REQUIRED_STEPUP'>('REQUIRED_STEPUP');
  const [userPolicy, setUserPolicy] = useState<'OPTIONAL' | 'OPT_IN_MFA'>('OPTIONAL');

  // Compute effective requirement
  const computeEffectivePolicy = () => {
    if (platformPolicy === 'REQUIRED_HARDWARE_KEY') return 'REQUIRED_HARDWARE_KEY (WebAuthn FIDO2)';
    if (rolePolicy === 'REQUIRED_STEPUP') return 'REQUIRED_STEPUP (Re-Auth on sensitive mutation)';
    if (platformPolicy === 'REQUIRED_MFA' || orgPolicy === 'REQUIRED_MFA') return 'REQUIRED_MFA (TOTP / SMS)';
    if (userPolicy === 'OPT_IN_MFA') return 'OPT_IN_MFA (User Enforced)';
    return 'OPTIONAL (Single Factor)';
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-xl text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Key className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground">MFA_POLICY_CASCADE_ENGINE</span>
        </div>
        <span className="text-[11px] text-cyan-300">RULE: STRONGEST APPLICABLE POLICY WINS</span>
      </div>

      {/* 4-Tier Interactive Configuration Toggles */}
      <div className="space-y-3">
        {/* Tier 1: Platform */}
        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-cyan-400 font-bold uppercase">LEVEL 01: PLATFORM SECURITY POLICY</span>
            <div className="text-sm font-bold text-foreground">Global System Directive</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['OPTIONAL', 'REQUIRED_MFA', 'REQUIRED_HARDWARE_KEY'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPlatformPolicy(p)}
                className={`px-2.5 py-1 rounded text-[11px] border transition-all ${
                  platformPolicy === p
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                    : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Tier 2: Organization */}
        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-brand-400 font-bold uppercase">LEVEL 02: ORGANIZATION POLICY</span>
            <div className="text-sm font-bold text-foreground">Institutional Tenant Rule</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['OPTIONAL', 'REQUIRED_MFA'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setOrgPolicy(p)}
                className={`px-2.5 py-1 rounded text-[11px] border transition-all ${
                  orgPolicy === p
                    ? 'bg-brand-500/20 text-brand-300 border-brand-400 font-bold'
                    : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Tier 3: Role */}
        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-sky-400 font-bold uppercase">LEVEL 03: ROLE POLICY</span>
            <div className="text-sm font-bold text-foreground">Action Privileged Boundary</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['OPTIONAL', 'REQUIRED_MFA', 'REQUIRED_STEPUP'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setRolePolicy(p)}
                className={`px-2.5 py-1 rounded text-[11px] border transition-all ${
                  rolePolicy === p
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400 font-bold'
                    : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Tier 4: User */}
        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-emerald-400 font-bold uppercase">LEVEL 04: USER POLICY</span>
            <div className="text-sm font-bold text-foreground">Individual Profile Preference</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['OPTIONAL', 'OPT_IN_MFA'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setUserPolicy(p)}
                className={`px-2.5 py-1 rounded text-[11px] border transition-all ${
                  userPolicy === p
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 font-bold'
                    : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Effective Resolved Policy Result */}
      <div className="p-4 rounded-xl bg-surface-card border border-cyan-400/40 space-y-2">
        <div className="text-[10px] text-foreground/50 uppercase font-bold">
          RESOLVED EFFECTIVE SECURITY REQUIREMENT
        </div>
        <div className="text-base font-bold text-cyan-300 flex items-center gap-2">
          <Shield className="w-5 h-5 text-cyan-400" />
          <span>{computeEffectivePolicy()}</span>
        </div>
        <p className="text-[11px] text-foreground/70 font-sans leading-relaxed">
          The policy resolution engine evaluates the cascade from Platform down to User and enforces the maximum cryptographic constraint.
        </p>
      </div>
    </div>
  );
}
