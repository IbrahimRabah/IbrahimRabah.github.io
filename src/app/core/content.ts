import { Lang } from './site.config';

/* ------------------------------------------------------------------ */
/*  Every piece of text on the site lives here, in English and Arabic. */
/*  Edit this file to update the portfolio — no template changes needed.*/
/* ------------------------------------------------------------------ */

export interface Stat { value: number; suffix: string; label: string }
export interface Job {
  company: string; role: string; period: string; place: string; current?: boolean;
  about: string; points: string[]; tags: string[]; links: { label: string; href: string }[];
  badge?: string;
}
export interface LiveProject {
  id: string; name: string; domain: string; url?: string; soon?: boolean; kind: string; summary: string;
  built: string[]; tags: string[]; desktop: string; mobile: string; gallery: string[]; accent: string;
}
export interface MiniProject { name: string; kind: string; summary: string; tags: string[]; href?: string; icon: string }
export interface Service { icon: string; title: string; text: string; points: string[] }
export interface Faq { q: string; a: string }

export interface Content {
  meta: { title: string; description: string; keywords: string; locale: string };
  nav: { id: string; label: string }[];
  ui: {
    switchLang: string; switchLangLabel: string; letsTalk: string; menu: string; close: string; theme: string;
    skip: string; visit: string; comingSoon: string; viewMore: string; downloadCv: string; backToTop: string;
    builtWith: string; whatIBuilt: string; live: string; soon: string; requestDemo: string; present: string; scroll: string;
  };
  hero: {
    status: string; hello: string; name: string; titleA: string; rotating: string[]; titleB: string;
    lead: string; ctaPrimary: string; ctaSecondary: string; checks: string[]; stats: Stat[];
    floatA: { t: string; s: string }; floatB: { t: string; s: string }; floatC: { t: string; s: string };
  };
  about: {
    kicker: string; title: string; titleAccent: string; paragraphs: string[];
    factsTitle: string; facts: { k: string; v: string }[];
    educationTitle: string; education: { title: string; place: string; period: string; note: string }[];
    communityTitle: string; community: string[];
  };
  experience: { kicker: string; title: string; titleAccent: string; lead: string; jobs: Job[] };
  work: {
    kicker: string; title: string; titleAccent: string; lead: string; live: LiveProject[];
    upcomingTitle: string; upcomingLead: string; upcoming: LiveProject[];
    moreTitle: string; moreLead: string; more: MiniProject[];
  };
  engine: {
    kicker: string; title: string; titleAccent: string; lead: string; core: string;
    variants: string[]; benefits: { value: string; label: string; text: string }[]; features: string[]; cta: string;
  };
  services: { kicker: string; title: string; titleAccent: string; lead: string; items: Service[] };
  stack: {
    kicker: string; title: string; titleAccent: string; lead: string;
    coreTitle: string; core: { name: string; role: string }[];
    groups: { title: string; caption: string; icon: string; items: string[] }[];
  };
  process: { kicker: string; title: string; titleAccent: string; steps: { title: string; text: string }[] };
  faq: { kicker: string; title: string; titleAccent: string; items: Faq[] };
  contact: {
    kicker: string; title: string; titleAccent: string; lead: string;
    formTitle: string; nameLabel: string; namePh: string; typeLabel: string; types: string[];
    msgLabel: string; msgPh: string; send: string; sendNote: string; waGreeting: string;
    channels: { whatsapp: string; email: string; linkedin: string; github: string; facebook: string; instagram: string; phone: string };
    hrTitle: string; hrText: string;
  };
  footer: { tagline: string; rights: string; madeWith: string };
}

const en: Content = {
  meta: {
    title: 'Ibrahim Rabah (Ibrahim Mohammed) — Senior Front-End & Full-Stack Developer | Cairo, Egypt',
    description:
      'Ibrahim Mohammed Rabah — Ibrahim Rabah (إبراهيم رباح / إبراهيم محمد) — is a Senior Front-End Developer at Data Gear and a freelance full-stack developer in Cairo, Egypt. Angular, React, .NET and Java Spring. E-commerce stores, healthcare platforms, dashboards and bilingual Arabic/English websites.',
    keywords:
      'Ibrahim Rabah, Ibrahim Mohammed, Ibrahim Mohammed Rabah, إبراهيم رباح, إبراهيم محمد, إبراهيم محمد رباح, senior frontend developer Egypt, Angular developer Cairo, React developer Egypt, full stack developer Egypt, .NET developer, Java Spring developer, freelance web developer Egypt, e-commerce developer, Arabic RTL website developer, Data Gear',
    locale: 'en_US',
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ],
  ui: {
    switchLang: 'عربي', switchLangLabel: 'Switch to Arabic', letsTalk: "Let's talk", menu: 'Open menu', close: 'Close menu',
    theme: 'Toggle light / dark theme', skip: 'Skip to content', visit: 'Visit live site', comingSoon: 'Coming soon',
    viewMore: 'View code', downloadCv: 'Download CV', backToTop: 'Back to top', builtWith: 'Built with',
    whatIBuilt: 'What I built', live: 'Live', soon: 'Launching soon', requestDemo: 'Request a live demo', present: 'Present', scroll: 'Scroll',
  },
  hero: {
    status: 'Available for freelance projects & new opportunities',
    hello: "Hi, I'm",
    name: 'Ibrahim Mohammed',
    titleA: 'I craft',
    rotating: ['e-commerce stores', 'healthcare platforms', 'enterprise dashboards', 'bilingual websites', 'full-stack products'],
    titleB: 'that people love to use.',
    lead:
      'Senior Front-End Developer at Data Gear and full-stack freelancer leading a small product team. I build fast, elegant web apps with Angular or React on the front and .NET or Java Spring on the back — in Arabic and English.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'See my work',
    checks: ['Angular · React · TypeScript', '.NET & Java Spring back ends', 'Arabic + English, full RTL'],
    stats: [
      { value: 4, suffix: '+', label: 'Years of professional experience' },
      { value: 10, suffix: '', label: 'Live client platforms in production' },
      { value: 2, suffix: '', label: 'Products launching soon' },
      { value: 100, suffix: '%', label: 'Responsive, mobile-first builds' },
    ],
    floatA: { t: 'Angular', s: 'SSR · Signals · i18n' },
    floatB: { t: 'Arabic + English', s: 'Right-to-left ready' },
    floatC: { t: 'Full-stack', s: '.NET · Java Spring' },
  },
  about: {
    kicker: 'About me',
    title: 'Engineer by trade,',
    titleAccent: 'designer at heart.',
    paragraphs: [
      "I'm Ibrahim Mohammed Rabah (Ibrahim Rabah) — a Senior Front-End Developer based in Maadi, Cairo. By day I build regulatory and financial-crime platforms at Data Gear, a global RegTech company. Outside of it, I run freelance projects end-to-end with my own team: from the first idea and UI to the API, database and launch.",
      'I care about the details people feel but rarely notice: pages that load instantly, layouts that look perfect on a 320px phone, Arabic typography that feels native, and code that the next developer will thank you for.',
      'I have shipped healthcare platforms, many e-commerce stores, enterprise dashboards and company websites — and I built a reusable e-commerce engine that lets me launch a new store for a client in a fraction of the usual time and cost.',
    ],
    factsTitle: 'Quick facts for recruiters',
    facts: [
      { k: 'Current role', v: 'Senior Front-End Developer · Data Gear' },
      { k: 'Location', v: 'Maadi, Cairo, Egypt · Remote friendly' },
      { k: 'Experience', v: '3+ years professional, since 2023' },
      { k: 'Focus', v: 'Angular, React, TypeScript, .NET, Java Spring' },
      { k: 'Languages', v: 'Arabic (native) · English (professional)' },
      { k: 'Open to', v: 'Freelance projects, contracts & senior roles' },
    ],
    educationTitle: 'Education',
    education: [
      { title: 'Professional Web Development & BI Track', place: 'Information Technology Institute (ITI) — scholarship', period: '2022 – 2023', note: '9-month intensive program, plus business English and soft-skills training.' },
      { title: 'B.Sc. Computers & Information — Bioinformatics', place: 'Assiut University', period: '2018 – 2022', note: 'GPA 3.33 · Graduation project: Eye Tracking (awarded at Arab Social Innovation Day 2022).' },
    ],
    communityTitle: 'Community',
    community: ['Co-organizer · GDG Assiut', 'Web Developer · GDSC', 'ICPC · Assiut University', 'Web Committee · IEEE'],
  },
  experience: {
    kicker: 'Experience',
    title: 'Where I work',
    titleAccent: '& what I ship.',
    lead: 'Enterprise products by day, client launches by night — with the same standard for quality.',
    jobs: [
      {
        company: 'Data Gear', role: 'Senior Front-End Developer', period: 'Feb 2024 — Present', place: 'Cairo, Egypt (R&D Center)', current: true,
        badge: 'Promoted to Senior · Jan 2026',
        about:
          'Data Gear is a global RegTech & AI company founded in 2007, headquartered in the United States with its R&D center in Cairo and offices in Nairobi and Riyadh. It helps banks and financial institutions fight financial crime with compliance, fraud-management and trade-finance platforms.',
        points: [
          'Build front ends for regulatory platforms covering Anti-Money Laundering (AML), FATCA, KYC and data visualization.',
          'Integrate complex UI workflows with back-end APIs for financial-crime management and case decisions.',
          'Develop enterprise BI dashboards for data warehousing and business intelligence.',
          'Own performance, accessibility and responsiveness across devices and browsers.',
        ],
        tags: ['Angular', 'TypeScript', 'PrimeNG', 'RxJS', 'Data Viz', 'REST APIs'],
        links: [{ label: 'datagearbi.com', href: 'https://datagearbi.com/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/datagearbi/' }],
      },
      {
        company: 'Shura Solutions', role: 'Front-End Developer', period: 'Jun 2023 — Feb 2024', place: 'Egypt',
        about: 'A software company building large-scale web products for travel services and e-commerce analytics.',
        points: [
          'NDC (New Distribution Capability): a booking platform for flights, hotels and car rentals, integrated with suppliers like Amadeus for real-time availability and pricing.',
          'El Zatona: an e-commerce analytics platform and its “Price Hunter” module that compares product prices across retailers.',
          'Built reusable Angular components and responsive, data-heavy interfaces.',
        ],
        tags: ['Angular', 'TypeScript', 'Bootstrap', 'REST APIs'],
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/shura-solutions/' }],
      },
      {
        company: 'Freelance & Team Lead', role: 'Full-Stack Developer', period: '2022 — Present', place: 'Remote · Egypt & the Gulf', current: true,
        about: 'I lead a small team delivering complete products for clients — discovery, UI, front end, back end, deployment and support.',
        points: [
          'Shipped HEXA Medical Hub and Royal Iron, both live and bilingual (Arabic / English).',
          'Built many e-commerce stores on my own reusable e-commerce engine.',
          'Delivered healthcare and fitness platforms, multi-role management systems and admin dashboards.',
          'Full stack: Angular or React on the front, .NET or Java Spring Boot on the back.',
        ],
        tags: ['Angular', 'React', '.NET', 'Java Spring', 'SQL Server', 'SEO'],
        links: [{ label: 'WhatsApp', href: 'https://wa.me/201090386165' }],
      },
    ],
  },
  work: {
    kicker: 'Selected work',
    title: 'Live products',
    titleAccent: 'people use every day.',
    lead: 'Real businesses, real traffic. Open any of them and look around.',
    live: [
      {
        id: 'hexa', name: 'HEXA Medical Hub', domain: 'hexa-hospital.com', url: 'https://hexa-hospital.com/',
        kind: 'Healthcare & real-estate · 6th of October City', accent: '#14b8a6',
        summary: 'The digital home of the largest medical & commercial hub in 6th of October City — a hospital, private clinics and retail units, with 96 investment units on sale.',
        built: ['Bilingual Arabic / English site with full RTL', 'Clinic & retail unit specifications, gallery and news', 'Lead capture: unit booking, brochure download, WhatsApp & call shortcuts', 'SEO-ready, fast and fully responsive'],
        tags: ['Angular', 'SSR', 'i18n / RTL', 'SEO'],
        desktop: 'images/work/hexa-full.webp', mobile: 'images/work/hexa-mobile.webp',
        gallery: ['images/work/hexa-en-desktop.webp', 'images/work/hexa-desktop.webp', 'images/work/hexa-section1.webp', 'images/work/hexa-section2.webp'],
      },
      {
        id: 'royal', name: 'Royal Iron', domain: 'royal-iron.com', url: 'https://royal-iron.com/',
        kind: 'E-commerce · Handcrafted furniture, Egypt', accent: '#c9a25a',
        summary: 'A premium online store for handcrafted wrought-iron & wood furniture and custom architectural works (doors, windows, stairs) — crafted in Egypt since 2008.',
        built: ['Full storefront: catalog, categories, product pages, cart & checkout', 'Cash-on-delivery orders and order tracking (“My orders”)', 'Custom-design request flow and architectural works gallery', 'Arabic / English with a refined, luxury look'],
        tags: ['E-commerce engine', 'Angular', '.NET API', 'i18n / RTL'],
        desktop: 'images/work/royal-full.webp', mobile: 'images/work/royal-mobile.webp',
        gallery: ['images/work/royal-desktop.webp', 'images/work/royal-section1.webp', 'images/work/royal-section2.webp'],
      },
    ],
    upcomingTitle: 'Launching soon',
    upcomingLead: 'Two products my team is about to launch — real screens from the current builds.',
    upcoming: [
      {
        id: 'evently', name: 'Evently', domain: 'evently — preview', soon: true,
        kind: 'Digital invitations · Weddings & every occasion', accent: '#b4474a',
        summary: 'A platform to design elegant digital invitations in minutes — weddings, katb ketab, engagements, birthdays, graduations and more — then share them and track RSVPs in one place.',
        built: ['Ready-made, beautifully styled templates for every occasion', 'Invitation builder: names, date, venue, map, music, gallery and countdown', 'Guest list & RSVP tracking with live attendance stats', 'One-tap sharing on WhatsApp, Arabic / English with full RTL'],
        tags: ['Angular', 'Full-stack', 'i18n / RTL', 'RSVP'],
        desktop: 'images/work/evently-full.webp', mobile: 'images/work/evently-mobile.webp',
        gallery: ['images/work/evently-desktop.webp', 'images/work/evently-section1.webp', 'images/work/evently-section2.webp', 'images/work/evently-section3.webp'],
      },
      {
        id: 'cobalt', name: 'Cobalt', domain: 'cobalt — preview', soon: true,
        kind: 'E-commerce · Iron & wood furniture studio', accent: '#3b6cf6',
        summary: 'A modern online store for an iron-and-wood furniture studio in Cairo — launched on my reusable e-commerce engine with a completely new identity: proof that one core can power very different brands.',
        built: ['Built on my reusable e-commerce engine, fully rebranded', 'Catalog, best sellers, new arrivals, cart and cash-on-delivery', 'Custom-design requests, workshop process and completed projects', 'Clean industrial design, Arabic / English, fully responsive'],
        tags: ['E-commerce engine', 'Angular', '.NET API', 'i18n / RTL'],
        desktop: 'images/work/cobalt-full.webp', mobile: 'images/work/cobalt-mobile.webp',
        gallery: ['images/work/cobalt-desktop.webp', 'images/work/cobalt-section1.webp', 'images/work/cobalt-section2.webp', 'images/work/cobalt-section3.webp', 'images/work/cobalt-section4.webp'],
      },
    ],
    moreTitle: 'More projects',
    moreLead: 'Healthcare, e-commerce, management systems and more.',
    more: [
      { icon: 'heart', name: 'Doctor Diet', kind: 'Health & fitness platform', summary: 'Personalized weight-loss, weight-gain and body-building plans with doctor monitoring and patient feedback.', tags: ['Angular', '.NET'] },
      { icon: 'hospital', name: 'Dawi — Hospital System', kind: 'Healthcare management', summary: 'Hospital management system for patients, doctors, appointments and medical records.', tags: ['Angular', 'Healthcare'], href: 'https://github.com/IbrahimRabah/Dawi' },
      { icon: 'users', name: 'Pluto — Multi-Role System', kind: 'Team & project management', summary: 'Admins, managers, team leaders, sellers, HR and interviewees in one platform: teams, tasks and onboarding.', tags: ['Angular', 'RBAC'], href: 'https://github.com/IbrahimRabah/Pluto' },
      { icon: 'cart', name: 'Multi-Vendor Electronics Store', kind: 'E-commerce marketplace', summary: 'Admins, sellers, shippers and customers; approvals, orders, delivery tracking, revenue and analytics.', tags: ['Angular', '.NET', 'SQL Server'] },
      { icon: 'bag', name: 'Clothing Store System', kind: 'E-commerce', summary: 'Browse, like, comment and buy, with admin sales oversight and product analytics.', tags: ['Angular', 'E-commerce'] },
      { icon: 'plane', name: 'NDC Booking Platform', kind: 'Travel · Flights, hotels, cars', summary: 'Real-time availability and pricing from suppliers such as Amadeus.', tags: ['Angular', 'Enterprise'] },
      { icon: 'chart', name: 'El Zatona · Price Hunter', kind: 'E-commerce analytics', summary: 'Compares product prices across retailers to help shoppers decide.', tags: ['Angular', 'Analytics'] },
      { icon: 'doc', name: 'CV Builder', kind: 'Web app', summary: 'Build a professional CV by filling one form — with comments, likes and chat.', tags: ['.NET MVC', 'SQL Server'] },
      { icon: 'clock', name: 'Attendance', kind: 'Web app', summary: 'Attendance tracking web app.', tags: ['Frontend', 'Vercel'], href: 'https://attendance-five-peach.vercel.app' },
    ],
  },
  engine: {
    kicker: 'My secret weapon',
    title: 'A reusable e‑commerce engine,',
    titleAccent: 'tailored to every brand.',
    lead: 'I built a production-ready e-commerce core that I clone and customize for each client’s business — new branding, catalog, flows and integrations — instead of starting from zero. Royal Iron and Cobalt both run on it. You get a battle-tested store, faster and for less.',
    core: 'E-commerce Core',
    variants: ['Furniture', 'Fashion', 'Electronics', 'Pharmacy', 'Beauty', 'Food'],
    benefits: [
      { value: 'Weeks', label: 'not months', text: 'Launch on a proven foundation instead of rebuilding the basics.' },
      { value: 'Lower', label: 'cost', text: 'You pay for your unique features — not for re-inventing a cart.' },
      { value: 'Proven', label: 'quality', text: 'Every store improves the engine, so each launch is more stable.' },
    ],
    features: ['Catalog, categories & search', 'Cart, checkout & cash-on-delivery', 'Orders & customer accounts', 'Admin dashboard & reports', 'Arabic / English + RTL', 'SEO & performance tuned', 'Payment & shipping integrations', 'Fully rebrandable UI'],
    cta: 'Get your store',
  },
  services: {
    kicker: 'Services',
    title: 'What I can',
    titleAccent: 'build for you.',
    lead: 'From a single landing page to a complete platform — with one accountable person from start to finish.',
    items: [
      { icon: 'cart', title: 'E-commerce stores', text: 'Beautiful stores that sell, built on my reusable engine and tailored to your brand.', points: ['Catalog, cart & checkout', 'Admin & orders', 'COD & online payments'] },
      { icon: 'heart', title: 'Healthcare platforms', text: 'Hospital, clinic and wellness systems that patients and doctors find simple.', points: ['Bookings & records', 'Doctor dashboards', 'Secure by design'] },
      { icon: 'chart', title: 'Dashboards & admin panels', text: 'Enterprise-grade dashboards with roles, tables, charts and real-time data.', points: ['RBAC & workflows', 'Data visualization', 'BI & reporting'] },
      { icon: 'globe', title: 'Company websites', text: 'Fast, SEO-ready websites that turn visitors into leads — in Arabic, English or both.', points: ['SEO & SSR', 'Lead capture', 'Full RTL support'] },
      { icon: 'layers', title: 'Full-stack web apps', text: 'Angular or React front ends with .NET or Java Spring Boot APIs and SQL databases.', points: ['Clean architecture', 'REST APIs', 'Deployment'] },
      { icon: 'bolt', title: 'Performance & rescue', text: 'Make an existing app faster, responsive and maintainable again.', points: ['Core Web Vitals', 'Refactoring', 'Mobile polish'] },
    ],
  },
  stack: {
    kicker: 'Tech stack',
    title: 'Tools I use',
    titleAccent: 'to ship with confidence.',
    lead: 'Front end, back end and everything that makes them work together.',
    coreTitle: 'Core stack',
    core: [
      { name: 'Angular', role: 'My main front-end framework — enterprise apps, SSR and i18n.' },
      { name: 'React', role: 'Fast, component-driven front ends for client products.' },
      { name: '.NET', role: 'ASP.NET Core APIs, MVC and Entity Framework.' },
      { name: 'Spring Boot', role: 'Java back ends and clean REST APIs.' },
    ],
    groups: [
      { title: 'Front end', caption: 'Interfaces people enjoy using', icon: 'devices', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'RxJS', 'Signals', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS', 'Bootstrap', 'Angular Material', 'PrimeNG', 'jQuery'] },
      { title: 'Back end', caption: 'APIs, data and business logic', icon: 'database', items: ['.NET', 'C#', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Entity Framework Core', 'Java', 'Spring Boot', 'SQL Server', 'REST APIs'] },
      { title: 'Engineering', caption: 'How I keep code clean and fast', icon: 'puzzle', items: ['OOP', 'SOLID', 'Design Patterns', 'Unit Testing', 'SSR & SEO', 'i18n / RTL', 'Git', 'Responsive Design'] },
    ],
  },
  process: {
    kicker: 'How we work',
    title: 'A clear process,',
    titleAccent: 'no surprises.',
    steps: [
      { title: 'Discover', text: 'We talk about your business, users and goals. You get a clear scope, timeline and price.' },
      { title: 'Design', text: 'Clean, modern UI with your brand — reviewed with you before a line of production code.' },
      { title: 'Build', text: 'Weekly progress you can click through. Front end, back end and integrations.' },
      { title: 'Launch & grow', text: 'Deployment, SEO setup, handover and ongoing support whenever you need it.' },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Questions,',
    titleAccent: 'answered.',
    items: [
      { q: 'Who is Ibrahim Rabah (Ibrahim Mohammed)?', a: 'Ibrahim Mohammed Rabah — Ibrahim Rabah (إبراهيم رباح / إبراهيم محمد) — is a Senior Front-End Developer at Data Gear and a freelance full-stack web developer based in Cairo, Egypt. He builds e-commerce stores, healthcare platforms, dashboards and bilingual Arabic/English websites with Angular, React, .NET and Java Spring.' },
      { q: 'Are you available for freelance projects?', a: 'Yes. I work with my team on freelance projects for clients in Egypt, the Gulf and worldwide. Message me on WhatsApp or LinkedIn with a short description and I will reply with next steps.' },
      { q: 'Can you build both the front end and the back end?', a: 'Yes — full-stack. Angular or React on the front end, and .NET (ASP.NET Core) or Java Spring Boot on the back end with SQL databases.' },
      { q: 'Do you build Arabic websites with RTL support?', a: 'Absolutely. Most of my projects are bilingual Arabic/English with complete right-to-left layouts, Arabic typography and SEO for both languages.' },
      { q: 'How can you deliver an e-commerce store faster and cheaper?', a: 'I own a reusable, production-tested e-commerce engine. For each client I clone it and tailor the branding, catalog, flows and integrations, so you only pay for what is unique to your business.' },
      { q: 'Are you open to full-time or senior roles?', a: 'I am open to discussing senior front-end or full-stack opportunities. Recruiters can download my CV here or reach me directly on LinkedIn or by email.' },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: "Let's build something",
    titleAccent: 'remarkable together.',
    lead: 'Hiring, a new project, or just a question? The fastest way to reach me is WhatsApp.',
    formTitle: 'Send a quick message',
    nameLabel: 'Your name', namePh: 'e.g. Ahmed Ali',
    typeLabel: 'I am interested in', types: ['A new project', 'An e-commerce store', 'Hiring Ibrahim', 'Something else'],
    msgLabel: 'Message', msgPh: 'Tell me a little about your idea, timeline or role…',
    send: 'Send on WhatsApp', sendNote: 'Opens WhatsApp with your message ready to send.',
    waGreeting: 'Hello Ibrahim, I found your portfolio.',
    channels: { whatsapp: 'WhatsApp', email: 'Email', linkedin: 'LinkedIn', github: 'GitHub', facebook: 'Facebook', instagram: 'Instagram', phone: 'Phone' },
    hrTitle: 'For recruiters & HR',
    hrText: 'Download my CV or connect on LinkedIn — I usually reply within a day.',
  },
  footer: { tagline: 'Senior Front-End & Full-Stack Developer · Cairo, Egypt', rights: 'All rights reserved.', madeWith: 'Designed & built by Ibrahim with Angular.' },
};

const ar: Content = {
  meta: {
    title: 'إبراهيم رباح (إبراهيم محمد) — مطوّر واجهات أمامية أول ومطوّر Full-Stack | القاهرة، مصر',
    description:
      'إبراهيم محمد رباح — إبراهيم رباح (Ibrahim Rabah / Ibrahim Mohammed) — مطوّر واجهات أمامية أول في شركة Data Gear ومطوّر Full-Stack مستقل في القاهرة، مصر. Angular و React و .NET و Java Spring. متاجر إلكترونية، منصات رعاية صحية، لوحات تحكم ومواقع ثنائية اللغة عربي/إنجليزي.',
    keywords:
      'إبراهيم رباح, إبراهيم محمد, إبراهيم محمد رباح, Ibrahim Rabah, Ibrahim Mohammed, مطور ويب مصر, مطور Angular القاهرة, مطور React مصر, مطور فول ستاك, مطور .NET, مبرمج متاجر إلكترونية, عمل حر برمجة مواقع, تصميم مواقع عربي إنجليزي, Data Gear',
    locale: 'ar_EG',
  },
  nav: [
    { id: 'about', label: 'عنّي' },
    { id: 'experience', label: 'الخبرات' },
    { id: 'work', label: 'أعمالي' },
    { id: 'services', label: 'الخدمات' },
    { id: 'contact', label: 'تواصل' },
  ],
  ui: {
    switchLang: 'EN', switchLangLabel: 'التبديل إلى الإنجليزية', letsTalk: 'لنتحدث', menu: 'فتح القائمة', close: 'إغلاق القائمة',
    theme: 'تبديل الوضع الفاتح / الداكن', skip: 'تخطَّ إلى المحتوى', visit: 'زيارة الموقع', comingSoon: 'قريبًا',
    viewMore: 'عرض الكود', downloadCv: 'تحميل السيرة الذاتية', backToTop: 'العودة للأعلى', builtWith: 'التقنيات',
    whatIBuilt: 'ما الذي بنيته', live: 'مباشر', soon: 'يُطلق قريبًا', requestDemo: 'اطلب عرضًا مباشرًا', present: 'حتى الآن', scroll: 'مرّر',
  },
  hero: {
    status: 'متاح لمشاريع العمل الحر والفرص الجديدة',
    hello: 'أهلًا، أنا',
    name: 'إبراهيم محمد',
    titleA: 'أصنع',
    rotating: ['متاجر إلكترونية', 'منصات رعاية صحية', 'لوحات تحكم للشركات', 'مواقع ثنائية اللغة', 'منتجات Full-Stack'],
    titleB: 'يحب الناس استخدامها.',
    lead:
      'مطوّر واجهات أمامية أول في Data Gear، ومطوّر Full-Stack مستقل أقود فريقًا صغيرًا. أبني تطبيقات ويب سريعة وأنيقة باستخدام Angular أو React في الواجهة، و .NET أو Java Spring في الخلفية — بالعربية والإنجليزية.',
    ctaPrimary: 'ابدأ مشروعك',
    ctaSecondary: 'شاهد أعمالي',
    checks: ['Angular · React · TypeScript', 'خلفيات .NET و Java Spring', 'عربي + إنجليزي ودعم كامل لـ RTL'],
    stats: [
      { value: 3, suffix: '+', label: 'سنوات خبرة احترافية' },
      { value: 2, suffix: '', label: 'منصات لعملاء تعمل مباشرة' },
      { value: 2, suffix: '', label: 'منتجات تُطلق قريبًا' },
      { value: 100, suffix: '%', label: 'تصميم متجاوب لكل الشاشات' },
    ],
    floatA: { t: 'Angular', s: 'SSR · Signals · i18n' },
    floatB: { t: 'عربي + English', s: 'جاهز للاتجاه من اليمين لليسار' },
    floatC: { t: 'Full-stack', s: '.NET · Java Spring' },
  },
  about: {
    kicker: 'عنّي',
    title: 'مهندس بالمهنة،',
    titleAccent: 'ومصمّم بالشغف.',
    paragraphs: [
      'أنا إبراهيم محمد رباح (إبراهيم رباح) — مطوّر واجهات أمامية أول مقيم في المعادي، القاهرة. أعمل في شركة Data Gear العالمية المتخصصة في حلول RegTech على بناء منصات الامتثال ومكافحة الجرائم المالية. وبجانب ذلك أدير مشاريع العمل الحر بالكامل مع فريقي: من الفكرة والتصميم حتى الـ API وقاعدة البيانات والإطلاق.',
      'أهتم بالتفاصيل التي يشعر بها المستخدم دون أن يلاحظها: صفحات تفتح فورًا، تصميم مثالي حتى على شاشة 320px، خطوط عربية تبدو طبيعية، وكود نظيف يشكرك عليه المطوّر التالي.',
      'نفّذت منصات رعاية صحية، والعديد من المتاجر الإلكترونية، ولوحات تحكم للشركات ومواقع تعريفية — وبنيت محرّك متاجر إلكترونية قابلًا لإعادة الاستخدام يتيح لي إطلاق متجر جديد لأي عميل في جزء بسيط من الوقت والتكلفة المعتادين.',
    ],
    factsTitle: 'معلومات سريعة لمسؤولي التوظيف',
    facts: [
      { k: 'الوظيفة الحالية', v: 'مطوّر واجهات أمامية أول · Data Gear' },
      { k: 'الموقع', v: 'المعادي، القاهرة، مصر · متاح للعمل عن بُعد' },
      { k: 'الخبرة', v: 'أكثر من 3 سنوات احترافية منذ 2023' },
      { k: 'التخصص', v: 'Angular و React و TypeScript و .NET و Java Spring' },
      { k: 'اللغات', v: 'العربية (الأم) · الإنجليزية (احترافية)' },
      { k: 'متاح لـ', v: 'مشاريع حرة، عقود، ووظائف Senior' },
    ],
    educationTitle: 'التعليم',
    education: [
      { title: 'مسار تطوير الويب الاحترافي وذكاء الأعمال', place: 'معهد تكنولوجيا المعلومات (ITI) — منحة', period: '2022 – 2023', note: 'برنامج مكثّف لمدة 9 أشهر، مع تدريب على الإنجليزية للأعمال والمهارات الشخصية.' },
      { title: 'بكالوريوس الحاسبات والمعلومات — المعلوماتية الحيوية', place: 'جامعة أسيوط', period: '2018 – 2022', note: 'تقدير تراكمي 3.33 · مشروع التخرج: تتبّع حركة العين (حاصل على شهادة يوم الابتكار الاجتماعي العربي 2022).' },
    ],
    communityTitle: 'المجتمع التقني',
    community: ['منظّم مشارك · GDG أسيوط', 'مطوّر ويب · GDSC', 'ICPC · جامعة أسيوط', 'لجنة الويب · IEEE'],
  },
  experience: {
    kicker: 'الخبرات',
    title: 'أين أعمل',
    titleAccent: 'وماذا أُنجز.',
    lead: 'منتجات مؤسسية نهارًا، وإطلاقات لعملاء ليلًا — بنفس معيار الجودة.',
    jobs: [
      {
        company: 'Data Gear', role: 'مطوّر واجهات أمامية أول', period: 'فبراير 2024 — حتى الآن', place: 'القاهرة، مصر (مركز البحث والتطوير)', current: true,
        badge: 'ترقية إلى Senior · يناير 2026',
        about:
          'Data Gear شركة عالمية في مجال RegTech والذكاء الاصطناعي تأسست عام 2007، مقرها الرئيسي في الولايات المتحدة ومركز البحث والتطوير في القاهرة ولها مكاتب في نيروبي والرياض. تساعد البنوك والمؤسسات المالية على مكافحة الجرائم المالية عبر منصات الامتثال وإدارة الاحتيال وتمويل التجارة.',
        points: [
          'تطوير واجهات منصات رقابية تشمل مكافحة غسل الأموال (AML) و FATCA و KYC وتصوير البيانات.',
          'ربط مسارات واجهات معقدة بالـ APIs لأنظمة إدارة الجرائم المالية واتخاذ القرار.',
          'تطوير لوحات تحكم مؤسسية لمستودعات البيانات وذكاء الأعمال.',
          'مسؤول عن الأداء وسهولة الوصول والتجاوب عبر كل الأجهزة والمتصفحات.',
        ],
        tags: ['Angular', 'TypeScript', 'PrimeNG', 'RxJS', 'Data Viz', 'REST APIs'],
        links: [{ label: 'datagearbi.com', href: 'https://datagearbi.com/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/datagearbi/' }],
      },
      {
        company: 'Shura Solutions', role: 'مطوّر واجهات أمامية', period: 'يونيو 2023 — فبراير 2024', place: 'مصر',
        about: 'شركة برمجيات تبني منتجات ويب كبيرة في مجالي خدمات السفر وتحليلات التجارة الإلكترونية.',
        points: [
          'NDC: منصة حجز طيران وفنادق وتأجير سيارات، متصلة بمزوّدين مثل Amadeus لعرض الأسعار والتوافر لحظيًا.',
          'الزتونة: منصة تحليلات للتجارة الإلكترونية ووحدة “Price Hunter” لمقارنة أسعار المنتجات بين المتاجر.',
          'بناء مكوّنات Angular قابلة لإعادة الاستخدام وواجهات متجاوبة مليئة بالبيانات.',
        ],
        tags: ['Angular', 'TypeScript', 'Bootstrap', 'REST APIs'],
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/shura-solutions/' }],
      },
      {
        company: 'عمل حر وقيادة فريق', role: 'مطوّر Full-Stack', period: '2022 — حتى الآن', place: 'عن بُعد · مصر والخليج', current: true,
        about: 'أقود فريقًا صغيرًا يسلّم منتجات كاملة للعملاء — من التحليل والتصميم إلى الواجهة والخلفية والنشر والدعم.',
        points: [
          'أطلقنا HEXA Medical Hub و Royal Iron، وكلاهما يعمل مباشرة بالعربية والإنجليزية.',
          'بنيت العديد من المتاجر الإلكترونية على محرّك المتاجر الخاص بي القابل لإعادة الاستخدام.',
          'نفّذت منصات رعاية صحية ولياقة، وأنظمة إدارة متعددة الأدوار، ولوحات تحكم.',
          'Full-stack: ‏Angular أو React في الواجهة، و .NET أو Java Spring Boot في الخلفية.',
        ],
        tags: ['Angular', 'React', '.NET', 'Java Spring', 'SQL Server', 'SEO'],
        links: [{ label: 'واتساب', href: 'https://wa.me/201090386165' }],
      },
    ],
  },
  work: {
    kicker: 'أعمال مختارة',
    title: 'منتجات مباشرة',
    titleAccent: 'يستخدمها الناس يوميًا.',
    lead: 'أعمال حقيقية وزوار حقيقيون. افتح أيًّا منها وتجوّل بنفسك.',
    live: [
      {
        id: 'hexa', name: 'HEXA Medical Hub', domain: 'hexa-hospital.com', url: 'https://hexa-hospital.com/',
        kind: 'رعاية صحية وعقارات · مدينة 6 أكتوبر', accent: '#14b8a6',
        summary: 'الواجهة الرقمية لأكبر صرح طبي وتجاري في مدينة 6 أكتوبر — مستشفى عام وعيادات خاصة ومحلات تجارية، مع 96 وحدة استثمارية.',
        built: ['موقع ثنائي اللغة عربي / إنجليزي بدعم كامل لـ RTL', 'مواصفات العيادات والمحلات، معرض الأعمال والأخبار', 'جمع العملاء المحتملين: حجز الوحدات، تحميل البروشور، واتساب واتصال مباشر', 'جاهز لمحركات البحث، سريع ومتجاوب بالكامل'],
        tags: ['Angular', 'SSR', 'i18n / RTL', 'SEO'],
        desktop: 'images/work/hexa-ar-full.webp', mobile: 'images/work/hexa-mobile.webp',
        gallery: ['images/work/hexa-desktop.webp', 'images/work/hexa-en-desktop.webp', 'images/work/hexa-section1.webp', 'images/work/hexa-section2.webp'],
      },
      {
        id: 'royal', name: 'Royal Iron — رويال آيرون', domain: 'royal-iron.com', url: 'https://royal-iron.com/',
        kind: 'متجر إلكتروني · أثاث يدوي الصنع، مصر', accent: '#c9a25a',
        summary: 'متجر إلكتروني راقٍ لأثاث الحديد المشغول والخشب المصنوع يدويًا والأعمال المعمارية حسب الطلب (أبواب، شبابيك، سلالم) — صناعة مصرية منذ 2008.',
        built: ['متجر كامل: كتالوج، أقسام، صفحات منتجات، سلة ودفع', 'الدفع عند الاستلام ومتابعة الطلبات (“طلباتي”)', 'طلب تصميم خاص ومعرض الأعمال المعمارية', 'عربي / إنجليزي بمظهر فاخر وأنيق'],
        tags: ['محرك المتاجر', 'Angular', '.NET API', 'i18n / RTL'],
        desktop: 'images/work/royal-full.webp', mobile: 'images/work/royal-mobile.webp',
        gallery: ['images/work/royal-desktop.webp', 'images/work/royal-section1.webp', 'images/work/royal-section2.webp'],
      },
    ],
    upcomingTitle: 'يُطلق قريبًا',
    upcomingLead: 'منتجان يستعد فريقي لإطلاقهما — شاشات حقيقية من النسخ الحالية.',
    upcoming: [
      {
        id: 'evently', name: 'Evently', domain: 'evently — preview', soon: true,
        kind: 'دعوات إلكترونية · أفراح وكل المناسبات', accent: '#b4474a',
        summary: 'منصة لتصميم دعوات إلكترونية راقية في دقائق — زفاف، كتب كتاب، خطوبة، أعياد ميلاد، تخرج وغيرها — ثم مشاركتها ومتابعة تأكيد الحضور في مكان واحد.',
        built: ['تصميمات جاهزة وأنيقة لكل مناسبة', 'منشئ دعوات: الأسماء والموعد والمكان والخريطة والموسيقى والصور والعد التنازلي', 'قائمة الضيوف ومتابعة تأكيد الحضور بإحصائيات لحظية', 'مشاركة بضغطة على واتساب، عربي / إنجليزي بدعم كامل لـ RTL'],
        tags: ['Angular', 'Full-stack', 'i18n / RTL', 'RSVP'],
        desktop: 'images/work/evently-full.webp', mobile: 'images/work/evently-mobile.webp',
        gallery: ['images/work/evently-desktop.webp', 'images/work/evently-section1.webp', 'images/work/evently-section2.webp', 'images/work/evently-section3.webp'],
      },
      {
        id: 'cobalt', name: 'Cobalt', domain: 'cobalt — preview', soon: true,
        kind: 'متجر إلكتروني · استوديو أثاث حديد وخشب', accent: '#3b6cf6',
        summary: 'متجر إلكتروني عصري لورشة أثاث حديد وخشب في القاهرة — مبني على محرّك المتاجر الخاص بي بهوية مختلفة تمامًا: دليل على أن نواة واحدة تشغّل علامات تجارية مختلفة جدًا.',
        built: ['مبني على محرّك المتاجر القابل لإعادة الاستخدام بهوية جديدة بالكامل', 'كتالوج، الأكثر مبيعًا، وصل حديثًا، سلة ودفع عند الاستلام', 'طلب تصميم خاص، مراحل العمل في الورشة، والمشاريع المنفّذة', 'تصميم صناعي نظيف، عربي / إنجليزي، ومتجاوب بالكامل'],
        tags: ['محرك المتاجر', 'Angular', '.NET API', 'i18n / RTL'],
        desktop: 'images/work/cobalt-full.webp', mobile: 'images/work/cobalt-mobile.webp',
        gallery: ['images/work/cobalt-desktop.webp', 'images/work/cobalt-section1.webp', 'images/work/cobalt-section2.webp', 'images/work/cobalt-section3.webp', 'images/work/cobalt-section4.webp'],
      },
    ],
    moreTitle: 'مشاريع أخرى',
    moreLead: 'رعاية صحية، تجارة إلكترونية، أنظمة إدارة والمزيد.',
    more: [
      { icon: 'heart', name: 'Doctor Diet', kind: 'منصة صحة ولياقة', summary: 'خطط مخصّصة لإنقاص الوزن وزيادته وبناء العضلات مع متابعة الطبيب وتقييمات المرضى.', tags: ['Angular', '.NET'] },
      { icon: 'hospital', name: 'داوي — نظام مستشفى', kind: 'إدارة رعاية صحية', summary: 'نظام إدارة مستشفى للمرضى والأطباء والمواعيد والسجلات الطبية.', tags: ['Angular', 'Healthcare'], href: 'https://github.com/IbrahimRabah/Dawi' },
      { icon: 'users', name: 'Pluto — نظام متعدد الأدوار', kind: 'إدارة الفرق والمشاريع', summary: 'مدير، مدير فريق، قائد فريق، بائع، موارد بشرية ومتقدمون للوظائف في منصة واحدة: فرق ومهام وتعيين.', tags: ['Angular', 'RBAC'], href: 'https://github.com/IbrahimRabah/Pluto' },
      { icon: 'cart', name: 'متجر إلكترونيات متعدد البائعين', kind: 'سوق إلكتروني', summary: 'مدير وبائعون وشركات شحن وعملاء؛ موافقات وطلبات وتتبّع شحن وإيرادات وتحليلات.', tags: ['Angular', '.NET', 'SQL Server'] },
      { icon: 'bag', name: 'نظام متجر ملابس', kind: 'تجارة إلكترونية', summary: 'تصفّح وإعجاب وتعليق وشراء، مع متابعة المبيعات وتحليلات المنتجات للإدارة.', tags: ['Angular', 'E-commerce'] },
      { icon: 'plane', name: 'منصة حجز NDC', kind: 'سفر · طيران وفنادق وسيارات', summary: 'أسعار وتوافر لحظي من مزوّدين مثل Amadeus.', tags: ['Angular', 'Enterprise'] },
      { icon: 'chart', name: 'الزتونة · Price Hunter', kind: 'تحليلات تجارة إلكترونية', summary: 'مقارنة أسعار المنتجات بين المتاجر لمساعدة المشتري على القرار.', tags: ['Angular', 'Analytics'] },
      { icon: 'doc', name: 'CV Builder', kind: 'تطبيق ويب', summary: 'إنشاء سيرة ذاتية احترافية بملء نموذج واحد — مع تعليقات وإعجابات ودردشة.', tags: ['.NET MVC', 'SQL Server'] },
      { icon: 'clock', name: 'Attendance', kind: 'تطبيق ويب', summary: 'تطبيق ويب لمتابعة الحضور.', tags: ['Frontend', 'Vercel'], href: 'https://attendance-five-peach.vercel.app' },
    ],
  },
  engine: {
    kicker: 'سلاحي السري',
    title: 'محرّك متاجر إلكترونية قابل لإعادة الاستخدام،',
    titleAccent: 'مُفصّل على مقاس كل علامة تجارية.',
    lead: 'بنيت نواة متجر إلكتروني جاهزة للإنتاج، آخذ منها نسخة وأخصّصها حسب بيزنس كل عميل — هوية بصرية وكتالوج ومسارات وتكاملات جديدة — بدلًا من البدء من الصفر. ‏Royal Iron و Cobalt يعملان عليه. تحصل على متجر مُجرّب، أسرع وبتكلفة أقل.',
    core: 'نواة المتجر',
    variants: ['أثاث', 'أزياء', 'إلكترونيات', 'صيدلية', 'تجميل', 'أغذية'],
    benefits: [
      { value: 'أسابيع', label: 'لا شهور', text: 'إطلاق على أساس مُجرّب بدلًا من إعادة بناء الأساسيات.' },
      { value: 'تكلفة', label: 'أقل', text: 'تدفع مقابل ميزاتك الفريدة فقط — لا مقابل إعادة اختراع السلة.' },
      { value: 'جودة', label: 'مُثبتة', text: 'كل متجر يطوّر المحرّك، فيصبح كل إطلاق أكثر استقرارًا.' },
    ],
    features: ['كتالوج وأقسام وبحث', 'سلة ودفع والدفع عند الاستلام', 'طلبات وحسابات العملاء', 'لوحة تحكم وتقارير', 'عربي / إنجليزي + RTL', 'محسّن للسيو والأداء', 'تكامل الدفع والشحن', 'واجهة قابلة لتغيير الهوية بالكامل'],
    cta: 'احصل على متجرك',
  },
  services: {
    kicker: 'الخدمات',
    title: 'ما الذي يمكنني',
    titleAccent: 'بناؤه لك.',
    lead: 'من صفحة هبوط واحدة إلى منصة كاملة — مع شخص واحد مسؤول من البداية للنهاية.',
    items: [
      { icon: 'cart', title: 'متاجر إلكترونية', text: 'متاجر جميلة تبيع، مبنية على محرّكي القابل لإعادة الاستخدام ومُفصّلة لعلامتك.', points: ['كتالوج وسلة ودفع', 'لوحة تحكم وطلبات', 'الدفع عند الاستلام وأونلاين'] },
      { icon: 'heart', title: 'منصات رعاية صحية', text: 'أنظمة مستشفيات وعيادات وعافية يجدها المرضى والأطباء بسيطة.', points: ['حجوزات وسجلات', 'لوحات للأطباء', 'آمنة من الأساس'] },
      { icon: 'chart', title: 'لوحات تحكم وإدارة', text: 'لوحات مؤسسية بصلاحيات وجداول ورسوم بيانية وبيانات لحظية.', points: ['صلاحيات ومسارات عمل', 'تصوير البيانات', 'ذكاء أعمال وتقارير'] },
      { icon: 'globe', title: 'مواقع الشركات', text: 'مواقع سريعة جاهزة للسيو تحوّل الزوار لعملاء — بالعربية أو الإنجليزية أو كلاهما.', points: ['SEO و SSR', 'جمع العملاء المحتملين', 'دعم كامل لـ RTL'] },
      { icon: 'layers', title: 'تطبيقات Full-Stack', text: 'واجهات Angular أو React مع APIs بـ .NET أو Java Spring Boot وقواعد بيانات SQL.', points: ['معمارية نظيفة', 'REST APIs', 'النشر والاستضافة'] },
      { icon: 'bolt', title: 'تحسين الأداء والإنقاذ', text: 'أجعل تطبيقك الحالي أسرع ومتجاوبًا وسهل الصيانة من جديد.', points: ['Core Web Vitals', 'إعادة هيكلة', 'تحسين الموبايل'] },
    ],
  },
  stack: {
    kicker: 'التقنيات',
    title: 'أدوات أعتمد عليها',
    titleAccent: 'لأُسلّم بثقة.',
    lead: 'الواجهة الأمامية والخلفية وكل ما يجعلهما يعملان معًا.',
    coreTitle: 'التقنيات الأساسية',
    core: [
      { name: 'Angular', role: 'إطار العمل الأساسي لي — تطبيقات مؤسسية و SSR وتعدد اللغات.' },
      { name: 'React', role: 'واجهات سريعة قائمة على المكوّنات لمنتجات العملاء.' },
      { name: '.NET', role: 'واجهات ASP.NET Core البرمجية و MVC و Entity Framework.' },
      { name: 'Spring Boot', role: 'خلفيات Java وواجهات REST نظيفة.' },
    ],
    groups: [
      { title: 'الواجهة الأمامية', caption: 'واجهات يستمتع الناس باستخدامها', icon: 'devices', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'RxJS', 'Signals', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS', 'Bootstrap', 'Angular Material', 'PrimeNG', 'jQuery'] },
      { title: 'الواجهة الخلفية', caption: 'واجهات برمجية وبيانات ومنطق الأعمال', icon: 'database', items: ['.NET', 'C#', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Entity Framework Core', 'Java', 'Spring Boot', 'SQL Server', 'REST APIs'] },
      { title: 'الهندسة', caption: 'كيف أحافظ على الكود نظيفًا وسريعًا', icon: 'puzzle', items: ['OOP', 'SOLID', 'Design Patterns', 'Unit Testing', 'SSR & SEO', 'i18n / RTL', 'Git', 'Responsive Design'] },
    ],
  },
  process: {
    kicker: 'طريقة العمل',
    title: 'خطوات واضحة،',
    titleAccent: 'بدون مفاجآت.',
    steps: [
      { title: 'الاستكشاف', text: 'نتحدث عن نشاطك وعملائك وأهدافك. تحصل على نطاق عمل وجدول زمني وسعر واضح.' },
      { title: 'التصميم', text: 'واجهة عصرية ونظيفة بهويتك — نراجعها معًا قبل كتابة سطر كود للإنتاج.' },
      { title: 'التطوير', text: 'تقدّم أسبوعي تستطيع تجربته بنفسك. واجهة وخلفية وتكاملات.' },
      { title: 'الإطلاق والنمو', text: 'النشر، إعداد السيو، التسليم، ودعم مستمر وقتما تحتاج.' },
    ],
  },
  faq: {
    kicker: 'أسئلة شائعة',
    title: 'أسئلة،',
    titleAccent: 'وإجاباتها.',
    items: [
      { q: 'من هو إبراهيم رباح (إبراهيم محمد)؟', a: 'إبراهيم محمد رباح — إبراهيم رباح (Ibrahim Rabah / Ibrahim Mohammed) — مطوّر واجهات أمامية أول في شركة Data Gear ومطوّر ويب Full-Stack مستقل مقيم في القاهرة، مصر. يبني متاجر إلكترونية ومنصات رعاية صحية ولوحات تحكم ومواقع ثنائية اللغة عربي/إنجليزي باستخدام Angular و React و .NET و Java Spring.' },
      { q: 'هل أنت متاح لمشاريع العمل الحر؟', a: 'نعم. أعمل مع فريقي على مشاريع حرة لعملاء في مصر والخليج وحول العالم. راسلني على واتساب أو لينكدإن بوصف مختصر وسأرد عليك بالخطوات التالية.' },
      { q: 'هل تستطيع بناء الواجهة الأمامية والخلفية معًا؟', a: 'نعم — Full-Stack. ‏Angular أو React في الواجهة، و .NET (ASP.NET Core) أو Java Spring Boot في الخلفية مع قواعد بيانات SQL.' },
      { q: 'هل تبني مواقع عربية تدعم الاتجاه من اليمين لليسار؟', a: 'بالتأكيد. معظم مشاريعي ثنائية اللغة عربي/إنجليزي بتخطيط RTL كامل وخطوط عربية وسيو للغتين.' },
      { q: 'كيف تسلّم متجرًا إلكترونيًا أسرع وبتكلفة أقل؟', a: 'أمتلك محرّك متاجر إلكترونية مُجرّبًا وقابلًا لإعادة الاستخدام. لكل عميل آخذ نسخة منه وأخصّص الهوية والكتالوج والمسارات والتكاملات، فتدفع فقط مقابل ما يميّز نشاطك.' },
      { q: 'هل أنت متاح لوظيفة بدوام كامل أو منصب Senior؟', a: 'منفتح لمناقشة فرص Senior في الواجهات الأمامية أو Full-Stack. يمكن لمسؤولي التوظيف تحميل سيرتي الذاتية من هنا أو التواصل معي مباشرة على لينكدإن أو البريد.' },
    ],
  },
  contact: {
    kicker: 'تواصل',
    title: 'لنبنِ معًا شيئًا',
    titleAccent: 'استثنائيًا.',
    lead: 'توظيف، مشروع جديد، أو مجرد سؤال؟ أسرع طريقة للتواصل معي هي واتساب.',
    formTitle: 'أرسل رسالة سريعة',
    nameLabel: 'اسمك', namePh: 'مثال: أحمد علي',
    typeLabel: 'مهتم بـ', types: ['مشروع جديد', 'متجر إلكتروني', 'توظيف إبراهيم', 'شيء آخر'],
    msgLabel: 'الرسالة', msgPh: 'احكِ لي باختصار عن فكرتك أو الموعد أو الوظيفة…',
    send: 'أرسل عبر واتساب', sendNote: 'سيفتح واتساب ورسالتك جاهزة للإرسال.',
    waGreeting: 'أهلًا إبراهيم، وصلت لك من خلال موقعك.',
    channels: { whatsapp: 'واتساب', email: 'البريد', linkedin: 'لينكدإن', github: 'GitHub', facebook: 'فيسبوك', instagram: 'إنستجرام', phone: 'الهاتف' },
    hrTitle: 'لمسؤولي التوظيف',
    hrText: 'حمّل سيرتي الذاتية أو تواصل معي على لينكدإن — عادةً أرد خلال يوم.',
  },
  footer: { tagline: 'مطوّر واجهات أمامية أول و Full-Stack · القاهرة، مصر', rights: 'جميع الحقوق محفوظة.', madeWith: 'صُمّم وطُوّر بواسطة إبراهيم باستخدام Angular.' },
};

export const CONTENT: Record<Lang, Content> = { en, ar };
