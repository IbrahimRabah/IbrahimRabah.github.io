import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CONTENT } from './content';
import { Lang, SITE } from './site.config';

/** Holds the active language and keeps <html>, meta tags and structured data in sync (SSR-safe). */
@Service()
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>('en');
  readonly t = computed(() => CONTENT[this.lang()]);
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly otherPath = computed(() => (this.lang() === 'ar' ? '/' : '/ar'));

  use(lang: Lang): void {
    this.lang.set(lang);
    const html = this.doc.documentElement;
    html.lang = lang;
    html.dir = this.dir();
    this.applySeo(lang);
  }

  private applySeo(lang: Lang): void {
    const c = CONTENT[lang].meta;
    const url = lang === 'ar' ? `${SITE.url}/ar/` : `${SITE.url}/`;
    const img = SITE.url + SITE.ogImage;
    this.title.setTitle(c.title);
    const tags: Record<string, string> = {
      description: c.description,
      keywords: c.keywords,
      author: SITE.nameEn,
      'og:title': c.title,
      'og:description': c.description,
      'og:url': url,
      'og:locale': c.locale,
      'og:locale:alternate': lang === 'ar' ? 'en_US' : 'ar_EG',
      'og:image': img,
      'og:image:alt': lang === 'ar' ? SITE.nameAr : SITE.nameEn,
      'twitter:title': c.title,
      'twitter:description': c.description,
      'twitter:image': img,
    };
    for (const [key, content] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }
    this.link('canonical', url);
    this.link('alternate', `${SITE.url}/`, 'en');
    this.link('alternate', `${SITE.url}/ar/`, 'ar');
    this.link('alternate', `${SITE.url}/`, 'x-default');
    this.jsonLd(lang, url);
  }

  private link(rel: string, href: string, hreflang?: string): void {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let el = this.doc.head.querySelector<HTMLLinkElement>(sel);
    if (!el) {
      el = this.doc.createElement('link');
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      this.doc.head.appendChild(el);
    }
    el.href = href;
  }

  private jsonLd(lang: Lang, url: string): void {
    const c = CONTENT[lang];
    const person = {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.nameEn,
      alternateName: ['Ibrahim Rabah', 'Ibrahim Mohammed Rabah', 'إبراهيم رباح', 'إبراهيم محمد رباح', SITE.nameAr],
      givenName: 'Ibrahim',
      familyName: 'Rabah',
      jobTitle: 'Senior Front-End Developer',
      description: c.meta.description,
      url: SITE.url,
      image: SITE.url + SITE.ogImage,
      email: `mailto:${SITE.email}`,
      telephone: SITE.phoneIntl,
      address: { '@type': 'PostalAddress', addressLocality: 'Maadi, Cairo', addressCountry: 'EG' },
      worksFor: { '@type': 'Organization', name: 'Data Gear', url: SITE.dataGear.site, sameAs: [SITE.dataGear.linkedin] },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Assiut University' },
        { '@type': 'EducationalOrganization', name: 'Information Technology Institute (ITI)' },
      ],
      knowsAbout: ['Angular', 'React', 'TypeScript', '.NET', 'ASP.NET Core', 'Java Spring Boot', 'SQL Server', 'E-commerce', 'Healthcare software', 'SEO', 'RTL / Arabic web design'],
      knowsLanguage: ['ar', 'en'],
      sameAs: [SITE.linkedin, SITE.github, SITE.facebook, SITE.instagram],
    };
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: `${SITE.nameEn} — Portfolio`, inLanguage: ['en', 'ar'], publisher: { '@id': `${SITE.url}/#person` } },
        {
          '@type': 'ProfilePage', url, name: c.meta.title, inLanguage: lang, mainEntity: { '@id': `${SITE.url}/#person` },
        },
        {
          '@type': 'ProfessionalService', name: `${SITE.nameEn} — Web Development`, url: SITE.url, image: SITE.url + SITE.ogImage,
          telephone: SITE.phoneIntl, areaServed: ['EG', 'SA', 'AE', 'KW', 'QA', 'Worldwide'], founder: { '@id': `${SITE.url}/#person` },
          address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
          serviceType: c.services.items.map((s) => s.title),
        },
        {
          '@type': 'FAQPage', inLanguage: lang,
          mainEntity: c.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
      ],
    };
    let el = this.doc.head.querySelector<HTMLScriptElement>('script#ld-json');
    if (!el) {
      el = this.doc.createElement('script');
      el.id = 'ld-json';
      el.type = 'application/ld+json';
      this.doc.head.appendChild(el);
    }
    el.textContent = JSON.stringify(graph);
  }
}
