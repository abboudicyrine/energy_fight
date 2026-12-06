import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAlertCircle, LucideCalendar, LucideClock, LucideRefreshCw, LucideUser } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { DayOfWeekKey, ScheduleDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-schedule-section',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    RevealDirective,
    LucideCalendar,
    LucideClock,
    LucideUser,
    LucideAlertCircle,
    LucideRefreshCw,
    SocialIconComponent,
  ],
  template: `
    <section id="planning" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('schedule.eyebrow')"
            [title]="i18n.t('schedule.title')"
            [subtitle]="i18n.t('schedule.subtitle')"
          />
        </div>

        @if (publicApi.loading() && !publicApi.loaded()) {
          <div class="h-64 rounded-sm border border-white/10 bg-[#121216] animate-pulse"></div>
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
        } @else if (sessions().length > 0) {
          <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                (click)="selectedActivityId.set(null)"
                class="px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer"
                [class.bg-[#E50914]]="selectedActivityId() === null"
                [class.border-[#E50914]]="selectedActivityId() === null"
                [class.text-white]="selectedActivityId() === null"
                [class.border-white/10]="selectedActivityId() !== null"
                [class.text-zinc-400]="selectedActivityId() !== null"
              >
                {{ i18n.t('schedule.allActivities') }}
              </button>
              @for (act of uniqueActivities(); track act.id) {
                <button
                  type="button"
                  (click)="selectedActivityId.set(act.id)"
                  class="px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer"
                  [class.bg-[#E50914]]="selectedActivityId() === act.id"
                  [class.border-[#E50914]]="selectedActivityId() === act.id"
                  [class.text-white]="selectedActivityId() === act.id"
                  [class.border-white/10]="selectedActivityId() !== act.id"
                  [class.text-zinc-400]="selectedActivityId() !== act.id"
                >
                  {{ act.label }}
                </button>
              }
            </div>
            <span class="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Africa/Tunis</span>
          </div>

          <div class="flex lg:hidden overflow-x-auto gap-2 pb-3 mb-6">
            @for (day of days; track day.apiKey) {
              <button
                type="button"
                (click)="selectedDay.set(day.apiKey)"
                class="shrink-0 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer"
                [class.bg-[#E50914]]="selectedDay() === day.apiKey"
                [class.border-[#E50914]]="selectedDay() === day.apiKey"
                [class.text-white]="selectedDay() === day.apiKey"
                [class.bg-[#141418]]="selectedDay() !== day.apiKey"
                [class.border-white/10]="selectedDay() !== day.apiKey"
                [class.text-zinc-400]="selectedDay() !== day.apiKey"
              >
                {{ i18n.t('schedule.days.' + day.i18nKey) }}
              </button>
            }
          </div>

          <div class="hidden lg:grid grid-cols-7 gap-3">
            @for (day of days; track day.apiKey) {
              <div class="rounded-sm border border-white/10 bg-[#121216] overflow-hidden flex flex-col">
                <div class="bg-[#18181B] px-3 py-3 border-b border-white/10 text-center">
                  <span class="font-display text-base font-bold uppercase tracking-wider text-white">
                    {{ i18n.t('schedule.days.' + day.i18nKey) }}
                  </span>
                </div>
                <div class="p-3 space-y-2.5 flex-1">
                  @for (s of sessionsForDay(day.apiKey); track s.id) {
                    <div class="rounded-sm border border-white/10 bg-[#09090B] p-3 hover:border-[#E50914]/60 transition-colors">
                      <p class="text-[11px] font-bold text-[#E50914] flex items-center gap-1">
                        <svg lucideClock [size]="12"></svg>
                        <span>{{ formatTime(s.startTime) }} - {{ formatTime(s.endTime) }}</span>
                      </p>
                      <p class="font-display text-base font-bold uppercase text-white mt-1">
                        {{ pickActivityName(s) }}
                      </p>
                      @if (s.coachName) {
                        <p class="text-[11px] text-zinc-400 flex items-center gap-1 mt-1">
                          <svg lucideUser [size]="11"></svg>
                          <span>{{ s.coachName }}</span>
                        </p>
                      }
                    </div>
                  } @empty {
                    <p class="text-xs text-zinc-600 text-center py-6">—</p>
                  }
                </div>
              </div>
            }
          </div>

          <div class="lg:hidden space-y-3">
            @for (s of sessionsForDay(selectedDay()); track s.id) {
              <div class="rounded-sm border border-white/10 bg-[#121216] p-4 flex items-center justify-between gap-4">
                <div>
                  <p class="text-xs font-bold text-[#E50914] flex items-center gap-1.5">
                    <svg lucideClock [size]="13"></svg>
                    <span>{{ formatTime(s.startTime) }} - {{ formatTime(s.endTime) }}</span>
                  </p>
                  <h3 class="font-display text-xl font-bold uppercase text-white mt-1">
                    {{ pickActivityName(s) }}
                  </h3>
                  @if (s.coachName) {
                    <p class="text-xs text-zinc-400 mt-1">{{ s.coachName }}</p>
                  }
                </div>
              </div>
            } @empty {
              <p class="rounded-sm border border-white/8 bg-[#121216] p-6 text-center text-sm text-zinc-400">
                {{ i18n.t('schedule.noSessionDay') }}
              </p>
            }
          </div>
        } @else {
          <div
            efReveal
            class="relative rounded-sm border border-white/10 bg-gradient-to-br from-[#141419] via-[#111115] to-[#09090B] p-8 sm:p-12 overflow-hidden"
          >
            <div class="pointer-events-none absolute -top-16 -end-16 h-64 w-64 rounded-full bg-[#E50914]/12 blur-3xl"></div>

            <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div class="space-y-4 max-w-2xl">
                <div class="inline-flex items-center gap-2.5 rounded-sm border border-[#E50914]/40 bg-[#E50914]/12 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E50914]">
                  <svg lucideCalendar [size]="15"></svg>
                  <span>{{ i18n.t('common.comingSoon') }}</span>
                </div>
                <h3 class="font-display text-3xl sm:text-4xl font-black uppercase text-white">
                  {{ i18n.t('schedule.emptyTitle') }}
                </h3>
                <p class="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {{ i18n.t('schedule.emptyDesc') }}
                </p>

                <div class="flex flex-wrap gap-2 pt-2">
                  @for (day of days; track day.apiKey) {
                    <span class="rounded-sm border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      {{ i18n.t('schedule.days.' + day.i18nKey) }}
                    </span>
                  }
                </div>
              </div>

              <div class="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  [href]="config.socials.instagramUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ef-btn-primary text-xs"
                >
                  <ef-social-icon name="instagram" [size]="16" />
                  <span>{{ i18n.t('common.followInstagram') }}</span>
                </a>
                <a routerLink="/contact" class="ef-btn-secondary text-xs">
                  {{ i18n.t('common.contactUs') }}
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class ScheduleSectionComponent {
  readonly i18n = inject(I18nService);
  readonly publicApi = inject(PublicApiService);
  readonly config = GYM_CONFIG;

  readonly days: readonly { apiKey: DayOfWeekKey; i18nKey: string }[] = [
    { apiKey: 'MONDAY', i18nKey: 'mon' },
    { apiKey: 'TUESDAY', i18nKey: 'tue' },
    { apiKey: 'WEDNESDAY', i18nKey: 'wed' },
    { apiKey: 'THURSDAY', i18nKey: 'thu' },
    { apiKey: 'FRIDAY', i18nKey: 'fri' },
    { apiKey: 'SATURDAY', i18nKey: 'sat' },
    { apiKey: 'SUNDAY', i18nKey: 'sun' },
  ];

  readonly selectedDay = signal<DayOfWeekKey>('MONDAY');
  readonly selectedActivityId = signal<number | null>(null);
  readonly sessions = computed(() => this.publicApi.schedule());

  readonly uniqueActivities = computed(() => {
    const map = new Map<number, string>();
    for (const s of this.sessions()) {
      if (!map.has(s.activityId)) {
        map.set(s.activityId, this.pickActivityName(s));
      }
    }
    return Array.from(map.entries()).map(([id, label]) => ({ id, label }));
  });

  sessionsForDay(day: DayOfWeekKey): ScheduleDto[] {
    const actId = this.selectedActivityId();
    return this.sessions().filter(
      (s) => s.dayOfWeek === day && (actId === null || s.activityId === actId),
    );
  }

  pickActivityName(s: ScheduleDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? s.activityNameAr : lang === 'en' ? s.activityNameEn : s.activityNameFr;
  }

  formatTime(raw: string): string {
    return raw.length >= 5 ? raw.slice(0, 5) : raw;
  }
}
