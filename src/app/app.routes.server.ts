import { RenderMode, ServerRoute } from '@angular/ssr';

/** Both languages are pre-rendered to static HTML at build time — best for SEO and hosting anywhere. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'ar', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
