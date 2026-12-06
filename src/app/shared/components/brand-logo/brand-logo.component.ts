import { Component, computed, inject, input } from '@angular/core';
import { GYM_CONFIG } from '../../../config/gym.config';
import { PublicApiService } from '../../../core/services/public-api.service';

@Component({
  selector: 'ef-brand-logo',
  standalone: true,
  template: `
    @if (liveLogoPath(); as logoUrl) {
      <img
        [src]="logoUrl"
        [alt]="liveName()"
        class="w-auto object-contain"
        [class.h-9]="size() === 'sm'"
        [class.h-11]="size() === 'md'"
        [class.h-14]="size() === 'lg'"
      />
    } @else {
      <span class="inline-flex items-center gap-2.5 select-none group">
        <span
          class="relative flex items-center justify-center rounded-sm bg-[#E50914] text-white shadow-lg shadow-[#E50914]/30 transition-transform duration-300 group-hover:scale-105"
          [class.w-8]="size() === 'sm'"
          [class.h-8]="size() === 'sm'"
          [class.w-9]="size() === 'md'"
          [class.h-9]="size() === 'md'"
          [class.w-11]="size() === 'lg'"
          [class.h-11]="size() === 'lg'"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" class="w-5 h-5" fill="none">
            <path d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z" fill="currentColor" />
          </svg>
        </span>

        <span class="flex flex-col leading-none">
          <span
            class="font-display font-black italic uppercase tracking-[0.04em] flex items-baseline gap-1"
            [class.text-2xl]="size() === 'sm'"
            [class.text-[1.75rem]]="size() === 'md'"
            [class.text-4xl]="size() === 'lg'"
          >
            <span class="text-white">{{ config.brand.primaryWord }}</span>
            <span class="text-[#E50914]">{{ config.brand.accentWord }}</span>
          </span>
          @if (showSublabel()) {
            <span class="text-[9px] font-sans font-semibold uppercase tracking-[0.28em] text-zinc-400 mt-0.5">
              EL MOUROUJ 6
            </span>
          }
        </span>
      </span>
    }
  `,
})
export class BrandLogoComponent {
  private readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly showSublabel = input<boolean>(false);

  readonly liveLogoPath = computed(() => {
    const fromApi = this.publicApi.settings()?.logoPath;
    if (fromApi) return fromApi;
    return this.config.brand.logoType === 'IMAGE' ? this.config.brand.logoImagePath : null;
  });

  readonly liveName = computed(() => this.publicApi.settings()?.clubName || this.config.brand.name);
}
