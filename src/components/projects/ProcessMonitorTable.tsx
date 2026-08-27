'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { ArrowRight, Terminal, CheckCircle2, ChevronDown, ChevronUp, Layers, ExternalLink } from 'lucide-react';

interface ProcessRow {
  pid: string;
  slug: string;
  name: string;
  domain: string;
  state: 'COMPLETE' | 'PROJECT';
  summary: string;
  technologies: string[];
}

const PROCESS_DATA: ProcessRow[] = [
  {
    pid: '001',
    slug: 'proctorsync',
    name: 'ProctorSync',
    domain: 'Enterprise / Security',
    state: 'COMPLETE',
    summary: 'Secure enterprise examination platform with 17 role-aware workspaces, fail-closed RBAC, and WebAuthn MFA.',
    technologies: ['TypeScript', 'React 19', 'PostgreSQL', 'Drizzle ORM', 'WebAuthn', 'AES-256-GCM'],
  },
  {
    pid: '002',
    slug: 'wealthwise',
    name: 'WealthWise',
    domain: 'FinTech / Data',
    state: 'PROJECT',
    summary: 'Precision wealth platform with sub-cent fixed-point arithmetic and restrained analytical hierarchy.',
    technologies: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'PostgreSQL'],
  },
  {
    pid: '003',
    slug: 'smart-iot-dustbin',
    name: 'Smart-IoT-Dustbin',
    domain: 'AI / Embedded IoT',
    state: 'PROJECT',
    summary: 'Edge computer vision waste classifier (YOLO) with ESP8266 and MQTT pub/sub route intelligence.',
    technologies: ['NodeMCU ESP8266', 'YOLOv5', 'MQTT', 'Node-RED', 'HC-SR04'],
  },
  {
    pid: '004',
    slug: 'trackmywallet',
    name: 'TrackMyWallet',
    domain: 'Personal FinTech',
    state: 'PROJECT',
    summary: 'Bilateral contact-based lending and borrowing relationship ledger with due date notifications.',
    technologies: ['TypeScript', 'React', 'IndexedDB', 'PostgreSQL'],
  },
  {
    pid: '005',
    slug: 'himnish-os',
    name: 'HIMNISH.OS',
    domain: 'Systems / OS',
    state: 'COMPLETE',
    summary: 'Interactive personal computing workstation with CLI allowlist shell, live OS process inspector, and failure simulation.',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'State Machines'],
  },
];

export function ProcessMonitorTable() {
  const [expandedPid, setExpandedPid] = useState<string | null>(null);

  const toggleExpand = (pid: string) => {
    setExpandedPid((prev) => (prev === pid ? null : pid));
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-xl">
      {/* Table Header */}
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-xs text-foreground/50">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground tracking-wider">SYSTEMS_PROCESS_MONITOR</span>
          <span className="text-[10px] text-cyan-300 px-1.5 py-0.2 rounded bg-surface-card border border-surface-border">
            SIMULATED ARCHITECTURE MONITOR
          </span>
        </div>
        <span className="text-[11px] text-emerald-400">4 PROCESSES_ALLOCATED</span>
      </div>

      {/* Column Headers */}
      <div className="hidden sm:grid grid-cols-12 gap-4 px-3 text-[11px] text-foreground/40 font-bold uppercase tracking-wider">
        <div className="col-span-2">PID</div>
        <div className="col-span-4">SYSTEM</div>
        <div className="col-span-4">DOMAIN</div>
        <div className="col-span-2 text-right">STATE</div>
      </div>

      {/* Process Rows */}
      <div className="space-y-1.5 text-xs">
        {PROCESS_DATA.map((proc) => {
          const isExpanded = expandedPid === proc.pid;

          return (
            <div
              key={proc.pid}
              className={`rounded-xl border transition-all ${
                isExpanded
                  ? 'bg-brand-500/10 border-brand-500/40'
                  : 'bg-surface-card border-surface-border hover:border-surface-border/80 hover:bg-surface-elevated'
              }`}
            >
              {/* Row Header Bar */}
              <div
                onClick={() => toggleExpand(proc.pid)}
                className="p-3.5 flex sm:grid grid-cols-12 gap-4 items-center justify-between sm:justify-start cursor-pointer select-none"
              >
                <div className="sm:col-span-2 text-brand-400 font-bold">PID:{proc.pid}</div>
                <div className="sm:col-span-4 font-bold text-foreground truncate">{proc.name}</div>
                <div className="sm:col-span-4 text-foreground/60 hidden sm:block truncate">{proc.domain}</div>
                <div className="sm:col-span-2 flex items-center justify-end gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      proc.state === 'COMPLETE'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-brand-500/15 text-brand-300 border border-brand-500/30'
                    }`}
                  >
                    {proc.state}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-foreground/40" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-foreground/40" />
                  )}
                </div>
              </div>

              {/* Expanded Process Drawer */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-surface-border/60 space-y-3 text-xs animate-in fade-in duration-150">
                  <p className="text-foreground/80 leading-relaxed font-sans">{proc.summary}</p>
                  
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proc.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-surface text-[10px] text-foreground/60 border border-surface-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-between items-center border-t border-surface-border/40">
                    <span className="text-[11px] text-foreground/40">Status: Verified Architecture</span>
                    <Link
                      href={`/work/${proc.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-bold"
                    >
                      <span>Inspect Process</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
