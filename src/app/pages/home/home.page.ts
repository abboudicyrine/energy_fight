import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { AboutSectionComponent } from '../../features/about/about-section.component';
import { ActivitiesSectionComponent } from '../../features/activities/activities-section.component';
import { CoachesSectionComponent } from '../../features/coaches/coaches-section.component';
import { ContactSectionComponent } from '../../features/contact/contact-section.component';
import { EquipmentSectionComponent } from '../../features/equipment/equipment-section.component';
import { FaqSectionComponent } from '../../features/faq/faq-section.component';
import { GallerySectionComponent } from '../../features/gallery/gallery-section.component';
import { HeroSectionComponent } from '../../features/hero/hero-section.component';
import { NewsSectionComponent } from '../../features/news/news-section.component';
import { PricingSectionComponent } from '../../features/pricing/pricing-section.component';
import { ProgramsSectionComponent } from '../../features/programs/programs-section.component';
import { ScheduleSectionComponent } from '../../features/schedule/schedule-section.component';
import { TestimonialsSectionComponent } from '../../features/testimonials/testimonials-section.component';
import { WhyUsSectionComponent } from '../../features/why-us/why-us-section.component';

@Component({
  selector: 'ef-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    ActivitiesSectionComponent,
    EquipmentSectionComponent,
    ProgramsSectionComponent,
    WhyUsSectionComponent,
    ScheduleSectionComponent,
    CoachesSectionComponent,
    PricingSectionComponent,
    GallerySectionComponent,
    NewsSectionComponent,
    TestimonialsSectionComponent,
    FaqSectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <ef-hero-section />
    <ef-about-section />
    <ef-activities-section />
    <ef-equipment-section />
    <ef-programs-section />
    <ef-why-us-section />
    <ef-schedule-section />
    <ef-coaches-section />
    <ef-pricing-section />
    <ef-gallery-section [compact]="true" />
    <ef-news-section />
    <ef-testimonials-section />
    <ef-faq-section />
    <ef-contact-section />
  `,
})
export class HomePage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updatePageMeta({ path: '/' });
  }
}
