'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { ModeSwitch } from '@/components/projects/ModeSwitch';
import { ExamLifecycle } from '@/components/visualizations/ExamLifecycle';
import { RbacPlayground } from '@/components/visualizations/RbacPlayground';
import { PolicyCascadeVisualizer } from '@/components/visualizations/PolicyCascadeVisualizer';
import { CodeDiffViewer } from '@/components/cse/CodeDiffViewer';
import { XRayOverlay } from '@/components/system/XRayOverlay';
import { useSystemMode } from '@/components/system/ModeProvider';
import {
  Shield,
  Layers,
  Lock,
  WifiOff,
  Eye,
  CheckCircle2,
  FileText,
  AlertTriangle,
  ArrowRight,
  Database,
  Terminal,
  Activity,
  Award,
  Key,
  Clock,
  UserCheck,
  Server,
  Cpu
} from 'lucide-react';

export default function ProctorSyncCaseStudy() {
  const project = getProjectBySlug('proctorsync');
  const [technicalMode, setTechnicalMode] = useState<boolean>(true);
  const { toggleXRay, isXRayActive } = useSystemMode();

  if (!project) return null;
  const cs = project.caseStudy!;

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Console Header */}
      <div className="space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/60 hover:text-cyan-400 transition-colors"
          >
            <span>← /work</span>
          </Link>

          <div className="flex items-center gap-3">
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
            <ModeSwitch
              mode={technicalMode ? 'technical' : 'overview'}
              onChange={(m) => setTechnicalMode(m === 'technical')}
            />
          </div>
        </div>

        {/* Engineering Console Header Panel */}
        <div className="p-6 rounded-2xl bg-surface border border-surface-border font-mono space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pb-4 border-b border-surface-border/60">
            <div>
              <span className="text-foreground/40 block">PROJECT</span>
              <span className="text-cyan-400 font-bold">01 // PROCTORSYNC</span>
            </div>
            <div>
              <span className="text-foreground/40 block">STATUS</span>
              <span className="text-emerald-400 font-bold">IMPLEMENTATION COMPLETE</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DOMAIN</span>
              <span className="text-foreground font-bold">ENTERPRISE / CBT</span>
            </div>
            <div>
              <span className="text-foreground/40 block">SECURITY MODEL</span>
              <span className="text-cyan-300 font-bold">FAIL-CLOSED RBAC</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-sans tracking-tight">
              ProctorSync
            </h1>
            <p className="text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-4xl">
              {cs.heroTagline}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border/60">
            {project.stats.map((s) => (
              <div key={s.label} className="space-y-0.5">
                <span className="text-[11px] text-foreground/50">{s.label}</span>
                <div className="text-xl font-bold text-cyan-300">{s.value}</div>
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
            ENGINEER · ARCHITECT · BUILDER
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-foreground/80 font-sans text-xs">
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block text-cyan-300">Architecture & Security</strong>
            <p>Designed and implemented a layered architecture (Validator → Repository → Service → Route/API → UI) with fail-closed authorization, organization-aware RBAC, and hierarchical MFA governance.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block text-cyan-300">Full-Stack Implementation</strong>
            <p>Built the TypeScript, React 19, and React Router 7 application with PostgreSQL persistence, Drizzle ORM, role-aware workspaces, examination workflows, and enterprise administrative surfaces.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block text-cyan-300">Integrity & Reliability</strong>
            <p>Implemented security/integrity foundations including offline reconciliation, signed/hash-verified artifacts, WebAuthn strong-factor authentication, audit event correlation, and release-readiness verification.</p>
          </div>
        </div>
      </section>

      {/* 00.1 Engineering Status Matrix (Implemented vs Tooling vs External) */}
      <section className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-3">
          <div>
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              CREDIBILITY & ENGINEERING STATUS MATRIX
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              Source-Grounded Capability Boundaries
            </h2>
          </div>
          <span className="text-[11px] font-mono text-foreground/50">
            Source of Truth Verification
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Implemented in Source */}
          <div className="p-5 rounded-xl bg-surface-card border border-emerald-500/30 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>IMPLEMENTED IN SOURCE</span>
            </div>
            <ul className="space-y-2 text-xs text-foreground/75 font-sans leading-relaxed list-disc list-inside">
              <li>17-role enterprise workspace model</li>
              <li>Fail-closed tenant-scoped RBAC engine</li>
              <li>4-tier cascading MFA policy resolver</li>
              <li>WebAuthn / passkeys registration & verification</li>
              <li>PostgreSQL persistence & Drizzle ORM repositories</li>
              <li>IndexedDB atomic capture & monotonic reconciliation</li>
              <li>AES-256-GCM package encapsulation & SHA-256 digests</li>
              <li>SCIM v2 user/group provisioning & IdP mapping</li>
              <li>Four-eyes dual-approval operational controls</li>
              <li>Server-authoritative time verification</li>
            </ul>
          </div>

          {/* Validation & Acceptance Tooling */}
          <div className="p-5 rounded-xl bg-surface-card border border-cyan-500/30 space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-xs">
              <Terminal className="w-4 h-4 shrink-0" />
              <span>VALIDATION & ACCEPTANCE TOOLING</span>
            </div>
            <ul className="space-y-2 text-xs text-foreground/75 font-sans leading-relaxed list-disc list-inside">
              <li>Production-scale load planning & SLO definitions</li>
              <li>Chaos scenario execution runbooks</li>
              <li>Database schema preflight & migration guard scripts</li>
              <li>PostgreSQL backup and restore verification scripts</li>
              <li>Release-readiness policies & enterprise audit scripts</li>
              <li>Vitest source-contract & security test suites</li>
              <li>Docker containerization & Kubernetes render manifests</li>
            </ul>
          </div>

          {/* Environment & External Acceptance */}
          <div className="p-5 rounded-xl bg-surface-card border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-mono font-bold text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>EXTERNAL ACCEPTANCE GATES</span>
            </div>
            <p className="text-[11px] text-foreground/60 font-sans">
              Explicitly treated as runtime environment acceptance gates:
            </p>
            <ul className="space-y-2 text-xs text-foreground/75 font-sans leading-relaxed list-disc list-inside">
              <li>Production-like multi-node staging cluster</li>
              <li>Live institutional pilot examinations</li>
              <li>External IdP (OIDC/SAML) / SCIM provider interoperability</li>
              <li>Production hardware KMS/HSM provider integration</li>
              <li>Enterprise SIEM receiver interoperability in active SOC</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 01. Problem & Context */}
      <XRayOverlay name="Section: Problem Statement" renderType="server" dataBinding="project.caseStudy.problemStatement">
        <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-4">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            01. PROBLEM & CONTEXT
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            The Integrity Deficit in Computer-Based Assessment
          </h2>
          <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
            {cs.problemStatement}
          </p>
        </section>
      </XRayOverlay>

      {/* 02. System Lifecycle Pipeline */}
      <XRayOverlay name="Component: ExamLifecycle" renderType="client" dataBinding="project.lifecycle">
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-surface-border pb-3">
            <div>
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
                02. SYSTEM LIFECYCLE
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                14-Stage High-Stakes Assessment Pipeline
              </h2>
            </div>
            <span className="text-xs font-mono text-foreground/40 hidden sm:inline">
              Authoring → Forensic Verification
            </span>
          </div>

          <ExamLifecycle />
        </section>
      </XRayOverlay>

      {/* 03. Interactive RBAC Playground */}
      <XRayOverlay name="Component: RbacPlayground" renderType="client" dataBinding="curated.rbacMatrix">
        <section className="space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              03. ACCESS CONTROL MATRIX
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Fail-Closed Role-Based Access Control
            </h2>
            <p className="text-xs text-foreground/60 mt-1 font-mono">
              Simulate role, resource, and action requests through the authorization engine.
            </p>
          </div>

          <RbacPlayground />
        </section>
      </XRayOverlay>

      {/* 04. 2FA / WebAuthn Policy Hierarchy Visualizer */}
      <XRayOverlay name="Component: PolicyCascadeVisualizer" renderType="client" dataBinding="mfa.cascadeHierarchy">
        <section className="space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-sky-400 font-bold uppercase">
              04. STRONG AUTH & MULTI-FACTOR HIERARCHY
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              4-Tier Cascading MFA & WebAuthn / Passkeys Engine
            </h2>
            <p className="text-xs text-foreground/60 mt-1 font-mono">
              Evaluate how Platform, Organization, Role, and User policies resolve to enforce hardware security keys (WebAuthn) and TOTP.
            </p>
          </div>

          <PolicyCascadeVisualizer />
        </section>
      </XRayOverlay>

      {/* 05. 17 Enterprise Roles Table */}
      <XRayOverlay name="Section: Enterprise Roles" renderType="server" dataBinding="project.caseStudy.rolesAndWorkspaces">
        <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              05. ENTERPRISE ROLES & BOUNDARIES
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              17 Isolated Enterprise Workspaces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cs.rolesAndWorkspaces?.map((r) => (
              <div key={r.role} className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2 text-xs font-mono">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-foreground">{r.role}</span>
                  <span className="text-[10px] text-cyan-300 px-1.5 py-0.2 rounded bg-surface border border-surface-border">
                    {r.scope}
                  </span>
                </div>
                <p className="text-[11px] text-foreground/60 font-sans">{r.dashboardFocus}</p>
                <div className="pt-2 border-t border-surface-border/60 text-[10px] text-foreground/40">
                  Permissions: {r.permissions.slice(0, 2).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </section>
      </XRayOverlay>

      {/* 06. Encrypted Exam Package & Authoritative Offline Resilience */}
      <XRayOverlay name="Section: Offline Resilience" renderType="server" dataBinding="project.caseStudy.offlineResilience">
        <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-violet-400 font-bold uppercase">
              06. OFFLINE RESILIENCE & PACKAGE ENCRYPTION
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Engineered to Prevent Silent Answer Loss & Replay Conflicts
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cs.offlineResilience?.map((step) => (
              <div key={step.step} className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2 text-xs">
                <div className="font-mono font-bold text-cyan-300">{step.step}</div>
                <p className="text-foreground/75 font-sans leading-relaxed">{step.action}</p>
                <div className="pt-2 border-t border-surface-border/60 text-[11px] font-mono text-emerald-400">
                  Integrity Principle: {step.reconciliation}
                </div>
              </div>
            ))}
          </div>
        </section>
      </XRayOverlay>

      {/* 07. Enterprise Identity, SCIM & Four-Eyes Dual Governance */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            07. ENTERPRISE IDENTITY & FOUR-EYES GOVERNANCE
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Identity Federation, SCIM v2 & Dual-Approval Controls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-surface-card border border-surface-border space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-xs">
              <UserCheck className="w-4 h-4" />
              <span>SCIM v2 & Identity Federation</span>
            </div>
            <p className="text-xs text-foreground/75 font-sans leading-relaxed">
              Supports SCIM v2 automated user and group provisioning, SCIM token management, and federated identity mappings (OIDC/SAML) for enterprise directory synchronization.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-card border border-surface-border space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-xs">
              <Shield className="w-4 h-4" />
              <span>Four-Eyes Dual Approvals</span>
            </div>
            <p className="text-xs text-foreground/75 font-sans leading-relaxed">
              High-privilege operational actions (package releases, result unfreezes, emergency admission overrides) require dual authorization with independent requester and approver sign-offs.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-card border border-surface-border space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-xs">
              <Clock className="w-4 h-4" />
              <span>Server-Authoritative Time</span>
            </div>
            <p className="text-xs text-foreground/75 font-sans leading-relaxed">
              Examination deadlines, step-up expirations, and telemetry signals derive strictly from server-authoritative timestamps to prevent candidate client clock manipulation.
            </p>
          </div>
        </div>
      </section>

      {/* 08. Operational Readiness & Release Tooling */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            08. OPERATIONAL READINESS & RELEASE TOOLING
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Production Engineering & Resilience Tooling
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-1.5">
            <span className="text-cyan-400 font-bold text-[11px] block">MIGRATION GUARDS</span>
            <p className="text-[11px] text-foreground/70 font-sans">
              Deployment schema preflight checks prevent accidental breaking changes and verify PostgreSQL schema state before application boot.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-1.5">
            <span className="text-cyan-400 font-bold text-[11px] block">BACKUP & RESTORE</span>
            <p className="text-[11px] text-foreground/70 font-sans">
              Automated database backup routines and restore verification scripts designed to validate recovery point objectives (RPO).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-1.5">
            <span className="text-cyan-400 font-bold text-[11px] block">CONTAINERIZATION</span>
            <p className="text-[11px] text-foreground/70 font-sans">
              Dockerized build pipeline with multi-stage builds and Kubernetes validation manifests for staging and cluster deployment.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-1.5">
            <span className="text-cyan-400 font-bold text-[11px] block">RELEASE AUDIT</span>
            <p className="text-[11px] text-foreground/70 font-sans">
              Automated release-readiness policy validation scripts that audit configuration drift, secret exposure, and contract compliance.
            </p>
          </div>
        </div>
      </section>

      {/* 09. Architectural Code Refactoring Diff */}
      <section className="space-y-4">
        <CodeDiffViewer
          title="Monotonic Answer Sequence Sync vs Naive Synchronous HTTP"
          category="DISTRIBUTED STATE CONCURRENCY"
          explanation="Standard assessment software issues synchronous HTTP POST requests per candidate interaction, causing UI lockouts and race conditions during packet loss. ProctorSync commits locally to IndexedDB with monotonic sequence numbers and reconciles idempotently upon reconnection."
          beforeLabel="VULNERABLE (SYNCHRONOUS HTTP POST)"
          beforeCode={`// Naive HTTP request prone to dropped packets & race overwrites
async function handleOptionSelect(questionId, optionId) {
  setLoading(true);
  try {
    const res = await fetch('/api/submit-answer', {
      method: 'POST',
      body: JSON.stringify({ questionId, optionId })
    });
    if (!res.ok) alert('Network error! Answer not saved.');
  } finally {
    setLoading(false);
  }
}`}
          afterLabel="ENGINEERED (ATOMIC INDEXEDDB + MONOTONIC SYNC QUEUE)"
          afterCode={`// Atomic local persistence + monotonic sequence reconciliation
async function handleOptionSelect(questionId: string, optionId: string): Promise<void> {
  const nextSeq = await db.meta.getSequenceCounter(candidateId);
  const mutation: AnswerMutation = {
    questionId,
    optionId,
    sequence: nextSeq + 1,
    clientTimestampUtc: new Date().toISOString(),
    checksum: computeSha256Digest({ questionId, optionId, seq: nextSeq + 1 })
  };

  // 1. Commit atomically to local IndexedDB (zero network latency)
  await db.localAnswers.put(mutation);
  await db.meta.incrementSequence(candidateId);

  // 2. Dispatch to background sync worker (non-blocking)
  syncWorker.enqueue(mutation);
}`}
        />
      </section>

      {/* 10. Verified Technology Stack */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            10. VERIFIED TECHNOLOGY STACK
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Source-Backed Implementation Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cs.stack?.map((group) => (
            <div key={group.category} className="p-5 rounded-xl bg-surface-card border border-surface-border space-y-3">
              <h4 className="font-mono font-bold text-cyan-400 text-xs uppercase tracking-wider border-b border-surface-border/60 pb-2">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded bg-surface border border-surface-border text-[11px] font-mono text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Engineering Decisions & Architecture Lab Link */}
      <section className="p-8 rounded-2xl bg-gradient-to-br from-surface to-surface-card border border-surface-border space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              11. SYSTEM ARCHITECTURE EXPLORER
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Inspect ProctorSync Node Graph & Failure Modes
            </h3>
            <p className="text-xs text-foreground/70 font-sans">
              Launch the full-screen interactive node explorer in the Architecture Lab.
            </p>
          </div>

          <Link
            href="/lab?system=proctorsync"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-md shrink-0"
          >
            <span>Open in Architecture Lab</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
