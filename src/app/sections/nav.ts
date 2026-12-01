import { Component, DOCUMENT, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { CvLink } from '../shared/cv-link';
import { Magnetic } from '../shared/motion';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, Icon, Magnetic, CvLink],
  host: { '(window:scroll)': 'onScroll()', '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <a class="skip" href="#main">{{ t().ui.skip }}</a>
    <div class="progress" aria-hidden="true"><span [attr.style]="'transform:scaleX(' + progress() + ')'"></span></div>
    <header class="nav" [class.nav--scrolled]="scrolled()">
      <nav class="nav__bar" [attr.aria-label]="i18n.lang() === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'">
        <a class="brand" href="#top" (click)="go($event, 'top')">
          <span class="brand__mark" aria-hidden="true"><span>IM</span></span>
          <span class="brand__name">{{ t().hero.name }}</span>
        </a>
        <ul class="nav__links">
          @for (l of t().nav; track l.id) {
            <li><a [href]="'#' + l.id" [class.is-active]="active() === l.id" (click)="go($event, l.id)">{{ l.label }}</a></li>
          }
        </ul>
        <div class="nav__actions">
          <button type="button" class="icon-btn" (click)="toggleTheme()" [attr.aria-label]="t().ui.theme">
            <app-icon [name]="dark() ? 'sun' : 'moon'" />
          </button>
          <a class="lang-btn" [routerLink]="i18n.otherPath()" [attr.hreflang]="i18n.lang() === 'ar' ? 'en' : 'ar'" [attr.title]="t().ui.switchLangLabel">{{ t().ui.switchLang }}<span class="sr-only"> — {{ t().ui.switchLangLabel }}</span></a>
          <a class="btn btn--primary btn--sm nav__cta" magnetic [href]="site.whatsapp" target="_blank" rel="noopener">
            <app-icon name="whatsapp" /> {{ t().ui.letsTalk }}
          </a>
          <button type="button" class="icon-btn nav__burger" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="mobile-menu" [attr.aria-label]="open() ? t().ui.close : t().ui.menu">
            <app-icon [name]="open() ? 'close' : 'menu'" />
          </button>
        </div>
      </nav>
    </header>
    <div id="mobile-menu" class="sheet" [class.is-open]="open()" [attr.aria-hidden]="!open()" [attr.inert]="open() ? null : ''">
      <ul>
        @for (l of t().nav; track l.id; let i = $index) {
          <li [attr.style]="'--i:' + i"><a [href]="'#' + l.id" (click)="go($event, l.id)"><span class="sheet__num">0{{ i + 1 }}</span>{{ l.label }}</a></li>
        }
      </ul>
      <div class="sheet__foot">
        <a class="btn btn--primary" [href]="site.whatsapp" target="_blank" rel="noopener"><app-icon name="whatsapp" /> {{ t().ui.letsTalk }}</a>
        <a class="btn btn--ghost" [href]="site.cv" cvLink target="_blank" rel="noopener"><app-icon name="download" /> {{ t().ui.downloadCv }}</a>
      </div>
    </div>
  `,
})
export class Nav {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly site = SITE;
  private readonly doc = inject(DOCUMENT);

  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly active = signal('');
  protected readonly dark = signal(true);

  constructor() {
    afterNextRender(() => {
      this.dark.set(this.doc.documentElement.dataset['theme'] !== 'light');
      this.onScroll();
      const ids = this.t().nav.map((n) => n.id);
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id);
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      ids.forEach((id) => {
        const el = this.doc.getElementById(id);
        if (el) io.observe(el);
      });
    });
  }

  onScroll(): void {
    const w = this.doc.defaultView;
    if (!w) return;
    const y = w.scrollY;
    const max = this.doc.documentElement.scrollHeight - w.innerHeight;
    this.scrolled.set(y > 24);
    this.progress.set(max > 0 ? Math.min(1, y / max) : 0);
  }

  go(e: Event, id: string): void {
    e.preventDefault();
    this.open.set(false);
    const target = id === 'top' ? this.doc.body : this.doc.getElementById(id);
    const w = this.doc.defaultView;
    if (!target || !w) return;
    const top = id === 'top' ? 0 : target.getBoundingClientRect().top + w.scrollY - 76;
    w.scrollTo({ top, behavior: 'smooth' });
    w.history.replaceState(null, '', id === 'top' ? w.location.pathname : `#${id}`);
  }

  toggleTheme(): void {
    const next = this.dark() ? 'light' : 'dark';
    this.dark.set(next === 'dark');
    this.doc.documentElement.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable */
    }
  }
}
