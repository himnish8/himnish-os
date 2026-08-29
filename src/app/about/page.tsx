'use client';

import React from 'react';
import Link from 'next/link';
import { profile, areasOfFocus } from '@/content/profile';
import { ComplexityMatrix } from '@/components/cse/ComplexityMatrix';
import { Terminal, Shield, Cpu, Code2, ArrowRight, CheckCircle2, Layers } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0e14] border border-surface-border text-xs font-mono text-brand-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>~/himnish/about</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-foreground">
          I like understanding how systems fit together.
        </h1>
      </div>

      {/* Main Narrative */}
      <div className="space-y-4 text-base sm:text-lg text-foreground/80 leading-relaxed font-sans">
        {profile.aboutText.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Areas of Focus */}
      <section className="p-8 rounded-2xl bg-surface border border-surface-border space-y-6 font-mono">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs text-cyan-400 font-bold uppercase">
            ENGINEERING_DISCIPLINES // WHERE I SPEND MY TIME
          </div>
          <h2 className="text-xl font-bold text-foreground font-sans mt-0.5">
            Architectural Emphasis & Applied Areas
          </h2>
          <p className="text-xs text-foreground/50 font-sans mt-0.5">
            Primary engineering domains and system-level applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          {areasOfFocus.map((focus) => (
            <div key={focus.area} className="p-4 rounded-xl bg-[#080b11] border border-surface-border space-y-2 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${focus.color}`} />
                <span className="font-bold text-foreground text-xs">{focus.area}</span>
              </div>
              <div className="text-[11px] text-cyan-300/80 font-mono flex items-center justify-between pt-2 border-t border-surface-border/40">
                <span className="text-foreground/40 uppercase text-[10px]">Classification</span>
                <span className="font-semibold">{focus.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Current Stack Categories */}
      <section className="space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            CURRENT_STACK
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Technologies & Technical Environment
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-surface border border-surface-border space-y-2">
            <div className="text-cyan-400 font-bold">FRONTEND & UI</div>
            <ul className="space-y-1 text-foreground/75">
              <li>• TypeScript / JavaScript</li>
              <li>• React 19 / React Router 7</li>
              <li>• Next.js / Vite</li>
              <li>• Tailwind CSS / IndexedDB</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-border space-y-2">
            <div className="text-emerald-400 font-bold">BACKEND & PERSISTENCE</div>
            <ul className="space-y-1 text-foreground/75">
              <li>• Node.js Layered Services</li>
              <li>• PostgreSQL / Drizzle ORM</li>
              <li>• Docker & Kubernetes</li>
              <li>• REST APIs / Schema Guards</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-border space-y-2">
            <div className="text-sky-400 font-bold">SECURITY & IDENTITY</div>
            <ul className="space-y-1 text-foreground/75">
              <li>• Fail-Closed RBAC</li>
              <li>• WebAuthn / Passkeys & TOTP</li>
              <li>• AES-256-GCM & SHA-256</li>
              <li>• SCIM v2 & Four-Eyes Approvals</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-surface-border space-y-2">
            <div className="text-violet-400 font-bold">AI & EMBEDDED IOT</div>
            <ul className="space-y-1 text-foreground/75">
              <li>• YOLO Computer Vision</li>
              <li>• NodeMCU ESP8266 Micro</li>
              <li>• MQTT (Mosquitto) / PubSub</li>
              <li>• Node-RED Orchestration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Athletic Background & Elite Competitive Discipline */}
      <section className="p-8 rounded-3xl bg-[#080b11] border border-amber-500/30 space-y-6 font-mono">
        <div className="border-b border-surface-border pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <div className="text-xs text-amber-400 font-bold uppercase">
              ATHLETIC_DISCIPLINE // COMPETITIVE HONORS
            </div>
            <h2 className="text-2xl font-bold text-foreground font-sans mt-0.5">
              National Martial Arts & Competitive Athletics
            </h2>
          </div>
          <span className="text-xs text-amber-300 font-mono">NATIONAL GOLD MEDALIST</span>
        </div>

        <p className="text-sm text-foreground/80 font-sans leading-relaxed">
          Outside of software architecture, I have spent years competing in high-intensity combat sports and competitive team athletics. As a <strong>1st Place National Gold Medalist in Jeet Kune-Do</strong> and <strong>State Champion in Taekwondo</strong>, competitive martial arts instilled in me extreme composure under pressure, tactical awareness, and the relentless discipline required to decompose high-stress problem spaces and engineer decisive solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-surface border border-amber-500/30 space-y-1">
            <span className="text-amber-400 font-bold block text-[11px]">🥇 NATIONAL GOLD (1ST)</span>
            <span className="text-foreground font-bold font-sans text-xs">20th National JKD Championship</span>
            <span className="text-foreground/50 block text-[10px]">Jeet Kune-Do Federation of India (2016)</span>
          </div>

          <div className="p-3.5 rounded-xl bg-surface border border-amber-500/20 space-y-1">
            <span className="text-amber-200 font-bold block text-[11px]">🥉 NATIONAL BRONZE (3RD)</span>
            <span className="text-foreground font-bold font-sans text-xs">18th National JKD Championship</span>
            <span className="text-foreground/50 block text-[10px]">JKDFI / Sports Association U.P. (2014)</span>
          </div>

          <div className="p-3.5 rounded-xl bg-surface border border-cyan-500/30 space-y-1">
            <span className="text-cyan-300 font-bold block text-[11px]">🥇 STATE GOLD (1ST)</span>
            <span className="text-foreground font-bold font-sans text-xs">Open State Taekwondo Championship</span>
            <span className="text-foreground/50 block text-[10px]">Sports Taekwon-Do Association U.P. (2014)</span>
          </div>

          <div className="p-3.5 rounded-xl bg-surface border border-emerald-500/30 space-y-1">
            <span className="text-emerald-400 font-bold block text-[11px]">🏐 DISTRICT WINNER (1ST)</span>
            <span className="text-foreground font-bold font-sans text-xs">34th District Volleyball Championship</span>
            <span className="text-foreground/50 block text-[10px]">Ghaziabad District Volleyball Assoc. (2018)</span>
          </div>
        </div>
      </section>

      {/* CS Algorithmic Complexity Matrix */}
      <section className="space-y-6">
        <ComplexityMatrix />
      </section>

      {/* 7-Stage Methodology */}
      <section className="space-y-6">
        <div className="border-b border-surface-border pb-3">
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
            METHODOLOGY // 7 STAGES
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            From Problem to Production
          </h2>
        </div>

        <div className="space-y-3 font-mono text-xs">
          {profile.philosophySteps.map((step) => (
            <div key={step.num} className="p-4 rounded-xl bg-surface border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="text-brand-400 font-bold text-sm">[{step.num}]</span>
                <span className="font-bold text-foreground">{step.title}</span>
                <span className="text-foreground/50 hidden sm:inline">• {step.subtitle}</span>
              </div>
              <p className="text-foreground/70 font-sans text-xs sm:max-w-md">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
