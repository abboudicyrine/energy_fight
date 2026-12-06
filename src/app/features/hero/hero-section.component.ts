import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowDown,
  LucideArrowRight,
  LucideFlame,
  LucideMapPin,
  LucideShield,
  LucideUsers,
} from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { hasTemporaryMedia } from '../../config/media.config';
import { I18nService } from '../../core/services/i18n.service';
import { ScrollService } from '../../core/services/scroll.service';
import { ResponsiveMediaComponent } from '../../shared/components/responsive-media/responsive-media.component';

@Component({
  selector: 'ef-hero-section',
  standalone: true,
  imports: [
    RouterLink,
    ResponsiveMediaComponent,
    LucideArrowRight,
    LucideArrowDown,
    LucideMapPin,
    LucideFlame,
    LucideShield,
    LucideUsers,
  ],
  template: `
    <section
      id="hero"
      class="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#09090B] pt-24 pb-8"
      aria-label="ENERGY FIGHT Hero"
    >
      <!-- Cinematic Full-Bleed Background -->
      <div class="absolute inset-0 z-0">
        <ef-responsive-media
          mediaId="hero-boxing-gym"
          [priority]="true"
          sizes="100vw"
          imgClass="ef-hero-motion"
          [showTemporaryBadge]="false"
        />
        <!-- Deep Dark Cinematic Overlays for High-Contrast Readability -->
        <div
          class="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/75 to-[#09090B]/40 rtl:bg-gradient-to-l"
        ></div>
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/65"
        ></div>
        <!-- Subtle Crimson Energy Glow -->
        <div
          class="pointer-events-none absolute -top-24 -end-24 h-[32rem] w-[32rem] rounded-full bg-[#E50914]/18 blur-[120px]"
          aria-hidden="true"
        ></div>
      </div>

      <!-- Main Hero Content -->
      <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto py-12 lg:py-20">
        <div class="max-w-3xl space-y-6">
          <!-- Location + Brand Pill -->
          <div class="inline-flex flex-wrap items-center gap-3">
            <span
              class="inline-flex items-center gap-2 rounded-sm border border-[#E50914]/50 bg-[#E50914]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md"
            >
              <svg lucideMapPin [size]="14" class="text-[#E50914]"></svg>
              <span>{{ i18n.t('hero.badge') }}</span>
            </span>

            @if (isDemoMedia) {
              <span
                class="inline-flex items-center gap-1.5 rounded-sm border border-white/10 bg-black/50 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400 backdrop-blur-md"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
                {{ i18n.t('common.illustrativeBadge') }}
              </span>
            }
          </div>

          <!-- Brand Eyebrow -->
          <p class="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.28em] text-[#E50914]">
            {{ i18n.t('hero.eyebrow') }}
          </p>

          <!-- XXL Display Headline -->
          <h1
            class="font-display font-black italic uppercase tracking-[0.01em] leading-[0.9] text-white text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem]"
          >
            <span class="block">{{ i18n.t('hero.headlineLine1') }}</span>
            <span class="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#E50914] rtl:bg-gradient-to-l">
              {{ i18n.t('hero.headlineLine2') }}
            </span>
          </h1>

          <!-- Subheadline & Description -->
          <div class="space-y-3 pt-1 max-w-xl">
            <p class="text-lg sm:text-2xl font-semibold text-white tracking-tight">
              {{ i18n.t('hero.subheadline') }}
            </p>
            <p class="text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed">
              {{ i18n.t('hero.description') }}
            </p>
          </div>

          <!-- Dual CTAs -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a routerLink="/rejoindre" class="ef-btn-primary text-sm ef-glow-red">
              <span>{{ i18n.t('hero.ctaPrimary') }}</span>
              <svg lucideArrowRight [size]="18" class="rtl:rotate-180"></svg>
            </a>

            <button
              type="button"
              (click)="scrollToAbout()"
              class="ef-btn-secondary text-sm cursor-pointer"
            >
              <span>{{ i18n.t('hero.ctaSecondary') }}</span>
              <svg lucideArrowDown [size]="17"></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Ethos Bar -->
      <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div
          class="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/12 pt-6 text-xs sm:text-sm"
        >
          <div class="flex items-center gap-3 text-zinc-300">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/5 border border-white/10 text-[#E50914]">
              <svg lucideFlame [size]="18"></svg>
            </span>
            <span class="font-semibold uppercase tracking-[0.14em]">{{ i18n.t('hero.pillars.mindset') }}</span>
          </div>

          <div class="flex items-center gap-3 text-zinc-300">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/5 border border-white/10 text-[#E50914]">
              <svg lucideShield [size]="18"></svg>
            </span>
            <span class="font-semibold uppercase tracking-[0.14em]">{{ i18n.t('hero.pillars.combat') }}</span>
          </div>

          <div class="flex items-center gap-3 text-zinc-300">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/5 border border-white/10 text-[#E50914]">
              <svg lucideUsers [size]="18"></svg>
            </span>
            <span class="font-semibold uppercase tracking-[0.14em]">{{ i18n.t('hero.pillars.community') }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  readonly i18n = inject(I18nService);
  private readonly scroll = inject(ScrollService);
  readonly config = GYM_CONFIG;
  readonly isDemoMedia = hasTemporaryMedia();

  scrollToAbout(): void {
    this.scroll.scrollToElement('a-propos');
  }
}
