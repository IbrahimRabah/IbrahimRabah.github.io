import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })),
    provideClientHydration(withEventReplay()),
    /* Screenshots ship as name.webp plus name-w480.webp / name-w960.webp (see public/images/work). */
    {
      provide: IMAGE_LOADER,
      useValue: (c: ImageLoaderConfig) =>
        c.width === 480 || c.width === 960 ? c.src.replace(/\.webp$/, `-w${c.width}.webp`) : c.src,
    },
  ],
};
