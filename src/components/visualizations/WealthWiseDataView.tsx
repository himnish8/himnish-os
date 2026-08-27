'use client';

import React, { useState } from 'react';
import { Database, Folder, FileText, ChevronRight, ChevronDown, Lock } from 'lucide-react';

interface DataEntity {
  name: string;
  type: 'entity' | 'field';
  dataType?: string;
  security?: string;
  description: string;
  children?: DataEntity[];
}

const DATA_TREE: DataEntity = {
  name: 'USER_PORTFOLIO_ROOT',
  type: 'entity',
  description: 'Root user container bounded by tenant partition key',
  children: [
    {
      name: 'PROFILE',
      type: 'entity',
      description: 'Sanitized identity records and risk preference settings',
      children: [
        { name: 'user_id', type: 'field', dataType: 'UUID v4', security: 'Indexed Primary Key', description: 'Unique user identifier' },
        { name: 'base_currency', type: 'field', dataType: 'VARCHAR(3)', security: 'ISO 4217', description: 'Primary reporting currency (e.g. USD, EUR, INR)' },
        { name: 'risk_profile', type: 'field', dataType: 'ENUM(CONSERVATIVE, MODERATE, AGGRESSIVE)', security: 'Sanitized', description: 'Portfolio risk allocation target' },
      ],
    },
    {
      name: 'FINANCIAL_DATA (LEDGER)',
      type: 'entity',
      description: 'Fixed-point double-entry transaction records',
      children: [
        { name: 'account_id', type: 'field', dataType: 'UUID v4', security: 'Foreign Key', description: 'Asset account identifier' },
        { name: 'balance_micro_units', type: 'field', dataType: 'BIGINT (Fixed Point)', security: 'Sub-Cent Exact', description: 'Monetary value scaled by 1,000,000 to eliminate IEEE 754 float drift' },
        { name: 'asset_class', type: 'field', dataType: 'ENUM(EQUITY, FIXED_INCOME, REAL_ESTATE, CASH)', security: 'Normalized', description: 'Asset allocation classification' },
        { name: 'immutable_timestamp', type: 'field', dataType: 'TIMESTAMPTZ', security: 'Monotonic UTC', description: 'Immutable transaction commit timestamp' },
      ],
    },
    {
      name: 'GOALS & MILESTONES',
      type: 'entity',
      description: 'Long-term capital trajectory and target milestones',
      children: [
        { name: 'goal_id', type: 'field', dataType: 'UUID v4', security: 'Foreign Key', description: 'Target milestone identifier' },
        { name: 'target_amount_micro', type: 'field', dataType: 'BIGINT (Fixed Point)', security: 'Sub-Cent Exact', description: 'Inflation-adjusted target value' },
        { name: 'target_horizon_date', type: 'field', dataType: 'DATE', security: 'UTC Date', description: 'Target completion milestone date' },
      ],
    },
    {
      name: 'ANALYTICS (DECIMATED CACHE)',
      type: 'entity',
      description: 'Pre-computed time-series points for sub-5ms chart rendering',
      children: [
        { name: 'sampled_points_array', type: 'field', dataType: 'JSONB Array', security: 'Read-Optimized', description: 'LTTB (Largest Triangle Three Buckets) downsampled visual points' },
        { name: 'diversification_ratio', type: 'field', dataType: 'DECIMAL(5,4)', security: 'Computed View', description: 'Portfolio variance index' },
      ],
    },
  ],
};

export function WealthWiseDataView() {
  const [openNodes, setOpenNodes] = useState<Record<string, boolean>>({
    'FINANCIAL_DATA (LEDGER)': true,
    'PROFILE': true,
    'GOALS & MILESTONES': true,
    'ANALYTICS (DECIMATED CACHE)': true,
  });

  const toggleNode = (name: string) => {
    setOpenNodes((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-xl text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-foreground">SANITIZED_DATA_SCHEMA // WEALTHWISE</span>
        </div>
        <span className="text-[11px] text-emerald-400">ZERO SPECULATIVE DATA</span>
      </div>

      <div className="space-y-4">
        {DATA_TREE.children?.map((entity) => {
          const isOpen = openNodes[entity.name];

          return (
            <div key={entity.name} className="p-3.5 rounded-xl bg-surface-card border border-surface-border space-y-2">
              <div
                onClick={() => toggleNode(entity.name)}
                className="flex items-center justify-between cursor-pointer select-none text-foreground font-bold hover:text-emerald-400"
              >
                <div className="flex items-center gap-2">
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-emerald-400" /> : <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />}
                  <Folder className="w-4 h-4 text-emerald-400" />
                  <span>{entity.name}</span>
                </div>
                <span className="text-[10px] text-foreground/40 font-normal hidden sm:inline">{entity.description}</span>
              </div>

              {isOpen && entity.children && (
                <div className="pl-6 pt-2 space-y-2 border-l border-surface-border/80 ml-2">
                  {entity.children.map((field) => (
                    <div key={field.name} className="p-2 rounded bg-surface border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-brand-400" />
                        <span className="font-bold text-foreground">{field.name}</span>
                        <span className="text-cyan-300">({field.dataType})</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-foreground/60">
                        <span>{field.description}</span>
                        <span className="px-1.5 py-0.2 rounded bg-surface-elevated text-emerald-300 border border-surface-border">
                          {field.security}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
