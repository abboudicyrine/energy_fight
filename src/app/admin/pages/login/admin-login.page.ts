import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LucideAlertCircle, LucideArrowLeft, LucideLoader2, LucideLock } from '@lucide/angular';
import { AuthService } from '../../../core/services/auth.service';
import { BrandLogoComponent } from '../../../shared/components/brand-logo/brand-logo.component';

@Component({
  selector: 'ef-admin-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent, LucideLock, LucideAlertCircle, LucideLoader2, LucideArrowLeft],
  template: `
    <div class="min-h-screen bg-[#09090B] text-white flex flex-col items-center justify-center p-4">
      <div class="w-full max-w-md space-y-6">
        <div class="flex flex-col items-center gap-3 text-center">
          <ef-brand-logo size="lg" [showSublabel]="true" />
          <p class="text-xs uppercase tracking-[0.22em] text-zinc-400">Espace Administration</p>
        </div>

        <div class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 shadow-2xl space-y-6">
          <div class="flex items-center gap-2.5 border-b border-white/8 pb-4">
            <svg lucideLock [size]="18" class="text-[#E50914]"></svg>
            <h1 class="font-display text-2xl font-bold uppercase text-white">Connexion Administrateur</h1>
          </div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-4">
            <div class="space-y-1.5">
              <label for="admin-email" class="block text-xs font-bold uppercase tracking-wider text-zinc-300">
                Adresse e-mail
              </label>
              <input
                id="admin-email"
                type="email"
                formControlName="email"
                autocomplete="username"
                placeholder="admin@energyfight.local"
                class="w-full rounded-sm border border-white/12 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div class="space-y-1.5">
              <label for="admin-password" class="block text-xs font-bold uppercase tracking-wider text-zinc-300">
                Mot de passe
              </label>
              <input
                id="admin-password"
                type="password"
                formControlName="password"
                autocomplete="current-password"
                placeholder="••••••••••••"
                class="w-full rounded-sm border border-white/12 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
              />
            </div>

            @if (errorMsg()) {
              <div role="alert" class="flex items-start gap-2 rounded-sm border border-[#E50914]/50 bg-[#E50914]/12 p-3 text-xs text-red-200">
                <svg lucideAlertCircle [size]="16" class="text-[#E50914] shrink-0 mt-0.5"></svg>
                <span>{{ errorMsg() }}</span>
              </div>
            }

            <button
              type="submit"
              [disabled]="loading()"
              class="ef-btn-primary w-full text-xs cursor-pointer disabled:opacity-60"
            >
              @if (loading()) {
                <svg lucideLoader2 [size]="16" class="animate-spin"></svg>
                <span>Connexion...</span>
              } @else {
                <span>Se connecter</span>
              }
            </button>
          </form>
        </div>

        <div class="text-center">
          <a routerLink="/" class="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors">
            <svg lucideArrowLeft [size]="14"></svg>
            <span>Retour au site public</span>
          </a>
        </div>
      </div>
    </div>
  `,
})
export class AdminLoginPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async ngOnInit(): Promise<void> {
    if (await this.auth.ensureSessionChecked()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  onSubmit(): void {
    this.errorMsg.set(null);
    if (this.form.invalid) {
      this.errorMsg.set('Veuillez saisir une adresse e-mail et un mot de passe valides.');
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.auth.login(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        if (err.status === 429) {
          this.errorMsg.set('Trop de tentatives de connexion. Réessayez dans quelques minutes.');
        } else if (err.status === 401) {
          this.errorMsg.set('Identifiants invalides.');
        } else {
          this.errorMsg.set('Impossible de contacter le serveur d’authentification.');
        }
      },
    });
  }
}
