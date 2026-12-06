import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  LucideAlertCircle,
  LucideArrowUpRight,
  LucideCheckCircle2,
  LucideClock,
  LucideLoader2,
  LucideMapPin,
  LucideNavigation,
  LucidePhone,
  LucideSend,
} from '@lucide/angular';
import { GYM_CONFIG } from '../../config/gym.config';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'ef-contact-section',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    SectionHeaderComponent,
    RevealDirective,
    LucideMapPin,
    LucidePhone,
    LucideClock,
    SocialIconComponent,
    LucideNavigation,
    LucideSend,
    LucideCheckCircle2,
    LucideAlertCircle,
    LucideLoader2,
    LucideArrowUpRight,
  ],
  template: `
    <section id="contact" class="relative py-20 sm:py-28 bg-[#09090B] border-t border-white/6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-14" efReveal>
          <ef-section-header
            [eyebrow]="i18n.t('contact.eyebrow')"
            [title]="i18n.t('contact.title')"
            [subtitle]="i18n.t('contact.subtitle')"
          />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <!-- Left Column: Live Club Settings + Map -->
          <div class="lg:col-span-5 space-y-6" efReveal>
            <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6">
              <h3 class="font-display text-2xl font-black uppercase text-white">
                {{ i18n.t('contact.infoTitle') }}
              </h3>

              <div class="space-y-5 text-sm">
                <div class="flex items-start gap-3.5">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#E50914]/15 border border-[#E50914]/35 text-[#E50914]">
                    <svg lucideMapPin [size]="18"></svg>
                  </span>
                  <div>
                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                      {{ i18n.t('contact.addressLabel') }}
                    </p>
                    <p class="text-white font-semibold mt-0.5">{{ clubName() }}</p>
                    <p class="text-zinc-300">{{ displayAddress() }}</p>
                  </div>
                </div>

                <div class="flex items-start gap-3.5">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#E50914]/15 border border-[#E50914]/35 text-[#E50914]">
                    <svg lucidePhone [size]="18"></svg>
                  </span>
                  <div>
                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                      {{ i18n.t('contact.phoneLabel') }}
                    </p>
                    @if (phone(); as phoneNum) {
                      <a [href]="'tel:' + phoneNum" class="text-white font-semibold hover:text-[#E50914] transition-colors mt-0.5 inline-block" dir="ltr">
                        {{ phoneNum }}
                      </a>
                    } @else {
                      <p class="text-zinc-400 mt-0.5">{{ i18n.t('contact.phonePending') }}</p>
                    }
                  </div>
                </div>

                <div class="flex items-start gap-3.5">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#E50914]/15 border border-[#E50914]/35 text-[#E50914]">
                    <svg lucideClock [size]="18"></svg>
                  </span>
                  <div>
                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                      {{ i18n.t('contact.hoursLabel') }}
                    </p>
                    @if (openingHours(); as hours) {
                      <p class="text-zinc-200 mt-0.5 whitespace-pre-line">{{ hours }}</p>
                    } @else {
                      <p class="text-zinc-400 mt-0.5">{{ i18n.t('contact.hoursPending') }}</p>
                    }
                  </div>
                </div>

                <div class="flex items-start gap-3.5">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#E50914]/15 border border-[#E50914]/35 text-[#E50914]">
                    <ef-social-icon name="instagram" [size]="18" />
                  </span>
                  <div>
                    <p class="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                      {{ i18n.t('contact.socialsLabel') }}
                    </p>
                    <div class="flex flex-wrap items-center gap-3 mt-1.5">
                      <a
                        [href]="instagramUrl()"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#E50914] transition-colors"
                      >
                        <span>{{ config.socials.instagramHandle }}</span>
                        <svg lucideArrowUpRight [size]="14" class="rtl:-scale-x-100"></svg>
                      </a>
                      @if (facebookUrl(); as fb) {
                        <a [href]="fb" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors">
                          <ef-social-icon name="facebook" [size]="15" />
                          <span>Facebook</span>
                        </a>
                      }
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <a [href]="mapsDirectUrl()" target="_blank" rel="noopener noreferrer" class="ef-btn-secondary !text-xs flex-1">
                  <svg lucideNavigation [size]="15"></svg>
                  <span>{{ i18n.t('common.getDirections') }}</span>
                </a>

                @if (phone(); as phoneNum) {
                  <a [href]="'tel:' + phoneNum" class="ef-btn-primary !text-xs flex-1">
                    <svg lucidePhone [size]="15"></svg>
                    <span>{{ i18n.t('common.callNow') }}</span>
                  </a>
                }
              </div>
            </div>

            <div class="rounded-sm border border-white/10 bg-[#121216] overflow-hidden">
              <div class="aspect-[16/10] w-full bg-[#18181B]">
                <iframe
                  [src]="mapEmbedUrl"
                  [title]="i18n.t('contact.mapTitle')"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-full h-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                ></iframe>
              </div>
              <p class="px-4 py-2.5 text-[11px] text-zinc-400 border-t border-white/8">
                {{ i18n.t('contact.mapNote') }}
              </p>
            </div>
          </div>

          <!-- Right Column: Live Backend Contact Form -->
          <div class="lg:col-span-7" efReveal [efRevealDelay]="120">
            <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 lg:p-10 h-full">
              <div class="space-y-2 mb-8">
                <h3 class="font-display text-3xl font-black uppercase text-white">
                  {{ i18n.t('contact.formTitle') }}
                </h3>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {{ i18n.t('contactLive.formSubtitle') }}
                </p>
              </div>

              <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-5">
                <!-- Anti-spam honeypot -->
                <div class="hidden" aria-hidden="true">
                  <input type="text" formControlName="website" tabindex="-1" autocomplete="off" />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div class="space-y-2">
                    <label for="ef-fullName" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                      {{ i18n.t('contact.fields.fullName') }} *
                    </label>
                    <input
                      id="ef-fullName"
                      type="text"
                      formControlName="fullName"
                      [placeholder]="i18n.t('contact.fields.fullNamePlaceholder')"
                      autocomplete="name"
                      class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none transition-colors"
                      [class.border-[#E50914]]="isInvalid('fullName')"
                      [class.border-white/12]="!isInvalid('fullName')"
                    />
                    @if (isInvalid('fullName')) {
                      <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('contact.validation.nameRequired') }}</p>
                    }
                  </div>

                  <div class="space-y-2">
                    <label for="ef-phone" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                      {{ i18n.t('contact.fields.phone') }} *
                    </label>
                    <input
                      id="ef-phone"
                      type="tel"
                      formControlName="phone"
                      [placeholder]="i18n.t('contact.fields.phonePlaceholder')"
                      autocomplete="tel"
                      class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none transition-colors"
                      [class.border-[#E50914]]="isInvalid('phone')"
                      [class.border-white/12]="!isInvalid('phone')"
                    />
                    @if (isInvalid('phone')) {
                      <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('contact.validation.phoneRequired') }}</p>
                    }
                  </div>
                </div>

                <div class="space-y-2">
                  <label for="ef-email" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('api.emailOptional') }}
                  </label>
                  <input
                    id="ef-email"
                    type="email"
                    formControlName="email"
                    [placeholder]="i18n.t('api.emailPlaceholder')"
                    autocomplete="email"
                    class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none transition-colors"
                    [class.border-[#E50914]]="isInvalid('email')"
                    [class.border-white/12]="!isInvalid('email')"
                  />
                  @if (isInvalid('email')) {
                    <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('api.emailInvalid') }}</p>
                  }
                </div>

                <div class="space-y-2">
                  <label for="ef-message" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('contact.fields.message') }} *
                  </label>
                  <textarea
                    id="ef-message"
                    rows="5"
                    formControlName="message"
                    [placeholder]="i18n.t('contact.fields.messagePlaceholder')"
                    class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none transition-colors resize-y"
                    [class.border-[#E50914]]="isInvalid('message')"
                    [class.border-white/12]="!isInvalid('message')"
                  ></textarea>
                  @if (isInvalid('message')) {
                    <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('contact.validation.messageRequired') }}</p>
                  }
                </div>

                <div class="space-y-1.5">
                  <label class="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-zinc-300">
                    <input
                      type="checkbox"
                      formControlName="consent"
                      class="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#09090B] accent-[#E50914]"
                    />
                    <span>{{ i18n.t('api.consentLabel') }} *</span>
                  </label>
                  @if (isInvalid('consent')) {
                    <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('api.consentRequired') }}</p>
                  }
                </div>

                @if (errorMsg()) {
                  <div role="alert" class="flex items-start gap-2.5 rounded-sm border border-[#E50914]/50 bg-[#E50914]/12 p-4 text-sm text-red-200">
                    <svg lucideAlertCircle [size]="18" class="text-[#E50914] shrink-0 mt-0.5"></svg>
                    <p>{{ errorMsg() }}</p>
                  </div>
                }

                @if (sentId(); as msgId) {
                  <div role="status" class="flex items-start gap-2.5 rounded-sm border border-emerald-500/40 bg-emerald-950/35 p-4 text-sm text-emerald-200">
                    <svg lucideCheckCircle2 [size]="18" class="text-emerald-400 shrink-0 mt-0.5"></svg>
                    <div>
                      <p class="font-semibold">{{ i18n.t('contactLive.successTitle') }} (#EF-MSG-{{ msgId }})</p>
                      <p class="text-xs text-emerald-300/90 mt-0.5">{{ i18n.t('contactLive.successDesc') }}</p>
                    </div>
                  </div>
                }

                <div class="pt-2">
                  <button
                    type="submit"
                    [disabled]="submitting()"
                    class="ef-btn-primary text-xs sm:text-sm w-full cursor-pointer disabled:opacity-60 ef-glow-red"
                  >
                    @if (submitting()) {
                      <svg lucideLoader2 [size]="18" class="animate-spin"></svg>
                      <span>{{ i18n.t('api.submitting') }}</span>
                    } @else {
                      <svg lucideSend [size]="17"></svg>
                      <span>{{ i18n.t('contactLive.submit') }}</span>
                    }
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  readonly i18n = inject(I18nService);
  private readonly publicApi = inject(PublicApiService);
  private readonly fb = inject(FormBuilder);
  private readonly sanitizer = inject(DomSanitizer);

  readonly config = GYM_CONFIG;
  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly sentId = signal<number | null>(null);

  readonly clubName = computed(() => this.publicApi.settings()?.clubName || this.config.brand.name);
  readonly displayAddress = computed(
    () => this.publicApi.settings()?.address || this.i18n.pick(this.config.location.displayLocation),
  );
  readonly phone = computed(() => this.publicApi.settings()?.phone || null);
  readonly openingHours = computed(() => this.publicApi.settings()?.openingHours || null);
  readonly instagramUrl = computed(
    () => this.publicApi.settings()?.instagramUrl || this.config.socials.instagramUrl,
  );
  readonly facebookUrl = computed(() => this.publicApi.settings()?.facebookUrl || null);
  readonly mapsDirectUrl = computed(
    () => this.publicApi.settings()?.googleMapsUrl || this.config.location.mapsDirectUrl,
  );

  readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://maps.google.com/maps?q=${encodeURIComponent(this.config.location.mapsQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
  );

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+0-9\s\-().]{6,25}$/)]],
    email: ['', [Validators.email, Validators.maxLength(190)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2500)]],
    consent: [false, [Validators.requiredTrue]],
    website: [''],
  });

  isInvalid(controlName: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.errorMsg.set(null);
    this.sentId.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.submitting.set(true);

    this.publicApi
      .submitContact({
        fullName: raw.fullName.trim(),
        phone: raw.phone.trim(),
        email: raw.email.trim() || null,
        message: raw.message.trim(),
        consent: raw.consent,
        lang: this.i18n.lang(),
        website: raw.website,
      })
      .subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.sentId.set(res.id);
          this.submitted.set(false);
          this.form.reset({ fullName: '', phone: '', email: '', message: '', consent: false, website: '' });
        },
        error: () => {
          this.submitting.set(false);
          this.errorMsg.set(this.i18n.t('api.submitError'));
        },
      });
  }
}
