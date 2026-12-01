import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { Lang } from '../core/site.config';
import { Nav } from '../sections/nav';
import { Hero } from '../sections/hero';
import { About } from '../sections/about';
import { Experience } from '../sections/experience';
import { Work } from '../sections/work';
import { Engine } from '../sections/engine';
import { Faq, Process, Services, Stack } from '../sections/services';
import { Contact, Footer } from '../sections/contact';
import { Spotlight } from '../shared/spotlight';

@Component({
  selector: 'app-home',
  imports: [Nav, Hero, About, Experience, Work, Engine, Services, Stack, Process, Faq, Contact, Footer, Spotlight],
  template: `
    <app-spotlight />
    <app-nav />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-about />
      <app-experience />
      <app-work />
      <app-engine />
      <app-services />
      <app-stack />
      <app-process />
      <app-faq />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class Home {
  constructor() {
    const lang = (inject(ActivatedRoute).snapshot.data['lang'] ?? 'en') as Lang;
    inject(I18nService).use(lang);
  }
}
