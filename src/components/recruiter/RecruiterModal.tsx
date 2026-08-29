'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';
import { X, Sparkles, FileText, Mail, ArrowRight } from 'lucide-react';
import { useSystemMode } from '@/components/system/ModeProvider';

export function RecruiterModal() {
  const { isRecruiterModalOpen, setRecruiterModalOpen } = useSystemMode();
  const modalRef = useRef<HTMLDivElement>(null);

  const primaryProjects = projects.filter((p) => p.slug !== 'himnish-os');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRecruiterModalOpen) {
        setRecruiterModalOpen(false);
      }

      // Accessible Tab Focus Trap
      if (e.key === 'Tab' && isRecruiterModalOpen && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    if (isRecruiterModalOpen) {
      document.body.style.overflow = 'hidden';
      // Auto-focus the close button or first interactive element
      setTimeout(() => {
        const first = modalRef.current?.querySelector<HTMLElement>('button, [href]');
        first?.focus();
      }, 50);
    } else {
      document.body.style.overflow = 'unset';
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isRecruiterModalOpen, setRecruiterModalOpen]);

  if (!isRecruiterModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-labelledby="recruiter-dossier-title">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#030508]/85 backdrop-blur-md"
        onClick={() => setRecruiterModalOpen(false)}
      />

      {/* Modal Container */}
      <div ref={modalRef} className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#080b11] border border-amber-500/40 p-6 sm:p-10 shadow-2xl shadow-black/80 space-y-8 z-10 text-xs font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-border">
          <div id="recruiter-dossier-title" className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-xs">
            <Sparkles className="w-4 h-4" />
            <span>RECRUITER 60-SECOND SUMMARY DOSSIER</span>
          </div>

          <button
            onClick={() => setRecruiterModalOpen(false)}
            className="p-1.5 rounded-lg bg-surface-card hover:bg-surface-elevated text-foreground/70 hover:text-foreground border border-surface-border transition-colors flex items-center gap-1 text-[11px]"
            aria-label="Close modal"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Candidate Profile Summary */}
        <div className="space-y-3 font-sans">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Himnish Wali
            </h2>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
              Software Engineer · Systems Builder
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 font-medium">
              <span>Integrated M.Tech in CSE (5th Year · 2022–2027)</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed max-w-2xl font-normal">
            Software engineer and dual-degree student focused on building robust, high-security systems across enterprise software, FinTech, AI, and connected IoT hardware.
          </p>

          {/* Direct Actions */}
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs">
            <Link
              href="/resume"
              onClick={() => setRecruiterModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View / Print Résumé (PDF)</span>
            </Link>

            <a
              href={`mailto:${profile.verifiedLinks.email}`}
              className="px-4 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground font-bold border border-surface-border transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>{profile.verifiedLinks.email}</span>
            </a>
          </div>
        </div>

        {/* Professional Experience & Athletic Distinctions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {/* Industry Experience */}
          <div className="p-4 rounded-2xl bg-surface border border-surface-border space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-cyan-400 uppercase">
              <span>INDUSTRY EXPERIENCE</span>
              <span className="text-emerald-400 text-[10px]">MAY – JULY 2025</span>
            </div>
            <div className="font-sans">
              <h4 className="font-bold text-foreground text-sm">ConsultIT Technologies Pvt. Ltd.</h4>
              <p className="text-xs text-cyan-300 font-mono mt-0.5">Web Developer Intern — Testing & Cloud Infrastructure</p>
              <p className="text-xs text-foreground/75 leading-relaxed mt-1">
                Conducted end-to-end web testing, cloud infrastructure orchestration, and automated validation under ISO 9001 & 27001 standards. Mentored by Dr. Ravi Ramakrishnan (Founder & CEO / Training Manager).
              </p>
            </div>
          </div>

          {/* Athletic & Leadership Distinctions */}
          <div className="p-4 rounded-2xl bg-surface border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-300 uppercase">
              <span>LEADERSHIP & ATHLETIC HONORS</span>
              <span className="text-amber-400 text-[10px]">NATIONAL & STATE</span>
            </div>
            <ul className="space-y-1.5 text-xs text-foreground/80 font-sans">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-400 font-bold">🥇</span>
                <span><strong>National Champion (Gold Medal):</strong> 20th National Jeet Kune-Do Championship (JKDFI, 2016)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-300 font-bold">🥉</span>
                <span><strong>National Bronze Medalist:</strong> 18th National Jeet Kune-Do Championship (2014)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-cyan-300 font-bold">🥇</span>
                <span><strong>State Champion (Gold Medal):</strong> Open State Taekwondo Championship (U.P., 2014)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-400 font-bold">🏐</span>
                <span><strong>District Volleyball Champion (1st Place):</strong> 34th District Championship (2018)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4 Flagship Projects Summary */}
        <div className="space-y-4 font-sans">
          <div className="flex items-center justify-between border-b border-surface-border pb-2">
            <h3 className="text-sm font-bold text-foreground font-mono uppercase text-cyan-400">
              Primary Engineered Projects (4 Systems)
            </h3>
            <span className="text-[11px] font-mono text-foreground/50">1-Click Case Studies</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {primaryProjects.map((p) => (
              <Link
                key={p.id}
                href={`/work/${p.slug}`}
                onClick={() => setRecruiterModalOpen(false)}
                className="p-4 rounded-2xl bg-surface border border-surface-border hover:border-cyan-400/50 hover:bg-surface-card transition-all space-y-2 group block"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">[{p.number}] {p.category}</span>
                    <h4 className="font-bold text-foreground text-sm group-hover:text-cyan-300 transition-colors">
                      {p.name}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold px-1.5 py-0.2 rounded bg-emerald-500/10 border border-emerald-500/30">
                    {p.status}
                  </span>
                </div>

                <p className="text-xs text-foreground/75 leading-relaxed">
                  {p.summary}
                </p>

                <div className="pt-2 border-t border-surface-border/50 flex items-center justify-between text-[11px] font-mono text-cyan-400">
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div className="space-y-3 font-mono text-xs">
          <h3 className="text-xs font-bold text-foreground/50 uppercase border-b border-surface-border pb-1">
            CORE TECHNICAL STACK
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px]">
            <div className="p-3 rounded-xl bg-surface-card border border-surface-border space-y-1">
              <span className="text-cyan-300 font-bold block">LANGUAGES</span>
              <span className="text-foreground/80">TypeScript, Python, C++, SQL, Node.js</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-card border border-surface-border space-y-1">
              <span className="text-emerald-400 font-bold block">FRONTEND & UI</span>
              <span className="text-foreground/80">React 19, React Router 7, Next.js, Vite</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-card border border-surface-border space-y-1">
              <span className="text-sky-400 font-bold block">BACKEND & DATA</span>
              <span className="text-foreground/80">PostgreSQL, Drizzle ORM, Docker, REST</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-card border border-surface-border space-y-1">
              <span className="text-amber-400 font-bold block">SECURITY & IOT</span>
              <span className="text-foreground/80">RBAC, WebAuthn, AES-256, MQTT, YOLO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
