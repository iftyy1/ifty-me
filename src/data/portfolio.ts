export type WorkGroup = 'product' | 'fun' | 'ml';

export interface WorkMetric {
  value: string;
  label: string;
}

export interface PortfolioWorkItem {
  id: string;
  group: WorkGroup;
  name: string;
  badge: string;
  company?: string;
  role: string;
  year: string;
  tagline: string;
  shortDesc: string;
  featured?: boolean;
  githubUrl?: string;
  metrics: WorkMetric[];
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
}

export const PRODUCTS: PortfolioWorkItem[] = [
  {
    id: 'teachn',
    group: 'product',
    name: 'Teachn.io',
    badge: 'Co-founded · My Company',
    company: 'Teachn.io',
    role: 'Co-Founder · Product & Growth Engineer',
    year: '2024 – Present',
    tagline: 'Hybrid human & AI tutoring platform for IB, IGCSE & A Levels',
    shortDesc:
      'My own company and product that I co-founded and took from 0 → 1—pairing a specialist multi-agent tutor with persistent student memory, mark-scheme verification, and seamless human tutor handoff.',
    featured: true,
    metrics: [
      { value: '500+', label: 'Organic students' },
      { value: '40%', label: 'Visitor-to-signup' },
      { value: 'HKD 230K+', label: 'Funding secured' },
    ],
    challenge:
      'Generic chatbots hallucinate exam grading and miss when a student is quietly losing confidence. IB, IGCSE, and A Level students needed syllabus-exact mark-scheme grading paired with effortless escalation to human tutors.',
    solution:
      'Co-founded and built Teachn.io end to end—leading discovery across students, parents, and tutors, architecting a specialist multi-agent tutor ("Nio") with persistent mastery memory and frustration detection, plus Stripe subscription tiers and automated Airwallex tutor payouts.',
    highlights: [
      'Grew organically from zero to 500+ active students with zero ad spend, converting 40% of visitors to signups.',
      'Secured HKD 230,000+ in funding across Cyberport, HKSTP, and PiCentre.',
      'Sustains 100+ concurrent active learners with FERPA & COPPA student data protection readiness.',
    ],
    stack: ['Next.js', 'Django', 'PostgreSQL', 'pgvector', 'Multi-Agent LLMs', 'Stripe', 'Airwallex'],
  },
  {
    id: 'hire-a-mind',
    group: 'product',
    name: 'Hire-a-Mind',
    badge: 'Current · Inument',
    company: 'Inument',
    role: 'Product & Innovation Specialist · Inument',
    year: 'Aug 2026 – Present',
    tagline: 'End-to-end B2B AI hiring & evaluation platform',
    shortDesc:
      'Inument’s flagship product, which I own end to end—writing specs, PRDs, and prototypes and leading 4 engineers and QA through launch across sourcing, interviews, and AI interview fraud detection.',
    metrics: [
      { value: '+90%', label: 'User satisfaction' },
      { value: '-70%', label: 'Feature delivery time' },
      { value: '4 Eng + QA', label: 'Team owned' },
    ],
    challenge:
      'Hiring teams drown in noisy screening pipelines and fragmented workflows, while users were getting lost in the legacy UI and engineering cycles were slowed by unclear specs.',
    solution:
      'Own Hire-a-Mind at Inument from discovery through production—shipped talent sourcing, multi-stage interviews, AI interview fraud detection, offer letters, and role-based analytics, while rebuilding the UI/UX end to end and unifying delivery on ClickUp.',
    highlights: [
      'Rebuilt the full UI/UX end to end, lifting user satisfaction by 90%.',
      'Cut new feature delivery time by 70% using ClickUp as the single source of truth.',
      'Run discovery calls, live prospect demos, UAT, GA4/Clarity tracking, and GDPR + SOC 2 readiness.',
    ],
    stack: ['Product Discovery', 'PRDs & Prototyping', 'AI Hiring Workflows', 'ClickUp', 'GA4 & Clarity'],
  },
  {
    id: 'naiyani',
    group: 'product',
    name: 'Naiyani',
    badge: 'Previously · Former Role',
    company: 'Naiyani',
    role: 'Former AI Product Engineer',
    year: 'Aug 2025 – Aug 2026',
    tagline: 'Agentic data research platform for Amazon sellers',
    shortDesc:
      'Where I used to work—owned all AI features and rebuilt a manual Amazon seller research platform into a multi-model agentic product with tool calling, RAG chat, and real-time SP API automation.',
    metrics: [
      { value: '+45%', label: 'User engagement' },
      { value: '-95%', label: 'Manual data errors' },
      { value: '+80%', label: 'Delivery velocity' },
    ],
    challenge:
      'Amazon sellers spent hours manually sifting through product spreadsheets and keying in supplier metrics, creating high friction and frequent human data errors.',
    solution:
      'Rebuilt the platform as a fully agentic product using multi-model LLMs, tool calling, and connectors on Azure AI Foundry and Google AI Studio, shipped a conversational RAG assistant, automated data ingestion via Amazon SP API and Keepa, and built Stripe subscription billing.',
    highlights: [
      'Shipped a conversational RAG chatbot that lifted engagement by 45% and replaced manual browsing.',
      'Automated human data entry with real-time Amazon SP API and Keepa feeds, cutting errors by 95%.',
      'Led a full UI/UX revamp, built Stripe billing & entitlements, and sped up delivery by 80%.',
    ],
    stack: ['Azure AI Foundry', 'Google AI Studio', 'RAG & Tool Calling', 'Amazon SP API', 'Stripe', 'Jira'],
  },
];

export const FUN_PROJECTS: PortfolioWorkItem[] = [
  {
    id: 'track-easy',
    group: 'fun',
    name: 'Track Easy',
    badge: 'Built for Fun',
    role: 'Side Project',
    year: '2026',
    tagline: 'AI-powered SME accounting & e-commerce order ledger',
    shortDesc:
      'A weekend-born full-stack build solving spreadsheet chaos for small online sellers—combining monthly cost ledgers, order lifecycle tracking, and AI margin insights.',
    githubUrl: 'https://github.com/iftyy1/track_easy',
    metrics: [
      { value: 'Next.js', label: 'App Router' },
      { value: 'Drizzle', label: 'Type-safe ORM' },
      { value: 'AI', label: 'Ledger summaries' },
    ],
    challenge:
      'Small online sellers juggle supplier expenses, delivery statuses, and monthly profit margins across messy spreadsheets with no live view of net profitability.',
    solution:
      'Built a clean Next.js + TypeScript + Drizzle ORM workspace uniting structured monthly expense tracking, e-commerce order operations, and natural-language AI financial summaries.',
    highlights: [
      'Unified monthly cost ledgers with live order status tracking and net margin visibility.',
      'AI-assisted anomaly spotting and plain-English financial summaries for SME owners.',
      'Clean, type-safe full-stack codebase open-sourced on GitHub.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'AI Analytics'],
  },
  {
    id: 'project-u',
    group: 'fun',
    name: 'Project U',
    badge: 'Built for Fun',
    role: 'Side Project',
    year: '2026',
    tagline: 'Verified student-only campus marketplace',
    shortDesc:
      'A fun personal build exploring a unified, verified .edu platform for university students—campus meals, dorm roommates, second-hand gear, and student openings in one place.',
    githubUrl: 'https://github.com/iftyy1/project-u',
    metrics: [
      { value: '4 Verticals', label: 'Food, dorms, gear, gigs' },
      { value: '.edu', label: 'Verified student feed' },
      { value: 'Next.js', label: 'Full-stack TS' },
    ],
    challenge:
      'University students rely on scattered Facebook groups and unverified chat threads to find dorm roommates, trade textbooks, or order homemade campus meals.',
    solution:
      'Designed and engineered a mobile-first, student-verified marketplace organizing food, peer-to-peer second-hand trading, dorm sharing, and campus gigs into one clean feed.',
    highlights: [
      'Mobile-first discovery experience tailored to trusted student communities.',
      'Multi-vertical listing architecture covering food, housing, gear, and openings.',
      'Built end to end with Next.js, TypeScript, Drizzle ORM, and Tailwind CSS.',
    ],
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'Tailwind CSS'],
  },
];

export const ML_EXPERIMENTS: PortfolioWorkItem[] = [
  {
    id: 'cmpa-net',
    group: 'ml',
    name: 'CMPA-Net',
    badge: 'ML Research · PyTorch',
    role: 'Multimodal ML Experiment',
    year: '2026',
    tagline: 'Gaze-free visual attention localization from EEG & mouse dynamics',
    shortDesc:
      'A hands-on deep learning research project fusing EEG frequency bands, cursor kinematics, and shelf context to localize concurrent product attention across 24 items—completely gaze-free at inference.',
    githubUrl: 'https://github.com/iftyy1/CMPI-Net',
    metrics: [
      { value: '24 Items', label: 'Shelf localization' },
      { value: '5-Seed', label: 'Comparative protocol' },
      { value: 'Gaze-Free', label: 'EEG + mouse fusion' },
    ],
    challenge:
      'Eye-tracking rigs are expensive and intrusive for real-world neuromarketing, yet estimating concurrent visual attention across a 24-product shelf requires fine-grained multimodal signals.',
    solution:
      'Designed AttentionCMPINet (CMPA-Net): a cross-modal PyTorch architecture fusing EEG bands, mouse kinematics, and prediction-time shelf context—using eye-tracking strictly for training labels, never at test time.',
    highlights: [
      'Localizes concurrent visual attention across 24 products without any eye tracker at inference.',
      'Validated across five-seed comparative studies and strict 16-field context protocols.',
      'Reproducible PyTorch implementation, evaluation scripts, and report published on GitHub.',
    ],
    stack: ['PyTorch', 'Python', 'EEG Signal Processing', 'Multimodal Fusion', 'Mouse Dynamics'],
  },
  {
    id: 'rice-model',
    group: 'ml',
    name: 'Aus Rice Yield',
    badge: 'ML Experiment · Remote Sensing',
    role: 'Applied ML Modeling',
    year: '2026',
    tagline: 'District-level Aus rice yield forecasting from satellite & climate telemetry',
    shortDesc:
      'An applied ML experiment predicting Bangladesh district-level Aus rice yield and production from 1,600 district-year records fusing 9 satellite vegetation indices with climate data.',
    githubUrl: 'https://github.com/iftyy1/rice-production-model',
    metrics: [
      { value: '1,600', label: 'District-years' },
      { value: '18 Signals', label: 'Satellite + climate' },
      { value: 'XGBoost', label: 'Multi-output model' },
    ],
    challenge:
      'Regional agricultural forecasting needs timely yield estimates, yet manual ground surveys arrive late and miss localized vegetation and weather shifts across districts.',
    solution:
      'Built a multi-output tree-ensemble pipeline (XGBoost & scikit-learn) trained on 1,600 district-year observations combining 9 remote-sensing indices (NDVI, EVI, LAI, FPAR, GPP, SMI) with climate telemetry.',
    highlights: [
      'Simultaneously predicts yield per hectare (M.Ton/ha) and total district production.',
      'Fuses 18 remote-sensing vegetation and climate signals spanning 2000 onward.',
      'Feature-importance diagnostics isolating soil moisture and radiation drivers.',
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'Remote Sensing', 'Jupyter'],
  },
];

export const HIGHLIGHTS = [
  {
    quote:
      '“Co-founded Teachn.io and grew it from zero to 500+ organic students with zero ad spend, 40% visitor-to-signup conversion, and HKD 230,000+ in funding.”',
    meta: 'Teachn.io · Co-Founder',
    detail: 'Cyberport, HKSTP & PiCentre backed · 100+ concurrent learners',
  },
  {
    quote:
      '“Own Inument’s Hire-a-Mind end to end—rebuilding the UI/UX for a 90% jump in user satisfaction and cutting new feature delivery time by 70%.”',
    meta: 'Hire-a-Mind · Inument',
    detail: 'Product & Innovation Specialist · Leading 4 engineers & QA',
  },
  {
    quote:
      '“At Naiyani, rebuilt a manual Amazon seller research tool into a multi-model agentic product—lifting engagement 45% and cutting manual data errors by 95%.”',
    meta: 'Naiyani · Former AI Product Engineer',
    detail: 'Azure AI Foundry, Google AI Studio, RAG, tool calling & Stripe billing',
  },
  {
    quote:
      '“Outside product work, I tinker with side projects for fun and dabble in applied ML—from EEG attention networks to satellite crop yield models.”',
    meta: 'GitHub · @iftyy1',
    detail: 'BSc Computer Science, BRAC University · Track Easy, Project U, CMPA-Net & more',
  },
];

export const FAQS = [
  {
    q: 'What roles or collaborations are you open to right now?',
    a: 'I am open to remote AI Product Manager, AI Product Engineer, and Product Engineer roles, plus select 0 → 1 AI product builds. I have nearly 3 years of experience shipping products with teams across Hong Kong, Toronto, and Dhaka.',
  },
  {
    q: 'What is your day-to-day AI and engineering stack?',
    a: 'For AI systems: Azure AI Foundry, Google AI Studio, OpenRouter, Vercel AI SDK, tool calling, pgvector RAG, and PyTorch. For web & billing: Next.js, React, TypeScript, Django, PostgreSQL, Drizzle ORM, Stripe, and Airwallex.',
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
    a: 'Book a 30-minute call via Calendly or drop a note below—I usually reply within a few hours.',
  },
];

export const AGENT_QUICK_PROMPTS = [
  "What's your stack?",
  'What have you shipped?',
  'Show me agent work',
  'Open to new roles?',
];
