'use client';

import React, { useState } from 'react';
import { Cpu, Brain, Radio, Gauge, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

interface WasteSample {
  name: string;
  category: 'Organic' | 'Inorganic' | 'Hazardous';
  confidence: string;
  fillIncrement: number;
}

const SAMPLES: WasteSample[] = [
  { name: 'Apple Core / Organic Scraps', category: 'Organic', confidence: '96.4%', fillIncrement: 8 },
  { name: 'Crushed Aluminum Beverage Can', category: 'Inorganic', confidence: '94.8%', fillIncrement: 12 },
  { name: 'Lithium Battery Cell', category: 'Hazardous', confidence: '98.2%', fillIncrement: 5 },
];

export function IotPipeline() {
  const [fillLevel, setFillLevel] = useState<number>(42);
  const [temperature, setTemperature] = useState<number>(28.4);
  const [lastClassification, setLastClassification] = useState<WasteSample>(SAMPLES[0]);
  const [isClassifying, setIsClassifying] = useState(false);

  const simulateWasteDeposit = (sample: WasteSample) => {
    setIsClassifying(true);
    setTimeout(() => {
      setLastClassification(sample);
      setFillLevel((prev) => Math.min(100, prev + sample.fillIncrement));
      if (sample.category === 'Hazardous') {
        setTemperature((prev) => +(prev + 0.6).toFixed(1));
      }
      setIsClassifying(false);
    }, 600);
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 sm:p-8 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-violet-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>AI + IoT Architecture</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            Edge-to-Cloud Waste Classification & Telemetry Pipeline
          </h3>
          <p className="text-xs sm:text-sm text-foreground/70 mt-1 max-w-2xl">
            Physical NodeMCU ESP8266 and ultrasonic sensor integrated with YOLO vision classification, streaming telemetry over MQTT to Node-RED for municipal logistics.
          </p>
        </div>

        <div className="shrink-0 text-xs font-mono px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20">
          MQTT Pub/Sub Pipeline
        </div>
      </div>

      {/* Interactive Simulation Controls */}
      <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-foreground/50 font-bold">
            Simulate Disposal Event
          </span>
          <span className="text-[11px] font-mono text-brand-400">
            Click sample to test pipeline
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SAMPLES.map((sample) => (
            <button
              key={sample.name}
              disabled={isClassifying}
              onClick={() => simulateWasteDeposit(sample)}
              className="p-3 rounded-lg bg-surface hover:bg-surface-elevated border border-surface-border hover:border-violet-400/50 text-left transition-all text-xs space-y-1"
            >
              <div className="font-semibold text-foreground truncate">{sample.name}</div>
              <div className="flex items-center justify-between text-[10px] font-mono text-foreground/60">
                <span className={sample.category === 'Organic' ? 'text-emerald-400' : sample.category === 'Inorganic' ? 'text-sky-400' : 'text-rose-400'}>
                  {sample.category}
                </span>
                <span>+{sample.fillIncrement}% Fill</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline 4-Stage Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
        {/* Stage 1: Hardware & Ultrasonic */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-400">
            <span>STAGE 1</span>
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs font-bold text-foreground">NodeMCU ESP8266</h4>
          <p className="text-[11px] text-foreground/70">
            HC-SR04 ultrasonic distance sensor with firmware moving-average filter.
          </p>
          <div className="pt-2 text-[10px] font-mono text-foreground/60 border-t border-surface-border">
            <span>Ping Rate: 500ms · Status: Active</span>
          </div>
        </div>

        {/* Stage 2: YOLO Vision */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-400">
            <span>STAGE 2</span>
            <Brain className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs font-bold text-foreground">YOLO Classifier</h4>
          <div className="text-[11px] space-y-1 text-foreground/80 font-mono">
            <div>Class: <strong className="text-brand-400">{lastClassification.category}</strong></div>
            <div>Confidence: <span className="text-emerald-400">{lastClassification.confidence}</span></div>
          </div>
          <div className="pt-1 text-[10px] font-mono text-foreground/60 border-t border-surface-border">
            <span>Inference: ~18ms edge</span>
          </div>
        </div>

        {/* Stage 3: MQTT Broker */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-400">
            <span>STAGE 3</span>
            <Radio className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs font-bold text-foreground">MQTT Broker</h4>
          <div className="text-[10px] font-mono p-1.5 rounded bg-surface border border-surface-border text-foreground/70 break-all">
            topic: bin/01/telemetry
          </div>
          <div className="pt-1 text-[10px] font-mono text-foreground/60 border-t border-surface-border">
            <span>Protocol: MQTT QoS 1</span>
          </div>
        </div>

        {/* Stage 4: Node-RED & Telemetry Gauge */}
        <div className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-400">
            <span>STAGE 4</span>
            <Gauge className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs font-bold text-foreground">Node-RED Telemetry</h4>
          
          {/* Fill Gauge */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono">
              <span>Fill Level:</span>
              <strong className={fillLevel > 80 ? 'text-rose-400' : 'text-brand-400'}>{fillLevel}%</strong>
            </div>
            <div className="w-full h-2 rounded-full bg-surface border border-surface-border overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${fillLevel > 80 ? 'bg-rose-500' : 'bg-brand-500'}`}
                style={{ width: `${fillLevel}%` }}
              />
            </div>
          </div>

          <div className="text-[10px] font-mono text-foreground/60 pt-1">
            Temp: {temperature}°C · Priority Index: {(fillLevel * 1.2).toFixed(0)}/100
          </div>
        </div>
      </div>
    </div>
  );
}
