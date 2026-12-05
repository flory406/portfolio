import type { Localized } from '@/i18n/dictionary'

export interface StackItem {
  name: string
  note: Localized
}

export interface StackGroup {
  id: string
  index: string
  title: Localized
  items: StackItem[]
}

export const stackGroups: StackGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: { en: 'Languages', ua: 'Мови' },
    items: [
      { name: 'TypeScript', note: { en: 'Strict mode, no any', ua: 'Strict-режим, без any' } },
      { name: 'JavaScript', note: { en: 'ES2023, modules, async/await', ua: 'ES2023, модулі, async/await' } },
      { name: 'HTML5', note: { en: 'Semantic, accessible markup', ua: 'Семантична, доступна розмітка' } },
      { name: 'CSS3', note: { en: 'Grid, flex, custom properties', ua: 'Grid, flex, CSS-змінні' } },
      { name: 'SQL', note: { en: 'Queries, joins, schema design', ua: 'Запити, join-и, проєктування схем' } },
      { name: 'Python', note: { en: 'Where I started in 2025', ua: 'З нього я почав у 2025' } },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: { en: 'Frontend', ua: 'Фронтенд' },
    items: [
      { name: 'React 19', note: { en: 'Hooks, context, composition', ua: 'Хуки, контекст, композиція' } },
      { name: 'React Router', note: { en: 'Nested & dynamic routes', ua: 'Вкладені та динамічні маршрути' } },
      { name: 'Tailwind CSS', note: { en: 'Utility-first design systems', ua: 'Utility-first дизайн-системи' } },
      { name: 'shadcn/ui', note: { en: 'Accessible primitives', ua: 'Доступні примітиви' } },
      { name: 'Framer Motion', note: { en: 'Scroll & layout animation', ua: 'Анімації скролу та layout' } },
      { name: 'Bootstrap 5', note: { en: 'Rapid responsive layouts', ua: 'Швидкі адаптивні макети' } },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: { en: 'Backend & data', ua: 'Бекенд і дані' },
    items: [
      { name: 'Firebase', note: { en: 'Auth, Firestore, Hosting', ua: 'Auth, Firestore, Hosting' } },
      { name: 'REST APIs', note: { en: 'fetch, error states, loading', ua: 'fetch, помилки, стани завантаження' } },
      { name: 'SQLite', note: { en: 'Local persistence', ua: 'Локальне зберігання' } },
      { name: 'localStorage', note: { en: 'Typed client-side state', ua: 'Типізований клієнтський стан' } },
      { name: 'AWS basics', note: { en: 'Cloud Foundations certified', ua: 'Сертифікат Cloud Foundations' } },
    ],
  },
  {
    id: 'tooling',
    index: '04',
    title: { en: 'Tooling & practice', ua: 'Інструменти та практики' },
    items: [
      { name: 'Git & GitHub', note: { en: 'Branches, PRs, clean history', ua: 'Гілки, PR, чиста історія' } },
      { name: 'Vite', note: { en: 'Fast builds & dev server', ua: 'Швидкі збірки та dev-сервер' } },
      { name: 'Vercel', note: { en: 'CI/CD from GitHub', ua: 'CI/CD з GitHub' } },
      { name: 'ESLint / oxlint', note: { en: 'Linting in every repo', ua: 'Лінтинг у кожному репо' } },
      { name: 'Vitest', note: { en: 'Unit tests', ua: 'Юніт-тести' } },
      { name: 'Claude Code', note: { en: 'AI-assisted engineering', ua: 'Розробка з AI-асистентом' } },
    ],
  },
  {
    id: 'principles',
    index: '05',
    title: { en: 'Principles', ua: 'Принципи' },
    items: [
      { name: 'Component architecture', note: { en: 'Small, reusable, typed', ua: 'Малі, перевикористовувані, типізовані' } },
      { name: 'MVC', note: { en: 'Separation of concerns', ua: 'Розділення відповідальностей' } },
      { name: 'Mobile-first', note: { en: 'Responsive from 320px', ua: 'Адаптивність від 320px' } },
      { name: 'i18n', note: { en: 'UA / EN in every project', ua: 'UA / EN у кожному проєкті' } },
      { name: 'Security mindset', note: { en: 'From my cybersecurity studies', ua: 'З навчання на кібербезпеці' } },
    ],
  },
]

export const marqueeItems: string[] = [
  'React',
  'TypeScript',
  'Firebase',
  'SQL',
  'Tailwind',
  'Framer Motion',
  'Vite',
  'Vercel',
  'Git',
  'Python',
]
