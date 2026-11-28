export const site = {
  name: 'Prem Shah',
  url: 'https://www.premshah.in',
  role: 'Forward Deployed Engineer',
  tagline:
    'Forward deployed engineer. I build AI tools that fit the way teams already work, so they get adopted fast.',
  email: 'prem.nbshah@gmail.com',
  location: 'Based in India',
  links: {
    github: 'https://github.com/MrPhenomenal3110',
    linkedin: 'https://linkedin.com/in/premshah31',
  },
}

export const nav = [
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
] as const

export const companies = {
  aistudio: {
    name: 'AiStudio',
    url: 'https://aistudio.ae',
    logo: '/logos/aistudio.png',
  },
  scaler: {
    name: 'Scaler',
    url: 'https://www.scaler.com',
    logo: '/logos/scaler.png',
  },
  bot9: {
    name: 'Bot9.ai / Dukaan',
    url: 'https://bot9.ai',
    logo: '/logos/bot9.svg',
  },
  bhashini: {
    name: 'Bhashini',
    url: 'https://bhashini.gov.in',
    logo: '/logos/bhashini.png',
  },
} as const

export type CompanyId = keyof typeof companies
