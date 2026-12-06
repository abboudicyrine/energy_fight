import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideUpload, LucideX } from '@lucide/angular';
import { CoachDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-coaches-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideUpload, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Coachs</h1>
          <p class="text-sm text-zinc-400">Ajoutez les véritables coachs Energy Fight (la section publique s'affiche dès qu'un coach actif existe).</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Nouveau coach</span>
        </button>
      </div>

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Coach</th>
              <th class="px-4 py-3 text-start">Spécialité (FR)</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (item of items(); track item.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3 font-semibold text-white">{{ item.fullName }}</td>
                <td class="px-4 py-3 text-zinc-300">{{ item.specialtyFr }}</td>
                <td class="px-4 py-3">
                  <span class="rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase" [class.bg-emerald-500/15]="item.active" [class.text-emerald-300]="item.active" [class.bg-zinc-700/40]="!item.active" [class.text-zinc-400]="!item.active">
                    {{ item.active ? 'Actif' : 'Masqué' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-end">
                  <div class="inline-flex gap-2">
                    <button type="button" (click)="openEdit(item)" class="p-2 rounded-sm border border-white/10 text-zinc-300 hover:text-white cursor-pointer"><svg lucidePencil [size]="14"></svg></button>
                    <button type="button" (click)="confirmDelete(item)" class="p-2 rounded-sm border border-white/10 text-zinc-400 hover:text-[#E50914] cursor-pointer"><svg lucideTrash2 [size]="14"></svg></button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="px-4 py-10 text-center text-zinc-500">Aucun coach enregistré.</td></tr>
            }
          </tbody>
        </table>
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-xl rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">{{ editingId() ? 'Modifier coach' : 'Nouveau coach' }}</h2>
              <button type="button" (click)="dialogOpen.set(false)" class="text-zinc-400 hover:text-white cursor-pointer"><svg lucideX [size]="18"></svg></button>
            </div>

            <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Nom complet *</label>
                <input formControlName="fullName" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
              </div>

              <div class="flex gap-2">
                @for (tab of ['fr', 'ar', 'en']; track tab) {
                  <button type="button" (click)="langTab.set($any(tab))" class="px-3 py-1 rounded-sm text-xs font-bold uppercase border cursor-pointer" [class.bg-[#E50914]]="langTab() === tab" [class.border-[#E50914]]="langTab() === tab" [class.text-white]="langTab() === tab" [class.border-white/10]="langTab() !== tab" [class.text-zinc-400]="langTab() !== tab">{{ tab }}</button>
                }
              </div>

              @if (langTab() === 'fr') {
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Spécialité (FR) *</label>
                  <input formControlName="specialtyFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
              }
              @if (langTab() === 'ar') {
                <div dir="rtl">
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">التخصص (AR) *</label>
                  <input formControlName="specialtyAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
              }
              @if (langTab() === 'en') {
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Specialty (EN) *</label>
                  <input formControlName="specialtyEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
              }

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Photo</label>
                  <div class="flex gap-2">
                    <input formControlName="photoPath" class="flex-1 rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-xs text-white" />
                    <label class="inline-flex items-center rounded-sm border border-white/15 bg-white/5 px-3 py-2 cursor-pointer hover:border-[#E50914]">
                      <svg lucideUpload [size]="14"></svg>
                      <input type="file" accept="image/jpeg,image/png,image/webp" (change)="onUpload($event)" class="hidden" />
                    </label>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Ordre</label>
                    <input type="number" min="0" formControlName="displayOrder" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                  </div>
                  <div class="flex items-end pb-2">
                    <label class="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                      <input type="checkbox" formControlName="active" class="accent-[#E50914]" />
                      <span>Actif</span>
                    </label>
                  </div>
                </div>
              </div>

              <div class="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button type="button" (click)="dialogOpen.set(false)" class="ef-btn-secondary !text-xs cursor-pointer">Annuler</button>
                <button type="submit" class="ef-btn-primary !text-xs cursor-pointer">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminCoachesPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<CoachDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');

  readonly form = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    specialtyFr: ['', Validators.required],
    specialtyAr: ['', Validators.required],
    specialtyEn: ['', Validators.required],
    photoPath: [''],
    active: [true],
    displayOrder: [0, Validators.min(0)],
  });

  ngOnInit(): void { this.load(); }
  load(): void { this.api.getCoaches().subscribe((d) => this.items.set(d)); }

  openCreate(): void {
    this.editingId.set(null);
    this.langTab.set('fr');
    this.form.reset({ fullName: '', specialtyFr: '', specialtyAr: '', specialtyEn: '', photoPath: '', active: true, displayOrder: this.items().length });
    this.dialogOpen.set(true);
  }

  openEdit(item: CoachDto): void {
    this.editingId.set(item.id);
    this.langTab.set('fr');
    this.form.reset({ fullName: item.fullName, specialtyFr: item.specialtyFr, specialtyAr: item.specialtyAr, specialtyEn: item.specialtyEn, photoPath: item.photoPath ?? '', active: item.active, displayOrder: item.displayOrder });
    this.dialogOpen.set(true);
  }

  onUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.api.uploadMedia(file, 'coaches').subscribe({
      next: (res) => { this.form.controls.photoPath.setValue(res.path); this.toast.show('Photo téléversée.'); },
      error: () => this.toast.show('Image invalide.', 'error'),
    });
  }

  save(): void {
    if (this.form.invalid) { this.toast.show('Veuillez remplir tous les champs obligatoires.', 'error'); return; }
    const v = this.form.getRawValue();
    const payload = { ...v, photoPath: v.photoPath.trim() || null };
    const id = this.editingId();
    (id ? this.api.updateCoach(id, payload) : this.api.createCoach(payload)).subscribe({
      next: () => { this.dialogOpen.set(false); this.load(); this.publicApi.reloadAll(); this.toast.show('Coach enregistré.'); },
      error: () => this.toast.show('Erreur lors de l’enregistrement.', 'error'),
    });
  }

  confirmDelete(item: CoachDto): void {
    if (!globalThis.confirm?.(`Supprimer le coach « ${item.fullName} » ?`)) return;
    this.api.deleteCoach(item.id).subscribe({
      next: () => { this.load(); this.publicApi.reloadAll(); this.toast.show('Coach supprimé.'); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
