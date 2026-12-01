import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { I18nService } from '../core/i18n.service';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { CountUp, Magnetic, Tilt } from '../shared/motion';

@Component({
  selector: 'app-hero',
  imports: [Icon, CountUp, Magnetic, Tilt, NgOptimizedImage],
  template: `
    <section class="hero" id="top" aria-labelledby="hero-name">
      <div class="hero__bg" aria-hidden="true">
        <div class="aurora aurora--1"></div>
        <div class="aurora aurora--2"></div>
        <div class="aurora aurora--3"></div>
        <div class="grid-lines"></div>
        <svg class="beams" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="beam" x1="0" x2="1">
              <stop offset="0" stop-color="var(--a2)" stop-opacity="0" />
              <stop offset=".5" stop-color="var(--a2)" />
              <stop offset="1" stop-color="var(--a1)" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="beam2" x1="0" x2="1">
              <stop offset="0" stop-color="var(--gold)" stop-opacity="0" />
              <stop offset=".5" stop-color="var(--gold)" />
              <stop offset="1" stop-color="var(--a1)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <g class="beams__rails">
            <path d="M-20 180 H420 Q460 180 460 220 V420 Q460 460 500 460 H1460" />
            <path d="M-20 640 H260 Q300 640 300 600 V340 Q300 300 340 300 H900 Q940 300 940 260 V-20" />
            <path d="M1460 120 H1080 Q1040 120 1040 160 V700 Q1040 740 1000 740 H-20" />
            <path d="M720 920 V620 Q720 580 760 580 H1460" />
          </g>
          <g class="beams__pulses">
            <path pathLength="1" style="--dur: 7s" stroke="url(#beam)" d="M-20 180 H420 Q460 180 460 220 V420 Q460 460 500 460 H1460" />
            <path pathLength="1" style="--dur: 9s; --delay: -3s" stroke="url(#beam2)" d="M-20 640 H260 Q300 640 300 600 V340 Q300 300 340 300 H900 Q940 300 940 260 V-20" />
            <path pathLength="1" style="--dur: 8s; --delay: -5s" stroke="url(#beam)" d="M1460 120 H1080 Q1040 120 1040 160 V700 Q1040 740 1000 740 H-20" />
            <path pathLength="1" style="--dur: 6s; --delay: -2s" stroke="url(#beam2)" d="M720 920 V620 Q720 580 760 580 H1460" />
          </g>
          <g class="beams__nodes">
            <circle cx="460" cy="460" r="3" /><circle cx="300" cy="300" r="3" /><circle cx="1040" cy="740" r="3" /><circle cx="720" cy="580" r="3" />
          </g>
        </svg>
        <div class="noise"></div>
      </div>

      <div class="container hero__inner">
        <div class="hero__copy">
          <p class="pill pill--status hero__in" style="--i: 0">
            <span class="pulse-dot"></span>{{ t().hero.status }}
          </p>
          <p class="hero__hello hero__in" style="--i: 1">{{ t().hero.hello }}</p>
          <h1 id="hero-name" class="hero__name">
            @for (w of nameWords(); track $index) {
              <span class="hero__word" [class.hero__word--accent]="$last && $index > 0" [attr.style]="'--i:' + ($index + 2)"><span>{{ w }}</span></span>
            }
            <span class="sr-only"> — {{ t().about.facts[0].v }}</span>
          </h1>
          <p class="hero__title hero__in" style="--i: 4">
            {{ t().hero.titleA }}
            <span class="rotator" aria-hidden="true">
              <span class="rotator__track">
                @for (w of t().hero.rotating; track w) {
                  <span class="rotator__item text-gradient">{{ w }}</span>
                }
                <span class="rotator__item text-gradient">{{ t().hero.rotating[0] }}</span>
              </span>
            </span>
            <span class="sr-only">{{ t().hero.rotating.join(', ') }}</span>
            {{ t().hero.titleB }}
          </p>
          <p class="hero__lead hero__in" style="--i: 5">{{ t().hero.lead }}</p>
          <div class="hero__ctas hero__in" style="--i: 6">
            <a class="btn btn--primary btn--lg" magnetic [href]="site.whatsapp" target="_blank" rel="noopener">
              <app-icon name="whatsapp" /> {{ t().hero.ctaPrimary }}
            </a>
            <a class="btn btn--ghost btn--lg" href="#work" (click)="scrollTo($event, 'work')">
              {{ t().hero.ctaSecondary }} <app-icon name="arrow" class="flip-rtl" />
            </a>
          </div>
          <ul class="hero__checks hero__in" style="--i: 7">
            @for (c of t().hero.checks; track c) {
              <li><app-icon name="check" />{{ c }}</li>
            }
          </ul>
        </div>

        <div class="hero__stage hero__in" style="--i: 3" aria-hidden="true">
          <div class="orbit orbit--1"></div>
          <div class="orbit orbit--2"><span></span></div>
          <div class="stage" tilt="8">
            <div class="browser stage__browser">
              <div class="browser__bar"><i></i><i></i><i></i><span>hexa-hospital.com</span></div>
              <div class="browser__screen">
                <img ngSrc="images/work/hexa-en-desktop.webp" ngSrcset="480w, 960w, 1440w" width="1440" height="900" alt="" priority sizes="(max-width: 900px) 90vw, 560px" />
                <img class="browser__alt" ngSrc="images/work/royal-desktop.webp" ngSrcset="480w, 960w, 1440w" width="1440" height="900" alt="" sizes="(max-width: 900px) 90vw, 560px" />
              </div>
            </div>
            <div class="phone stage__phone">
              <div class="phone__notch"></div>
              <img ngSrc="images/work/royal-mobile.webp" ngSrcset="480w, 780w" width="780" height="1688" alt="" sizes="180px" />
            </div>
            <div class="chip chip--a"><span class="chip__logo chip__logo--ng">A</span><span><b>{{ t().hero.floatA.t }}</b><small dir="ltr">{{ t().hero.floatA.s }}</small></span></div>
            <div class="chip chip--b"><span class="chip__logo chip__logo--ar">ع</span><span><b>{{ t().hero.floatB.t }}</b><small>{{ t().hero.floatB.s }}</small></span></div>
            <div class="chip chip--c"><span class="chip__logo chip__logo--fs"><app-icon name="layers" /></span><span><b>{{ t().hero.floatC.t }}</b><small dir="ltr">{{ t().hero.floatC.s }}</small></span></div>
          </div>
        </div>
      </div>

      <div class="container">
        <dl class="stats">
          @for (s of t().hero.stats; track s.label; let i = $index) {
            <div class="stat hero__in" [attr.style]="'--i:' + (8 + i)">
              <dt class="sr-only">{{ s.label }}</dt>
              <dd>
                <span class="stat__num"><span [countUp]="s.value"></span>{{ s.suffix }}</span>
                <span class="stat__label" aria-hidden="true">{{ s.label }}</span>
              </dd>
            </div>
          }
        </dl>
      </div>
      <a class="scroll-cue" href="#about" (click)="scrollTo($event, 'about')" [attr.aria-label]="t().ui.scroll">
        <span class="scroll-cue__mouse"><span></span></span>
      </a>
    </section>
  `,
})
export class Hero {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly site = SITE;
  protected nameWords = () => this.t().hero.name.split(' ');

  scrollTo(e: Event, id: string): void {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
  }
}
