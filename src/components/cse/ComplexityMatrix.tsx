'use client';

import React from 'react';
import { Table, Layers, Zap, Database } from 'lucide-react';

interface ComplexityEntry {
  concept: string;
  dataStructureOrAlgo: string;
  timeComplexity: string;
  spaceComplexity: string;
  projectApplication: string;
  guarantee: string;
}

const COMPLEXITY_DATA: ComplexityEntry[] = [
  {
    concept: 'Offline Answer State Queue',
    dataStructureOrAlgo: 'IndexedDB Monotonic B-Tree',
    timeComplexity: 'O(log N) insert / lookup',
    spaceComplexity: 'O(N) localized buffer',
    projectApplication: 'ProctorSync',
    guarantee: 'Zero lost answers during network blackout; atomic sequential writes.',
  },
  {
    concept: 'Fail-Closed RBAC Resolution',
    dataStructureOrAlgo: 'Hash Map Lookup & Bitmask Matrix',
    timeComplexity: 'O(1) permission evaluation',
    spaceComplexity: 'O(R × P) cached memory',
    projectApplication: 'ProctorSync',
    guarantee: 'Microsecond authorization latency; defaults to DENY on mismatch.',
  },
  {
    concept: 'Fixed-Point Double-Entry Ledger',
    dataStructureOrAlgo: 'BigInt Fixed-Precision Array',
    timeComplexity: 'O(1) arithmetic & balancing',
    spaceComplexity: 'O(1) per transaction unit',
    projectApplication: 'WealthWise & TrackMyWallet',
    guarantee: 'Eliminates IEEE-754 64-bit float precision drift in compound sums.',
  },
  {
    concept: 'Multi-Series Chart Downsampling',
    dataStructureOrAlgo: 'LTTB (Largest Triangle Three Buckets)',
    timeComplexity: 'O(N) single pass decimation',
    spaceComplexity: 'O(K) viewport bucket buffer',
    projectApplication: 'WealthWise',
    guarantee: 'Renders 100,000+ points smoothly at 60 FPS on low-power mobile devices.',
  },
  {
    concept: 'Waste Logistics Route Optimization',
    dataStructureOrAlgo: 'Dijkstra Min-Heap Priority Queue',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E) adjacency graph',
    projectApplication: 'Smart IoT Dustbin',
    guarantee: 'Calculates shortest collection path for overflowing units to reduce emissions.',
  },
  {
    concept: 'Edge Computer Vision Inference',
    dataStructureOrAlgo: 'YOLOv5 Convolutional Neural Net',
    timeComplexity: 'O(1) forward pass (~18ms)',
    spaceComplexity: 'O(M) weight tensor allocation',
    projectApplication: 'Smart IoT Dustbin',
    guarantee: 'Real-time multi-class waste sorting (Organic / Inorganic / Hazardous).',
  },
];

export function ComplexityMatrix() {
  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-2xl text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground">CS_ALGORITHMIC_COMPLEXITY_MATRIX (BIG-O)</span>
        </div>
        <span className="text-[11px] text-cyan-300">SYSTEM ARCHITECTURE EVIDENCE</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-surface-border text-[10px] text-foreground/40 uppercase font-bold">
              <th className="py-2.5 px-3">System Engineering Area</th>
              <th className="py-2.5 px-3">Data Structure / Algorithm</th>
              <th className="py-2.5 px-3">Time Complexity</th>
              <th className="py-2.5 px-3">Space Complexity</th>
              <th className="py-2.5 px-3">System Evidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border/60 text-[11px]">
            {COMPLEXITY_DATA.map((row, idx) => (
              <tr key={idx} className="hover:bg-surface-card transition-colors">
                <td className="py-3 px-3 font-bold text-foreground">{row.concept}</td>
                <td className="py-3 px-3 text-cyan-300">{row.dataStructureOrAlgo}</td>
                <td className="py-3 px-3 font-bold text-emerald-400">{row.timeComplexity}</td>
                <td className="py-3 px-3 text-violet-300">{row.spaceComplexity}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded bg-surface border border-surface-border text-brand-300 font-bold">
                    {row.projectApplication}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
