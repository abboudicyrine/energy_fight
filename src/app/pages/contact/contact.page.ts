import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { ContactSectionComponent } from '../../features/contact/contact-section.component';
import { FaqSectionComponent } from '../../features/faq/faq-section.component';

@Component({
  selector: 'ef-contact-page',
  standalone: true,
  imports: [ContactSectionComponent, FaqSectionComponent],
  template: `
    <div class="pt-20">
      <ef-contact-section />
      <ef-faq-section />
    </div>
  `,
})
export class ContactPage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.contact')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/contact',
    });
  }
}
