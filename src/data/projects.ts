import type { Localized } from '@/i18n/dictionary'

export type ProjectEra = 'web-2026' | 'python-2025'

export interface Project {
  id: string
  index: string
  title: string
  era: ProjectEra
  year: number
  /** One short line shown in the list row */
  kind: Localized
  summary: Localized
  description: Localized
  features: Localized<string[]>
  stack: string[]
  repo: string
  live?: string
  /** Path inside /public, or undefined when a generated cover is used */
  image?: string
  cover: 'image' | 'snake' | 'platformer'
}

const GH = 'https://github.com/flory406'

export const projects: Project[] = [
  {
    id: 'pomodoro-timer',
    index: '01',
    title: 'Pomodoro Timer',
    era: 'web-2026',
    year: 2026,
    kind: { en: 'Productivity app', ua: 'Застосунок продуктивності' },
    summary: {
      en: 'Focus sessions, tasks and statistics — fully typed with React 19 + TypeScript.',
      ua: 'Фокус-сесії, задачі та статистика — повністю типізовано на React 19 + TypeScript.',
    },
    description: {
      en: 'A multi-page productivity app for planning focused work sessions, breaks and tasks. Timer state survives a page refresh, statistics are aggregated by week and month, and the whole interface is bilingual with light and dark themes. Built with strict TypeScript across props, hooks and context.',
      ua: 'Багатосторінковий застосунок для планування фокус-сесій, перерв і задач. Стан таймера зберігається після перезавантаження сторінки, статистика агрегується за тиждень і місяць, а інтерфейс — двомовний зі світлою та темною темами. Сувора типізація TypeScript у пропсах, хуках і контексті.',
    },
    features: {
      en: [
        'Work, short-break and long-break phases with automatic transitions',
        'Tasks with search, filters, details page (/tasks/:id) and current-task picker',
        'Weekly and monthly stats, daily time chart and top tasks',
        'Settings, tasks, sessions and timer state persisted in localStorage',
        'UA / EN interface, light and dark themes, custom 404 page',
      ],
      ua: [
        'Фази роботи, короткої та довгої перерви з автоматичним переходом',
        'Задачі з пошуком, фільтрами, сторінкою деталей (/tasks/:id) і вибором поточної задачі',
        'Статистика за тиждень і місяць, графік часу за день і топ задач',
        'Налаштування, задачі, сесії та стан таймера зберігаються в localStorage',
        'Інтерфейс UA / EN, світла й темна теми, власна сторінка 404',
      ],
    },
    stack: ['React 19', 'TypeScript', 'React Router', 'Context API', 'Bootstrap 5', 'Vite', 'Vitest', 'Vercel'],
    repo: `${GH}/pomodoro-timer`,
    live: 'https://pomodoro-timer-flory1.vercel.app',
    image: '/projects/pomodoro.jpg',
    cover: 'image',
  },
  {
    id: 'my-ai-integration-website',
    index: '02',
    title: 'FlorySite — AI Landing',
    era: 'web-2026',
    year: 2026,
    kind: { en: 'Marketing site / SPA', ua: 'Маркетинговий сайт / SPA' },
    summary: {
      en: 'A dark, animated 7-route marketing site for a fictional AI analytics product.',
      ua: 'Темний анімований маркетинговий сайт на 7 сторінок для вигаданого AI-продукту.',
    },
    description: {
      en: 'A single-page application that ships as a full multi-page marketing site: home, features, about, pricing, blog, post and contact. The home page has a full-screen AI illustration that "sets behind the horizon" as you scroll, driven by Framer Motion scroll transforms. All colours, fonts and spacing live in one token file for fast re-skinning.',
      ua: 'Односторінковий застосунок, що працює як повноцінний багатосторінковий сайт: головна, можливості, про нас, ціни, блог, стаття та контакти. На головній — повноекранна AI-ілюстрація, яка «заходить за горизонт» під час скролу завдяки scroll-трансформаціям Framer Motion. Уся палітра, шрифти та відступи — в одному файлі токенів для швидкого ребрендингу.',
    },
    features: {
      en: [
        '7 routes with React Router, instant EN / UA switching saved in localStorage',
        'Scroll-driven "sunset" background with useScroll + useTransform',
        'Scroll-reveal sections, infinite logo marquee, glassmorphism dashboard mock',
        'Generated SVG blog covers and sparkline charts',
        'Pricing toggle, FAQ accordion and a validated contact form',
      ],
      ua: [
        '7 маршрутів на React Router, миттєве перемикання EN / UA зі збереженням у localStorage',
        'Фон «захід сонця», керований скролом через useScroll + useTransform',
        'Поява секцій під час скролу, нескінченний маркі логотипів, glassmorphism-дашборд',
        'Згенеровані SVG-обкладинки для блогу та sparkline-графіки',
        'Перемикач тарифів, FAQ-акордеон і контактна форма з валідацією',
      ],
    },
    stack: ['React 19', 'Vite', 'React Router', 'Framer Motion', 'CSS Variables', 'oxlint', 'Vercel'],
    repo: `${GH}/my-ai-integration-website`,
    live: 'https://my-ai-integraion-website.vercel.app',
    image: '/projects/ai-site.jpg',
    cover: 'image',
  },
  {
    id: 'woodwork-project',
    index: '03',
    title: 'Woodcraft Studio',
    era: 'web-2026',
    year: 2026,
    kind: { en: 'Commercial landing page', ua: 'Комерційний лендинг' },
    summary: {
      en: 'A conversion-focused landing page for a woodworking studio.',
      ua: 'Лендинг для столярної майстерні, орієнтований на конверсію.',
    },
    description: {
      en: 'A responsive single-page site for a woodworking studio that presents the company history, transparent pricing and a portfolio of finished work. Built from reusable React components with mobile-first styling, optimised media and continuous deployment to Vercel from the production branch.',
      ua: 'Адаптивний односторінковий сайт для столярної майстерні: історія компанії, прозорі ціни та портфоліо виконаних робіт. Побудований із перевикористовуваних React-компонентів, mobile-first стилі, оптимізовані медіа та безперервний деплой на Vercel із production-гілки.',
    },
    features: {
      en: [
        'Interactive company history timeline',
        'Service pricing cards and an FAQ accordion',
        'Portfolio gallery with high-quality imagery and video',
        'Smooth-scroll navigation with a mobile hamburger menu',
        'CI/CD: GitHub production branch → Vercel',
      ],
      ua: [
        'Інтерактивна таймлайн-історія компанії',
        'Картки з цінами на послуги та FAQ-акордеон',
        'Галерея портфоліо з якісними фото та відео',
        'Плавна навігація та бургер-меню на мобільних',
        'CI/CD: production-гілка GitHub → Vercel',
      ],
    },
    stack: ['React 19', 'JavaScript', 'Bootstrap 5', 'Custom CSS', 'Vite', 'Vercel'],
    repo: `${GH}/woodwork-project`,
    live: 'https://woodwork-project-weld.vercel.app',
    image: '/projects/woodwork.jpg',
    cover: 'image',
  },
  {
    id: 'weatherApp',
    index: '04',
    title: 'Weather App',
    era: 'web-2026',
    year: 2026,
    kind: { en: 'Vanilla JS · MVC', ua: 'Vanilla JS · MVC' },
    summary: {
      en: 'Real-time weather with a strict MVC architecture and a glassmorphism UI.',
      ua: 'Погода в реальному часі на суворій MVC-архітектурі з glassmorphism-інтерфейсом.',
    },
    description: {
      en: 'My first real web project: a framework-free SPA built on the Model-View-Controller pattern. The model talks to the OpenWeatherMap REST API with async/await and error handling, the view owns the DOM, and the controller wires user actions to data — no framework, just ES modules.',
      ua: 'Мій перший справжній вебпроєкт: SPA без фреймворків на патерні Model-View-Controller. Модель працює з REST API OpenWeatherMap через async/await з обробкою помилок, view відповідає за DOM, а контролер поєднує дії користувача з даними — лише ES-модулі.',
    },
    features: {
      en: [
        'Current temperature, "feels like", conditions and dynamic icons',
        'Sunrise, sunset and total daylight duration',
        'Tabbed 6-hour and 5-day forecasts',
        'Quick-access widget for Lviv, Kyiv, Odesa and Kryvyi Rih',
        'Graceful errors for unknown cities and network failures',
      ],
      ua: [
        'Поточна температура, «відчувається як», умови та динамічні іконки',
        'Схід, захід сонця і тривалість світлового дня',
        'Прогноз на 6 годин і на 5 днів у вкладках',
        'Віджет швидкого доступу: Львів, Київ, Одеса, Кривий Ріг',
        'Коректні повідомлення про невідоме місто чи збій мережі',
      ],
    },
    stack: ['JavaScript (ES6+)', 'ES Modules', 'MVC', 'REST API', 'OpenWeatherMap', 'Bootstrap 5', 'CSS3', 'GitHub Pages'],
    repo: `${GH}/weatherApp`,
    live: 'https://flory406.github.io/weatherApp/weatherApp/',
    image: '/projects/weather.jpg',
    cover: 'image',
  },
  {
    id: 'platformer',
    index: '05',
    title: 'Platformer',
    era: 'python-2025',
    year: 2025,
    kind: { en: 'Python · Pygame · SQLite', ua: 'Python · Pygame · SQLite' },
    summary: {
      en: 'My first own platformer — physics, a jetpack and a high-score table in SQLite.',
      ua: 'Мій перший власний платформер — фізика, джетпак і таблиця рекордів у SQLite.',
    },
    description: {
      en: 'Written in 2025 at the very start of my learning, then rewritten with OOP and a cleaner architecture. It has gravity, a double jump, a fuel-based jetpack, a dash and one-way platforms. The best score is stored in a local SQLite database — my first contact with SQL.',
      ua: 'Написаний у 2025 році на самому початку навчання, а згодом переписаний з ООП і чистішою архітектурою. Є гравітація, подвійний стрибок, джетпак із паливом, ривок і платформи, крізь які можна стрибати знизу. Найкращий результат зберігається в локальній базі SQLite — моє перше знайомство з SQL.',
    },
    features: {
      en: [
        'Realistic gravity, double jump and dash (Z)',
        'Jetpack with a fuel system (↑) and slow walk (Shift)',
        'Coins, score counter and sound effects',
        'One-way platforms you can jump through from below',
        'Best score persisted in SQLite (sqlite3)',
      ],
      ua: [
        'Реалістична гравітація, подвійний стрибок і ривок (Z)',
        'Джетпак із системою палива (↑) і повільна хода (Shift)',
        'Монетки, лічильник очок і звукові ефекти',
        'Платформи, крізь які можна стрибнути знизу',
        'Найкращий рекорд зберігається в SQLite (sqlite3)',
      ],
    },
    stack: ['Python 3', 'Pygame', 'OOP', 'SQLite'],
    repo: `${GH}/platformer`,
    image: '/projects/platformer-bg.jpg',
    cover: 'platformer',
  },
  {
    id: 'game-snake',
    index: '06',
    title: 'Snake',
    era: 'python-2025',
    year: 2025,
    kind: { en: 'Python · Pygame', ua: 'Python · Pygame' },
    summary: {
      en: 'The classic Snake — the project where it all began.',
      ua: 'Класична «Змійка» — проєкт, з якого все почалося.',
    },
    description: {
      en: 'The classic Snake game in Python and Pygame, written in 2025 when I was just starting to program. Small, but it taught me the fundamentals: an object-oriented split between game entities (classes_sn.py) and the game loop (main.py), input handling and a real-time score.',
      ua: 'Класична «Змійка» на Python і Pygame, написана у 2025 році, коли я лише починав програмувати. Невеликий проєкт, але він навчив мене основ: ООП-розподілу між ігровими сутностями (classes_sn.py) та ігровим циклом (main.py), обробки вводу та підрахунку очок у реальному часі.',
    },
    features: {
      en: [
        'Arrow-key controls',
        'Real-time score counter',
        'Entities in classes, loop in main — first taste of clean architecture',
      ],
      ua: [
        'Керування стрілками',
        'Лічильник очок у реальному часі',
        'Сутності в класах, цикл у main — перший досвід чистої архітектури',
      ],
    },
    stack: ['Python 3', 'Pygame', 'OOP'],
    repo: `${GH}/game-snake`,
    cover: 'snake',
  },
]
