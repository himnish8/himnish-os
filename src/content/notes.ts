import { EngineeringNote } from '@/lib/types';

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: 'fail-closed-rbac-architecture',
    title: 'Designing Fail-Closed RBAC for High-Stakes Institutional Systems',
    date: '2026-02-14',
    readTime: '6 min read',
    category: 'Security & Enterprise Architecture',
    abstract: 'Why client-side role checks are fatal in enterprise security, and how to implement strict server-side fail-closed authorization matrices across 17 isolated workspaces.',
    tags: ['Security', 'RBAC', 'Architecture', 'Enterprise'],
    relatedProjectSlugs: ['proctorsync'],
    content: `
### The Illusion of Client-Side Permission Containment

In modern single-page applications, UI state is often conflated with security. Hiding a button because \`user.role !== 'EXAM_CONTROLLER'\` provides visual convenience, but zero actual protection. Any adversary with access to browser developer tools or raw HTTP clients can craft mutations directly against backend routes.

In high-stakes platforms like computer-based examinations, authorization must be **fail-closed** and enforced on every single request, WebSocket packet, and database query.

\`\`\`typescript
// Pure fail-closed authorization middleware pattern
export async function authorizeAction(
  session: SessionContext,
  targetPermission: Permission,
  resourceOrgId: string
): Promise<AuthResult> {
  // 1. Session integrity check
  if (!session || session.isRevoked || session.expiresAt < Date.now()) {
    emitSecurityAudit('SESSION_INVALID', session);
    return { authorized: false, reason: 'INVALID_SESSION' };
  }

  // 2. Strict Tenant/Organization containment
  if (session.orgId !== resourceOrgId && !session.isGlobalSuperAdmin) {
    emitSecurityAudit('TENANT_BREACH_ATTEMPT', { session, resourceOrgId });
    return { authorized: false, reason: 'CROSS_TENANT_VIOLATION' };
  }

  // 3. Granular permission resolution
  const rolePermissions = ROLE_PERMISSION_MATRIX[session.role] ?? [];
  if (!rolePermissions.includes(targetPermission)) {
    emitSecurityAudit('UNAUTHORIZED_ACTION', { session, targetPermission });
    return { authorized: false, reason: 'PERMISSION_DENIED' };
  }

  // 4. Separation of duties validation
  if (hasDutyConflict(session.role, targetPermission)) {
    emitSecurityAudit('SEPARATION_OF_DUTY_CONFLICT', { session, targetPermission });
    return { authorized: false, reason: 'DUTY_CONFLICT' };
  }

  return { authorized: true };
}
\`\`\`

### 4-Tier Cascading MFA

Rather than applying a generic 2FA switch, institutional software requires multi-tiered policy cascading:

1. **Platform Security Policy**: Global mandatory WebAuthn hardware keys for Platform Administrators.
2. **Organization Policy**: Tenant-level enforcement for exam controllers and faculty.
3. **Role Policy**: Step-up re-authentication on high-concurrency actions (e.g. blueprint freezing, result publishing).
4. **User Policy**: Candidate profile opt-in preferences.

The fundamental rule: **the strongest applicable policy wins**.
`
  },
  {
    slug: 'offline-state-reconciliation-exam-clients',
    title: 'Deterministic State Machines & Offline Answer Reconciliation in Assessment Clients',
    date: '2026-01-20',
    readTime: '8 min read',
    category: 'Distributed Systems & Resilience',
    abstract: 'How to build zero-data-loss browser test clients that operate seamlessly through network outages using IndexedDB atomic writes and monotonic sequence reconciliation.',
    tags: ['Distributed Systems', 'Offline Sync', 'IndexedDB', 'State Machines'],
    relatedProjectSlugs: ['proctorsync'],
    content: `
### Network Flakiness is Not an Edge Case — It is Normal

In widespread institutional testing centres, power surges, Wi-Fi congestion, and gateway restarts happen constantly. If an examination client depends on synchronous HTTP POST requests for every multiple-choice selection, network degradation immediately creates panic, locked interfaces, and lost answers.

### The 3-Tier Offline Architecture

To preserve exam state and prevent silent answer loss during network outages, the client and server coordinate through a deterministic state machine:

1. **Immediate Local Commit**: Every candidate click writes to an IndexedDB object store with a local monotonic sequence number, answer SHA-256 hash, and millisecond timestamp before any network packet is dispatched.
2. **Asynchronous Sync Worker**: A background worker drains the sync queue. If offline, it retries with exponential backoff without disrupting the active candidate timer.
3. **Server Monotonic Reconciliation**: When the client reconnects, the server receives the queued batch and applies state transitions strictly by monotonic sequence order using Drizzle ORM transactions.

\`\`\`typescript
interface AnswerMutation {
  candidateId: string;
  questionId: string;
  selectedOptionId: string;
  sequence: number;          // Monotonically increasing per candidate
  clientTimestampUtc: string;
  checksum: string;          // SHA-256 over mutation payload
}

// Server-side idempotent answer consumer (Drizzle ORM + PostgreSQL)
async function reconcileAnswerDelta(mutation: AnswerMutation) {
  const currentExamState = await getActiveExamSession(mutation.candidateId);

  // Reject out-of-order stale packets
  if (mutation.sequence <= currentExamState.lastAppliedSequence) {
    logger.warn('Ignoring duplicate or stale answer mutation', { mutation });
    return { status: 'IGNORED_STALE' };
  }

  await db.transaction(async (tx) => {
    await tx
      .insert(examAnswers)
      .values({
        candidateId: mutation.candidateId,
        questionId: mutation.questionId,
        selectedOptionId: mutation.selectedOptionId,
        sequence: mutation.sequence,
        syncedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [examAnswers.candidateId, examAnswers.questionId],
        set: {
          selectedOptionId: mutation.selectedOptionId,
          sequence: mutation.sequence,
          syncedAt: new Date(),
        },
      });

    await tx
      .update(examSessions)
      .set({ lastAppliedSequence: mutation.sequence })
      .where(eq(examSessions.id, mutation.candidateId));
  });

  return { status: 'APPLIED', sequence: mutation.sequence };
}
\`\`\`
`
  },
  {
    slug: 'fixed-point-arithmetic-fintech',
    title: 'Fixed-Point Sub-Cent Arithmetic & Visual Restraint in Wealth Technology',
    date: '2025-09-12',
    readTime: '7 min read',
    category: 'FinTech & Numerical Precision',
    abstract: 'Eliminating IEEE 754 floating-point errors in financial ledgers, and why professional wealth management tools require calm visual hierarchy over neon gamification.',
    tags: ['FinTech', 'Data Modeling', 'Precision', 'UI/UX'],
    relatedProjectSlugs: ['wealthwise', 'trackmywallet'],
    content: `
### The $0.0000000000000004 Bug

Every software engineer learns that \`0.1 + 0.2 === 0.30000000000000004\` in IEEE 754 floating-point mathematics. Yet, countless financial applications still store monetary values as standard \`FLOAT\` or \`DOUBLE\` columns in databases, accumulating subtle discrepancies across compounding calculations, currency conversions, and ledger balances.

### Sub-Cent Integer Representation

In WealthWise, monetary balances are stored as fixed-point micro-integers (scaled by 10,000):

\`\`\`typescript
export class MonetaryAmount {
  private readonly microUnits: bigint; // 1 USD = 1,000,000 microUnits

  constructor(units: bigint) {
    this.microUnits = units;
  }

  static fromDecimal(amount: string | number): MonetaryAmount {
    const [whole, fraction = ''] = amount.toString().split('.');
    const paddedFraction = fraction.padEnd(6, '0').slice(0, 6);
    const total = BigInt(whole) * 1_000_000n + BigInt(paddedFraction);
    return new MonetaryAmount(total);
  }

  add(other: MonetaryAmount): MonetaryAmount {
    return new MonetaryAmount(this.microUnits + other.microUnits);
  }

  toDisplayString(currency = 'USD'): string {
    const whole = this.microUnits / 1_000_000n;
    const fraction = (this.microUnits % 1_000_000n).toString().padStart(6, '0').slice(0, 2);
    return \`\${currency} \${whole.toLocaleString()}.\${fraction}\`;
  }
}
\`\`\`

### Restrained UI as a Feature

Professional investors and wealth stewards value clarity, density, and reliability. Avoiding flashing neon charts and speculative trading tickers creates an environment focused on long-term capital preservation, asset allocation, and goal attainment.
`
  },
  {
    slug: 'edge-ai-mqtt-telemetry',
    title: 'Edge Computer Vision Inference & Lightweight MQTT Telemetry in Connected Hardware',
    date: '2025-07-18',
    readTime: '6 min read',
    category: 'AI, Computer Vision & Embedded IoT',
    abstract: 'Bridging resource-constrained microcontrollers (ESP8266) with edge YOLO vision models and pub/sub message brokers for municipal waste logistics.',
    tags: ['IoT', 'YOLO', 'MQTT', 'Node-RED', 'Edge AI'],
    relatedProjectSlugs: ['smart-iot-dustbin'],
    content: `
### Edge Hardware Constraints & Low-Power Design

Deploying intelligence to physical field nodes requires managing severe power, compute, and bandwidth boundaries. A NodeMCU ESP8266 cannot run a dense neural network in onboard RAM, but it excels at continuous low-power sensor polling and lightweight network communication.

### Decoupled Edge Architecture

By decoupling the physical sensor firmware from the computer vision aperture inference daemon, the system achieves maximum reliability:

1. **Hardware Node (ESP8266)**: Ultrasonic distance sensor takes median-filtered depth pings and publishes compact MQTT payloads (\`smartbin/BIN_001/telemetry\`) with QoS 1.
2. **Vision Node**: Camera trigger captures frames upon disposal approach, running YOLO object detection locally to classify stream (Organic, Inorganic, Hazardous).
3. **Broker & Flow Engine**: Eclipse Mosquitto routes payloads into Node-RED rules engine, calculating municipal pickup priority scores and dispatch routes.
`
  }
];

export const getNoteBySlug = (slug: string): EngineeringNote | undefined => {
  return engineeringNotes.find((n) => n.slug === slug);
};
