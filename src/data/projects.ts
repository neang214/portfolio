export type ProjectCategory = 'All' | 'Full-Stack' | 'Mobile & Web' | 'Systems';

export interface ProjectItem {
  id: string;
  name: string;
  year: string;
  visibility: 'Public Repo' | 'Private Repo · Live Hosted';
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  repoUrl?: string;
  liveUrl?: string;
  stack: string[];
  highlights: string[];
  auditNotes?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rms',
    name: 'rms',
    year: '2026',
    visibility: 'Public Repo',
    tagline: 'Real-time restaurant management platform with Socket.IO role rooms & KHQR persistence.',
    category: 'Full-Stack',
    repoUrl: 'https://github.com/neang214/rms',
    stack: [
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'React',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Socket.IO',
    ],
    highlights: [
      'Role-based Socket.IO rooms for kitchen, barista, cashier, and admin plus table-scoped real-time syncing.',
      'Modular REST APIs covering auth, tables, menu categories/items, orders, payments, inventory, and suppliers.',
      'QR ordering, thermal/A4 receipt & executive report printing, and PostgreSQL-persisted KHQR payment metadata.',
    ],
    auditNotes: [
      'Refined advisory lock keys to prevent table/order collisions.',
      'Added HTML escaping in receipt generation and numeric input validation.',
      'Replaced generic console logs with structured error handling.',
    ],
  },
  {
    id: 'eps-study',
    name: 'eps-study & eps-web',
    year: '2026',
    visibility: 'Public Repo',
    tagline: 'Khmer EPS-TOPIK preparation suite with offline support and automated E2E/unit tests.',
    category: 'Mobile & Web',
    repoUrl: 'https://github.com/neang214/eps-study',
    liveUrl: 'https://eps-prep.pages.dev',
    stack: ['Flutter', 'Dart', 'Next.js', 'Playwright', 'Vitest', 'i18n'],
    highlights: [
      'Published EPS-TOPIK Go (com.epsstudy.eps_study) to Google Play Production after closed testing.',
      'Lessons, vocabulary review, spaced repetition, mock exams, mistake tracking, and offline support.',
      'Companion Next.js frontend with Khmer/Korean localization, static export, Playwright E2E, and Vitest.',
    ],
  },
  {
    id: 'psar-near',
    name: 'psar-near',
    year: '2026',
    visibility: 'Private Repo · Live Hosted',
    tagline: 'Local marketplace with geospatial shop discovery, price comparison, and merchant chat.',
    category: 'Systems',
    liveUrl: 'https://psarnear.vercel.app',
    stack: ['TypeScript', 'Docker', 'Geospatial Search', 'Auth', 'Chat'],
    highlights: [
      'Nearby shop discovery powered by geospatial queries and local price comparison workflows.',
      'Merchant-buyer chat, localization, authentication, and Dockerized deployment setup.',
      'Hosted live on Vercel at psarnear.vercel.app (source repository kept private).',
    ],
  },
];

export const SKILL_GROUPS = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Dart', 'Python', 'SQL'] },
  { label: 'Backend & Data', items: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'MongoDB', 'Socket.IO', 'JWT'] },
  { label: 'Frontend & Mobile', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Zustand', 'Flutter'] },
  { label: 'Testing & Ops', items: ['Playwright', 'Vitest', 'Docker', 'Linux', 'Cloudflare Pages', 'Vercel', 'Render'] },
];
