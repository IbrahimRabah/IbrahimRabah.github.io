import { Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { SITE } from '../core/site.config';
import { Icon } from '../shared/icon';
import { CvLink } from '../shared/cv-link';
import { Magnetic, Reveal, Tilt } from '../shared/motion';
import { Heading } from './about';

@Component({
  selector: 'app-contact',
  imports: [Heading, Reveal, Tilt, Icon, Magnetic, CvLink],
  template: `
    <section class="section section--contact" id="contact" aria-labelledby="contact-h">
      <div class="contact__bg" aria-hidden="true">
        <div class="aurora aurora--1"></div>
        <div class="aurora aurora--2"></div>
      </div>
      <div class="container">
        <app-heading id="contact-h" [kicker]="c().kicker" [title]="c().title" [accent]="c().titleAccent" [lead]="c().lead" [center]="true" />
        <div class="contact">
          <div class="contact__channels">
            <a class="card channel channel--wa" tilt="5" reveal [href]="site.whatsapp" target="_blank" rel="noopener">
              <span class="channel__icon"><app-icon name="whatsapp" /></span>
              <span class="channel__body"><b>{{ c().channels.whatsapp }}</b><span dir="ltr">{{ site.phoneDisplay }}</span></span>
              <app-icon name="arrow-up-right" class="channel__go flip-rtl" />
            </a>
            <a class="card channel channel--in" tilt="5" reveal="60" [href]="site.linkedin" target="_blank" rel="noopener">
              <span class="channel__icon"><app-icon name="linkedin" /></span>
              <span class="channel__body"><b>{{ c().channels.linkedin }}</b><span dir="ltr">/in/ibrahim-mhmd</span></span>
              <app-icon name="arrow-up-right" class="channel__go flip-rtl" />
            </a>
            <a class="card channel channel--mail" tilt="5" reveal="120" [href]="'mailto:' + site.email">
              <span class="channel__icon"><app-icon name="mail" /></span>
              <span class="channel__body"><b>{{ c().channels.email }}</b><span dir="ltr">{{ site.email }}</span></span>
              <app-icon name="arrow-up-right" class="channel__go flip-rtl" />
            </a>
            <div class="socials" reveal="180">
              <a [href]="site.facebook" target="_blank" rel="noopener" class="social social--fb" [attr.aria-label]="c().channels.facebook"><app-icon name="facebook" /></a>
              <a [href]="site.instagram" target="_blank" rel="noopener" class="social social--ig" [attr.aria-label]="c().channels.instagram"><app-icon name="instagram" /></a>
              <a [href]="site.github" target="_blank" rel="noopener" class="social social--gh" [attr.aria-label]="c().channels.github"><app-icon name="github" /></a>
              <a [href]="'tel:' + site.phoneIntl" class="social social--ph" [attr.aria-label]="c().channels.phone"><app-icon name="phone" /></a>
            </div>
            <div class="card hr" reveal="220">
              <h3 class="card__title"><app-icon name="briefcase" /> {{ c().hrTitle }}</h3>
              <p class="muted">{{ c().hrText }}</p>
              <a class="btn btn--ghost btn--sm" [href]="site.cv" cvLink target="_blank" rel="noopener"><app-icon name="download" /> {{ t().ui.downloadCv }}</a>
            </div>
          </div>

          <form class="card form" reveal="100" (submit)="send($event)">
            <h3 class="card__title">{{ c().formTitle }}</h3>
            <label class="field">
              <span>{{ c().nameLabel }}</span>
              <input type="text" name="name" autocomplete="name" [placeholder]="c().namePh" [value]="name()" (input)="name.set(val($event))" />
            </label>
            <fieldset class="field">
              <legend>{{ c().typeLabel }}</legend>
              <div class="choices">
                @for (ty of c().types; track ty; let i = $index) {
                  <label class="choice" [class.is-on]="type() === i">
                    <input type="radio" name="type" [value]="i" [checked]="type() === i" (change)="type.set(i)" />
                    {{ ty }}
                  </label>
                }
              </div>
            </fieldset>
            <label class="field">
              <span>{{ c().msgLabel }}</span>
              <textarea name="message" rows="4" [placeholder]="c().msgPh" [value]="msg()" (input)="msg.set(val($event))"></textarea>
            </label>
            <button type="submit" class="btn btn--primary btn--lg btn--block" magnetic><app-icon name="whatsapp" /> {{ c().send }}</button>
            <p class="form__note">{{ c().sendNote }}</p>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly c = computed(() => this.t().contact);
  protected readonly site = SITE;
  protected readonly name = signal('');
  protected readonly msg = signal('');
  protected readonly type = signal(0);

  val(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  send(e: Event): void {
    e.preventDefault();
    const c = this.c();
    const lines = [c.waGreeting];
    if (this.name().trim()) lines.push(`${c.nameLabel}: ${this.name().trim()}`);
    lines.push(`${c.typeLabel}: ${c.types[this.type()]}`);
    if (this.msg().trim()) lines.push('', this.msg().trim());
    window.open(`${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }
}

@Component({
  selector: 'app-footer',
  imports: [Icon],
  template: `
    <footer class="footer">
      <div class="footer__big" aria-hidden="true"><span>{{ t().hero.name }}</span></div>
      <div class="container footer__inner">
        <div>
          <p class="footer__name">{{ t().hero.name }}</p>
          <p class="muted">{{ t().footer.tagline }}</p>
        </div>
        <nav class="footer__links" [attr.aria-label]="t().contact.kicker">
          <a [href]="site.whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp"><app-icon name="whatsapp" /></a>
          <a [href]="site.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><app-icon name="linkedin" /></a>
          <a [href]="site.github" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" /></a>
          <a [href]="site.facebook" target="_blank" rel="noopener" aria-label="Facebook"><app-icon name="facebook" /></a>
          <a [href]="site.instagram" target="_blank" rel="noopener" aria-label="Instagram"><app-icon name="instagram" /></a>
        </nav>
        <p class="footer__copy muted">© {{ year }} {{ t().hero.name }}. {{ t().footer.rights }} · {{ t().footer.madeWith }}</p>
      </div>
    </footer>
    <a class="fab-wa" [href]="site.whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp"><app-icon name="whatsapp" /><span class="fab-wa__ring"></span></a>
  `,
})
export class Footer {
  protected readonly t = inject(I18nService).t;
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
