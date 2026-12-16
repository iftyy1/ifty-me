export interface TourSlide {
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export type ProjectVisualType =
  | 'teachn'
  | 'cmpa'
  | 'spotter'
  | 'trackeasy'
  | 'projectu'
  | 'rice'
  | 'leftover';

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  role: string;
  year: string;
  visualType: ProjectVisualType;
  layout: 'wide' | 'tall' | 'medium';
  githubUrl?: string;
  liveUrl?: string;
  slides?: TourSlide[];
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'teachn',
    name: 'Teachn.io',
    category: 'Hybrid AI Tutor',
    shortDesc: 'Hybrid human and AI tutor for IB, IGCSE & A Levels. 500+ organic users, HKD 230K+ raised.',
    role: 'Product & Growth Engineer',
    year: '2024 – Present',
    visualType: 'teachn',
    layout: 'wide',
    slides: [
      {
        label: 'Learn',
        src: 'work/teachn-learn.webp',
        alt: 'Teachn.io lesson with worked examples',
        caption: 'Bite-size lessons with worked examples mapped to IB, IGCSE & A Level syllabuses.',
      },
      {
        label: 'Practice',
        src: 'work/teachn-practice.webp',
        alt: 'Teachn.io practice question marked against mark scheme',
        caption: 'Past-paper questions marked instantly against official mark schemes.',
      },
      {
        label: 'Ask Nio',
        src: 'work/teachn-ask.webp',
        alt: 'Nio AI tutor explaining lost marks',
        caption: 'Nio, the multi-agent AI tutor, explains exactly where marks were lost and what to try next.',
      },
      {
        label: 'Book a tutor',
        src: 'work/teachn-tutor.webp',
        alt: 'Teachn.io tutor booking dialog',
        caption: 'When AI is not enough, students book a human tutor in two clicks.',
      },
    ],
    challenge:
      'Generic chatbots hallucinate exam grading and fail to catch when a student is genuinely stuck. IB, IGCSE, and A Level students needed syllabus-accurate marking paired with human escalation.',
    solution:
      'Built 0 → 1 as a specialist multi-agent tutor with persistent student memory, mastery verification, frustration detection, and two-click human tutor booking with Airwallex payouts.',
    highlights: [
      'Grew to 500+ active users with zero paid ad spend and 40% visitor-to-signup conversion.',
      'Raised HKD 230,000+ across Cyberport, HKSTP, and PiCentre.',
      'Supports 100+ concurrent learners with GDPR, FERPA, and COPPA readiness.',
    ],
    stack: ['Next.js', 'Django', 'PostgreSQL', 'pgvector', 'Multi-Agent LLMs', 'Airwallex'],
  },
  {
    id: 'cmpa-net',
    name: 'CMPA-Net',
    category: 'Multimodal AI Research',
    shortDesc: 'Cross-modal neural network for gaze-free product attention localization from EEG & mouse dynamics.',
    role: 'ML Researcher & Author',
    year: '2026',
    visualType: 'cmpa',
    layout: 'tall',
    githubUrl: 'https://github.com/iftyy1/CMPI-Net',
    challenge:
      'Eye-tracking hardware is expensive and invasive for real-world neuromarketing studies, yet estimating which product captures attention across a 24-item shelf requires fine-grained signals.',
    solution:
      'Designed CMPA-Net (AttentionCMPINet): a cross-modal architecture fusing EEG bands, cursor kinematics, and prediction-time layout context—using eye tracking strictly for supervision labels, never as a test-time input.',
    highlights: [
      'Ranks concurrent attention across 24 products completely gaze-free at inference time.',
      'Validated across five-seed comparative studies and strict 16-field context protocols.',
      'Full reproducible training, evaluation, and submission analysis pipeline on GitHub.',
    ],
    stack: ['PyTorch', 'Python', 'EEG Signal Processing', 'Multimodal Fusion', 'Mouse Dynamics'],
  },
  {
    id: 'spotter',
    name: 'Spotter',
    category: 'Geospatial Weather Routing',
    shortDesc: 'Weather-aware highway truck routing with MapLibre GL JS and 60fps 0–48h corridor heatmaps.',
    role: 'Full-Stack Engineer',
    year: '2026',
    visualType: 'spotter',
    layout: 'medium',
    githubUrl: 'https://github.com/iftyy1/spotter-assessment',
    challenge:
      'Standard navigation optimizes for distance alone—ignoring high-wind corridors, storm cells arriving right when a heavy-load truck reaches a mountain pass, and load-weight risk thresholds.',
    solution:
      'Built a React + TypeScript + Django REST routing engine integrating OSRM alternatives, batched Open-Meteo hourly forecasts, ETA-synced geodesic checkpoint sampling (10/25/50 mi), and a GPU-accelerated MapLibre GL JS corridor heatmap.',
    highlights: [
      'Generates 3 distinct highway corridor alternatives in parallel with zero paid API keys.',
      'Interpolates exact hourly weather at each truck checkpoint based on real ETA.',
      'Dynamic risk & load-weight escalation rules rendered at 60fps on MapLibre GL JS.',
    ],
    stack: ['React', 'TypeScript', 'Django REST', 'MapLibre GL JS', 'OSRM', 'Open-Meteo'],
  },
  {
    id: 'track-easy',
    name: 'Track Easy',
    category: 'AI Accounting & Commerce',
    shortDesc: 'SME accounting software with AI business analytics, monthly cost tracking & e-commerce order ops.',
    role: 'Product Engineer',
    year: '2026',
    visualType: 'trackeasy',
    layout: 'wide',
    githubUrl: 'https://github.com/iftyy1/track_easy',
    challenge:
      'Online sellers and small businesses juggle scattered spreadsheets for supplier expenses, cash-on-delivery orders, and monthly profit margins without real-time visibility.',
    solution:
      'Engineered an end-to-end Next.js + TypeScript + Drizzle ORM platform combining structured monthly expense ledgers, order lifecycle tracking, and AI-powered business analytics.',
    highlights: [
      'Unified monthly cost ledgers with real-time order fulfillment & margin breakdowns.',
      'AI-powered anomaly spotting and natural-language financial summaries for SME owners.',
      'Type-safe full-stack schema built on Next.js App Router and Drizzle ORM.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'AI Analytics', 'PostgreSQL'],
  },
  {
    id: 'project-u',
    name: 'Project U',
    category: 'Campus Marketplace',
    shortDesc: 'Nationwide verified student-only platform for campus food, second-hand gear, dorms & openings.',
    role: 'Creator & Engineer',
    year: '2026',
    visualType: 'projectu',
    layout: 'tall',
    githubUrl: 'https://github.com/iftyy1/project-u',
    challenge:
      'University students rely on fragmented Facebook groups and unverified chat threads to find dorm roommates, buy used textbooks, or order homemade campus meals.',
    solution:
      'Built a unified, verified student-only marketplace with structured listings for food, peer-to-peer second-hand trading, dorm sharing, and campus job openings.',
    highlights: [
      'Designed mobile-first campus discovery flows tailored for high-trust student communities.',
      'Multi-vertical listing architecture spanning food, housing, gear, and openings.',
      'Built cleanly with Next.js, TypeScript, and Drizzle ORM.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'Marketplace UX', 'Tailwind CSS'],
  },
  {
    id: 'rice-model',
    name: 'Aus Rice Yield',
    category: 'Remote Sensing ML',
    shortDesc: 'Predicting district-level Aus rice yield across Bangladesh from satellite vegetation & climate data.',
    role: 'ML Engineer',
    year: '2026',
    visualType: 'rice',
    layout: 'medium',
    githubUrl: 'https://github.com/iftyy1/rice-production-model',
    challenge:
      'Agricultural planning in Bangladesh depends on timely regional crop forecasts, yet ground surveys arrive late and miss micro-climate variability across districts.',
    solution:
      'Built a multi-output tree-ensemble pipeline (XGBoost & scikit-learn) trained on 1,600 district-year records fusing 9 satellite indices (NDVI, EVI, LAI, FPAR, GPP, SMI) with climate telemetry.',
    highlights: [
      'Simultaneously predicts yield per hectare (M.Ton/ha) and total district production.',
      'Fuses 18 remote-sensing vegetation and climate signals spanning 2000 onward.',
      'Clean feature-importance diagnostics isolating moisture and radiation drivers.',
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'Remote Sensing', 'Jupyter'],
  },
  {
    id: 'leftover-hire',
    name: 'Hire-a-Mind & Leftover',
    category: 'B2B AI & Web Studio',
    shortDesc: 'End-to-end B2B AI hiring platform at Inument plus studio web engineering for leftover.tech.',
    role: 'Product & Innovation Specialist',
    year: '2026',
    visualType: 'leftover',
    layout: 'wide',
    githubUrl: 'https://github.com/iftyy1/Leftover',
    challenge:
      'Shipping high-stakes B2B AI hiring workflows requires tight alignment between product specs, engineering velocity, QA rigor, and sharp brand storytelling.',
    solution:
      'Own Hire-a-Mind end-to-end at Inument across discovery, PRDs, prototypes, and production delivery with 4 engineers and QA—alongside crafting fast static web experiences like leftover.tech.',
    highlights: [
      'Direct product ownership from discovery through sprint execution and UAT with 4 engineers & QA.',
      'Also architected agentic LLM systems, RAG chatbots (+45% engagement), and Stripe billing at Naiyani.',
      'Shipped leftover.tech on Next.js App Router, Tailwind v4, and Cloudflare Pages.',
    ],
    stack: ['Product Strategy', 'Multi-Agent AI', 'Next.js', 'Tailwind v4', 'Cloudflare Pages'],
  },
];

export const HERO_FEATURED = [
  { id: 'teachn', name: 'Teachn.io', subtitle: 'Hybrid AI tutor', thumb: 'work/teachn-learn.webp' },
  { id: 'cmpa-net', name: 'CMPA-Net', subtitle: 'Multimodal EEG AI', thumb: '' },
  { id: 'spotter', name: 'Spotter', subtitle: 'Corridor weather routing', thumb: '' },
  { id: 'track-easy', name: 'Track Easy', subtitle: 'AI SME accounting', thumb: '' },
];

export const HIGHLIGHTS = [
  {
    quote:
      '“Took Teachn.io from zero to 500+ active students with zero ad spend, 40% visitor-to-signup conversion, and HKD 230,000+ in funding.”',
    meta: 'Teachn.io · Hong Kong (Remote)',
    detail: 'Cyberport, HKSTP & PiCentre backed · 100+ concurrent learners',
  },
  {
    quote:
      '“Rebuilt an enterprise Amazon seller platform into a multi-model agentic product—lifting engagement 45% and cutting data errors by 95%.”',
    meta: 'Naiyani · Toronto (Remote)',
    detail: 'Azure AI Foundry, Google AI Studio, RAG, SP API, Keepa & Stripe billing',
  },
  {
    quote:
      '“Own Hire-a-Mind end to end—from user discovery, PRDs, and prototypes through sprint delivery with 4 engineers and QA.”',
    meta: 'Inument · Dhaka',
    detail: 'Product & Innovation Specialist · Aug 2026 – Present',
  },
  {
    quote:
      '“Shipping research-grade ML and full-stack software in the open—from gaze-free EEG attention networks to real-time weather routing.”',
    meta: 'GitHub · @iftyy1',
    detail: 'BSc Computer Science, BRAC University · GDPR, SOC 2, FERPA & COPPA ready',
  },
];

export const TEAMS_GRID = [
  { name: 'Inument', style: 'sans-bold' },
  { name: 'Teachn.io', style: 'serif-clean' },
  { name: 'Naiyani', style: 'sans-tight' },
  { name: 'Leftover', style: 'mono-bold' },
  { name: 'CMPA-Net', style: 'mono-clean' },
  { name: 'Spotter', style: 'sans-upper' },
  { name: 'Track Easy', style: 'sans-clean' },
  { name: 'Your product next', style: 'muted-cta' },
];

export const PILLARS = [
  {
    id: 'product',
    label: 'Product',
    headline: 'Discovery to launch, one owner.',
    desc: 'PRDs, interactive prototypes, sharp acceptance criteria engineers can act on, sprint rituals in Jira & ClickUp, and rigorous UAT.',
    tags: ['0 → 1 Discovery', 'PRDs & Specs', 'Prototyping', 'Roadmaps & UAT'],
    metric: '80% faster delivery velocity',
  },
  {
    id: 'agents',
    label: 'Agents',
    headline: 'LLMs that actually ship & behave.',
    desc: 'Multi-model orchestration on Azure AI Foundry, OpenRouter & Vercel AI SDK—with deterministic tool calling, pgvector RAG, persistent memory, and eval guardrails.',
    tags: ['Tool Calling', 'RAG / pgvector', 'Multi-Agent Memory', 'Guardrails'],
    metric: '+45% engagement · 95% fewer errors',
  },
  {
    id: 'platforms',
    label: 'Platforms',
    headline: 'Full-stack web & applied ML.',
    desc: 'Production TypeScript, Next.js, React, Django, PostgreSQL, MapLibre GL, and PyTorch pipelines built cleanly from database schema to silky frontend motion.',
    tags: ['Next.js & React', 'Django & Postgres', 'TypeScript', 'PyTorch & XGBoost'],
    metric: '100+ concurrent live users',
  },
  {
    id: 'growth',
    label: 'Growth',
    headline: 'Funnels, billing & fundraising.',
    desc: 'High-converting organic onboarding, Stripe subscriptions & entitlements, Airwallex payouts, and grant/investor narratives that close funding.',
    tags: ['Organic Funnels', 'Stripe Billing', 'Airwallex Payouts', 'Fundraising'],
    metric: '40% signup · HKD 230K+ raised',
  },
];

export const FAQS = [
  {
    q: 'What roles or collaborations are you open to right now?',
    a: 'I am open to remote AI Product Manager, AI Product Engineer, and Product Engineer roles, as well as select freelance 0 → 1 AI product builds. I am based in Dhaka (UTC+6) and have nearly 3 years of remote experience across Toronto, Hong Kong, and Dhaka.',
  },
  {
    q: 'What is your day-to-day AI and engineering stack?',
    a: 'For AI systems: Azure AI Foundry, Google AI Studio, OpenRouter, Vercel AI SDK, tool calling, pgvector RAG, and PyTorch. For web & data: Next.js, React, TypeScript, Django, PostgreSQL, Drizzle ORM, Stripe, and Airwallex.',
  },
  {
    q: 'Are you more of a Product Manager or an Engineer?',
    a: 'Both—that is my edge. I run discovery, write crisp PRDs and acceptance criteria, lead engineers & QA, and jump straight into the codebase to prototype agents, ship frontend flows, or wire Stripe billing when velocity matters.',
  },
  {
    q: 'How do you handle compliance and production reliability for AI products?',
    a: 'I pair pre-generation data validation and deterministic tool schemas with evaluation checks, fallback routing, and compliance patterns aligned with GDPR, SOC 2, FERPA, and COPPA.',
  },
  {
    q: 'How quickly can we get started on a role or project?',
    a: 'Book a 30-minute call via Calendly or drop a note below—I typically respond within a few hours during UTC+6 working hours.',
  },
];

export const AGENT_QUICK_PROMPTS = [
  "What's your stack?",
  'What have you shipped?',
  'Show me agent work',
  'Open to new roles?',
];
