'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Search, Terminal, ArrowRight } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  onOpenSearch: () => void;
}

export function MobileNav({ isOpen, onClose, links, onOpenSearch }: MobileNavProps) {
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-surface border-l border-surface-border p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-surface-border">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-foreground">Himnish Wali</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md bg-surface-card text-foreground/60 hover:text-foreground border border-surface-border"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Search */}
          <button
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="w-full mt-5 flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground/60 text-xs text-left"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5" />
              <span>Search systems & notes...</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-surface-elevated text-foreground/50 rounded">⌘K</kbd>
          </button>

          {/* Links */}
          <nav className="mt-6 space-y-1.5">
            {links.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold'
                      : 'text-foreground/75 hover:text-foreground hover:bg-surface-hover'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-surface-border">
          <p className="text-[11px] font-mono text-foreground/40">
            ENGINEER · ARCHITECT · BUILDER
          </p>
          <p className="text-xs text-foreground/60 mt-1">
            Building intelligent systems for difficult real-world problems.
          </p>
        </div>
      </div>
    </div>
  );
}
