export type CertificateCategory =
  | 'All'
  | 'Development'
  | 'Cloud & DevOps'
  | 'AI & Data'
  | 'Internships'
  | 'Publications'
  | 'Hackathons';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'All'>;
  issuedAt: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  pdf?: string;
  credentialId?: string;
  verificationUrl?: string;
  skills: string[];
  featured: boolean;
  highlight?: string;
  description: string;
}

export const CERTIFICATE_PORTAL = {
  name: 'Certificate Showcase Portal',
  url: 'https://certs.aayushsrivastava.workers.dev/',
  repoUrl: 'https://github.com/AayushSrivastava15/aayush-certificate-showcase',
} as const;

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Development',
  'Cloud & DevOps',
  'AI & Data',
  'Internships',
  'Publications',
  'Hackathons',
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'amazon-software-development-coursera',
    title: 'Introduction to Software Development',
    issuer: 'Amazon via Coursera',
    category: 'Development',
    issuedAt: '2026-10-29',
    image: '/certificates/amazon-software-development-coursera.webp',
    pdf: '/certificates/amazon-software-development-coursera.pdf',
    credentialId: 'CF5XGXWAK0FB',
    verificationUrl: 'https://coursera.org/verify/CF5XGXWAK0FB',
    skills: ['Software Development', 'SDLC', 'Java', 'Object-Oriented Design'],
    featured: true,
    highlight: 'Amazon Authorized · Coursera Verified',
    description:
      'Online course authorized by Amazon and delivered via Coursera, covering software development foundations, SDLC methodologies, and structured engineering design.',
  },
  {
    id: 'decoding-devops-ai',
    title: 'Decoding DevOps — From Basics to Advanced Projects with AI',
    issuer: 'Udemy · Imran Teli',
    category: 'Cloud & DevOps',
    issuedAt: '2026-07-23',
    image: '/certificates/decoding-devops-ai.webp',
    pdf: '/certificates/decoding-devops-ai.pdf',
    credentialId: 'UC-c150168d-7473-4fa1-b0a5-d50d7bcc18b7',
    verificationUrl: 'https://ude.my/UC-c150168d-7473-4fa1-b0a5-d50d7bcc18b7',
    skills: ['DevOps', 'CI/CD', 'Cloud Infrastructure', 'Docker', 'AI Automation'],
    featured: true,
    highlight: '64 Hours Intensive · AI-Assisted DevOps',
    description:
      '64-hour comprehensive DevOps engineering program covering Linux, CI/CD pipelines, containerization, cloud automation, and AI-assisted infrastructure workflows.',
  },
  {
    id: 'nic-internship',
    title: 'Project Training Internship — Pensioner Profile Management System',
    issuer: 'National Informatics Centre (NIC), Govt. of India',
    category: 'Internships',
    issuedAt: '2025-07-08',
    image: '/certificates/nic-internship.webp',
    imageFit: 'contain',
    skills: ['System Engineering', 'Database Design', 'Government IT', 'Full-Stack Web'],
    featured: true,
    highlight: 'MeitY Government Project Training',
    description:
      'Completed summer project training at National Informatics Centre, Uttar Pradesh State Unit (Lucknow) from May 19 to July 4, 2025, architecting and delivering the Pensioner Profile Management System.',
  },
  {
    id: 'icccis-ai-research-paper',
    title: 'AI-Powered Combat Robots: Autonomous Decision-Making & Adaptive Strategies',
    issuer: 'IETE / IEEE UP Section — ICCCIS 2025',
    category: 'Publications',
    issuedAt: '2025-03-21',
    image: '/certificates/icccis-ai-research-paper.webp',
    pdf: '/certificates/icccis-ai-research-paper.pdf',
    skills: ['Artificial Intelligence', 'Autonomous Systems', 'Research', 'IEEE / IETE'],
    featured: true,
    highlight: 'IETE & IEEE International Conference',
    description:
      'Presented research paper at the IETE International Conference on Computing, Communication & Intelligent Systems (ICCCIS-2025), co-organized with Amity University & IEEE UP Section.',
  },
  {
    id: 'complete-web-development',
    title: 'Complete Web Development Course',
    issuer: 'Udemy · Hitesh Choudhary',
    category: 'Development',
    issuedAt: '2026-03-20',
    image: '/certificates/complete-web-development.webp',
    pdf: '/certificates/complete-web-development.pdf',
    credentialId: 'UC-6dba9c79-3408-4cbc-8a8d-1f32c956ff2e',
    verificationUrl: 'https://ude.my/UC-6dba9c79-3408-4cbc-8a8d-1f32c956ff2e',
    skills: ['HTML & CSS', 'JavaScript', 'React', 'Node.js', 'Full-Stack Web'],
    featured: false,
    highlight: '100 Hours Full-Stack Mastery',
    description:
      '100-hour full-stack web engineering curriculum taught by Hitesh Choudhary, spanning modern frontend interfaces, backend APIs, databases, and deployment.',
  },
  {
    id: 'hackerrank-software-engineer-intern',
    title: 'Software Engineer Intern',
    issuer: 'HackerRank',
    category: 'Internships',
    issuedAt: '2026-07-09',
    image: '/certificates/hackerrank-software-engineer-intern.webp',
    pdf: '/certificates/hackerrank-software-engineer-intern.pdf',
    credentialId: '050A5722FA8C',
    skills: ['Problem Solving', 'SQL', 'Algorithms', 'Software Engineering'],
    featured: false,
    highlight: 'HackerRank Role Certification',
    description:
      'Passed the HackerRank Software Engineer Intern role certification test covering algorithmic problem solving, SQL querying, and software engineering fundamentals.',
  },
  {
    id: 'hackerrank-javascript-intermediate',
    title: 'JavaScript (Intermediate)',
    issuer: 'HackerRank',
    category: 'Development',
    issuedAt: '2026-07-23',
    image: '/certificates/hackerrank-javascript-intermediate.webp',
    pdf: '/certificates/hackerrank-javascript-intermediate.pdf',
    credentialId: '60D55EC280F1',
    verificationUrl: 'https://www.hackerrank.com/certificates/60d55ec280f1',
    skills: ['JavaScript', 'Design Patterns', 'Memory Management', 'Concurrency'],
    featured: false,
    highlight: 'HackerRank Skill Certification',
    description:
      "Validated intermediate JavaScript proficiency through HackerRank's timed assessment covering design patterns, event loops, and asynchronous programming.",
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    category: 'AI & Data',
    issuedAt: '2026-06-30',
    image: '/certificates/hackerrank-sql-basic.webp',
    pdf: '/certificates/hackerrank-sql-basic.pdf',
    credentialId: 'F11AED33E63D',
    skills: ['SQL', 'Relational Databases', 'Data Querying', 'Joins & Aggregations'],
    featured: false,
    highlight: 'HackerRank Skill Certification',
    description:
      'Passed the HackerRank SQL (Basic) skill certification test demonstrating proficiency in relational queries, filtering, joins, and aggregations.',
  },
  {
    id: 'hackerrank-java-basic',
    title: 'Java (Basic)',
    issuer: 'HackerRank',
    category: 'Development',
    issuedAt: '2026-04-28',
    image: '/certificates/hackerrank-java-basic.webp',
    pdf: '/certificates/hackerrank-java-basic.pdf',
    credentialId: 'F17F1FFAB7DD',
    skills: ['Java', 'OOP', 'Data Structures', 'Exception Handling'],
    featured: false,
    highlight: 'HackerRank Skill Certification',
    description:
      'Passed the HackerRank Java (Basic) skill certification assessment covering core classes, object-oriented principles, data structures, and exception handling.',
  },
  {
    id: 'frontend-wars-hackathon',
    title: 'Frontend Wars 2026: Build the Future',
    issuer: 'Frontend Arena via Unstop',
    category: 'Hackathons',
    issuedAt: '2026',
    image: '/certificates/frontend-wars-hackathon.webp',
    skills: ['Frontend Engineering', 'UI/UX', 'Rapid Prototyping', 'Unstop'],
    featured: false,
    highlight: 'Qualifier Round · Frontend Arena',
    description:
      'Participated in the Qualifier Round of Frontend Wars 2026: Build the Future, organized by Frontend Arena on Unstop.',
  },
];

export function formatCertificateDate(issuedAt: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(issuedAt)) {
    const parsed = new Date(`${issuedAt}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      });
    }
  }
  return issuedAt;
}
