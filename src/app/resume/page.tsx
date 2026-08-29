'use client';

import React, { useState } from 'react';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';
import { Code2, Download, Terminal, Briefcase, Award, Trophy, Medal, CheckCircle2 } from 'lucide-react';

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
      institution: "Jaypee Institute of Information Technology (JIIT), Noida",
      currentStatus: "Currently in 5th Year (2022–2027)",
      period: "2022 – 2027",
      coursework: ["Distributed Systems", "Operating Systems", "Advanced Database Systems", "Computer Networks", "Software Architecture", "Computer Vision"]
    },
    experience: profile.experiences?.map((exp) => ({
      company: exp.company,
      role: exp.role,
      location: exp.location,
      period: exp.period,
      mode: exp.mode,
      mentor: exp.mentor,
      summary: exp.summary,
      highlights: exp.highlights,
      technologies: exp.technologies
    })),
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
      frontend: ["React 19", "React Router 7", "Next.js", "Vite", "Tailwind CSS", "IndexedDB"],
      backend: ["Node.js", "TypeScript (Layered: Validator → Repo → Service → API)", "PostgreSQL", "Drizzle ORM", "REST APIs"],
      security: ["AES-256-GCM", "WebAuthn / Passkeys", "TOTP MFA", "Fail-Closed RBAC", "SCIM v2", "SHA-256 Digests"],
      operations: ["Docker", "Kubernetes Manifests", "Migration Guards", "PostgreSQL Backup/Restore", "Vitest", "ISO 27001 Environments"],
      edge_iot: ["NodeMCU ESP8266", "YOLO Computer Vision", "MQTT (Mosquitto)", "Node-RED"]
    },
    honorsAndAwards: profile.athleticAwards?.map((award) => ({
      tier: award.tier,
      title: award.title,
      level: award.level,
      award: award.award,
      sport: award.sport,
      organizer: award.organizer,
      year: award.year,
      dates: award.dates,
      venue: award.venue,
      recipientContext: award.recipientContext
    }))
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
              Software engineer and dual-degree candidate specializing in building robust, high-security systems across enterprise software, FinTech, AI, and connected IoT hardware. National Gold Medalist in Martial Arts bringing elite athletic discipline, precision, and resilience to engineering problem-solving.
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
                <p className="text-foreground/70 text-xs mt-0.5">Jaypee Institute of Information Technology (JIIT), Noida · Currently in 5th Year (2022–2027)</p>
                <p className="text-foreground/50 text-[11px] font-mono mt-0.5">Core Focus: Distributed Systems, Operating Systems, Software Architecture, Advanced Databases, and Computer Vision</p>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 font-bold">2022 – 2027</span>
            </div>
          </div>

          {/* Professional Experience Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </h3>

            {profile.experiences?.map((exp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{exp.role}</h4>
                    <div className="text-xs text-foreground/80 font-medium">
                      <span className="text-cyan-300">{exp.company}</span> · <span className="text-foreground/60">{exp.location}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-300 font-bold">{exp.period}</span>
                </div>

                {exp.mentor && (
                  <div className="text-[11px] font-mono text-foreground/60">
                    <span className="text-foreground/40">Reporting / Mentor:</span> {exp.mentor}
                  </div>
                )}

                <p className="text-foreground/75 leading-relaxed text-xs">
                  {exp.summary}
                </p>

                <ul className="space-y-1 text-foreground/70 text-xs pl-3.5 list-disc">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>

                <div className="text-[11px] font-mono text-foreground/50 pt-1">
                  <strong className="text-foreground/70 font-semibold">Focus Areas:</strong> {exp.technologies.join(' · ')}
                </div>
              </div>
            ))}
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
                <div className="text-foreground/80">React 19, React Router 7, Next.js, Vite, Tailwind CSS, IndexedDB</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-sky-400 font-bold text-[11px]">PERSISTENCE & DEVOPS</div>
                <div className="text-foreground/80">PostgreSQL, Drizzle ORM, Docker, Kubernetes, REST APIs, Migration Guards, ISO Standards</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080b11] border border-surface-border space-y-1">
                <div className="text-cyan-300 font-bold text-[11px]">SECURITY, AI & IOT</div>
                <div className="text-foreground/80">Role-Based Access Control (RBAC), WebAuthn/Passkeys, TOTP, AES-256, YOLO, MQTT, ESP8266</div>
              </div>
            </div>
          </div>

          {/* Honors, Awards & Extracurricular Leadership */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>HONORS, ATHLETIC & LEADERSHIP ACHIEVEMENTS</span>
            </h3>

            <div className="space-y-4 font-mono text-xs">
              {/* Tier 1: National */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#080b11] border border-amber-500/30">
                <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
                  <div className="flex items-center gap-1.5">
                    <Medal className="w-3.5 h-3.5 text-amber-400" />
                    <span>TIER 1 // NATIONAL CHAMPIONSHIP HONORS</span>
                  </div>
                  <span className="text-emerald-400 text-[10px]">ALL-INDIA LEVEL</span>
                </div>

                <div className="space-y-2 pt-1 font-sans text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-foreground">20th National Jeet Kune-Do Championship</h4>
                      <p className="text-foreground/70 text-xs">
                        <strong className="text-amber-400">Gold Medal (1st Place · National Champion)</strong> · Sport: Jeet Kune-Do (JKD)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono">Organized by Jeet Kune-Do Federation of India (JKDFI) · November 2016</p>
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 font-bold">2016</span>
                  </div>

                  <div className="flex justify-between items-start pt-1.5 border-t border-surface-border/40">
                    <div>
                      <h4 className="font-bold text-foreground">18th National Jeet Kune-Do Championship</h4>
                      <p className="text-foreground/70 text-xs">
                        <strong className="text-amber-200">Bronze Medal (3rd Place)</strong> · Sport: Jeet Kune-Do (JKD)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono">Organized by JKDFI & JKD Sports Association U.P. · November 2014</p>
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 font-bold">2014</span>
                  </div>
                </div>
              </div>

              {/* Tier 2: State & Regional */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#080b11] border border-surface-border">
                <div className="flex items-center justify-between text-[11px] font-bold text-cyan-300">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-cyan-400" />
                    <span>TIER 2 // STATE & REGIONAL HONORS</span>
                  </div>
                  <span className="text-cyan-400 text-[10px]">STATE LEVEL (U.P. & DELHI)</span>
                </div>

                <div className="space-y-2 pt-1 font-sans text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-foreground">Open State Taekwon-Do Championship</h4>
                      <p className="text-foreground/70 text-xs">
                        <strong className="text-cyan-300">Gold Medal (1st Place · State Champion)</strong> · Sport: Taekwondo
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono">Sports Taekwon-Do Association of U.P. (STA) · Ghaziabad Public School · September 2014</p>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-300 font-bold">2014</span>
                  </div>

                  <div className="flex justify-between items-start pt-1.5 border-t border-surface-border/40">
                    <div>
                      <h4 className="font-bold text-foreground">Jeet Kune-Do Sports Association Delhi Tournament</h4>
                      <p className="text-foreground/70 text-xs">
                        <strong className="text-foreground/90">Tournament Medalist (Octagonal Award)</strong> · Sport: Jeet Kune-Do (JKD)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono">Jeet Kune-Do Sports Association Delhi</p>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-300 font-bold">2015</span>
                  </div>
                </div>
              </div>

              {/* Tier 3: District Level */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#080b11] border border-surface-border">
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-300">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-emerald-400" />
                    <span>TIER 3 // DISTRICT LEVEL VOLLEYBALL</span>
                  </div>
                  <span className="text-emerald-400 text-[10px]">DISTRICT WINNER</span>
                </div>

                <div className="space-y-1 pt-1 font-sans text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-foreground">34th District Volleyball Championship</h4>
                      <p className="text-foreground/70 text-xs">
                        <strong className="text-emerald-400">1st Position (Gold Medal / Winner)</strong> · Sport: Volleyball (Men)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono">Ghaziabad District Volleyball Association (Affiliated to Volleyball U.P. & Olympic Association) · Representing Seth Anandram Jaipuria School · Dec 2018</p>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-300 font-bold">2018</span>
                  </div>
                </div>
              </div>

              {/* Tier 4: Open & Community Service */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#080b11] border border-surface-border">
                <div className="flex items-center justify-between text-[11px] font-bold text-foreground/70">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-foreground/50" />
                    <span>TIER 4 // INVITATIONAL & COMMUNITY SERVICE</span>
                  </div>
                  <span className="text-foreground/40 text-[10px]">COMMUNITY & INVITATIONAL</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 font-sans text-xs">
                  <div>
                    <h4 className="font-bold text-foreground">7th Open Taekwondo Championship</h4>
                    <p className="text-foreground/70 text-xs"><strong className="text-foreground/90">Gold Medal (1st Place)</strong> · Vasundhara Taekwondo Academy (2018)</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Community Service Recognition Award</h4>
                    <p className="text-foreground/70 text-xs"><strong className="text-foreground/90">Silver Recognition Medal</strong> · Service to Elders & Community Welfare</p>
                  </div>
                </div>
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
