import { Component, computed, input } from '@angular/core';
import { Icon } from './icon';
import { markFor } from './skills';

/** Brand-coloured logo for a skill (brand mark, line icon or monogram). */
@Component({
  selector: 'app-skill-logo',
  imports: [Icon],
  host: { class: 'skill-logo', 'aria-hidden': 'true', '[attr.style]': '"--c:" + mark().color' },
  template: `
    @if (mark().path) {
      <svg viewBox="0 0 24 24" fill="currentColor"><path [attr.d]="mark().path" /></svg>
    } @else if (mark().glyph) {
      <app-icon [name]="mark().glyph!" />
    } @else {
      <span class="skill-logo__text">{{ mark().text }}</span>
    }
  `,
})
export class SkillLogo {
  readonly name = input.required<string>();
  protected readonly mark = computed(() => markFor(this.name()));
}
