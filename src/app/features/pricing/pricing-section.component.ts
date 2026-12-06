import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAlertCircle, LucideArrowRight, LucideRefreshCw, LucideTag } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { MembershipPlanDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-pricing-section',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    RevealDirective,
    LucideArrowRight,
    LucideTag,
    LucideAlertCircle,
    LucideRefreshCw,
    SocialIconComponent,
  ],
  template: `
    <section id="abonnements" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-14" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('pricing.eyebrow')"
            [title]="i18n.t('pricing.title')"
            [subtitle]="i18n.t('pricing.subtitle')"
            align="center"
          />
        </div>

        @if (publicApi.loading() && !publicApi.loaded()) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (s of [1, 2, 3, 4]; track s) {
              <div class="h-72 rounded-sm border border-white/10 bg-[#121216] animate-pulse"></div>
            }
          </div>
        } @else if (publicApi.error()) {
          <div class="rounded-sm border border-[#E50914]/40 bg-[#151113] p-6 flex items-center justify-between gap-4">
            <div class="flex items-center gap-3 text-sm text-zinc-300">
              <svg lucideAlertCircle [size]="18" class="text-[#E50914]"></svg>
              <span>{{ i18n.t('api.errorDesc') }}</span>
            </div>
            <button type="button" (click)="publicApi.reloadAll()" class="ef-btn-secondary !text-xs cursor-pointer">
              <svg lucideRefreshCw [size]="14"></svg>
              <span>{{ i18n.t('api.retry') }}</span>
            </button>
          </div>
        } @else if (plans().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (plan of plans(); track plan.id; let idx = $index) {
              <article
                class="relative flex flex-col justify-between rounded-sm border p-6 sm:p-8 transition-all duration-300"
                [class.border-[#E50914]]="idx === plans().length - 1"
                [class.bg-gradient-to-b]="idx === plans().length - 1"
                [class.from-[#1A1012]]="idx === plans().length - 1"
                [class.to-[#111115]]="idx === plans().length - 1"
                [class.ef-glow-red-subtle]="idx === plans().length - 1"
                [class.border-white/10]="idx !== plans().length - 1"
                [class.bg-[#121216]]="idx !== plans().length - 1"
              >
                <div class="space-y-5">
                  <div>
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                      {{ formatDuration(plan.durationMonths) }}
                    </p>
                    <h3 class="font-display text-3xl font-black uppercase text-white mt-1">
                      {{ pickName(plan) }}
                    </h3>
                  </div>

                  <div class="flex items-baseline gap-2 border-y border-white/10 py-5">
                    <span class="font-display text-5xl font-black text-white">{{ plan.price }}</span>
                    <span class="text-sm font-bold uppercase tracking-wider text-[#E50914]">
                      {{ plan.currency || i18n.t('pricing.currency') }}
                    </span>
                  </div>

                  <p class="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                    {{ pickDescription(plan) }}
                  </p>
                </div>

                <a
                  routerLink="/rejoindre"
                  [queryParams]="{ plan: plan.id }"
                  class="mt-8 w-full text-xs"
                  [class.ef-btn-primary]="idx === plans().length - 1"
                  [class.ef-btn-secondary]="idx !== plans().length - 1"
                >
                  <span>{{ i18n.t('pricing.subscribe') }}</span>
                  <svg lucideArrowRight [size]="15" class="rtl:rotate-180"></svg>
                </a>
              </article>
            }
          </div>
        } @else {
          <div efReveal class="space-y-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              @for (tier of previewTiers; track tier.key; let idx = $index) {
                <div
                  class="relative flex flex-col justify-between rounded-sm border p-6 transition-colors"
                  [class.border-[#E50914]/55]="idx === 3"
                  [class.bg-[#151113]]="idx === 3"
                  [class.border-white/10]="idx !== 3"
                  [class.bg-[#121216]]="idx !== 3"
                >
                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
                        0{{ idx + 1 }}
                      </span>
                      <svg lucideTag [size]="16" class="text-zinc-500"></svg>
                    </div>
                    <h3 class="font-display text-3xl font-black uppercase text-white">
                      {{ i18n.t(tier.key) }}
                    </h3>
                    <div class="border-t border-white/8 pt-4">
                      <span class="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
                        {{ i18n.t('pricing.priceOnRequest') }}
                      </span>
                    </div>
                  </div>

                  <a
                    routerLink="/rejoindre"
                    class="mt-6 inline-flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-zinc-200 hover:text-[#E50914] transition-colors pt-3 border-t border-white/8"
                  >
                    <span>{{ i18n.t('pricing.emptyCta') }}</span>
                    <svg lucideArrowRight [size]="15" class="rtl:rotate-180"></svg>
                  </a>
                </div>
              }
            </div>

            <div class="rounded-sm border border-white/10 bg-[#121216] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div class="space-y-2 max-w-2xl">
                <h3 class="font-display text-2xl sm:text-3xl font-black uppercase text-white">
                  {{ i18n.t('pricing.emptyTitle') }}
                </h3>
                <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {{ i18n.t('pricing.emptyDesc') }}
                </p>
              </div>
              <div class="flex flex-wrap gap-3 shrink-0">
                <a routerLink="/rejoindre" class="ef-btn-primary text-xs">
                  <span>{{ i18n.t('pricing.emptyCta') }}</span>
                  <svg lucideArrowRight [size]="15" class="rtl:rotate-180"></svg>
                </a>
                <a
                  [href]="config.socials.instagramUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ef-btn-secondary text-xs"
                >
                  <ef-social-icon name="instagram" [size]="15" />
                  <span>{{ config.socials.instagramHandle }}</span>
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class PricingSectionComponent {
  readonly i18n = inject(I18nService);
  readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;

  readonly plans = computed(() => this.publicApi.memberships());

  readonly previewTiers = [
    { key: 'pricing.tiersPreview.monthly' },
    { key: 'pricing.tiersPreview.quarterly' },
    { key: 'pricing.tiersPreview.semiannual' },
    { key: 'pricing.tiersPreview.annual' },
  ];

  pickName(p: MembershipPlanDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? p.nameAr : lang === 'en' ? p.nameEn : p.nameFr;
  }

  pickDescription(p: MembershipPlanDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? p.descriptionAr : lang === 'en' ? p.descriptionEn : p.descriptionFr;
  }

  formatDuration(months: number): string {
    const lang = this.i18n.lang();
    if (lang === 'ar') return `${months} شهر`;
    if (lang === 'en') return months === 1 ? '1 Month' : `${months} Months`;
    return `${months} mois`;
  }
}
