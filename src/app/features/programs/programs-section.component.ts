import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideArrowRight, LucideCheck } from '@lucide/angular';
import { GYM_CONFIG, ProgramConfig } from '../../config/gym.config';
import { I18nService } from '../../core/services/i18n.service';
import { ResponsiveMediaComponent } from '../../shared/components/responsive-media/responsive-media.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-programs-section',
  standalone: true,
  imports: [SectionHeaderComponent, ResponsiveMediaComponent, RevealDirective, LucideCheck, LucideArrowRight],
  template: `
    <section id="programmes" class="relative py-20 sm:py-28 bg-[#0D0D10] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-14" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('programs.eyebrow')"
            [title]="i18n.t('programs.title')"
            [subtitle]="i18n.t('programs.subtitle')"
            align="center"
          />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          @for (program of programs; track program.id; let idx = $index) {
            <article
              efReveal
              [efRevealDelay]="idx * 90"
              class="group relative flex flex-col justify-between min-h-[29rem] rounded-sm border border-white/10 overflow-hidden bg-[#121216] hover:border-[#E50914]/65 transition-all duration-300"
            >
              <!-- Background Image -->
              <div class="absolute inset-0 z-0">
                <ef-responsive-media
                  [mediaId]="program.mediaId"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  imgClass="group-hover:scale-105 opacity-45 group-hover:opacity-55"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/85 to-[#09090B]/35"></div>
              </div>

              <!-- Card Content -->
              <div class="relative z-10 p-6 sm:p-8 flex flex-1 flex-col justify-between gap-8">
                <div class="space-y-4">
                  <span
                    class="inline-block rounded-sm border border-[#E50914]/50 bg-[#E50914]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
                  >
                    {{ i18n.pick(program.badge) }}
                  </span>

                  <div>
                    <h3 class="font-display text-3xl font-black uppercase text-white leading-tight">
                      {{ i18n.pick(program.title) }}
                    </h3>
                    <p class="text-xs font-semibold uppercase tracking-[0.16em] text-[#E50914] mt-1.5">
                      {{ i18n.pick(program.goal) }}
                    </p>
                  </div>

                  <p class="text-sm text-zinc-300 leading-relaxed">
                    {{ i18n.pick(program.description) }}
                  </p>
                </div>

                <div class="space-y-6">
                  <ul class="space-y-2 border-t border-white/12 pt-5">
                    @for (focus of i18n.pickList(program.focusAreas); track focus) {
                      <li class="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-200">
                        <svg lucideCheck [size]="15" class="text-[#E50914] shrink-0"></svg>
                        <span>{{ focus }}</span>
                      </li>
                    }
                  </ul>

                  <button
                    type="button"
                    (click)="selectProgram(program)"
                    class="ef-btn-secondary w-full !text-xs group-hover:!border-[#E50914] group-hover:!bg-[#E50914] cursor-pointer"
                  >
                    <span>{{ i18n.t('programs.cta') }}</span>
                    <svg lucideArrowRight [size]="15" class="rtl:rotate-180"></svg>
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProgramsSectionComponent {
  readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  readonly programs = GYM_CONFIG.programs;

  selectProgram(program: ProgramConfig): void {
    const activityMap: Record<string, string> = {
      'prog-combat': 'boxe',
      'prog-strength': 'musculation',
      'prog-transform': 'fitness',
    };
    this.router.navigate(['/contact'], {
      queryParams: { activity: activityMap[program.id] ?? 'general' },
    });
  }
}
