import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { FaqSectionComponent } from '../../features/faq/faq-section.component';
import { PricingSectionComponent } from '../../features/pricing/pricing-section.component';

@Component({
  selector: 'ef-pricing-page',
  standalone: true,
  imports: [PricingSectionComponent, FaqSectionComponent],
  template: `
    <div class="pt-20">
      <ef-pricing-section />
      <ef-faq-section />
    </div>
  `,
})
export class PricingPage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.pricing')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/abonnements',
    });
  }
}
