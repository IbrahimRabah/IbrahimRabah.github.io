import { Component, DOCUMENT, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { I18nService } from '../core/i18n.service';
import { Icon } from '../shared/icon';
import { Reveal, Tilt } from '../shared/motion';
import { Heading } from './about';

@Component({
  selector: 'app-experience',
  imports: [Heading, Reveal, Icon, Tilt, NgOptimizedImage],
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <section class="section section--alt" id="experience" aria-labelledby="exp-h">
      <div class="container">
        <app-heading id="exp-h" [kicker]="t().experience.kicker" [title]="t().experience.title" [accent]="t().experience.titleAccent" [lead]="t().experience.lead" />
        <ol class="timeline" [attr.style]="'--p:' + progress()">
          <span class="timeline__rail" aria-hidden="true"><span></span></span>
          @for (j of t().experience.jobs; track j.company; let i = $index) {
            <li class="tl-item" reveal>
              <span class="tl-item__dot" [class.is-live]="j.current" aria-hidden="true"></span>
              <article class="card job" tilt="3">
                <header class="job__head">
                  <div class="job__logo" [class]="'job__logo job__logo--' + i" aria-hidden="true">{{ j.company.charAt(0) }}</div>
                  <div class="job__who">
                    <h3 class="job__company">{{ j.company }}</h3>
                    <p class="job__role">{{ j.role }}</p>
                  </div>
                  <div class="job__when">
                    <span class="job__period">@if (j.current) {<span class="pulse-dot"></span>}{{ j.period }}</span>
                    <span class="job__place"><app-icon name="pin" />{{ j.place }}</span>
                  </div>
                </header>
                @if (j.badge) {
                  <p class="badge-gold"><app-icon name="spark" /> {{ j.badge }}</p>
                }
                <p class="job__about">{{ j.about }}</p>
                @if (i === 0) {
                  <figure class="job__shot">
                    <img ngSrc="images/work/datagear-desktop.webp" ngSrcset="480w, 960w, 1440w" width="1440" height="900" alt="Data Gear — datagearbi.com homepage" sizes="(max-width: 700px) 90vw, 640px" loading="lazy" />
                  </figure>
                }
                <ul class="job__points">
                  @for (p of j.points; track $index) {
                    <li><app-icon name="check" />{{ p }}</li>
                  }
                </ul>
                <footer class="job__foot">
                  <ul class="tags">
                    @for (tg of j.tags; track tg) {
                      <li class="tag">{{ tg }}</li>
                    }
                  </ul>
                  <div class="job__links">
                    @for (l of j.links; track l.href) {
                      <a class="link-arrow" [href]="l.href" target="_blank" rel="noopener">{{ l.label }} <app-icon name="arrow-up-right" class="flip-rtl" /></a>
                    }
                  </div>
                </footer>
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly t = inject(I18nService).t;
  protected readonly progress = signal(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly doc = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => this.onScroll());
  }

  onScroll(): void {
    const w = this.doc.defaultView;
    const list = this.el.nativeElement.querySelector('.timeline');
    if (!w || !list) return;
    const r = list.getBoundingClientRect();
    const p = (w.innerHeight * 0.6 - r.top) / r.height;
    this.progress.set(Math.max(0, Math.min(1, p)));
  }
}
