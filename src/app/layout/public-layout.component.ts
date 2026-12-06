import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { I18nService } from '../core/services/i18n.service';
import { PublicApiService } from '../core/services/public-api.service';
import { FloatingActionsComponent } from './floating-actions/floating-actions.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'ef-public-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, FloatingActionsComponent],
  template: `
    <a href="#main-content" class="ef-skip-link">
      {{ i18n.t('common.skipToContent') }}
    </a>

    <div class="min-h-screen flex flex-col bg-[#09090B] text-white">
      <ef-header />

      <main id="main-content" class="flex-1" tabindex="-1">
        <router-outlet />
      </main>

      <ef-footer />
      <ef-floating-actions />
    </div>
  `,
})
export class PublicLayoutComponent implements OnInit {
  readonly i18n = inject(I18nService);
  private readonly publicApi = inject(PublicApiService);

  ngOnInit(): void {
    this.publicApi.ensureLoaded();
  }
}
