import { Component, computed, inject, input, signal } from '@angular/core';
import { MediaAsset, getMediaById } from '../../../config/media.config';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'ef-responsive-media',
  standalone: true,
  template: `
    <div class="relative w-full h-full overflow-hidden bg-[#121216]">
      @if (!failed()) {
        <img
          [src]="asset().path"
          [attr.srcset]="asset().mobilePath + ' 768w, ' + asset().path + ' ' + asset().width + 'w'"
          [attr.sizes]="sizes()"
          [width]="asset().width"
          [height]="asset().height"
          [alt]="i18n.pick(asset().alt)"
          [attr.loading]="priority() ? 'eager' : 'lazy'"
          [attr.fetchpriority]="priority() ? 'high' : null"
          [attr.decoding]="priority() ? 'sync' : 'async'"
          [style.objectPosition]="asset().focalPoint || 'center center'"
          (error)="failed.set(true)"
          class="w-full h-full object-cover transition-transform duration-700 ease-out"
          [class]="imgClass()"
        />
      } @else {
        <!-- Graceful dark athletic CSS fallback -->
        <div
          class="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_30%_20%,rgba(229,9,20,0.22),transparent_60%),linear-gradient(135deg,#09090B_0%,#18181B_100%)]"
          role="img"
          [attr.aria-label]="i18n.pick(asset().alt)"
        >
          <span class="font-display font-black italic text-2xl tracking-wider uppercase text-white/90">
            ENERGY <span class="text-[#E50914]">FIGHT</span>
          </span>
          <span class="text-xs text-zinc-400 mt-1">{{ i18n.pick(asset().caption) }}</span>
        </div>
      }

      @if (showTemporaryBadge() && asset().status === 'TEMPORARY') {
        <span
          class="pointer-events-none absolute bottom-2.5 end-2.5 z-10 rounded-sm bg-black/65 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-300/90 backdrop-blur-sm border border-white/10"
        >
          {{ i18n.t('common.illustrativeBadge') }}
        </span>
      }
    </div>
  `,
})
export class ResponsiveMediaComponent {
  readonly i18n = inject(I18nService);

  readonly mediaId = input<string | null>(null);
  readonly media = input<MediaAsset | null>(null);
  readonly priority = input<boolean>(false);
  readonly sizes = input<string>('(max-width: 768px) 100vw, 50vw');
  readonly imgClass = input<string>('');
  readonly showTemporaryBadge = input<boolean>(true);

  readonly failed = signal(false);

  readonly asset = computed<MediaAsset>(() => {
    const direct = this.media();
    if (direct) return direct;
    return getMediaById(this.mediaId() ?? 'hero-boxing-gym');
  });
}
