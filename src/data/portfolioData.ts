export type ProjectCategory = 'All' | 'Flutter & ERP' | 'Security & Systems';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  impactMetric: string;
  impactLabel: string;
  description: string;
  highlights: string[];
  stack: string[];
  context: string;
  screenshots?: ProjectScreenshot[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export const PROFILE = {
  name: 'Afsin Hassan',
  role: 'Software Developer',
  location: 'Malappuram, Kerala',
  email: 'afsinnassar@gmail.com',
  phone: '9744281753',
  headline: 'Building resilient Flutter applications & full-lifecycle software.',
  summary:
    'Software Developer with a Master’s in Computer Science and a strong foundation in Flutter, full-lifecycle application engineering, and UI/UX design. Currently building an independent software startup, complementing core development skills with practical experience in IT support and network troubleshooting.',
  metrics: [
    { value: '7+ Branches', label: 'Multi-tenant ERP scale' },
    { value: '55% Faster', label: 'Medical admin workflows' },
    { value: 'M.Sc. CS', label: 'University of Calicut' },
  ],
  socials: {
    github: 'https://github.com/Afsi17',
    linkedin: 'www.linkedin.com/in/afsin-hassan-3065a123b',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kolarone-erp',
    index: '01',
    title: 'KolarOne — Enterprise Multi-Tenant ERP',
    subtitle: 'Zemose LLP · Multi-Branch Architecture',
    category: 'Flutter & ERP',
    impactMetric: '7+ Branches',
    impactLabel: 'Unified multi-tenant front-end',
    context: 'Production ERP',
    description:
      'Architected the complete 100% Flutter front-end for a scalable, multi-tenant enterprise resource planning platform supporting 7+ operational branches.',
    highlights: [
      'Designed and implemented the entire Flutter UI layer for multi-tenant branch operations.',
      'Structured modular, responsive screens for inventory, billing, and branch-level workflows.',
      'Integrated REST & FastAPI services for real-time synchronization across branches.',
    ],
    stack: ['Flutter', 'Dart', 'REST API', 'FastAPI', 'UI/UX Design'],
    screenshots: [
      {
        src: '/projects/kolarone/02-admin-dashboard.jpg',
        caption: 'KolarOne Pro — Company Admin Overview & Branch Metrics',
      },
      {
        src: '/projects/kolarone/01-login.jpg',
        caption: 'Multi-Branch Authentication & Role-Based Sign-In',
      },
      {
        src: '/projects/kolarone/03-firm-operations.jpg',
        caption: 'Firm Manager — Daily Operations & Financial Snapshot',
      },
      {
        src: '/projects/kolarone/04-branch-roles.jpg',
        caption: 'Branch Manager — 52 Granular Access Roles Across Levels',
      },
      {
        src: '/projects/kolarone/06-vendor-gst-check.png',
        caption: 'Vendor Deduplication & GSTIN Branch Assignment Flow',
      },
    ],
  },
  {
    id: 'medaxis-erp',
    index: '02',
    title: 'MedAxis — Medical ERP System',
    subtitle: 'Zemose LLP · Healthcare Operations (Final Help)',
    category: 'Flutter & ERP',
    impactMetric: '55% Reduction',
    impactLabel: 'Administrative processing time',
    context: 'Healthcare ERP',
    description:
      'Developed and secured a medical ERP system utilizing certificate pinning and rigorous testing, streamlining clinical and administrative workflows.',
    highlights: [
      'Cut administrative processing time by 55% through streamlined front-end workflows.',
      'Implemented SSL certificate pinning and security hardening for sensitive medical data.',
      'Conducted rigorous end-to-end testing to ensure reliability in daily clinical operations.',
    ],
    stack: ['Flutter', 'Certificate Pinning', 'Security Tools', 'REST API', 'QA Testing'],
    screenshots: [
      {
        src: '/projects/medaxis/01-clinic-overview.jpg',
        caption: 'MedAxis Pro — Clinic Overview, Live Pulse & Critical Alerts',
      },
      {
        src: '/projects/medaxis/02-prescriptions.png',
        caption: 'Digital Prescriptions — Dosage Schedule & Diagnosis Tracking',
      },
      {
        src: '/projects/medaxis/03-stock-inventory.png',
        caption: 'Stock Dashboard — Batch Numbers, Expiry Dates & Unit Counts',
      },
      {
        src: '/projects/medaxis/04-purchases.png',
        caption: 'Purchases — Supplier Bills, Payment Status & Balance Tracking',
      },
      {
        src: '/projects/medaxis/05-sales-ledger.png',
        caption: 'Sales Ledger — Patient Invoices & Revenue Summary',
      },
    ],
  },
  {
    id: 'qlock-blockchain',
    index: '03',
    title: 'Qlock Block Chain',
    subtitle: 'University Question Paper Transaction System',
    category: 'Security & Systems',
    impactMetric: 'Tamper-Evident',
    impactLabel: 'Linked-list ledger architecture',
    context: 'Academic / Security',
    description:
      'Engineered a secure document transaction system for university examination papers, utilizing blockchain concepts and linked lists to create a tamper-evident tracking ledger.',
    highlights: [
      'Modeled an immutable chain of custody using cryptographic hashing and linked-list structures.',
      'Enabled verifiable tracking of question paper distribution and access events.',
      'Focused on integrity verification to prevent unauthorized modification or leakage.',
    ],
    stack: ['Blockchain Concepts', 'Linked Lists', 'Security Architecture', 'Document Ledger'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zemose',
    role: 'Flutter Developer Intern',
    company: 'Zemose LLP',
    period: 'Nov 2025 — Aug 2026',
    duration: '10 mos',
    location: 'Software Engineering',
    highlights: [
      'Enterprise Architecture: Architected 100% of the Flutter front-end for KolarOne, a multi-tenant ERP managing daily operations across 7+ branches, utilizing AI-assisted development tools to accelerate feature delivery.',
      'Testing & Debugging: Developed the Final Help Medical ERP, rigorously testing and debugging critical issues to deploy a secure solution, reducing administrative data processing time by 55%.',
      'Secure Systems Integration: Implemented defensive engineering practices, secure data handling, and real-time data synchronization for sensitive healthcare administrative workflows.',
    ],
  },
  {
    id: 'coway',
    role: 'IT Support and Network Assistant Intern',
    company: 'Coway Ltd',
    period: 'Apr 2025 — Sep 20253000',
    duration: '6 mos',
    location: 'Infrastructure & Support',
    highlights: [
      'Network & Hardware Assistance: Assisted in deploying, configuring, and maintaining local networking equipment and cost-effective server environments to support stable departmental connectivity.',
      'Helpdesk & Troubleshooting: Provided first-line technical support, diagnosing and resolving fundamental hardware, operating system (Windows/Linux), and network connectivity issues to minimize user downtime.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'msc-cs',
    degree: 'Master of Computer Science',
    institution: 'University of Calicut',
    period: '2023 — 2025',
    note: 'Contributed to a national-level tech fest as the Programme Head.',
  },
  {
    id: 'bsc-physics',
    degree: 'Bachelor of Physics',
    institution: 'Priyadharshini Arts and Science College',
    period: '2019 — 2023',
  },
];

export const TECHNICAL_SKILLS = [
  'Flutter Development',
  'UI Building & Responsive Design',
  'REST API & FastAPI Integration',
  'Security Tools & Certificate Pinning',
  'Windows / Linux Troubleshooting',
  'Helpdesk & Network Support',
];

export const SOFT_SKILLS = [
  'Creative Problem Solving',
  'Critical Thinking',
  'Adaptability',
  'Teamwork & Technical Communication',
];
