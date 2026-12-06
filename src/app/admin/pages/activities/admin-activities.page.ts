import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideUpload, LucideX } from '@lucide/angular';
import { ActivityDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-activities-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideUpload, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Activités</h1>
          <p class="text-sm text-zinc-400">Gérez les disciplines affichées sur le site public.</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Nouvelle activité</span>
        </button>
      </div>

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm text-start">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Activité (FR / EN)</th>
              <th class="px-4 py-3 text-start">Ordre</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (item of items(); track item.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    @if (item.imagePath) {
                      <img [src]="item.imagePath" [alt]="item.nameFr" class="h-10 w-14 rounded-sm object-cover border border-white/10 shrink-0" />
                    }
                    <div>
                      <p class="font-semibold text-white">{{ item.nameFr }}</p>
                      <p class="text-xs text-zinc-400">{{ item.nameEn }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 text-zinc-300">{{ item.displayOrder }}</td>
                <td class="px-4 py-3">
                  <span
                    class="rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase"
                    [class.bg-emerald-500/15]="item.active"
                    [class.text-emerald-300]="item.active"
                    [class.bg-zinc-700/40]="!item.active"
                    [class.text-zinc-400]="!item.active"
                  >
                    {{ item.active ? 'Actif' : 'Masqué' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-end">
                  <div class="inline-flex items-center gap-2">
                    <button type="button" (click)="openEdit(item)" class="p-2 rounded-sm border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white cursor-pointer" aria-label="Modifier">
                      <svg lucidePencil [size]="14"></svg>
                    </button>
                    <button type="button" (click)="confirmDelete(item)" class="p-2 rounded-sm border border-white/10 hover:border-[#E50914] text-zinc-400 hover:text-[#E50914] cursor-pointer" aria-label="Supprimer">
                      <svg lucideTrash2 [size]="14"></svg>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="4" class="px-4 py-10 text-center text-zinc-500">Aucune activité configurée.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-2xl rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">
                {{ editingId() ? 'Modifier activité' : 'Nouvelle activité' }}
              </h2>
              <button type="button" (click)="dialogOpen.set(false)" class="text-zinc-400 hover:text-white cursor-pointer">
                <svg lucideX [size]="18"></svg>
              </button>
            </div>

            <!-- Language Tabs -->
            <div class="flex gap-2">
              @for (tab of ['fr', 'ar', 'en']; track tab) {
                <button
                  type="button"
                  (click)="langTab.set($any(tab))"
                  class="px-3 py-1.5 rounded-sm text-xs font-bold uppercase border cursor-pointer"
                  [class.bg-[#E50914]]="langTab() === tab"
                  [class.border-[#E50914]]="langTab() === tab"
                  [class.text-white]="langTab() === tab"
                  [class.border-white/10]="langTab() !== tab"
                  [class.text-zinc-400]="langTab() !== tab"
                >
                  {{ tab }}
                </button>
              }
            </div>

            <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
              @if (langTab() === 'fr') {
                <div class="space-y-3">
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Nom (FR) *</label>
                    <input formControlName="nameFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Description (FR) *</label>
                    <textarea rows="3" formControlName="descriptionFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea>
                  </div>
                </div>
              }
              @if (langTab() === 'ar') {
                <div class="space-y-3" dir="rtl">
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">الاسم (AR) *</label>
                    <input formControlName="nameAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">الوصف (AR) *</label>
                    <textarea rows="3" formControlName="descriptionAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea>
                  </div>
                </div>
              }
              @if (langTab() === 'en') {
                <div class="space-y-3">
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Name (EN) *</label>
                    <input formControlName="nameEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Description (EN) *</label>
                    <textarea rows="3" formControlName="descriptionEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea>
                  </div>
                </div>
              }

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Image (chemin ou upload)</label>
                  <div class="flex gap-2">
                    <input formControlName="imagePath" placeholder="/uploads/activities/..." class="flex-1 rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-xs text-white" />
                    <label class="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs cursor-pointer hover:border-[#E50914]">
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
                      <span>Active</span>
                    </label>
                  </div>
                </div>
              </div>

              <div class="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button type="button" (click)="dialogOpen.set(false)" class="ef-btn-secondary !text-xs cursor-pointer">Annuler</button>
                <button type="submit" [disabled]="saving()" class="ef-btn-primary !text-xs cursor-pointer">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminActivitiesPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<ActivityDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');
  readonly saving = signal(false);

  readonly form = this.fb.nonNullable.group({
    nameFr: ['', Validators.required],
    nameAr: ['', Validators.required],
    nameEn: ['', Validators.required],
    descriptionFr: ['', Validators.required],
    descriptionAr: ['', Validators.required],
    descriptionEn: ['', Validators.required],
    imagePath: [''],
    active: [true],
    displayOrder: [0, Validators.min(0)],
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getActivities().subscribe((data) => this.items.set(data));
  }

  openCreate(): void {
    this.editingId.set(null);
    this.langTab.set('fr');
    this.form.reset({
      nameFr: '', nameAr: '', nameEn: '',
      descriptionFr: '', descriptionAr: '', descriptionEn: '',
      imagePath: '', active: true, displayOrder: this.items().length,
    });
    this.dialogOpen.set(true);
  }

  openEdit(item: ActivityDto): void {
    this.editingId.set(item.id);
    this.langTab.set('fr');
    this.form.reset({
      nameFr: item.nameFr, nameAr: item.nameAr, nameEn: item.nameEn,
      descriptionFr: item.descriptionFr, descriptionAr: item.descriptionAr, descriptionEn: item.descriptionEn,
      imagePath: item.imagePath ?? '', active: item.active, displayOrder: item.displayOrder,
    });
    this.dialogOpen.set(true);
  }

  onUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.api.uploadMedia(file, 'activities').subscribe({
      next: (res) => {
        this.form.controls.imagePath.setValue(res.path);
        this.toast.show('Image téléversée.');
      },
      error: () => this.toast.show('Fichier image invalide (JPEG/PNG/WebP max 5 Mo).', 'error'),
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.toast.show('Veuillez compléter les champs FR, AR et EN.', 'error');
      return;
    }
    this.saving.set(true);
    const v = this.form.getRawValue();
    const payload = { ...v, imagePath: v.imagePath.trim() || null };
    const id = this.editingId();
    const req$ = id ? this.api.updateActivity(id, payload) : this.api.createActivity(payload);
    req$.subscribe({
      next: () => {
        this.saving.set(false);
        this.dialogOpen.set(false);
        this.load();
        this.publicApi.reloadAll();
        this.toast.show('Activité enregistrée.');
      },
      error: () => {
        this.saving.set(false);
        this.toast.show('Erreur lors de l’enregistrement.', 'error');
      },
    });
  }

  confirmDelete(item: ActivityDto): void {
    if (!globalThis.confirm?.(`Supprimer l'activité « ${item.nameFr} » ?`)) return;
    this.api.deleteActivity(item.id).subscribe({
      next: () => {
        this.load();
        this.publicApi.reloadAll();
        this.toast.show('Activité supprimée.');
      },
      error: () => this.toast.show('Impossible de supprimer cette activité.', 'error'),
    });
  }
}
