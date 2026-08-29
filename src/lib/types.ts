export type ProjectStatus = 'Completed' | 'In Production' | 'Active Development' | 'Core Architecture';

export type ProjectCategory = 'Enterprise & Security' | 'FinTech & WealthTech' | 'AI & Embedded IoT' | 'Personal FinTech' | 'Systems & Interactive Computing';

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: 'ui' | 'api' | 'auth' | 'service' | 'data' | 'hardware' | 'ai' | 'audit' | 'network';
  description: string;
  tech?: string[];
  securityBoundary?: string;
  responsibilities: string[];
  connections?: string[];
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  description: string;
  nodes: ArchitectureNode[];
}

export interface ProjectLifecycleStage {
  step: number;
  id: string;
  name: string;
  description: string;
  securityRole?: string;
  artifacts?: string[];
  validation?: string;
}

export interface ProjectCaseStudy {
  heroTagline: string;
  problemStatement: string;
  solutionOverview: string;
  keyArchitecturalPillars: {
    title: string;
    description: string;
    metricsOrConcepts: string[];
  }[];
  rolesAndWorkspaces?: {
    role: string;
    scope: string;
    permissions: string[];
    dashboardFocus: string;
  }[];
  rbacModel?: {
    hierarchy: string[];
    failClosedRule: string;
    principles: string[];
  };
  mfaHierarchy?: {
    level: string;
    policy: string;
    enforcement: string;
  }[];
  forensicEvidence?: {
    event: string;
    metadataCaptured: string[];
    securityObjective: string;
  }[];
  offlineResilience?: {
    step: string;
    action: string;
    reconciliation: string;
  }[];
  aiSignals?: {
    signal: string;
    type: string;
    purpose: string;
    disclaimer: string;
  }[];
  hardwarePipeline?: {
    component: string;
    specification: string;
    role: string;
  }[];
  wasteCategories?: {
    name: string;
    classes: string[];
    model: string;
  }[];
  lendingLedger?: {
    aspect: string;
    mechanism: string;
  }[];
  engineeringDecisions: {
    decision: string;
    context: string;
    tradeoff: string;
    outcome: string;
  }[];
  technicalChallenges: {
    challenge: string;
    solution: string;
  }[];
  stack: {
    category: string;
    technologies: string[];
  }[];
  lessonsLearned: string[];
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  name: string;
  title: string;
  tagline: string;
  priority: 1 | 2 | 3 | 4 | 5;
  isFlagship: boolean;
  status: ProjectStatus;
  category: ProjectCategory;
  domains: string[];
  summary: string;
  overview: string;
  technologies: string[];
  stats: {
    label: string;
    value: string;
    note?: string;
  }[];
  lifecycle?: ProjectLifecycleStage[];
  caseStudy?: ProjectCaseStudy;
}

export interface CapabilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  relatedProjectSlugs: string[];
  coreConcepts: string[];
}

export interface EngineeringNote {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  abstract: string;
  content: string;
  tags: string[];
  relatedProjectSlugs: string[];
}

export interface WorkExperience {
  company: string;
  role: string;
  location: string;
  period: string;
  mode: string;
  mentor?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface AthleticAward {
  id: string;
  tier: 'Tier 1: National' | 'Tier 2: State & Regional' | 'Tier 3: District' | 'Tier 4: Open & Community';
  title: string;
  level: string;
  award: string;
  sport: string;
  organizer: string;
  year: string;
  dates?: string;
  venue?: string;
  recipientContext?: string;
}

export interface ProfileData {
  name: string;
  positioning: string;
  heroHeadline: string;
  heroSupportingText: string;
  aboutText: string[];
  philosophySteps: {
    num: string;
    title: string;
    subtitle: string;
    description: string;
  }[];
  disciplines: {
    title: string;
    description: string;
    deliverables: string[];
  }[];
  experiences?: WorkExperience[];
  athleticAwards?: AthleticAward[];
  verifiedLinks: {
    github: string;
    linkedin: string;
    email: string;
    resumeUrl?: string;
  };
}
