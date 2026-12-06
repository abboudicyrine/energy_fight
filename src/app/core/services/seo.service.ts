import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { GYM_CONFIG } from '../../config/gym.config';
import { I18nService } from './i18n.service';

export interface PageSeoMeta {
  title?: string;
  description?: string;
  path?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly i18n = inject(I18nService);

  updatePageMeta(page?: PageSeoMeta): void {
    const pageTitle = page?.title || this.i18n.t('meta.title');
    const description = page?.description || this.i18n.t('meta.description');
    const path = page?.path ?? '/';
    const canonicalUrl = `${GYM_CONFIG.brand.siteUrl.replace(/\/$/, '')}${path === '/' ? '' : path}`;

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    this.updateCanonical(canonicalUrl);
    this.injectStructuredData();
  }

  private updateCanonical(url: string): void {
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private injectStructuredData(): void {
    const scriptId = 'ef-schema-jsonld';
    let script = this.doc.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }

    const sameAs: string[] = [GYM_CONFIG.socials.instagramUrl];
    if (GYM_CONFIG.socials.facebookUrl) sameAs.push(GYM_CONFIG.socials.facebookUrl);

    const address: Record<string, string> = {
      '@type': 'PostalAddress',
      addressLocality: GYM_CONFIG.location.locality,
      addressRegion: GYM_CONFIG.location.region,
      addressCountry: GYM_CONFIG.location.countryCode,
    };
    if (GYM_CONFIG.location.streetAddress) {
      address['streetAddress'] = GYM_CONFIG.location.streetAddress;
    }

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'ExerciseGym',
      name: GYM_CONFIG.brand.name,
      url: GYM_CONFIG.brand.siteUrl,
      description: this.i18n.t('meta.description'),
      address,
      sameAs,
    };

    if (GYM_CONFIG.contact.phoneHref) {
      schema['telephone'] = GYM_CONFIG.contact.phoneDisplay;
    }

    script.textContent = JSON.stringify(schema);
  }
}
