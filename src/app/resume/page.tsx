'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { capabilities } from '@/content/capabilities';
import { profile } from '@/content/profile';
import { FileText, Printer, Code2, Download, CheckCircle2, Terminal, Copy, Check, ExternalLink } from 'lucide-react';

export default function ResumePage() {
  const [viewMode, setViewMode] = useState<'human' | 'machine'>('human');
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const primaryProjects = projects.filter((p) => p.slug !== 'himnish-os');

  const machineJson = {
    name: "Himnish Wali",
    positioning: "Software Engineer · Systems Builder",
    contact: {
      email: profile.verifiedLinks.email,
      github: profile.verifiedLinks.github,
      linkedin: profile.verifiedLinks.linkedin
    },
    education: {
      degree: "Integrated M.Tech in Computer Science & Engineering (5-Year Dual Degree)",
      currentStatus: "Currently in 5th Year",
      period: "2022 – 2027",
      coursework: ["Distributed Systems", "Operating Systems", "Advanced Database Systems", "Computer Networks", "Software Architecture", "Computer Vision"]
    },
    focus: [
      "Enterprise Systems Architecture",
      "Role-Based Access Control (RBAC) & Multi-Tenant Security",
      "FinTech Sub-Cent Fixed-Point Ledgers",
      "Edge Computer Vision & Embedded IoT Telemetry"
    ],
    primarySystems: primaryProjects.map((p) => ({
      pid: p.number,
      name: p.name,
      status: p.status,
      category: p.category,
      technologies: p.technologies,
      summary: p.summary
    })),
    metaArchitecture: {
      name: "HIMNISH.OS",
      category: "Systems & Interactive Computing",
      summary: "Bespoke personal computing workstation with client-side CLI allowlist parser and multi-tier failure simulation."
    },
    stack: {
      languages: ["TypeScript", "JavaScript", "Python", "C++", "SQL"],
      frontend: ["React 19", "React Router 7", "Next.js 15", "Vite", "Tailwind CSS", "IndexedDB"],
      backend: ["Node.js", "TypeScript (Layered: Validator → Repo → Service → API)", "PostgreSQL", "Drizzle ORM", "REST APIs"],
      security: ["AES-256-GCM", "WebAuthn / Passkeys", "TOTP MFA", "Fail-Closed RBAC", "SCIM v2", "SHA-256 Digests"],
      operations: ["Docker", "Kubernetes Manifests", "Migration Guards", "PostgreSQL Backup/Restore", "Vitest"],
      edge_iot: ["NodeMCU ESP8266", "YOLO Computer Vision", "MQTT (Mosquitto)", "Node-RED"]
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(machineJson, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header & Mode Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-border pb-6 no-print">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080b11] border border-surface-border text-xs font-mono text-cyan-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>~/himnish/resume</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Engineering Résumé</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewMode(viewMode === 'human' ? 'machine' : 'human')}
            className="px-3.5 py-1.5 rounded-xl bg-surface-card hover:bg-surface-elevated text-foreground text-xs font-mono border border-surface-border transition-colors flex items-center gap-2"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>{viewMode === 'human' ? 'JSON Mode' : 'Document Mode'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-md shadow-cyan-500/20 flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Human Readable Printable Résumé */}
      {viewMode === 'human' ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-surface border border-surface-border shadow-2xl space-y-10 print:p-0 print:border-none print:shadow-none font-sans text-xs">
          {/* Résumé Top Header */}
          <div className="border-b border-surface-border pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight font-sans">
                Himnish Wali
              </h2>
              <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">
                Software Engineer · Systems Builder
              </span>
            </div>

            <div className="flex flex-wrap gap-4 text-foreground/70 text-xs font-mono">
              <a href={`mailto:${profile.verifiedLinks.email}`} className="hover:text-cyan-400 underline">{profile.verifiedLinks.email}</a>
              <span>•</span>
              <a href={profile.verifiedLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline">github.com/himnish8</a>
              <span>•</span>
              <a href={profile.verifiedLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline">linkedin.com/in/himnish-wali-89a4b9235</a>
            </div>

            <p className="text-foreground/80 text-xs leading-relaxed pt-1">
              Software engineer and dual-degree student focused on building robust, high-security systems across enterprise software, FinTech, AI, and connected IoT hardware.
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border">
              EDUCATION
            </h3>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-foreground text-sm">Integrated M.Tech in Computer Science & Engineering (5-Year Dual Degree)</h4>
                <p className="text-foreground/70 text-xs mt-0.5">Currently in 5th Year (2022–2027) · Core Focus: Distributed Systems, Operating Systems, Software Architecture, and Computer Vision</p>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 font-bold">2022 – 2027</span>
            </div>
          </div>

          {/* Primary Engineered Systems */}
          <div className="space-y-6">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border">
              PRIMARY ENGINEERED SYSTEMS
            </h3>

            {primaryProjects.map((p) => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-foreground text-sm">{p.name}</h4>
                    <span className="text-[10px] font-mono text-cyan-300 px-1.5 py-0.2 rounded bg-surface-card border border-surface-border">
                      {p.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">{p.status}</span>
                </div>

                <p className="text-foreground/75 leading-relaxed text-xs">
                  {p.summary}
                </p>

                <div className="text-[11px] font-mono text-foreground/50 pt-0.5">
                  <strong className="text-foreground/70 font-semibold">Technologies:</strong> {p.technologies.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills & Competencies */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border">
              TECHNICAL COMPETENCIES
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-cyan-300 font-bold text-[11px]">LANGUAGES & RUNTIMES</div>
                <div className="text-foreground/80">TypeScript, JavaScript, Python, C++, SQL, Node.js</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-emerald-400 font-bold text-[11px]">FRAMEWORKS & UI</div>
                <div className="text-foreground/80">React 19, React Router 7, Next.js 15, Vite, Tailwind CSS, IndexedDB</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-sky-400 font-bold text-[11px]">PERSISTENCE & DEVOPS</div>
                <div className="text-foreground/80">PostgreSQL, Drizzle ORM, Docker, Kubernetes, REST APIs, Migration Guards</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-cyan-300 font-bold text-[11px]">SECURITY, AI & IOT</div>
                <div className="text-foreground/80">Role-Based Access Control (RBAC), WebAuthn/Passkeys, TOTP, AES-256, YOLO, MQTT, ESP8266</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Machine JSON Representation */
        <div className="p-6 rounded-3xl bg-[#05070a] border border-surface-border shadow-2xl font-mono text-xs space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-surface-border text-foreground/50 text-[10px] uppercase font-bold">
            <span>STRUCTURED MACHINE DOSSIER (application/json)</span>
            <button
              onClick={handleCopyJson}
              className="text-cyan-400 hover:underline flex items-center gap-1"
            >
              {copied ? 'COPIED TO CLIPBOARD' : 'COPY JSON'}
            </button>
          </div>

          <pre className="text-cyan-300/90 overflow-x-auto p-2 leading-relaxed text-xs">
            {JSON.stringify(machineJson, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
