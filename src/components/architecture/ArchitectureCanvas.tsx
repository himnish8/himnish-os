'use client';

import React, { useState } from 'react';
import { SystemArchitecture, systemArchitectures } from '@/content/architecture';
import { Cpu, Shield, Server, ArrowRight, Layers, Lock, Database, Radio, Brain, Terminal, Info, X } from 'lucide-react';

interface ArchitectureCanvasProps {
  initialSystemSlug?: string;
  initialNodeId?: string;
}

export function ArchitectureCanvas({ initialSystemSlug, initialNodeId }: ArchitectureCanvasProps) {
  const [selectedSystemSlug, setSelectedSystemSlug] = useState<string>(initialSystemSlug || 'proctorsync');
  const currentSystem = systemArchitectures.find((s) => s.projectSlug === selectedSystemSlug) || systemArchitectures[0];
  
  const [selectedLayerId, setSelectedLayerId] = useState<string>(currentSystem.availableLayers[0].id);
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(initialNodeId || null);

  // Handle system switch
  const handleSystemChange = (slug: string) => {
    setSelectedSystemSlug(slug);
    const newSys = systemArchitectures.find((s) => s.projectSlug === slug) || systemArchitectures[0];
    setSelectedLayerId(newSys.availableLayers[0].id);
    setInspectedNodeId(null);
  };

  // Filter nodes by active layer
  const activeNodes = currentSystem.nodes.filter((n) => n.layerId === selectedLayerId);
  const inspectedNode = currentSystem.nodes.find((n) => n.id === inspectedNodeId);

  const getNodeTypeIcon = (type: string) => {
    switch (type) {
      case 'ui':
        return <Layers className="w-4 h-4 text-sky-400" />;
      case 'service':
        return <Server className="w-4 h-4 text-brand-400" />;
      case 'security':
        return <Shield className="w-4 h-4 text-cyan-400" />;
      case 'data':
        return <Database className="w-4 h-4 text-amber-400" />;
      case 'hardware':
        return <Cpu className="w-4 h-4 text-violet-400" />;
      case 'ai':
        return <Brain className="w-4 h-4 text-rose-400" />;
      case 'broker':
        return <Radio className="w-4 h-4 text-emerald-400" />;
      default:
        return <Terminal className="w-4 h-4 text-foreground/60" />;
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* System Selection Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-surface border border-surface-border">
        {systemArchitectures.map((sys) => {
          const isSelected = sys.projectSlug === selectedSystemSlug;
          return (
            <button
              key={sys.id}
              onClick={() => handleSystemChange(sys.projectSlug)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 flex items-center gap-2 ${
                isSelected
                  ? 'bg-brand-500/15 text-brand-400 font-bold border border-brand-500/30 shadow-sm'
                  : 'text-foreground/70 hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{sys.name}</span>
            </button>
          );
        })}
      </div>

      {/* Layer Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        <span className="text-xs font-mono text-foreground/40 mr-2 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Architectural Layer:
        </span>
        {currentSystem.availableLayers.map((layer) => {
          const isActive = layer.id === selectedLayerId;
          return (
            <button
              key={layer.id}
              onClick={() => {
                setSelectedLayerId(layer.id);
                setInspectedNodeId(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                isActive
                  ? 'bg-surface-elevated text-brand-400 font-semibold border-brand-500/40 shadow-sm'
                  : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
              }`}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Topology Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Center: Interactive Node Canvas */}
        <div className={`space-y-4 ${inspectedNode ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
          <div className="p-6 rounded-2xl bg-surface border border-surface-border space-y-6 shadow-xl">
            {/* Active Layer Description */}
            <div className="pb-4 border-b border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {currentSystem.availableLayers.find((l) => l.id === selectedLayerId)?.label}
                </h4>
                <p className="text-xs text-foreground/60 mt-0.5">
                  {currentSystem.availableLayers.find((l) => l.id === selectedLayerId)?.description}
                </p>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card border border-surface-border text-foreground/50 shrink-0">
                {activeNodes.length} Component Nodes
              </span>
            </div>

            {/* Nodes Stack / Flow */}
            <div className="space-y-3">
              {activeNodes.map((node, idx) => {
                const isInspected = inspectedNodeId === node.id;

                return (
                  <div
                    key={node.id}
                    onClick={() => setInspectedNodeId(node.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 group ${
                      isInspected
                        ? 'bg-brand-500/10 border-brand-400/80 shadow-lg shadow-brand-500/10'
                        : 'bg-surface-card border-surface-border hover:border-brand-400/40 hover:bg-surface-elevated'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-lg bg-surface border border-surface-border shrink-0">
                          {getNodeTypeIcon(node.type)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-foreground group-hover:text-brand-400 transition-colors">
                              {node.name}
                            </span>
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-surface-elevated text-foreground/60 border border-surface-border">
                              {node.type}
                            </span>
                          </div>
                          <p className="text-xs text-foreground/70 mt-0.5">{node.title}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {node.securityLevel && (
                          <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-surface-border text-cyan-300">
                            {node.securityLevel}
                          </span>
                        )}
                        <span className="text-xs font-mono text-brand-400 group-hover:translate-x-0.5 transition-transform">
                          Inspect →
                        </span>
                      </div>
                    </div>

                    {/* Brief responsibilities snippet */}
                    <div className="text-xs text-foreground/60 leading-relaxed line-clamp-2 pl-10">
                      {node.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Detailed Node Inspector Panel */}
        {inspectedNode && (
          <div className="lg:col-span-5 animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="p-6 rounded-2xl bg-surface border border-brand-500/40 space-y-6 shadow-2xl sticky top-24">
              {/* Inspector Header */}
              <div className="flex items-start justify-between pb-4 border-b border-surface-border">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-surface-card border border-surface-border">
                      {getNodeTypeIcon(inspectedNode.type)}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-brand-400">
                      COMPONENT_INSPECTOR
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-foreground">{inspectedNode.name}</h4>
                  <p className="text-xs text-foreground/70">{inspectedNode.title}</p>
                </div>

                <button
                  onClick={() => setInspectedNodeId(null)}
                  className="p-1 rounded-md text-foreground/40 hover:text-foreground bg-surface-card border border-surface-border"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Description */}
              <div className="space-y-1.5 text-xs">
                <h5 className="font-mono text-foreground/40 uppercase tracking-wider font-semibold">
                  Architectural Role
                </h5>
                <p className="text-foreground/80 leading-relaxed">{inspectedNode.description}</p>
              </div>

              {/* Technology */}
              {inspectedNode.technology && (
                <div className="space-y-1.5 text-xs font-mono">
                  <h5 className="text-foreground/40 uppercase tracking-wider font-semibold">
                    Tech Stack & Protocols
                  </h5>
                  <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border text-brand-300">
                    {inspectedNode.technology}
                  </div>
                </div>
              )}

              {/* Responsibilities */}
              <div className="space-y-2 text-xs">
                <h5 className="font-mono text-foreground/40 uppercase tracking-wider font-semibold">
                  Core Responsibilities
                </h5>
                <ul className="space-y-1.5">
                  {inspectedNode.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-foreground/80 font-mono">
                      <span className="text-brand-400 font-bold">›</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Security Boundary */}
              {inspectedNode.securityLevel && (
                <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono flex items-center justify-between">
                  <span className="text-foreground/70">Security Boundary:</span>
                  <strong className="text-cyan-300">{inspectedNode.securityLevel}</strong>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
