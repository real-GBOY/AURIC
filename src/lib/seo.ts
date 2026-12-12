// SEO source of truth: titles, descriptions and the helpers that build <head> tags.
// Used twice: at build time (vite.config.ts writes a real HTML file per route, so crawlers and
// link-preview bots see the right tags without running JavaScript) and in the browser
// (setPageMeta keeps the tags right during development and for client-side changes).
// No browser APIs at module level: this file is also imported by Node.

import { CONTACT, SOCIALS } from './site';
export const SITE = 'https://auric404.me';
export const SITE_NAME = 'AURIC';
export const OG_IMAGE = `${SITE}/og-image.png`;
/** Other names people search for (the Arabic name is the most-searched query in Search Console). */
const ALT_NAMES = ['أوريك', 'اوريك', 'AURIC Studio', 'auric404'];
/** Services, for structured data. */
const SERVICES = [
  { en: 'Video production and motion design', ar: 'إنتاج الفيديو والموشن جرافيك' },
  { en: 'Brand identity and graphic design', ar: 'الهوية البصرية والتصميم' },
  { en: 'Content and social media marketing', ar: 'المحتوى والتسويق عبر السوشيال ميديا' },
  { en: 'Website and app development', ar: 'تطوير المواقع والتطبيقات' },
  { en: 'Business systems and AI automation', ar: 'أنظمة الأعمال والأتمتة بالذكاء الاصطناعي' },
  { en: 'Digital strategy', ar: 'الاستراتيجية الرقمية' },
];

export type Lang = 'en' | 'ar';
export type Meta = { title: string; description: string };

type Pair = { en: Meta; ar: Meta };

/** Static pages, keyed by path without the /ar prefix. */
export const PAGES: Record<string, Pair> = {
  '/': {
    en: {
      title: 'AURIC — Creative & Tech Studio, Cairo | Your Digital Partner',
      description:
        'AURIC is a creative and technology studio in Cairo: video, design, strategy, websites and apps from one team with one point of contact.',
    },
    ar: {
      title: 'أوريك AURIC — استوديو إبداع وتقنية في القاهرة | شريكك الرقمي',
      description: 'أوريك (AURIC) استوديو إبداع وتقنية في القاهرة: إنتاج فيديو وتصميم هويات واستراتيجية ومواقع وتطبيقات وأنظمة للشركات، من فريق واحد ونقطة تواصل واحدة.',
    },
  },
  '/services': {
    en: {
      title: 'Services — Create, Strategy, Build, Manage | AURIC',
      description:
        'Four divisions planned together: Create (video, design, motion, voice), Strategy, Build (websites, apps, AI) and Manage. One partner for the whole project.',
    },
    ar: {
      title: 'الخدمات — إبداع، استراتيجية، تطوير، إدارة | أوريك',
      description: 'أربعة أقسام تُخطَّط معًا: إبداع (فيديو وتصميم وموشن وصوت) واستراتيجية وتطوير (مواقع وتطبيقات وذكاء اصطناعي) وإدارة.',
    },
  },
  '/work': {
    en: {
      title: 'Work — Video, Design, Content and Digital Products | AURIC',
      description:
        'Selected AURIC work: video and motion, design and branding, content and social, websites and apps. Made by one team.',
    },
    ar: {
      title: 'الأعمال — فيديو وتصميم ومحتوى ومنتجات رقمية | أوريك',
      description: 'أعمال مختارة من أوريك: أفلام وموشن، وتصميم وهويات بصرية، ومحتوى وسوشيال، ومواقع وتطبيقات وأنظمة للشركات، كلها من فريق واحد في القاهرة.',
    },
  },
  '/case-studies': {
    en: {
      title: 'Case Studies — How Our Projects Came Together | AURIC',
      description:
        "The story behind each AURIC project: the client's goal, what we designed, filmed and built, and how it came together, from law-firm systems to brand films.",
    },
    ar: {
      title: 'دراسات الحالة — كيف اكتملت مشاريعنا | أوريك',
      description: 'القصة وراء كل مشروع من أوريك: هدف العميل، وما صممناه وصوّرناه وبنيناه، وكيف اكتمل العمل، من أنظمة مكاتب المحاماة إلى أفلام العلامات التجارية.',
    },
  },
  '/team': {
    en: {
      title: 'Team — The People Behind AURIC',
      description:
        'Designers, editors, strategists and engineers working as one team, so your project has one owner. Led by founder Mahmoud Nayel.',
    },
    ar: {
      title: 'الفريق — الناس وراء أوريك',
      description: 'مصممون ومحررون واستراتيجيون ومهندسون يعملون كفريق واحد في أوريك ليكون لمشروعك مسؤول واحد من أول مكالمة حتى الإطلاق. بقيادة المؤسس محمود نايل.',
    },
  },
  '/contact': {
    en: {
      title: 'Start a Project — Contact AURIC',
      description:
        'Tell AURIC about your project in two minutes. Only your name and email are required; we reply with a call link and a first plan.',
    },
    ar: {
      title: 'ابدأ مشروعك — تواصل مع أوريك',
      description: 'احكِ لأوريك عن مشروعك في دقيقتين. الاسم والبريد الإلكتروني فقط مطلوبان، ونرد عليك برابط مكالمة وخطة أولى لمشروعك في الفيديو أو التصميم أو التطوير.',
    },
  },
};

/** Search descriptions for the software case studies, keyed by slug: 140–160 characters, facts from the page only. */
const PROJECT_DESCRIPTIONS: Record<string, Record<Lang, string>> = {
  atlas: {
    en: "Atlas is AURIC's operating system for an Egyptian property developer: CRM, units, sales, payment plans and finance in one workspace, with an AI copilot.",
    ar: 'Atlas نظام تشغيل متكامل من أوريك لشركة تطوير عقاري مصرية: العملاء والوحدات والمبيعات وخطط التقسيط والحسابات في مكان واحد، مع مساعد ذكي ينفّذ المهام.',
  },
  mizan: {
    en: 'Mizan runs an Egyptian law firm in one system: matters, clients, hearings, deadlines, documents and billing, in English and Arabic, on web and mobile, by AURIC.',
    ar: 'Mizan نظام من أوريك يدير مكتب محاماة مصري بالكامل: القضايا والموكلين والجلسات والمواعيد والمستندات والفواتير، بالعربية والإنجليزية على الويب والموبايل.',
  },
  ajwadi: {
    en: 'Ajwadi is a production platform with a frontend by AURIC: projects, contracts, messaging and payments for organisations, in one web dashboard and a mobile app.',
    ar: 'Ajwadi منصة تعمل فعليًا وبنت أوريك واجهتها: إدارة المشاريع والعقود والمراسلات والمدفوعات للمؤسسات في لوحة تحكم واحدة على الويب وتطبيق موبايل.',
  },
  'digitmask-erp': {
    en: 'An ERP with CRM modules for Digitmask, a UAE company: AURIC built the web dashboard and employee mobile app for HR, finance, legal, support and live chat.',
    ar: 'نظام ERP بوحدات CRM لشركة Digitmask الإماراتية: بنت أوريك لوحة التحكم وتطبيق الموظفين للموارد البشرية والرواتب والحسابات والشؤون القانونية والدعم.',
  },
  'clinic-os': {
    en: 'Clinic OS runs a clinic group on Odoo 19: registration, live queue, consultations, prescriptions, lab, billing and a patient portal, with a workspace per role.',
    ar: 'Clinic OS نظام تشغيل لمجموعة عيادات على Odoo: التسجيل والمواعيد والطابور والكشف والروشتات والمعمل والفواتير وبوابة للمريض، ومساحة عمل خاصة لكل دور.',
  },
  enactix: {
    en: 'Enactix began at Enactus Menoufia: AURIC built a web dashboard and offline-ready mobile app to run student chapters, with roles, attendance and real-time chat.',
    ar: 'Enactix بدأ من Enactus المنوفية: لوحة تحكم وتطبيق موبايل يعمل دون إنترنت من أوريك لإدارة فروع المنظمات الطلابية بالصلاحيات والحضور والمحادثات الفورية.',
  },
  weavolution: {
    en: 'A marketing website by AURIC for Weavolution, an Enactus project turning textile waste into recycled products: its mission, products, impact and partnerships.',
    ar: 'موقع تسويقي من أوريك لمشروع Weavolution من Enactus الذي يحوّل مخلفات النسيج إلى منتجات معاد تدويرها: الرسالة والمنتجات والأثر البيئي وفرص الشراكة.',
  },
  'build-art': {
    en: 'Build Art is a lead-generation website by AURIC for an interior design and fit-out company: services, process and testimonials that turn visitors into leads.',
    ar: 'Build Art موقع تسويقي من أوريك لشركة تصميم داخلي وتشطيبات: الخدمات وطريقة العمل وآراء العملاء، مصمَّم ليحوّل الزوار إلى طلبات مشاريع حقيقية وواضحة.',
  },
  opticare: {
    en: 'OptiCare replaces paper records in eye clinics: patient intake, the daily queue, diagnoses, eye measurements, prescriptions and medical files in one dashboard.',
    ar: 'OptiCare يستبدل الملفات الورقية في عيادات العيون: تسجيل المرضى والطابور اليومي والتشخيص وقياسات العين والروشتات والملفات الطبية في لوحة تحكم واحدة سريعة.',
  },
  'hotel-os': {
    en: 'Hotel OS runs a four-star Cairo hotel: reservations, front desk, housekeeping, maintenance and finance, plus the guest booking website, with no double bookings.',
    ar: 'Hotel OS يدير فندقًا أربع نجوم في القاهرة: الحجوزات والاستقبال والتدبير الفندقي والصيانة والحسابات، مع موقع الحجز للضيوف ودون أي حجز مزدوج للغرفة.',
  },
  raqib: {
    en: 'Raqib runs quality for a security-guarding company: offline field inspections, review and approval, corrective actions, guard scoring and compliance analytics.',
    ar: 'Raqib يدير الجودة لشركة حراسات أمنية: تفتيش ميداني يعمل دون إنترنت، ومراجعة واعتماد، وإجراءات تصحيحية، وتقييم وتدريب الأفراد، وتقارير الالتزام.',
  },
  admit: {
    en: 'Admit, by AURIC, sells event tickets paid by InstaPay, wallet or bank transfer: proof review, QR tickets by email and check-in that admits each ticket once.',
    ar: 'Admit من أوريك لبيع تذاكر الفعاليات بالدفع عبر إنستاباي أو المحافظ أو التحويل البنكي: مراجعة إثبات الدفع، وتذكرة QR بالبريد، ودخول مرة واحدة لكل تذكرة.',
  },
};

/** Meta for one project's case study page. Falls back to the one-line summary for a project without its own description. */
export const projectMeta = (slug: string, name: string, line: string, lang: Lang): Meta => {
  const description = PROJECT_DESCRIPTIONS[slug]?.[lang];
  return lang === 'ar'
    ? { title: `${name} — دراسة حالة | أوريك`, description: description ?? `دراسة حالة مشروع ${name} من أوريك.` }
    : { title: `${name} — Case Study | AURIC`, description: description ?? `${name}: ${line}` };
};

export const NOT_FOUND: Pair = {
  en: { title: 'Page not found | AURIC', description: "This page doesn't exist. Your next project still can." },
  ar: { title: 'الصفحة غير موجودة | أوريك', description: 'هذه الصفحة غير موجودة. لكن مشروعك القادم يمكن أن يوجد.' },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Absolute URL of a page ("/work", "en") → https://auric404.me/work, ("/work", "ar") → .../ar/work. */
export const urlFor = (path: string, lang: Lang) => {
  const base = path === '/' ? '' : path;
  return lang === 'ar' ? `${SITE}/ar${base}` : `${SITE}${base || '/'}`;
};

/** Breadcrumb trail for inner pages. */
const crumbs = (path: string, lang: Lang, title: string) => {
  const items = [{ name: lang === 'ar' ? 'أوريك' : 'AURIC', url: urlFor('/', lang) }];
  if (path === '/') return items;
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'work' && parts[1]) items.push({ name: lang === 'ar' ? 'الأعمال' : 'Work', url: urlFor('/work', lang) });
  if (parts[0] === 'case-studies' && parts[1]) items.push({ name: lang === 'ar' ? 'دراسات الحالة' : 'Case studies', url: urlFor('/case-studies', lang) });
  items.push({ name: title.split(/ [—|] /)[0], url: urlFor(path, lang) });
  return items;
};

/** Structured data (JSON-LD) for a page. */
export const jsonLd = (path: string, lang: Lang, meta: Meta) => {
  const graph: Record<string, unknown>[] = [];
  if (path === '/') {
    graph.push(
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE}/#organization`,
        name: SITE_NAME,
        alternateName: ALT_NAMES,
        url: SITE,
        logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 },
        slogan: 'Your digital partner',
        knowsAbout: SERVICES.map((x) => x.en),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AURIC services',
          itemListElement: SERVICES.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.en, alternateName: x.ar, url: `${SITE}/services` } })),
        },
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: CONTACT.email, telephone: `+${CONTACT.whatsapp}`, availableLanguage: ['English', 'Arabic'] },
        image: `${SITE}/og-image.png`,
        areaServed: [{ '@type': 'Country', name: 'Egypt' }, { '@type': 'Country', name: 'Saudi Arabia' }, { '@type': 'Country', name: 'United Arab Emirates' }],
        knowsLanguage: ['en', 'ar'],
        description: PAGES['/'].en.description,
        founder: { '@type': 'Person', name: 'Mahmoud Nayel' },
        email: CONTACT.email,
        telephone: `+${CONTACT.whatsapp}`,
        address: { '@type': 'PostalAddress', addressLocality: 'New Maadi, Cairo', addressCountry: 'EG' },
        sameAs: SOCIALS.map((x) => x.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: SITE_NAME,
        alternateName: ALT_NAMES,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE}/#organization` },
      },
    );
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs(path, lang, meta.title).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    });
    if (path.startsWith('/work/')) {
      graph.push({
        '@type': 'CreativeWork',
        name: meta.title.split(/ [—|] /)[0],
        description: meta.description,
        url: urlFor(path, lang),
        inLanguage: lang,
        creator: { '@id': `${SITE}/#organization` },
      });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};

/** The full set of SEO tags for the <head>, as an HTML string (used at build time). */
export const headTags = (path: string, lang: Lang, meta: Meta, opts: { noindex?: boolean } = {}) => {
  const url = urlFor(path, lang);
  const locale = lang === 'ar' ? 'ar_EG' : 'en_US';
  const alt = lang === 'ar' ? 'en_US' : 'ar_EG';
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    opts.noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${urlFor(path, 'en')}" />`,
    `<link rel="alternate" hreflang="ar" href="${urlFor(path, 'ar')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${urlFor(path, 'en')}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="AURIC — Your idea planned, built, launched." />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:locale:alternate" content="${alt}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];
  // Home: the showreel cover is the largest thing on the first screen. Fetch it with the HTML, the right one per layout.
  if (path === '/' && !opts.noindex)
    lines.push(
      '<link rel="preload" as="image" href="/media/showreel-vertical-poster.webp" media="(max-width: 767.98px)" fetchpriority="high" />',
      '<link rel="preload" as="image" href="/media/showreel-poster.webp" media="(min-width: 768px)" fetchpriority="high" />',
    );
  if (!opts.noindex) lines.push(`<script type="application/ld+json">${JSON.stringify(jsonLd(path, lang, meta)).replace(/</g, '\\u003c')}</script>`);
  return lines.join('\n    ');
};

/** Browser side: keep the tags in sync with the current page. */
export const setPageMeta = (path: string, lang: Lang, meta: Meta) => {
  if (typeof document === 'undefined') return;
  document.title = meta.title;
  const set = (sel: string, attr: string, value: string) => {
    const el = document.head.querySelector(sel);
    if (el) el.setAttribute(attr, value);
  };
  const url = urlFor(path, lang);
  set('meta[name="description"]', 'content', meta.description);
  set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:title"]', 'content', meta.title);
  set('meta[property="og:description"]', 'content', meta.description);
  set('meta[property="og:url"]', 'content', url);
  set('meta[name="twitter:title"]', 'content', meta.title);
  set('meta[name="twitter:description"]', 'content', meta.description);
};
