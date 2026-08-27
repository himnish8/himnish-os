export interface ArchitectureNode {
  id: string;
  name: string;
  layerId: string;
  type: 'ui' | 'service' | 'security' | 'data' | 'hardware' | 'ai' | 'broker' | 'actor';
  title: string;
  description: string;
  technology?: string;
  securityLevel?: 'Public' | 'Tenant Bound' | 'Role Restricted' | 'Hardware Enclave' | 'Isolated';
  responsibilities: string[];
  inputs?: string[];
  outputs?: string[];
  connections: string[]; // target node IDs
  failureMode?: {
    cause: string;
    impact: string;
    fallback: string;
    isCompromisedOnFailure?: boolean;
  };
}

export interface SystemArchitecture {
  id: string;
  name: string;
  projectSlug: string;
  category: string;
  summary: string;
  availableLayers: {
    id: string;
    label: string;
    description: string;
  }[];
  nodes: ArchitectureNode[];
}

export const systemArchitectures: SystemArchitecture[] = [
  {
    id: 'proctorsync-arch',
    name: 'ProctorSync Architecture',
    projectSlug: 'proctorsync',
    category: 'Enterprise Examination Security',
    summary: 'High-stakes examination architecture featuring layered separation (Validator → Repository → Service → API), fail-closed RBAC across 17 workspaces, WebAuthn MFA, encrypted bundle distribution, and authoritative offline state reconciliation.',
    availableLayers: [
      { id: 'application', label: 'Layered Application Flow', description: 'Validator → Repository → Service → Route/API → UI Workspace' },
      { id: 'security', label: 'RBAC & MFA Security Cascade', description: 'Authentication → Session Context → Org Tenant → Role Matrix → Action → Correlated Audit' },
      { id: 'package', label: 'Secure Package & Distribution', description: 'AES-256-GCM bundle generation, SHA-256 digest validation, and local workstation decrypt' },
      { id: 'offline', label: 'Offline State Reconciliation', description: 'IndexedDB atomic capture, reconnection queue, monotonic sequence verification' },
      { id: 'governance', label: 'Identity, SCIM & Dual Governance', description: 'SCIM v2 user provisioning, federated IdP mapping, and four-eyes operational controls' }
    ],
    nodes: [
      // Layered Application Flow
      {
        id: 'ps-ui',
        name: 'UI Workspace / Workstation',
        layerId: 'application',
        type: 'ui',
        title: '17 Role-Aware Workspaces & Assessment Workstation',
        description: 'React 19 / React Router 7 client enforcing role workspace boundaries, workstation containment, and atomic local state management.',
        technology: 'React 19, React Router 7, Vite, Tailwind CSS, IndexedDB',
        securityLevel: 'Role Restricted',
        responsibilities: [
          'Render 17 isolated role workspace dashboards',
          'Client containment and fullscreen assessment mode',
          'Atomic capture of answer timestamps in IndexedDB',
          'Server-authoritative timer synchronization'
        ],
        inputs: ['User keystrokes/clicks', 'Encrypted exam package', 'Server time sync signals'],
        outputs: ['Answer mutation events', 'Heartbeat telemetry', 'Client audit records'],
        connections: ['ps-api'],
        failureMode: {
          cause: 'Browser crash or workstation power loss',
          impact: 'Active DOM state unmounted',
          fallback: 'IndexedDB local cache preserves active exam state; re-opens session at exact timestamp upon reboot.'
        }
      },
      {
        id: 'ps-api',
        name: 'Route & API Gateway',
        layerId: 'application',
        type: 'service',
        title: 'Zero-Trust Route & API Dispatcher',
        description: 'Enforces session integrity, correlation IDs, and tenant isolation before dispatching payloads to domain services.',
        technology: 'TypeScript, Node.js Layered Dispatcher',
        securityLevel: 'Tenant Bound',
        responsibilities: [
          'Session token verification and organization tenant scoping',
          'Attach correlation ID to all inbound requests',
          'Enforce rate limiting and request payload bounds',
          'Dispatch validated operations to domain services'
        ],
        inputs: ['HTTP Requests', 'Signed submission payloads'],
        outputs: ['Sanitized internal requests', 'Signed API responses'],
        connections: ['ps-validator'],
        failureMode: {
          cause: 'Gateway network partition or transient outage',
          impact: 'Inbound network packets rejected / dropped',
          fallback: 'Client workstation buffers answer mutations in local IndexedDB ledger until connection is restored.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'ps-validator',
        name: 'Validator Layer',
        layerId: 'application',
        type: 'security',
        title: 'Strict Schema & Business Rule Validator',
        description: 'Pure function validator enforcing DTO schemas, exam state transition rules, and parameter sanitization.',
        technology: 'TypeScript DTO & Domain Validation Engine',
        securityLevel: 'Isolated',
        responsibilities: [
          'Verify request payload matches exact schema contracts',
          'Validate state transitions (e.g. cannot submit answer after freeze)',
          'Sanitize input against XSS and injection vectors',
          'Fail-closed rejection on any schema anomaly'
        ],
        inputs: ['Incoming DTOs', 'State transition requests'],
        outputs: ['Validated typed domain payloads'],
        connections: ['ps-service'],
        failureMode: {
          cause: 'Malformed payload or unauthorized state transition',
          impact: 'Mutation rejected with 400 Bad Request',
          fallback: 'Immediate fail-closed rejection with high-priority security audit alert.'
        }
      },
      {
        id: 'ps-service',
        name: 'Application Service',
        layerId: 'application',
        type: 'service',
        title: 'Core Examination Business Logic',
        description: 'Orchestrates assessment blueprints, question banks, answer scoring, and notification dispatches.',
        technology: 'TypeScript Domain Services',
        securityLevel: 'Role Restricted',
        responsibilities: [
          'Execute blueprint randomization and section rules',
          'Process objective score keys and subjective rubric markups',
          'Trigger AES-256-GCM package encapsulation worker routines',
          'Emit forensic audit events for every state modification'
        ],
        inputs: ['Validated domain payloads', 'Lifecycle triggers'],
        outputs: ['Data entity updates', 'Audit events', 'Execution results'],
        connections: ['ps-repo', 'ps-audit'],
        failureMode: {
          cause: 'Service validation timeout during package generation',
          impact: 'Package build halted with error code',
          fallback: 'Fail-closed state prevents partial package distribution; emits audit alert.'
        }
      },
      {
        id: 'ps-repo',
        name: 'Repository Layer',
        layerId: 'application',
        type: 'data',
        title: 'Data Access & Persistence Gateway',
        description: 'Encapsulates type-safe SQL queries, transactions, and tenant-isolated operations using Drizzle ORM and PostgreSQL.',
        technology: 'PostgreSQL, Drizzle ORM, Schema Migration Guards',
        securityLevel: 'Isolated',
        responsibilities: [
          'Execute type-safe parameterized database queries via Drizzle ORM',
          'Enforce organization ID tenant boundaries on all entity queries',
          'Execute transactional atomic updates for submissions and marks',
          'Apply migration guards and schema preflight checks'
        ],
        inputs: ['Domain entity operations'],
        outputs: ['Persisted records', 'Query result sets'],
        connections: [],
        failureMode: {
          cause: 'Primary PostgreSQL failover or transient lock contention',
          impact: 'Database write latency temporarily spikes',
          fallback: 'Client-side monotonic queue buffers answer state locally; retries safely with idempotent mutation IDs.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'ps-audit',
        name: 'Forensic Audit Logger',
        layerId: 'application',
        type: 'security',
        title: 'Tamper-Evident Forensic Event Stream',
        description: 'Appends structured event envelopes with correlation IDs, IP addresses, and state deltas to write-only audit tables.',
        technology: 'PostgreSQL Audit Tables, SHA-256 Canonical Digests',
        securityLevel: 'Isolated',
        responsibilities: [
          'Record user, role, organization, timestamp, IP, and action context',
          'Cryptographically link events with SHA-256 hash digests',
          'Maintain complete forensic audit trail for dispute review'
        ],
        inputs: ['Security & operational event payloads'],
        outputs: ['Tamper-evident audit records', 'Security alerts'],
        connections: [],
        failureMode: {
          cause: 'Audit partition write saturation',
          impact: 'Delayed audit flush',
          fallback: 'In-memory buffer queues event envelopes; non-blocking persistence prevents exam execution stalling.'
        }
      },

      // Security Layer
      {
        id: 'sec-auth',
        name: 'Identity & Authentication',
        layerId: 'security',
        type: 'security',
        title: 'Identity Verification & WebAuthn / TOTP Evaluation',
        description: 'Evaluates credentials, resolves 4-tier MFA hierarchy (Platform → Org → Role → User), and manages WebAuthn passkey registration.',
        technology: 'WebAuthn / Passkeys, TOTP, Argon2id, Session Tokens',
        securityLevel: 'Public',
        responsibilities: ['Validate user credentials', 'Enforce highest applicable MFA rule (WebAuthn / TOTP)', 'Sign short-lived session context'],
        connections: ['sec-session'],
        failureMode: {
          cause: 'Authentication service unavailable',
          impact: 'New logins denied',
          fallback: 'Active workstation sessions continue uninterrupted using cryptographically signed local credentials.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'sec-session',
        name: 'Session & Org Scoping',
        layerId: 'security',
        type: 'security',
        title: 'Tenant Boundary & Device Trust Context',
        description: 'Binds active session to verified organization tenant, attaching device trust context and single-workstation limits.',
        technology: 'Session Context Engine, Device Fingerprint Store',
        securityLevel: 'Tenant Bound',
        responsibilities: ['Validate organization tenant ID', 'Enforce single-session workstation restriction', 'Track step-up re-authentication timestamps'],
        connections: ['sec-rbac'],
        failureMode: {
          cause: 'Duplicate concurrent session detected',
          impact: 'Suspicious session flagged',
          fallback: 'Locks previous session and requires proctor / supervisor check-in unlock.'
        }
      },
      {
        id: 'sec-rbac',
        name: 'Fail-Closed RBAC Engine',
        layerId: 'security',
        type: 'security',
        title: 'Role & Permission Enforcement Engine',
        description: 'Evaluates active role against 17 defined enterprise workspaces and denies any unmapped route actions by default.',
        technology: 'TypeScript RBAC Engine & Middleware',
        securityLevel: 'Role Restricted',
        responsibilities: ['Check user role against target permission matrix', 'Evaluate separation of duty constraints', 'Fail-closed to DENY on any ambiguity'],
        connections: ['sec-action'],
        failureMode: {
          cause: 'Undefined role or corrupted token claims',
          impact: 'Permission resolution ambiguous',
          fallback: 'Fail-closed default evaluates to DENY immediately with security alert.'
        }
      },
      {
        id: 'sec-action',
        name: 'Authorized Action Dispatch',
        layerId: 'security',
        type: 'service',
        title: 'Workspace Containment & Action Execution',
        description: 'Renders authorized workspace controls and executes privileged operations with four-eyes approvals where required.',
        technology: 'React Workspace / Node Domain Service',
        securityLevel: 'Role Restricted',
        responsibilities: ['Deliver role-isolated UI components', 'Enforce four-eyes approval check on sensitive actions', 'Emit correlated event to audit log'],
        connections: ['ps-audit']
      },

      // Offline Resilience
      {
        id: 'off-local',
        name: 'IndexedDB Atomic Store',
        layerId: 'offline',
        type: 'data',
        title: 'Local Workstation Persistence Store',
        description: 'Captures every answer selection with incremental sequence numbers and millisecond timestamps directly in IndexedDB.',
        technology: 'IndexedDB, TypeScript Local Store',
        securityLevel: 'Isolated',
        responsibilities: ['Commit answer state immediately on click', 'Maintain monotonic sequence counter', 'Survive browser refresh or power cut'],
        connections: ['off-queue']
      },
      {
        id: 'off-queue',
        name: 'Reconnection Sync Queue',
        layerId: 'offline',
        type: 'service',
        title: 'Delta Queue & Network State Watcher',
        description: 'Monitors connectivity state; queues unsynced delta payloads during outages without disrupting the candidate timer.',
        technology: 'Navigator.onLine API, Web Worker',
        securityLevel: 'Isolated',
        responsibilities: ['Detect network drop / reconnection', 'Queue unacknowledged answer mutations', 'Display subtle non-blocking offline badge'],
        connections: ['off-server'],
        failureMode: {
          cause: 'Complete Wi-Fi router blackout in exam room',
          impact: 'Zero network connectivity to central server',
          fallback: 'Candidate timer and exam continue normally on local memory; queue flushes automatically upon restoration.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'off-server',
        name: 'Monotonic Sequence Reconciler',
        layerId: 'offline',
        type: 'service',
        title: 'Deterministic Server Reconciliation',
        description: 'Receives burst delta packets upon reconnection and applies monotonic sequence verification to prevent silent answer loss.',
        technology: 'TypeScript Reconciliation Engine, Drizzle ORM Transaction',
        securityLevel: 'Tenant Bound',
        responsibilities: ['Validate delta sequence ordering and hash checksums', 'Update database state idempotently', 'Return signed synchronization receipt'],
        connections: []
      }
    ]
  },
  {
    id: 'wealthwise-arch',
    name: 'WealthWise Architecture',
    projectSlug: 'wealthwise',
    category: 'FinTech & Portfolio Analytics',
    summary: 'Disciplined wealth technology architecture featuring fixed-point decimal arithmetic, modular asset hierarchy, and client privacy.',
    availableLayers: [
      { id: 'portfolio-flow', label: 'Financial Data Pipeline', description: 'Transaction ingestion → Fixed-Point Normalization → Analytics Aggregation' },
      { id: 'privacy-sec', label: 'Privacy & Field-Level Encryption', description: 'Zero-knowledge database schemas and client-side sanitization' }
    ],
    nodes: [
      {
        id: 'ww-ingest',
        name: 'Transaction Ingestion API',
        layerId: 'portfolio-flow',
        type: 'service',
        title: 'Multi-Asset Transaction Ingest',
        description: 'Accepts structured financial transactions across equities, bonds, real estate, and cash assets.',
        technology: 'TypeScript, Express, Zod Schema',
        securityLevel: 'Role Restricted',
        responsibilities: ['Parse transaction payload', 'Validate currency codes and timestamps', 'Normalize into fixed-point decimal integers'],
        connections: ['ww-ledger'],
        failureMode: {
          cause: 'Invalid numeric input or rounding format',
          impact: 'Ingestion fails validation',
          fallback: 'Rejects transaction with explicit decimal conversion error to prevent ledger corruption.'
        }
      },
      {
        id: 'ww-ledger',
        name: 'Fixed-Point Double Ledger',
        layerId: 'portfolio-flow',
        type: 'data',
        title: 'Immutable Sub-Cent Financial Ledger',
        description: 'Stores balances and trade lots in micro-units (integer cents * 10,000) to guarantee zero floating point drift.',
        technology: 'PostgreSQL, Decimal Constraints',
        securityLevel: 'Tenant Bound',
        responsibilities: ['Maintain immutable debits and credits', 'Compute running asset balances', 'Enforce idempotent balance checks'],
        connections: ['ww-analytics']
      },
      {
        id: 'ww-analytics',
        name: 'Multi-Horizon Analytics Engine',
        layerId: 'portfolio-flow',
        type: 'service',
        title: 'Asset Allocation & Trajectory Modeling',
        description: 'Computes net worth trajectories, asset class weightings, and milestone progress curves.',
        technology: 'Node.js Math Engine, Redis Cache',
        securityLevel: 'Role Restricted',
        responsibilities: ['Calculate asset diversification ratios', 'Model inflation-adjusted milestone horizons', 'Generate decimated time-series chart payloads'],
        connections: ['ww-ui']
      },
      {
        id: 'ww-ui',
        name: 'Restrained Financial Dashboard',
        layerId: 'portfolio-flow',
        type: 'ui',
        title: 'High-Density Analytical Interface',
        description: 'Displays clean financial cards, high-contrast SVG charts, and milestone trackers with zero neon distraction.',
        technology: 'React 19, Tailwind CSS, SVG Visuals',
        securityLevel: 'Role Restricted',
        responsibilities: ['Render responsive financial dashboards', 'Display contextual tooltips and data provenance', 'Support currency switching and privacy masking'],
        connections: []
      }
    ]
  },
  {
    id: 'smart-iot-arch',
    name: 'Smart IoT Dustbin Architecture',
    projectSlug: 'smart-iot-dustbin',
    category: 'Edge AI & Embedded Systems',
    summary: 'Edge-to-cloud IoT waste sorting architecture combining NodeMCU ESP8266, ultrasonic distance sensing, YOLO vision, and MQTT telemetry.',
    availableLayers: [
      { id: 'hardware-pipeline', label: 'Hardware Sensor Pipeline', description: 'ESP8266 microcontroller → Ultrasonic & Temp Sensors → Firmware Moving Average' },
      { id: 'ai-vision', label: 'YOLO Computer Vision', description: 'Aperture camera → YOLOv5 Object Detection → Waste Stream Classification' },
      { id: 'mqtt-nodered', label: 'MQTT & Node-RED Orchestration', description: 'Pub/Sub Broker → Node-RED Flow Rules → Fleet Dispatch Dashboard' }
    ],
    nodes: [
      {
        id: 'iot-sensors',
        name: 'Hardware Sensors (HC-SR04 & Thermal)',
        layerId: 'hardware-pipeline',
        type: 'hardware',
        title: 'Ultrasonic Distance & Temperature Probes',
        description: 'Measures bin clearance depth and monitors internal temperature for combustion hazards.',
        technology: 'HC-SR04 Ultrasonic Sensor, Analog Thermistor',
        securityLevel: 'Isolated',
        responsibilities: ['Emit 40kHz ultrasound bursts', 'Measure echo return pulse time', 'Detect temperature threshold spikes'],
        connections: ['iot-nodemcu'],
        failureMode: {
          cause: 'Acoustic reflection anomaly from irregular trash heap',
          impact: 'Noisy ultrasonic distance spike',
          fallback: 'Firmware median filter discards single-ping outliers across 5 consecutive samples.'
        }
      },
      {
        id: 'iot-nodemcu',
        name: 'NodeMCU ESP8266 Controller',
        layerId: 'hardware-pipeline',
        type: 'hardware',
        title: 'Wi-Fi Embedded Microcontroller',
        description: 'Executes firmware signal filtering, moving-average smoothing, and MQTT packet publishing over Wi-Fi.',
        technology: 'Tensilica 32-bit RISC, C++ / Arduino',
        securityLevel: 'Isolated',
        responsibilities: ['Filter noisy ultrasonic pings with median filter', 'Calculate fill percentage = (Depth - Dist) / Depth', 'Publish telemetry payload over MQTT'],
        connections: ['iot-mqtt'],
        failureMode: {
          cause: 'Wi-Fi connection drop at edge location',
          impact: 'MQTT publish failure',
          fallback: 'Buffers latest 50 telemetry records in ESP8266 EEPROM; resumes publish upon reassociation.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'iot-camera',
        name: 'Aperture Camera Sensor',
        layerId: 'ai-vision',
        type: 'hardware',
        title: 'Disposal Zone Vision Node',
        description: 'Captures high-resolution frame when disposal lid approach sensor triggers.',
        technology: 'Edge Camera Module, OpenCV',
        securityLevel: 'Isolated',
        responsibilities: ['Trigger on approach sensor interrupt', 'Capture RGB frame at disposal opening', 'Stream frame to inference pipeline'],
        connections: ['iot-yolo']
      },
      {
        id: 'iot-yolo',
        name: 'YOLO Object Classifier',
        layerId: 'ai-vision',
        type: 'ai',
        title: 'Multi-Class Waste Inference Model',
        description: 'Classifies waste items into Organic, Inorganic, or Hazardous streams with bounding box verification.',
        technology: 'YOLOv5, PyTorch, Python Inference Daemon',
        securityLevel: 'Isolated',
        responsibilities: ['Classify item category (Organic / Inorganic / Hazardous)', 'Compute confidence probability score', 'Trigger servo sorting actuator flap'],
        connections: ['iot-mqtt'],
        failureMode: {
          cause: 'Low lighting or obscured object view',
          impact: 'Confidence score falls below 65%',
          fallback: 'Defaults to General/Inorganic fallback stream to prevent hazardous contamination.'
        }
      },
      {
        id: 'iot-mqtt',
        name: 'MQTT Telemetry Broker',
        layerId: 'mqtt-nodered',
        type: 'broker',
        title: 'Eclipse Mosquitto Pub/Sub Broker',
        description: 'Handles high-frequency sensor topics (`smartbin/BIN_001/telemetry`) with QoS 1 reliability.',
        technology: 'MQTT Protocol, Eclipse Mosquitto',
        securityLevel: 'Tenant Bound',
        responsibilities: ['Receive sensor payloads from ESP8266 and Vision daemon', 'Route topics to subscribers with low packet overhead', 'Maintain bin online/offline connection state'],
        connections: ['iot-nodered'],
        failureMode: {
          cause: 'Mosquitto broker service offline / unreachable',
          impact: 'Telemetry message routing halted',
          fallback: 'ESP8266 caches telemetry locally; Node-RED displays STALE indicator with last known coordinates.',
          isCompromisedOnFailure: true
        }
      },
      {
        id: 'iot-nodered',
        name: 'Node-RED Flow Orchestrator',
        layerId: 'mqtt-nodered',
        type: 'service',
        title: 'Rules Engine & Route Prioritization',
        description: 'Evaluates fill threshold alerts, calculates priority indices, and dispatches optimal collection truck routes.',
        technology: 'Node-RED, JavaScript Flow Rules, OpenStreetMap API',
        securityLevel: 'Role Restricted',
        responsibilities: ['Trigger alert when fill level exceeds 80%', 'Compute collection priority score across simulated fleet', 'Forward live telemetry to monitoring dashboard'],
        connections: ['iot-dash']
      },
      {
        id: 'iot-dash',
        name: 'Fleet Telemetry Dashboard',
        layerId: 'mqtt-nodered',
        type: 'ui',
        title: 'Municipal Monitoring & Route Intelligence',
        description: 'Displays live physical bin telemetry alongside simulated fleet map, fill gauges, and carbon savings analytics.',
        technology: 'React 19, Tailwind CSS, WebSockets',
        securityLevel: 'Role Restricted',
        responsibilities: ['Render real-time fill level gauges', 'Display active truck routing map', 'Report estimated carbon and fuel savings'],
        connections: []
      }
    ]
  },
  {
    id: 'himnish-os-arch',
    projectSlug: 'himnish-os',
    name: 'HIMNISH.OS Computing System',
    category: 'Systems & Interactive Computing',
    summary: 'Modular client-side operating environment with interactive CLI, telemetry simulator, and failure mode testing.',
    availableLayers: [
      { id: 'shell-layer', label: 'Shell & State Machine', description: 'Global mode provider, keybind listeners, and theme context' },
      { id: 'cli-parser', label: 'Interactive CLI Engine', description: 'Trie-based allowlist dispatcher with tab autocomplete' },
      { id: 'telemetry-engine', label: 'OS Resource Inspector', description: 'Simulated CPU threads, V8 heap allocations, and GC cycles' },
      { id: 'failure-lab', label: 'Dynamic Resilience Lab', description: 'Fault injection, network partitioning, and fallback simulation' }
    ],
    nodes: [
      {
        id: 'os-mode-provider',
        name: 'Mode & Shortcut State Machine',
        layerId: 'shell-layer',
        type: 'service',
        title: 'Global System Context & Keybind Engine',
        description: 'Governs Recruiter 60s vs Engineering mode, X-Ray component inspection, and keyboard shortcut event listeners.',
        technology: 'React Context API, Custom Keyboard Dispatcher',
        securityLevel: 'Public',
        responsibilities: ['Synchronize presentation mode across all pages', 'Listen for key combinations (T, ?, G H, G W)', 'Manage terminal drawer visibility'],
        connections: ['os-terminal-parser', 'os-resource-monitor']
      },
      {
        id: 'os-terminal-parser',
        name: 'Terminal Command Dispatcher',
        layerId: 'cli-parser',
        type: 'service',
        title: 'Deterministic Allowlist CLI Engine',
        description: 'Parses raw user input strings, manages command history buffers, and resolves TAB autocompletions in <1ms.',
        technology: 'TypeScript Trie Matching, Stack Buffer',
        securityLevel: 'Public',
        responsibilities: ['Tokenize input and validate against allowlist', 'Dispatch navigation and system state commands', 'Prevent arbitrary script execution'],
        connections: []
      },
      {
        id: 'os-resource-monitor',
        name: 'OS Telemetry & Kernel Simulator',
        layerId: 'telemetry-engine',
        type: 'service',
        title: 'Multi-Core CPU & V8 Heap Inspector',
        description: 'Simulates real-time CPU thread load, Libuv event loop latency, and manual Garbage Collection cycles.',
        technology: 'Web Workers, Simulated Syscall Traces',
        securityLevel: 'Public',
        responsibilities: ['Report live CPU core utilization', 'Track simulated V8 heap and RSS allocations', 'Monitor active thread pool syscall states'],
        connections: []
      },
      {
        id: 'os-resilience-engine',
        name: 'Fault Injection & Fallback Engine',
        layerId: 'failure-lab',
        type: 'service',
        title: 'Multi-Tier Failure Simulation',
        description: 'Injects simulated network partitions, broker crashes, and database downtime to demonstrate system fallback paths.',
        technology: 'Dynamic State Graph Engine',
        securityLevel: 'Public',
        responsibilities: ['Toggle NORMAL vs FAILURE operating modes', 'Highlight compromised and resilient component nodes', 'Display fallback mitigation contracts'],
        connections: []
      }
    ]
  }
];

export const getSystemArchitectureBySlug = (projectSlug: string): SystemArchitecture | undefined => {
  return systemArchitectures.find((s) => s.projectSlug === projectSlug);
};
