import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LucideArrowUpRight, LucideCalendar } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { NewsDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { ResponsiveMediaComponent } from '../../shared/components/responsive-media/responsive-media.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-news-section',
  standalone: true,
  imports: [
    DatePipe,
    SectionHeaderComponent,
    ResponsiveMediaComponent,
    RevealDirective,
    SocialIconComponent,
    LucideArrowUpRight,
    LucideCalendar,
  ],
  template: `
    <section id="actualites" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('news.eyebrow')"
            [title]="i18n.t('news.title')"
            [subtitle]="i18n.t('news.subtitle')"
          />
        </div>

        @if (newsItems().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            @for (item of newsItems(); track item.id) {
              <article class="group rounded-sm border border-white/10 bg-[#121216] overflow-hidden flex flex-col">
                @if (item.imagePath) {
                  <div class="aspect-[16/10] overflow-hidden bg-[#18181B]">
                    <img
                      [src]="item.imagePath"
                      [alt]="pickTitle(item)"
                      loading="lazy"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                }
                <div class="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div class="space-y-2.5">
                    @if (item.publishedAt) {
                      <div class="flex items-center gap-1.5 text-xs text-[#E50914] font-semibold">
                        <svg lucideCalendar [size]="12"></svg>
                        <span>{{ item.publishedAt | date: 'dd/MM/yyyy' }}</span>
                      </div>
                    }
                    <h3 class="font-display text-2xl font-bold uppercase text-white">
                      {{ pickTitle(item) }}
                    </h3>
                    <p class="text-sm text-zinc-400 leading-relaxed whitespace-pre-line">
                      {{ pickContent(item) }}
                    </p>
                  </div>
                </div>
              </article>
            }
          </div>
        }

        <div
          efReveal
          class="relative rounded-sm border border-white/10 bg-gradient-to-br from-[#141418] via-[#111115] to-[#09090B] p-6 sm:p-10 overflow-hidden"
        >
          <div
            class="pointer-events-none absolute -bottom-24 -end-24 h-72 w-72 rounded-full bg-[#E50914]/15 blur-3xl"
            aria-hidden="true"
          ></div>

          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 space-y-5">
              <span
                class="inline-flex items-center gap-2 rounded-sm border border-[#E50914]/45 bg-[#E50914]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white"
              >
                <ef-social-icon name="instagram" [size]="15" class="text-[#E50914]" />
                <span>{{ i18n.t('news.instagramBadge') }}</span>
              </span>

              <h3 class="font-display text-4xl sm:text-5xl font-black tracking-tight text-white">
                {{ i18n.t('news.instagramTitle') }}
              </h3>

              <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {{ i18n.t('news.instagramDesc') }}
              </p>

              <a
                [href]="instagramUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="ef-btn-primary text-xs"
              >
                <ef-social-icon name="instagram" [size]="16" />
                <span>{{ i18n.t('news.instagramCta') }}</span>
                <svg lucideArrowUpRight [size]="16" class="rtl:-scale-x-100"></svg>
              </a>
            </div>

            <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              @for (mediaId of spotlightMediaIds; track mediaId) {
                <a
                  [href]="instagramUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group relative aspect-square rounded-sm overflow-hidden border border-white/10"
                  [attr.aria-label]="i18n.t('common.followInstagram')"
                >
                  <ef-responsive-media
                    [mediaId]="mediaId"
                    sizes="(max-width: 640px) 45vw, 180px"
                    imgClass="group-hover:scale-110"
                    [showTemporaryBadge]="false"
                  />
                  <div
                    class="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  >
                    <ef-social-icon name="instagram" [size]="24" class="text-white" />
                  </div>
                </a>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class NewsSectionComponent {
  readonly i18n = inject(I18nService);
  private readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;

  readonly newsItems = computed(() => this.publicApi.news());
  readonly instagramUrl = computed(
    () => this.publicApi.settings()?.instagramUrl || this.config.socials.instagramUrl,
  );

  readonly spotlightMediaIds = [
    'boxe-heavy-bag-dark',
    'combat-kickboxing-pad',
    'muscu-plate-loading',
    'fitness-athletic-bars',
  ];

  pickTitle(n: NewsDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? n.titleAr : lang === 'en' ? n.titleEn : n.titleFr;
  }

  pickContent(n: NewsDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? n.contentAr : lang === 'en' ? n.contentEn : n.contentFr;
  }
}
