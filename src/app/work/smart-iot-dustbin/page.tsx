'use client';

import React from 'react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { LiveIotSimulator } from '@/components/visualizations/LiveIotSimulator';
import { MqttInspector } from '@/components/visualizations/MqttInspector';
import { VisionDemoPanel } from '@/components/visualizations/VisionDemoPanel';
import { XRayOverlay } from '@/components/system/XRayOverlay';
import { useSystemMode } from '@/components/system/ModeProvider';
import { Cpu, Radio, Brain, Gauge, ArrowRight, Layers } from 'lucide-react';

export default function SmartIotDustbinCaseStudy() {
  const project = getProjectBySlug('smart-iot-dustbin');
  const { toggleXRay, isXRayActive } = useSystemMode();

  if (!project) return null;
  const cs = project.caseStudy!;

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Console Header */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/60 hover:text-brand-400 transition-colors"
          >
            <span>← /work</span>
          </Link>

          <button
            onClick={toggleXRay}
            className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all ${
              isXRayActive
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                : 'bg-surface text-foreground/60 border-surface-border hover:text-foreground'
            }`}
          >
            [X-RAY {isXRayActive ? 'ON' : 'OFF'}]
          </button>
        </div>

        {/* Engineering Console Header */}
        <div className="p-6 rounded-2xl bg-surface border border-surface-border font-mono space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pb-4 border-b border-surface-border/60">
            <div>
              <span className="text-foreground/40 block">PROJECT</span>
              <span className="text-violet-400 font-bold">03 // SMART-IOT-DUSTBIN</span>
            </div>
            <div>
              <span className="text-foreground/40 block">STATUS</span>
              <span className="text-brand-300 font-bold">PROJECT [VERIFIED]</span>
            </div>
            <div>
              <span className="text-foreground/40 block">DOMAIN</span>
              <span className="text-foreground font-bold">EDGE AI & EMBEDDED IOT</span>
            </div>
            <div>
              <span className="text-foreground/40 block">PROTOCOL</span>
              <span className="text-cyan-300 font-bold">MQTT (QoS 1)</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-sans tracking-tight">
              Smart IoT Dustbin
            </h1>
            <p className="text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-4xl">
              {cs.heroTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border/60">
            {project.stats.map((s) => (
              <div key={s.label} className="space-y-0.5">
                <span className="text-[11px] text-foreground/50">{s.label}</span>
                <div className="text-xl font-bold text-violet-300">{s.value}</div>
                <span className="text-[10px] text-foreground/40">{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 00. My Role & Personal Contributions */}
      <section className="p-6 rounded-2xl bg-[#080b11] border border-cyan-500/30 space-y-4 font-mono text-xs shadow-xl">
        <div className="flex items-center justify-between pb-2 border-b border-surface-border">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11px]">
            MY ROLE & PERSONAL CONTRIBUTIONS
          </span>
          <span className="text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
            EMBEDDED SYSTEMS & AI ENGINEER
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-foreground/80 font-sans text-xs">
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Embedded Hardware & Firmware</strong>
            <p>Programmed NodeMCU ESP8266 microcontrollers in C++ to read HC-SR04 ultrasonic pings and publish MQTT packets.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Computer Vision Pipeline</strong>
            <p>Trained and integrated custom YOLOv5 models for real-time multi-class waste classification (Organic vs Recyclable).</p>
          </div>
          <div className="space-y-1">
            <strong className="text-foreground font-mono text-[11px] block">Route Optimization Engine</strong>
            <p>Orchestrated Node-RED message routing with Dijkstra shortest-path algorithms to optimize collection truck fleets.</p>
          </div>
        </div>
      </section>

      {/* 01. Live IoT Simulator */}
      <XRayOverlay name="Component: LiveIotSimulator" renderType="client" dataBinding="simulated.deviceTelemetry">
        <section className="space-y-4">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-violet-400 font-bold uppercase">
              01. PHYSICAL-TO-DIGITAL HARDWARE SIMULATOR
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Edge Telemetry & Threshold Prioritization
            </h2>
            <p className="text-xs text-foreground/60 mt-1 font-mono">
              Simulate waste deposits, ultrasonic distance pings, and real-time MQTT collection alerts.
            </p>
          </div>

          <LiveIotSimulator />
        </section>
      </XRayOverlay>

      {/* 02. MQTT Message Inspector */}
      <XRayOverlay name="Component: MqttInspector" renderType="client" dataBinding="mqtt.topicStream">
        <section className="space-y-4">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
              02. PROTOCOL & MESSAGE BROKER
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Mosquitto Pub/Sub Telemetry Stream
            </h2>
          </div>

          <MqttInspector />
        </section>
      </XRayOverlay>

      {/* 03. Computer Vision Demo Panel */}
      <XRayOverlay name="Component: VisionDemoPanel" renderType="client" dataBinding="yolo.inferenceModel">
        <section className="space-y-4">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
              03. EDGE COMPUTER VISION
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              YOLO Multi-Class Waste Sorting
            </h2>
          </div>

          <VisionDemoPanel />
        </section>
      </XRayOverlay>

      {/* 04. Hardware Pipeline Breakdown */}
      <XRayOverlay name="Section: Hardware Components" renderType="server" dataBinding="project.caseStudy.hardwarePipeline">
        <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6">
          <div className="border-b border-surface-border pb-3">
            <div className="text-xs font-mono text-brand-400 font-bold uppercase">
              04. EMBEDDED HARDWARE PIPELINE
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Physical Microcontroller & Sensor Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cs.hardwarePipeline?.map((h) => (
              <div key={h.component} className="p-4 rounded-xl bg-surface-card border border-surface-border space-y-2 text-xs font-mono">
                <div className="font-bold text-foreground">{h.component}</div>
                <div className="text-cyan-300 text-[11px]">{h.specification}</div>
                <p className="text-foreground/60 font-sans pt-1 border-t border-surface-border/60 text-[11px]">
                  {h.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      </XRayOverlay>

      {/* Architecture Lab Link */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-violet-400 font-bold uppercase">
            05. ARCHITECTURE LAB
          </div>
          <h3 className="text-xl font-bold text-foreground">
            Test Broker Failure Modes in Architecture Lab
          </h3>
        </div>
        <Link
          href="/lab?system=smart-iot-dustbin"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-md shrink-0"
        >
          <span>Inspect Architecture & Failure Modes →</span>
        </Link>
      </section>
    </div>
  );
}
