'use client';

import React from 'react';
import { GitBranch } from 'lucide-react';

interface EvolutionNode {
  tag: string;
  title: string;
  description: string;
  status: 'merged' | 'active' | 'sealed';
  branch?: string;
}

const EVOLUTION_NODES: EvolutionNode[] = [
  { tag: 'M-01', title: 'Problem & Domain Modeling', description: 'Decomposed enterprise examination, FinTech precision, and edge IoT failure boundaries.', status: 'sealed' },
  { tag: 'M-02', title: 'Layered Architecture Design', description: 'Established strict Validator → Repository → Service → Route/API → UI separation of concerns.', status: 'sealed' },
  { tag: 'M-03', title: 'Fail-Closed RBAC & 4-Tier MFA', description: 'Designed 17-role workspace containment with multi-tier policy resolution where strongest policy wins.', status: 'sealed', branch: 'feat/rbac-matrix' },
  { tag: 'M-04', title: 'Resilient Offline State Machines', description: 'Built IndexedDB atomic persistence and monotonic sync reconciler for network dropouts.', status: 'sealed', branch: 'feat/offline-sync' },
  { tag: 'M-05', title: 'Edge YOLO Vision & MQTT Broker', description: 'Trained multi-class waste model and integrated NodeMCU ESP8266 telemetry over Mosquitto.', status: 'sealed', branch: 'feat/iot-pipeline' },
  { tag: 'M-06', title: 'Comprehensive Validation & Audit', description: 'Sealed cryptographic package hashing, forensic telemetry streams, and fixed-point balance tests.', status: 'sealed' },
];

export function ProjectEvolution() {
  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-xl text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground">PROJECT_EVOLUTION_TREE</span>
        </div>
        <span className="text-[11px] text-emerald-400">STATUS: CONVERGED</span>
      </div>

      <div className="space-y-4 relative pl-4 border-l-2 border-cyan-500/30 ml-2">
        {EVOLUTION_NODES.map((node) => (
          <div key={node.tag} className="relative space-y-1 group">
            {/* Git node commit circle */}
            <div className="absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full bg-surface-card border-2 border-cyan-400 flex items-center justify-center shadow-md">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-cyan-400 font-bold text-[11px]">{node.tag}</span>
              <h4 className="font-bold text-foreground">{node.title}</h4>
              {node.branch && (
                <span className="px-1.5 py-0.2 rounded bg-surface-elevated text-[10px] text-cyan-300 border border-surface-border">
                  {node.branch}
                </span>
              )}
            </div>

            <p className="text-foreground/70 leading-relaxed font-sans text-xs max-w-2xl">
              {node.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
