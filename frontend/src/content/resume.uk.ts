import type { Resume } from '@/types/content'

// Ukrainian translation of resume.en.ts (the owner's CV), entry for entry; keep all three
// languages in step.
export const resumeUk: Resume = {
  summary:
    'Backend Golang-інженер, 4+ роки будую високонавантажені торгові та платіжні системи в крипті й FinTech: інституційна торгівля в Kraken (Kraken Prime), обробка платежів у Т-Банку, e-commerce в EPAM. Спеціалізуюся на low-latency hot path, надійних розподілених транзакціях і оптимізації продуктивності. AI-first інженер: виводжу LLM-фічі в прод (RAG, розбір інцидентів на LLM) і веду щоденну роботу на AI-агентах для коду, рев’ю та тестування, з власними інструментами на Claude Code і MCP.',
  experience: [
    {
      title: 'Backend-розробник',
      organization: 'Kraken',
      context: 'Інституційна торгівля / Kraken Prime',
      period: 'гру 2024 — жов 2026',
      dates: { from: '2024-12', to: '2026-10' },
      points: [
        'Брав участь у запуску Kraken Prime (06/2025): зробив сервіс OTC-заявок на ~1,5 тис. клієнтських заявок на день',
        'Реалізував алгоритми виконання TWAP / VWAP: середнє прослизання менше на ~12 bps',
        'Працював над smart order routing: виконання за найкращою ціною зросло з 78% до 91%',
        'Оптимізував hot path котирування (sync.Pool, без рефлексії): -70% алокацій, p99 22 → 9 мс',
        'Зробив pre-trade перевірки ризик-лімітів на Redis: ~3 тис. перевірок/с при p99 < 2 мс',
      ],
      sections: [
        {
          name: 'AI / LLM',
          points: [
            'Зробив на Go LLM-сервіс з RAG (pgvector) по історії заявок і документації для асистента OTC-деску: час відповіді трейдера на типові запити клієнтів -35%',
            'Додав LLM-крок у розбір інцидентів (автозведення логів і трейсів в алертах): MTTR Prime 40 → 25 хв',
            'Впровадив AI-асистентів для коду (Cursor, Claude Code) з правилами під наш стек: PR, схвалені з першого разу, 55% → 70%',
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
      title: 'Backend-розробник',
      organization: 'Т-Банк (Тінькофф)',
      context: 'Команда платежів',
      period: 'чер 2023 — лис 2024',
      dates: { from: '2023-06', to: '2024-11' },
      points: [
        'Розробляв сервіс маршрутизації вхідних платежів СБП і T-Pay: ~4 тис. RPS у піку, доступність 99,95%',
        'Переніс міжрахункові перекази на сагу з компенсаціями: завислих переказів менше на ~90%',
        'Зробив перевірки лімітів з кешуванням у Redis: -60% навантаження на PostgreSQL, p99 120 → 35 мс',
        'Знайшов витік горутин через pprof: пам’ять пода 1,8 ГБ → 300 МБ, OOM-рестарти зникли',
        'Зробив сервіс щоденної звірки з партнерами (~2 млн операцій на день): ручна перевірка 3 год → 15 хв',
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
      title: 'Backend-розробник',
      organization: 'EPAM Systems',
      context: 'E-commerce платформа для європейського ритейлера',
      period: 'тра 2022 — тра 2023',
      dates: { from: '2022-05', to: '2023-05' },
      points: [
        'Брав участь у перенесенні модуля замовлень з PHP-моноліту на Go (~35 тис. замовлень на день): релізний цикл 2 тижні → 2 дні',
        'Зробив gRPC API складу для 4 команд-споживачів: ~1,2 тис. RPS у піку, p99 < 40 мс',
        'Реалізував ідемпотентний Kafka-консьюмер (outbox + ключі дедуплікації): дублі замовлень 0,3% → 0',
        'Оптимізував запити каталогу в PostgreSQL (складені індекси, keyset-пагінація): p95 620 → 180 мс',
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
      title: 'Бакалавр, Computer Science',
      organization: 'Новосибірський державний університет (НДУ)',
      period: '',
      points: [],
    },
  ],
  skills: [
    { name: 'Мови та бібліотеки', items: ['Go (chi, pgx, errgroup, testify)', 'SQL', 'Protobuf'] },
    { name: 'API та протоколи', items: ['gRPC', 'REST', 'WebSocket', 'FIX'] },
    {
      name: 'Бази даних',
      items: ['PostgreSQL (індекси, партиціонування, тюнінг запитів)', 'Redis'],
    },
    {
      name: 'Черги та патерни',
      items: [
        'Kafka',
        'Transactional Outbox',
        'Saga',
        'Ідемпотентність',
        'Circuit Breaker',
        'Ретраї з backoff',
      ],
    },
    {
      name: 'Інфраструктура',
      items: ['Docker', 'Kubernetes', 'AWS EKS', 'Helm', 'GitLab CI', 'golangci-lint'],
    },
    { name: 'Спостережуваність і продуктивність', items: ['Prometheus', 'Grafana', 'pprof', 'k6'] },
    {
      name: 'Тестування',
      items: ['testcontainers', 'property-based тести (rapid)', 'інтеграційні тести'],
    },
    {
      name: 'Домен',
      items: [
        'OTC-торгівля',
        'TWAP/VWAP',
        'smart order routing',
        'ринкові дані',
        'pre-trade ризик',
        'платежі',
        'звірка',
      ],
    },
    {
      name: 'AI',
      items: [
        'Інтеграція LLM',
        'RAG',
        'pgvector',
        'ML-інференс через gRPC',
        'Claude Code',
        'Cursor',
        'MCP',
        'власні агенти та скіли',
      ],
    },
  ],
  languages: ['Російська (рідна)', 'Англійська (C1)'],
}
