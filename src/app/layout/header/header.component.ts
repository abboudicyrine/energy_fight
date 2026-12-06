import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { LucideArrowUpRight, LucideGlobe, LucideMenu, LucideX } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { SupportedLang } from '../../config/media.config';
import { I18nService } from '../../core/services/i18n.service';
import { ScrollService } from '../../core/services/scroll.service';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';

interface NavItem {
  labelKey: string;
  route: string;
  fragment?: string;
}

@Component({
  selector: 'ef-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    BrandLogoComponent,
    LucideMenu,
    LucideX,
    LucideGlobe,
    SocialIconComponent,
    LucideArrowUpRight,
  ],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-40 transition-all duration-300"
      [class.bg-[#09090B]/92]="isSolid()"
      [class.backdrop-blur-xl]="isSolid()"
      [class.border-b]="isSolid()"
      [class.border-white/10]="isSolid()"
      [class.shadow-2xl]="isSolid()"
      [class.bg-gradient-to-b]="!isSolid()"
      [class.from-black/80]="!isSolid()"
      [class.to-transparent]="!isSolid()"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-20 items-center justify-between gap-4">
          <!-- Brand Logo -->
          <a
            routerLink="/"
            (click)="onLogoClick()"
            class="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-sm"
            aria-label="ENERGY FIGHT — Accueil"
          >
            <span class="sm:hidden"><ef-brand-logo size="sm" [showSublabel]="false" /></span>
            <span class="hidden sm:inline-flex"><ef-brand-logo size="md" [showSublabel]="true" /></span>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden xl:flex items-center gap-6" aria-label="Navigation principale">
            @for (item of navItems; track item.route) {
              <a
                [routerLink]="item.route"
                routerLinkActive="text-white after:scale-x-100"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                class="relative whitespace-nowrap py-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-white transition-colors after:content-[''] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#E50914] after:scale-x-0 after:origin-start after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {{ i18n.t(item.labelKey) }}
              </a>
            }
          </nav>

          <!-- Desktop Right Actions -->
          <div class="hidden xl:flex items-center gap-3 shrink-0">
            <!-- Language Selector -->
            <div
              class="inline-flex items-center rounded-sm border border-white/12 bg-white/[0.04] p-0.5 shrink-0"
              role="group"
              [attr.aria-label]="i18n.t('common.languageSelector')"
            >
              @for (language of i18n.supportedLanguages; track language.code) {
                <button
                  type="button"
                  (click)="switchLang(language.code)"
                  class="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
                  [class.bg-[#E50914]]="i18n.lang() === language.code"
                  [class.text-white]="i18n.lang() === language.code"
                  [class.text-zinc-400]="i18n.lang() !== language.code"
                  [class.hover:text-white]="i18n.lang() !== language.code"
                  [attr.aria-pressed]="i18n.lang() === language.code"
                  [attr.aria-label]="language.nativeName"
                >
                  {{ language.label }}
                </button>
              }
            </div>

            <!-- Primary CTA -->
            <a
              routerLink="/rejoindre"
              class="ef-btn-primary whitespace-nowrap shrink-0 !py-2.5 !px-4 !text-xs"
            >
              <span>{{ i18n.t('common.joinClub') }}</span>
              <svg lucideArrowUpRight [size]="15" class="rtl:-scale-x-100 shrink-0"></svg>
            </a>
          </div>

          <!-- Mobile Controls -->
          <div class="flex xl:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <!-- Quick Mobile Language Cycle -->
            <div
              class="inline-flex items-center rounded-sm border border-white/15 bg-black/50 p-0.5 backdrop-blur-md"
              role="group"
              [attr.aria-label]="i18n.t('common.languageSelector')"
            >
              @for (language of i18n.supportedLanguages; track language.code) {
                <button
                  type="button"
                  (click)="switchLang(language.code)"
                  class="px-2 py-1 text-[11px] font-bold uppercase rounded-[2px] transition-colors cursor-pointer"
                  [class.bg-[#E50914]]="i18n.lang() === language.code"
                  [class.text-white]="i18n.lang() === language.code"
                  [class.text-zinc-400]="i18n.lang() !== language.code"
                  [attr.aria-pressed]="i18n.lang() === language.code"
                >
                  {{ language.label }}
                </button>
              }
            </div>

            <button
              type="button"
              (click)="toggleMobileMenu()"
              class="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/15 bg-black/60 text-white hover:border-[#E50914] transition-colors cursor-pointer"
              [attr.aria-expanded]="mobileOpen()"
              [attr.aria-label]="mobileOpen() ? i18n.t('common.closeMenu') : i18n.t('common.openMenu')"
            >
              @if (mobileOpen()) {
                <svg lucideX [size]="20"></svg>
              } @else {
                <svg lucideMenu [size]="20"></svg>
              }
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      @if (mobileOpen()) {
        <div class="xl:hidden border-t border-white/10 bg-[#09090B]/98 backdrop-blur-2xl">
          <nav
            class="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col gap-1"
            aria-label="Navigation mobile"
          >
            @for (item of navItems; track item.route) {
              <a
                [routerLink]="item.route"
                routerLinkActive="text-[#E50914] bg-white/[0.04]"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                (click)="closeMobileMenu()"
                class="flex items-center justify-between px-4 py-3.5 rounded-sm text-base font-display font-bold uppercase tracking-[0.12em] text-zinc-200 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <span>{{ i18n.t(item.labelKey) }}</span>
                <svg lucideArrowUpRight [size]="16" class="text-zinc-500 rtl:-scale-x-100"></svg>
              </a>
            }

            <div class="mt-4 pt-5 border-t border-white/10 flex flex-col gap-3">
              <a
                routerLink="/rejoindre"
                (click)="closeMobileMenu()"
                class="ef-btn-primary w-full text-sm"
              >
                <span>{{ i18n.t('common.joinClub') }}</span>
                <svg lucideArrowUpRight [size]="16" class="rtl:-scale-x-100"></svg>
              </a>

              <a
                [href]="config.socials.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ef-btn-secondary w-full text-xs"
              >
                <ef-social-icon name="instagram" [size]="16" />
                <span>{{ i18n.t('common.followInstagram') }}</span>
              </a>

              <div class="flex items-center justify-center gap-2 pt-2 text-xs text-zinc-500">
                <svg lucideGlobe [size]="14"></svg>
                <span>{{ i18n.t('common.locationShort') }}</span>
              </div>
            </div>
          </nav>
        </div>
      }
    </header>
  `,
})
export class HeaderComponent {
  readonly i18n = inject(I18nService);
  readonly scroll = inject(ScrollService);
  private readonly router = inject(Router);
  readonly config = GYM_CONFIG;

  readonly mobileOpen = signal(false);
  private readonly currentUrl = signal(this.router.url);

  readonly isSolid = computed(() => {
    const onHome = this.currentUrl() === '/' || this.currentUrl().startsWith('/#');
    return !onHome || this.scroll.isScrolled() || this.mobileOpen();
  });

  readonly navItems: readonly NavItem[] = [
    { labelKey: 'nav.home', route: '/' },
    { labelKey: 'nav.about', route: '/a-propos' },
    { labelKey: 'nav.activities', route: '/activites' },
    { labelKey: 'nav.schedule', route: '/planning' },
    { labelKey: 'nav.pricing', route: '/abonnements' },
    { labelKey: 'nav.gallery', route: '/galerie' },
    { labelKey: 'nav.contact', route: '/contact' },
  ];

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentUrl.set(e.urlAfterRedirects);
        this.mobileOpen.set(false);
      });
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.mobileOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.mobileOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileOpen.set(false);
  }

  switchLang(lang: SupportedLang): void {
    this.i18n.setLanguage(lang);
  }

  onLogoClick(): void {
    this.mobileOpen.set(false);
    this.scroll.scrollToTop();
  }
}
