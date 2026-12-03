import type { Resume } from '@/types/content'

// Russian translation of resume.en.ts (the owner's CV), entry for entry; keep all three languages
// in step.
export const resumeRu: Resume = {
  summary:
    'Backend Golang-инженер, 4+ года строю высоконагруженные торговые и платёжные системы в крипте и FinTech: институциональная торговля в Kraken (Kraken Prime), обработка платежей в Т-Банке, e-commerce в EPAM. Специализируюсь на low-latency hot path, надёжных распределённых транзакциях и оптимизации производительности. AI-first инженер: вывожу LLM-фичи в прод (RAG, разбор инцидентов на LLM) и веду ежедневную работу на AI-агентах для кода, ревью и тестирования, со своими инструментами на Claude Code и MCP.',
  experience: [
    {
      title: 'Backend-разработчик',
      organization: 'Kraken',
      context: 'Институциональная торговля / Kraken Prime',
      period: 'дек 2024 — окт 2026',
      dates: { from: '2024-12', to: '2026-10' },
      points: [
        'Участвовал в запуске Kraken Prime (06/2025): сделал сервис OTC-заявок на ~1,5 тыс. клиентских заявок в день',
        'Реализовал алгоритмы исполнения TWAP / VWAP: среднее проскальзывание меньше на ~12 bps',
        'Работал над smart order routing: исполнение по лучшей цене выросло с 78% до 91%',
        'Оптимизировал hot path котирования (sync.Pool, без рефлексии): -70% аллокаций, p99 22 → 9 мс',
        'Сделал pre-trade проверки риск-лимитов на Redis: ~3 тыс. проверок/с при p99 < 2 мс',
      ],
      sections: [
        {
          name: 'AI / LLM',
          points: [
            'Сделал на Go LLM-сервис с RAG (pgvector) по истории заявок и документации для ассистента OTC-деска: время ответа трейдера на типовые запросы клиентов -35%',
            'Добавил LLM-шаг в разбор инцидентов (автосводка логов и трейсов в алертах): MTTR Prime 40 → 25 мин',
            'Внедрил AI-ассистентов для кода (Cursor, Claude Code) с правилами под наш стек: PR, одобренные с первого раза, 55% → 70%',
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
      title: 'Backend-разработчик',
      organization: 'Т-Банк (Тинькофф)',
      context: 'Команда платежей',
      period: 'июн 2023 — ноя 2024',
      dates: { from: '2023-06', to: '2024-11' },
      points: [
        'Разрабатывал сервис маршрутизации входящих платежей СБП и T-Pay: ~4 тыс. RPS в пике, доступность 99,95%',
        'Перевёл межсчётные переводы на сагу с компенсациями: зависших переводов меньше на ~90%',
        'Сделал проверки лимитов с кешированием в Redis: -60% нагрузки на PostgreSQL, p99 120 → 35 мс',
        'Нашёл утечку горутин через pprof: память пода 1,8 ГБ → 300 МБ, OOM-рестарты ушли',
        'Сделал сервис ежедневной сверки с партнёрами (~2 млн операций в день): ручная проверка 3 ч → 15 мин',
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
      title: 'Backend-разработчик',
      organization: 'EPAM Systems',
      context: 'E-commerce платформа для европейского ритейлера',
      period: 'май 2022 — май 2023',
      dates: { from: '2022-05', to: '2023-05' },
      points: [
        'Участвовал в переносе модуля заказов с PHP-монолита на Go (~35 тыс. заказов в день): релизный цикл 2 недели → 2 дня',
        'Сделал gRPC API склада для 4 команд-потребителей: ~1,2 тыс. RPS в пике, p99 < 40 мс',
        'Реализовал идемпотентный Kafka-консьюмер (outbox + ключи дедупликации): дубли заказов 0,3% → 0',
        'Оптимизировал запросы каталога в PostgreSQL (составные индексы, keyset-пагинация): p95 620 → 180 мс',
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
      organization: 'Новосибирский государственный университет (НГУ)',
      period: '',
      points: [],
    },
  ],
  skills: [
    { name: 'Языки и библиотеки', items: ['Go (chi, pgx, errgroup, testify)', 'SQL', 'Protobuf'] },
    { name: 'API и протоколы', items: ['gRPC', 'REST', 'WebSocket', 'FIX'] },
    {
      name: 'Базы данных',
      items: ['PostgreSQL (индексы, партиционирование, тюнинг запросов)', 'Redis'],
    },
    {
      name: 'Очереди и паттерны',
      items: [
        'Kafka',
        'Transactional Outbox',
        'Saga',
        'Идемпотентность',
        'Circuit Breaker',
        'Ретраи с backoff',
      ],
    },
    {
      name: 'Инфраструктура',
      items: ['Docker', 'Kubernetes', 'AWS EKS', 'Helm', 'GitLab CI', 'golangci-lint'],
    },
    { name: 'Наблюдаемость и производительность', items: ['Prometheus', 'Grafana', 'pprof', 'k6'] },
    {
      name: 'Тестирование',
      items: ['testcontainers', 'property-based тесты (rapid)', 'интеграционные тесты'],
    },
    {
      name: 'Домен',
      items: [
        'OTC-торговля',
        'TWAP/VWAP',
        'smart order routing',
        'рыночные данные',
        'pre-trade риск',
        'платежи',
        'сверка',
      ],
    },
    {
      name: 'AI',
      items: [
        'Интеграция LLM',
        'RAG',
        'pgvector',
        'ML-инференс через gRPC',
        'Claude Code',
        'Cursor',
        'MCP',
        'свои агенты и скиллы',
      ],
    },
  ],
  languages: ['Русский (родной)', 'Английский (C1)'],
}
