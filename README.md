# Ibrahim Mohammed — Portfolio

Bilingual (English / العربية) personal portfolio for **Ibrahim Mohammed**, Senior Front-End & Full-Stack Developer.
Built with **Angular 22** and fully **pre-rendered to static HTML** (`/` English, `/ar/` Arabic) so Google indexes every word.

## Run locally

```bash
npm install
npm start            # dev server → http://localhost:4200  (Arabic: /ar)
npm run build        # static site → dist/portfolio/browser
npm run preview      # serve the production build
```

## Edit the content

Everything you see on the site lives in two files — no template changes needed:

| File | What it holds |
| --- | --- |
| `src/app/core/site.config.ts` | Domain (`SITE.url`), phone/WhatsApp, email, social links, CV path |
| `src/app/core/content.ts` | All text in English **and** Arabic: hero, about, experience, projects, services, FAQ… |

Screenshots are in `public/images/work/` (each image also has `-w480` / `-w960` copies for phones).
To add screenshots for **Evently** or **Cobalt** later, add images there and move the project from `upcoming` to `live` in `content.ts`.

## Deploy

The output folder `dist/portfolio/browser` is plain static files — host it anywhere:

- **Vercel**: import the repo (settings already in `vercel.json`).
- **Netlify**: import the repo (settings already in `netlify.toml`).
- **Any host / cPanel**: upload the contents of `dist/portfolio/browser`.

## Ranking on Google — checklist

The site already ships with: pre-rendered HTML in both languages, `<title>`/description/keywords per language,
canonical + `hreflang` (en / ar / x-default), Open Graph & Twitter cards (`public/og-image.jpg`),
JSON-LD (Person, WebSite, ProfilePage, ProfessionalService, FAQPage), `sitemap.xml`, `robots.txt`, web manifest,
semantic HTML, Lighthouse 100 for SEO / Accessibility / Best Practices.

To actually reach #1 for your name:

1. **Buy a domain with your name** (e.g. `ibrahim-mohammed.dev`) and replace it in
   `src/app/core/site.config.ts`, `public/sitemap.xml` and `public/robots.txt`.
2. Add the site to **Google Search Console**, verify it, and submit `sitemap.xml`. Do the same in **Bing Webmaster Tools**.
3. Put the site link on **LinkedIn** (Contact info + Featured), **GitHub** profile, **Facebook**, **Instagram** bio,
   and ask HEXA / Royal Iron to credit you in their footer (“Developed by Ibrahim Mohammed” → your site). Backlinks matter most.
4. Keep the name consistent everywhere: “Ibrahim Mohammed — إبراهيم محمد”.
5. Update the content when Evently and Cobalt launch — fresh content helps.
