export type Personal = Readonly<{
  name: string;
  /** Persian spelling, used only in metadata and structured data (not shown in the UI). */
  nameFa: string;
  title: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  linkedinHandle: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
  resumeFilename: string;
}>;

export type SkillGroup = Readonly<{
  category: string;
  items: readonly string[];
}>;

export type Experience = Readonly<{
  role: string;
  company: string;
  /** Short context shown after the company name, e.g. its parent organization. */
  companyNote?: string;
  period: string;
  location: string;
  bullets: readonly string[];
}>;

export type Education = Readonly<{
  degree: string;
  school: string;
  period: string;
  url?: string;
}>;

export type Language = Readonly<{
  name: string;
  level: string;
}>;

export type NavLink = Readonly<{
  id: string;
  label: string;
}>;

export const PERSONAL: Personal = {
  name: 'Mohammadreza Ghamari',
  nameFa: 'محمدرضا قمری',
  title: 'Senior Frontend Developer',
  email: 'mmdrza77@gmail.com',
  phone: '+98 933 975 2422',
  phoneHref: '+989339752422',
  location: 'Istanbul, Türkiye',
  linkedinHandle: 'mrGhamari',
  linkedinUrl: 'https://www.linkedin.com/in/mrGhamari',
  githubUrl: 'https://github.com/mrGhamari',
  portfolioUrl: 'https://mrghamari.github.io/',
  resumeUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/Resume.pdf`,
  resumeFilename: 'Mohammadreza_Ghamari_Resume.pdf',
} as const;

// Content mirrors public/Resume.pdf; keep the two in sync (and data/resume.fa.ts).

export const SUMMARY =
  "Senior Frontend Developer with 5+ years of experience building production web applications in banking, fintech, trading, hospitality, e-commerce and marketing. Currently building Bank Sepah's new internet banking platform from the ground up with Next.js 16 and React 19, where I designed the modular architecture, review the team's code and own key security and architecture decisions. Comfortable across both the React/Next.js and Vue/Nuxt ecosystems, with a focus on server-first rendering, secure data access, performance and automated testing.";

export const SUMMARY_HIGHLIGHTS: readonly string[] = [
  '5+ years',
  'banking, fintech',
  "Bank Sepah's new internet banking platform",
  'Next.js 16',
  'React 19',
  'modular architecture',
  'React/Next.js',
  'Vue/Nuxt',
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  { category: 'Languages', items: ['TypeScript', 'JavaScript (ES2022+)', 'HTML', 'CSS'] },
  { category: 'React ecosystem', items: ['React 19', 'Next.js 16 (App Router, RSC, Server Actions)', 'TanStack Query', 'TanStack Virtual'] },
  { category: 'Vue ecosystem', items: ['Vue 3', 'Nuxt 3', 'Pinia', 'Nuxt Image', 'Nuxt SEO'] },
  { category: 'UI & styling', items: ['Tailwind CSS v4', 'shadcn/ui', 'Radix UI', 'SASS', 'Responsive Web Design', 'Design systems', 'RTL/Persian UI', 'i18next', 'PWA'] },
  { category: 'Testing & quality', items: ['Vitest', 'Playwright', 'React Testing Library', 'Jest', 'axe-core', 'ESLint', 'Husky', 'commitlint'] },
  { category: 'Backend & data', items: ['Node.js', 'REST APIs', 'Zod', 'OAuth 2.0', 'WebSockets', 'Server-Sent Events', 'Directus', 'PostgreSQL'] },
  { category: 'Architecture', items: ['Domain-Driven Design (DDD)', 'Design Patterns'] },
  { category: 'Tooling', items: ['Git', 'GitLab', 'Docker', 'Vite', 'Webpack', 'Vercel'] },
];

export const EXPERIENCE: readonly Experience[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'Omid Tech',
    companyNote: 'technology subsidiary of Bank Sepah',
    period: 'Jun 2026 – Present',
    location: 'Tehran',
    bullets: [
      "Building Bank Sepah's new internet banking web app from the first commit as its primary author: Next.js 16 (App Router, React Server Components, Server Actions), React 19 and strict TypeScript; Persian-first RTL UI with an English version, light/dark themes and installable PWA support.",
      'Designed a modular, feature-sliced architecture (20+ feature modules) with a single server-only data-access layer, Zod-validated API contracts and DTO-to-view-model mappers; enforced the dependency rules with ESLint and documented decisions in Architecture Decision Records.',
      'Built the full authentication suite (login with new-device OTP verification, multi-step signup with KYC and remote identity verification, forced password change and password recovery) using server-set httpOnly session cookies, with authorization enforced in the data layer rather than relying on middleware alone.',
      'Built money transfers over internal, PAYA, SATNA, card-to-card and card-to-IBAN: smart, group and scheduled recurring transfers with OTP confirmation, receipts and an approval worklist for pending transfers.',
      'Delivered account and card management, card statements, account opening, loans with installment payments, dashboard, profile, and vehicle traffic-fine and toll payments.',
      'Set up the quality gates: ~2,900 Vitest unit tests and 220+ Playwright end-to-end tests with axe accessibility checks, Husky + commitlint, and versioned releases with written release notes; the app is deployed with Docker. Lead code reviews and architecture decisions for the frontend team.',
    ],
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Trend Marketing Solutions',
    period: 'Sep 2025 – Mar 2026',
    location: 'Tehran',
    bullets: [
      'Architected a multi-module marketing dashboard in Next.js 14 (App Router) and shadcn/ui, rendering data-heavy views with React Server Components to keep client JavaScript small.',
      'Integrated the Meta, LinkedIn and Google Ads APIs behind a single OAuth 2.0 adapter with token refresh, and streamed campaign metric updates to the dashboard over Server-Sent Events.',
      'Built a user-administration module with role-based access control and optimistic updates via TanStack Query; set component authoring standards and code-review guidelines for the frontend team.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Mahdaad',
    period: 'May 2025 – Sep 2025',
    location: 'Tehran',
    bullets: [
      'Owned full-stack delivery of the Agility blog platform (Nuxt 3 + Directus headless CMS): PostgreSQL schema design, REST integrations and ISR caching; raised the Lighthouse performance score from 61 to 88.',
      "Led the migration from Nuxt UI to the company's internal Tailwind-based design system (Pantograph), standardizing the component API across product squads.",
      'Implemented technical SEO with structured data (JSON-LD), Open Graph and canonical URLs, and moved article pages to server-side rendering with client-only rendering limited to interactive widgets.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Lamasoo',
    period: 'Sep 2024 – May 2025',
    location: 'Tehran',
    bullets: [
      'Built a hotel booking platform from scratch with Nuxt 3 and Vue 3 using server-side rendering, meeting Core Web Vitals "Good" thresholds on desktop and mobile.',
      'Designed the Pinia stores for booking, search filters and user session, with server-to-client state hydration to prevent hydration mismatches.',
      'Integrated third-party availability and pricing APIs with retries, request deduplication and stale-while-revalidate caching; optimized images with Nuxt Image and WebP.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Techonica',
    period: 'Jul 2023 – Aug 2024',
    location: 'Tehran',
    bullets: [
      'Owned the frontend of the DeltaFX real-time trading platform (Next.js App Router): WebSocket-driven live price feeds, route-level code splitting and lazy-loaded charting libraries.',
      'Delivered a multi-role payment system (admin, user and provider panels) with an adapter layer over three payment providers and a transaction audit trail with server-side filtering and pagination.',
      'Built a risk management system (insight dashboards, customer analytics, transaction monitoring) with TanStack Virtual for 10,000+ row tables; introduced Jest + React Testing Library for payment and risk logic.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Aasood',
    period: 'Nov 2022 – Jun 2023',
    location: 'Tehran',
    bullets: [
      'Migrated two legacy admin panels from jQuery/vanilla JS to React 18 and TypeScript.',
      'Built a modular internal admin panel on reusable component primitives and shared design tokens.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Tejarat Shayan',
    period: 'Feb 2022 – Sep 2022',
    location: 'Tehran',
    bullets: [
      'Built and launched the Ecotam e-commerce storefront with Nuxt and Vue using server-side rendering, responsive and accessible layouts, code-split routes and link prefetching.',
    ],
  },
];

export const EDUCATION: readonly Education[] = [
  {
    degree: 'B.Sc. Industrial Engineering',
    school: 'University of Eyvanakey',
    period: '2017 – 2022',
    url: 'https://www.eyc.ac.ir/',
  },
];

export const LANGUAGES: readonly Language[] = [
  { name: 'Persian', level: 'Native' },
  { name: 'English', level: 'Professional working proficiency' },
];

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'summary',    label: 'Summary' },
  { id: 'skills',     label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education',  label: 'Education' },
  { id: 'contact',    label: 'Contact' },
] as const;
