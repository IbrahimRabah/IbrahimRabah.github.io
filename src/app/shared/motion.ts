import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject, input, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `.is-in` once the element scrolls into view. Optional stagger delay in ms. */
@Directive({
  selector: '[reveal]',
  host: { class: 'reveal' },
})
export class Reveal {
  readonly delay = input(0, { alias: 'reveal', transform: (v: unknown) => Number(v) || 0 });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      if (this.delay()) node.style.setProperty('--d', `${this.delay()}ms`);
      if (reduced() || typeof IntersectionObserver === 'undefined') {
        node.classList.add('is-in');
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              node.classList.add('is-in');
              io.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      io.observe(node);
    });
  }
}

/** Counts up from 0 to the target when visible. Server renders the final value for SEO. */
@Directive({ selector: '[countUp]', host: { '[textContent]': 'shown()' } })
export class CountUp {
  readonly countUp = input.required<number>();
  protected readonly shown = signal<number | string>(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    if (!this.browser) {
      queueMicrotask(() => this.shown.set(this.countUp()));
    }
    afterNextRender(() => {
      const target = this.countUp();
      if (reduced() || typeof IntersectionObserver === 'undefined') {
        this.shown.set(target);
        return;
      }
      this.shown.set(0);
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          this.shown.set(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(this.el.nativeElement);
    });
  }
}

/** 3D tilt + spotlight that follows the pointer (fine pointers only). */
@Directive({
  selector: '[tilt]',
  host: { class: 'tilt', '(pointermove)': 'move($event)', '(pointerleave)': 'leave()' },
})
export class Tilt {
  readonly tilt = input(6, { transform: (v: unknown) => Number(v) || 6 });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  move(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const max = this.tilt();
    node.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
    node.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
    node.style.setProperty('--mx', `${x * 100}%`);
    node.style.setProperty('--my', `${y * 100}%`);
  }

  leave(): void {
    const s = this.el.nativeElement.style;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
  }
}

/** Gently pulls an element toward the cursor. */
@Directive({
  selector: '[magnetic]',
  host: { class: 'magnetic', '(pointermove)': 'move($event)', '(pointerleave)': 'leave()' },
})
export class Magnetic {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  move(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    node.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
  }
  leave(): void {
    this.el.nativeElement.style.transform = '';
  }
}
