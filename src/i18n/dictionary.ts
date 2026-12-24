export type Lang = 'en' | 'ua'

export type Localized<T = string> = Record<Lang, T>

export interface Dictionary {
  nav: {
    work: string
    stack: string
    education: string
    contact: string
    menu: string
    close: string
    themeDark: string
    themeLight: string
    switchTheme: string
    switchLang: string
  }
  hero: {
    eyebrow: string
    titleTop: string
    titleBottom: string
    intro: string
    focus: string
    scrollCue: string
    cv: string
    location: string
  }
  stats: { value: string; label: string }[]
  chapters: {
    end: string
    next: string
  }
  work: {
    eyebrow: string
    title: string
    lead: string
    filterAll: string
    filterWeb: string
    filterPython: string
    webGroup: string
    pythonGroup: string
    pythonNote: string
    open: string
    live: string
    code: string
    features: string
    stack: string
    role: string
    roleValue: string
    year: string
    noDemo: string
    close: string
  }
  stack: {
    eyebrow: string
    title: string
    lead: string
    marqueeLabel: string
  }
  education: {
    eyebrow: string
    title: string
    lead: string
    path: string
    certificates: string
    view: string
    openPdf: string
    verify: string
    issued: string
    hours: string
    present: string
  }
  contact: {
    eyebrow: string
    titleTop: string
    titleBottom: string
    lead: string
    copy: string
    copied: string
    open: string
    status: string
  }
  footer: {
    rights: string
    signal: string
    backToTop: string
    built: string
  }
}

const en: Dictionary = {
  nav: {
    work: 'Work',
    stack: 'Stack',
    education: 'Education',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    themeDark: 'Dark',
    themeLight: 'Light',
    switchTheme: 'Switch colour theme',
    switchLang: 'Switch language',
  },
  hero: {
    eyebrow: 'Andrew Meryo / Trainee & Junior Frontend Developer',
    titleTop: 'From snake.',
    titleBottom: 'To stack.',
    intro:
      'I build fast, typed and accessible web interfaces with React, TypeScript, Firebase and SQL — and I study cybersecurity at Lviv Polytechnic, so I think about how things break, not only how they look.',
    focus: 'React / TypeScript / Firebase / SQL',
    scrollCue: 'Selected work',
    cv: 'Download CV',
    location: 'Lviv, Ukraine',
  },
  stats: [
    { value: '2025', label: 'First line of code' },
    { value: '6', label: 'Public projects' },
    { value: '4', label: 'Live deployments' },
    { value: '2–4h', label: 'Practice, every day' },
  ],
  chapters: {
    end: 'End of stream',
    next: 'Next',
  },
  work: {
    eyebrow: '02 — Selected work',
    title: 'Selected work.',
    lead: 'Shipped, deployed and documented. Filter by year to see the path from the first Pygame loop to typed React apps.',
    filterAll: 'All',
    filterWeb: '2026 Web',
    filterPython: '2025 Python',
    webGroup: '2026 — Modern web',
    pythonGroup: '2025 Foundation / Python milestones',
    pythonNote: 'Where it started: OOP, game loops and my first SQL table.',
    open: 'Open case',
    live: 'Live demo',
    code: 'Source code',
    features: 'What it does',
    stack: 'Stack',
    role: 'Role',
    roleValue: 'Solo · design & development',
    year: 'Year',
    noDemo: 'Desktop game — run locally with Python',
    close: 'Close',
  },
  stack: {
    eyebrow: '03 — Toolkit',
    title: 'Tech stack.',
    lead: 'The tools I reach for daily — and the ones that taught me how to think in systems.',
    marqueeLabel: 'Currently shipping with',
  },
  education: {
    eyebrow: '04 — Education',
    title: 'Education.',
    lead: 'A formal base in cybersecurity, an intensive frontend program, and continuous self-study backed by verifiable certificates.',
    path: 'Path',
    certificates: 'Certificates',
    view: 'View certificate',
    openPdf: 'Open PDF',
    verify: 'Verify',
    issued: 'Issued',
    hours: 'hours',
    present: 'present',
  },
  contact: {
    eyebrow: '05 — Contact',
    titleTop: "Let's build",
    titleBottom: 'something.',
    lead: 'Open to trainee and junior frontend roles, internships and freelance projects. The fastest way to reach me is Telegram.',
    copy: 'Copy',
    copied: 'Copied',
    open: 'Open',
    status: 'Open to work',
  },
  footer: {
    rights: 'Andrew Meryo',
    signal: 'Signal: live',
    backToTop: 'Back to top',
    built: 'Built with React, TypeScript & Framer Motion',
  },
}

const ua: Dictionary = {
  nav: {
    work: 'Роботи',
    stack: 'Стек',
    education: 'Освіта',
    contact: 'Контакти',
    menu: 'Меню',
    close: 'Закрити',
    themeDark: 'Темна',
    themeLight: 'Світла',
    switchTheme: 'Змінити тему',
    switchLang: 'Змінити мову',
  },
  hero: {
    eyebrow: 'Андрій Мерйо / Trainee & Junior Frontend розробник',
    titleTop: 'Від змійки.',
    titleBottom: 'До стеку.',
    intro:
      'Створюю швидкі, типізовані та доступні вебінтерфейси на React, TypeScript, Firebase і SQL. Навчаюся на кібербезпеці у Львівській Політехніці — тому думаю не лише про те, як усе виглядає, а й про те, як воно може зламатися.',
    focus: 'React / TypeScript / Firebase / SQL',
    scrollCue: 'Обрані роботи',
    cv: 'Завантажити CV',
    location: 'Львів, Україна',
  },
  stats: [
    { value: '2025', label: 'Перший рядок коду' },
    { value: '6', label: 'Публічних проєктів' },
    { value: '4', label: 'Live-деплої' },
    { value: '2–4', label: 'Години практики щодня' },
  ],
  chapters: {
    end: 'Кінець розділу',
    next: 'Далі',
  },
  work: {
    eyebrow: '02 — Обрані роботи',
    title: 'Обрані роботи.',
    lead: 'Задеплоєні, задокументовані та відкриті. Відфільтруй за роком, щоб побачити шлях від першого циклу Pygame до типізованих React-застосунків.',
    filterAll: 'Усі',
    filterWeb: '2026 Web',
    filterPython: '2025 Python',
    webGroup: '2026 — Сучасний веб',
    pythonGroup: '2025 Foundation / Python-віхи',
    pythonNote: 'З чого все почалося: ООП, ігрові цикли та моя перша SQL-таблиця.',
    open: 'Відкрити кейс',
    live: 'Live-демо',
    code: 'Код',
    features: 'Що вміє',
    stack: 'Стек',
    role: 'Роль',
    roleValue: 'Соло · дизайн і розробка',
    year: 'Рік',
    noDemo: 'Десктопна гра — запускається локально через Python',
    close: 'Закрити',
  },
  stack: {
    eyebrow: '03 — Інструменти',
    title: 'Стек.',
    lead: 'Інструменти, якими я користуюся щодня, — і ті, що навчили мене мислити системно.',
    marqueeLabel: 'Зараз працюю з',
  },
  education: {
    eyebrow: '04 — Освіта',
    title: 'Освіта.',
    lead: 'Фундамент із кібербезпеки, інтенсивна програма з фронтенду та постійне самонавчання, підтверджене сертифікатами.',
    path: 'Шлях',
    certificates: 'Сертифікати',
    view: 'Переглянути',
    openPdf: 'Відкрити PDF',
    verify: 'Перевірити',
    issued: 'Видано',
    hours: 'год',
    present: 'дотепер',
  },
  contact: {
    eyebrow: '05 — Контакти',
    titleTop: 'Створімо',
    titleBottom: 'щось.',
    lead: 'Відкритий до позицій Trainee / Junior Frontend, стажувань і фриланс-проєктів. Найшвидше зі мною можна зв’язатися в Telegram.',
    copy: 'Копіювати',
    copied: 'Скопійовано',
    open: 'Відкрити',
    status: 'Відкритий до роботи',
  },
  footer: {
    rights: 'Андрій Мерйо',
    signal: 'Сигнал: live',
    backToTop: 'Нагору',
    built: 'Зроблено на React, TypeScript і Framer Motion',
  },
}

export const dictionaries: Record<Lang, Dictionary> = { en, ua }
