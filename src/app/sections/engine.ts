import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { Magnetic, Reveal } from '../shared/motion';
import { Heading } from './about';

/** Positions (in a 600×600 box) for the variant nodes around the core. */
const NODES = [
  { x: 300, y: 70 }, { x: 500, y: 185 }, { x: 500, y: 415 },
  { x: 300, y: 530 }, { x: 100, y: 415 }, { x: 100, y: 185 },
];

@Component({
  selector: 'app-engine',
  imports: [Heading, Reveal, Icon, Magnetic],
  template: `
    <section class="section section--engine" id="engine" aria-labelledby="engine-h">
      <div class="container engine">
        <div class="engine__copy">
          <app-heading id="engine-h" [kicker]="e().kicker" [title]="e().title" [accent]="e().titleAccent" [lead]="e().lead" />
          <div class="benefits">
            @for (b of e().benefits; track b.label; let i = $index) {
              <div class="benefit" [reveal]="i * 100">
                <p class="benefit__v"><span class="text-gradient">{{ b.value }}</span> <small>{{ b.label }}</small></p>
                <p class="benefit__t">{{ b.text }}</p>
              </div>
            }
          </div>
          <ul class="features" reveal="120">
            @for (f of e().features; track f) {
              <li><app-icon name="check" />{{ f }}</li>
            }
          </ul>
          <a class="btn btn--primary btn--lg" magnetic reveal="200" [href]="site.whatsapp" target="_blank" rel="noopener">
            <app-icon name="cart" /> {{ e().cta }}
          </a>
        </div>

        <div class="engine__diagram" reveal="100" aria-hidden="true">
          <svg viewBox="0 0 600 600" class="hub">
            <defs>
              <radialGradient id="coreGlow"><stop offset="0" stop-color="var(--a1)" stop-opacity=".55" /><stop offset="1" stop-color="var(--a1)" stop-opacity="0" /></radialGradient>
              <linearGradient id="hubLine" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="var(--a2)" /><stop offset="1" stop-color="var(--gold)" /></linearGradient>
            </defs>
            <circle cx="300" cy="300" r="230" class="hub__ring" />
            <circle cx="300" cy="300" r="160" class="hub__ring hub__ring--dash" />
            <circle cx="300" cy="300" r="140" fill="url(#coreGlow)" />
            @for (n of nodes; track $index) {
              <path class="hub__line" [attr.d]="'M300 300 L' + n.x + ' ' + n.y" pathLength="1" [attr.style]="'--i:' + $index" />
              <path class="hub__pulse" [attr.d]="'M300 300 L' + n.x + ' ' + n.y" pathLength="1" [attr.style]="'--i:' + $index" stroke="url(#hubLine)" />
            }
          </svg>
          <div class="hub__core"><app-icon name="layers" /><span>{{ e().core }}</span></div>
          @for (v of e().variants; track v; let i = $index) {
            <div class="hub__node" [attr.style]="'left:' + nodes[i].x / 6 + '%;top:' + nodes[i].y / 6 + '%;--i:' + i">{{ v }}</div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Engine {
  private readonly i18n = inject(I18nService);
  protected readonly e = computed(() => this.i18n.t().engine);
  protected readonly nodes = NODES;
  protected readonly site = SITE;
}
