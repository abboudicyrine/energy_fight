import { Component, computed, inject } from '@angular/core';
import { LucideArrowUp, LucideMessageCircle } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { ScrollService } from '../../core/services/scroll.service';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';

@Component({
  selector: 'ef-floating-actions',
  standalone: true,
  imports: [LucideArrowUp, LucideMessageCircle, SocialIconComponent],
  template: `
    <div class="fixed bottom-5 end-5 z-30 flex flex-col items-end gap-3">
      @if (scroll.showBackToTop()) {
        <button
          type="button"
          (click)="scroll.scrollToTop()"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#18181B]/90 text-white shadow-xl backdrop-blur-md hover:border-[#E50914] hover:bg-[#E50914] transition-all duration-200 cursor-pointer"
          [attr.aria-label]="i18n.t('common.backToTop')"
        >
          <svg lucideArrowUp [size]="18"></svg>
        </button>
      }

      @if (whatsappUrl(); as waUrl) {
        <a
          [href]="waUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold uppercase tracking-wider text-black shadow-2xl shadow-[#25D366]/30 hover:scale-105 transition-transform"
          aria-label="WhatsApp Energy Fight"
        >
          <svg lucideMessageCircle [size]="20"></svg>
          <span class="hidden sm:inline">WhatsApp</span>
        </a>
      } @else {
        <a
          [href]="instagramUrl()"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-12 items-center gap-2 rounded-full bg-[#E50914] px-4 text-xs font-bold uppercase tracking-wider text-white shadow-2xl shadow-[#E50914]/40 hover:bg-[#ff1e27] hover:scale-105 transition-all"
          [attr.aria-label]="i18n.t('common.followInstagram')"
        >
          <ef-social-icon name="instagram" [size]="18" />
          <span class="hidden sm:inline">{{ config.socials.instagramHandle }}</span>
        </a>
      }
    </div>
  `,
})
export class FloatingActionsComponent {
  readonly i18n = inject(I18nService);
  readonly scroll = inject(ScrollService);
  private readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;

  readonly instagramUrl = computed(
    () => this.publicApi.settings()?.instagramUrl || this.config.socials.instagramUrl,
  );

  readonly whatsappUrl = computed(() => {
    const raw = this.publicApi.settings()?.whatsapp;
    if (!raw) return null;
    const digits = raw.replace(/[^\d]/g, '');
    if (!digits) return null;
    const msg = encodeURIComponent(`Bonjour ${this.config.brand.name}, je souhaite avoir des informations sur le club.`);
    return `https://wa.me/${digits}?text=${msg}`;
  });
}
