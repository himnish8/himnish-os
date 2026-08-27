import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNoteBySlug, engineeringNotes } from '@/content/notes';
import { projects } from '@/content/projects';
import { FileText, Clock, ArrowLeft, ArrowRight, Tag, ShieldCheck, Layers } from 'lucide-react';

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return engineeringNotes.map((note) => ({
    slug: note.slug,
  }));
}

export default async function NoteReaderPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const relatedProjects = projects.filter((p) => note.relatedProjectSlugs.includes(p.slug));

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Top Back Link */}
      <div>
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/50 hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Notes</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-4 pb-8 border-b border-surface-border">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-foreground/60">
          <span className="px-2.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
            {note.category}
          </span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{note.readTime}</span>
          </div>
          <span>•</span>
          <span>{note.date}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground leading-snug">
          {note.title}
        </h1>

        <p className="text-base text-foreground/75 leading-relaxed font-normal italic">
          {note.abstract}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-surface-card text-foreground/60 text-[11px] font-mono border border-surface-border"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Article Body */}
      <article className="prose prose-invert max-w-none space-y-6 text-sm sm:text-base text-foreground/80 leading-relaxed">
        <div className="whitespace-pre-line leading-relaxed font-sans">
          {note.content}
        </div>
      </article>

      {/* Related Systems Reference */}
      {relatedProjects.length > 0 && (
        <section className="pt-8 border-t border-surface-border space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-foreground/40 font-bold">
            Related Architectural Systems
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/work/${proj.slug}`}
                className="p-4 rounded-xl bg-surface border border-surface-border hover:border-brand-400/40 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-foreground text-sm group-hover:text-brand-400 transition-colors">
                    {proj.name}
                  </div>
                  <div className="text-xs text-foreground/60">{proj.tagline}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-brand-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
