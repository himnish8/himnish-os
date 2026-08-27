'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Server, DollarSign, Brain, Cpu, ArrowRight } from 'lucide-react';

interface NodeData {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  x: number; // percentage
  y: number; // percentage
  targetSlug: string;
  targetName: string;
  color: string;
  borderAccent: string;
}

const NODES: NodeData[] = [
  {
    id: 'security',
    label: 'SECURITY',
    sublabel: 'Fail-Closed & Forensics',
    icon: Shield,
    x: 50,
    y: 15,
    targetSlug: 'proctorsync',
    targetName: 'ProctorSync',
    color: 'text-cyan-400',
    borderAccent: 'border-cyan-500/40 hover:border-cyan-400',
  },
  {
    id: 'enterprise',
    label: 'ENTERPRISE',
    sublabel: 'Workspaces & RBAC',
    icon: Server,
    x: 18,
    y: 48,
    targetSlug: 'proctorsync',
    targetName: 'ProctorSync',
    color: 'text-sky-400',
    borderAccent: 'border-sky-500/40 hover:border-sky-400',
  },
  {
    id: 'fintech',
    label: 'FINTECH',
    sublabel: 'Fixed-Point Precision',
    icon: DollarSign,
    x: 82,
    y: 48,
    targetSlug: 'wealthwise',
    targetName: 'WealthWise & TrackMyWallet',
    color: 'text-emerald-400',
    borderAccent: 'border-emerald-500/40 hover:border-emerald-400',
  },
  {
    id: 'ai',
    label: 'AI / VISION',
    sublabel: 'YOLO Waste Classifier',
    icon: Brain,
    x: 28,
    y: 85,
    targetSlug: 'smart-iot-dustbin',
    targetName: 'Smart IoT Dustbin',
    color: 'text-violet-400',
    borderAccent: 'border-violet-500/40 hover:border-violet-400',
  },
  {
    id: 'iot',
    label: 'IOT / TELEMETRY',
    sublabel: 'ESP8266 & MQTT Broker',
    icon: Cpu,
    x: 72,
    y: 85,
    targetSlug: 'smart-iot-dustbin',
    targetName: 'Smart IoT Dustbin',
    color: 'text-blue-400',
    borderAccent: 'border-blue-500/40 hover:border-blue-400',
  },
];

export function CapabilityNetwork() {
  const [activeNode, setActiveNode] = useState<NodeData | null>(null);
  const router = useRouter();

  const centerX = 50;
  const centerY = 48;

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[440px] sm:h-[480px] bg-surface/50 border border-surface-border rounded-2xl overflow-hidden backdrop-blur-sm p-4 select-none">
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 bg-dot-matrix opacity-40" />

      {/* SVG Network Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {NODES.map((node) => {
          const isActive = activeNode?.id === node.id;
          return (
            <g key={node.id}>
              <line
                x1={`${centerX}%`}
                y1={`${centerY}%`}
                x2={`${node.x}%`}
                y2={`${node.y}%`}
                stroke={isActive ? '#38bdf8' : 'rgba(255, 255, 255, 0.12)'}
                strokeWidth={isActive ? '2.5' : '1.2'}
                strokeDasharray={isActive ? 'none' : '4 4'}
                className="transition-all duration-300"
              />
              {isActive && (
                <circle
                  cx={`${(centerX + node.x) / 2}%`}
                  cy={`${(centerY + node.y) / 2}%`}
                  r="3"
                  fill="#38bdf8"
                  className="animate-ping"
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Central Node: HIMNISH */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center cursor-default"
        style={{ left: `${centerX}%`, top: `${centerY}%` }}
      >
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-brand-500/30 to-cyan-500/30 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-300" />
          <div className="relative w-20 h-20 rounded-full bg-[#0a0e14] border-2 border-brand-400/80 flex flex-col items-center justify-center shadow-xl">
            <span className="text-[11px] font-mono tracking-widest text-brand-400 font-bold">HIMNISH</span>
            <span className="text-[9px] font-mono text-foreground/50">SYSTEM_CORE</span>
          </div>
        </div>
        <span className="mt-2 text-[10px] font-mono tracking-widest text-foreground/40 uppercase">
          Architecture Hub
        </span>
      </div>

      {/* Satellite Capability Nodes */}
      {NODES.map((node) => {
        const Icon = node.icon;
        const isActive = activeNode?.id === node.id;

        return (
          <div
            key={node.id}
            onMouseEnter={() => setActiveNode(node)}
            onMouseLeave={() => setActiveNode(null)}
            onClick={() => router.push(`/work/${node.targetSlug}`)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0a0e14] border transition-all duration-200 shadow-lg ${
                isActive
                  ? `${node.borderAccent} bg-surface-elevated scale-105 shadow-brand-500/20`
                  : 'border-surface-border hover:border-surface-border/80'
              }`}
            >
              <div className={`p-1.5 rounded-lg bg-surface ${node.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left font-mono">
                <span className="text-xs font-bold text-foreground tracking-tight">
                  {node.label}
                </span>
                <span className="text-[10px] text-foreground/50 hidden sm:inline">
                  {node.sublabel}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Dynamic Bottom Context Bar */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#0a0e14]/90 border border-surface-border backdrop-blur-md text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
          {activeNode ? (
            <span className="text-foreground">
              <strong className="text-brand-400">{activeNode.label}</strong> maps to{' '}
              <span className="underline decoration-brand-400/50">{activeNode.targetName}</span>
            </span>
          ) : (
            <span className="text-foreground/60">
              Hover nodes to trace architectural connections · Click to explore system
            </span>
          )}
        </div>

        {activeNode && (
          <button
            onClick={() => router.push(`/work/${activeNode.targetSlug}`)}
            className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
          >
            Open <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
