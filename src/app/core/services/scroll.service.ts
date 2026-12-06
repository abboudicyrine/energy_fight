import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly doc = inject(DOCUMENT);
  private readonly _scrollY = signal(0);

  readonly scrollY = this._scrollY.asReadonly();
  readonly isScrolled = computed(() => this._scrollY() > 36);
  readonly showBackToTop = computed(() => this._scrollY() > 520);

  constructor() {
    const win = this.doc.defaultView;
    if (win) {
      this._scrollY.set(win.scrollY || 0);
      win.addEventListener(
        'scroll',
        () => {
          this._scrollY.set(win.scrollY || 0);
        },
        { passive: true },
      );
    }
  }

  scrollToTop(): void {
    const win = this.doc.defaultView;
    if (!win) return;
    const reduced = win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    win.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }

  scrollToElement(elementId: string): void {
    const target = this.doc.getElementById(elementId);
    if (!target) return;
    const win = this.doc.defaultView;
    const reduced = win?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
}
