import type { CompanyId } from './site'

export type Role = {
  role: string
  org: string
  company: CompanyId
  dateTime: string
  time: string
  points: Array<string>
}

export const bio = [
  "I'm Prem Shah, a Forward Deployed Engineer at AiStudio, where I was engineering hire #3.",
  'I sit with enterprise and private-equity teams, find where AI actually helps, and build it into the tools they already use: their CRM, inbox and WhatsApp.',
  'I built and lead Signal, a GTM outreach engine that took sales reps from about 12 to about 115 accounts reached a month. It now runs, customised, at 5+ portfolio companies.',
  'I also built Signal for Deals, a thesis-led deal-origination platform for a PE firm (working v1 in 4 days, now running on the firm’s own infrastructure); a GTM factory that turns a prospect’s name into research, a branded demo and a narrated video in 3 to 4 hours; and an MCP connector that gives executives live pipeline answers inside their own AI assistant.',
]

export const experience: Array<Role> = [
  {
    role: 'Forward Deployed Engineer',
    org: 'AiStudio',
    company: 'aistudio',
    dateTime: '2025-06',
    time: 'Jun 2025 – Present',
    points: [
      'Engineering hire #3, working closely with the co-founders. I sit with enterprise and private-equity teams and turn vague briefs into production AI systems, from discovery to deployment.',
      'Built and lead Signal, an AI GTM outreach engine that took sales reps from about 12 to about 115 accounts reached a month. It started at one portfolio company and now runs, customised, at 4 to 5 more. I mentor the engineers working on it.',
      'Built Signal for Deals for a PE firm’s deal team: a working v1 in 4 days, now running on the firm’s own infrastructure.',
      'Built the GTM factory, Claude Code skills that carry each deployment’s learnings forward and turn a prospect’s name into research, a branded demo and a narrated video in 3 to 4 hours.',
      'Built a read-only, role-scoped MCP connector that lets executives ask about the live pipeline from their own AI assistant, and a voice agent for survey interviews after testing four voice platforms.',
      'Set the frontend architecture and engineering patterns used across multiple AiStudio products.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    org: 'Scaler Academy',
    company: 'scaler',
    dateTime: '2025-01',
    time: 'Jan 2025 – Jun 2025',
    points: [
      'Shipped production systems serving 10,000+ students and owned critical user-facing workflows end to end.',
      'Built the NSET Admit Card Generation Service for secure document generation and delivery at scale.',
    ],
  },
  {
    role: 'SDE Intern',
    org: 'Bot9.ai (Dukaan)',
    company: 'bot9',
    dateTime: '2024-07',
    time: 'Jul 2024 – Dec 2024',
    points: [
      'Redesigned the WebSocket architecture to fix a critical real-time sync issue affecting 100+ daily users.',
      'Built real-time collaboration and notification features that cut database load by 5 to 8%, and shipped features used by 3,000+ daily active users.',
    ],
  },
  {
    role: 'Project Intern',
    org: 'Bhashini',
    company: 'bhashini',
    dateTime: '2023-10',
    time: 'Oct 2023 – Mar 2024',
    points: [
      'Built an SDK, npm packages and a Chrome extension for real-time webpage translation into 10+ Indian languages. Made the pipeline 50% faster. We presented the work at GPAI 2023.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  {
    group: 'Product',
    items: ['React', 'Next.js', 'TanStack', 'Zustand', 'Node.js', 'Express'],
  },
  {
    group: 'AI',
    items: [
      'Claude API',
      'Claude Code',
      'Agent skills',
      'OpenAI',
      'Vercel AI SDK',
      'LangChain',
      'MCP',
      'ElevenLabs',
      'Voice agents',
    ],
  },
  {
    group: 'GTM engineering',
    items: [
      'Clay',
      'Apollo',
      'ZoomInfo',
      'Treg',
      'Dynamics 365',
      'Microsoft Graph',
    ],
  },
  {
    group: 'Data & infra',
    items: ['Supabase', 'PostgreSQL', 'MySQL', 'Edge functions'],
  },
]

export type Certification = {
  name: string
  issuer: string
  date: string
  url?: string
}

export const certifications: Array<Certification> = [
  {
    name: 'Building with the Claude API',
    issuer: 'Anthropic',
    date: '2026-06',
    url: 'https://verify.skilljar.com/c/3te3bf725bsn',
  },
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026-05',
    url: 'https://verify.skilljar.com/c/5s49ryp3y7bn',
  },
  {
    name: 'Claude Code 101',
    issuer: 'Anthropic',
    date: '2026-05',
    url: 'https://verify.skilljar.com/c/pdwt9ce92w9a',
  },
  {
    name: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: '2026-05',
    url: 'https://verify.skilljar.com/c/agou4dsuykr4',
  },
  {
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    date: '2026-05',
    url: 'https://verify.skilljar.com/c/ebmvbf6ajqxs',
  },
]
