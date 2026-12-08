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
  { value: '8 yrs', label: 'building web, mobile and platform software' },
  { value: '4x', label: 'more deploys after a CI/CD redesign I led' },
  { value: '1.5B+', label: 'public healthcare records in a data pipeline I built' },
  { value: '3,000+', label: 'users on a product I founded and built alone' },
]

export const now = {
  intro:
    'For the last 18 months I build and run software with teams of AI agents. I orchestrate OpenBot, Claude, Cursor, Grok, Kimi and Gemini, plus local models through Ollama when a task needs to stay private or cheap, and keep humans in the loop for decisions, review and release.',
  points: [
    { title: 'Orchestrate', text: 'Split work across specialised agents, each with a clear role, scope and budget.' },
    { title: 'Connect', text: 'Wire agents together on demand with a local hub instead of copy-pasting context between terminals.' },
    { title: 'Verify', text: 'Every change is built, linted and checked on real screens before it reaches a person for review.' },
  ],
  agents: [
    { name: 'Claude', tag: 'coding and code review' },
    { name: 'Cursor', tag: 'in-editor changes' },
    { name: 'Grok', tag: 'research and current info' },
    { name: 'Kimi', tag: 'long documents' },
    { name: 'Gemini', tag: 'multimodal, large context' },
    { name: 'Local models (Ollama)', tag: 'private or offline work' },
  ],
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
    name: 'Clinic CRM on WhatsApp',
    kind: 'Product · in production · 2026',
    text: 'A WhatsApp-first CRM I built for a doctor, so the whole practice runs from one place: conversations, patients and history stored securely. Hosted on a Hetzner VPS behind Cloudflare, with two fallbacks, hardened Docker containers and PostgreSQL.',
    stack: ['WhatsApp', 'PostgreSQL', 'Docker', 'Hetzner', 'Cloudflare'],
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

export type Job = { role: string; org: string; period?: string; text: string; bullets?: string[]; tags: string[] }

// Add or reorder entries here. `period` is optional.
export const experience: Job[] = [
  {
    role: 'Senior Software Engineer, Platform Web Foundation (frontend platform)',
    org: 'Engine',
    period: 'Sep 2025 to present',
    text: 'Platform Web Foundation team at a B2B travel company with $2.2B in annual revenue (2026). My team owns the foundation under the web and mobile apps (about 120k monthly accesses on web and 50k on mobile) and the release process. If something breaks in production, we are the on-call rotation. 138 merged PRs from Jan to Dec 2026.',
    bullets: [
      'Foundation and reliability: shared platform under the web and mobile apps, release management, production on-call and incident response, observability.',
      'Platform upgrades across the monorepo: React Router 6 to 7 (host branches and codemods for typed loaders) and React 18 to 19, with shared libraries made to work on both react-query v4 and v5 before the switch.',
      'TypeScript 7 (tsgo): started as a POC with typecheck about 6.8x faster, then migrated apps and the whole workspace, with CI guards. i18next 26 and its selector API rolled out to every app.',
      'Module Federation: made a standalone app a runtime remote loaded by the main shell behind a feature flag, and fixed what came with it (shared singletons, CSS scope, telemetry, routes, a CORS root cause traced to a browser header).',
      'CI/CD and release: deploy scripts, promotion chain, PR preview environments, staging and production previews, e2e coverage, A/B and flag-based rollouts.',
      'Mobile: Android minSdk upgrades, Expo 54, consent-gated product guides with a kill switch, and auth fixes off the login critical path.',
      'Vite and package upgrades, dependency hygiene and observability work across the web apps.',
    ],
    tags: ['React 19', 'React Router 7', 'TypeScript 7', 'Module Federation', 'Vite', 'CI/CD', 'A/B testing', 'Expo'],
  },
  {
    role: 'Lead Software Engineer',
    org: 'Pontua',
    period: 'Oct 2024 to Sep 2025',
    text: 'Led engineering for a platform with 50k+ active users: backend, web and mobile.',
    bullets: [
      'Moved a legacy monolith to microservices on AWS (ECS, Terraform, load balancer, API Gateway, observability): backend latency down 45%, downtime incidents down 80%.',
      'Led a React Native and Expo app with offline support for 50k+ users.',
      'Built a modular frontend with React Router 7 and Storybook shared across web and mobile: UI bugs down 35%.',
      'Checkout with Stripe, Intercom and HubSpot: conversion up 22%.',
      'CI/CD with API contract versioning and staged deploys: releases 4x faster, 70% fewer regressions.',
      'Mentoring and design reviews.',
    ],
    tags: ['AWS', 'Terraform', 'React Native', 'React Router 7', 'Storybook', 'CI/CD', 'Stripe'],
  },
  {
    role: 'Senior Software Engineer',
    org: 'Pontua',
    period: 'Jan 2024 to Oct 2024',
    text: 'Built the mobile app from scratch for 40,000 active users.',
    bullets: [
      'CI/CD from day one, plus native Swift and Kotlin modules.',
      'A reusable project foundation (+30% efficiency) that supports five future projects.',
      'Tests with React Native Testing Library and Jest.',
    ],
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
  {
    role: 'Full Stack Junior',
    org: 'NSpaceBr',
    period: 'Jul 2019 to Mar 2021',
    text: 'First engineering job: Node.js and React work, bug fixing every sprint, API testing with Postman and documentation that cut onboarding time by 20%.',
    tags: ['Node.js', 'React', 'Postman'],
  },
]

export const education = [
  { degree: "Bachelor's, Advertising and Public Relations", school: 'UFMG', period: '2019 to 2023' },
  { degree: 'Civil Engineering / Production', school: 'CEFET-MG', period: '2012 to 2016' },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Swift'] },
  { group: 'Frontend and mobile', items: ['React', 'React Native', 'Expo', 'Next.js', 'Remix'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Hono'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Elasticsearch'] },
  { group: 'Cloud and delivery', items: ['AWS', 'Terraform', 'Docker', 'CI/CD'] },
  { group: 'AI engineering', items: ['OpenBot', 'Claude', 'Grok', 'Ollama', 'Multi-agent orchestration'] },
]
