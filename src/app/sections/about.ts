import { Component, inject, input } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { CvLink } from '../shared/cv-link';
import { Reveal, Tilt } from '../shared/motion';

/** Reusable section heading with an animated drawing line. */
@Component({
  selector: 'app-heading',
  imports: [Reveal],
  template: `
    <div class="heading" [class.heading--center]="center()" reveal>
      <p class="kicker"><span class="kicker__line"></span>{{ kicker() }}</p>
      <h2 class="h2">{{ title() }} <span class="serif text-gradient">{{ accent() }}</span></h2>
      @if (lead()) {
        <p class="lead">{{ lead() }}</p>
      }
      <svg class="heading__draw" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9 C 60 2, 110 13, 170 7 S 280 3, 318 8" pathLength="1" />
      </svg>
    </div>
  `,
})
export class Heading {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly accent = input('');
  readonly lead = input('');
  readonly center = input(false);
}

@Component({
  selector: 'app-about',
  imports: [Heading, Reveal, Icon, Tilt, CvLink],
  template: `
    <section class="section" id="about" aria-labelledby="about-h">
      <div class="container">
        <app-heading id="about-h" [kicker]="t().about.kicker" [title]="t().about.title" [accent]="t().about.titleAccent" />
        <div class="about">
          <div class="about__text">
            <div class="avatar" reveal aria-hidden="true">
              <svg viewBox="0 0 200 200" class="avatar__ring">
                <circle cx="100" cy="100" r="92" pathLength="1" />
                <circle cx="100" cy="100" r="80" pathLength="1" class="avatar__ring2" />
              </svg>
              <span class="avatar__mono">IM</span>
              <span class="avatar__badge"><app-icon name="spark" /> Senior</span>
            </div>
            @for (p of t().about.paragraphs; track $index) {
              <p class="about__p" [reveal]="$index * 90">{{ p }}</p>
            }
            <div class="about__cta" reveal="200">
              <a class="btn btn--primary" [href]="site.cv" cvLink target="_blank" rel="noopener"><app-icon name="download" /> {{ t().ui.downloadCv }}</a>
              <a class="btn btn--ghost" [href]="site.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin" /> LinkedIn</a>
            </div>
          </div>
          <div class="about__side">
            <div class="card facts" tilt="4" reveal="100">
              <h3 class="card__title"><app-icon name="briefcase" /> {{ t().about.factsTitle }}</h3>
              <dl>
                @for (f of t().about.facts; track f.k) {
                  <div class="facts__row"><dt>{{ f.k }}</dt><dd>{{ f.v }}</dd></div>
                }
              </dl>
            </div>
            <div class="card edu" reveal="180">
              <h3 class="card__title"><app-icon name="cap" /> {{ t().about.educationTitle }}</h3>
              <ol class="edu__list">
                @for (e of t().about.education; track e.title) {
                  <li>
                    <span class="edu__period">{{ e.period }}</span>
                    <strong>{{ e.title }}</strong>
                    <span class="edu__place">{{ e.place }}</span>
                    <span class="edu__note">{{ e.note }}</span>
                  </li>
                }
              </ol>
              <h3 class="card__title card__title--sm">{{ t().about.communityTitle }}</h3>
              <ul class="tags">
                @for (c of t().about.community; track c) {
                  <li class="tag">{{ c }}</li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly t = inject(I18nService).t;
  protected readonly site = SITE;
}
