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
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 print:p-0 print:m-0 print:pt-0 print:max-w-none print:w-full print:space-y-3">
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
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Human Readable Printable Résumé */}
      {viewMode === 'human' ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-surface border border-surface-border shadow-2xl space-y-8 font-sans text-xs print:p-0 print:bg-white print:text-neutral-900 print:border-none print:shadow-none print:space-y-4">
          {/* Résumé Top Header */}
          <div className="border-b border-surface-border pb-5 space-y-2 print:border-b-2 print:border-neutral-900 print:pb-3 print:space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight font-sans print:text-2xl print:font-extrabold print:text-neutral-900">
                Himnish Wali
              </h2>
              <span className="text-xs font-mono text-cyan-400 font-semibold uppercase print:text-xs print:font-bold print:text-cyan-800">
                Software Engineer · Systems Builder
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-foreground/70 text-xs font-mono print:text-[10px] print:text-neutral-600 print:gap-2">
              <a href={`mailto:${profile.verifiedLinks.email}`} className="hover:text-cyan-400 underline print:no-underline print:text-neutral-700">{profile.verifiedLinks.email}</a>
              <span>•</span>
              <a href={profile.verifiedLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline print:no-underline print:text-neutral-700">github.com/himnish8</a>
              <span>•</span>
              <a href={profile.verifiedLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 underline print:no-underline print:text-neutral-700">linkedin.com/in/himnish-wali-89a4b9235</a>
            </div>

            <p className="text-foreground/80 text-xs leading-relaxed pt-1 print:text-[10px] print:leading-relaxed print:text-neutral-800">
              Software engineer and dual-degree candidate specializing in building robust, high-security systems across enterprise software, FinTech, AI, and connected IoT hardware. National Gold Medalist in Martial Arts bringing elite athletic discipline, precision, and resilience to engineering problem-solving.
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-2.5 break-inside-avoid print:space-y-1">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-bold print:text-neutral-900 print:border-b print:border-neutral-900 print:pb-0.5">
              EDUCATION
            </h3>
            <div className="flex justify-between items-start pt-0.5">
              <div>
                <h4 className="font-bold text-foreground text-sm print:text-xs print:font-bold print:text-neutral-900">Integrated M.Tech in Computer Science & Engineering (5-Year Dual Degree)</h4>
                <p className="text-foreground/70 text-xs mt-0.5 print:text-[10px] print:text-neutral-700">Jaypee Institute of Information Technology (JIIT), Noida · Currently in 5th Year (2022–2027)</p>
                <p className="text-foreground/50 text-[11px] font-mono mt-0.5 print:text-[9.5px] print:text-neutral-600">Core Focus: Distributed Systems, Operating Systems, Software Architecture, Advanced Databases, and Computer Vision</p>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 font-bold print:text-[10px] print:text-neutral-800">2022 – 2027</span>
            </div>
          </div>

          {/* Professional Experience Section */}
          <div className="space-y-3 break-inside-avoid print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5 print:text-xs print:font-bold print:text-neutral-900 print:border-b print:border-neutral-900 print:pb-0.5">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400 no-print" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </h3>

            {profile.experiences?.map((exp, idx) => (
              <div key={idx} className="space-y-1.5 pt-0.5 print:space-y-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-foreground text-sm print:text-xs print:font-bold print:text-neutral-900">{exp.role}</h4>
                    <div className="text-xs text-foreground/80 font-medium print:text-[10px] print:text-neutral-700">
                      <span className="text-cyan-300 print:text-neutral-800 print:font-semibold">{exp.company}</span> · <span className="text-foreground/60 print:text-neutral-600">{exp.location}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-300 font-bold print:text-[10px] print:text-neutral-800">{exp.period}</span>
                </div>

                {exp.mentor && (
                  <div className="text-[11px] font-mono text-foreground/60 print:text-[9.5px] print:text-neutral-600">
                    <span className="text-foreground/40 print:text-neutral-500">Reporting / Mentor:</span> {exp.mentor}
                  </div>
                )}

                <p className="text-foreground/75 leading-relaxed text-xs print:text-[10px] print:leading-normal print:text-neutral-800">
                  {exp.summary}
                </p>

                <ul className="space-y-1 text-foreground/70 text-xs pl-3.5 list-disc print:space-y-0.5 print:text-[9.5px] print:text-neutral-700">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>

                <div className="text-[11px] font-mono text-foreground/50 pt-0.5 print:text-[9.5px] print:text-neutral-600">
                  <strong className="text-foreground/70 font-semibold print:text-neutral-800">Focus Areas:</strong> {exp.technologies.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          {/* Primary Engineered Systems */}
          <div className="space-y-4 print:space-y-2">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-bold print:text-neutral-900 print:border-b print:border-neutral-900 print:pb-0.5">
              PRIMARY ENGINEERED SYSTEMS
            </h3>

            <div className="space-y-3.5 print:space-y-2">
              {primaryProjects.map((p) => (
                <div key={p.id} className="space-y-1 break-inside-avoid print:space-y-0.5">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-foreground text-sm print:text-xs print:font-bold print:text-neutral-900">{p.name}</h4>
                      <span className="text-[10px] font-mono text-cyan-300 px-1.5 py-0.2 rounded bg-surface-card border border-surface-border print:border-neutral-300 print:bg-neutral-100 print:text-neutral-800">
                        {p.category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold print:text-emerald-700">{p.status}</span>
                  </div>

                  <p className="text-foreground/75 leading-relaxed text-xs print:text-[9.5px] print:leading-normal print:text-neutral-700">
                    {p.summary}
                  </p>

                  <div className="text-[11px] font-mono text-foreground/50 pt-0.5 print:text-[9px] print:text-neutral-600">
                    <strong className="text-foreground/70 font-semibold print:text-neutral-800">Technologies:</strong> {p.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills & Competencies */}
          <div className="space-y-3 break-inside-avoid print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider pb-1 border-b border-surface-border print:text-xs print:font-bold print:text-neutral-900 print:border-b print:border-neutral-900 print:pb-0.5">
              TECHNICAL COMPETENCIES
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono print:grid-cols-2 print:gap-2 print:text-[9.5px]">
              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border-neutral-300 print:p-1.5">
                <div className="text-cyan-300 font-bold text-[11px] print:text-neutral-900 print:text-[10px]">LANGUAGES & RUNTIMES</div>
                <div className="text-foreground/80 print:text-neutral-700">TypeScript, JavaScript, Python, C++, SQL, Node.js</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border-neutral-300 print:p-1.5">
                <div className="text-emerald-400 font-bold text-[11px] print:text-neutral-900 print:text-[10px]">FRAMEWORKS & UI</div>
                <div className="text-foreground/80 print:text-neutral-700">React 19, React Router 7, Next.js, Vite, Tailwind CSS, IndexedDB</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border-neutral-300 print:p-1.5">
                <div className="text-sky-400 font-bold text-[11px] print:text-neutral-900 print:text-[10px]">PERSISTENCE & DEVOPS</div>
                <div className="text-foreground/80 print:text-neutral-700">PostgreSQL, Drizzle ORM, Docker, Kubernetes, REST APIs, Migration Guards, ISO Standards</div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#080b11] border border-surface-border space-y-0.5 print:bg-neutral-50 print:border-neutral-300 print:p-1.5">
                <div className="text-cyan-300 font-bold text-[11px] print:text-neutral-900 print:text-[10px]">SECURITY, AI & IOT</div>
                <div className="text-foreground/80 print:text-neutral-700">Role-Based Access Control (RBAC), WebAuthn/Passkeys, TOTP, AES-256, YOLO, MQTT, ESP8266</div>
              </div>
            </div>
          </div>

          {/* Honors, Awards & Extracurricular Leadership */}
          <div className="space-y-3 break-inside-avoid print:space-y-1.5">
            <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider pb-1 border-b border-surface-border flex items-center gap-1.5 print:text-xs print:font-bold print:text-neutral-900 print:border-b print:border-neutral-900 print:pb-0.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400 no-print" />
              <span>HONORS, ATHLETIC & LEADERSHIP ACHIEVEMENTS</span>
            </h3>

            <div className="space-y-2.5 font-mono text-xs print:space-y-1.5 print:text-[9.5px]">
              {/* Tier 1: National */}
              <div className="space-y-1.5 p-3 rounded-2xl bg-[#080b11] border border-amber-500/30 break-inside-avoid print:bg-neutral-50 print:border-neutral-300 print:p-2 print:rounded-md">
                <div className="flex items-center justify-between text-[11px] font-bold text-amber-300 print:text-neutral-900 print:text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <Medal className="w-3.5 h-3.5 text-amber-400 no-print" />
                    <span>TIER 1 // NATIONAL CHAMPIONSHIP HONORS</span>
                  </div>
                  <span className="text-emerald-400 text-[10px] print:text-neutral-600 font-bold">ALL-INDIA LEVEL</span>
                </div>

                <div className="space-y-1.5 pt-0.5 font-sans text-xs print:space-y-1 print:text-[9.5px]">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-foreground print:text-neutral-900">20th National Jeet Kune-Do Championship</h4>
                      <p className="text-foreground/70 text-xs print:text-[9.5px] print:text-neutral-700">
                        <strong className="text-amber-400 print:text-amber-800 font-bold">Gold Medal (1st Place · National Champion)</strong> · Sport: Jeet Kune-Do (JKD)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono print:text-[9px] print:text-neutral-600">Jeet Kune-Do Federation of India (JKDFI) · November 2016</p>
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 font-bold print:text-neutral-800">2016</span>
                  </div>

                  <div className="flex justify-between items-start pt-1 border-t border-surface-border/40 print:border-neutral-200">
                    <div>
                      <h4 className="font-bold text-foreground print:text-neutral-900">18th National Jeet Kune-Do Championship</h4>
                      <p className="text-foreground/70 text-xs print:text-[9.5px] print:text-neutral-700">
                        <strong className="text-amber-200 print:text-amber-900 font-bold">Bronze Medal (3rd Place)</strong> · Sport: Jeet Kune-Do (JKD)
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono print:text-[9px] print:text-neutral-600">JKDFI & JKD Sports Association U.P. · November 2014</p>
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 font-bold print:text-neutral-800">2014</span>
                  </div>
                </div>
              </div>

              {/* Tier 2 & Tier 3 Grid in Print */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:grid-cols-2 print:gap-2">
                {/* Tier 2: State & Regional */}
                <div className="space-y-1.5 p-3 rounded-2xl bg-[#080b11] border border-surface-border break-inside-avoid print:bg-neutral-50 print:border-neutral-300 print:p-2 print:rounded-md">
                  <div className="flex items-center justify-between text-[11px] font-bold text-cyan-300 print:text-neutral-900 print:text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-cyan-400 no-print" />
                      <span>TIER 2 // STATE & REGIONAL</span>
                    </div>
                    <span className="text-cyan-400 text-[10px] print:text-neutral-600 font-bold">STATE LEVEL</span>
                  </div>

                  <div className="space-y-1 pt-0.5 font-sans text-xs print:text-[9.5px]">
                    <div>
                      <h4 className="font-bold text-foreground print:text-neutral-900">Open State Taekwon-Do Championship</h4>
                      <p className="text-foreground/70 text-xs print:text-[9.5px] print:text-neutral-700">
                        <strong className="text-cyan-300 print:text-cyan-900 font-bold">Gold Medal (1st Place · State Champion)</strong>
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono print:text-[9px] print:text-neutral-600">Sports Taekwon-Do Assoc. U.P. (2014)</p>
                    </div>
                    <div className="pt-1 border-t border-surface-border/40 print:border-neutral-200">
                      <h4 className="font-bold text-foreground print:text-neutral-900">JKD Sports Association Delhi Tournament</h4>
                      <p className="text-foreground/70 text-xs print:text-[9.5px] print:text-neutral-700"><strong>Tournament Medalist (Octagonal Award)</strong> (2015)</p>
                    </div>
                  </div>
                </div>

                {/* Tier 3: District Level */}
                <div className="space-y-1.5 p-3 rounded-2xl bg-[#080b11] border border-surface-border break-inside-avoid print:bg-neutral-50 print:border-neutral-300 print:p-2 print:rounded-md">
                  <div className="flex items-center justify-between text-[11px] font-bold text-emerald-300 print:text-neutral-900 print:text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-emerald-400 no-print" />
                      <span>TIER 3 // DISTRICT VOLLEYBALL</span>
                    </div>
                    <span className="text-emerald-400 text-[10px] print:text-neutral-600 font-bold">DISTRICT WINNER</span>
                  </div>

                  <div className="space-y-1 pt-0.5 font-sans text-xs print:text-[9.5px]">
                    <div>
                      <h4 className="font-bold text-foreground print:text-neutral-900">34th District Volleyball Championship</h4>
                      <p className="text-foreground/70 text-xs print:text-[9.5px] print:text-neutral-700">
                        <strong className="text-emerald-400 print:text-emerald-900 font-bold">1st Position (Gold Medal / Winner)</strong>
                      </p>
                      <p className="text-foreground/50 text-[11px] font-mono print:text-[9px] print:text-neutral-600">Ghaziabad District Volleyball Assoc. (2018)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tier 4: Open & Community Service */}
              <div className="space-y-1 p-2.5 rounded-2xl bg-[#080b11] border border-surface-border break-inside-avoid print:bg-neutral-50 print:border-neutral-300 print:p-2 print:rounded-md">
                <div className="flex items-center justify-between text-[11px] font-bold text-foreground/70 print:text-neutral-900 print:text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-foreground/50 no-print" />
                    <span>TIER 4 // INVITATIONAL & COMMUNITY SERVICE</span>
                  </div>
                  <span className="text-foreground/40 text-[10px] print:text-neutral-600">COMMUNITY</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 font-sans text-xs print:grid-cols-2 print:text-[9.5px]">
                  <div>
                    <h4 className="font-bold text-foreground print:text-neutral-900">7th Open Taekwondo Championship</h4>
                    <p className="text-foreground/70 text-xs print:text-[9px] print:text-neutral-700"><strong>Gold Medal (1st Place)</strong> · Vasundhara Taekwondo Academy (2018)</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground print:text-neutral-900">Community Service Recognition Award</h4>
                    <p className="text-foreground/70 text-xs print:text-[9px] print:text-neutral-700"><strong>Silver Recognition Medal</strong> · Service to Elders & Community Welfare</p>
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
