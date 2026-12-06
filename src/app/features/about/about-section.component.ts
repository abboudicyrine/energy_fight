import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCompass, LucideFlame, LucideTarget, LucideUsers } from '@lucide/angular';
import { I18nService } from '../../core/services/i18n.service';
import { ResponsiveMediaComponent } from '../../shared/components/responsive-media/responsive-media.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-about-section',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    ResponsiveMediaComponent,
    RevealDirective,
    LucideFlame,
    LucideTarget,
    LucideCompass,
    LucideUsers,
    LucideArrowRight,
  ],
  template: `
    <section id="a-propos" class="relative py-20 sm:py-28 bg-[#09090B] overflow-hidden">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <!-- Asymmetric Editorial Imagery -->
          <div class="lg:col-span-6 relative" efReveal>
            <div class="relative aspect-[4/3] rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <ef-responsive-media
                mediaId="salle-modern-mirrors"
                sizes="(max-width: 1024px) 100vw, 50vw"
                imgClass="hover:scale-105"
              />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#09090B]/55 via-transparent to-transparent"></div>
            </div>

            <!-- Overlapping Vertical Accent Photo -->
            <div
              class="hidden sm:block absolute -bottom-10 -end-6 w-48 md:w-56 aspect-[3/4] rounded-sm overflow-hidden border-2 border-[#09090B] shadow-2xl ring-1 ring-[#E50914]/40"
            >
              <ef-responsive-media
                mediaId="boxe-gloves-closeup"
                sizes="240px"
                imgClass="hover:scale-105"
                [showTemporaryBadge]="false"
              />
            </div>

            <!-- Architectural Crimson Corner Accent -->
            <div
              class="pointer-events-none absolute -top-3 -start-3 h-16 w-16 border-t-2 border-s-2 border-[#E50914]"
              aria-hidden="true"
            ></div>
          </div>

          <!-- Narrative & Core Pillars -->
          <div class="lg:col-span-6 space-y-8" efReveal [efRevealDelay]="120">
            <ef-section-header
              [eyebrow]="i18n.t('about.eyebrow')"
              [title]="i18n.t('about.title')"
            />

            <div class="space-y-4">
              <p class="text-base sm:text-lg font-medium text-zinc-100 leading-relaxed">
                {{ i18n.t('about.lead') }}
              </p>
              <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {{ i18n.t('about.body') }}
              </p>
            </div>

            <!-- 2x2 Values Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="rounded-sm border border-white/8 bg-[#121216] p-5 hover:border-[#E50914]/45 transition-colors">
                <div class="flex items-center gap-3 mb-2.5">
                  <svg lucideFlame [size]="18" class="text-[#E50914]"></svg>
                  <h3 class="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {{ i18n.t('about.values.spiritTitle') }}
                  </h3>
                </div>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t('about.values.spiritDesc') }}
                </p>
              </div>

              <div class="rounded-sm border border-white/8 bg-[#121216] p-5 hover:border-[#E50914]/45 transition-colors">
                <div class="flex items-center gap-3 mb-2.5">
                  <svg lucideTarget [size]="18" class="text-[#E50914]"></svg>
                  <h3 class="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {{ i18n.t('about.values.environmentTitle') }}
                  </h3>
                </div>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t('about.values.environmentDesc') }}
                </p>
              </div>

              <div class="rounded-sm border border-white/8 bg-[#121216] p-5 hover:border-[#E50914]/45 transition-colors">
                <div class="flex items-center gap-3 mb-2.5">
                  <svg lucideCompass [size]="18" class="text-[#E50914]"></svg>
                  <h3 class="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {{ i18n.t('about.values.guidanceTitle') }}
                  </h3>
                </div>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t('about.values.guidanceDesc') }}
                </p>
              </div>

              <div class="rounded-sm border border-white/8 bg-[#121216] p-5 hover:border-[#E50914]/45 transition-colors">
                <div class="flex items-center gap-3 mb-2.5">
                  <svg lucideUsers [size]="18" class="text-[#E50914]"></svg>
                  <h3 class="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {{ i18n.t('about.values.communityTitle') }}
                  </h3>
                </div>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t('about.values.communityDesc') }}
                </p>
              </div>
            </div>

            <div class="pt-2">
              <a routerLink="/a-propos" class="ef-btn-secondary text-xs">
                <span>{{ i18n.t('about.cta') }}</span>
                <svg lucideArrowRight [size]="16" class="rtl:rotate-180"></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
  readonly i18n = inject(I18nService);
}
