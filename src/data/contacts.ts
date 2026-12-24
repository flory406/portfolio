export interface ContactLink {
  id: 'github' | 'linkedin' | 'telegram' | 'email' | 'phone'
  label: string
  value: string
  /** Text placed on the clipboard */
  copy: string
  href: string
  external: boolean
}

export const contacts: ContactLink[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@flory_1706',
    copy: '@flory_1706',
    href: 'https://t.me/flory_1706',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    value: 'andrew07meryo@gmail.com',
    copy: 'andrew07meryo@gmail.com',
    href: 'mailto:andrew07meryo@gmail.com',
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+380 96 945 1509',
    copy: '+380969451509',
    href: 'tel:+380969451509',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/flory406',
    copy: 'https://github.com/flory406',
    href: 'https://github.com/flory406',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Andrew Meryo',
    copy: 'https://www.linkedin.com/in/andrew-meryo-914130456/',
    href: 'https://www.linkedin.com/in/andrew-meryo-914130456/',
    external: true,
  },
]

export const CV_URL = '/cv/Andrew-Meryo-Frontend-CV.pdf'
