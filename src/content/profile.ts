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
  experiences: [
    {
      company: 'ConsultIT Technologies Pvt. Ltd.',
      role: 'Web Developer Intern — Testing and Cloud Infrastructure',
      location: 'Greater Noida West / New Delhi, India',
      period: 'May 2025 – July 2025',
      mode: 'On-Site',
      mentor: 'Dr. Ravi Ramakrishnan (Founder & CEO / Training Manager)',
      summary: 'Engineered web testing pipelines, cloud infrastructure orchestration, and automated verification workflows under ISO 9001, 20000, and 27001 certified engineering environments.',
      highlights: [
        'Executed end-to-end web development testing and validation pipelines to ensure functional integrity and user journey reliability.',
        'Assisted in cloud infrastructure provisioning, containerized service orchestration, and automated deployment environment validation.',
        'Collaborated directly with engineering leadership and technical mentors on system defect triage, performance regression suites, and project delivery management.'
      ],
      technologies: ['Web Development', 'Test Automation', 'Cloud Infrastructure', 'System Verification', 'Project Management', 'ISO 27001 Standards']
    }
  ],
  athleticAwards: [
    {
      id: 'award-jkd-2016-nat',
      tier: 'Tier 1: National',
      title: '20th National Jeet Kune-Do Championship',
      level: 'National Championship',
      award: 'Gold Medal (1st Place · National Champion)',
      sport: 'Jeet Kune-Do (JKD)',
      organizer: 'Jeet Kune-Do Federation of India (JKDFI)',
      year: '2016',
      dates: 'November 2016',
      recipientContext: '1st Place National Gold Medalist in Martial Arts'
    },
    {
      id: 'award-jkd-2014-nat',
      tier: 'Tier 1: National',
      title: '18th National Jeet Kune-Do Championship',
      level: 'National Championship',
      award: 'Bronze Medal (3rd Place)',
      sport: 'Jeet Kune-Do (JKD)',
      organizer: 'Jeet Kune-Do Federation of India (JKDFI) / JKD Sports Association U.P.',
      year: '2014',
      dates: '8th – 9th November 2014',
      recipientContext: 'National Bronze Medalist'
    },
    {
      id: 'award-tkd-2014-state',
      tier: 'Tier 2: State & Regional',
      title: 'Open State Taekwon-Do Championship',
      level: 'State Championship (Uttar Pradesh)',
      award: 'Gold Medal (1st Place · State Champion)',
      sport: 'Taekwondo',
      organizer: 'Sports Taekwon-Do Association of U.P. (STA)',
      year: '2014',
      dates: '28th – 29th September 2014',
      venue: 'Ghaziabad Public School, Shastri Nagar, Ghaziabad',
      recipientContext: 'U.P. State Gold Medalist'
    },
    {
      id: 'award-jkd-delhi',
      tier: 'Tier 2: State & Regional',
      title: 'Jeet Kune-Do Sports Association Delhi Tournament',
      level: 'State / Zonal Tournament',
      award: 'Tournament Medalist (Octagonal Award)',
      sport: 'Jeet Kune-Do (JKD)',
      organizer: 'Jeet Kune-Do Sports Association Delhi',
      year: '2015',
      recipientContext: 'Zonal Tournament Medalist'
    },
    {
      id: 'award-vb-2018-dist',
      tier: 'Tier 3: District',
      title: '34th District Volleyball Championship',
      level: 'District Championship',
      award: '1st Position (Gold Medal / District Winner)',
      sport: 'Volleyball (Men)',
      organizer: 'Ghaziabad District Volleyball Association (Affiliated to Volleyball U.P. & Olympic Association)',
      year: '2018',
      dates: '30th Nov – 1st Dec 2018',
      venue: 'D.M.P.S. Ramprastha, Ghaziabad',
      recipientContext: 'Representing Seth Anandram Jaipuria School'
    },
    {
      id: 'award-tkd-2018-open',
      tier: 'Tier 4: Open & Community',
      title: '7th Open Taekwondo Championship',
      level: 'Open / Invitational Championship',
      award: 'Gold Medal (1st Place)',
      sport: 'Taekwondo',
      organizer: 'Vasundhara Taekwondo Academy',
      year: '2018',
      dates: '28th January 2018',
      venue: 'Vanasthali Public School, Sector 10',
      recipientContext: 'Invitational Gold Medalist'
    },
    {
      id: 'award-community-service',
      tier: 'Tier 4: Open & Community',
      title: 'Community & Institutional Service Recognition',
      level: 'Community / Institutional Service',
      award: 'Silver Recognition Medal',
      sport: 'Leadership & Community Service',
      organizer: 'Community Service Organization ("Service to Elders...")',
      year: '2019',
      recipientContext: 'Recognized for Dedicated Community Welfare'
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
