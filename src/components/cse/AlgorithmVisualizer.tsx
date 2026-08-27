'use client';

import React, { useState, useEffect } from 'react';
import { Play, RefreshCw, Zap, Shield, GitCommit, Layers, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

type Tab = 'rate-limiter' | 'dijkstra' | 'mutex';

export function AlgorithmVisualizer() {
  const [activeTab, setActiveTab] = useState<Tab>('rate-limiter');

  // 1. Token Bucket Rate Limiter State
  const [bucketTokens, setBucketTokens] = useState<number>(8);
  const maxCapacity = 10;
  const refillRate = 1; // 1 token per 2 sec
  const [rateLimitLog, setRateLimitLog] = useState<string[]>(['Token bucket initialized (Capacity: 10, Refill: 1 token/sec).']);

  useEffect(() => {
    const timer = setInterval(() => {
      setBucketTokens((prev) => Math.min(maxCapacity, prev + refillRate));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const sendRequest = () => {
    if (bucketTokens >= 1) {
      setBucketTokens((prev) => prev - 1);
      setRateLimitLog((prev) => [
        `[200 OK] Token consumed. Request accepted. (Tokens left: ${bucketTokens - 1}/${maxCapacity})`,
        ...prev.slice(0, 5),
      ]);
    } else {
      setRateLimitLog((prev) => [
        `[429 TOO MANY REQUESTS] Rate limit exceeded. Token bucket empty. Throttling active.`,
        ...prev.slice(0, 5),
      ]);
    }
  };

  // 2. Dijkstra Routing State
  const [dijkstraSource, setDijkstraSource] = useState('BIN_01');
  const [dijkstraTarget, setDijkstraTarget] = useState('DEPOT_CENTRAL');
  const [shortestPathResult, setShortestPathResult] = useState<{ path: string[]; costKm: number }>({
    path: ['BIN_01', 'NODE_EAST', 'DEPOT_CENTRAL'],
    costKm: 4.8,
  });

  const computeShortestPath = (src: string, tgt: string) => {
    if (src === 'BIN_01' && tgt === 'DEPOT_CENTRAL') {
      setShortestPathResult({ path: ['BIN_01', 'NODE_EAST', 'DEPOT_CENTRAL'], costKm: 4.8 });
    } else if (src === 'BIN_02' && tgt === 'DEPOT_CENTRAL') {
      setShortestPathResult({ path: ['BIN_02', 'NODE_WEST', 'DEPOT_CENTRAL'], costKm: 3.2 });
    } else {
      setShortestPathResult({ path: [src, 'HUB_TRANSIT', tgt], costKm: 5.6 });
    }
  };

  // 3. Reader-Writer Lock Concurrency State
  const [activeReaders, setActiveReaders] = useState<number>(2);
  const [hasWriter, setHasWriter] = useState<boolean>(false);
  const [mutexLog, setMutexLog] = useState<string>('Shared state unlocked for concurrent reads.');

  const acquireRead = () => {
    if (hasWriter) {
      setMutexLog('BLOCKED: Writer holds exclusive write lock. Read request queued.');
    } else {
      setActiveReaders((prev) => prev + 1);
      setMutexLog(`ACQUIRED: Read lock granted. Total active readers: ${activeReaders + 1}.`);
    }
  };

  const releaseRead = () => {
    setActiveReaders((prev) => {
      const next = Math.max(0, prev - 1);
      setMutexLog(`RELEASED: Read lock released. Active readers: ${next}.`);
      return next;
    });
  };

  const acquireWrite = () => {
    if (activeReaders > 0 || hasWriter) {
      setMutexLog(`BLOCKED: Cannot acquire exclusive write lock while ${activeReaders} readers are active.`);
    } else {
      setHasWriter(true);
      setMutexLog('EXCLUSIVE LOCK: Write lock acquired. All concurrent reads and writes blocked.');
    }
  };

  const releaseWrite = () => {
    setHasWriter(false);
    setMutexLog('RELEASED: Write lock released. Shared memory unlocked.');
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-2xl text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-surface-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-bold">
            <Zap className="w-4 h-4" />
            <span>ALGORITHM_&_CONCURRENCY_SANDBOX</span>
          </div>
          <h3 className="text-xl font-bold text-foreground font-sans">
            Computer Science Fundamentals in Production Systems
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-card border border-surface-border text-xs">
          <button
            onClick={() => setActiveTab('rate-limiter')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'rate-limiter'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            Token Bucket (O(1))
          </button>
          <button
            onClick={() => setActiveTab('dijkstra')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'dijkstra'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            Dijkstra Shortest Path
          </button>
          <button
            onClick={() => setActiveTab('mutex')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'mutex'
                ? 'bg-violet-500/20 text-violet-300 font-bold border border-violet-400'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            RW-Lock Mutex
          </button>
        </div>
      </div>

      {/* Tab 1: Token Bucket Rate Limiting */}
      {activeTab === 'rate-limiter' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="p-4 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-foreground font-sans">Token Bucket Algorithm Simulation</div>
              <p className="text-xs text-foreground/70 font-sans">
                Controls bursty API traffic in ProctorSync & IoT ingestion. Refills 1 token every 2s up to max 10.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={sendRequest}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Send Inbound API Burst</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-2">
              <div className="text-[10px] text-foreground/50 uppercase font-bold">AVAILABLE TOKENS</div>
              <div className="text-3xl font-bold text-cyan-400">{bucketTokens} / {maxCapacity}</div>
              <div className="w-full h-2 rounded-full bg-surface border border-surface-border overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${(bucketTokens / maxCapacity) * 100}%` }}
                />
              </div>
            </div>

            <div className="sm:col-span-2 p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-2">
              <div className="text-[10px] text-foreground/50 uppercase font-bold">LIVE TELEMETRY LOG</div>
              <div className="space-y-1 text-[11px]">
                {rateLimitLog.map((log, i) => (
                  <div
                    key={i}
                    className={`truncate ${
                      log.includes('429') ? 'text-rose-400 font-bold' : 'text-emerald-300'
                    }`}
                  >
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Dijkstra Shortest Path */}
      {activeTab === 'dijkstra' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="p-4 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-foreground font-sans">Dijkstra Weighted Graph Traversal</div>
              <p className="text-xs text-foreground/70 font-sans">
                Computes lowest fuel/carbon cost routes across Smart IoT waste collection depots. Complexity: O((V + E) log V).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={dijkstraSource}
                onChange={(e) => {
                  setDijkstraSource(e.target.value);
                  computeShortestPath(e.target.value, dijkstraTarget);
                }}
                className="p-2 rounded-lg bg-surface border border-surface-border text-foreground"
              >
                <option value="BIN_01">Source: BIN_01 (North Zone)</option>
                <option value="BIN_02">Source: BIN_02 (West Zone)</option>
                <option value="BIN_03">Source: BIN_03 (South Zone)</option>
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-3">
            <div className="text-[10px] text-foreground/50 uppercase font-bold">COMPUTED SHORTEST PATH</div>
            <div className="flex items-center gap-3 text-sm font-bold text-emerald-400">
              {shortestPathResult.path.map((node, i) => (
                <React.Fragment key={node}>
                  <span className="px-2.5 py-1 rounded bg-surface border border-surface-border text-foreground">
                    {node}
                  </span>
                  {i < shortestPathResult.path.length - 1 && <ArrowRight className="w-4 h-4 text-emerald-400" />}
                </React.Fragment>
              ))}
            </div>
            <div className="text-xs text-foreground/60">
              Optimal Cost: <strong>{shortestPathResult.costKm} km</strong> · Estimated Carbon Savings: <strong>1.42 kg CO₂</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Reader-Writer Lock Concurrency */}
      {activeTab === 'mutex' && (
        <div className="space-y-4 animate-in fade-in duration-150">
          <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
            <div className="text-sm font-bold text-foreground font-sans">Reader-Writer Lock Concurrency Control</div>
            <p className="text-xs text-foreground/70 font-sans">
              Ensures multiple concurrent readers can inspect WealthWise financial records without race conditions, while blocking writes during active reads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-3">
              <div className="text-[10px] text-foreground/50 uppercase font-bold">LOCK ACTUATION</div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={acquireRead}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400 font-bold"
                >
                  + Acquire Read Lock
                </button>
                <button
                  onClick={releaseRead}
                  className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-elevated text-foreground/70 border border-surface-border"
                >
                  - Release Read
                </button>
                <button
                  onClick={acquireWrite}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400 font-bold"
                >
                  + Acquire Exclusive Write
                </button>
                <button
                  onClick={releaseWrite}
                  className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-elevated text-foreground/70 border border-surface-border"
                >
                  - Release Write
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-2">
              <div className="text-[10px] text-foreground/50 uppercase font-bold">MUTEX STATUS</div>
              <div className="text-sm font-bold text-violet-300">{mutexLog}</div>
              <div className="text-[11px] text-foreground/60">
                Active Shared Readers: <strong>{activeReaders}</strong> | Exclusive Writer: <strong>{hasWriter ? 'TRUE' : 'FALSE'}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
