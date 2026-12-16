export type ProjectVisualType =
  | 'teachn'
  | 'hireamind'
  | 'cmpa'
  | 'trackeasy'
  | 'projectu'
  | 'rice';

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
    shortDesc:
      'Hybrid human & AI tutor built 0 → 1 for IB, IGCSE & A Levels. 500+ organic users, HKD 230K+ raised.',
    role: 'Product & Growth Engineer',
    year: '2024 – Present',
    visualType: 'teachn',
    layout: 'wide',
    challenge:
      'Generic chatbots hallucinate exam grading and miss when a student is quietly losing confidence. IB, IGCSE, and A Level students needed syllabus-exact mark-scheme grading paired with effortless escalation to human tutors.',
    solution:
      'Architected a specialist multi-agent tutor ("Nio") with persistent student mastery memory, mark-scheme verification, frustration detection, and two-click human tutor booking backed by Airwallex payouts.',
    highlights: [
      'Grew organically to 500+ active students with zero paid ad spend and 40% visitor-to-signup.',
      'Secured HKD 230,000+ in funding from Cyberport, HKSTP, and PiCentre.',
      'Handles 100+ concurrent learners with GDPR, FERPA, and COPPA compliance readiness.',
    ],
    stack: ['Next.js', 'Django', 'PostgreSQL', 'pgvector', 'Multi-Agent LLMs', 'Airwallex'],
  },
  {
    id: 'cmpa-net',
    name: 'CMPA-Net',
    category: 'Multimodal AI Research',
    shortDesc:
      'Cross-modal neural network for gaze-free product attention localization from EEG & mouse dynamics.',
    role: 'ML Researcher & Author',
    year: '2026',
    visualType: 'cmpa',
    layout: 'tall',
    githubUrl: 'https://github.com/iftyy1/CMPI-Net',
    challenge:
      'Eye-tracking rigs are expensive and intrusive for real-world neuromarketing, yet estimating concurrent visual attention across a 24-product shelf demands fine-grained multimodal signals.',
    solution:
      'Designed CMPA-Net (AttentionCMPINet): a cross-modal architecture fusing EEG bands, cursor kinematics, and prediction-time shelf context—using eye tracking strictly for supervision labels, never as a test-time predictor.',
    highlights: [
      'Localizes concurrent attention across 24 products completely gaze-free at inference.',
      'Validated across five-seed comparative studies and strict 16-field context protocols.',
      'Full reproducible model code, evaluation protocols, and submission report on GitHub.',
    ],
    stack: ['PyTorch', 'Python', 'EEG Signal Processing', 'Multimodal Fusion', 'Mouse Dynamics'],
  },
  {
    id: 'hire-a-mind',
    name: 'Hire-a-Mind',
    category: 'B2B AI Hiring · Inument',
    shortDesc:
      'End-to-end B2B AI hiring platform owned from discovery & specs through launch with 4 engineers and QA.',
    role: 'Product & Innovation Specialist',
    year: 'Aug 2026 – Present',
    visualType: 'hireamind',
    layout: 'medium',
    challenge:
      'Hiring teams drown in unstructured resumes and noisy screening calls, while engineering teams need crystal-clear specs and fast prototyping loops to ship reliable AI evaluation workflows.',
    solution:
      'Own Hire-a-Mind end to end at Inument—leading product discovery, PRDs, interactive prototypes, backlog execution, and UAT alongside 4 engineers and QA in Dhaka.',
    highlights: [
      'Full-lifecycle product ownership from initial discovery to production release.',
      'Designed structured AI candidate evaluation and screening pipelines with human-in-the-loop review.',
      'Aligned cross-functional engineering and QA sprints for fast, predictable shipping.',
    ],
    stack: ['Product Discovery', 'PRDs & Prototyping', 'LLM Workflows', 'Jira / ClickUp', 'UAT'],
  },
  {
    id: 'track-easy',
    name: 'Track Easy',
    category: 'AI Accounting & Commerce',
    shortDesc:
      'SME accounting software with AI-powered business analytics, monthly cost tracking & e-commerce order ops.',
    role: 'Product Engineer',
    year: '2026',
    visualType: 'trackeasy',
    layout: 'wide',
    githubUrl: 'https://github.com/iftyy1/track_easy',
    challenge:
      'Online sellers and small businesses rely on fragmented spreadsheets for supplier expenses, order tracking, and monthly profit margins without real-time visibility.',
    solution:
      'Engineered an end-to-end Next.js + TypeScript + Drizzle ORM platform combining structured monthly expense ledgers, e-commerce order lifecycle tracking, and AI-powered business analytics.',
    highlights: [
      'Unified monthly cost ledgers with real-time order tracking and net margin visibility.',
      'AI-powered anomaly spotting and natural-language financial summaries for SME owners.',
      'Type-safe full-stack architecture on Next.js App Router and Drizzle ORM.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'AI Analytics', 'PostgreSQL'],
  },
  {
    id: 'project-u',
    name: 'Project U',
    category: 'Campus Marketplace',
    shortDesc:
      'Nationwide verified student-only platform for campus food, second-hand gear, dorm sharing & openings.',
    role: 'Creator & Engineer',
    year: '2026',
    visualType: 'projectu',
    layout: 'tall',
    githubUrl: 'https://github.com/iftyy1/project-u',
    challenge:
      'University students rely on scattered social groups and unverified chat threads to find dorm roommates, trade textbooks, or order homemade campus meals.',
    solution:
      'Built a unified, verified student-only marketplace with structured listings for food, peer-to-peer second-hand trading, dorm sharing, and campus job openings.',
    highlights: [
      'Mobile-first discovery experience built specifically for trusted student communities.',
      'Multi-vertical marketplace covering food, housing, second-hand items, and openings.',
      'Built cleanly with Next.js, TypeScript, and Drizzle ORM.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'Marketplace UX', 'Tailwind CSS'],
  },
  {
    id: 'rice-model',
    name: 'Aus Rice Yield',
    category: 'Remote Sensing ML',
    shortDesc:
      'Predicting district-level Aus rice yield across Bangladesh from satellite vegetation & climate data.',
    role: 'ML Engineer',
    year: '2026',
    visualType: 'rice',
    layout: 'wide',
    githubUrl: 'https://github.com/iftyy1/rice-production-model',
    challenge:
      'Regional agricultural planning in Bangladesh needs timely crop yield forecasts, yet manual ground surveys arrive late and miss micro-climate swings across districts.',
    solution:
      'Built a multi-output tree-ensemble pipeline (XGBoost & scikit-learn) trained on 1,600 district-year observations fusing 9 satellite indices (NDVI, EVI, LAI, FPAR, GPP, SMI) with climate telemetry.',
    highlights: [
      'Simultaneously predicts yield per hectare (M.Ton/ha) and total district production.',
      'Fuses 18 remote-sensing vegetation and climate signals spanning 2000 onward.',
      'Feature-importance diagnostics isolating soil moisture and radiation drivers.',
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'Remote Sensing', 'Jupyter'],
  },
];

export const HERO_FEATURED = [
  { id: 'teachn', name: 'Teachn.io', subtitle: 'Hybrid AI tutor', code: 'TN' },
  { id: 'cmpa-net', name: 'CMPA-Net', subtitle: 'Multimodal EEG AI', code: 'CM' },
  { id: 'hire-a-mind', name: 'Hire-a-Mind', subtitle: 'B2B AI hiring', code: 'HM' },
  { id: 'track-easy', name: 'Track Easy', subtitle: 'AI SME accounting', code: 'TE' },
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
      '“Rebuilt a white-label B2B AI research platform into a multi-model agentic product—lifting engagement 45% and cutting data errors by 95%.”',
    meta: 'White-Label B2B AI · Toronto (Remote)',
    detail: 'Azure AI Foundry, Google AI Studio, RAG, tool calling & Stripe billing',
  },
  {
    quote:
      '“Own Hire-a-Mind end to end—from user discovery, PRDs, and prototypes through sprint delivery with 4 engineers and QA.”',
    meta: 'Inument · Dhaka',
    detail: 'Product & Innovation Specialist · Aug 2026 – Present',
  },
  {
    quote:
      '“Shipping applied ML research and full-stack software in the open—from gaze-free EEG attention networks to satellite crop modeling.”',
    meta: 'GitHub · @iftyy1',
    detail: 'BSc Computer Science, BRAC University · GDPR, SOC 2, FERPA & COPPA ready',
  },
];

export const TEAMS_GRID = [
  { name: 'Inument', style: 'sans-bold' },
  { name: 'Teachn.io', style: 'serif-clean' },
  { name: 'Hire-a-Mind', style: 'sans-tight' },
  { name: 'Naiyani · B2B', style: 'mono-bold' },
  { name: 'CMPA-Net', style: 'mono-clean' },
  { name: 'Track Easy', style: 'sans-clean' },
  { name: 'Project U', style: 'sans-upper' },
  { name: 'Your product next', style: 'muted-cta' },
];

export const PILLARS = [
  {
    id: 'product',
    label: 'Product',
    headline: 'Discovery to launch, one owner.',
    desc: 'PRDs, interactive prototypes, crisp acceptance criteria engineers can act on, backlogs in Jira & ClickUp, and rigorous UAT.',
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
    desc: 'Production TypeScript, Next.js, React, Django, PostgreSQL, Drizzle ORM, and PyTorch/XGBoost pipelines engineered cleanly end to end.',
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
    a: 'I am open to remote AI Product Manager, AI Product Engineer, and Product Engineer roles, plus select freelance 0 → 1 AI product builds. I am based in Dhaka (UTC+6) with nearly 3 years of remote experience across Toronto, Hong Kong, and Dhaka.',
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
