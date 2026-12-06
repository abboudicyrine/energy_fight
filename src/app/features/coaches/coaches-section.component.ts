import { Component, computed, inject } from '@angular/core';
import { CoachDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-coaches-section',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective],
  template: `
    @if (coaches().length > 0) {
      <section id="coachs" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mb-14" efReveal>
            <ef-section-header
              [eyebrow]="i18n.t('coaches.eyebrow')"
              [title]="i18n.t('coaches.title')"
              [subtitle]="i18n.t('coaches.subtitle')"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (coach of coaches(); track coach.id) {
              <article
                class="group rounded-sm border border-white/10 bg-[#121216] overflow-hidden hover:border-[#E50914]/60 transition-all duration-300"
              >
                <div class="aspect-[4/5] overflow-hidden bg-[#18181B]">
                  @if (coach.photoPath) {
                    <img
                      [src]="coach.photoPath"
                      [alt]="coach.fullName"
                      loading="lazy"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  } @else {
                    <div class="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(229,9,20,0.2),transparent_65%)]">
                      <span class="font-display text-5xl font-black uppercase text-white/30">
                        {{ coach.fullName.slice(0, 2) }}
                      </span>
                    </div>
                  }
                </div>

                <div class="p-6 space-y-2">
                  <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#E50914]">
                    {{ pickSpecialty(coach) }}
                  </p>
                  <h3 class="font-display text-2xl font-black uppercase text-white">
                    {{ coach.fullName }}
                  </h3>
                </div>
              </article>
            }
          </div>
        </div>
      </section>
    }
  `,
})
export class CoachesSectionComponent {
  readonly i18n = inject(I18nService);
  private readonly publicApi = inject(PublicApiService);
  readonly coaches = computed(() => this.publicApi.coaches());

  pickSpecialty(c: CoachDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? c.specialtyAr : lang === 'en' ? c.specialtyEn : c.specialtyFr;
  }
}
