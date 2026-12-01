import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

interface DownloadsApi {
  save(req: { filename: string; data: Blob }): Promise<unknown>;
}
interface ClaudeHost {
  use?(name: 'downloads'): Promise<DownloadsApi | null>;
}

/**
 * CV link. On a normal website it simply opens the PDF.
 * Inside a claude.ai Artifact preview (where plain links to files are blocked)
 * it hands the file to the viewer through the platform's download prompt.
 */
@Directive({ selector: 'a[cvLink]', host: { '(click)': 'onClick($event)' } })
export class CvLink {
  private readonly el = inject<ElementRef<HTMLAnchorElement>>(ElementRef);
  private api: DownloadsApi | null = null;
  private file: Blob | null = null;

  constructor() {
    afterNextRender(async () => {
      const host = (window as unknown as { claude?: ClaudeHost }).claude;
      if (!host?.use) return;
      try {
        this.api = await host.use('downloads');
        if (this.api) this.file = await (await fetch(this.el.nativeElement.href)).blob();
      } catch {
        this.api = null;
      }
    });
  }

  onClick(e: Event): void {
    if (!this.api || !this.file) return;
    e.preventDefault();
    this.api.save({ filename: 'Ibrahim_Mohammed_CV.pdf', data: this.file }).catch(() => undefined);
  }
}
