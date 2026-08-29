'use client';

import React, { useState } from 'react';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';
import { Code2, Download, Terminal, Briefcase, Trophy, Medal, Award } from 'lucide-react';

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
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 print:p-0 print:m-0 print:pt-0 print:max-w-none print:w-full print:space-y-0">
      {/* Header & Mode Controls (Hidden during print) */}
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
            <span>Print / Save PDF (1-Page)</span>
          </button>
        </div>
      </div>

      {/* Human Readable Printable Résumé */}
      {viewMode === 'human' ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-surface border border-surface-border shadow-2xl space-y-8 font-sans text-xs print:p-0 print:bg-white print:text-neutral-900 print:border-none print:shadow-none print:space-y-3.5">
          {/* Résumé Top Header */}
          <div className="border-b border-surface-border pb-5 space-y-2 print:border-b-2 print:border-neutral-900 print:pb-2.5 print:space-y-1.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight font-sans print:text-3xl print:font-black print:text-neutral-950">
                Himnish Wali
              </h2>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase print:text-sm print:font-bold print:text-cyan-800">
                Software Engineer · Systems Builder
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-foreground/70 text-xs font-mono print:text-[11.5px] print:text-neutral-700 print:gap-4 print:font-sans">
              <a href={`mailto:${profile.verifiedLinks.email}`} className="hover:text-cyan-400 underline print:no-underline print:text-neutral-950 print:font-bold">{profile.verifiedLinks.email}</a>
              <span>•</span>
              <a href={profile.verifiedLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline print:no-underline print:text-neutral-950 print:font-medium">github.com/himnish8</a>
              <span>•</span>
              <a href={profile.verifiedLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline print:no-underline print:text-neutral-950 print:font-medium">linkedin.com/in/himnish-wali-89a4b9235</a>
              <span>•</span>
              <span className="text-foreground/80 print:text-neutral-700">Noida / New Delhi, India</span>
            </div>

            <p className="text-foreground/80 text-xs leading-relaxed pt-1 print:text-[11px] print:leading-normal print:text-neutral-800 print:pt-0.5">
              Software engineer and dual-degree candidate specializing in building robust, high-security systems across enterprise software, FinTech, AI, and connected IoT hardware. National Gold Medalist in Martial Arts bringing elite athletic discipline, tactical composure under pressure, and precision to engineering architecture.
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-2.5 print:space-y-1">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-black print:text-neutral-950 print:border-b-2 print:border-neutral-900 print:pb-0.5 print:tracking-wider">
              EDUCATION
            </h3>
            <div className="flex justify-between items-start pt-0.5 print:pt-0.5">
              <div>
                <h4 className="font-bold text-foreground text-sm print:text-[12px] print:font-bold print:text-neutral-950">
                  Integrated M.Tech in Computer Science & Engineering (5-Year Dual Degree)
                </h4>
                <p className="text-foreground/70 text-xs mt-0.5 print:text-[11px] print:text-neutral-700 print:mt-0">
                  Jaypee Institute of Information Technology (JIIT), Noida · Currently in 5th Year (2022–2027)
                </p>
                <p className="text-foreground/50 text-[11px] font-mono mt-0.5 print:text-[10px] print:text-neutral-600 print:mt-0.5">
                  Core Focus: Distributed Systems, Operating Systems, Software Architecture, Advanced Databases, Computer Networks, Computer Vision
                </p>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 font-bold print:text-[11.5px] print:text-neutral-900 print:font-bold">2022 – 2027</span>
            </div>
          </div>

          {/* Professional Experience Section */}
          <div className="space-y-3 print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5 print:text-xs print:font-black print:text-neutral-950 print:border-b-2 print:border-neutral-900 print:pb-0.5 print:tracking-wider">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400 no-print" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </h3>

            {profile.experiences?.map((exp, idx) => (
              <div key={idx} className="space-y-1.5 pt-0.5 print:space-y-1 print:pt-0.5">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-foreground text-sm print:text-[12px] print:font-bold print:text-neutral-950">
                      {exp.role} — <span className="text-cyan-300 print:text-neutral-900 font-bold">{exp.company}</span>
                    </h4>
                    <div className="text-xs text-foreground/80 font-medium print:text-[10.5px] print:text-neutral-600">
                      <span>{exp.location}</span> · <span>Mentored by Dr. Ravi Ramakrishnan (Founder & CEO / Training Manager)</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-300 font-bold print:text-[11.5px] print:text-neutral-900 print:font-bold">{exp.period}</span>
                </div>

                <ul className="space-y-1 text-foreground/70 text-xs pl-3.5 list-disc print:space-y-0.5 print:text-[10.5px] print:leading-normal print:text-neutral-800 print:pl-4">
                  <li>Engineered web testing pipelines and automated verification workflows under ISO 9001, 20000, and 27001 certified engineering environments.</li>
                  <li>Assisted in cloud infrastructure provisioning, containerized service orchestration, and automated deployment environment validation.</li>
                  <li>Collaborated directly with engineering leadership and technical mentors on system defect triage, regression suites, and technical project delivery.</li>
                </ul>

                <div className="text-[11px] font-mono text-foreground/50 pt-0.5 print:text-[10px] print:text-neutral-600 print:pt-0.5">
                  <strong className="text-foreground/70 font-semibold print:text-neutral-900">Technologies & Focus:</strong> {exp.technologies.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          {/* Primary Engineered Systems (4 Flagship Systems) */}
          <div className="space-y-4 print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-black print:text-neutral-950 print:border-b-2 print:border-neutral-900 print:pb-0.5 print:tracking-wider">
              PRIMARY ENGINEERED SYSTEMS
            </h3>

            <div className="space-y-3 print:space-y-1.5">
              {primaryProjects.map((p) => (
                <div key={p.id} className="space-y-1 print:space-y-0.5">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-foreground text-sm print:text-[11.5px] print:font-bold print:text-neutral-950">
                        {p.number}. {p.name}
                      </h4>
                      <span className="text-[10px] font-mono text-cyan-300 px-1.5 py-0.2 rounded bg-surface-card border border-surface-border print:border-neutral-300 print:bg-neutral-100 print:text-neutral-800 print:text-[9.5px] print:px-1.5 print:py-0.2">
                        {p.category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold print:text-emerald-800 print:text-[9.5px]">{p.status}</span>
                  </div>

                  <p className="text-foreground/75 leading-relaxed text-xs print:text-[10.5px] print:leading-normal print:text-neutral-750">
                    {p.summary}
                  </p>

                  <div className="text-[11px] font-mono text-foreground/50 pt-0.5 print:text-[10px] print:text-neutral-600 print:pt-0">
                    <strong className="text-foreground/70 font-semibold print:text-neutral-900">Stack:</strong> {p.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills & Competencies */}
          <div className="space-y-3 print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-black print:text-neutral-950 print:border-b-2 print:border-neutral-900 print:pb-0.5 print:tracking-wider">
              TECHNICAL COMPETENCIES
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono print:grid-cols-2 print:gap-2.5 print:text-[10px]">
              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg">
                <div className="text-cyan-300 font-bold text-[11px] print:text-neutral-950 print:text-[10.5px] print:font-bold">LANGUAGES & RUNTIMES</div>
                <div className="text-foreground/80 print:text-neutral-700">TypeScript, JavaScript, Python, C++, SQL, Node.js</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg">
                <div className="text-emerald-400 font-bold text-[11px] print:text-neutral-950 print:text-[10.5px] print:font-bold">FRAMEWORKS & UI</div>
                <div className="text-foreground/80 print:text-neutral-700">React 19, React Router 7, Next.js, Vite, Tailwind CSS, IndexedDB</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg">
                <div className="text-sky-400 font-bold text-[11px] print:text-neutral-950 print:text-[10.5px] print:font-bold">PERSISTENCE & DEVOPS</div>
                <div className="text-foreground/80 print:text-neutral-700">PostgreSQL, Drizzle ORM, Docker, Kubernetes, REST APIs, Migration Guards</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg">
                <div className="text-cyan-300 font-bold text-[11px] print:text-neutral-950 print:text-[10.5px] print:font-bold">SECURITY, AI & IOT</div>
                <div className="text-foreground/80 print:text-neutral-700">Fail-Closed RBAC, WebAuthn, TOTP, AES-256, YOLO, MQTT, ESP8266</div>
              </div>
            </div>
          </div>

          {/* Honors, Awards & Extracurricular Leadership */}
          <div className="space-y-3 print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5 print:text-xs print:font-black print:text-neutral-950 print:border-b-2 print:border-neutral-900 print:pb-0.5 print:tracking-wider">
              <Trophy className="w-3.5 h-3.5 text-amber-400 no-print" />
              <span>HONORS, ATHLETIC & LEADERSHIP ACHIEVEMENTS</span>
            </h3>

            <div className="space-y-2 font-mono text-xs print:space-y-1 print:text-[10px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:grid-cols-2 print:gap-2.5">
                {/* National & State */}
                <div className="p-2.5 rounded-xl bg-[#080b11] border border-amber-500/30 space-y-1 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg print:space-y-1">
                  <div className="text-amber-300 font-bold text-[10px] print:text-neutral-950 print:font-bold flex items-center gap-1 print:text-[10.5px]">
                    <Medal className="w-3 h-3 text-amber-500 no-print" />
                    <span>NATIONAL & STATE CHAMPIONSHIPS</span>
                  </div>
                  <div className="font-sans text-xs print:text-[10px] print:leading-normal space-y-0.5">
                    <p><strong className="text-amber-400 print:text-amber-800 font-bold">🥇 Gold Medal (National Champion):</strong> 20th National JKD (2016)</p>
                    <p><strong className="text-amber-200 print:text-amber-900 font-bold">🥉 Bronze Medal:</strong> 18th National Jeet Kune-Do (2014)</p>
                    <p><strong className="text-cyan-300 print:text-cyan-900 font-bold">🥇 State Champion (Gold):</strong> Open State Taekwondo (U.P., 2014)</p>
                  </div>
                </div>

                {/* District & Community */}
                <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-1 print:bg-neutral-50 print:border print:border-neutral-250 print:p-2 print:rounded-lg print:space-y-1">
                  <div className="text-emerald-300 font-bold text-[10px] print:text-neutral-950 print:font-bold flex items-center gap-1 print:text-[10.5px]">
                    <Award className="w-3 h-3 text-emerald-500 no-print" />
                    <span>DISTRICT & INVITATIONAL HONORS</span>
                  </div>
                  <div className="font-sans text-xs print:text-[10px] print:leading-normal space-y-0.5">
                    <p><strong className="text-emerald-400 print:text-emerald-800 font-bold">🏐 1st Position (District Winner):</strong> 34th District Volleyball (2018)</p>
                    <p><strong className="text-foreground/90 print:text-neutral-800 font-bold">🥇 Gold Medal:</strong> 7th Open Taekwondo Championship (2018)</p>
                    <p><strong className="text-foreground/80 print:text-neutral-700">🥈 Silver Recognition:</strong> Community & Institutional Service Award</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Machine JSON Representation */
        <div className="p-6 rounded-3xl bg-[#05070a] border border-surface-border shadow-2xl font-mono text-xs space-y-4 no-print">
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
