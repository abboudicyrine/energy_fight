import { Component, inject } from '@angular/core';
import { LucideCompass, LucideDumbbell, LucideFlame, LucideMapPin, LucideUsers } from '@lucide/angular';
import { I18nService } from '../../core/services/i18n.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-why-us-section',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective, LucideFlame, LucideCompass, LucideDumbbell, LucideUsers, LucideMapPin],
  template: `
    <section id="pourquoi" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-14" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('whyUs.eyebrow')"
            [title]="i18n.t('whyUs.title')"
            [subtitle]="i18n.t('whyUs.subtitle')"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          @for (item of pillars; track item.num; let idx = $index) {
            <div
              efReveal
              [efRevealDelay]="idx * 70"
              class="group relative flex flex-col justify-between rounded-sm border border-white/8 bg-[#121216] p-6 hover:border-[#E50914]/55 transition-all duration-300"
            >
              <div class="h-0.5 w-10 bg-[#E50914] mb-6 transition-all duration-300 group-hover:w-16"></div>

              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="font-display text-4xl font-black text-white/12 group-hover:text-[#E50914]/35 transition-colors">
                    {{ item.num }}
                  </span>
                  @switch (item.icon) {
                    @case ('flame') {
                      <svg lucideFlame [size]="20" class="text-[#E50914]"></svg>
                    }
                    @case ('compass') {
                      <svg lucideCompass [size]="20" class="text-[#E50914]"></svg>
                    }
                    @case ('dumbbell') {
                      <svg lucideDumbbell [size]="20" class="text-[#E50914]"></svg>
                    }
                    @case ('users') {
                      <svg lucideUsers [size]="20" class="text-[#E50914]"></svg>
                    }
                    @case ('map') {
                      <svg lucideMapPin [size]="20" class="text-[#E50914]"></svg>
                    }
                  }
                </div>

                <h3 class="font-display text-2xl font-bold uppercase text-white leading-tight">
                  {{ i18n.t(item.titleKey) }}
                </h3>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t(item.descKey) }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class WhyUsSectionComponent {
  readonly i18n = inject(I18nService);

  readonly pillars = [
    { num: '01', icon: 'flame', titleKey: 'whyUs.items.envTitle', descKey: 'whyUs.items.envDesc' },
    { num: '02', icon: 'compass', titleKey: 'whyUs.items.coachTitle', descKey: 'whyUs.items.coachDesc' },
    { num: '03', icon: 'dumbbell', titleKey: 'whyUs.items.diversityTitle', descKey: 'whyUs.items.diversityDesc' },
    { num: '04', icon: 'users', titleKey: 'whyUs.items.communityTitle', descKey: 'whyUs.items.communityDesc' },
    { num: '05', icon: 'map', titleKey: 'whyUs.items.locationTitle', descKey: 'whyUs.items.locationDesc' },
  ];
}
