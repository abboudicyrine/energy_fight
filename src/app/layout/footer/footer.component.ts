import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowUpRight,
  LucideClock,
  LucideMapPin,
  LucidePhone,
} from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';

@Component({
  selector: 'ef-footer',
  standalone: true,
  imports: [
    RouterLink,
    BrandLogoComponent,
    LucideMapPin,
    LucidePhone,
    LucideClock,
    SocialIconComponent,
    LucideArrowUpRight,
  ],
  template: `
    <footer class="relative border-t border-white/10 bg-[#060608] text-zinc-400">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-[#E50914]/70 to-transparent"></div>

      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/8">
          <div class="lg:col-span-4 space-y-5">
            <a routerLink="/" aria-label="ENERGY FIGHT">
              <ef-brand-logo size="md" [showSublabel]="true" />
            </a>
            <p class="text-sm leading-relaxed text-zinc-400 max-w-sm">
              {{ i18n.t('footer.tagline') }}
            </p>
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300">
              <span class="h-2 w-2 rounded-full bg-[#E50914]"></span>
              <span>{{ displayAddress() }}</span>
            </div>
          </div>

          <div class="lg:col-span-3 space-y-4">
            <h3 class="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              {{ i18n.t('footer.navHeading') }}
            </h3>
            <ul class="space-y-2.5 text-sm">
              @for (link of quickLinks; track link.route) {
                <li>
                  <a [routerLink]="link.route" class="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <span class="h-px w-3 bg-[#E50914]/70"></span>
                    <span>{{ i18n.t(link.labelKey) }}</span>
                  </a>
                </li>
              }
            </ul>
          </div>

          <div class="lg:col-span-3 space-y-4">
            <h3 class="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              {{ i18n.t('footer.contactHeading') }}
            </h3>
            <ul class="space-y-3 text-sm">
              <li class="flex items-start gap-2.5">
                <svg lucideMapPin [size]="16" class="text-[#E50914] shrink-0 mt-0.5"></svg>
                <span>{{ displayAddress() }}</span>
              </li>

              @if (phone(); as phoneNum) {
                <li class="flex items-center gap-2.5">
                  <svg lucidePhone [size]="16" class="text-[#E50914] shrink-0"></svg>
                  <a [href]="'tel:' + phoneNum" class="hover:text-white transition-colors" dir="ltr">
                    {{ phoneNum }}
                  </a>
                </li>
              } @else {
                <li class="flex items-center gap-2.5 text-zinc-500">
                  <svg lucidePhone [size]="16" class="text-zinc-600 shrink-0"></svg>
                  <span>{{ i18n.t('contact.phonePending') }}</span>
                </li>
              }

              <li class="flex items-start gap-2.5">
                <svg lucideClock [size]="16" class="text-[#E50914] shrink-0 mt-0.5"></svg>
                @if (openingHours(); as hours) {
                  <span class="whitespace-pre-line">{{ hours }}</span>
                } @else {
                  <span class="text-zinc-500">{{ i18n.t('contact.hoursPending') }}</span>
                }
              </li>
            </ul>
          </div>

          <div class="lg:col-span-2 space-y-4">
            <h3 class="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              {{ i18n.t('footer.socialsHeading') }}
            </h3>
            <div class="flex flex-col gap-3">
              <a
                [href]="instagramUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-between gap-2 rounded-sm border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#E50914] hover:bg-[#E50914]/15 transition-colors"
              >
                <span class="inline-flex items-center gap-2">
                  <ef-social-icon name="instagram" [size]="16" class="text-[#E50914]" />
                  <span>{{ config.socials.instagramHandle }}</span>
                </span>
                <svg lucideArrowUpRight [size]="14" class="rtl:-scale-x-100"></svg>
              </a>

              @if (facebookUrl(); as fb) {
                <a
                  [href]="fb"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-between gap-2 rounded-sm border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#E50914] hover:bg-[#E50914]/15 transition-colors"
                >
                  <span class="inline-flex items-center gap-2">
                    <ef-social-icon name="facebook" [size]="16" class="text-[#E50914]" />
                    <span>Facebook</span>
                  </span>
                  <svg lucideArrowUpRight [size]="14" class="rtl:-scale-x-100"></svg>
                </a>
              }
            </div>
          </div>
        </div>

        <div class="pt-8 flex flex-col gap-4">
          @if (hasTemporaryPhotos()) {
            <p class="text-[11px] text-zinc-500 text-center sm:text-start">
              {{ i18n.t('footer.illustrativeFooter') }}
            </p>
          }

          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>
              &copy; {{ currentYear }} <span class="text-zinc-300 font-semibold">{{ clubName() }}</span> —
              {{ i18n.t('footer.rights') }}
            </p>
            <div class="flex items-center gap-5">
              <a routerLink="/mentions-legales" class="hover:text-white transition-colors underline underline-offset-4">
                {{ i18n.t('footer.legalLink') }}
              </a>
              <a routerLink="/admin/login" class="text-zinc-600 hover:text-zinc-300 transition-colors">
                Admin
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(I18nService);
  private readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;
  readonly currentYear = new Date().getFullYear();

  readonly clubName = computed(() => this.publicApi.settings()?.clubName || this.config.brand.name);
  readonly displayAddress = computed(
    () => this.publicApi.settings()?.address || this.i18n.pick(this.config.location.displayLocation),
  );
  readonly phone = computed(() => this.publicApi.settings()?.phone || null);
  readonly openingHours = computed(() => this.publicApi.settings()?.openingHours || null);
  readonly instagramUrl = computed(
    () => this.publicApi.settings()?.instagramUrl || this.config.socials.instagramUrl,
  );
  readonly facebookUrl = computed(() => this.publicApi.settings()?.facebookUrl || null);
  readonly hasTemporaryPhotos = computed(() =>
    this.publicApi.gallery().some((g) => g.sourceType === 'TEMPORARY'),
  );

  readonly quickLinks = [
    { labelKey: 'nav.home', route: '/' },
    { labelKey: 'nav.about', route: '/a-propos' },
    { labelKey: 'nav.activities', route: '/activites' },
    { labelKey: 'nav.schedule', route: '/planning' },
    { labelKey: 'nav.pricing', route: '/abonnements' },
    { labelKey: 'nav.gallery', route: '/galerie' },
    { labelKey: 'nav.contact', route: '/contact' },
  ];
}
