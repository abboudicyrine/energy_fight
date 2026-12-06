import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { ActivitiesSectionComponent } from '../../features/activities/activities-section.component';
import { ProgramsSectionComponent } from '../../features/programs/programs-section.component';

@Component({
  selector: 'ef-activities-page',
  standalone: true,
  imports: [ActivitiesSectionComponent, ProgramsSectionComponent],
  template: `
    <div class="pt-20">
      <ef-activities-section />
      <ef-programs-section />
    </div>
  `,
})
export class ActivitiesPage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.activities')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/activites',
    });
  }
}
