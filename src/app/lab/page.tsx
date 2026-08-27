'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { systemArchitectures, SystemArchitecture, ArchitectureNode } from '@/content/architecture';
import { AlgorithmVisualizer } from '@/components/cse/AlgorithmVisualizer';
import { ProcessMonitorTable } from '@/components/projects/ProcessMonitorTable';
import { SystemResourceInspector } from '@/components/cse/SystemResourceInspector';
import { Layers, Shield, AlertTriangle, CheckCircle2, Terminal, ArrowRight, Cpu, Zap, Activity } from 'lucide-react';

function ArchitectureLabContent() {
  const searchParams = useSearchParams();
  const initialSystemSlug = searchParams.get('system') || 'proctorsync';

  const [activeTab, setActiveTab] = useState<'topology' | 'algorithms' | 'telemetry'>('topology');
  const [activeSystem, setActiveSystem] = useState<SystemArchitecture>(() => {
    return systemArchitectures.find((s) => s.projectSlug === initialSystemSlug) || systemArchitectures[0];
  });
  const [activeLayer, setActiveLayer] = useState<string>(activeSystem.availableLayers[0]?.id || 'application');
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(activeSystem.nodes[0] || null);
  const [isFailureMode, setIsFailureMode] = useState<boolean>(false);

  useEffect(() => {
    const sys = systemArchitectures.find((s) => s.projectSlug === initialSystemSlug);
    if (sys) {
      setActiveSystem(sys);
      setActiveLayer(sys.availableLayers[0]?.id || 'application');
      setSelectedNode(sys.nodes[0] || null);
    }
  }, [initialSystemSlug]);

  const handleSelectSystem = (sys: SystemArchitecture) => {
    setActiveSystem(sys);
    setActiveLayer(sys.availableLayers[0]?.id || 'application');
    setSelectedNode(sys.nodes[0] || null);
  };

  const filteredNodes = activeSystem.nodes.filter(
    (node) => !activeLayer || node.layerId === activeLayer || activeLayer === 'all'
  );

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-mono">
      {/* Lab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-border pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-bold">
            <Layers className="w-4 h-4" />
            <span>HIMNISH.OS // ARCHITECTURE_LAB_&_CSE_SANDBOX</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-foreground font-sans">
            Multi-Tier System Topology & Algorithm Laboratory
          </h1>
          <p className="text-xs sm:text-sm text-foreground/70 font-sans">
            Inspect component contracts, boundaries, inputs, outputs, concurrency locks, and simulate failure resilience.
          </p>
        </div>

        {/* Lab Primary Section Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-surface border border-surface-border self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('topology')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
              activeTab === 'topology'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Topology & Failures</span>
          </button>
          <button
            onClick={() => setActiveTab('algorithms')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
              activeTab === 'algorithms'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>CS Algorithms Sandbox</span>
          </button>
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
              activeTab === 'telemetry'
                ? 'bg-violet-500/20 text-violet-300 font-bold border border-violet-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Simulated Telemetry</span>
          </button>
        </div>
      </div>

      {/* Mode 1: System Topology & Failure Mode */}
      {activeTab === 'topology' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Failure Mode Toggle Bar */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-surface-card border border-surface-border">
            <div className="text-xs text-foreground/70 font-sans">
              Simulate network blackouts, MQTT broker outages, and database failover protocols.
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFailureMode(false)}
                className={`px-3 py-1 rounded-lg text-xs transition-all ${
                  !isFailureMode
                    ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                NORMAL
              </button>
              <button
                onClick={() => setIsFailureMode(true)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs transition-all ${
                  isFailureMode
                    ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40 animate-pulse'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>FAILURE SIMULATION</span>
              </button>
            </div>
          </div>

          {/* Failure Alert Banner */}
          {isFailureMode && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/40 flex items-center justify-between gap-4 text-rose-300 text-xs animate-in fade-in duration-150">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <strong className="font-bold">FAILURE SIMULATION ACTIVE:</strong> Network partitions, broker outages, and gateway exceptions injected.
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 hidden sm:inline">
                RESILIENCE TEST
              </span>
            </div>
          )}

          {/* System Selector Bar */}
          <div className="flex flex-wrap gap-2">
            {systemArchitectures.map((sys) => (
              <button
                key={sys.id}
                onClick={() => handleSelectSystem(sys)}
                className={`px-3.5 py-2 rounded-xl text-xs transition-all ${
                  activeSystem.id === sys.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 font-bold shadow-md shadow-cyan-500/10'
                    : 'bg-surface text-foreground/60 hover:text-foreground border border-surface-border'
                }`}
              >
                {sys.name}
              </button>
            ))}
          </div>

          {/* Layer Filters */}
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => setActiveLayer('all')}
              className={`px-3 py-1 rounded-lg border transition-all ${
                activeLayer === 'all'
                  ? 'bg-surface-elevated text-foreground font-bold border-foreground/40'
                  : 'bg-surface text-foreground/60 border-surface-border'
              }`}
            >
              All Layers
            </button>
            {activeSystem.availableLayers.map((l) => (
              <button
                key={l.id}
                onClick={() => setActiveLayer(l.id)}
                className={`px-3 py-1 rounded-lg border transition-all ${
                  activeLayer === l.id
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border-cyan-400'
                    : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Main Architecture Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Interactive Node Canvas */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[10px] text-foreground/50 uppercase font-bold">
                COMPONENT TOPOLOGY ({filteredNodes.length} NODES)
              </div>

              <div className="space-y-2.5">
                {filteredNodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  const isCompromised = isFailureMode && node.failureMode?.isCompromisedOnFailure;

                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? 'bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10'
                          : isCompromised
                          ? 'bg-rose-500/10 border-rose-500/60 hover:bg-rose-500/20'
                          : 'bg-surface border-surface-border hover:border-surface-border/80 hover:bg-surface-elevated'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-foreground text-xs">{node.name}</span>
                          <span className="text-[10px] text-cyan-300 px-1.5 py-0.2 rounded bg-surface border border-surface-border">
                            {node.type.toUpperCase()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {isCompromised ? (
                            <span className="text-[10px] font-bold text-rose-400 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              <span>PARTITIONED</span>
                            </span>
                          ) : (
                            <span className="text-[10px] text-emerald-400 font-bold">HEALTHY</span>
                          )}
                        </div>
                      </div>

                      <p className="text-[11px] text-foreground/70 font-sans mt-1">
                        {node.description}
                      </p>

                      {node.technology && (
                        <div className="text-[10px] text-foreground/40 font-mono mt-2 pt-2 border-t border-surface-border/50">
                          Tech: {node.technology}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Component Inspector Panel */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 p-6 rounded-2xl bg-[#080b11] border border-surface-border space-y-4 shadow-2xl text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50 text-[10px] uppercase font-bold">
                  <span>COMPONENT INSPECTOR</span>
                  <span className="text-cyan-400">{selectedNode?.id || 'NONE'}</span>
                </div>

                {selectedNode ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-bold text-foreground font-sans">
                        {selectedNode.title}
                      </h3>
                      <p className="text-foreground/70 font-sans text-xs mt-1 leading-relaxed">
                        {selectedNode.description}
                      </p>
                    </div>

                    {/* Security Level */}
                    {selectedNode.securityLevel && (
                      <div className="flex justify-between items-center p-2 rounded-lg bg-surface border border-surface-border">
                        <span className="text-foreground/50">Security Boundary:</span>
                        <span className="text-cyan-300 font-bold">{selectedNode.securityLevel}</span>
                      </div>
                    )}

                    {/* Responsibilities */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-foreground/50 uppercase font-bold">Core Responsibilities</span>
                      <ul className="space-y-1 text-foreground/80 font-sans text-xs">
                        {selectedNode.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-cyan-400">›</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Inputs & Outputs */}
                    {selectedNode.inputs && (
                      <div className="space-y-1 text-[11px]">
                        <span className="text-[10px] text-foreground/50 uppercase font-bold">Inputs / Triggers</span>
                        <div className="text-foreground/80">{selectedNode.inputs.join(', ')}</div>
                      </div>
                    )}

                    {selectedNode.outputs && (
                      <div className="space-y-1 text-[11px]">
                        <span className="text-[10px] text-foreground/50 uppercase font-bold">Emissions / Outputs</span>
                        <div className="text-foreground/80">{selectedNode.outputs.join(', ')}</div>
                      </div>
                    )}

                    {/* Failure Mode Card */}
                    {selectedNode.failureMode && (
                      <div className={`p-3.5 rounded-xl border space-y-1.5 ${
                        isFailureMode ? 'bg-rose-500/10 border-rose-500/50 text-rose-300' : 'bg-surface border-surface-border text-foreground/80'
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold text-[11px]">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                          <span>Failure Mode Analysis</span>
                        </div>
                        <div className="text-[11px] font-sans"><strong>Cause:</strong> {selectedNode.failureMode.cause}</div>
                        <div className="text-[11px] font-sans"><strong>Impact:</strong> {selectedNode.failureMode.impact}</div>
                        <div className="text-[11px] font-sans text-emerald-400"><strong>Fallback Protocol:</strong> {selectedNode.failureMode.fallback}</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-foreground/40 text-center py-12">
                    Select a component node to inspect contracts.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: CS Algorithms Sandbox */}
      {activeTab === 'algorithms' && (
        <AlgorithmVisualizer />
      )}

      {/* Mode 3: Simulated Architecture Telemetry */}
      {activeTab === 'telemetry' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="p-4 rounded-xl bg-surface-card border border-surface-border text-xs text-foreground/70 font-sans">
            Interactive simulated process allocator and workstation thread monitor demonstrating systems telemetry modeling.
          </div>
          <ProcessMonitorTable />
          <SystemResourceInspector />
        </div>
      )}
    </div>
  );
}

export default function ArchitectureLabPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center font-mono text-xs text-cyan-400">Loading Architecture Lab & CSE Sandbox...</div>}>
      <ArchitectureLabContent />
    </Suspense>
  );
}
