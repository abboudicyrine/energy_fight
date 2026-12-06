import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { FaqSectionComponent } from '../../features/faq/faq-section.component';
import { ScheduleSectionComponent } from '../../features/schedule/schedule-section.component';

@Component({
  selector: 'ef-schedule-page',
  standalone: true,
  imports: [ScheduleSectionComponent, FaqSectionComponent],
  template: `
    <div class="pt-20">
      <ef-schedule-section />
      <ef-faq-section />
    </div>
  `,
})
export class SchedulePage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.schedule')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/planning',
    });
  }
}
