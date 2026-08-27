import { CapabilityItem } from '@/lib/types';

export const capabilities: CapabilityItem[] = [
  {
    id: 'enterprise-systems',
    title: 'Enterprise Systems',
    category: 'Architecture & Scale',
    description: 'Multi-role, multi-tenant enterprise applications designed with clear domain boundaries, organization-scoped data isolation, and state machine workflows.',
    relatedProjectSlugs: ['proctorsync'],
    coreConcepts: [
      '17 Enterprise Roles Architecture',
      'Tenant Isolation & Workspace Containment',
      'Encrypted Exam Package Distribution',
      'State Machine Workflow Engine',
      'Validator-Repository-Service Layering'
    ]
  },
  {
    id: 'security-rbac',
    title: 'Security & Access Control',
    category: 'Security Engineering',
    description: 'Fail-closed authorization systems, fine-grained permission models, role-aware MFA cascades, and tamper-evident forensic logging.',
    relatedProjectSlugs: ['proctorsync', 'wealthwise'],
    coreConcepts: [
      'Fail-Closed RBAC Enforcement',
      '4-Tier Cascading MFA Policy Hierarchy',
      'Cryptographic Package Checksums (AES/SHA-256)',
      'Immutable Event Forensics & Telemetry',
      'Zero-Trust Route Middleware'
    ]
  },
  {
    id: 'fintech-wealth',
    title: 'FinTech & WealthTech',
    category: 'Financial Engineering',
    description: 'Disciplined financial platforms with fixed-point decimal arithmetic, data-dense portfolio dashboards, and bilateral debt management.',
    relatedProjectSlugs: ['wealthwise', 'trackmywallet'],
    coreConcepts: [
      'Fixed-Point Sub-Cent Arithmetic',
      'Restrained Analytical Visuals (Anti-Neon)',
      'Multi-Horizon Asset Allocation Models',
      'Contact-Centric Lending & Repayment Engine',
      'Due Date Tracking & Settlement History'
    ]
  },
  {
    id: 'ai-vision',
    title: 'AI & Computer Vision',
    category: 'Intelligent Systems',
    description: 'Edge computer vision classification and multimodal telemetry integrated into broader operational feedback loops.',
    relatedProjectSlugs: ['smart-iot-dustbin', 'proctorsync'],
    coreConcepts: [
      'YOLO Multi-Class Waste Sorting (Organic/Inorganic/Hazardous)',
      'Edge Camera Frame Inference Pipeline',
      'Proctoring Presence & Anomaly Telemetry',
      'Human-in-the-Loop AI Disciplinary Signals',
      'Confidence Scoring & Safe Fallbacks'
    ]
  },
  {
    id: 'iot-embedded',
    title: 'Embedded IoT & Telemetry',
    category: 'Hardware & Edge Systems',
    description: 'Microcontroller hardware integration, sensor signal filtering, lightweight MQTT messaging, and dynamic route dispatch.',
    relatedProjectSlugs: ['smart-iot-dustbin'],
    coreConcepts: [
      'NodeMCU ESP8266 Wi-Fi Microcontroller Stack',
      'Ultrasonic HC-SR04 Moving-Average Signal Smoothing',
      'MQTT Pub/Sub Telemetry Broker Integration',
      'Node-RED Flow Automation & Rule Evaluation',
      'Simulated Fleet Logistics & Carbon Savings'
    ]
  },
  {
    id: 'fullstack-engineering',
    title: 'Full-Stack Systems Engineering',
    category: 'Software Engineering',
    description: 'Robust end-to-end applications built with TypeScript strictness, relational schema design, cache warming, and WebSocket streaming.',
    relatedProjectSlugs: ['proctorsync', 'wealthwise', 'trackmywallet', 'smart-iot-dustbin'],
    coreConcepts: [
      'TypeScript Strict Mode Throughout',
      'PostgreSQL Relational Data Modeling',
      'Redis Cache & Write-Ahead Buffering',
      'Real-Time WebSockets & WebRTC Streams',
      'Clean Modular UI Components'
    ]
  }
];
