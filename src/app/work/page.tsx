'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FlagshipCard } from '@/components/projects/FlagshipCard';
import { SupportingCard } from '@/components/projects/SupportingCard';
import { ProjectFileSystem } from '@/components/projects/ProjectFileSystem';
import { projects } from '@/content/projects';
import { Terminal, LayoutGrid, FolderTree, ArrowRight, Sparkles } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Enterprise & Security',
  'FinTech & WealthTech',
  'AI & Embedded IoT',
  'Personal FinTech',
  'Systems & Interactive Computing'
] as const;

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'visual' | 'filesystem'>('visual');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const flagships = filteredProjects.filter((p) => p.isFlagship);
  const supportings = filteredProjects.filter((p) => !p.isFlagship);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080b11] border border-surface-border text-xs font-mono text-cyan-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>~/himnish/work</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-foreground">
          Engineered Systems Catalog
        </h1>
        <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
          Production-grade systems, high-integrity financial engines, and edge IoT devices built around real-world problem domains.
        </p>
      </div>

      {/* View Switcher: VISUAL vs FILE SYSTEM */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-surface-border pb-4">
        {/* Category filters (active when visual mode) */}
        {viewMode === 'visual' ? (
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 font-bold'
                    : 'bg-surface text-foreground/60 hover:text-foreground border border-surface-border hover:bg-surface-elevated'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-xs font-mono text-foreground/50">
            Unix Directory Hierarchy: /work
          </div>
        )}

        {/* View Mode Toggle Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface border border-surface-border font-mono text-xs">
          <button
            onClick={() => setViewMode('visual')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
              viewMode === 'visual'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>VISUAL</span>
          </button>
          <button
            onClick={() => setViewMode('filesystem')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
              viewMode === 'filesystem'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            <span>FILE SYSTEM</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'visual' ? (
        <div className="space-y-12">
          {/* Flagship Projects */}
          {flagships.length > 0 && (
            <div className="space-y-6">
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                FLAGSHIP ENTERPRISE PLATFORMS
              </div>
              <div className="grid grid-cols-1 gap-8">
                {flagships.map((project) => (
                  <FlagshipCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}

          {/* Supporting Systems */}
          {supportings.length > 0 && (
            <div className="space-y-6">
              <div className="text-xs font-mono text-foreground/50 font-bold uppercase tracking-wider">
                SPECIALIZED DOMAIN SYSTEMS & WORKSTATIONS
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {supportings.map((project) => (
                  <SupportingCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* File System View */
        <ProjectFileSystem />
      )}
    </div>
  );
}
