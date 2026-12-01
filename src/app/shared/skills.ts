import { BRAND } from './brand-icons';

/** How each skill is drawn: a brand mark, a line icon, or a short monogram. */
export interface SkillMark {
  color: string;
  path?: string;
  glyph?: string;
  text?: string;
}

const b = (key: string, color?: string): SkillMark => ({ path: BRAND[key].path, color: color ?? BRAND[key].color });
const g = (glyph: string, color: string): SkillMark => ({ glyph, color });

export const SKILL_MARKS: Record<string, SkillMark> = {
  Angular: b('angular'),
  React: b('react'),
  TypeScript: b('typescript'),
  JavaScript: b('javascript'),
  RxJS: b('rxjs'),
  Signals: g('bolt', '#F43F5E'),
  HTML5: b('html5'),
  CSS3: b('css', '#7C4DDB'),
  SASS: b('sass'),
  'Tailwind CSS': b('tailwind'),
  Bootstrap: b('bootstrap', '#8B5CF6'),
  'Angular Material': g('layers', '#5C6BC0'),
  PrimeNG: b('primeng', '#F43F5E'),
  jQuery: b('jquery', '#2B8FD6'),
  '.NET': b('dotnet', '#7B4FE6'),
  'C#': { text: 'C#', color: '#A75FD6' },
  'ASP.NET Core Web API': g('plug', '#7B4FE6'),
  'ASP.NET MVC': g('layout', '#9D7BF0'),
  'Entity Framework Core': g('database', '#8E5BD0'),
  Java: b('java'),
  'Spring Boot': b('springboot'),
  'SQL Server': g('database', '#E2453C'),
  'REST APIs': g('plug', '#22D3EE'),
  OOP: g('cube', '#22D3EE'),
  SOLID: g('layers', '#A78BFA'),
  'Design Patterns': g('puzzle', '#F59E0B'),
  'Unit Testing': g('flask', '#22C55E'),
  'SSR & SEO': g('search', '#38BDF8'),
  'i18n / RTL': g('languages', '#E8C27A'),
  Git: b('git'),
  'Responsive Design': g('devices', '#F472B6'),
};

export const markFor = (name: string): SkillMark => SKILL_MARKS[name] ?? { text: name.slice(0, 2), color: '#8B5CF6' };
