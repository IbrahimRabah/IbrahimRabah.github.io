/**
 * Global site settings. Change SITE_URL to your real domain before deploying —
 * it is used for canonical links, hreflang, Open Graph, sitemap and JSON-LD.
 */
export const SITE = {
  url: 'https://ibrahimrabah.github.io',
  nameEn: 'Ibrahim Mohammed',
  nameAr: 'إبراهيم محمد',
  email: 'ibrahimrabah25@gmail.com',
  phoneDisplay: '+20 109 038 6165',
  phoneIntl: '+201090386165',
  whatsapp: 'https://wa.me/201090386165',
  linkedin: 'https://www.linkedin.com/in/ibrahim-mhmd',
  github: 'https://github.com/IbrahimRabah',
  facebook: 'https://www.facebook.com/i.rabah0/',
  instagram: 'https://www.instagram.com/i_brahim_mhmd/',
  cv: 'Ibrahim_Mohammed_CV.pdf',
  ogImage: '/og-image.jpg',
  dataGear: { site: 'https://datagearbi.com/', linkedin: 'https://www.linkedin.com/company/datagearbi/' },
  shura: { linkedin: 'https://www.linkedin.com/company/shura-solutions/' },
} as const;

export type Lang = 'en' | 'ar';
