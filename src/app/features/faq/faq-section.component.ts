import { Component, computed, inject, signal } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { I18nService } from '../../core/services/i18n.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface FaqItem {
  q: string;
  a: string;
}

@Component({
  selector: 'ef-faq-section',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective, LucideChevronDown],
  template: `
    <section id="faq" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('faq.eyebrow')"
            [title]="i18n.t('faq.title')"
            [subtitle]="i18n.t('faq.subtitle')"
            align="center"
          />
        </div>

        <div class="space-y-3" efReveal>
          @for (item of items(); track item.q; let idx = $index) {
            <div
              class="rounded-sm border transition-colors overflow-hidden"
              [class.border-[#E50914]/60]="openIndex() === idx"
              [class.bg-[#15151A]]="openIndex() === idx"
              [class.border-white/10]="openIndex() !== idx"
              [class.bg-[#111115]]="openIndex() !== idx"
            >
              <button
                type="button"
                (click)="toggle(idx)"
                [attr.aria-expanded]="openIndex() === idx"
                [attr.aria-controls]="'faq-panel-' + idx"
                [id]="'faq-trigger-' + idx"
                class="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-start cursor-pointer"
              >
                <span class="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
                  {{ item.q }}
                </span>
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] text-[#E50914] transition-transform duration-200"
                  [class.rotate-180]="openIndex() === idx"
                >
                  <svg lucideChevronDown [size]="18"></svg>
                </span>
              </button>

              @if (openIndex() === idx) {
                <div
                  [id]="'faq-panel-' + idx"
                  role="region"
                  [attr.aria-labelledby]="'faq-trigger-' + idx"
                  class="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-zinc-300 leading-relaxed border-t border-white/8"
                >
                  {{ item.a }}
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqSectionComponent {
  readonly i18n = inject(I18nService);
  readonly openIndex = signal<number | null>(0);

  readonly items = computed<FaqItem[]>(() => {
    // Re-evaluate automatically when i18n.lang() changes
    this.i18n.lang();
    return this.i18n.tList<FaqItem>('faq.items');
  });

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
