import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { AboutSectionComponent } from '../../features/about/about-section.component';
import { CoachesSectionComponent } from '../../features/coaches/coaches-section.component';
import { EquipmentSectionComponent } from '../../features/equipment/equipment-section.component';
import { WhyUsSectionComponent } from '../../features/why-us/why-us-section.component';

@Component({
  selector: 'ef-about-page',
  standalone: true,
  imports: [AboutSectionComponent, EquipmentSectionComponent, WhyUsSectionComponent, CoachesSectionComponent],
  template: `
    <div class="pt-20">
      <ef-about-section />
      <ef-equipment-section />
      <ef-why-us-section />
      <ef-coaches-section />
    </div>
  `,
})
export class AboutPage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.about')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/a-propos',
    });
  }
}
