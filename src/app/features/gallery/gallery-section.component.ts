import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAlertCircle, LucideArrowRight, LucideMaximize2, LucideRefreshCw } from '@lucide/angular';
import { MediaAsset, MediaCategory } from '../../config/media.config';
import { GalleryImageDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { LightboxComponent } from '../../shared/components/lightbox/lightbox.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-gallery-section',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    LightboxComponent,
    RevealDirective,
    LucideMaximize2,
    LucideArrowRight,
    LucideAlertCircle,
    LucideRefreshCw,
  ],
  template: `
    <section id="galerie" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('gallery.eyebrow')"
            [title]="i18n.t('gallery.title')"
            [subtitle]="i18n.t('gallery.subtitle')"
          />

          <div class="flex flex-wrap gap-2" role="tablist" [attr.aria-label]="i18n.t('gallery.eyebrow')">
            @for (cat of categories; track cat) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeCategory() === cat"
                (click)="setCategory(cat)"
                class="px-3.5 py-2 rounded-sm text-xs font-bold uppercase tracking-[0.14em] border transition-all cursor-pointer"
                [class.bg-[#E50914]]="activeCategory() === cat"
                [class.border-[#E50914]]="activeCategory() === cat"
                [class.text-white]="activeCategory() === cat"
                [class.bg-white/[0.03]]="activeCategory() !== cat"
                [class.border-white/10]="activeCategory() !== cat"
                [class.text-zinc-400]="activeCategory() !== cat"
                [class.hover:text-white]="activeCategory() !== cat"
              >
                {{ i18n.t('gallery.categories.' + cat) }}
              </button>
            }
          </div>
        </div>

        @if (publicApi.loading() && !publicApi.loaded()) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            @for (s of [1, 2, 3, 4, 5, 6]; track s) {
              <div class="h-64 rounded-sm border border-white/8 bg-[#121216] animate-pulse"></div>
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
        } @else {
          <div class="flex items-center justify-between text-xs text-zinc-500 mb-6">
            <span class="uppercase tracking-[0.18em]">
              {{ displayedItems().length }} {{ i18n.t('gallery.photoCount') }}
            </span>
            @if (compact() && filteredItems().length > displayedItems().length) {
              <a
                routerLink="/galerie"
                class="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.16em] text-[#E50914] hover:text-white transition-colors"
              >
                <span>{{ i18n.t('nav.gallery') }} ({{ filteredItems().length }})</span>
                <svg lucideArrowRight [size]="14" class="rtl:rotate-180"></svg>
              </a>
            }
          </div>

          <div class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            @for (item of displayedItems(); track item.id; let idx = $index) {
              <figure
                class="group relative break-inside-avoid rounded-sm overflow-hidden border border-white/10 bg-[#121216] cursor-pointer focus-within:ring-2 focus-within:ring-[#E50914]"
                (click)="lightboxIndex.set(idx)"
              >
                <button
                  type="button"
                  class="block w-full text-start focus:outline-none cursor-pointer"
                  [attr.aria-label]="pickAlt(item) + ' — ' + i18n.t('gallery.zoomIn')"
                >
                  <div class="relative aspect-[4/3] overflow-hidden bg-[#18181B]">
                    <img
                      [src]="item.imagePath"
                      [alt]="pickAlt(item)"
                      loading="lazy"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    @if (item.sourceType === 'TEMPORARY') {
                      <span
                        class="pointer-events-none absolute bottom-2.5 end-2.5 z-10 rounded-sm bg-black/65 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-300/90 backdrop-blur-sm border border-white/10"
                      >
                        {{ i18n.t('common.illustrativeBadge') }}
                      </span>
                    }

                    <div
                      class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4"
                    >
                      <div class="flex justify-end">
                        <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/20 text-white">
                          <svg lucideMaximize2 [size]="15"></svg>
                        </span>
                      </div>
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
                          {{ categoryLabel(item.category) }}
                        </span>
                        <p class="font-display text-lg font-bold uppercase text-white leading-tight mt-0.5">
                          {{ pickAlt(item) }}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </figure>
            }
          </div>
        }
      </div>

      <ef-lightbox
        [items]="lightboxAssets()"
        [activeIndex]="lightboxIndex()"
        (indexChange)="lightboxIndex.set($event)"
        (closed)="lightboxIndex.set(-1)"
      />
    </section>
  `,
})
export class GallerySectionComponent {
  readonly i18n = inject(I18nService);
  readonly publicApi = inject(PublicApiService);
  readonly compact = input<boolean>(false);

  readonly categories = ['all', 'salle', 'musculation', 'boxe', 'sports-combat', 'cardio', 'fitness'] as const;
  readonly activeCategory = signal<string>('all');
  readonly lightboxIndex = signal<number>(-1);

  readonly filteredItems = computed(() => {
    const all = this.publicApi.gallery();
    const cat = this.activeCategory();
    if (cat === 'all') return all;
    return all.filter((item) => item.category === cat);
  });

  readonly displayedItems = computed(() => {
    const list = this.filteredItems();
    return this.compact() ? list.slice(0, 12) : list;
  });

  readonly lightboxAssets = computed<MediaAsset[]>(() =>
    this.displayedItems().map((item) => ({
      id: String(item.id),
      category: (item.category as MediaCategory) || 'salle',
      path: item.imagePath,
      mobilePath: item.imagePath,
      width: 1440,
      height: 960,
      alt: { fr: item.altFr, ar: item.altAr, en: item.altEn },
      caption: { fr: item.altFr, ar: item.altAr, en: item.altEn },
      source: item.sourceType === 'OFFICIAL' ? 'ENERGY FIGHT' : 'Stock',
      author: item.sourceType === 'OFFICIAL' ? 'ENERGY FIGHT' : 'Stock Contributor',
      license: item.sourceType === 'OFFICIAL' ? 'Official Club Media' : 'Free Commercial License',
      status: item.sourceType,
    })),
  );

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
    this.lightboxIndex.set(-1);
  }

  pickAlt(item: GalleryImageDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? item.altAr : lang === 'en' ? item.altEn : item.altFr;
  }

  categoryLabel(category: string): string {
    const key = `gallery.categories.${category}`;
    const translated = this.i18n.t(key);
    return translated === key ? category : translated;
  }
}
