import {
  Component,
  HostListener,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  LucideChevronLeft,
  LucideChevronRight,
  LucideX,
  LucideZoomIn,
  LucideZoomOut,
} from '@lucide/angular';
import { MediaAsset } from '../../../config/media.config';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'ef-lightbox',
  standalone: true,
  imports: [LucideX, LucideChevronLeft, LucideChevronRight, LucideZoomIn, LucideZoomOut],
  template: `
    @if (isOpen() && currentAsset()) {
      <div
        class="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-xl animate-fade-in"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="i18n.pick(currentAsset()!.caption)"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
      >
        <!-- Top Bar -->
        <div class="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10">
          <div class="flex items-center gap-3 text-xs sm:text-sm text-zinc-300">
            <span class="font-display font-bold tracking-wider text-white text-base">
              {{ activeIndex() + 1 }} / {{ items().length }}
            </span>
            <span class="hidden sm:inline text-zinc-500">·</span>
            <span class="hidden sm:inline truncate max-w-md text-zinc-300">
              {{ i18n.pick(currentAsset()!.caption) }}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="toggleZoom()"
              class="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E50914] hover:bg-[#E50914]/15 transition-colors cursor-pointer"
              [attr.aria-label]="zoomed() ? i18n.t('gallery.zoomOut') : i18n.t('gallery.zoomIn')"
            >
              @if (zoomed()) {
                <svg lucideZoomOut [size]="16"></svg>
                <span class="hidden sm:inline">{{ i18n.t('gallery.zoomOut') }}</span>
              } @else {
                <svg lucideZoomIn [size]="16"></svg>
                <span class="hidden sm:inline">{{ i18n.t('gallery.zoomIn') }}</span>
              }
            </button>

            <button
              type="button"
              (click)="close()"
              class="inline-flex items-center justify-center rounded-sm border border-white/15 bg-white/5 p-2 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
              [attr.aria-label]="i18n.t('common.close')"
            >
              <svg lucideX [size]="20"></svg>
            </button>
          </div>
        </div>

        <!-- Stage -->
        <div class="relative flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-10">
          <!-- Previous -->
          @if (items().length > 1) {
            <button
              type="button"
              (click)="prev()"
              class="absolute start-3 sm:start-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 border border-white/15 text-white hover:bg-[#E50914] hover:border-[#E50914] transition-colors cursor-pointer"
              [attr.aria-label]="i18n.t('common.previous')"
            >
              <svg lucideChevronLeft [size]="22" class="rtl:rotate-180"></svg>
            </button>
          }

          <div
            class="max-h-full max-w-full overflow-auto flex items-center justify-center"
            (click)="toggleZoom()"
          >
            <img
              [src]="currentAsset()!.path"
              [alt]="i18n.pick(currentAsset()!.alt)"
              class="max-h-[76vh] max-w-[88vw] rounded-sm object-contain shadow-2xl transition-transform duration-300 select-none"
              [class.scale-150]="zoomed()"
              [class.cursor-zoom-out]="zoomed()"
              [class.cursor-zoom-in]="!zoomed()"
            />
          </div>

          <!-- Next -->
          @if (items().length > 1) {
            <button
              type="button"
              (click)="next()"
              class="absolute end-3 sm:end-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 border border-white/15 text-white hover:bg-[#E50914] hover:border-[#E50914] transition-colors cursor-pointer"
              [attr.aria-label]="i18n.t('common.next')"
            >
              <svg lucideChevronRight [size]="22" class="rtl:rotate-180"></svg>
            </button>
          }
        </div>

        <!-- Footer Caption -->
        <div class="px-4 sm:px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-zinc-400">
          <p class="text-zinc-200 font-medium">{{ i18n.pick(currentAsset()!.caption) }}</p>
          @if (currentAsset()!.status === 'TEMPORARY') {
            <span class="inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-zinc-400">
              <span class="h-1.5 w-1.5 rounded-full bg-[#E50914]"></span>
              {{ i18n.t('common.illustrativeBadge') }} · {{ currentAsset()!.source }} ({{ currentAsset()!.license }})
            </span>
          }
        </div>
      </div>
    }
  `,
})
export class LightboxComponent {
  readonly i18n = inject(I18nService);

  readonly items = input.required<MediaAsset[]>();
  readonly activeIndex = input<number>(-1);
  readonly indexChange = output<number>();
  readonly closed = output<void>();

  readonly zoomed = signal(false);
  private touchStartX = 0;

  readonly isOpen = computed(() => this.activeIndex() >= 0 && this.activeIndex() < this.items().length);
  readonly currentAsset = computed(() => (this.isOpen() ? this.items()[this.activeIndex()] : null));

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen()) return;
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowRight') {
      this.i18n.isRtl() ? this.prev() : this.next();
    } else if (event.key === 'ArrowLeft') {
      this.i18n.isRtl() ? this.next() : this.prev();
    }
  }

  prev(): void {
    const len = this.items().length;
    if (len < 2) return;
    this.zoomed.set(false);
    this.indexChange.emit((this.activeIndex() - 1 + len) % len);
  }

  next(): void {
    const len = this.items().length;
    if (len < 2) return;
    this.zoomed.set(false);
    this.indexChange.emit((this.activeIndex() + 1) % len);
  }

  toggleZoom(): void {
    this.zoomed.update((v) => !v);
  }

  close(): void {
    this.zoomed.set(false);
    this.closed.emit();
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? 0;
  }

  onTouchEnd(event: TouchEvent): void {
    const endX = event.changedTouches[0]?.clientX ?? 0;
    const diff = endX - this.touchStartX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) {
      this.i18n.isRtl() ? this.next() : this.prev();
    } else {
      this.i18n.isRtl() ? this.prev() : this.next();
    }
  }
}
