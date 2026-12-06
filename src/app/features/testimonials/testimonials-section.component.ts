import { Component, inject } from '@angular/core';
import { LucideQuote } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { I18nService } from '../../core/services/i18n.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-testimonials-section',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective, LucideQuote],
  template: `
    @if (testimonials.length > 0) {
      <section id="avis" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mb-14" efReveal>
            <ef-section-header
              [eyebrow]="i18n.t('testimonials.eyebrow')"
              [title]="i18n.t('testimonials.title')"
              [subtitle]="i18n.t('testimonials.subtitle')"
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (review of testimonials; track review.id) {
              <blockquote
                class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div class="space-y-4">
                  <svg lucideQuote [size]="28" class="text-[#E50914]/70"></svg>
                  <p class="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    “{{ i18n.pick(review.quote) }}”
                  </p>
                </div>

                <footer class="border-t border-white/8 pt-4 flex items-center justify-between">
                  <div>
                    <p class="font-display text-lg font-bold uppercase text-white">{{ review.author }}</p>
                    @if (review.role) {
                      <p class="text-xs text-zinc-400">{{ i18n.pick(review.role) }}</p>
                    }
                  </div>
                  @if (review.date) {
                    <span class="text-xs text-zinc-500">{{ review.date }}</span>
                  }
                </footer>
              </blockquote>
            }
          </div>
        </div>
      </section>
    }
  `,
})
export class TestimonialsSectionComponent {
  readonly i18n = inject(I18nService);
  readonly testimonials = GYM_CONFIG.testimonials;
}
