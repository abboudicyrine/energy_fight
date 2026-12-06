import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideSave, LucideUpload } from '@lucide/angular';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-settings-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucideSave, LucideUpload],
  template: `
    <div class="space-y-6 max-w-4xl">
      <div>
        <h1 class="font-display text-3xl font-black uppercase text-white">Paramètres du club</h1>
        <p class="text-sm text-zinc-400">Toute modification est immédiatement visible sur le site public sans recompilation.</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()" class="rounded-sm border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Nom du club *</label>
            <input formControlName="clubName" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Logo officiel</label>
            <div class="flex gap-2">
              <input formControlName="logoPath" placeholder="/uploads/logo/..." class="flex-1 rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-xs text-white" />
              <label class="inline-flex items-center rounded-sm border border-white/15 bg-white/5 px-3 py-2 cursor-pointer hover:border-[#E50914]">
                <svg lucideUpload [size]="14"></svg>
                <input type="file" accept="image/jpeg,image/png,image/webp" (change)="onUploadLogo($event)" class="hidden" />
              </label>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Adresse</label>
            <input formControlName="address" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">E-mail destinataire (notifications SMTP)</label>
            <input type="email" formControlName="contactEmail" placeholder="contact@..." class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-sm text-white" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Téléphone</label>
            <input formControlName="phone" placeholder="+216 XX XXX XXX" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">WhatsApp (format international)</label>
            <input formControlName="whatsapp" placeholder="216XXXXXXXX" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-sm text-white" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Instagram</label>
            <input formControlName="instagramUrl" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-xs text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Facebook</label>
            <input formControlName="facebookUrl" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-xs text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Lien Google Maps</label>
            <input formControlName="googleMapsUrl" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2.5 text-xs text-white" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Horaires d'ouverture</label>
          <textarea rows="2" formControlName="openingHours" placeholder="Lun - Sam : 07h00 - 22h00" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea>
        </div>

        <!-- Multilingual Presentation & Slogan Tabs -->
        <div class="space-y-4 pt-4 border-t border-white/10">
          <div class="flex gap-2">
            @for (tab of ['fr', 'ar', 'en']; track tab) {
              <button type="button" (click)="langTab.set($any(tab))" class="px-3 py-1.5 rounded-sm text-xs font-bold uppercase border cursor-pointer" [class.bg-[#E50914]]="langTab() === tab" [class.border-[#E50914]]="langTab() === tab" [class.text-white]="langTab() === tab" [class.border-white/10]="langTab() !== tab" [class.text-zinc-400]="langTab() !== tab">{{ tab }}</button>
            }
          </div>

          @if (langTab() === 'fr') {
            <div class="space-y-3">
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Slogan (FR)</label><input formControlName="sloganFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Présentation (FR)</label><textarea rows="3" formControlName="presentationFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
            </div>
          }
          @if (langTab() === 'ar') {
            <div class="space-y-3" dir="rtl">
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">الشعار (AR)</label><input formControlName="sloganAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">التقديم (AR)</label><textarea rows="3" formControlName="presentationAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
            </div>
          }
          @if (langTab() === 'en') {
            <div class="space-y-3">
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Slogan (EN)</label><input formControlName="sloganEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Presentation (EN)</label><textarea rows="3" formControlName="presentationEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
            </div>
          }
        </div>

        <div class="flex justify-end pt-4 border-t border-white/10">
          <button type="submit" [disabled]="saving()" class="ef-btn-primary !text-xs cursor-pointer">
            <svg lucideSave [size]="15"></svg>
            <span>Enregistrer les paramètres</span>
          </button>
        </div>
      </form>
    </div>
  `,
})
export class AdminSettingsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');
  readonly saving = signal(false);

  readonly form = this.fb.nonNullable.group({
    clubName: ['', Validators.required],
    logoPath: [''],
    address: [''],
    phone: [''],
    whatsapp: [''],
    contactEmail: ['', Validators.email],
    instagramUrl: [''],
    facebookUrl: [''],
    googleMapsUrl: [''],
    openingHours: [''],
    presentationFr: [''],
    presentationAr: [''],
    presentationEn: [''],
    sloganFr: [''],
    sloganAr: [''],
    sloganEn: [''],
  });

  ngOnInit(): void {
    this.api.getSettings().subscribe((s) => {
      this.form.patchValue({
        clubName: s.clubName ?? '',
        logoPath: s.logoPath ?? '',
        address: s.address ?? '',
        phone: s.phone ?? '',
        whatsapp: s.whatsapp ?? '',
        contactEmail: s.contactEmail ?? '',
        instagramUrl: s.instagramUrl ?? '',
        facebookUrl: s.facebookUrl ?? '',
        googleMapsUrl: s.googleMapsUrl ?? '',
        openingHours: s.openingHours ?? '',
        presentationFr: s.presentationFr ?? '',
        presentationAr: s.presentationAr ?? '',
        presentationEn: s.presentationEn ?? '',
        sloganFr: s.sloganFr ?? '',
        sloganAr: s.sloganAr ?? '',
        sloganEn: s.sloganEn ?? '',
      });
    });
  }

  onUploadLogo(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.api.uploadMedia(file, 'logo').subscribe({
      next: (res) => { this.form.controls.logoPath.setValue(res.path); this.toast.show('Logo téléversé.'); },
      error: () => this.toast.show('Image logo invalide.', 'error'),
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.toast.show('Vérifiez le nom du club et le format e-mail.', 'error');
      return;
    }
    this.saving.set(true);
    const v = this.form.getRawValue();
    const clean = (s: string) => (s.trim() ? s.trim() : null);
    this.api
      .updateSettings({
        clubName: v.clubName.trim(),
        logoPath: clean(v.logoPath),
        address: clean(v.address),
        phone: clean(v.phone),
        whatsapp: clean(v.whatsapp),
        contactEmail: clean(v.contactEmail),
        instagramUrl: clean(v.instagramUrl),
        facebookUrl: clean(v.facebookUrl),
        googleMapsUrl: clean(v.googleMapsUrl),
        openingHours: clean(v.openingHours),
        presentationFr: clean(v.presentationFr),
        presentationAr: clean(v.presentationAr),
        presentationEn: clean(v.presentationEn),
        sloganFr: clean(v.sloganFr),
        sloganAr: clean(v.sloganAr),
        sloganEn: clean(v.sloganEn),
      })
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.publicApi.reloadAll();
          this.toast.show('Paramètres enregistrés et appliqués au site public.');
        },
        error: () => {
          this.saving.set(false);
          this.toast.show('Erreur lors de la sauvegarde.', 'error');
        },
      });
  }
}
