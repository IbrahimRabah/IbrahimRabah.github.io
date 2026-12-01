import { Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { Icon } from '../shared/icon';
import { Reveal, Tilt } from '../shared/motion';
import { Heading } from './about';
import { SkillLogo } from '../shared/skill-logo';
import { markFor } from '../shared/skills';

@Component({
  selector: 'app-services',
  imports: [Heading, Reveal, Tilt, Icon],
  template: `
    <section class="section section--alt" id="services" aria-labelledby="svc-h">
      <div class="container">
        <app-heading id="svc-h" [kicker]="t().services.kicker" [title]="t().services.title" [accent]="t().services.titleAccent" [lead]="t().services.lead" />
        <ul class="services">
          @for (s of t().services.items; track s.title; let i = $index) {
            <li class="card service" tilt="5" [reveal]="(i % 3) * 90">
              <span class="service__num">0{{ i + 1 }}</span>
              <span class="service__icon"><app-icon [name]="s.icon" /></span>
              <h3 class="service__title">{{ s.title }}</h3>
              <p class="service__text">{{ s.text }}</p>
              <ul class="service__points">
                @for (pt of s.points; track pt) {
                  <li>{{ pt }}</li>
                }
              </ul>
              <span class="service__line" aria-hidden="true"></span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Services {
  protected readonly t = inject(I18nService).t;
}

@Component({
  selector: 'app-stack',
  imports: [Heading, Reveal, Tilt, Icon, SkillLogo],
  template: `
    <section class="section section--tight section--stack" id="stack" aria-labelledby="stack-h">
      <div class="stack__glow" aria-hidden="true"></div>
      <div class="container">
        <app-heading id="stack-h" [kicker]="t().stack.kicker" [title]="t().stack.title" [accent]="t().stack.titleAccent" [lead]="t().stack.lead" [center]="true" />
      </div>
      <div class="marquee" aria-hidden="true">
        @for (row of rows(); track $index; let r = $index) {
          <div class="marquee__row" [class.marquee__row--rev]="r % 2 === 1">
            <div class="marquee__track">
              @for (x of row; track $index) {
                <span class="marquee__item"><app-skill-logo [name]="x" />{{ x }}</span>
              }
              @for (x of row; track $index) {
                <span class="marquee__item"><app-skill-logo [name]="x" />{{ x }}</span>
              }
            </div>
          </div>
        }
      </div>
      <div class="container">
        <h3 class="stack__sub" reveal><span class="stack__sub-line"></span>{{ t().stack.coreTitle }}</h3>
        <ul class="core">
          @for (c of t().stack.core; track c.name; let i = $index) {
            <li class="card core__card" tilt="8" [reveal]="i * 90">
              <span class="core__badge">
                <span class="core__ring" aria-hidden="true"></span>
                <span class="core__orbit" aria-hidden="true"><i></i></span>
                <app-skill-logo [name]="c.name" />
              </span>
              <h4 class="core__name">{{ c.name }}</h4>
              <p class="core__role">{{ c.role }}</p>
            </li>
          }
        </ul>

        <div class="skill-groups">
          @for (g of t().stack.groups; track g.title; let gi = $index) {
            <section class="card skill-group" [reveal]="gi * 100" [attr.aria-label]="g.title">
              <header class="skill-group__head">
                <span class="skill-group__icon"><app-icon [name]="g.icon" /></span>
                <div>
                  <h3 class="skill-group__title">{{ g.title }}</h3>
                  <p class="skill-group__caption">{{ g.caption }}</p>
                </div>
                <span class="skill-group__count">{{ g.items.length }}</span>
              </header>
              <ul class="skills">
                @for (it of g.items; track it; let i = $index) {
                  <li class="skill" [attr.style]="'--i:' + i + ';--glow:' + markFor(it).color">
                    <app-skill-logo [name]="it" />
                    <span class="skill__name">{{ it }}</span>
                  </li>
                }
              </ul>
            </section>
          }
        </div>
      </div>
    </section>
  `,
})
export class Stack {
  protected readonly t = inject(I18nService).t;
  protected readonly markFor = markFor;
  protected readonly rows = computed(() => {
    const g = this.t().stack.groups;
    return [g[0].items, [...g[1].items, ...g[2].items]];
  });
}

@Component({
  selector: 'app-process',
  imports: [Heading, Reveal],
  template: `
    <section class="section" id="process" aria-labelledby="proc-h">
      <div class="container">
        <app-heading id="proc-h" [kicker]="t().process.kicker" [title]="t().process.title" [accent]="t().process.titleAccent" [center]="true" />
        <ol class="process">
          <svg class="process__line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 20 C 125 0, 250 40, 375 20 S 625 0, 750 20 S 900 40, 1000 20" pathLength="1" />
          </svg>
          @for (s of t().process.steps; track s.title; let i = $index) {
            <li class="step" [reveal]="i * 140">
              <span class="step__num"><span>{{ i + 1 }}</span></span>
              <h3 class="step__title">{{ s.title }}</h3>
              <p class="step__text">{{ s.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Process {
  protected readonly t = inject(I18nService).t;
}

@Component({
  selector: 'app-faq',
  imports: [Heading, Reveal],
  template: `
    <section class="section section--alt" id="faq" aria-labelledby="faq-h">
      <div class="container container--narrow">
        <app-heading id="faq-h" [kicker]="t().faq.kicker" [title]="t().faq.title" [accent]="t().faq.titleAccent" [center]="true" />
        <div class="faq">
          @for (f of t().faq.items; track f.q; let i = $index) {
            <details class="faq__item" [reveal]="i * 60" [open]="openIdx() === i" (toggle)="onToggle($event, i)">
              <summary><span>{{ f.q }}</span><span class="faq__plus" aria-hidden="true"></span></summary>
              <div class="faq__a"><p>{{ f.a }}</p></div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  protected readonly t = inject(I18nService).t;
  protected readonly openIdx = signal(0);
  onToggle(e: Event, i: number): void {
    const el = e.target as HTMLDetailsElement;
    if (el.open) this.openIdx.set(i);
    else if (this.openIdx() === i) this.openIdx.set(-1);
  }
}
