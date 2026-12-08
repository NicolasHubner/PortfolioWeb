export const profile = {
  name: 'Nicolas Hübner',
  role: 'Senior Software Engineer',
  location: 'São Paulo, Brazil',
  email: 'hubnersantos15@gmail.com',
  github: 'https://github.com/NicolasHubner',
  linkedin: 'https://www.linkedin.com/in/nicolashubner',
  url: 'https://nicolas-hubner.vercel.app',
}

export const nav = [
  { href: '#now', label: 'Now' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const stats = [
  { value: '~8', label: 'years engineering' },
  { value: '50k+', label: 'users on apps I led' },
  { value: '1.5B+', label: 'records in a data pipeline' },
]

export const now = {
  intro:
    'For the last 18 months I build and run software with teams of AI agents. I orchestrate OpenBot, Claude and Grok, plus local models through Ollama, and keep humans in the loop for decisions, review and release.',
  points: [
    { title: 'Orchestrate', text: 'Split work across specialised agents, each with a clear role, scope and budget.' },
    { title: 'Connect', text: 'Wire agents together on demand with a local hub instead of copy-pasting context between terminals.' },
    { title: 'Verify', text: 'Every change is built, linted and checked on real screens before it reaches a person for review.' },
  ],
  agents: ['OpenBot', 'Claude', 'Grok', 'Ollama'],
}

export type CaseStudy = { name: string; kind: string; text: string; stack: string[] }

export const caseStudies: CaseStudy[] = [
  {
    name: 'Arcana',
    kind: 'Solo founder · in production · 2026',
    text: 'Peptide and supplement tracker for web, iOS and Android with 3,000+ users. Multi-tenant household model, dose scheduling with push and calendar sync, inventory with expiry alerts, and Claude-powered stock audits. Shipped to App Store and Google Play.',
    stack: ['Next.js', 'Expo', 'Turborepo', 'Stripe', 'Sentry', 'PostHog'],
  },
  {
    name: 'Clinic Automation',
    kind: 'Product · in production · 2026',
    text: 'End-to-end automation for a medical clinic handling 1,000+ patients a month: lead capture, qualification, booking, care follow-up and reactivation across 15+ workflows, WhatsApp messaging, an API that unifies CRM and scheduling data, and an admin panel with role-based access. Self-hosted with monitoring and alerts.',
    stack: ['n8n', 'Hono', 'Next.js', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'Healthcare Data Pipeline',
    kind: 'Data engineering · 2023 to 2025',
    text: '1.5B+ Brazilian public healthcare records (1994 to 2025) extracted, transformed and indexed with era-specific processors and parallel ETL, so decades of data are queryable in seconds.',
    stack: ['Python', 'Elasticsearch', 'Kibana', 'Docker'],
  },
]

export type Repo = { name: string; url: string; text: string; stack: string[]; note?: string }

export const repos: Repo[] = [
  {
    name: 'agenthub',
    url: 'https://github.com/NicolasHubner/agenthub',
    text: 'Local hub that connects AI agents on demand, with a read-only workspace viewer for markdown and code. Localhost only, no cloud, no accounts.',
    stack: ['Rust', 'Axum', 'React', 'Vite'],
    note: 'MIT',
  },
  {
    name: 'Tranzio-Transport-App',
    url: 'https://github.com/NicolasHubner/Tranzio-Transport-App',
    text: 'Transport mobile app built with Expo and TypeScript, with Android release build setup.',
    stack: ['Expo', 'React Native', 'TypeScript'],
  },
  {
    name: 'Rpa_Sus_PA_IN',
    url: 'https://github.com/NicolasHubner/Rpa_Sus_PA_IN',
    text: 'Reads DBF files of Brazilian public healthcare data, processes them in parallel batches and indexes them into a 3-node Elasticsearch cluster with Kibana monitoring.',
    stack: ['Python', 'Elasticsearch', 'Docker'],
  },
  {
    name: 'NSpace',
    url: 'https://github.com/NicolasHubner/NSpace',
    text: 'Legacy marketplace for renting event spaces (circa 2019), kept online as a time capsule. Live demo available.',
    stack: ['PHP', 'MySQL'],
    note: 'Legacy',
  },
]

export type Job = { role: string; org: string; period?: string; text: string; tags: string[] }

// Add or reorder entries here. `period` is optional.
export const experience: Job[] = [
  {
    role: 'Senior Software Engineer, Platform Web Foundation',
    org: 'Engine',
    period: 'Sep 2025 to present',
    text: 'Platform Web Foundation team at a B2B travel company with $2.2B in annual revenue (2026). I own the foundation of the web and mobile apps (architecture, module federation across repositories, security and dependency hygiene) and the release process, plus production on-call and AI-assisted engineering workflows.',
    tags: ['React Router 7', 'React Native', 'Expo', 'Platform'],
  },
  {
    role: 'Lead Software Engineer',
    org: 'Pontua',
    period: 'Oct 2024 to Sep 2025',
    text: 'Moved a legacy monolith to microservices on AWS for 50k+ active users, cut backend latency by 45% and downtime incidents by 80%. Led a React Native and Expo app with offline support, and CI/CD that made releases 4x faster with 70% fewer regressions. Mentoring and design reviews.',
    tags: ['AWS', 'Terraform', 'React Native', 'CI/CD', 'Stripe'],
  },
  {
    role: 'Senior Software Engineer',
    org: 'Pontua',
    period: 'Jan 2024 to Oct 2024',
    text: 'Built the mobile app from scratch for 40,000 active users, with CI/CD, native Swift and Kotlin modules, and a project foundation that supports five future projects.',
    tags: ['React Native', 'Swift', 'Kotlin', 'Jest'],
  },
  {
    role: 'Senior Software Engineer',
    org: 'Globalnav Gestão de Negócios',
    period: 'May 2023 to Jan 2024',
    text: 'Field-service app and a NestJS backend for 8,000 users, with real-time geolocation, a Kotlin chat, and Python and C# automations that processed data 53% faster.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Kotlin', 'Python'],
  },
  {
    role: 'Mid Software Developer',
    org: 'Amadeus Systems',
    period: 'Aug 2022 to Apr 2023',
    text: 'Shipped three React Native apps to both stores with designers and PMs, with 25% fewer post-launch bugs, Sentry monitoring and real-time messaging.',
    tags: ['React Native', 'Sentry', 'WebSockets'],
  },
  {
    role: 'Software Developer',
    org: 'Jomani Tech',
    period: 'Apr 2021 to Aug 2022',
    text: 'Five on-demand web and mobile apps and healthcare platform API integrations on AWS.',
    tags: ['React', 'React Native', 'AWS'],
  },
]

export const education = [
  { degree: "Bachelor's, Advertising and Public Relations", school: 'UFMG', period: '2019 to 2023' },
  { degree: 'Computational Civil Engineering Production', school: 'UFCIMG', period: '2012 to 2016' },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Swift'] },
  { group: 'Frontend and mobile', items: ['React', 'React Native', 'Expo', 'Next.js', 'Remix'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Hono'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Elasticsearch'] },
  { group: 'Cloud and delivery', items: ['AWS', 'Terraform', 'Docker', 'CI/CD'] },
  { group: 'AI engineering', items: ['OpenBot', 'Claude', 'Grok', 'Ollama', 'Multi-agent orchestration'] },
]
