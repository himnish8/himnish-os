'use client';

import React from 'react';
import { useSystemMode } from './ModeProvider';

interface XRayOverlayProps {
  name: string;
  renderType?: 'client' | 'server';
  dataBinding?: string;
  security?: string;
  children: React.ReactNode;
}

export function XRayOverlay({
  name,
  renderType = 'client',
  dataBinding = 'typed.model',
  security = 'Fail-Closed',
  children,
}: XRayOverlayProps) {
  const { isXRayActive } = useSystemMode();

  if (!isXRayActive) {
    return <>{children}</>;
  }

  return (
    <div className="relative border-2 border-dashed border-cyan-400/60 rounded-2xl p-1 group">
      {/* Top Technical Metadata Tag */}
      <div className="absolute -top-3 left-4 z-30 px-2 py-0.5 rounded bg-[#0a0e14] border border-cyan-400/80 text-[10px] font-mono text-cyan-300 flex items-center gap-2 shadow-lg">
        <span className="font-bold">[{name}]</span>
        <span className="text-foreground/40">•</span>
        <span className="text-emerald-400">render: {renderType}</span>
        <span className="text-foreground/40">•</span>
        <span className="text-brand-400">data: {dataBinding}</span>
        <span className="text-foreground/40">•</span>
        <span className="text-sky-300">sec: {security}</span>
      </div>
      {children}
    </div>
  );
}
