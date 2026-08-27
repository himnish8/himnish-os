import { ProfileData } from '@/lib/types';

export const profile: ProfileData = {
  name: 'Himnish Wali',
  positioning: 'Software Engineer · Systems Builder',
  heroHeadline: 'I build systems for difficult real-world problems.',
  heroSupportingText: 'Enterprise platforms, financial technology, AI and IoT — explored from architecture and data to interfaces, security and implementation.',
  aboutText: [
    'I like understanding how systems fit together.',
    'I build software around real-world problems, with interests spanning enterprise architecture, financial technology, AI and IoT.',
    'What interests me most is the layer beneath the visible interface: how users move through a system, how permissions are enforced, how data flows, what happens when something fails, and how individual components fit into a larger architecture.',
    'Projects such as ProctorSync, WealthWise, TrackMyWallet and the Smart IoT Dustbin have allowed me to explore very different engineering problems — from secure enterprise workflows to financial products and connected AI-enabled hardware.',
    'I enjoy moving from problem definition to architecture, implementation, validation and refinement.'
  ],
  philosophySteps: [
    {
      num: '01',
      title: 'UNDERSTAND',
      subtitle: 'Problem & Domain Exploration',
      description: 'Deep dive into user constraints, regulatory environments, domain models, and failure modes before writing code.'
    },
    {
      num: '02',
      title: 'MODEL',
      subtitle: 'Entity & Workflow Mapping',
      description: 'Define roles, state machines, entity boundaries, and transaction lifecycles that mirror real-world operations.'
    },
    {
      num: '03',
      title: 'ARCHITECT',
      subtitle: 'System & Security Boundary Design',
      description: 'Structure layered application services, data contracts, fail-closed authorization, and resilience protocols.'
    },
    {
      num: '04',
      title: 'DESIGN',
      subtitle: 'High-Clarity User Experience',
      description: 'Craft restrained, high-density interfaces tailored to user cognitive load, accessibility, and speed.'
    },
    {
      num: '05',
      title: 'ENGINEER',
      subtitle: 'Deliberate & Modular Implementation',
      description: 'Write strictly-typed, modular, and maintainable software adhering to clean code and separation of concerns.'
    },
    {
      num: '06',
      title: 'SECURE & VALIDATE',
      subtitle: 'Rigorous Verification & Testing',
      description: 'Test edge cases, simulate offline sync conflicts, enforce RBAC boundaries, and seal forensic audit logs.'
    },
    {
      num: '07',
      title: 'DEPLOY & IMPROVE',
      subtitle: 'Observability & Continuous Refinement',
      description: 'Monitor telemetry, analyze latency and telemetry streams, and iterate systematically on real operational feedback.'
    }
  ],
  disciplines: [
    {
      title: 'Enterprise Architecture & RBAC',
      description: 'Engineering high-security multi-tenant platforms with fail-closed authorization, granular permissions, and organization-scoped boundaries.',
      deliverables: ['Hierarchical RBAC Matrices', 'MFA Policy Cascades', 'Tamper-Evident Audit Trails']
    },
    {
      title: 'Full-Stack & Systems Engineering',
      description: 'Developing end-to-end applications with strict layer discipline: Validator → Repository → Service → Route/API → UI.',
      deliverables: ['React / TypeScript Application Interfaces', 'Modular Layered Server Services', 'PostgreSQL & Drizzle ORM Repositories']
    },
    {
      title: 'FinTech & Wealth Technology',
      description: 'Building disciplined, trust-oriented financial dashboards with fixed-point decimal arithmetic and multi-horizon analytics.',
      deliverables: ['Sub-cent Ledger Modeling', 'Restrained Data Hierarchy', 'Bilateral Debt Settlement Engines']
    },
    {
      title: 'AI, Computer Vision & Embedded IoT',
      description: 'Integrating edge microcontroller sensors with YOLO computer vision classifiers and MQTT pub/sub message brokers.',
      deliverables: ['NodeMCU ESP8266 Firmware', 'YOLO Multi-Class Classifiers', 'Node-RED Route Orchestration']
    }
  ],
  verifiedLinks: {
    github: 'https://github.com/himnish8',
    linkedin: 'https://www.linkedin.com/in/himnish-wali-89a4b9235/',
    email: 'walihimnish@gmail.com',
    resumeUrl: '/resume'
  }
};

export const areasOfFocus = [
  { area: 'SYSTEMS THINKING & ARCHITECTURE', level: 'Core Discipline', color: 'bg-cyan-400' },
  { area: 'ROLE-BASED ACCESS CONTROL (RBAC) & SECURITY', level: 'Core Discipline', color: 'bg-emerald-400' },
  { area: 'FULL STACK & DISTRIBUTED STATE', level: 'Production Applied', color: 'bg-sky-400' },
  { area: 'FINTECH & FIXED-POINT LEDGERS', level: 'Production Applied', color: 'bg-blue-400' },
  { area: 'AI & COMPUTER VISION (YOLO)', level: 'Applied Engineering', color: 'bg-violet-400' },
  { area: 'EMBEDDED IOT (ESP8266 & MQTT)', level: 'Applied Engineering', color: 'bg-indigo-400' },
];
