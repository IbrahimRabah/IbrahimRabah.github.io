import { Component, DOCUMENT, afterNextRender, inject } from '@angular/core';

/** A soft glow that follows the mouse across the page (desktop only, disabled for reduced motion). */
@Component({
  selector: 'app-spotlight',
  host: { class: 'spotlight', 'aria-hidden': 'true' },
  template: '',
})
export class Spotlight {
  private readonly doc = inject(DOCUMENT);
  constructor() {
    afterNextRender(() => {
      const w = this.doc.defaultView;
      if (!w || !w.matchMedia('(pointer: fine)').matches || w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const root = this.doc.documentElement;
      let raf = 0;
      w.addEventListener(
        'pointermove',
        (e) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            root.style.setProperty('--cx', `${e.clientX}px`);
            root.style.setProperty('--cy', `${e.clientY}px`);
          });
        },
        { passive: true },
      );
      root.classList.add('has-spotlight');
    });
  }
}
