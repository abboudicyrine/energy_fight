import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideAlertCircle,
  LucideArrowLeft,
  LucideArrowRight,
  LucideCheckCircle2,
  LucideInfo,
  LucideLoader2,
} from '@lucide/angular';
import { ActivityDto, MembershipPlanDto } from '../../core/models/api.models';
import { I18nService } from '../../core/services/i18n.service';
import { PublicApiService } from '../../core/services/public-api.service';
import { SeoService } from '../../core/services/seo.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'ef-registration-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    SectionHeaderComponent,
    LucideCheckCircle2,
    LucideAlertCircle,
    LucideArrowLeft,
    LucideArrowRight,
    LucideInfo,
    LucideLoader2,
  ],
  template: `
    <section class="pt-32 pb-24 bg-[#09090B] min-h-[85vh]">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <a
          routerLink="/"
          class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
        >
          <svg lucideArrowLeft [size]="15" class="rtl:rotate-180"></svg>
          <span>{{ i18n.t('legal.backHome') }}</span>
        </a>

        <ef-section-header
          [eyebrow]="i18n.t('registration.eyebrow')"
          [title]="i18n.t('registration.title')"
          [subtitle]="i18n.t('registration.subtitle')"
        />

        <div class="flex items-start gap-3 rounded-sm border border-white/10 bg-[#141418] p-4 text-xs sm:text-sm text-zinc-300">
          <svg lucideInfo [size]="18" class="text-[#E50914] shrink-0 mt-0.5"></svg>
          <p>{{ i18n.t('registration.disclaimer') }}</p>
        </div>

        <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 lg:p-10 shadow-2xl">
          @if (confirmationId(); as refId) {
            <div role="status" class="space-y-5 text-center py-6">
              <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                <svg lucideCheckCircle2 [size]="30"></svg>
              </div>
              <h2 class="font-display text-3xl font-black uppercase text-white">
                {{ i18n.t('registration.successTitle') }}
              </h2>
              <p class="text-sm sm:text-base text-zinc-300 max-w-md mx-auto">
                {{ i18n.t('registration.successDesc') }}
              </p>
              <p class="inline-block rounded-sm border border-white/15 bg-black/50 px-4 py-2 text-xs font-mono text-zinc-300">
                {{ i18n.t('registration.referenceLabel') }}: #EF-REG-{{ refId }}
              </p>
              <div class="pt-4">
                <a routerLink="/" class="ef-btn-secondary text-xs">
                  {{ i18n.t('legal.backHome') }}
                </a>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-5">
              <!-- Honeypot anti-spam field -->
              <div class="hidden" aria-hidden="true">
                <input type="text" formControlName="website" tabindex="-1" autocomplete="off" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="space-y-2">
                  <label for="reg-name" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('contact.fields.fullName') }} *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    formControlName="fullName"
                    [placeholder]="i18n.t('contact.fields.fullNamePlaceholder')"
                    class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
                    [class.border-[#E50914]]="isInvalid('fullName')"
                    [class.border-white/12]="!isInvalid('fullName')"
                  />
                  @if (isInvalid('fullName')) {
                    <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('contact.validation.nameRequired') }}</p>
                  }
                </div>

                <div class="space-y-2">
                  <label for="reg-phone" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('contact.fields.phone') }} *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    formControlName="phone"
                    [placeholder]="i18n.t('contact.fields.phonePlaceholder')"
                    class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
                    [class.border-[#E50914]]="isInvalid('phone')"
                    [class.border-white/12]="!isInvalid('phone')"
                  />
                  @if (isInvalid('phone')) {
                    <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('contact.validation.phoneRequired') }}</p>
                  }
                </div>
              </div>

              <div class="space-y-2">
                <label for="reg-email" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                  {{ i18n.t('api.emailOptional') }}
                </label>
                <input
                  id="reg-email"
                  type="email"
                  formControlName="email"
                  [placeholder]="i18n.t('api.emailPlaceholder')"
                  class="w-full rounded-sm border bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
                  [class.border-[#E50914]]="isInvalid('email')"
                  [class.border-white/12]="!isInvalid('email')"
                />
                @if (isInvalid('email')) {
                  <p class="text-xs text-[#ff4d55]" role="alert">{{ i18n.t('api.emailInvalid') }}</p>
                }
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="space-y-2">
                  <label for="reg-activity" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('registration.activityOptional') }}
                  </label>
                  <select
                    id="reg-activity"
                    formControlName="activityId"
                    class="w-full rounded-sm border border-white/12 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
                  >
                    <option value="">{{ i18n.t('registration.noneSelected') }}</option>
                    @for (act of publicApi.activities(); track act.id) {
                      <option [value]="act.id">{{ pickActivityName(act) }}</option>
                    }
                  </select>
                </div>

                <div class="space-y-2">
                  <label for="reg-plan" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {{ i18n.t('registration.planOptional') }}
                  </label>
                  <select
                    id="reg-plan"
                    formControlName="membershipPlanId"
                    class="w-full rounded-sm border border-white/12 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
                  >
                    <option value="">{{ i18n.t('registration.noneSelected') }}</option>
                    @for (plan of publicApi.memberships(); track plan.id) {
                      <option [value]="plan.id">{{ pickPlanLabel(plan) }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="space-y-2">
                <label for="reg-message" class="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                  {{ i18n.t('registration.messageOptional') }}
                </label>
                <textarea
                  id="reg-message"
                  rows="4"
                  formControlName="message"
                  [placeholder]="i18n.t('contact.fields.messagePlaceholder')"
                  class="w-full rounded-sm border border-white/12 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
                ></textarea>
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

              @if (serverError()) {
                <div
                  role="alert"
                  class="flex items-start gap-2.5 rounded-sm border border-[#E50914]/50 bg-[#E50914]/12 p-4 text-xs sm:text-sm text-red-200"
                >
                  <svg lucideAlertCircle [size]="18" class="text-[#E50914] shrink-0 mt-0.5"></svg>
                  <p>{{ serverError() }}</p>
                </div>
              }

              <button
                type="submit"
                [disabled]="submitting()"
                class="ef-btn-primary w-full text-xs sm:text-sm cursor-pointer disabled:opacity-60 ef-glow-red"
              >
                @if (submitting()) {
                  <svg lucideLoader2 [size]="18" class="animate-spin"></svg>
                  <span>{{ i18n.t('api.submitting') }}</span>
                } @else {
                  <span>{{ i18n.t('registration.submit') }}</span>
                  <svg lucideArrowRight [size]="16" class="rtl:rotate-180"></svg>
                }
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class RegistrationPage implements OnInit {
  readonly i18n = inject(I18nService);
  readonly publicApi = inject(PublicApiService);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly serverError = signal<string | null>(null);
  readonly confirmationId = signal<number | null>(null);

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+0-9\s\-().]{6,25}$/)]],
    email: ['', [Validators.email, Validators.maxLength(190)]],
    activityId: [''],
    membershipPlanId: [''],
    message: ['', [Validators.maxLength(2000)]],
    consent: [false, [Validators.requiredTrue]],
    website: [''],
  });

  ngOnInit(): void {
    this.publicApi.ensureLoaded();
    this.seo.updatePageMeta({
      title: `${this.i18n.t('common.joinClub')} — ENERGY FIGHT | El Mourouj 6`,
      path: '/rejoindre',
    });

    const plan = this.route.snapshot.queryParamMap.get('plan');
    const act = this.route.snapshot.queryParamMap.get('activityId');
    if (plan) this.form.controls.membershipPlanId.setValue(plan);
    if (act) this.form.controls.activityId.setValue(act);
  }

  pickActivityName(a: ActivityDto): string {
    const lang = this.i18n.lang();
    return lang === 'ar' ? a.nameAr : lang === 'en' ? a.nameEn : a.nameFr;
  }

  pickPlanLabel(p: MembershipPlanDto): string {
    const lang = this.i18n.lang();
    const name = lang === 'ar' ? p.nameAr : lang === 'en' ? p.nameEn : p.nameFr;
    return `${name} — ${p.price} ${p.currency}`;
  }

  isInvalid(ctrlName: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[ctrlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.serverError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.submitting.set(true);

    this.publicApi
      .submitRegistration({
        fullName: raw.fullName.trim(),
        phone: raw.phone.trim(),
        email: raw.email.trim() || null,
        activityId: raw.activityId ? Number(raw.activityId) : null,
        membershipPlanId: raw.membershipPlanId ? Number(raw.membershipPlanId) : null,
        message: raw.message.trim() || null,
        consent: raw.consent,
        lang: this.i18n.lang(),
        website: raw.website,
      })
      .subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.confirmationId.set(res.id);
        },
        error: () => {
          this.submitting.set(false);
          this.serverError.set(this.i18n.t('api.submitError'));
        },
      });
  }
}
