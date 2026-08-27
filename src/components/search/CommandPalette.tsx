'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Command, CornerDownLeft, X, Layers, FileText, Compass, Cpu } from 'lucide-react';
import { searchItems, SearchResultItem } from '@/lib/search';

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Listen for global shortcut Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setResults(searchItems(''));
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle query change
  const handleSearch = (val: string) => {
    setQuery(val);
    const searchRes = searchItems(val);
    setResults(searchRes);
    setSelectedIndex(0);
  };

  // Keyboard navigation within list
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (results.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % (results.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        navigateTo(results[selectedIndex].href);
      }
    }
  };

  const navigateTo = (href: string) => {
    setIsOpen(false);
    router.push(href);
  };

  const getCategoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'Project':
        return <Layers className="w-4 h-4 text-brand-400" />;
      case 'Architecture':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'Engineering Note':
        return <FileText className="w-4 h-4 text-emerald-400" />;
      default:
        return <Compass className="w-4 h-4 text-violet-400" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-surface border border-surface-border rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onKeyDown={handleListKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-surface-border bg-surface-card">
          <Search className="w-5 h-5 text-foreground/40 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search projects, architecture nodes, notes, or capabilities (e.g. RBAC, MQTT, OTP)..."
            className="w-full bg-transparent text-foreground placeholder-foreground/40 text-sm focus:outline-none"
          />
          <div className="flex items-center gap-1.5 ml-2">
            <kbd className="px-1.5 py-0.5 text-xs font-mono bg-surface-elevated text-foreground/60 rounded border border-surface-border">
              ESC
            </kbd>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-foreground/40 hover:text-foreground rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-surface-border/40">
          {results.length > 0 ? (
            <div className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={item.id}
                    onClick={() => navigateTo(item.href)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-start justify-between p-3 rounded-lg cursor-pointer transition-all duration-100 ${
                      isSelected
                        ? 'bg-brand-500/10 border border-brand-500/30 text-foreground'
                        : 'hover:bg-surface-hover text-foreground/80'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 pr-4">
                      <div className="mt-0.5 shrink-0 p-1.5 rounded-md bg-surface-card border border-surface-border">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground truncate">{item.title}</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface-elevated text-foreground/50 border border-surface-border">
                            {item.category}
                          </span>
                          {item.metaBadge && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                              {item.metaBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-foreground/60 truncate mt-0.5">{item.description}</p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-1 text-foreground/40 self-center">
                      {isSelected && (
                        <span className="flex items-center text-xs font-mono text-brand-400 gap-1">
                          Navigate <CornerDownLeft className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-foreground/40">
              <Command className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1 text-foreground/30">Try searching for ProctorSync, WealthWise, RBAC, MQTT, or Architecture.</p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-surface-card border-t border-surface-border flex items-center justify-between text-[11px] text-foreground/50 font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-brand-400/80">Himnish Wali Knowledge Index</span>
        </div>
      </div>
    </div>
  );
}
