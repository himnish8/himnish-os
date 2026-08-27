import React from 'react';
import Link from 'next/link';
import { engineeringNotes } from '@/content/notes';
import { FileText, ArrowRight, Clock, Tag } from 'lucide-react';

export default function NotesPage() {
  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
          <FileText className="w-4 h-4" />
          <span>Technical Writing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
          Engineering Notes & Deep Dives
        </h1>
        <p className="text-sm sm:text-base text-foreground/70 leading-relaxed">
          Essays on high-stakes software engineering, fail-closed security architecture, offline sync resilience, and low-friction mobile product design.
        </p>
      </div>

      {/* Notes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {engineeringNotes.map((note) => (
          <Link
            key={note.slug}
            href={`/notes/${note.slug}`}
            className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border hover:border-brand-400/50 transition-all duration-200 group flex flex-col justify-between space-y-6 shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-foreground/50">
                <span className="px-2.5 py-0.5 rounded bg-surface-card border border-surface-border text-brand-400">
                  {note.category}
                </span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{note.readTime}</span>
                </div>
              </div>

              <h2 className="text-xl font-bold text-foreground group-hover:text-brand-400 transition-colors">
                {note.title}
              </h2>

              <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
                {note.abstract}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-surface-elevated text-foreground/60 text-[10px] font-mono border border-surface-border"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-surface-border/60 flex items-center justify-between text-xs font-mono text-brand-400">
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
