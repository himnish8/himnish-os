'use client';

import React, { useState } from 'react';
import { Brain, CheckCircle2, Shield, Eye, Layers } from 'lucide-react';

interface VisionClassDemo {
  id: string;
  name: string;
  category: 'ORGANIC' | 'INORGANIC' | 'HAZARDOUS';
  confidence: string;
  bbox: string;
  model: string;
}

const DEMO_CLASSES: VisionClassDemo[] = [
  { id: '1', name: 'Biodegradable Food Scrap / Fruit Waste', category: 'ORGANIC', confidence: '96.4%', bbox: '[ymin: 0.22, xmin: 0.31, ymax: 0.78, xmax: 0.85]', model: 'YOLOv5-Custom-Waste' },
  { id: '2', name: 'Polyethylene Plastic Bottle / Can', category: 'INORGANIC', confidence: '94.8%', bbox: '[ymin: 0.15, xmin: 0.20, ymax: 0.88, xmax: 0.75]', model: 'YOLOv5-Custom-Waste' },
  { id: '3', name: 'Lithium Battery Cell / Electronic Part', category: 'HAZARDOUS', confidence: '98.2%', bbox: '[ymin: 0.35, xmin: 0.40, ymax: 0.65, xmax: 0.60]', model: 'YOLOv5-Custom-Waste' },
];

export function VisionDemoPanel() {
  const [selectedClass, setSelectedClass] = useState(DEMO_CLASSES[0]);

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-xl text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-violet-400" />
          <span className="font-bold text-foreground">COMPUTER_VISION_DEMO_PANEL (YOLO INFERENCE)</span>
        </div>
        <span className="text-[11px] text-cyan-300">DEMO CLASSIFICATION</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {DEMO_CLASSES.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedClass(item)}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedClass.id === item.id
                ? 'bg-violet-500/15 border-violet-400/80 text-violet-300 shadow-md'
                : 'bg-surface-card border-surface-border text-foreground/70 hover:bg-surface-elevated'
            }`}
          >
            <div className="text-[10px] text-foreground/40 font-bold">CLASS 0{item.id}</div>
            <div className="font-bold text-foreground text-xs mt-1 truncate">{item.name}</div>
            <div className="text-[11px] text-brand-400 mt-0.5">{item.category}</div>
          </button>
        ))}
      </div>

      {/* Inference Output Frame */}
      <div className="p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-3">
        <div className="flex items-center justify-between text-[11px] text-foreground/50 pb-2 border-b border-surface-border/60">
          <span>APERTURE_CAMERA_FRAME_ANALYSIS</span>
          <span className="text-emerald-400">INFERENCE: ~18ms</span>
        </div>

        <div className="space-y-1.5 text-xs text-foreground/80">
          <div className="flex justify-between">
            <span className="text-foreground/50">Detected Object:</span>
            <span className="font-bold text-foreground">{selectedClass.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/50">Target Stream:</span>
            <span className="font-bold text-emerald-400">{selectedClass.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/50">Confidence Score:</span>
            <span className="font-bold text-brand-400">{selectedClass.confidence}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/50">Bounding Coordinates:</span>
            <span className="text-cyan-300 font-mono text-[11px]">{selectedClass.bbox}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
