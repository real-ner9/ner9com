import type { Resume } from '@/types/content'

// The owner's CV (Backend Golang Engineer · AI-first), word for word: About, experience,
// education, skills and languages. Mirrors resume.ru.ts and resume.uk.ts entry for entry; keep all
// three in step.
export const resumeEn: Resume = {
  summary:
    'Backend Golang Engineer with 4+ years of experience building high-load trading and payment systems in crypto and FinTech: institutional trading at Kraken (Kraken Prime), payment processing at T-Bank, e-commerce at EPAM. Focused on low-latency hot paths, reliable distributed transactions and performance optimization. AI-first engineer: ship LLM features to production (RAG, LLM-powered incident triage) and run my daily workflow on AI agents for coding, review and testing, with custom tooling on Claude Code and MCP.',
  experience: [
    {
      title: 'Backend Developer',
      organization: 'Kraken',
      context: 'Institutional Trading / Kraken Prime',
      period: 'Dec 2024 – Oct 2026',
      dates: { from: '2024-12', to: '2026-10' },
      points: [
        'Took part in the Kraken Prime launch (06/2025): built the OTC order service handling ~1.5k client orders/day',
        'Implemented TWAP / VWAP execution algorithms, cutting average slippage by ~12 bps',
        'Contributed to smart order routing, raising best-price execution from 78% to 91%',
        'Optimized the quoting hot path (sync.Pool, no reflection): -70% allocations, p99 22 → 9 ms',
        'Built pre-trade risk limit checks on Redis: ~3k checks/sec at p99 < 2 ms',
      ],
      sections: [
        {
          name: 'AI / LLM',
          points: [
            'Built a Go LLM service with RAG (pgvector) over order history and docs for the OTC desk assistant: trader response time on typical client requests -35%',
            'Added an LLM step to incident triage (auto-summary of logs and traces in alerts): Prime MTTR 40 → 25 min',
            'Rolled out AI coding assistants (Cursor, Claude Code) with stack-specific rules: first-pass PR approval 55% → 70%',
          ],
        },
      ],
      stack: [
        'Go',
        'FIX',
        'WebSocket',
        'gRPC',
        'PostgreSQL',
        'pgvector',
        'Redis',
        'Kafka',
        'Kubernetes',
        'Prometheus',
        'Grafana',
        'LLM APIs',
        'k6',
      ],
    },
    {
      title: 'Backend Developer',
      organization: 'T-Bank (Tinkoff)',
      context: 'Payments Team',
      period: 'Jun 2023 – Nov 2024',
      dates: { from: '2023-06', to: '2024-11' },
      points: [
        'Developed the incoming payment routing service for SBP and T-Pay: ~4k RPS peak, 99.95% availability',
        'Moved inter-account transfers to a saga with compensations, reducing stuck transfers by ~90%',
        'Implemented limit checks with Redis caching: -60% PostgreSQL load, p99 120 → 35 ms',
        'Found a goroutine leak with pprof: pod memory 1.8 GB → 300 MB, OOM restarts eliminated',
        'Built a daily partner reconciliation service (~2M operations/day), manual review 3 h → 15 min',
      ],
      stack: [
        'Go',
        'gRPC',
        'REST',
        'PostgreSQL',
        'Redis',
        'Kafka',
        'Kubernetes',
        'Prometheus',
        'Grafana',
        'pprof',
      ],
    },
    {
      title: 'Backend Developer',
      organization: 'EPAM Systems',
      context: 'E-commerce Platform for a European Retail Client',
      period: 'May 2022 – May 2023',
      dates: { from: '2022-05', to: '2023-05' },
      points: [
        'Helped move the orders module from a PHP monolith to Go (~35k orders/day), release cycle 2 weeks → 2 days',
        'Built the inventory gRPC API used by 4 client teams: ~1.2k RPS peak, p99 < 40 ms',
        'Implemented an idempotent Kafka consumer (outbox + dedup keys): duplicate orders 0.3% → 0',
        'Optimized catalog queries in PostgreSQL (composite indexes, keyset pagination): p95 620 → 180 ms',
      ],
      stack: [
        'Go',
        'chi',
        'pgx',
        'gRPC',
        'PostgreSQL',
        'Kafka',
        'Docker',
        'AWS EKS',
        'Helm',
        'GitLab CI',
        'testcontainers',
      ],
    },
  ],
  education: [
    {
      title: 'Bachelor of Computer Science',
      organization: 'Novosibirsk State University (NSU)',
      period: '',
      points: [],
    },
  ],
  skills: [
    {
      name: 'Languages & Libraries',
      items: ['Go (chi, pgx, errgroup, testify)', 'SQL', 'Protobuf'],
    },
    { name: 'APIs & Protocols', items: ['gRPC', 'REST', 'WebSocket', 'FIX'] },
    {
      name: 'Databases',
      items: ['PostgreSQL (indexing, partitioning, query tuning)', 'Redis'],
    },
    {
      name: 'Messaging & Patterns',
      items: [
        'Kafka',
        'Transactional Outbox',
        'Saga',
        'Idempotency',
        'Circuit Breaker',
        'Retries with Backoff',
      ],
    },
    {
      name: 'Infrastructure',
      items: ['Docker', 'Kubernetes', 'AWS EKS', 'Helm', 'GitLab CI', 'golangci-lint'],
    },
    { name: 'Observability & Performance', items: ['Prometheus', 'Grafana', 'pprof', 'k6'] },
    {
      name: 'Testing',
      items: ['testcontainers', 'property-based testing (rapid)', 'integration testing'],
    },
    {
      name: 'Domain',
      items: [
        'OTC trading',
        'TWAP/VWAP',
        'smart order routing',
        'market data',
        'pre-trade risk',
        'payments',
        'reconciliation',
      ],
    },
    {
      name: 'AI',
      items: [
        'LLM integration',
        'RAG',
        'pgvector',
        'ML inference via gRPC',
        'Claude Code',
        'Cursor',
        'MCP',
        'custom agents & skills',
      ],
    },
  ],
  languages: ['Russian (native)', 'English (C1)'],
}
