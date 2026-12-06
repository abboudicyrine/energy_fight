import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  LucideAlertCircle,
  LucideArrowRight,
  LucideRefreshCw,
  LucideX,
} from '@lucide/angular';
import { ActivityDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-activities-section',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    RevealDirective,
    LucideArrowRight,
    LucideAlertCircle,
    LucideRefreshCw,
    LucideX,
  ],
  template: `
    <section id="activites" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('activities.eyebrow')"
            [title]="i18n.t('activities.title')"
            [subtitle]="i18n.t('activities.subtitle')"
          />
        </div>

        @if (publicApi.loading() && !publicApi.loaded()) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-busy="true">
            @for (s of [1, 2, 3, 4]; track s) {
              <div class="h-80 rounded-sm border border-white/8 bg-[#141418] animate-pulse"></div>
            }
          </div>
        } @else if (publicApi.error()) {
          <div class="rounded-sm border border-[#E50914]/40 bg-[#151113] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <svg lucideAlertCircle [size]="20" class="text-[#E50914] shrink-0 mt-0.5"></svg>
              <div>
                <h3 class="font-display text-xl font-bold uppercase text-white">{{ i18n.t('api.errorTitle') }}</h3>
                <p class="text-sm text-zinc-400 mt-1">{{ i18n.t('api.errorDesc') }}</p>
              </div>
            </div>
            <button type="button" (click)="publicApi.reloadAll()" class="ef-btn-secondary !text-xs cursor-pointer">
              <svg lucideRefreshCw [size]="14"></svg>
              <span>{{ i18n.t('api.retry') }}</span>
            </button>
          </div>
        } @else if (activities().length === 0) {
          <div class="rounded-sm border border-white/10 bg-[#121216] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p class="text-sm sm:text-base text-zinc-300">{{ i18n.t('api.emptyActivities') }}</p>
            <a routerLink="/rejoindre" class="ef-btn-primary !text-xs shrink-0">
              <span>{{ i18n.t('common.joinClub') }}</span>
              <svg lucideArrowRight [size]="15" class="rtl:rotate-180"></svg>
            </a>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (activity of activities(); track activity.id) {
              <article
                class="group relative flex flex-col rounded-sm border border-white/10 bg-[#141418] overflow-hidden hover:border-[#E50914]/60 transition-all duration-300 hover:-translate-y-1 shadow-xl"
              >
                <div class="relative aspect-[4/3] overflow-hidden bg-[#18181B]">
                  @if (activity.imagePath) {
                    <img
                      [src]="activity.imagePath"
                      [alt]="pickName(activity)"
                      loading="lazy"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  } @else {
                    <div class="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(229,9,20,0.22),transparent_60%)]">
                      <span class="font-display font-black italic uppercase text-2xl text-white/80">
                        {{ pickName(activity) }}
                      </span>
                    </div>
                  }
                  <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/25 to-transparent"></div>
                </div>

                <div class="flex flex-1 flex-col justify-between p-5 gap-4">
                  <div class="space-y-2.5">
                    <h3 class="font-display text-2xl font-extrabold uppercase tracking-wide text-white group-hover:text-[#E50914] transition-colors">
                      {{ pickName(activity) }}
                    </h3>
                    <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {{ pickDescription(activity) }}
                    </p>
                  </div>

                  <div class="pt-3 border-t border-white/8">
                    <button
                      type="button"
                      (click)="selectedActivity.set(activity)"
                      class="inline-flex w-full items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-white group-hover:text-[#E50914] transition-colors cursor-pointer py-1"
                    >
                      <span>{{ i18n.t('common.learnMore') }}</span>
                      <svg lucideArrowRight [size]="16" class="rtl:rotate-180"></svg>
                    </button>
                  </div>
                </div>
              </article>
            }
          </div>
        }
      </div>

      @if (selectedActivity(); as current) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="pickName(current)"
          (click)="selectedActivity.set(null)"
        >
          <div
            class="relative w-full max-w-2xl rounded-sm border border-white/15 bg-[#111115] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            (click)="$event.stopPropagation()"
          >
            <button
              type="button"
              (click)="selectedActivity.set(null)"
              class="absolute top-4 end-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 border border-white/15 text-white hover:bg-[#E50914] transition-colors cursor-pointer"
              [attr.aria-label]="i18n.t('common.close')"
            >
              <svg lucideX [size]="18"></svg>
            </button>

            @if (current.imagePath) {
              <div class="relative aspect-[16/9]">
                <img [src]="current.imagePath" [alt]="pickName(current)" class="w-full h-full object-cover" />
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-black/30"></div>
              </div>
            }

            <div class="p-6 sm:p-8 space-y-6">
              <h3 class="font-display text-3xl sm:text-4xl font-black uppercase text-white">
                {{ pickName(current) }}
              </h3>
              <p class="text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
                {{ pickDescription(current) }}
              </p>

              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  (click)="joinWithActivity(current)"
                  class="ef-btn-primary text-xs flex-1 cursor-pointer"
                >
                  <span>{{ i18n.t('common.joinClub') }}</span>
                  <svg lucideArrowRight [size]="16" class="rtl:rotate-180"></svg>
                </button>
                <button
                  type="button"
                  (click)="selectedActivity.set(null)"
                  class="ef-btn-secondary text-xs cursor-pointer"
                >
                  {{ i18n.t('common.close') }}
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class ActivitiesSectionComponent {
  readonly i18n = inject(I18nService);
  readonly publicApi = inject(PublicApiService);
  private readonly router = inject(Router);

  readonly activities = computed(() => this.publicApi.activities());
  readonly selectedActivity = signal<ActivityDto | null>(null);

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.selectedActivity.set(null);
  }

  pickName(a: ActivityDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? a.nameAr : lang === 'en' ? a.nameEn : a.nameFr;
  }

  pickDescription(a: ActivityDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? a.descriptionAr : lang === 'en' ? a.descriptionEn : a.descriptionFr;
  }

  joinWithActivity(activity: ActivityDto): void {
    this.selectedActivity.set(null);
    this.router.navigate(['/rejoindre'], { queryParams: { activityId: activity.id } });
  }
}
