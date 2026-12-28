export interface NavItem {
  id: string;
  index: string;
  label: string;
  subtitle?: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  technologies: string[];
  achievements: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  artwork?: string;
  artworkAlt?: string;
  stack: string[];
  problem: string;
  architectureSummary: string;
  engineeringDecisions: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  layout: 'featured' | 'left' | 'right' | 'grid';
}

export interface SkillEntry {
  name: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  items: SkillEntry[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  verificationUrl: string;
}

export const PROFILE = {
  name: 'Aayush Srivastava',
  initials: 'AS',
  roleLine: 'Full Stack Developer  ·  Backend Engineer  ·  AI Enthusiast',
  headline: 'Engineering ideas into intelligent digital experiences.',
  intro:
    "I'm a Computer Science student and software developer building scalable backend systems, full-stack applications and AI-powered products.",
  email: 'aayushsrivastava200315@gmail.com',
  location: 'Lucknow, India',
  statusLabel: 'Software Developer Trainee @ LRS Service',
  contactSheetId: '1gdDcHVU-Lq_wPUrVvzOzzCXKxigPpCbV8wyQ0Is2Vs0',
  contactWebhookUrl: (import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL ?? '').trim(),
  /**
   * Optional verified links — leave empty string if you don't want the link
   * rendered. No placeholder or fabricated URLs are used anywhere in the UI.
   * To enable direct PDF download, place Aayush_Srivastava_P.pdf in
   * `public/resume/Aayush_Srivastava_P.pdf` and set `resumePdf` below.
   */
  links: {
    github: 'https://github.com/AayushSrivastava15',
    linkedin: 'https://www.linkedin.com/in/aayush-srivastava-a50692290/',
    resumePdf: '', // Drop Aayush_Srivastava_P.pdf in public/resume/ and set '/resume/Aayush_Srivastava_P.pdf'
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', index: '01', label: 'ABOUT', href: '#about' },
  { id: 'work', index: '02', label: 'WORK', href: '#work' },
  { id: 'experience', index: '03', label: 'EXPERIENCE', href: '#experience' },
  {
    id: 'skills',
    index: '04',
    label: 'EXPERTISE',
    subtitle: 'SERVICES / EXPERTISE',
    href: '#skills',
  },
  { id: 'research', index: '05', label: 'RESEARCH', href: '#research' },
  { id: 'contact', index: '06', label: 'CONTACT', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Backend Engineering',
    description:
      'Designing production REST APIs in Spring Boot and FastAPI with JWT authentication, role-based access control, query tuning and resilient third-party integrations.',
  },
  {
    index: '02',
    title: 'Full-Stack Applications',
    description:
      'Building end-to-end web products with React, Next.js, TypeScript, Express and PostgreSQL—focused on clean data flow, clear hierarchy and maintainable architecture.',
  },
  {
    index: '03',
    title: 'AI & RAG Systems',
    description:
      'Engineering retrieval-augmented pipelines with hybrid BM25 and dense vector search, cross-encoder reranking, conversational memory, query rewriting and source citations.',
  },
  {
    index: '04',
    title: 'Software Architecture',
    description:
      'Structuring multi-tenant platforms, rule engines, usage quota enforcement and CI/CD workflows that hold up cleanly under real production constraints.',
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'lrs-service',
    company: 'LRS Service',
    role: 'Software Developer Trainee',
    period: 'Feb 2026 — Present',
    location: 'India',
    type: 'Full-Time Trainee',
    technologies: ['Spring Boot', 'MySQL', 'REST APIs', 'Docker', 'GitHub Actions'],
    achievements: [
      'Developed production REST APIs serving core application workflows using Spring Boot and MySQL.',
      'Implemented JWT authentication and role-based access control (RBAC) across protected service endpoints.',
      'Improved endpoint latency by approximately 35% through targeted database indexing and Hibernate query optimization.',
      'Integrated third-party APIs with retry and circuit-breaker logic to harden external dependency reliability.',
      'Worked with Docker containerization, CI/CD pipelines and automated GitHub Actions workflows.',
    ],
  },
  {
    id: 'nic-gov',
    company: 'National Informatics Centre (NIC), Government of India',
    role: 'Software Engineer Intern',
    period: 'Jun 2025 — Aug 2025',
    location: 'India',
    type: 'Government Engineering Internship',
    technologies: ['Spring Boot', 'Java', 'Rule Engine', 'HTML', 'CSS', 'JavaScript'],
    achievements: [
      'Independently developed a citizen-facing pension eligibility portal engineered for clear policy evaluation.',
      'Built structured rule-engine logic to evaluate eligibility criteria across multiple government schemes.',
      'Supported more than 10,000 citizen queries with predictable, policy-compliant evaluation responses.',
      'Developed a responsive, accessibility-conscious interface designed for wide public usability.',
      'Worked with policy-driven business logic and government data-handling standards.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-intelligence',
    slug: 'rag-intelligence',
    index: '01',
    title: 'RAG Intelligence Platform',
    tagline:
      'Hybrid retrieval-augmented generation workspace combining BM25 lexical search, dense vectors, cross-encoder reranking and streaming citations.',
    category: 'AI & Retrieval Systems',
    artwork: '/assets/rag-intelligence-art.svg',
    artworkAlt:
      'Abstract dark obsidian 3D semantic vector lattice illuminated with subtle violet and white filaments',
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Ollama', 'Firebase'],
    problem:
      'Standard single-pass vector RAG frequently misses exact technical terms, loses multi-turn intent, and streams ungrounded answers without transparent provenance.',
    architectureSummary:
      'Built around a modular FastAPI ingestion and query pipeline pairing ChromaDB dense embeddings with BM25 lexical scoring, reranked by a cross-encoder before streaming grounded responses over Server-Sent Events.',
    engineeringDecisions: [
      'Combined BM25 and dense vector retrieval to capture both exact identifiers and semantic context in a unified candidate pool.',
      'Added cross-encoder reranking after initial recall to sharpen top-k relevance before context assembly.',
      'Implemented LLM-based query rewriting with conversational memory so follow-up questions resolve cleanly without manual context repetition.',
      'Streamed responses via Server-Sent Events (SSE) with inline source citations to keep perceived latency low and answers verifiable.',
    ],
    features: [
      'Hybrid BM25 and dense vector retrieval',
      'Cross-encoder reranking stage',
      'Conversational multi-turn memory',
      'LLM-based query rewriting',
      'Server-Sent Events (SSE) live streaming',
      'Verifiable source citations',
      'Live document ingestion dashboard',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/RAG-intelligence-platform',
    liveUrl: '',
    layout: 'featured',
  },
  {
    id: 'people-journey',
    slug: 'people-journey',
    index: '02',
    title: 'People Journey',
    tagline:
      'Full-stack employee onboarding and offboarding platform organizing lifecycle milestones, exit workflows and role-guarded access.',
    category: 'Full-Stack Web Platform',
    artwork: '/assets/people-journey-art.svg',
    artworkAlt:
      'Minimalist dark obsidian sculptural ribbons and concentric orbital pathways with soft violet rim light',
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Firebase Authentication'],
    problem:
      'Employee transitions often scatter onboarding tasks, milestone touchpoints and exit feedback across spreadsheets and emails with inconsistent access control.',
    architectureSummary:
      'Separates a typed React client from an Express API backed by PostgreSQL relational modeling, authenticating users via Firebase Google Sign-In and enforcing role-guarded routes.',
    engineeringDecisions: [
      'Used PostgreSQL relational schemas to keep employee state, onboarding milestones and exit interview records strongly consistent.',
      'Integrated Firebase Authentication with Google sign-in and enforced role-guarded routes on sensitive HR lifecycle views.',
      'Unified onboarding and offboarding into one cohesive lifecycle model to eliminate fragmented tooling.',
    ],
    features: [
      'Structured employee onboarding workflows',
      'End-to-end offboarding management',
      'Automated milestone messages',
      'Exit interview collection and tracking',
      'Google sign-in via Firebase Authentication',
      'Role-guarded frontend and API routes',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/People-Journey',
    liveUrl: 'https://people-journey-hr.onrender.com/',
    layout: 'left',
  },
  {
    id: 'aegisflow',
    slug: 'aegisflow',
    index: '03',
    title: 'AegisFlow',
    tagline:
      'Multi-tenant enterprise SaaS license management and telemetry suite with cryptographic keys, quota enforcement, REST validation gateway and 48-point node health heatmaps.',
    category: 'Multi-Tenant SaaS Infrastructure',
    artwork: '/assets/aegisflow-art.svg',
    artworkAlt:
      'Precision dark cryptographic prism crafted from matte black anodized metal and smoked glass refracting violet beams',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zustand', 'Cloud Firestore', 'Tailwind CSS'],
    problem:
      'SaaS teams shipping commercial products need centralized tenant-isolated licensing, seat quotas, validation endpoints and live server heartbeat visibility without rebuilding infrastructure per product.',
    architectureSummary:
      'Built with Next.js 16 (App Router / Turbopack), React 19, Zustand and Cloud Firestore partitioned strictly by companyId, exposing POST /api/licenses/validate and POST /api/heartbeat plus self-pruning telemetry logs.',
    engineeringDecisions: [
      'Partitioned products, customers, licenses, heartbeats and audit logs per tenant using companyId scopes and RBAC roles (owner, admin, manager, viewer).',
      'Built automated expiry, suspension and quota checks into the REST validation gateway with immutable audit logging.',
      'Added a 48-point node heartbeat heatmap and background pruning of logs older than 24 hours to stay lean on Firestore storage.',
    ],
    features: [
      'Multi-tenant companyId isolation & RBAC',
      'REST license validation & heartbeat APIs',
      '48-point live node telemetry heatmap',
      'Built-in telemetry simulator modal',
      'Tiered usage & billing quota enforcement',
      'Automatic expiry & suspension overrides',
      'Self-cleaning 24h Firestore log pruning',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/AegisFlow-',
    liveUrl: '',
    layout: 'right',
  },
];

export const GITHUB_PROJECTS: ProjectItem[] = [
  {
    id: 'certificate-showcase',
    slug: 'certificate-showcase',
    index: '04',
    title: 'Certificate Showcase Portal',
    tagline:
      'Dedicated edge-deployed credential archive showcasing verified engineering, cloud, DevOps and AI certifications with one-click verification links.',
    category: 'Live Edge Portal',
    stack: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers', 'Tailwind CSS'],
    problem:
      'Verified certificates scattered across emails, PDFs and separate issuer portals are slow for recruiters to review and confirm.',
    architectureSummary:
      'High-performance Next.js and TypeScript archive served on Cloudflare Workers for minimal edge latency, pairing curated milestones with direct issuer verification links.',
    engineeringDecisions: [
      'Deployed on Cloudflare Workers edge infrastructure for rapid global delivery.',
      'Organized certifications cleanly with direct issuer verification URLs and credential IDs.',
      'Kept the interface fast, responsive and uncluttered across desktop and mobile.',
    ],
    features: [
      'Curated archive of verified credentials',
      'Direct one-click issuer verification links',
      'Cloudflare Workers edge deployment',
      'Responsive credential inspection UI',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/aayush-certificate-showcase',
    liveUrl: 'https://certs.aayushsrivastava.workers.dev/',
    layout: 'grid',
  },
  {
    id: 'querymind-ai',
    slug: 'querymind-ai',
    index: '05',
    title: 'QueryMind AI',
    tagline:
      'Cross-platform natural-language SQL interface for Oracle and PostgreSQL separating untrusted AI SQL generation from deterministic SQL governance.',
    category: 'AI & Backend Governance',
    stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'Oracle', 'PostgreSQL'],
    problem:
      'Letting LLMs execute raw natural-language-generated SQL directly against production relational databases introduces injection, schema-drift and destructive-query risks.',
    architectureSummary:
      'Modular monorepo combining a Spring Boot (Java 21 + Maven) backend API and React + TypeScript Vite frontend, anchored by strict boundary docs, SRS and ADRs separating generation from deterministic SQL governance.',
    engineeringDecisions: [
      'Isolated untrusted LLM SQL generation from deterministic validation and governance layers.',
      'Designed around modular backend boundaries supporting both Oracle and PostgreSQL dialects.',
      'Maintained architecture decision records (ADRs) and explicit module specs alongside source code.',
    ],
    features: [
      'Natural-language SQL interface for Oracle & PostgreSQL',
      'Separation of AI SQL generation and SQL governance',
      'Spring Boot (Java 21) modular monolith backend',
      'React + TypeScript + Vite web application',
      'Health-checked REST API (/api/v1/health)',
      'Structured SRS, ADRs and module specifications',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/QueryMind-AI',
    liveUrl: '',
    layout: 'grid',
  },
  {
    id: 'rightful',
    slug: 'rightful',
    index: '06',
    title: 'Rightful (License Hub)',
    tagline:
      'Open-source multi-tenant software licensing platform with Ed25519 cryptographically signed entitlements, HMAC-SHA-256 keys, node-locking and device heartbeats.',
    category: 'Open-Source Security Platform',
    stack: ['Java', 'Spring Boot 3.4', 'React 19', 'TypeScript', 'Supabase JWT', 'Tailwind v4'],
    problem:
      'Freelancers and small software teams need a turnkey, open-source way to issue individual or company seat-based licenses, lock activations to devices and revoke access instantly.',
    architectureSummary:
      'Modular monolith monorepo pairing a React 19 + TypeScript + shadcn/ui client with a Spring Boot 3.4 backend organized across 14 domain modules (identity, workspace, product, plan, licensing, activation, validation, audit).',
    engineeringDecisions: [
      'Used Ed25519 cryptographic key pairs to mint verifiable offline/online entitlements per product.',
      'Hashed stored license keys with HMAC-SHA-256 and enforced seat counts via device fingerprinting.',
      'Secured multi-tenant workspaces with Spring Security and Supabase JWT verification.',
    ],
    features: [
      'Multi-tenant workspace isolation & RBAC',
      'Ed25519 signed offline/online entitlements',
      'HMAC-SHA-256 license key hashing',
      'Device fingerprinting & node-locking',
      'Individual & company seat-based plans',
      'Immutable audit trails & outgoing webhooks',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/Rightfull',
    liveUrl: '',
    layout: 'grid',
  },
  {
    id: 'zentro',
    slug: 'zentro',
    index: '07',
    title: 'Zentro',
    tagline:
      'Multi-retailer shopping intelligence platform with cross-store search, side-by-side comparison, curated deals feed, price-drop alerts and hybrid admin CMS.',
    category: 'Live Web Platform',
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    problem:
      'Shoppers comparing electronics across multiple online retailers face fragmented pricing, inconsistent specs and noisy discount claims.',
    architectureSummary:
      'Hybrid deployment separating the Vercel-hosted public storefront from a local-only administrative CMS excluded via .vercelignore to protect scraping and bulk-import endpoints.',
    engineeringDecisions: [
      'Excluded /admin and /api/admin/* from public production deployments using .vercelignore for tighter security.',
      'Built side-by-side spec comparison and price-watch email alerts for target prices.',
      'Included both dark and light themes with transparent affiliate disclosure routing.',
    ],
    features: [
      'Multi-category intelligent product search',
      'Side-by-side spec & price comparison hub',
      'Dynamic deals feed with coupon discovery',
      'Authenticated Price Watch drop alerts',
      'Local-only administrative import CMS',
      'Live production deployment on Vercel',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/Zentro',
    liveUrl: 'https://zentro-seven.vercel.app',
    layout: 'grid',
  },
  {
    id: 'multi-agent-researcher',
    slug: 'multi-agent-researcher',
    index: '08',
    title: 'Multi-Agent AI Researcher',
    tagline:
      'Autonomous 4-agent pipeline that searches the web, scrapes sources, writes structured 7-section reports and critiques its own output on 5 quality dimensions.',
    category: 'Agentic AI Pipeline',
    stack: ['Python', 'LangChain', 'Groq LLaMA 3.3', 'Tavily', 'BeautifulSoup', 'React'],
    problem:
      'Single-prompt AI research summaries often cite shallow snippets without reading full pages or verifying analytical rigor.',
    architectureSummary:
      'Orchestrates four specialized agents sequentially — Search (Tavily), Reader (BeautifulSoup with retries), Writer (Groq LLaMA 3.3 70B) and Critic — exporting critiqued Markdown reports to output/report.md.',
    engineeringDecisions: [
      'Split research into Search, Reader, Writer and Critic roles for clearer quality evaluation and debugging.',
      'Used Groq LLaMA 3.3 70B for fast long-form synthesis with explicit critic scoring across 5 dimensions.',
      'Built HTTP scraping retries and rich structured terminal logging around external web lookups.',
    ],
    features: [
      'Tavily-powered autonomous web search agent',
      'BeautifulSoup content reader & cleaner',
      'Structured 7-section report writer agent',
      '5-dimension automated critic evaluator',
      'Auto-export to output/report.md',
      'Color-coded rich terminal pipeline UI',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/Multi-Agent-Researcher',
    liveUrl: '',
    layout: 'grid',
  },
  {
    id: 'medvault',
    slug: 'medvault',
    index: '09',
    title: 'MedVault',
    tagline:
      'Personal Health Record (PHR) monorepo pairing a cross-platform Flutter app (Riverpod, GoRouter) with a JWT-secured Spring Boot backend for medical records and family tracking.',
    category: 'Full-Stack Mobile & Backend',
    stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Spring Boot', 'Java', 'JWT'],
    problem:
      'Personal and family medical histories, prescriptions and appointment reminders are frequently lost across physical folders and disconnected hospital portals.',
    architectureSummary:
      'Clean monorepo housing a Flutter mobile/web client (feature repositories, Riverpod state, GoRouter navigation) connected to a layered Spring Boot REST API with DTOs, JPA repositories, custom exception handling and JWT filters.',
    engineeringDecisions: [
      'Structured the Flutter frontend into distinct api, controllers, models, providers, repositories and routes layers.',
      'Protected medical record endpoints with stateless JWT authentication filters in Spring Boot.',
      'Designed schema support for family profiles, medication reminders and AI report insights.',
    ],
    features: [
      'Secure personal & family health record storage',
      'Health metrics, medication & appointment reminders',
      'AI-powered insights from uploaded reports',
      'Cross-platform Flutter UI (Riverpod + GoRouter)',
      'Spring Boot REST API with JWT security filters',
      'One-click setup script for monorepo dependencies',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/Medvault',
    liveUrl: '',
    layout: 'grid',
  },
  {
    id: 'ai-notification-router',
    slug: 'ai-notification-router',
    index: '10',
    title: 'AI Notification Router',
    tagline:
      'Multimodal WhatsApp notification routing engine built for HackerRank Orchestrate (Aug 2026) deciding notify, digest or mute using deterministic rules, BM25 and GPT-4o.',
    category: 'HackerRank Orchestrate · Multimodal AI',
    stack: ['Python', 'OpenAI GPT-4o', 'Okapi BM25', 'Tesseract OCR', 'Whisper ASR'],
    problem:
      'Constant group chats, promotional spam, voice notes and urgent alerts cause notification fatigue when every message interrupts users equally.',
    architectureSummary:
      'Fuses 13 relational CSV datasets with pre-cached OCR text (Tesseract) and voice transcripts (Whisper), runs deterministic security/scam pre-filters, retrieves historical context via Okapi BM25, scores fatigue load and routes via GPT-4o.',
    engineeringDecisions: [
      'Applied deterministic security & scam pre-LLM rules to block spoofing and prompt injections before model calls.',
      'Indexed OCR posters, voice-note transcripts and past reactions inside Okapi BM25 for personalized context retrieval.',
      'Modeled daily user fatigue load to adaptively demote non-urgent alerts to digest summaries.',
    ],
    features: [
      '13-CSV relational context fusion engine',
      'Pre-cached Tesseract OCR & Whisper ASR pipeline',
      'Deterministic pre-LLM scam & spoofing filter',
      'Okapi BM25 multimodal evidence retrieval',
      'Dynamic user fatigue modeling & trust overrides',
      'Structured GPT-4o notify / digest / mute routing',
    ],
    githubUrl: 'https://github.com/AayushSrivastava15/Message-Detection',
    liveUrl: '',
    layout: 'grid',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    description: 'Core languages used across backend services, web apps, AI pipelines and mobile experiments.',
    items: [
      { name: 'Java', note: 'Spring Boot services, OOP design & rule engines' },
      { name: 'Python', note: 'FastAPI backends, LangChain & RAG workflows' },
      { name: 'SQL', note: 'Relational modeling, indexing & query optimization' },
      { name: 'JavaScript', note: 'Interactive web interfaces & Express APIs' },
      { name: 'TypeScript', note: 'Type-safe React, Next.js & API contracts' },
      { name: 'Dart', note: 'Cross-platform Flutter mobile development' },
      { name: 'HTML5', note: 'Semantic, accessible document structure' },
      { name: 'CSS3', note: 'Responsive layout, motion & modern styling' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    shortLabel: 'Frontend',
    description: 'Component-driven web and cross-platform interfaces focused on clarity, responsiveness and state hygiene.',
    items: [
      { name: 'React', note: 'Modular UI architecture & custom hooks' },
      { name: 'Next.js', note: 'App Router, full-stack TypeScript SaaS UIs' },
      { name: 'Flutter', note: 'Cross-platform mobile UI engineering' },
      { name: 'Zustand', note: 'Lightweight predictable client state' },
      { name: 'Riverpod', note: 'Reactive state management in Flutter' },
      { name: 'GoRouter', note: 'Declarative mobile navigation routing' },
      { name: 'Tailwind CSS', note: 'Design-token-driven obsidian UI systems' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Engineering',
    shortLabel: 'Backend',
    description: 'Production API services, authentication layers, ORM tuning and policy-driven business logic.',
    items: [
      { name: 'Spring Boot', note: 'Production REST APIs & enterprise services' },
      { name: 'Spring Security', note: 'JWT auth flows & role-based access control' },
      { name: 'Spring Data JPA', note: 'Repository abstractions & relational access' },
      { name: 'Hibernate', note: 'ORM mapping & query performance optimization' },
      { name: 'FastAPI', note: 'High-speed async Python & SSE AI endpoints' },
      { name: 'Express', note: 'Lightweight REST APIs for full-stack apps' },
      { name: 'REST APIs', note: 'Versioned contracts, error handling & retries' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Vector Stores',
    shortLabel: 'Databases',
    description: 'Relational engines, real-time document stores and embedding indices supporting modern applications.',
    items: [
      { name: 'MySQL', note: 'Indexed schemas & production query tuning' },
      { name: 'PostgreSQL', note: 'Relational integrity & lifecycle data modeling' },
      { name: 'Firebase/Firestore', note: 'Auth, real-time sync & multi-tenant records' },
      { name: 'ChromaDB', note: 'Dense vector storage for hybrid RAG retrieval' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & LLM Systems',
    shortLabel: 'AI / LLM',
    description: 'Applied LLM engineering spanning retrieval pipelines, agentic orchestration and local/hosted inference.',
    items: [
      { name: 'LangChain', note: 'Composable retrieval & prompt chains' },
      { name: 'RAG', note: 'Hybrid BM25 + vector search with reranking' },
      { name: 'Agentic AI', note: 'Structured tool use & multi-step workflows' },
      { name: 'OpenAI APIs', note: 'Hosted reasoning & structured outputs' },
      { name: 'Anthropic APIs', note: 'Long-context analysis & code workflows' },
      { name: 'Gemini APIs', note: 'Multimodal & low-latency generation' },
      { name: 'Ollama', note: 'Local open-weight LLM inference & testing' },
      { name: 'Groq', note: 'Ultra-low-latency streaming inference' },
      { name: 'Hugging Face', note: 'Cross-encoders, embeddings & open models' },
    ],
  },
  {
    id: 'devops',
    label: 'Tools & DevOps',
    shortLabel: 'DevOps',
    description: 'Version control, containerization, automated pipelines, testing and workflow automation tooling.',
    items: [
      { name: 'Git', note: 'Branching workflows & clean history discipline' },
      { name: 'GitHub Actions', note: 'Automated CI/CD build & check workflows' },
      { name: 'Docker', note: 'Containerized local & deployment environments' },
      { name: 'Maven', note: 'Java dependency & lifecycle build management' },
      { name: 'Postman', note: 'API contract verification & debugging' },
      { name: 'Linux', note: 'CLI operations, scripting & server basics' },
      { name: 'AWS basics', note: 'Foundational cloud compute & storage concepts' },
      { name: 'n8n', note: 'Node-based workflow & API automation' },
      { name: 'JUnit', note: 'Unit testing for Java backend logic' },
      { name: 'Mockito', note: 'Isolated service & dependency mocking' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Amity University, Lucknow',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2023 — 2027 (Expected)',
    scoreLabel: 'CGPA',
    scoreValue: '7.78',
    note: 'Core focus on software engineering, data structures, databases, backend architecture and applied AI.',
  },
  {
    institution: 'Senior Secondary Education',
    degree: 'Class XII',
    period: 'Completed',
    scoreLabel: 'Percentage',
    scoreValue: '85%',
  },
  {
    institution: 'Secondary Education',
    degree: 'Class X',
    period: 'Completed',
    scoreLabel: 'Percentage',
    scoreValue: '82%',
  },
];

export const RESEARCH = {
  title:
    'AI-Powered Combat Robots: Autonomous Decision-Making and Adaptive Strategies in Battle',
  venue: 'IETE International Conference, ICCCIS-2025',
  year: '2025',
  format: 'Presented Conference Paper',
  artwork: '/assets/research-robotics-art.svg',
  artworkAlt:
    'Abstract neural decision topology hovering above a matte-black autonomous robotic silhouette in dark studio lighting',
  summary:
    'Explores autonomous decision-making frameworks and adaptive tactical strategies for competitive combat robotics, examining how real-time AI control loops respond to unpredictable adversarial states.',
  focusAreas: [
    'Autonomous Decision-Making',
    'Adaptive Combat Strategies',
    'Real-Time State Evaluation',
    'IETE / ICCCIS-2025',
  ],
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'HackerRank Orchestrate (August 2026) — Multimodal AI Router',
    issuer: 'HackerRank',
    category: 'Competition Solution',
    verificationUrl: 'https://github.com/AayushSrivastava15/Message-Detection',
  },
  {
    title: 'Introduction to Software Development',
    issuer: 'Amazon · Coursera',
    category: 'Course Certificate',
    verificationUrl: 'https://coursera.org/verify/CF5XGXWAK0FB',
  },
  {
    title: 'Software Engineer Intern Assessment',
    issuer: 'HackerRank',
    category: 'Skill Assessment',
    verificationUrl: 'https://certs.aayushsrivastava.workers.dev/',
  },
  {
    title: 'JavaScript (Intermediate)',
    issuer: 'HackerRank',
    category: 'Skill Certification',
    verificationUrl: 'https://www.hackerrank.com/certificates/60d55ec280f1',
  },
];
