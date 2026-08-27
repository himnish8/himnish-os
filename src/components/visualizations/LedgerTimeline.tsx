'use client';

import React, { useState } from 'react';
import { Wallet, ArrowDownRight, ArrowUpRight, CheckCircle2, Clock, Plus, RefreshCw } from 'lucide-react';

interface LedgerItem {
  id: string;
  contact: string;
  amount: number;
  direction: 'LENT' | 'BORROWED';
  dueDate: string;
  status: 'PENDING' | 'SETTLED' | 'PARTIAL';
  notes: string;
}

const INITIAL_ENTRIES: LedgerItem[] = [
  { id: '1', contact: 'Alex Rivera', amount: 150, direction: 'LENT', dueDate: '2026-03-01', status: 'PENDING', notes: 'Conference travel ticket' },
  { id: '2', contact: 'Sam Chen', amount: 80, direction: 'BORROWED', dueDate: '2026-02-28', status: 'PENDING', notes: 'Shared server hosting costs' },
  { id: '3', contact: 'Jordan Smith', amount: 200, direction: 'LENT', dueDate: '2026-02-15', status: 'SETTLED', notes: 'Hardware prototype parts' },
];

export function LedgerTimeline() {
  const [entries, setEntries] = useState<LedgerItem[]>(INITIAL_ENTRIES);

  const totalLent = entries.filter((e) => e.direction === 'LENT' && e.status !== 'SETTLED').reduce((acc, curr) => acc + curr.amount, 0);
  const totalBorrowed = entries.filter((e) => e.direction === 'BORROWED' && e.status !== 'SETTLED').reduce((acc, curr) => acc + curr.amount, 0);
  const netBalance = totalLent - totalBorrowed;

  const toggleSettle = (id: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'SETTLED' ? 'PENDING' : 'SETTLED' }
          : item
      )
    );
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Wallet className="w-4 h-4" />
            <span>Personal FinTech Model</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            Bilateral Peer-to-Peer Contact Ledger
          </h3>
          <p className="text-xs sm:text-sm text-foreground/70 mt-1 max-w-2xl">
            Track money lent, borrowed, and settled with chronological contact-based relationship histories and automatic net position calculation.
          </p>
        </div>

        <div className="shrink-0 text-xs font-mono px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          Double-Sided Ledger
        </div>
      </div>

      {/* Net Position Summary Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border">
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>Total You Are Owed (Lent)</span>
          </div>
          <div className="text-lg font-bold font-mono text-foreground mt-1">${totalLent.toFixed(2)}</div>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border">
          <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Total You Owe (Borrowed)</span>
          </div>
          <div className="text-lg font-bold font-mono text-foreground mt-1">${totalBorrowed.toFixed(2)}</div>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-card border border-surface-border">
          <div className="flex items-center gap-1.5 text-xs text-brand-400 font-mono">
            <Wallet className="w-3.5 h-3.5" />
            <span>Net Financial Balance</span>
          </div>
          <div className={`text-lg font-bold font-mono mt-1 ${netBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {netBalance >= 0 ? `+$${netBalance.toFixed(2)}` : `-$${Math.abs(netBalance).toFixed(2)}`}
          </div>
        </div>
      </div>

      {/* Interactive Ledger List */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-foreground/40 font-semibold mb-1">
          Active & Historical Bilateral Records (Click to toggle Settlement)
        </div>

        {entries.map((entry) => {
          const isLent = entry.direction === 'LENT';
          const isSettled = entry.status === 'SETTLED';

          return (
            <div
              key={entry.id}
              onClick={() => toggleSettle(entry.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isSettled
                  ? 'bg-surface/50 border-surface-border/60 opacity-60'
                  : 'bg-surface-card border-surface-border hover:border-brand-400/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isLent ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  {isLent ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{entry.contact}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded uppercase ${isLent ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                      {entry.direction}
                    </span>
                  </div>
                  <p className="text-xs text-foreground/60">{entry.notes}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="text-right">
                  <div className="font-bold text-foreground">${entry.amount.toFixed(2)}</div>
                  <div className="text-[10px] text-foreground/40">Due: {entry.dueDate}</div>
                </div>

                <div className={`px-2 py-1 rounded text-[11px] font-mono border ${isSettled ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-surface-elevated text-foreground/70 border-surface-border'}`}>
                  {isSettled ? 'SETTLED' : 'PENDING'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
