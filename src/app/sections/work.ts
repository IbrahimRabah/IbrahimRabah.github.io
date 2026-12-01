import { Component, computed, inject, input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { I18nService } from '../core/i18n.service';
import { LiveProject } from '../core/content';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { Reveal, Tilt } from '../shared/motion';
import { Heading } from './about';

@Component({
  selector: 'app-showcase',
  imports: [Icon, Reveal, Tilt, NgOptimizedImage],
  host: { class: 'showcase', '[class.showcase--flip]': 'flip()', '[attr.style]': '"--accent:" + p().accent' },
  template: `
    <div class="showcase__visual" reveal>
      <div class="showcase__glow" aria-hidden="true"></div>
      <div class="showcase__devices" tilt="5">
        <a class="browser browser--lg" [attr.href]="p().url ?? demoLink()" target="_blank" rel="noopener" [attr.aria-label]="(p().url ? t().ui.visit : t().ui.requestDemo) + ': ' + p().name">
          <div class="browser__bar"><i></i><i></i><i></i><span><app-icon name="lock" />{{ p().domain }}</span></div>
          <div class="browser__screen" [class.is-tall]="selected() === -1">
            @if (selected() === -1) {
              <img class="pan" [ngSrc]="p().desktop" ngSrcset="480w, 960w, 1280w" width="1280" height="3400" [alt]="p().name + ' — full page'" sizes="(max-width: 900px) 92vw, 640px" />
            } @else {
              <img [ngSrc]="p().gallery[selected()]" ngSrcset="480w, 960w, 1440w" width="1440" height="900" [alt]="p().name + ' — screen ' + (selected() + 1)" sizes="(max-width: 900px) 92vw, 640px" />
            }
          </div>
        </a>
        <div class="phone phone--float">
          <div class="phone__notch"></div>
          <img [ngSrc]="p().mobile" ngSrcset="480w, 780w" width="780" height="1688" [alt]="p().name + ' — mobile'" sizes="170px" />
        </div>
      </div>
      <div class="thumbs" role="group" [attr.aria-label]="p().name">
        <button type="button" class="thumb thumb--full" [class.is-on]="selected() === -1" (click)="selected.set(-1)" [attr.aria-pressed]="selected() === -1">
          <img [ngSrc]="p().desktop" ngSrcset="480w" width="1280" height="3400" alt="" sizes="96px" />
          <span class="sr-only">Full page</span>
        </button>
        @for (g of p().gallery; track g; let i = $index) {
          <button type="button" class="thumb" [class.is-on]="selected() === i" (click)="selected.set(i)" [attr.aria-pressed]="selected() === i">
            <img [ngSrc]="g" ngSrcset="480w" width="1440" height="900" alt="" sizes="96px" />
            <span class="sr-only">{{ p().name }} {{ i + 1 }}</span>
          </button>
        }
      </div>
    </div>
    <div class="showcase__info">
      <p class="showcase__kind" reveal>@if (p().soon) {
          <span class="live-badge live-badge--soon"><span class="pulse-dot pulse-dot--violet"></span>{{ t().ui.soon }}</span>
        } @else {
          <span class="live-badge"><span class="pulse-dot"></span>{{ t().ui.live }}</span>
        }{{ p().kind }}</p>
      <h3 class="showcase__name" reveal="60">{{ p().name }}</h3>
      <p class="showcase__summary" reveal="120">{{ p().summary }}</p>
      <p class="mini-title" reveal="160">{{ t().ui.whatIBuilt }}</p>
      <ul class="showcase__built">
        @for (b of p().built; track b; let i = $index) {
          <li [reveal]="180 + i * 60"><app-icon name="check" />{{ b }}</li>
        }
      </ul>
      <ul class="tags" reveal="300">
        @for (tg of p().tags; track tg) {
          <li class="tag tag--accent">{{ tg }}</li>
        }
      </ul>
      @if (p().url) {
        <a class="btn btn--primary" reveal="340" [href]="p().url" target="_blank" rel="noopener">
          {{ t().ui.visit }} <app-icon name="arrow-up-right" class="flip-rtl" />
        </a>
      } @else {
        <a class="btn btn--ghost" reveal="340" [href]="demoLink()" target="_blank" rel="noopener">
          <app-icon name="whatsapp" /> {{ t().ui.requestDemo }}
        </a>
      }
    </div>
  `,
})
export class Showcase {
  readonly p = input.required<LiveProject>();
  readonly flip = input(false);
  protected readonly t = inject(I18nService).t;
  protected readonly selected = signal(-1);
  protected readonly demoLink = computed(
    () => `${SITE.whatsapp}?text=${encodeURIComponent(`${this.t().contact.waGreeting} — ${this.t().ui.requestDemo}: ${this.p().name}`)}`,
  );
}

@Component({
  selector: 'app-work',
  imports: [Heading, Showcase, Reveal, Tilt, Icon],
  template: `
    <section class="section" id="work" aria-labelledby="work-h">
      <div class="container">
        <app-heading id="work-h" [kicker]="w().kicker" [title]="w().title" [accent]="w().titleAccent" [lead]="w().lead" />
        <div class="showcases">
          @for (p of w().live; track p.id; let i = $index) {
            <app-showcase [p]="p" [flip]="i % 2 === 1" />
          }
        </div>

        <div class="sub-head" reveal>
          <h3 class="h3"><span class="pulse-dot pulse-dot--violet"></span>{{ w().upcomingTitle }}</h3>
          <p class="muted">{{ w().upcomingLead }}</p>
        </div>
        <div class="showcases">
          @for (p of w().upcoming; track p.id; let i = $index) {
            <app-showcase [p]="p" [flip]="i % 2 === 0" />
          }
        </div>

        <div class="sub-head" reveal>
          <h3 class="h3">{{ w().moreTitle }}</h3>
          <p class="muted">{{ w().moreLead }}</p>
        </div>
        <ul class="minis">
          @for (m of w().more; track m.name; let i = $index) {
            <li class="card mini" tilt="5" [reveal]="(i % 3) * 80">
              <span class="mini__icon"><app-icon [name]="m.icon" /></span>
              <p class="mini__kind">{{ m.kind }}</p>
              <h4 class="mini__name">{{ m.name }}</h4>
              <p class="mini__text">{{ m.summary }}</p>
              <div class="mini__foot">
                <ul class="tags tags--sm">
                  @for (tg of m.tags; track tg) {
                    <li class="tag">{{ tg }}</li>
                  }
                </ul>
                @if (m.href) {
                  <a class="mini__link" [href]="m.href" target="_blank" rel="noopener" [attr.aria-label]="m.name">
                    <app-icon name="arrow-up-right" class="flip-rtl" />
                  </a>
                }
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Work {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly w = computed(() => this.t().work);
}
