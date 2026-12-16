export interface TourSlide {
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  id: 'naiyani' | 'teachn';
  name: string;
  role: string;
  title: string;
  theme: 'dark' | 'light';
  summary: string;
  badges: string[];
  slides: TourSlide[];
  caseStudy: {
    challenge: string;
    architecture: string;
    decisions: string[];
    impact: { metric: string; label: string }[];
    stack: string[];
  };
}

export interface DiveBeacon {
  id: 'inument' | 'naiyani' | 'teachn';
  num: string;
  title: string;
  subtitle: string;
  tag: string;
  desc: string;
  target: string;
  screenshot?: string;
  caseStudyId?: 'naiyani' | 'teachn';
  position: [number, number, number];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'naiyani',
    name: 'Naiyani',
    role: 'Naiyani · AI Product Engineer',
    title: 'Agentic research for Amazon sellers',
    theme: 'dark',
    summary:
      'Rebuilt a data research platform as a fully agentic product with multi-model LLMs, tool calling and connectors, plus a RAG chatbot and live Amazon SP API and Keepa data.',
    badges: ['+45% engagement', '95% fewer data errors', 'Stripe billing'],
    slides: [
      {
        label: 'Ask Naya',
        src: 'work/naiyani-ask.webp',
        alt: 'Ask Naya agent producing a product research analysis',
        caption:
          'The AI agent writes a full selling analysis and flags unreliable marketplace data before any profit math.',
      },
      {
        label: 'Search',
        src: 'work/naiyani-search.webp',
        alt: 'Naiyani natural-language product search',
        caption: 'Sellers ask in plain English or search by category, ASIN or UPC.',
      },
      {
        label: 'Product intel',
        src: 'work/naiyani-intel.webp',
        alt: 'Naiyani product card with revenue and fee estimates',
        caption:
          'Live prices, fees and revenue estimates across Amazon, Walmart, eBay and more in one card.',
      },
      {
        label: 'History',
        src: 'work/naiyani-history.webp',
        alt: 'Naiyani sales rank history chart',
        caption: 'Price and sales-rank history from Keepa for every product.',
      },
    ],
    caseStudy: {
      challenge:
        'Amazon sellers had to stitch together brittle spreadsheets, raw Keepa charts, and inconsistent marketplace feeds—leading to costly sourcing mistakes whenever listing data was suppressed or broken.',
      architecture:
        'Designed a multi-model agentic workflow on Azure AI Foundry and Google AI Studio with deterministic tool calling across Amazon SP API, Keepa historical feeds, and a pgvector-backed RAG assistant ("Ask Naya").',
      decisions: [
        'Built pre-math data sanity checks so the agent flags zero-price, suppressed, or miscategorized ASINs before projecting profit.',
        'Revamped the end-to-end UI/UX so sellers move from natural-language discovery to historical rank curves in two clicks, speeding feature delivery by 80%.',
        'Shipped production Stripe subscriptions, tier entitlements, and usage gating alongside the agentic rebuild.',
      ],
      impact: [
        { metric: '+45%', label: 'User engagement lift after RAG & agent launch' },
        { metric: '95%', label: 'Reduction in marketplace data errors' },
        { metric: '80%', label: 'Faster UI/UX delivery velocity' },
      ],
      stack: ['Azure AI Foundry', 'Google AI Studio', 'Tool Calling', 'RAG / pgvector', 'Amazon SP API', 'Keepa', 'Stripe'],
    },
  },
  {
    id: 'teachn',
    name: 'Teachn.io',
    role: 'Teachn.io · Product & Growth Engineer',
    title: 'Hybrid human and AI tutor',
    theme: 'light',
    summary:
      'Built 0 to 1 for IB, IGCSE and A Levels. Multi-agent tutor with persistent student memory, mastery verification and frustration detection.',
    badges: ['500+ users', '40% visitor-to-signup', 'HKD 230K+ raised'],
    slides: [
      {
        label: 'Learn',
        src: 'work/teachn-learn.webp',
        alt: 'Teachn.io lesson with worked examples',
        caption:
          'Bite-size lessons with worked examples, mapped to IB, IGCSE and A Level syllabuses.',
      },
      {
        label: 'Practice',
        src: 'work/teachn-practice.webp',
        alt: 'Teachn.io practice question marked against the mark scheme',
        caption: 'Past-paper questions, marked instantly against the official mark scheme.',
      },
      {
        label: 'Ask Nio',
        src: 'work/teachn-ask.webp',
        alt: 'Nio AI tutor explaining lost marks',
        caption: 'Nio, the AI tutor, explains exactly where marks were lost and what to do next.',
      },
      {
        label: 'Book a tutor',
        src: 'work/teachn-tutor.webp',
        alt: 'Teachn.io tutor booking dialog',
        caption: 'When AI is not enough, students book a human tutor in two clicks.',
      },
    ],
    caseStudy: {
      challenge:
        'Generic chatbots hallucinate exam grading and fail to notice when a student is stuck. IB, IGCSE, and A Level students needed syllabus-exact marking plus a frictionless handoff to human tutors.',
      architecture:
        'Architected specialist multi-agent hierarchies ("Nio") with persistent student mastery memory, mark-scheme verification rubrics, frustration detection, and seamless two-click booking into human sessions with Airwallex payouts.',
      decisions: [
        'Mapped bite-size lessons and worked examples directly to official syllabuses so AI feedback cites exact mark-scheme steps.',
        'Detected repeated struggle states to proactively offer structured hints or escalate to a verified human tutor.',
        'Engineered organic growth funnels achieving 40% visitor-to-signup and 500+ active students with zero paid ad spend, supporting 100+ concurrent learners.',
      ],
      impact: [
        { metric: 'HKD 230K+', label: 'Raised from Cyberport, HKSTP & PiCentre' },
        { metric: '500+', label: 'Organic users with zero ad spend' },
        { metric: '40%', label: 'Visitor-to-signup conversion rate' },
      ],
      stack: ['Next.js', 'Django', 'PostgreSQL / pgvector', 'Multi-Agent Systems', 'Persistent Memory', 'Airwallex'],
    },
  },
];

export const DIVE_BEACONS: DiveBeacon[] = [
  {
    id: 'inument',
    num: '01',
    title: 'Inument · Hire-a-Mind',
    subtitle: 'B2B AI Hiring Platform',
    tag: 'Aug 2026 – Present · Dhaka',
    desc: 'Owning Hire-a-Mind end to end—from specs and interactive prototypes to production launch with 4 engineers and QA.',
    target: '#experience',
    position: [-9.2, 2.7, -4.6],
  },
  {
    id: 'naiyani',
    num: '02',
    title: 'Naiyani · Ask Naya',
    subtitle: 'Agentic Seller Intelligence',
    tag: '+45% Engagement · 95% Fewer Errors',
    desc: 'Rebuilt an Amazon seller research platform as a multi-model agentic product with tool calling, RAG, SP API, Keepa & Stripe billing.',
    target: '#work',
    screenshot: 'work/naiyani-ask.webp',
    caseStudyId: 'naiyani',
    position: [0.0, 3.3, -9.2],
  },
  {
    id: 'teachn',
    num: '03',
    title: 'Teachn.io · Nio Tutor',
    subtitle: 'Hybrid Human + AI Tutor',
    tag: '500+ Users · HKD 230K+ Raised',
    desc: 'Built 0 to 1 for IB, IGCSE & A Levels. Multi-agent tutor with persistent student memory, mastery checks & 40% visitor-to-signup.',
    target: '#work',
    screenshot: 'work/teachn-learn.webp',
    caseStudyId: 'teachn',
    position: [9.2, 2.7, -4.4],
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    kicker: '01 / DISCOVERY → LAUNCH',
    title: 'Product management',
    desc: 'Discovery, PRDs, user stories and acceptance criteria engineers can act on, backlogs in Jira and ClickUp, and UAT.',
  },
  {
    num: '02',
    kicker: '02 / MULTI-MODEL SYSTEMS',
    title: 'Agentic AI',
    desc: 'Multi-model LLMs, tool calling, RAG and multi-agent systems with persistent memory and structured handoffs.',
  },
  {
    num: '03',
    kicker: '03 / REVENUE & TRACTION',
    title: 'Growth and monetization',
    desc: 'Organic funnels, Stripe subscriptions and entitlements, Airwallex payouts, and fundraising.',
  },
];

export const EXPERIENCE = [
  {
    date: 'Aug 2026 – present',
    role: 'Product and Innovation Specialist, Inument',
    desc: 'Own Hire-a-Mind end to end, from specs and prototypes to launch with 4 engineers and QA. Dhaka.',
  },
  {
    date: 'Aug 2025 – Aug 2026',
    role: 'AI Product Engineer, Naiyani',
    desc: 'Owned all AI features and rebuilt the platform as an agentic product on Azure AI Foundry and Google AI Studio. Remote, Toronto.',
  },
  {
    date: 'Jan 2024 – present',
    role: 'Product & Growth Engineer, Teachn.io',
    desc: 'Built the platform 0 to 1, grew it to 500+ users with zero ad spend and secured funding. Remote, Hong Kong.',
  },
  {
    date: 'Education',
    role: 'BSc Computer Science, BRAC University',
    desc: '',
  },
];

export const STATS = [
  {
    count: 230000,
    prefix: 'HKD ',
    suffix: '+',
    tail: ' raised',
    fallback: 'HKD 230,000+ raised',
    sub: 'Cyberport, HKSTP and PiCentre, for Teachn.io',
  },
  {
    count: 500,
    prefix: '',
    suffix: '+',
    tail: ' users, zero ad spend',
    fallback: '500+ users, zero ad spend',
    sub: '40% visitor-to-signup, 100+ concurrent students',
  },
  {
    count: 80,
    prefix: '',
    suffix: '%',
    tail: ' faster delivery',
    fallback: '80% faster delivery',
    sub: 'After the Naiyani UI/UX revamp',
  },
  {
    count: null,
    prefix: '',
    suffix: '',
    tail: '',
    fallback: 'Compliance ready',
    sub: 'GDPR, SOC 2, FERPA and COPPA',
  },
];

export const AGENT_PRESETS = [
  {
    label: "What's your stack?",
    lead: 'Hosted models, a modern web stack and real billing.',
    badge: 'Stack',
    items: [
      'AI: Azure AI Foundry, OpenRouter, Vercel AI SDK',
      'Web: Next.js, Django, PostgreSQL with pgvector',
      'Payments: Stripe and Airwallex',
    ],
  },
  {
    label: 'What have you shipped?',
    lead: 'Three AI products, each taken from discovery to launch.',
    badge: '3 products',
    items: [
      'Hire-a-Mind: B2B AI hiring platform',
      'Naiyani: agentic research for Amazon sellers',
      'Teachn.io: hybrid AI tutor, 500+ users',
    ],
  },
  {
    label: 'Show me agent work',
    lead: 'Two agentic rebuilds, each in production.',
    badge: 'Agentic',
    items: [
      'Teachn.io: specialist agent hierarchies with memory',
      'Naiyani: multi-model LLMs, tools and connectors',
      'RAG chatbot that lifted engagement 45%',
    ],
  },
  {
    label: 'Open to new roles?',
    lead: 'Yes, with remote teams.',
    badge: 'Available',
    items: [
      'AI Product Manager',
      'AI Product Engineer or Product Engineer',
      'Based in Dhaka, UTC+6',
    ],
  },
  {
    label: '',
    lead: 'I know four topics. Try one of these:',
    badge: 'Try asking',
    items: ["What's your stack?", 'What have you shipped?', 'Show me agent work'],
  },
];
