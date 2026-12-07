/**
 * Persian (fa) version of the resume content. Mirrors the English data in
 * `resume.ts` one-to-one; technology and company names stay in Latin script,
 * as they are used in Iranian tech teams. Keep both files in sync.
 */
import type { Education, Experience, Language, NavLink, SkillGroup } from '@/data/resume';
import { EXPERIENCE, SKILL_GROUPS } from '@/data/resume';

export const PERSONAL_FA = {
  name: 'محمدرضا قمری',
  title: 'توسعه‌دهنده ارشد فرانت‌اند',
  location: 'استانبول، ترکیه',
} as const;

export const SUMMARY_FA =
  'توسعه‌دهنده‌ی ارشد فرانت‌اند با بیش از ۵ سال تجربه در ساخت وب‌اپلیکیشن‌های production در حوزه‌های بانکداری، فین‌تک، معاملات، هتلداری، تجارت الکترونیک و مارکتینگ. در حال حاضر پلتفرم جدید اینترنت‌بانک بانک سپه را از پایه با Next.js 16 و React 19 می‌سازم؛ معماری ماژولار آن را طراحی کرده‌ام، کد تیم را بازبینی می‌کنم و تصمیم‌های کلیدی امنیتی و معماری با من است. در هر دو اکوسیستم React/Next.js و Vue/Nuxt کار می‌کنم و تمرکزم روی رندر server-first، دسترسی امن به داده، کارایی و تست خودکار است.';

export const SUMMARY_HIGHLIGHTS_FA: readonly string[] = [
  'بیش از ۵ سال',
  'بانکداری، فین‌تک',
  'اینترنت‌بانک بانک سپه',
  'Next.js 16',
  'React 19',
  'معماری ماژولار',
  'React/Next.js',
  'Vue/Nuxt',
];

/** Fails the build rather than ship English (or nothing) on /fa/. */
function translated<T>(map: Record<string, T>, key: string, what: string): T {
  const value = map[key];
  if (value === undefined) {
    throw new Error(`Missing Persian translation for ${what} "${key}" in data/resume.fa.ts`);
  }
  return value;
}

const CATEGORY_FA: Record<string, string> = {
  Languages: 'زبان‌ها',
  'React ecosystem': 'اکوسیستم React',
  'Vue ecosystem': 'اکوسیستم Vue',
  'UI & styling': 'رابط کاربری و استایل',
  'Testing & quality': 'تست و کیفیت کد',
  'Backend & data': 'بک‌اند و داده',
  Architecture: 'معماری',
  Tooling: 'ابزارها',
};

/** Same groups and items as English; only the category names change. */
export const SKILL_GROUPS_FA: readonly SkillGroup[] = SKILL_GROUPS.map((g) => ({
  ...g,
  category: translated(CATEGORY_FA, g.category, 'skill category'),
}));

const ROLE_FA: Record<string, string> = {
  'Senior Frontend Developer': 'توسعه‌دهنده ارشد فرانت‌اند',
  'Frontend Developer': 'توسعه‌دهنده فرانت‌اند',
};

type JobFa = { companyNote?: string; period: string; bullets: readonly string[] };

/**
 * Keyed by company so a job added to `EXPERIENCE` can't pick up another job's
 * text. Periods use Gregorian months, as in the English resume.
 */
const JOBS_FA: Record<string, JobFa> = {
  'Omid Tech': {
    companyNote: 'شرکت فناوری زیرمجموعه‌ی بانک سپه',
    period: 'ژوئن ۲۰۲۶ – اکنون',
    bullets: [
      'ساخت وب‌اپلیکیشن جدید اینترنت‌بانک بانک سپه از اولین commit به‌عنوان توسعه‌دهنده‌ی اصلی: Next.js 16 (App Router, React Server Components, Server Actions)، React 19 و TypeScript در حالت strict؛ رابط کاربری فارسی‌محور (RTL) با نسخه‌ی انگلیسی، تم روشن و تیره و قابلیت نصب به‌صورت PWA.',
      'طراحی معماری ماژولار و feature-sliced (بیش از ۲۰ ماژول) با یک لایه‌ی دسترسی به داده‌ی فقط سمت سرور، قراردادهای API اعتبارسنجی‌شده با Zod و mapperهای DTO به view model؛ اعمال قوانین وابستگی با ESLint و ثبت تصمیم‌ها در Architecture Decision Records.',
      'ساخت کامل بخش احراز هویت (ورود با تأیید OTP برای دستگاه جدید، ثبت‌نام چندمرحله‌ای با KYC و احراز هویت غیرحضوری، تغییر اجباری رمز عبور و بازیابی رمز) با کوکی‌های نشست httpOnly که سمت سرور تنظیم می‌شوند، و اعمال مجوزدهی در لایه‌ی داده به‌جای تکیه‌ی صرف بر middleware.',
      'ساخت انتقال وجه داخلی، پایا، ساتنا، کارت‌به‌کارت و کارت‌به‌شبا: انتقال هوشمند، گروهی و دوره‌ای زمان‌بندی‌شده با تأیید OTP، رسید و فهرست تأیید برای انتقال‌های در انتظار.',
      'تحویل مدیریت حساب و کارت، صورت‌حساب کارت، افتتاح حساب، تسهیلات و پرداخت اقساط، داشبورد، پروفایل و پرداخت خلافی خودرو و عوارض.',
      'راه‌اندازی دروازه‌های کیفیت: حدود ۲٬۹۰۰ تست واحد با Vitest و بیش از ۲۲۰ تست end-to-end با Playwright همراه با بررسی دسترس‌پذیری با axe، Husky و commitlint، و انتشار نسخه‌بندی‌شده با release note؛ استقرار اپلیکیشن با Docker. هدایت code review و تصمیم‌های معماری تیم فرانت‌اند.',
    ],
  },
  'Trend Marketing Solutions': {
    period: 'سپتامبر ۲۰۲۵ – مارس ۲۰۲۶',
    bullets: [
      'طراحی معماری یک داشبورد مارکتینگ چندماژولی با Next.js 14 (App Router) و shadcn/ui، و رندر نماهای پرداده با React Server Components برای کم نگه داشتن JavaScript سمت کلاینت.',
      'یکپارچه‌سازی APIهای Meta، LinkedIn و Google Ads پشت یک adapter واحد OAuth 2.0 با تمدید توکن، و ارسال لحظه‌ای به‌روزرسانی متریک‌های کمپین به داشبورد با Server-Sent Events.',
      'ساخت ماژول مدیریت کاربران با کنترل دسترسی مبتنی بر نقش و به‌روزرسانی‌های optimistic با TanStack Query؛ تعیین استانداردهای نوشتن کامپوننت و راهنمای code review برای تیم فرانت‌اند.',
    ],
  },
  Mahdaad: {
    period: 'مه ۲۰۲۵ – سپتامبر ۲۰۲۵',
    bullets: [
      'مسئولیت کامل تحویل فول‌استک پلتفرم بلاگ Agility (Nuxt 3 و Directus به‌عنوان headless CMS): طراحی اسکیمای PostgreSQL، یکپارچه‌سازی REST و کش ISR؛ ارتقای امتیاز Performance در Lighthouse از ۶۱ به ۸۸.',
      'هدایت مهاجرت از Nuxt UI به دیزاین‌سیستم داخلی شرکت (Pantograph) مبتنی بر Tailwind و یکدست کردن API کامپوننت‌ها بین تیم‌های محصول.',
      'پیاده‌سازی سئوی فنی با داده‌ی ساختاریافته (JSON-LD)، Open Graph و canonical URL، و انتقال صفحات مقاله به رندر سمت سرور با محدود کردن رندر سمت کلاینت به ویجت‌های تعاملی.',
    ],
  },
  Lamasoo: {
    period: 'سپتامبر ۲۰۲۴ – مه ۲۰۲۵',
    bullets: [
      'ساخت پلتفرم رزرو هتل از صفر با Nuxt 3 و Vue 3 و رندر سمت سرور، با رسیدن به آستانه‌ی «Good» در Core Web Vitals روی دسکتاپ و موبایل.',
      'طراحی storeهای Pinia برای رزرو، فیلترهای جستجو و نشست کاربر، با hydration وضعیت از سرور به کلاینت برای جلوگیری از hydration mismatch.',
      'یکپارچه‌سازی APIهای موجودی و قیمت شخص ثالث با retry، حذف درخواست‌های تکراری و کش stale-while-revalidate؛ بهینه‌سازی تصاویر با Nuxt Image و WebP.',
    ],
  },
  Techonica: {
    period: 'ژوئیه ۲۰۲۳ – اوت ۲۰۲۴',
    bullets: [
      'مسئولیت فرانت‌اند پلتفرم معاملاتی لحظه‌ای DeltaFX (Next.js App Router): قیمت‌های زنده مبتنی بر WebSocket، code splitting در سطح route و lazy-load کتابخانه‌های نمودار.',
      'تحویل سیستم پرداخت چندنقشی (پنل‌های ادمین، کاربر و ارائه‌دهنده) با یک لایه‌ی adapter روی سه درگاه پرداخت و ثبت سوابق تراکنش با فیلتر و صفحه‌بندی سمت سرور.',
      'ساخت سیستم مدیریت ریسک (داشبوردهای Insight، تحلیل مشتریان، پایش تراکنش‌ها) با TanStack Virtual برای جدول‌های بیش از ۱۰٬۰۰۰ ردیف؛ معرفی Jest و React Testing Library برای منطق پرداخت و ریسک.',
    ],
  },
  Aasood: {
    period: 'نوامبر ۲۰۲۲ – ژوئن ۲۰۲۳',
    bullets: [
      'مهاجرت دو پنل مدیریتی قدیمی از jQuery و JavaScript خام به React 18 و TypeScript.',
      'ساخت یک پنل مدیریتی داخلی ماژولار روی کامپوننت‌های پایه‌ی قابل‌استفاده‌ی مجدد و design tokenهای مشترک.',
    ],
  },
  'Tejarat Shayan': {
    period: 'فوریه ۲۰۲۲ – سپتامبر ۲۰۲۲',
    bullets: [
      'ساخت و راه‌اندازی فروشگاه اینترنتی Ecotam با Nuxt و Vue و رندر سمت سرور، با چیدمان واکنش‌گرا و دسترس‌پذیر، code splitting در سطح route و prefetch لینک‌ها.',
    ],
  },
};

/** Same jobs in the same order as `EXPERIENCE`; company names stay in Latin script. */
export const EXPERIENCE_FA: readonly Experience[] = EXPERIENCE.map((job) => {
  const fa = translated(JOBS_FA, job.company, 'job');
  if (job.companyNote && !fa.companyNote) {
    throw new Error(`Missing Persian companyNote for "${job.company}" in data/resume.fa.ts`);
  }
  return {
    ...job,
    role: translated(ROLE_FA, job.role, 'role'),
    companyNote: fa.companyNote,
    period: fa.period,
    location: 'تهران',
    bullets: fa.bullets,
  };
});

export const EDUCATION_FA: readonly Education[] = [
  {
    degree: 'کارشناسی مهندسی صنایع',
    school: 'دانشگاه ایوانکی',
    period: '۲۰۱۷ – ۲۰۲۲',
    url: 'https://www.eyc.ac.ir/',
  },
];

export const LANGUAGES_FA: readonly Language[] = [
  { name: 'فارسی', level: 'زبان مادری' },
  { name: 'انگلیسی', level: 'تسلط کاری حرفه‌ای' },
];

export const NAV_LINKS_FA: readonly NavLink[] = [
  { id: 'summary', label: 'خلاصه' },
  { id: 'skills', label: 'مهارت‌ها' },
  { id: 'experience', label: 'سوابق کاری' },
  { id: 'education', label: 'تحصیلات' },
  { id: 'contact', label: 'تماس' },
];
