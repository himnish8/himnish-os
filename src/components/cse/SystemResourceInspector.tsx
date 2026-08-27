'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, HardDrive, Zap, Activity, RefreshCw, Terminal, Layers, Play } from 'lucide-react';

interface ThreadMetric {
  id: string;
  name: string;
  load: number;
  memoryMb: number;
  state: 'RUNNING' | 'SLEEPING' | 'WAITING';
  syscall: string;
}

export function SystemResourceInspector() {
  const [cpuUsage, setCpuUsage] = useState(14.2);
  const [heapAllocatedMb, setHeapAllocatedMb] = useState(48.6);
  const [stackUsageKb, setStackUsageKb] = useState(512);
  const [eventLoopLagMs, setEventLoopLagMs] = useState(0.8);
  const [gcCount, setGcCount] = useState(12);
  const [threads, setThreads] = useState<ThreadMetric[]>([
    { id: 'T-01', name: 'proctorsync-rbac-worker', load: 18, memoryMb: 18.2, state: 'RUNNING', syscall: 'sys_epoll_wait' },
    { id: 'T-02', name: 'wealthwise-fixedpoint-ledger', load: 8, memoryMb: 12.4, state: 'RUNNING', syscall: 'sys_futex' },
    { id: 'T-03', name: 'mqtt-telemetry-ingest-esp8266', load: 24, memoryMb: 9.8, state: 'RUNNING', syscall: 'sys_recvfrom' },
    { id: 'T-04', name: 'yolo-vision-inference-worker', load: 32, memoryMb: 24.1, state: 'RUNNING', syscall: 'sys_ioctl' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage((prev) => +(12 + Math.random() * 8).toFixed(1));
      setEventLoopLagMs((prev) => +(0.5 + Math.random() * 0.7).toFixed(2));
      setHeapAllocatedMb((prev) => +(46 + Math.random() * 5).toFixed(1));
      setThreads((prev) =>
        prev.map((t) => ({
          ...t,
          load: Math.min(100, Math.max(5, Math.round(t.load + (Math.random() * 10 - 5)))),
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const triggerManualGc = () => {
    setHeapAllocatedMb(38.2);
    setGcCount((prev) => prev + 1);
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-2xl text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground">WORKSTATION_THREAD_INSPECTOR</span>
          <span className="text-[10px] text-cyan-300 px-1.5 py-0.2 rounded bg-surface-card border border-surface-border">
            SIMULATED CS MODEL
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 font-bold">SCHEDULER: SIMULATED</span>
        </div>
      </div>

      {/* Main Gauges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* CPU Core Utilization */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="flex justify-between text-[10px] text-foreground/50 uppercase font-bold">
            <span>CPU UTILIZATION</span>
            <span className="text-cyan-300">4 CORES</span>
          </div>
          <div className="text-2xl font-bold text-cyan-400">{cpuUsage}%</div>
          <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden border border-surface-border">
            <div
              className="h-full bg-cyan-400 transition-all duration-500 rounded-full"
              style={{ width: `${cpuUsage * 2}%` }}
            />
          </div>
        </div>

        {/* V8 Heap Memory Allocation */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="flex justify-between text-[10px] text-foreground/50 uppercase font-bold">
            <span>HEAP MEMORY</span>
            <span className="text-emerald-300">RSS / V8</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400">{heapAllocatedMb} MB</div>
          <div className="flex justify-between text-[10px] text-foreground/40">
            <span>GC Ticks: {gcCount}</span>
            <button
              onClick={triggerManualGc}
              className="text-cyan-400 hover:underline flex items-center gap-0.5"
            >
              <RefreshCw className="w-2.5 h-2.5" /> GC
            </button>
          </div>
        </div>

        {/* Event Loop Latency */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="flex justify-between text-[10px] text-foreground/50 uppercase font-bold">
            <span>EVENT LOOP LAG</span>
            <span className="text-violet-300">P99</span>
          </div>
          <div className="text-2xl font-bold text-violet-400">{eventLoopLagMs} ms</div>
          <div className="text-[10px] text-foreground/50">Libuv Async Queue: 0 stalls</div>
        </div>

        {/* Call Stack Frame Budget */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="flex justify-between text-[10px] text-foreground/50 uppercase font-bold">
            <span>STACK BUDGET</span>
            <span className="text-brand-300">POSIX</span>
          </div>
          <div className="text-2xl font-bold text-brand-300">{stackUsageKb} KB</div>
          <div className="text-[10px] text-foreground/50">Zero Stack Overflow</div>
        </div>
      </div>

      {/* Process & Worker Thread Table */}
      <div className="space-y-2">
        <div className="text-[10px] text-foreground/50 uppercase font-bold tracking-wider">
          ACTIVE PROCESS THREADS & ASYNC WORKERS ({threads.length} WORKERS)
        </div>

        <div className="space-y-1.5">
          {threads.map((thread) => (
            <div
              key={thread.id}
              className="p-3 rounded-xl bg-[#05070a] border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 font-bold">{thread.id}</span>
                <span className="font-bold text-foreground">{thread.name}</span>
                <span className="text-[10px] text-foreground/40 hidden md:inline">[{thread.syscall}]</span>
              </div>

              <div className="flex items-center gap-4 text-[11px]">
                <span className="text-foreground/60">Mem: {thread.memoryMb} MB</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-foreground/60">Load:</span>
                  <span className="font-bold text-cyan-300 w-10 text-right">{thread.load}%</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {thread.state}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
