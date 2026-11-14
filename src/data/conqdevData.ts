import heroStudioImg from '../assets/images/conqdev_hero_studio_1794564311099.jpg';
import caseQualityImg from '../assets/images/conqdev_case_quality_1794564311611.jpg';
import casePlatformImg from '../assets/images/conqdev_case_platform_1794564311508.jpg';

export type DisciplineId = 'quality' | 'reliability' | 'dx' | 'delivery';

export interface CapabilityPillar {
  id: DisciplineId;
  index: string;
  title: string;
  summary: string;
  practices: string[];
  outcomeMetric: string;
}

export interface CaseStudy {
  id: string;
  discipline: DisciplineId;
  disciplineLabel: string;
  title: string;
  clientContext: string;
  outcome: string;
  summary: string;
  architecture: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const CONQDEV_IMAGES = {
  heroStudio: heroStudioImg,
  caseQuality: caseQualityImg,
  casePlatform: casePlatformImg,
} as const;

export const GITHUB_LINKS = {
  org: 'https://github.com/ConqDev',
  repositories: 'https://github.com/ConqDev?tab=repositories',
  discussions: 'https://github.com/orgs/ConqDev/discussions',
} as const;

export const STUDIO_METRICS = [
  {
    value: '2',
    label: 'Founding Engineers',
    detail: 'Direct principal execution without account layers',
  },
  {
    value: '99.98%',
    label: 'Release Stability',
    detail: 'Across canary-gated production rollouts',
  },
  {
    value: '68%',
    label: 'Faster PR Validation',
    detail: 'Via deterministic test sharding & caching',
  },
  {
    value: '4',
    label: 'Core Disciplines',
    detail: 'Quality, reliability, DX, and delivery systems',
  },
] as const;

export const CAPABILITIES: CapabilityPillar[] = [
  {
    id: 'quality',
    index: '01',
    title: 'Quality Engineering',
    summary:
      'Test strategy, automation, validation pipelines, and confidence-building practices that reduce release risk and improve product quality.',
    practices: [
      'Deterministic end-to-end & API contract suites',
      'Ephemeral PR preview environments with seeded state',
      'Flake quarantine, mutation checks & release readiness gates',
    ],
    outcomeMetric: '68% reduction in pre-merge regression cycles',
  },
  {
    id: 'reliability',
    index: '02',
    title: 'Platform Reliability',
    summary:
      'Operational discipline, resilience patterns, observability, and safer deployment workflows that keep systems dependable under pressure.',
    practices: [
      'Structured OpenTelemetry tracing & actionable SLO alerting',
      'Progressive canary rollouts with automated rollback triggers',
      'Graceful degradation, circuit breakers & runbook automation',
    ],
    outcomeMetric: '99.98% production availability across client platforms',
  },
  {
    id: 'dx',
    index: '03',
    title: 'Developer Experience',
    summary:
      'Better workflows, cleaner tooling, reusable automation, and simpler interfaces that help teams focus on solving real problems.',
    practices: [
      'Unified local-to-CI CLI runners and zero-drift devcontainers',
      'Fast monorepo task graphs with remote build artifact caching',
      'Self-service scaffolding & unambiguous failure diagnostics',
    ],
    outcomeMetric: '42 minutes reclaimed per engineer each workday',
  },
  {
    id: 'delivery',
    index: '04',
    title: 'Delivery Systems',
    summary:
      'Automation, integration patterns, and platform thinking that support repeatable, scalable software delivery across teams and environments.',
    practices: [
      'Reusable GitHub Actions & GitOps environment promotion',
      'Signed artifact provenance & policy-as-code compliance checks',
      'Multi-environment parity from staging verification to production',
    ],
    outcomeMetric: '4x weekly release cadence with zero manual hotfixes',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'validation-mesh',
    discipline: 'quality',
    disciplineLabel: 'Quality Engineering',
    title: 'Deterministic Validation Mesh for Distributed Checkout APIs',
    clientContext: 'B2B Commerce Platform · 18 Engineers',
    outcome: '68% faster PR validation',
    summary:
      'Replaced brittle 55-minute end-to-end runs with layered contract verification, isolated ephemeral databases, and parallelized Playwright smoke gates.',
    architecture: [
      'Split monolithic test suite into fast schema contracts, deterministic service mocks, and 9-minute critical-path browser verification.',
      'Provisioned per-PR ephemeral preview stacks with seeded fixtures and automated teardown.',
      'Added automated flake detection that isolates non-deterministic specs before blocking merges.',
    ],
    stack: ['TypeScript', 'Playwright', 'OpenAPI Contracts', 'GitHub Actions'],
    image: caseQualityImg,
    imageAlt: 'Precision steel calibration blocks representing software validation integrity',
    featured: true,
  },
  {
    id: 'canary-control-plane',
    discipline: 'reliability',
    disciplineLabel: 'Platform Reliability',
    title: 'Progressive Rollout & Telemetry Guardrails',
    clientContext: 'Fintech Ledger Infrastructure · High-Throughput Core',
    outcome: '99.98% deployment stability',
    summary:
      'Engineered an observability-coupled release pipeline that promotes traffic in measured increments and halts automatically on p99 latency or error budget drift.',
    architecture: [
      'Unified structured logging, distributed traces, and golden-signal SLO thresholds under OpenTelemetry.',
      'Implemented automated 5% / 25% / 100% canary promotion tied directly to real-time error-budget burn.',
      'Authored concise incident runbooks and automated rollback hooks reducing MTTR under 4 minutes.',
    ],
    stack: ['Kubernetes', 'OpenTelemetry', 'Terraform', 'Prometheus'],
    image: casePlatformImg,
    imageAlt: 'Clean brushed aluminum server infrastructure modules',
  },
  {
    id: 'dx-cli-toolkit',
    discipline: 'dx',
    disciplineLabel: 'Developer Experience',
    title: 'Zero-Drift Monorepo Runner & Local Environment CLI',
    clientContext: 'Multi-Product SaaS Studio · 32 Repositories',
    outcome: '42 min saved per engineer daily',
    summary:
      'Consolidated fragmented setup scripts and undocumented build steps into a single typed CLI bridging local development and CI execution identically.',
    architecture: [
      'Designed an opinionated workspace task runner with content-hashed build and test caching.',
      'Eliminated "works on my machine" drift using reproducible container definitions and preflight diagnostics.',
      'Provided clear, human-readable error formatting when environment variables or schema migrations lag.',
    ],
    stack: ['Node.js', 'TypeScript', 'Docker', 'Turborepo'],
    image: heroStudioImg,
    imageAlt: 'Minimalist software engineering workstation displaying pipeline graphs',
  },
  {
    id: 'gitops-delivery-fabric',
    discipline: 'delivery',
    disciplineLabel: 'Delivery Systems',
    title: 'Repeatable Multi-Environment GitOps Promotion Pipeline',
    clientContext: 'Enterprise Logistics Platform · 4 Regional Clusters',
    outcome: '4x weekly release cadence',
    summary:
      'Built an auditable, single-source-of-truth delivery workflow where immutable container digests promote cleanly from validation through regional production.',
    architecture: [
      'Standardized reusable workflow templates across 14 microservices with strict semantic versioning and artifact signing.',
      'Enforced automated policy-as-code gates for secrets scanning, license compliance, and infrastructure diffs.',
      'Decoupled deployment windows from engineering merges using feature-flagged trunk-based delivery.',
    ],
    stack: ['GitHub Actions', 'ArgoCD', 'OPA', 'Go'],
    image: casePlatformImg,
    imageAlt: 'Symmetric infrastructure racks representing scalable delivery systems',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    title: 'Quality & Delivery Diagnostic',
    duration: '2 Weeks',
    description:
      'End-to-end audit of your test suite, CI bottlenecks, deployment failure modes, and concrete remediation blueprint.',
  },
  {
    title: 'Embedded Systems Sprint',
    duration: '6–10 Weeks',
    description:
      'Both founding engineers pair directly with your team to build validation pipelines, tooling, and observability in production.',
  },
  {
    title: 'Platform & DX Retainer',
    duration: 'Ongoing',
    description:
      'Continuous stewardship for release engineering, test reliability, and architectural reviews as your product scales.',
  },
] as const;
