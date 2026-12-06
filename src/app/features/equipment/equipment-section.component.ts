import { Component, computed, inject, signal } from '@angular/core';
import { LucideCheck, LucideInfo } from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { hasTemporaryMedia } from '../../config/media.config';
import { I18nService } from '../../core/services/i18n.service';
import { ResponsiveMediaComponent } from '../../shared/components/responsive-media/responsive-media.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-equipment-section',
  standalone: true,
  imports: [SectionHeaderComponent, ResponsiveMediaComponent, RevealDirective, LucideCheck, LucideInfo],
  template: `
    <section id="equipements" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6 ef-grid-bg">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('equipment.eyebrow')"
            [title]="i18n.t('equipment.title')"
            [subtitle]="i18n.t('equipment.subtitle')"
          />

          @if (isDemoMedia) {
            <div class="inline-flex items-start gap-2 rounded-sm border border-white/10 bg-[#141418]/90 px-3.5 py-2.5 text-xs text-zinc-400 max-w-sm">
              <svg lucideInfo [size]="15" class="text-[#E50914] shrink-0 mt-0.5"></svg>
              <span>{{ i18n.t('equipment.illustrativeNote') }}</span>
            </div>
          }
        </div>

        <!-- Zone Selector Tabs -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10" role="tablist">
          @for (zone of zones; track zone.id; let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeZoneId() === zone.id"
              (click)="activeZoneId.set(zone.id)"
              class="text-start p-4 rounded-sm border transition-all cursor-pointer"
              [class.bg-[#18181B]]="activeZoneId() === zone.id"
              [class.border-[#E50914]]="activeZoneId() === zone.id"
              [class.bg-[#111114]/80]="activeZoneId() !== zone.id"
              [class.border-white/10]="activeZoneId() !== zone.id"
              [class.hover:border-white/25]="activeZoneId() !== zone.id"
            >
              <span class="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
                0{{ i + 1 }} · {{ i18n.pick(zone.subtitle) }}
              </span>
              <span class="block font-display text-lg sm:text-xl font-bold uppercase text-white mt-1">
                {{ i18n.pick(zone.title) }}
              </span>
            </button>
          }
        </div>

        <!-- Active Zone Spotlight -->
        @if (activeZone(); as zone) {
          <div
            class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-sm border border-white/10 bg-[#111115]/95 p-6 sm:p-8 lg:p-10 shadow-2xl"
          >
            <!-- Asymmetric Dual Photo Composition -->
            <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div class="sm:col-span-8 aspect-[4/3] rounded-sm overflow-hidden border border-white/10">
                <ef-responsive-media
                  [mediaId]="zone.mediaId"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  imgClass="hover:scale-105"
                />
              </div>
              <div class="sm:col-span-4 aspect-[4/3] sm:aspect-auto rounded-sm overflow-hidden border border-white/10">
                <ef-responsive-media
                  [mediaId]="zone.secondaryMediaId"
                  sizes="(max-width: 1024px) 100vw, 22vw"
                  imgClass="hover:scale-105"
                />
              </div>
            </div>

            <!-- Zone Specs -->
            <div class="lg:col-span-5 space-y-6">
              <div class="space-y-2">
                <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                  {{ i18n.pick(zone.subtitle) }}
                </span>
                <h3 class="font-display text-3xl sm:text-4xl font-black uppercase text-white">
                  {{ i18n.pick(zone.title) }}
                </h3>
              </div>

              <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {{ i18n.pick(zone.description) }}
              </p>

              <div class="space-y-3 pt-2 border-t border-white/10">
                <h4 class="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                  {{ i18n.t('equipment.equipmentHeading') }}
                </h4>
                <ul class="space-y-2.5">
                  @for (item of i18n.pickList(zone.equipmentList); track item) {
                    <li class="flex items-center gap-3 text-sm text-zinc-200">
                      <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#E50914]/15 text-[#E50914]">
                        <svg lucideCheck [size]="13"></svg>
                      </span>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class EquipmentSectionComponent {
  readonly i18n = inject(I18nService);
  readonly zones = GYM_CONFIG.equipmentZones;
  readonly isDemoMedia = hasTemporaryMedia();

  readonly activeZoneId = signal(this.zones[0]?.id ?? 'zone-strength');
  readonly activeZone = computed(
    () => this.zones.find((z) => z.id === this.activeZoneId()) ?? this.zones[0],
  );
}
