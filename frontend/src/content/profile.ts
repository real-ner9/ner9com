import type { Locale } from '@/i18n'
import type { Profile } from '@/types/content'

// Language-independent part; the per-language fields are filled in at the bottom. All copy comes
// from the owner's CV (headline and About); the phone, the channel and Instagram were given by the
// owner.
const base = {
  name: 'NER9',
  role: 'Backend Golang Engineer · AI-first',
  // The CV's core stack.
  stack: [
    'Go',
    'gRPC',
    'PostgreSQL',
    'Redis',
    'Kafka',
    'Kubernetes',
    'WebSocket',
    'FIX',
    'Prometheus',
    'Grafana',
    'pprof',
    'RAG',
    'pgvector',
    'MCP',
    'Claude Code',
  ],
  // The beat drops at 29.2 s; start a few seconds before it.
  introTrack: { album: 'Chief Keef - Finally Rich', title: "Hate Bein' Sober", startAt: 24 },
  contacts: (labels: { phone: string; channel: string }) => [
    {
      label: 'Email',
      href: 'mailto:cavacashin@gmail.com',
      value: 'cavacashin@gmail.com',
    },
    { label: labels.phone, href: 'tel:+66910395394', value: '+66 91 039 5394' },
    { label: 'Telegram', href: 'https://t.me/real_ner9', value: '@real_ner9' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/savva-go-ai/',
      value: 'in/savva-go-ai',
    },
    { label: 'GitHub', href: 'https://github.com/real-ner9', value: 'real-ner9' },
    { label: 'Instagram', href: 'https://www.instagram.com/real_ner9/', value: '@real_ner9' },
    { label: labels.channel, href: 'https://t.me/ner9s', value: '@ner9s' },
  ],
}

export const profile: Record<Locale, Profile> = {
  ru: {
    ...base,
    fullName: 'Савва Кашин',
    summary:
      'Backend Golang-инженер, 4+ года строю высоконагруженные торговые и платёжные системы в крипте и FinTech: институциональная торговля в Kraken (Kraken Prime), обработка платежей в Т-Банке, e-commerce в EPAM.',
    location: 'Бангкок, Таиланд (GMT+7)',
    contacts: base.contacts({ phone: 'Телефон', channel: 'Telegram-канал' }),
  },
  uk: {
    ...base,
    fullName: 'Савва Кашин',
    summary:
      'Backend Golang-інженер, 4+ роки будую високонавантажені торгові та платіжні системи в крипті й FinTech: інституційна торгівля в Kraken (Kraken Prime), обробка платежів у Т-Банку, e-commerce в EPAM.',
    location: 'Бангкок, Таїланд (GMT+7)',
    contacts: base.contacts({ phone: 'Телефон', channel: 'Telegram-канал' }),
  },
  en: {
    ...base,
    fullName: 'Savva Kashin',
    summary:
      'Backend Golang Engineer with 4+ years of experience building high-load trading and payment systems in crypto and FinTech: institutional trading at Kraken (Kraken Prime), payment processing at T-Bank, e-commerce at EPAM.',
    location: 'Bangkok, Thailand (GMT+7)',
    contacts: base.contacts({ phone: 'Phone', channel: 'Telegram channel' }),
  },
}
