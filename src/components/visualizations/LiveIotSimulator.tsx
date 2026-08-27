'use client';

import React, { useState } from 'react';
import { Cpu, Radio, Gauge, AlertTriangle, CheckCircle2, ArrowRight, Play, RefreshCw } from 'lucide-react';

export function LiveIotSimulator() {
  const [fillLevel, setFillLevel] = useState<number>(68);
  const [temperature, setTemperature] = useState<number>(29.4);
  const [wasteType, setWasteType] = useState<'ORGANIC' | 'INORGANIC' | 'HAZARDOUS'>('ORGANIC');
  const [isSimulating, setIsSimulating] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>('NORMAL_HEARTBEAT');

  const handleSimulateFill = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setFillLevel((prev) => {
        const next = Math.min(100, prev + 14);
        if (next >= 80) {
          setLastEvent('COLLECTION_DISPATCH_TRIGGERED');
        } else {
          setLastEvent('FILL_DELTA_RECORDED');
        }
        return next;
      });
      setIsSimulating(false);
    }, 400);
  };

  const handleReset = () => {
    setFillLevel(42);
    setTemperature(28.1);
    setWasteType('ORGANIC');
    setLastEvent('SYSTEM_INITIALIZED');
  };

  const isCritical = fillLevel >= 80;
  const priority = isCritical ? 'HIGH' : fillLevel > 50 ? 'MEDIUM' : 'LOW';

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-xl text-xs">
      {/* Simulator Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-violet-400" />
          <span className="font-bold text-foreground">LIVE_IOT_SIMULATOR (BIN_001)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-emerald-400">STATUS: ONLINE</span>
        </div>
      </div>

      {/* Main Telemetry Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Fill Level */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="text-[10px] text-foreground/50 uppercase font-bold">FILL LEVEL</div>
          <div className={`text-2xl font-bold ${isCritical ? 'text-rose-400' : 'text-violet-400'}`}>
            {fillLevel}%
          </div>
          <div className="w-full h-2 rounded-full bg-surface border border-surface-border overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${isCritical ? 'bg-rose-500' : 'bg-violet-500'}`}
              style={{ width: `${fillLevel}%` }}
            />
          </div>
        </div>

        {/* Temperature */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="text-[10px] text-foreground/50 uppercase font-bold">TEMPERATURE</div>
          <div className="text-2xl font-bold text-cyan-300">{temperature}°C</div>
          <div className="text-[10px] text-foreground/50">Thermal Sensor: OK</div>
        </div>

        {/* Vision Stream */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="text-[10px] text-foreground/50 uppercase font-bold">VISION CLASSIFIER</div>
          <div className="text-xl font-bold text-emerald-400">{wasteType}</div>
          <div className="text-[10px] text-foreground/50">YOLO Confidence: 96.4%</div>
        </div>

        {/* Priority Dispatch */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2">
          <div className="text-[10px] text-foreground/50 uppercase font-bold">COLLECTION PRIORITY</div>
          <div className={`text-xl font-bold ${isCritical ? 'text-rose-400 animate-pulse' : 'text-brand-300'}`}>
            {priority}
          </div>
          <div className="text-[10px] text-foreground/50">
            {isCritical ? 'Truck Routed (Priority 1)' : 'Route Queued'}
          </div>
        </div>
      </div>

      {/* Simulator Actions */}
      <div className="p-4 rounded-xl bg-surface-card border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="font-bold text-foreground">Interactive Physical Bin Actuation</div>
          <p className="text-[11px] text-foreground/60 font-sans">
            Click &ldquo;Simulate Waste Deposit&rdquo; to trigger ultrasonic sensor ping, YOLO inference, and MQTT message dispatch.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-surface hover:bg-surface-elevated text-foreground/70 hover:text-foreground border border-surface-border transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            disabled={isSimulating}
            onClick={handleSimulateFill}
            className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold transition-all shadow-md shadow-brand-500/20 flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Simulate Waste Deposit</span>
          </button>
        </div>
      </div>

      {/* Architectural Message Propagation */}
      <div className="space-y-2">
        <div className="text-[10px] text-foreground/50 uppercase font-bold">
          MESSAGE PROPAGATION PATH
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[11px]">
          <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground/90">
            1. HC-SR04 Sensor
          </div>
          <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground/90">
            2. ESP8266 Wi-Fi
          </div>
          <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border text-violet-300">
            3. MQTT Broker
          </div>
          <div className="p-2.5 rounded-lg bg-surface-card border border-surface-border text-brand-300">
            4. Node-RED Rules
          </div>
          <div className={`p-2.5 rounded-lg border font-bold ${isCritical ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'bg-surface-card border-surface-border text-emerald-400'}`}>
            5. {isCritical ? 'TRUCK DISPATCH' : 'DASHBOARD OK'}
          </div>
        </div>
      </div>
    </div>
  );
}
