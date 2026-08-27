import { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'proctorsync',
    slug: 'proctorsync',
    number: '01',
    name: 'ProctorSync',
    title: 'ProctorSync — Secure Enterprise Examination Platform',
    tagline: 'Secure Enterprise Examination Platform',
    priority: 1,
    isFlagship: true,
    status: 'Completed',
    category: 'Enterprise & Security',
    domains: ['Enterprise Architecture', 'Security & RBAC', 'MFA & WebAuthn', 'Offline State Reconciliation', 'Identity & Governance'],
    summary: 'A complete enterprise examination platform designed around the lifecycle of secure computer-based assessment — from question authoring and scheduling to candidate admission, offline-resilient delivery, evaluation, result governance, and forensic audit.',
    overview: 'ProctorSync is an enterprise computer-based assessment system engineered for institutional examination integrity. Architected across 17 role-aware workspaces with strict organization-scoped boundaries, it implements fail-closed authorization, a 4-tier MFA policy hierarchy with WebAuthn/passkey support, offline event reconciliation, signed integrity artifacts, SCIM identity federation, and four-eyes operational governance.',
    technologies: [
      'TypeScript',
      'React 19',
      'React Router 7',
      'Vite',
      'PostgreSQL',
      'Drizzle ORM',
      'WebAuthn / Passkeys',
      'TOTP / MFA',
      'AES-256-GCM',
      'Docker',
      'Vitest'
    ],
    stats: [
      { label: 'System Lifecycle', value: '14 Stages', note: 'Authoring to Forensic Audit' },
      { label: 'Enterprise Roles', value: '17 Workspaces', note: 'Protected role catalogue' },
      { label: 'Strong Auth', value: 'WebAuthn + TOTP', note: '4-Tier MFA cascade' },
      { label: 'Authorization', value: 'Fail-Closed', note: 'Strict tenant-scoped RBAC' }
    ],
    lifecycle: [
      {
        step: 1,
        id: 'question-creation',
        name: 'Question Authoring',
        description: 'Subject matter experts author multi-format items with strict taxonomy, versioning, and validation metadata.',
        securityRole: 'Author / SME',
        validation: 'Schema validation & question integrity rules',
        artifacts: ['Draft Question Item', 'Taxonomy Metadata']
      },
      {
        step: 2,
        id: 'review-validation',
        name: 'Review & Validation',
        description: 'Independent reviewers audit question clarity, difficulty ratings, and syllabus compliance before freezing.',
        securityRole: 'Reviewer',
        validation: 'Double-blind peer review approval',
        artifacts: ['Peer Review Sign-off', 'Validation Log']
      },
      {
        step: 3,
        id: 'assessment-freeze',
        name: 'Assessment Configuration',
        description: 'Exam controllers define duration, section rules, grading keys, negative marking, and shuffle algorithms.',
        securityRole: 'Exam Controller',
        validation: 'Cryptographic hash lock on assessment blueprint',
        artifacts: ['Locked Assessment Blueprint']
      },
      {
        step: 4,
        id: 'scheduling-center',
        name: 'Scheduling & Centers',
        description: 'Centres, laboratories, slots, and candidate capacities are provisioned with seating matrices.',
        securityRole: 'Centre Admin / Operations',
        validation: 'Slot capacity verification & network readiness check',
        artifacts: ['Centre Allocation Plan', 'Roster Map']
      },
      {
        step: 5,
        id: 'secure-prep',
        name: 'Secure Preparation',
        description: 'Candidate batches are mapped to individualized exam instances with randomized permutations.',
        securityRole: 'Exam Controller',
        validation: 'Candidate eligibility validation',
        artifacts: ['Candidate Roster Manifest']
      },
      {
        step: 6,
        id: 'package-generation',
        name: 'Package Generation',
        description: 'The platform builds tamper-evident encrypted bundles with sealed answer keys and client-specific certificates.',
        securityRole: 'Package Operations',
        validation: 'AES-256-GCM package encapsulation & SHA-256 payload checksum',
        artifacts: ['Encrypted Exam Package (.pkg)']
      },
      {
        step: 7,
        id: 'distribution',
        name: 'Authorized Distribution',
        description: 'Encrypted packages are securely synced to designated on-premise local cache servers and authorized nodes.',
        securityRole: 'Security Operations',
        validation: 'Delivery verification & package signature acknowledgement',
        artifacts: ['Transfer Receipt', 'Node Acknowledgement']
      },
      {
        step: 8,
        id: 'checkin-admission',
        name: 'Check-In & Admission',
        description: 'Candidates authenticate at physical centers with admit card verification, photo capture, and biometric/face-verification-ready admission records.',
        securityRole: 'Admission Officer',
        validation: 'Admit card QR verification & admission record matching',
        artifacts: ['Admission Verification Record']
      },
      {
        step: 9,
        id: 'examination-delivery',
        name: 'Examination Delivery',
        description: 'Secure client workstation decrypts package in memory only, managing server-authoritative timers and local answer captures.',
        securityRole: 'Candidate / Workstation',
        validation: 'Client state machine, kiosk containment, local atomic cache',
        artifacts: ['Active Session State']
      },
      {
        step: 10,
        id: 'proctoring-telemetry',
        name: 'Proctoring & Anomaly Telemetry',
        description: 'AI-assisted presence detection and environmental telemetry stream anomaly flags to assist human proctors during active exam sessions.',
        securityRole: 'Proctor / Telemetry Observer',
        validation: 'Advisory telemetry delta & proctor incident queue',
        artifacts: ['Proctoring Incident Log', 'Session Snapshots']
      },
      {
        step: 11,
        id: 'evaluation-scoring',
        name: 'Evaluation & Scoring',
        description: 'Objective questions are scored automatically against sealed keys; subjective evaluations route to blinded reviewers.',
        securityRole: 'Evaluator',
        validation: 'Double-entry subjective score verification',
        artifacts: ['Score Matrix', 'Evaluator Comments']
      },
      {
        step: 12,
        id: 'results-moderation',
        name: 'Results & Moderation',
        description: 'Standardization curves, anomaly investigations, and result certifications are applied before publication sign-off.',
        securityRole: 'Result Controller',
        validation: 'Multi-signature result controller signoff',
        artifacts: ['Certified Result Ledger']
      },
      {
        step: 13,
        id: 'governance-compliance',
        name: 'Governance & Policy',
        description: 'Institutional stakeholders audit incident reports, fairness checks, and regulatory adherence with four-eyes approvals.',
        securityRole: 'Compliance Officer',
        validation: 'Four-eyes approval sign-off & governance trail',
        artifacts: ['Compliance Certificate']
      },
      {
        step: 14,
        id: 'audit-forensics',
        name: 'Audit & Forensic Verification',
        description: 'Complete event stream, telemetry logs, and state transition records are sealed with cryptographic SHA-256 checksum digests for tamper-evident review.',
        securityRole: 'Auditor / Security Lead',
        validation: 'Cryptographic checksum digest and immutable event history',
        artifacts: ['Forensic Audit Archive', 'Checksum Digest']
      }
    ],
    caseStudy: {
      heroTagline: 'Architected for High-Stakes Institutional Integrity Across 17 Enterprise Workspaces',
      problemStatement: 'High-stakes computer-based examinations require rigorous security guarantees. Common vulnerabilities in naive assessment software include unverified client-side inputs, fragile network dependencies causing silent answer loss during connectivity drops, lax role boundaries leading to unauthorized data leaks, unverified exam packages prone to tampering, and missing forensic audit trails during disputed outcomes.',
      solutionOverview: 'ProctorSync re-engineers the examination ecosystem using a disciplined 5-layer architecture (Validator → Repository → Service → Route/API → UI). It implements organization-scoped fail-closed RBAC across 17 enterprise workspaces, a 4-tier MFA policy hierarchy supporting WebAuthn/passkeys, AES-256-GCM package distribution, authoritative offline state reconciliation, SCIM identity provisioning, and four-eyes operational governance.',
      keyArchitecturalPillars: [
        {
          title: 'Layered Architectural Discipline',
          description: 'Strict separation across Validator, Repository, Service, Route/API, and UI layers ensures business logic and access checks are strictly enforced server-side and never leak into raw queries or client state.',
          metricsOrConcepts: ['Validator → Repository → Service → API', 'Drizzle ORM Type-Safe Queries', 'DTO Validation', 'Fail-Closed Routing']
        },
        {
          title: '17 Role-Aware Workspaces & Tenant Isolation',
          description: '17 isolated enterprise roles operate within strict organization-bounded workspaces, preventing privilege escalation and enforcing least-privilege containment.',
          metricsOrConcepts: ['17 Enterprise Workspaces', 'Organization Tenant Scopes', 'Least Privilege Boundaries', 'Separation of Duties']
        },
        {
          title: 'WebAuthn & 4-Tier MFA Policy Cascade',
          description: 'A cascading policy hierarchy (Platform → Organization → Role → User) resolves the strongest applicable policy, supporting WebAuthn/passkey hardware authenticators and TOTP.',
          metricsOrConcepts: ['WebAuthn / Passkeys', 'TOTP MFA', 'Step-Up Re-Authentication', 'Device Trust Context']
        },
        {
          title: 'Authoritative Offline Reconciliation & Integrity Artifacts',
          description: 'Exams run from encrypted self-contained packages. Workstations record answer events locally and reconcile with server-authoritative state upon reconnection using sequence and hash validation to prevent silent answer loss.',
          metricsOrConcepts: ['AES-256-GCM Encapsulation', 'SHA-256 Canonical Digests', 'Monotonic Sequence Reconciliation', 'Signed Submission Receipts']
        },
        {
          title: 'Enterprise Identity, SCIM & Four-Eyes Governance',
          description: 'Includes SCIM v2 automated user/group provisioning, identity federation foundations (OIDC/SAML), and four-eyes dual-approval controls for sensitive operational overrides.',
          metricsOrConcepts: ['SCIM v2 Provisioning', 'Federated IdP Mapping', 'Four-Eyes Dual Approvals', 'Server-Authoritative Time']
        }
      ],
      rolesAndWorkspaces: [
        { role: 'Platform Administrator', scope: 'Global Platform', permissions: ['Tenant provisioning', 'Global policy enforcement', 'System telemetry'], dashboardFocus: 'Cluster health, active organizations, platform audit logs' },
        { role: 'Organization Administrator', scope: 'Organization Bound', permissions: ['User management', 'Department setup', 'Org MFA policy'], dashboardFocus: 'Institutional exams, faculty roster, quota utilization' },
        { role: 'Exam Controller', scope: 'Assessment Life-cycle', permissions: ['Assessment creation', 'Blueprint freeze', 'Package dispatch'], dashboardFocus: 'Exam schedules, delivery status, publication queues' },
        { role: 'Center Administrator', scope: 'Physical Facility', permissions: ['Lab provisioning', 'Workstation registration', 'Bandwidth testing'], dashboardFocus: 'Test lab status, device readiness, check-in gates' },
        { role: 'Lab Manager', scope: 'Local Lab Network', permissions: ['Kiosk boot verification', 'Local cache sync', 'Power failover'], dashboardFocus: 'Workstation health, local sync status, candidate seat map' },
        { role: 'Reviewer / Academic SME', scope: 'Question Bank', permissions: ['Item authoring', 'Taxonomy review', 'Difficulty scoring'], dashboardFocus: 'Assigned review queue, item feedback, syllabus matrix' },
        { role: 'Evaluator', scope: 'Subjective Scoring', permissions: ['Blind response review', 'Rubric marking', 'Remark submission'], dashboardFocus: 'Answer scripts queue, rubric guidelines, marking progress' },
        { role: 'Auditor / Viewer', scope: 'Read-Only Audit', permissions: ['Event log inspection', 'Incident playback', 'Fairness audit'], dashboardFocus: 'Forensic log viewer, correlation traces, compliance metrics' },
        { role: 'Security Operations', scope: 'Security Boundary', permissions: ['MFA reset authorization', 'Device ban enforcement', 'Threat review'], dashboardFocus: 'Anomaly alerts, IP collisions, package hash mismatches' },
        { role: 'Package Operations', scope: 'Cryptographic Engine', permissions: ['Package build trigger', 'Key distribution', 'Digest validation'], dashboardFocus: 'Build queues, encryption telemetry, transfer receipts' },
        { role: 'Check-In / Admission', scope: 'Candidate Gate', permissions: ['Admit verification', 'Admit card QR scan', 'Station assignment'], dashboardFocus: 'Admitted candidate queue, photo verification, attendance' },
        { role: 'Result Controller', scope: 'Post-Exam Governance', permissions: ['Score normalization', 'Dispute holds', 'Result publishing'], dashboardFocus: 'Score distribution, moderation curves, seal requests' },
        { role: 'Compliance & Governance', scope: 'Institutional Policy', permissions: ['Policy signoff', 'Accessibility audit', 'Legal archives'], dashboardFocus: 'Audit completion rate, compliance checklist, archive seals' },
        { role: 'Technical Support Operator', scope: 'Issue Resolution', permissions: ['Session restart authorization', 'Candidate reassignment', 'Bug tickets'], dashboardFocus: 'Support tickets, workstation connectivity, active re-syncs' },
        { role: 'Platform Operations / SRE', scope: 'Infrastructure', permissions: ['Migration execution', 'Backup verification', 'SLO monitoring'], dashboardFocus: 'Readiness checklists, database health, queue throughput' },
        { role: 'Live Proctor', scope: 'Active Exam Session', permissions: ['Video feed monitoring', 'Warning issuance', 'Session pause'], dashboardFocus: 'Candidate grid, incident queue, candidate messaging' },
        { role: 'Candidate', scope: 'Personal Exam Instance', permissions: ['Answer input', 'Question navigation', 'Review submission'], dashboardFocus: 'Clean assessment workspace, timer, question palette' }
      ],
      rbacModel: {
        hierarchy: [
          'Authentication (Identity & WebAuthn / TOTP Verification)',
          'Session Context (Device Trust + Timestamp + Correlation ID)',
          'Organization Scope (Strict Tenant Boundary)',
          'Role Matrix (17 Workspaces & Least Privilege)',
          'Granular Permission Check (Action Level)',
          'Route & Service Dispatch',
          'Authorized Workspace Render',
          'Correlated Audit Log Emission'
        ],
        failClosedRule: 'If any authentication token is missing, expired, signed by an invalid key, or mismatched against organization boundaries, the system immediately rejects the request with an explicit DENY, terminates unauthorized session context, and records a security audit event.',
        principles: [
          'Least Privilege: Users only access resources explicitly required for their active role.',
          'Fail-Closed Default: Unauthorized or indeterminate states always evaluate to DENY.',
          'Server-Side Enforcement: UI state changes never substitute for server authorization.',
          'Separation of Duties: Exam controllers cannot evaluate scripts; Evaluators cannot modify blueprints.'
        ]
      },
      mfaHierarchy: [
        { level: 'Platform Security Policy', policy: 'Enforces mandatory strong-factor authentication (WebAuthn / passkeys or TOTP) for all Platform Admin and SRE roles.', enforcement: 'Global Platform Mandatory' },
        { level: 'Organization Policy', policy: 'Institutions can mandate 2FA for all administrative and faculty staff across their tenant.', enforcement: 'Tenant Wide' },
        { level: 'Role Policy', policy: 'High-privilege roles (Exam Controller, Result Control) require recent step-up re-authentication for sensitive actions.', enforcement: 'Role Boundary' },
        { level: 'User Policy', policy: 'Individual candidates and staff can opt-in to enhanced MFA security for profile access.', enforcement: 'Individual Preference' }
      ],
      forensicEvidence: [
        {
          event: 'Assessment Blueprint Freeze',
          metadataCaptured: ['Controller ID', 'Blueprint SHA-256 Hash', 'Question Count', 'Timestamp UTC', 'Client IP', 'Reason Code'],
          securityObjective: 'Prevents retroactive question tampering after scheduling.'
        },
        {
          event: 'Encrypted Package Build',
          metadataCaptured: ['Package SHA-256 Digest', 'Key Identifier', 'Authorized Centre Targets', 'Build Environment ID'],
          securityObjective: 'Verifies package authenticity and detects unauthorized distribution.'
        },
        {
          event: 'Candidate Kiosk Launch',
          metadataCaptured: ['Candidate ID', 'Device Fingerprint', 'Screen Resolution', 'Client Integrity Check', 'Network Gateway'],
          securityObjective: 'Ensures test is executed inside authorized workstation environments.'
        },
        {
          event: 'Proctoring Telemetry Anomaly',
          metadataCaptured: ['Timestamp', 'Signal Type (Presence Anomaly / Tab Focus)', 'Confidence Score', 'Proctor Action Taken'],
          securityObjective: 'Provides verifiable audit trail for human review and dispute settlement.'
        }
      ],
      offlineResilience: [
        { step: '1. Local Package Caching', action: 'Client workstation securely verifies package SHA-256 digest and initializes local session state.', reconciliation: 'Checksum verified prior to initiation.' },
        { step: '2. Continuous Answer Capture', action: 'Every candidate selection is committed atomically to local IndexedDB with sequence counter and client timestamp.', reconciliation: 'Survives client crash or unexpected power loss.' },
        { step: '3. Network Degradation Handling', action: 'When connection drops, UI displays an offline indicator while server-authoritative timer continues uninterrupted.', reconciliation: 'Zero disruption to candidate testing experience.' },
        { step: '4. Reconnection & Delta Sync', action: 'Upon network restoration, client transmits sequential sync queue with cryptographic signatures.', reconciliation: 'Server applies monotonic sequence ordering, reconciling answers without overwrite conflicts.' }
      ],
      aiSignals: [
        { signal: 'Face Presence & Count', type: 'Computer Vision', purpose: 'Flags if candidate leaves workstation or if multiple faces enter frame.', disclaimer: 'Serves as an anomaly flag for human proctor review; never makes autonomous disciplinary decisions.' },
        { signal: 'Audio Disturbance Spectrum', type: 'Acoustic Analysis', purpose: 'Monitors sustained conversational speech patterns in testing environment.', disclaimer: 'Categorized as environmental telemetry; human proctors verify audio context.' },
        { signal: 'Window Focus & Tab Violations', type: 'Client Telemetry', purpose: 'Detects attempts to leave workstation browser context or switch applications.', disclaimer: 'Logged as system violation event with full session context.' }
      ],
      engineeringDecisions: [
        {
          decision: 'Layered Architecture (Validator → Repository → Service → Route/API)',
          context: 'Mixing database queries with API routing or UI state leads to authorization bypasses and difficult testing.',
          tradeoff: 'Requires disciplined boilerplate with explicit DTOs and repository contracts for each entity.',
          outcome: 'Complete separation of concerns, testable business logic, and strict server-side authorization enforcement.'
        },
        {
          decision: 'Encrypted Package Distribution with Server-Authoritative Time',
          context: 'Streaming questions dynamically over WAN causes exam lockups during network jitter or central server load spikes.',
          tradeoff: 'Requires distributing encrypted bundles before exam start and unlocking keys upon candidate check-in.',
          outcome: 'Testing centers operate resiliently even through wide-area internet drops while preserving strict time limits.'
        },
        {
          decision: 'Monotonic Sequence Reconciliation for Offline Answer Capture',
          context: 'Intermittent connectivity causes answer updates to arrive out of order, risking accidental overwrites.',
          tradeoff: 'Requires maintaining state machine counters and hash chaining on both client and server layers.',
          outcome: 'Prevents silent answer loss and conflicting overwrites during re-synchronization.'
        }
      ],
      technicalChallenges: [
        {
          challenge: 'Maintaining Authoritative Submission Integrity Across Intermittent Connectivity',
          solution: 'Implemented offline event capture and authoritative reconciliation with sequence and hash verification, authoritative submission states, explicit conflict classification, and fail-closed integrity checks before reconciliation is accepted.'
        },
        {
          challenge: 'Preventing Exam Leakages in Distributed Regional Testing Centres',
          solution: 'Built client-specific AES-256-GCM package encryption with SHA-256 digests and signed integrity receipts verified upon authorized check-in.'
        }
      ],
      stack: [
        { category: 'Application & UI', technologies: ['TypeScript', 'React 19', 'React Router 7', 'Vite', 'Tailwind CSS', 'IndexedDB Store'] },
        { category: 'Server & Persistence', technologies: ['TypeScript (Layered: Validator → Repo → Service → API)', 'PostgreSQL', 'Drizzle ORM', 'Schema Migration Guards'] },
        { category: 'Security & Identity', technologies: ['WebAuthn / Passkeys', 'TOTP MFA Policy Cascade', 'AES-256-GCM Encryption', 'SHA-256 Digests', 'SCIM v2 Provisioning', 'OIDC/SAML Foundations'] },
        { category: 'Quality & Operations', technologies: ['Vitest', 'Docker Containerization', 'Kubernetes Validation Manifests', 'PostgreSQL Backup/Restore Tooling', 'Release-Readiness Scripts'] }
      ],
      lessonsLearned: [
        'Security in high-stakes platforms is an architectural discipline that must be enforced at every layer, not an afterthought.',
        'Human-in-the-loop proctoring and advisory telemetry are vastly more reliable and defensible than black-box automated disqualification.',
        'Deterministic state machines for offline synchronization eliminate entire classes of data race bugs.'
      ]
    }
  },
  {
    id: 'wealthwise',
    slug: 'wealthwise',
    number: '02',
    name: 'WealthWise',
    title: 'WealthWise — FinTech / Wealth Technology Platform',
    tagline: 'FinTech / Wealth Technology Platform',
    priority: 2,
    isFlagship: true,
    status: 'Completed',
    category: 'FinTech & WealthTech',
    domains: ['Financial Technology', 'Data Visualization', 'Portfolio Architecture', 'Analytics', 'Security & Privacy'],
    summary: 'A disciplined financial technology platform built with precision data hierarchy, structured portfolio workflows, and analytics. Focused on trust, transparency, and data clarity without speculative trading gimmicks.',
    overview: 'WealthWise is a modern wealth-technology platform engineered for transparent financial management. Guided by principles of precision and clarity, it presents complex multi-asset portfolios, cash flows, risk distribution, and long-term milestones with restrained typography and zero speculative hype.',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'SVG Analytical Charts',
      'Node.js',
      'PostgreSQL',
      'Redis'
    ],
    stats: [
      { label: 'Data Precision', value: 'Sub-cent', note: 'Strict decimal financial models' },
      { label: 'Design System', value: 'Restrained', note: 'Clean data hierarchy, zero neon trading UI' },
      { label: 'Architecture', value: 'Modular', note: 'Pluggable asset & analytics modules' },
      { label: 'Privacy', value: 'Encrypted', note: 'Zero third-party telemetry sharing' }
    ],
    caseStudy: {
      heroTagline: 'Precision Financial Management and Portfolio Analytics Built on Trust and Data Hierarchy',
      problemStatement: 'Many modern retail financial platforms suffer from noisy, gamified interfaces with flashing neon colors, speculative recommendations, and opaque calculation methodologies. Users managing serious wealth require disciplined tools that emphasize clarity, privacy, accurate asset reconciliation, and long-term financial trajectory.',
      solutionOverview: 'WealthWise delivers an institutional-grade financial dashboard. It provides structured views across asset classes, net worth trajectories, goal tracking, and risk metrics using clean visual hierarchy, strict decimal arithmetic, and verifiable data provenance.',
      keyArchitecturalPillars: [
        {
          title: 'Precision Decimal Arithmetic & Data Modeling',
          description: 'Eliminates IEEE 754 floating-point inaccuracies through fixed-point financial types across ledger calculations, interest computations, and exchange ratios.',
          metricsOrConcepts: ['Fixed-Point Currency Types', 'Immutable Transaction Records', 'Idempotent Ledger Balancing']
        },
        {
          title: 'Sophisticated, Restrained Visual Hierarchy',
          description: 'Replaces speculative neon trading UI with calm, information-dense dashboards featuring high-contrast typography, clear micro-interactions, and accessible chart palettes.',
          metricsOrConcepts: ['Calm Analytical UI', 'WCAG AA Compliant Visuals', 'Micro-Interactions', 'Contextual Tooltips']
        },
        {
          title: 'Privacy-First Architecture',
          description: 'Client-side data sanitization and scoped backend encryption ensure sensitive personal wealth records remain confidential and secure.',
          metricsOrConcepts: ['Field-Level Encryption', 'Zero-Knowledge Schema', 'Audit Logging', 'Session Timeout Controls']
        },
        {
          title: 'Multi-Horizon Analytics & Goal Modeling',
          description: 'Visualizes asset distribution, recurring cashflows, inflation-adjusted projections, and milestone progress through clean mathematical curves.',
          metricsOrConcepts: ['Net Worth Trajectory', 'Asset Allocation Matrix', 'Cashflow Forecasting', 'Goal Milestone Progress']
        }
      ],
      engineeringDecisions: [
        {
          decision: 'Fixed-Point Integer Decimal Storage',
          context: 'Floating-point math in JavaScript and standard SQL can introduce rounding errors over cumulative transactions.',
          tradeoff: 'Requires explicit unit conversion helpers on ingestion and rendering.',
          outcome: 'Zero financial discrepancies across multi-currency and high-volume ledger records.'
        },
        {
          decision: 'Restrained Monochromatic Charting with Semantic Accents',
          context: 'Gamified neon colors distract from serious financial planning.',
          tradeoff: 'Avoids trendy flashy animations in favor of functional clarity.',
          outcome: 'High user trust and effortless readability during complex portfolio reviews.'
        }
      ],
      technicalChallenges: [
        {
          challenge: 'Rendering multi-series historical financial charts smoothly across variable date ranges without UI lag.',
          solution: 'Implemented client-side decimation algorithms that dynamically resample time-series data points based on viewport width while preserving peaks and troughs.'
        },
        {
          challenge: 'Modeling complex recursive asset categories and tax lot distributions.',
          solution: 'Designed a normalized relational schema with closure tables, allowing fast hierarchical queries across diversified holdings.'
        }
      ],
      stack: [
        { category: 'Frontend & Charts', technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Lucide React'] },
        { category: 'Backend & Data', technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Prisma'] },
        { category: 'Security', technologies: ['AES-256 Field Encryption', 'JWT with Rotation', 'CSP Headers'] }
      ],
      lessonsLearned: [
        'In FinTech, visual restraint directly correlates with perceived professional trust and reliability.',
        'Data precision cannot be an afterthought; foundational data types must reflect monetary reality from day one.',
        'Modular analytics components allow rapid expansion to new asset classes without breaking existing views.'
      ]
    }
  },
  {
    id: 'smart-iot-dustbin',
    slug: 'smart-iot-dustbin',
    number: '03',
    name: 'Smart IoT Dustbin',
    title: 'Smart IoT Dustbin — AI + IoT Waste Management',
    tagline: 'AI + IoT Smart Waste-Management System',
    priority: 3,
    isFlagship: false,
    status: 'Completed',
    category: 'AI & Embedded IoT',
    domains: ['IoT Hardware', 'Computer Vision (YOLO)', 'MQTT Telemetry', 'Node-RED', 'Edge Computing', 'Route Optimization'],
    summary: 'An intelligent edge-to-cloud waste sorting and logistics system combining NodeMCU ESP8266 microcontroller hardware, ultrasonic fill sensors, temperature telemetry, and YOLO computer vision models to classify waste into Organic, Inorganic, and Hazardous streams.',
    overview: 'The Smart IoT Dustbin tackles urban waste segregation at the point of disposal. Integrating a physical smart bin with NodeMCU ESP8266, ultrasonic distance sensors, temperature probes, and a camera feed running YOLO object detection, it streams real-time telemetry over MQTT to a Node-RED orchestration backend and monitoring dashboard.',
    technologies: [
      'NodeMCU ESP8266',
      'Ultrasonic HC-SR04',
      'Temperature Sensor',
      'Python',
      'YOLO (Computer Vision)',
      'MQTT Protocol',
      'Node-RED',
      'React / Dashboard UI',
      'WebSockets'
    ],
    stats: [
      { label: 'Classification', value: '3 Streams', note: 'Organic, Inorganic, Hazardous' },
      { label: 'Hardware Core', value: 'ESP8266', note: 'Wi-Fi enabled microcontroller' },
      { label: 'Protocol', value: 'MQTT', note: 'Lightweight pub/sub telemetry' },
      { label: 'Orchestration', value: 'Node-RED', note: 'Rules & route scoring engine' }
    ],
    caseStudy: {
      heroTagline: 'Edge AI Classification and IoT Telemetry for Intelligent Urban Waste Logistics',
      problemStatement: 'Unsorted municipal waste leads to landfill overflow, environmental contamination, and inefficient garbage truck routes collecting half-empty bins while overflowing units create public health hazards.',
      solutionOverview: 'This system combines physical hardware sensing, edge computer vision, and cloud orchestration. The physical smart bin continuously monitors fill levels and ambient temperature, uses a camera with a YOLO classifier to identify waste material upon approach, and broadcasts state deltas via MQTT to calculate pickup priorities and carbon-saving route dispatch.',
      keyArchitecturalPillars: [
        {
          title: 'Embedded Hardware & Sensor Pipeline',
          description: 'NodeMCU ESP8266 captures continuous distance readings via ultrasonic sensor to compute fill percentage, while thermal sensors detect combustion risks.',
          metricsOrConcepts: ['Ultrasonic HC-SR04', 'ESP8266 Wi-Fi Stack', 'Low-Power Sleep Modes', 'Hardware Interrupts']
        },
        {
          title: 'Computer Vision Waste Classification',
          description: 'YOLO object detection model analyzes camera frames at the disposal aperture, classifying waste items into Organic, Inorganic, or Hazardous categories.',
          metricsOrConcepts: ['YOLO Model Inference', 'Bounding Box Verification', 'Confidence Thresholding', 'Multi-Class Tagging']
        },
        {
          title: 'MQTT Pub/Sub & Node-RED Broker Integration',
          description: 'Telemetry payloads are published to lightweight MQTT topics (`bin/{id}/telemetry`), processed by Node-RED flow rules, and forwarded to real-time dashboards.',
          metricsOrConcepts: ['Topic Hierarchy', 'QoS Level 1', 'Node-RED Flow Triggers', 'WebSocket Dashboard Bridge']
        },
        {
          title: 'Operational Intelligence & Route Prioritization',
          description: 'Simulated fleet manager aggregates fill thresholds and rate-of-fill projections to generate optimal collection sequences, reducing truck mileage.',
          metricsOrConcepts: ['Priority Index Scoring', 'Dynamic Route Generation', 'Estimated Carbon Savings', 'Fleet Telemetry Simulation']
        }
      ],
      hardwarePipeline: [
        { component: 'Physical Disposal Bin', specification: 'Tri-compartment waste receptacle with motorized lid servo', role: 'Physical receptacle & user interaction point' },
        { component: 'NodeMCU ESP8266', specification: 'Tensilica 32-bit RISC CPU with integrated 802.11 b/g/n Wi-Fi', role: 'Main microcontroller handling sensor polling & MQTT pub' },
        { component: 'Ultrasonic Sensor (HC-SR04)', specification: '2cm to 400cm range, 3mm resolution, 40kHz ultrasound', role: 'Computes real-time bin depth & fill percentage' },
        { component: 'Temperature Sensor', specification: 'Analog thermal probe with threshold interrupts', role: 'Detects abnormal heat or fire hazards' },
        { component: 'Vision Camera Node', specification: 'Edge camera module connected to inference pipeline', role: 'Captures incoming waste item frames for YOLO classification' }
      ],
      wasteCategories: [
        { name: 'Organic Waste', classes: ['Food scraps', 'Fruit peels', 'Vegetables', 'Leaves', 'Biodegradable paper'], model: 'YOLOv5 Custom Trained' },
        { name: 'Inorganic Waste', classes: ['Plastic bottles', 'Aluminum cans', 'Glass containers', 'Cardboard packaging'], model: 'YOLOv5 Custom Trained' },
        { name: 'Hazardous Waste', classes: ['Batteries', 'Electronic components', 'Chemical containers', 'Medical waste'], model: 'YOLOv5 Custom Trained' }
      ],
      engineeringDecisions: [
        {
          decision: 'MQTT Over HTTP REST for Telemetry',
          context: 'Microcontrollers have limited memory and battery budgets.',
          tradeoff: 'Requires running an MQTT broker (Mosquitto/EMQX) alongside standard web servers.',
          outcome: 'Reduced network packet overhead by >80% with instantaneous publish response.'
        },
        {
          decision: 'Edge AI Classification with Fallback Categories',
          context: 'Complex waste shapes can create ambiguity in vision models.',
          tradeoff: 'Requires strict confidence threshold tuning before sorting actuation.',
          outcome: 'Reliable sorting signals with default safe routing for unclassified items.'
        }
      ],
      technicalChallenges: [
        {
          challenge: 'Preventing erratic ultrasonic sensor readings caused by uneven waste piles inside the bin.',
          solution: 'Implemented moving-average filter and median window smoothing across consecutive sensor pings on the ESP8266 firmware.'
        },
        {
          challenge: 'Real-time telemetry rendering for multi-bin fleet dashboard.',
          solution: 'Bridged MQTT events through Node-RED into WebSockets, enabling real-time dashboard gauge updates without polling.'
        }
      ],
      stack: [
        { category: 'Hardware & Firmware', technologies: ['NodeMCU ESP8266', 'C++ / Arduino IDE', 'HC-SR04 Sensor', 'Servo Actuators'] },
        { category: 'AI & Inference', technologies: ['Python', 'YOLOv5', 'OpenCV', 'PyTorch'] },
        { category: 'IoT Protocols & Broker', technologies: ['MQTT', 'Eclipse Mosquitto', 'Node-RED', 'WebSockets'] },
        { category: 'Dashboard UI', technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'] }
      ],
      lessonsLearned: [
        'Hardware resilience requires robust signal filtering at the firmware level before sending telemetry upstream.',
        'MQTT is extraordinarily efficient for resource-constrained IoT nodes compared to HTTP.',
        'Combining physical proof-of-concept hardware with full-scale software simulation demonstrates end-to-end system scalability.'
      ]
    }
  },
  {
    id: 'trackmywallet',
    slug: 'trackmywallet',
    number: '04',
    name: 'TrackMyWallet',
    title: 'TrackMyWallet — Personal Lending & Borrowing Management',
    tagline: 'Personal Lending & Borrowing Management',
    priority: 4,
    isFlagship: false,
    status: 'Completed',
    category: 'Personal FinTech',
    domains: ['Personal Finance', 'Lending & Borrowing', 'Contact Ledger', 'Reminders & Due Dates', 'History Reconciliation'],
    summary: 'A personal financial relationship ledger designed to track informal peer-to-peer lending and borrowing with transparent contact-based ledgers, due date reminders, settlement history, and repayment reconciliation.',
    overview: 'TrackMyWallet brings clarity to informal personal loans between friends, family, and associates. By structuring records into clear Person → Amount → Direction (Lent/Borrowed) → Due Date → Settlement lifecycles, it eliminates forgotten debts and awkward financial conversations.',
    technologies: [
      'TypeScript',
      'React / Mobile Web',
      'Tailwind CSS',
      'IndexedDB / Local Storage',
      'Node.js',
      'PostgreSQL'
    ],
    stats: [
      { label: 'Core Model', value: 'Double-Sided Ledger', note: 'Lent vs Borrowed balances' },
      { label: 'Data Model', value: 'Contact Centric', note: 'Individual settlement histories' },
      { label: 'Notifications', value: 'Due Date Engine', note: 'Proactive reminder tracking' },
      { label: 'UX Focus', value: 'Human Centric', note: 'Clean, respectful language' }
    ],
    caseStudy: {
      heroTagline: 'Transparent Contact-Based Ledger for Personal Lending, Borrowing, and Repayments',
      problemStatement: 'Informal personal loans between colleagues and peers frequently suffer from missing records, forgotten payment deadlines, and awkward manual reconciliation. Existing expense-splitting apps focus on group dinners rather than 1-on-1 bilateral lending relationships with specific due dates.',
      solutionOverview: 'TrackMyWallet provides a clean, privacy-focused bilateral ledger. Users record money lent or borrowed, link entries to contacts, schedule due dates, track partial settlements, and view complete chronological audit trails.',
      keyArchitecturalPillars: [
        {
          title: 'Bilateral Contact Ledger',
          description: 'Maintains independent rolling balances for each contact, clearly separating "I am Owed" (Lent) from "I Owe" (Borrowed) with net position calculations.',
          metricsOrConcepts: ['Net Contact Position', 'Directional Transaction Flow', 'Contact-Linked Records']
        },
        {
          title: 'Due Date & Reminder Engine',
          description: 'Tracks approaching deadlines and highlights overdue obligations with respectful, customizable notification alerts.',
          metricsOrConcepts: ['Timeline Scheduling', 'Overdue State Machine', 'Respectful Reminder Prompts']
        },
        {
          title: 'Partial Settlement & History Reconciliation',
          description: 'Supports incremental partial repayments, automatically adjusting the outstanding principal while maintaining a tamper-evident audit history.',
          metricsOrConcepts: ['Partial Repayment Splitting', 'Audit Trail Log', 'Settled State Archiving']
        }
      ],
      lendingLedger: [
        { aspect: 'Transaction Creation', mechanism: 'User inputs Contact, Amount, Direction (Lent/Borrowed), Note, and optional Due Date.' },
        { aspect: 'Balance Calculation', mechanism: 'System computes net contact balance: Net = Sum(Lent Active) - Sum(Borrowed Active).' },
        { aspect: 'Repayment Handling', mechanism: 'User records repayment (full or partial); system logs repayment event and decrements active debt.' },
        { aspect: 'Settlement Archival', mechanism: 'When remaining balance reaches 0, transaction transitions to "Settled" state with full history retained.' }
      ],
      engineeringDecisions: [
        {
          decision: 'Contact-Centric Data Model over Isolated Expenses',
          context: 'Users think about lending in terms of relationships ("How much do I owe Alex?"), not generic receipt buckets.',
          tradeoff: 'Requires relational aggregation queries across contact transaction histories.',
          outcome: 'Instant clarity on total net position per friend or associate.'
        },
        {
          decision: 'Offline-First Local Storage with Cloud Sync Option',
          context: 'Users frequently need to log transactions quickly without network dependency.',
          tradeoff: 'Requires local state caching and synchronization logic.',
          outcome: 'Instant launch and snappy transaction entry with zero network latency.'
        }
      ],
      technicalChallenges: [
        {
          challenge: 'Handling partial repayments across multiple distinct loans for the same contact.',
          solution: 'Implemented FIFO (First-In, First-Out) debt settlement logic with option for manual loan allocation.'
        }
      ],
      stack: [
        { category: 'Frontend', technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide React'] },
        { category: 'State & Storage', technologies: ['Zustand / Context API', 'IndexedDB', 'PostgreSQL'] },
        { category: 'Backend & Services', technologies: ['Node.js', 'Express', 'JWT Auth'] }
      ],
      lessonsLearned: [
        'FinTech UX for personal relationships requires careful, respectful wording to avoid unnecessary friction between peers.',
        'Clear visual summaries of net positions dramatically reduce cognitive load compared to chronological transaction lists.'
      ]
    }
  },
  {
    id: '05',
    number: '05',
    slug: 'himnish-os',
    name: 'HIMNISH.OS',
    title: 'HIMNISH.OS — Personal Engineering Workstation & Computing System',
    tagline: 'Interactive Personal Computing System & Engineering Workstation',
    priority: 5,
    isFlagship: false,
    status: 'Completed',
    category: 'Systems & Interactive Computing',
    domains: ['Personal Systems', 'Interactive CLI', 'State Machines', 'OS Telemetry', 'Failure Simulation'],
    summary: 'A bespoke personal engineering environment and computing system built from scratch with an interactive CLI terminal, real-time OS process monitoring, multi-tier failure simulation, and algorithmic sandboxes.',
    overview: 'HIMNISH.OS replaces conventional static developer portfolios with a functional personal computing workstation and architecture laboratory. By integrating a trie-based CLI shell, real-time OS resource monitoring, and multi-tier failure simulations, it demonstrates engineering thinking directly through user interaction.',
    technologies: [
      'Next.js 15 (App Router)',
      'React 19',
      'TypeScript Strict Mode',
      'Tailwind CSS',
      'Libuv Async Queue Simulator',
      'Client State Machine'
    ],
    stats: [
      { label: 'Architecture', value: 'Modular Workstation', note: 'OS Metaphor & Terminal' },
      { label: 'CLI Latency', value: '<1 ms Dispatch', note: 'Deterministic Allowlist' },
      { label: 'Type Safety', value: '100% Strict TS', note: 'Zero any assertions' },
      { label: 'Bundle Footprint', value: '~105 KB Shared', note: 'Zero heavy terminal bloat' }
    ],
    caseStudy: {
      heroTagline: 'Interactive Personal Computing System & Architecture Workstation',
      problemStatement: 'Most developer portfolios are static marketing websites that fail to demonstrate real systems thinking, architectural design, state machines, or algorithmic competence. HIMNISH.OS was engineered as an operating system and developer workstation from first principles.',
      solutionOverview: 'Constructed a modular client-side operating environment featuring a live CLI drawer, keyboard shortcuts engine, component X-Ray inspector, real-time OS resource monitor, multi-tier failure simulation lab, and dual-mode recruiter toggle.',
      keyArchitecturalPillars: [
        {
          title: 'Secure Client-Side CLI & Allowlist Command Parser',
          description: 'Implements an interactive terminal with tab autocomplete, command history stack, and deterministic allowlist dispatcher with zero arbitrary code execution risks.',
          metricsOrConcepts: ['Allowlist Dispatcher', 'Tab-Completion Trie', 'Command History Stack']
        },
        {
          title: 'Real-Time OS Resource & Concurrency Simulator',
          description: 'Simulates multi-core CPU scheduling, V8 heap allocations, garbage collection cycles, and libuv event loop lag alongside active worker threads.',
          metricsOrConcepts: ['V8 Heap Simulation', 'Kernel Syscall Traces', 'Event Loop Monitoring']
        },
        {
          title: 'Dynamic System Failure Mode & Resilience Lab',
          description: 'Interactive system topology explorer capable of injecting network partitions, broker outages, and observing fallback protocol responses.',
          metricsOrConcepts: ['Fault Injection', 'Fallback Protocol Engine', 'Topology Node Contracts']
        }
      ],
      technicalChallenges: [
        {
          challenge: 'Implementing a fast, dependency-free interactive terminal with TAB autocomplete in Next.js App Router.',
          solution: 'Built a lightweight client-side allowlist dispatcher and trie matching engine without heavy terminal bundles.'
        }
      ],
      engineeringDecisions: [
        {
          decision: 'Terminal State Machine over External Terminal Libraries',
          context: 'Heavy third-party terminal libraries (xterm.js) add significant JS bloat (>200KB) and lack deep integration with Next.js navigation.',
          tradeoff: 'Required handcrafting a custom input parser, history buffer, and tab-completion logic.',
          outcome: 'Zero external dependencies, sub-millisecond execution, and seamless deep-linking across portfolio routes.'
        },
        {
          decision: 'Dual-Mode State Machine (Recruiter 60s vs Engineering Workstation)',
          context: 'Recruiters have limited time and require immediate summary data, while engineering managers and architects want deep technical evidence.',
          tradeoff: 'Required maintaining two synchronized presentation layers backed by a unified data model.',
          outcome: 'Accommodates both user personas without compromising technical depth.'
        }
      ],
      stack: [
        { category: 'Frontend & Framework', technologies: ['Next.js 15 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS'] },
        { category: 'State & Shell Architecture', technologies: ['React Context API', 'LocalStorage Synchronization', 'Custom Keybind Dispatcher'] },
        { category: 'Telemetry & Simulation', technologies: ['Simulated OS Kernel Scheduler', 'Token Bucket Engine', 'Dijkstra Priority Queue'] }
      ],
      lessonsLearned: [
        'Interactive state machines and architecture simulations communicate engineering ability far more effectively than static text descriptions.',
        'High-contrast dark obsidian typography and monospace telemetry create an authentic, professional engineering workstation experience.'
      ]
    }
  }
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((p) => p.slug === slug);
};

export const getFlagshipProjects = (): Project[] => {
  return projects.filter((p) => p.isFlagship);
};

export const getSupportingProjects = (): Project[] => {
  return projects.filter((p) => !p.isFlagship);
};
