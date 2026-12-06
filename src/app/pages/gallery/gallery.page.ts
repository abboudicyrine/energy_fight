import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { GallerySectionComponent } from '../../features/gallery/gallery-section.component';
import { NewsSectionComponent } from '../../features/news/news-section.component';

@Component({
  selector: 'ef-gallery-page',
  standalone: true,
  imports: [GallerySectionComponent, NewsSectionComponent],
  template: `
    <div class="pt-20">
      <ef-gallery-section [compact]="false" />
      <ef-news-section />
    </div>
  `,
})
export class GalleryPage implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updatePageMeta({
      title: `${this.i18n.t('nav.gallery')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/galerie',
    });
  }
}
