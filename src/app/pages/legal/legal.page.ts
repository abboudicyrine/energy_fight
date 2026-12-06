import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'ef-legal-page',
  standalone: true,
  imports: [RouterLink, SectionHeaderComponent, LucideArrowLeft],
  template: `
    <section class="pt-32 pb-24 bg-[#09090B] min-h-[80vh]">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <a
          routerLink="/"
          class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
        >
          <svg lucideArrowLeft [size]="15" class="rtl:rotate-180"></svg>
          <span>{{ i18n.t('legal.backHome') }}</span>
        </a>

        <ef-section-header
          [eyebrow]="i18n.t('legal.eyebrow')"
          [title]="i18n.t('legal.title')"
        />

        <div class="space-y-6">
          <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-3">
            <h2 class="font-display text-2xl font-bold uppercase text-white">
              {{ i18n.t('legal.clubSectionTitle') }}
            </h2>
            <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {{ i18n.t('legal.clubSectionBody') }}
            </p>
          </div>

          <div class="rounded-sm border border-[#E50914]/35 bg-[#151113] p-6 sm:p-8 space-y-3">
            <h2 class="font-display text-2xl font-bold uppercase text-white">
              {{ i18n.t('legal.visualsSectionTitle') }}
            </h2>
            <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {{ i18n.t('legal.visualsSectionBody') }}
            </p>
          </div>

          <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-3">
            <h2 class="font-display text-2xl font-bold uppercase text-white">
              {{ i18n.t('legal.dataSectionTitle') }}
            </h2>
            <p class="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {{ i18n.t('legal.dataSectionBody') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class LegalPage implements OnInit {
  readonly i18n = inject(I18nService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('legal.title')} — ENERGY FIGHT`,
      path: '/mentions-legales',
    });
  }
}
