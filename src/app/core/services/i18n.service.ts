import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import frJson from '../../../../public/assets/i18n/fr.json';
import arJson from '../../../../public/assets/i18n/ar.json';
import enJson from '../../../../public/assets/i18n/en.json';
import { LocalizedText, SupportedLang } from '../../config/media.config';

type TranslationDict = Record<string, unknown>;

const DICTIONARIES: Record<SupportedLang, TranslationDict> = {
  fr: frJson as unknown as TranslationDict,
  ar: arJson as unknown as TranslationDict,
  en: enJson as unknown as TranslationDict,
};

const STORAGE_KEY = 'ef_preferred_lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);

  readonly supportedLanguages: readonly { code: SupportedLang; label: string; nativeName: string }[] = [
    { code: 'fr', label: 'FR', nativeName: 'Français' },
    { code: 'ar', label: 'AR', nativeName: 'العربية' },
    { code: 'en', label: 'EN', nativeName: 'English' },
  ];

  private readonly _lang = signal<SupportedLang>(this.detectInitialLang());
  readonly lang = this._lang.asReadonly();
  readonly isRtl = computed(() => this._lang() === 'ar');
  readonly dir = computed<'rtl' | 'ltr'>(() => (this.isRtl() ? 'rtl' : 'ltr'));

  constructor() {
    effect(() => {
      const current = this._lang();
      const direction = current === 'ar' ? 'rtl' : 'ltr';
      const htmlEl = this.doc.documentElement;
      htmlEl.setAttribute('lang', current);
      htmlEl.setAttribute('dir', direction);
    });
  }

  setLanguage(lang: SupportedLang): void {
    if (!DICTIONARIES[lang]) return;
    this._lang.set(lang);
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }

  t(key: string): string {
    const value = this.resolveKey(key, this._lang()) ?? this.resolveKey(key, 'fr');
    return typeof value === 'string' ? value : key;
  }

  tList<T = unknown>(key: string): T[] {
    const value = this.resolveKey(key, this._lang()) ?? this.resolveKey(key, 'fr');
    return Array.isArray(value) ? (value as T[]) : [];
  }

  pick(localized: LocalizedText): string {
    const current = this._lang();
    return localized[current] ?? localized.fr;
  }

  pickList(localized: { fr: string[]; ar: string[]; en: string[] }): string[] {
    const current = this._lang();
    return localized[current] ?? localized.fr;
  }

  private resolveKey(key: string, lang: SupportedLang): unknown {
    const parts = key.split('.');
    let node: unknown = DICTIONARIES[lang];
    for (const part of parts) {
      if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
        node = (node as Record<string, unknown>)[part];
      } else {
        return undefined;
      }
    }
    return node;
  }

  private detectInitialLang(): SupportedLang {
    try {
      const saved = globalThis.localStorage?.getItem(STORAGE_KEY) as SupportedLang | null;
      if (saved === 'fr' || saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Fallback to default French
    }
    return 'fr';
  }
}
