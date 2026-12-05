import type { Lang, Localized } from '@/i18n/dictionary'

export interface PathItem {
  period: Localized
  title: Localized
  place: Localized
  note: Localized
}

export const educationPath: PathItem[] = [
  {
    period: { en: '2024 — present', ua: '2024 — дотепер' },
    title: { en: 'B.Sc. Cybersecurity', ua: 'Бакалаврат, Кібербезпека' },
    place: { en: 'Lviv Polytechnic National University', ua: 'НУ «Львівська Політехніка»' },
    note: {
      en: 'Networks, cryptography and secure systems — the security mindset behind my frontend work.',
      ua: 'Мережі, криптографія та захищені системи — безпекове мислення, яке я переношу у фронтенд.',
    },
  },
  {
    period: { en: 'Apr — Oct 2026', ua: 'Квіт — Жовт 2026' },
    title: { en: 'Front-end Advanced (6 months)', ua: 'Front-end Advanced (6 місяців)' },
    place: { en: 'IT STEP Computer Academy', ua: 'Комп’ютерна Академія IT STEP' },
    note: {
      en: 'Diploma with honours: JavaScript Advanced — 12/12, Angular & React — 12/12.',
      ua: 'Диплом: JavaScript Advanced — 12/12, Angular і React — 12/12.',
    },
  },
  {
    period: { en: '2025', ua: '2025' },
    title: { en: 'Self-taught start: Python', ua: 'Самостійний старт: Python' },
    place: { en: 'Pygame, OOP, SQLite', ua: 'Pygame, ООП, SQLite' },
    note: {
      en: 'First games — Snake and a platformer — and the habit of coding 2–4 hours a day.',
      ua: 'Перші ігри — «Змійка» і платформер — та звичка кодити 2–4 години щодня.',
    },
  },
]

export interface Certificate {
  id: string
  title: Localized
  issuer: Localized
  date: Localized
  hours?: number
  /** PDF per language — falls back to `en` */
  file: Partial<Record<Lang, string>> & { en: string }
  preview: Partial<Record<Lang, string>> & { en: string }
  verifyUrl?: string
  tag: string
}

const C = '/certificates'

export const certificates: Certificate[] = [
  {
    id: 'itstep',
    title: { en: 'Front-end Advanced — Diploma', ua: 'Front-end Advanced — Диплом' },
    issuer: { en: 'IT STEP Computer Academy', ua: 'Комп’ютерна Академія IT STEP' },
    date: { en: 'Apr 2 — Oct 2, 2026', ua: '02.04 — 02.10.2026' },
    file: { en: `${C}/itstep-frontend-advanced-en.pdf`, ua: `${C}/itstep-frontend-advanced-ua.pdf` },
    preview: {
      en: `${C}/previews/itstep-frontend-advanced-en.jpg`,
      ua: `${C}/previews/itstep-frontend-advanced-ua.jpg`,
    },
    tag: 'Frontend',
  },
  {
    id: 'aws',
    title: { en: 'AWS Academy Cloud Foundations', ua: 'AWS Academy Cloud Foundations' },
    issuer: { en: 'Amazon Web Services Academy', ua: 'Amazon Web Services Academy' },
    date: { en: 'Apr 10, 2026', ua: '10.04.2026' },
    hours: 20,
    file: { en: `${C}/aws-cloud-foundations.pdf` },
    preview: { en: `${C}/previews/aws-cloud-foundations.jpg` },
    verifyUrl: 'https://www.credly.com/go/BJ9cbqK2',
    tag: 'Cloud',
  },
  {
    id: 'cs50-cyber',
    title: { en: 'CS50: Introduction to Cybersecurity', ua: 'CS50: Вступ до кібербезпеки' },
    issuer: { en: 'Prometheus', ua: 'Prometheus' },
    date: { en: 'Sep 2, 2025', ua: '02.09.2025' },
    hours: 30,
    file: { en: `${C}/prometheus-cs50-cybersecurity.pdf` },
    preview: { en: `${C}/previews/prometheus-cs50-cybersecurity.jpg` },
    verifyUrl: 'https://certs.prometheus.org.ua/cert/fa214b383be74c9eb4b012e1e96777ba',
    tag: 'Security',
  },
  {
    id: 'claude-code-101',
    title: { en: 'Claude Code 101', ua: 'Claude Code 101' },
    issuer: { en: 'Claude Academy · Anthropic', ua: 'Claude Academy · Anthropic' },
    date: { en: 'Nov 14, 2026', ua: '14.11.2026' },
    file: { en: `${C}/claude-code-101.pdf` },
    preview: { en: `${C}/previews/claude-code-101.jpg` },
    verifyUrl: 'https://academy.claude.com/verify/ca5ee2dced064a2ad3c74bc016027928',
    tag: 'AI tooling',
  },
  {
    id: 'claude-code-in-action',
    title: { en: 'Claude Code in Action', ua: 'Claude Code in Action' },
    issuer: { en: 'Claude Academy · Anthropic', ua: 'Claude Academy · Anthropic' },
    date: { en: 'Nov 20, 2026', ua: '20.11.2026' },
    file: { en: `${C}/claude-code-in-action.pdf` },
    preview: { en: `${C}/previews/claude-code-in-action.jpg` },
    verifyUrl: 'https://academy.claude.com/verify/6a8069407383d4fffc1b65aff7137baf',
    tag: 'AI tooling',
  },
  {
    id: 'claude-platform-101',
    title: { en: 'Claude Platform 101', ua: 'Claude Platform 101' },
    issuer: { en: 'Claude Academy · Anthropic', ua: 'Claude Academy · Anthropic' },
    date: { en: 'Nov 30, 2026', ua: '30.11.2026' },
    file: { en: `${C}/claude-platform-101.pdf` },
    preview: { en: `${C}/previews/claude-platform-101.jpg` },
    verifyUrl: 'https://academy.claude.com/verify/331f1a303a157d83a0b15499e34665c0',
    tag: 'AI tooling',
  },
]
