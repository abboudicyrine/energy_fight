import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideX } from '@lucide/angular';
import { MembershipPlanDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-memberships-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Abonnements & Tarifs (TND)</h1>
          <p class="text-sm text-zinc-400">Configurez les formules d'abonnement réelles du club.</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Nouvelle formule</span>
        </button>
      </div>

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Formule (FR)</th>
              <th class="px-4 py-3 text-start">Durée</th>
              <th class="px-4 py-3 text-start">Prix (TND)</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (item of items(); track item.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3 font-semibold text-white">{{ item.nameFr }}</td>
                <td class="px-4 py-3 text-zinc-300">{{ item.durationMonths }} mois</td>
                <td class="px-4 py-3 font-bold text-[#E50914]">{{ item.price }} TND</td>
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
              <tr><td colspan="5" class="px-4 py-10 text-center text-zinc-500">Aucun abonnement configuré.</td></tr>
            }
          </tbody>
        </table>
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-2xl rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">{{ editingId() ? 'Modifier formule' : 'Nouvelle formule' }}</h2>
              <button type="button" (click)="dialogOpen.set(false)" class="text-zinc-400 hover:text-white cursor-pointer"><svg lucideX [size]="18"></svg></button>
            </div>

            <div class="flex gap-2">
              @for (tab of ['fr', 'ar', 'en']; track tab) {
                <button type="button" (click)="langTab.set($any(tab))" class="px-3 py-1 rounded-sm text-xs font-bold uppercase border cursor-pointer" [class.bg-[#E50914]]="langTab() === tab" [class.border-[#E50914]]="langTab() === tab" [class.text-white]="langTab() === tab" [class.border-white/10]="langTab() !== tab" [class.text-zinc-400]="langTab() !== tab">{{ tab }}</button>
              }
            </div>

            <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
              @if (langTab() === 'fr') {
                <div class="space-y-3">
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Nom (FR) *</label><input formControlName="nameFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Avantages / Description (FR) *</label><textarea rows="3" formControlName="descriptionFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }
              @if (langTab() === 'ar') {
                <div class="space-y-3" dir="rtl">
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">الاسم (AR) *</label><input formControlName="nameAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">الوصف (AR) *</label><textarea rows="3" formControlName="descriptionAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }
              @if (langTab() === 'en') {
                <div class="space-y-3">
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Name (EN) *</label><input formControlName="nameEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Description (EN) *</label><textarea rows="3" formControlName="descriptionEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/10">
                <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Durée (mois) *</label><input type="number" min="1" formControlName="durationMonths" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Prix (TND) *</label><input type="number" step="0.01" min="0" formControlName="price" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Ordre</label><input type="number" min="0" formControlName="displayOrder" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                <div class="flex items-end pb-2"><label class="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer"><input type="checkbox" formControlName="active" class="accent-[#E50914]" /><span>Actif</span></label></div>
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
export class AdminMembershipsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<MembershipPlanDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');

  readonly form = this.fb.nonNullable.group({
    nameFr: ['', Validators.required],
    nameAr: ['', Validators.required],
    nameEn: ['', Validators.required],
    durationMonths: [1, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0)]],
    descriptionFr: ['', Validators.required],
    descriptionAr: ['', Validators.required],
    descriptionEn: ['', Validators.required],
    active: [true],
    displayOrder: [0, Validators.min(0)],
  });

  ngOnInit(): void { this.load(); }
  load(): void { this.api.getMemberships().subscribe((d) => this.items.set(d)); }

  openCreate(): void {
    this.editingId.set(null);
    this.langTab.set('fr');
    this.form.reset({ nameFr: '', nameAr: '', nameEn: '', durationMonths: 1, price: 0, descriptionFr: '', descriptionAr: '', descriptionEn: '', active: true, displayOrder: this.items().length });
    this.dialogOpen.set(true);
  }

  openEdit(item: MembershipPlanDto): void {
    this.editingId.set(item.id);
    this.langTab.set('fr');
    this.form.reset({ nameFr: item.nameFr, nameAr: item.nameAr, nameEn: item.nameEn, durationMonths: item.durationMonths, price: item.price, descriptionFr: item.descriptionFr, descriptionAr: item.descriptionAr, descriptionEn: item.descriptionEn, active: item.active, displayOrder: item.displayOrder });
    this.dialogOpen.set(true);
  }

  save(): void {
    if (this.form.invalid) { this.toast.show('Veuillez remplir les champs FR, AR, EN et le prix.', 'error'); return; }
    const v = this.form.getRawValue();
    const id = this.editingId();
    (id ? this.api.updateMembership(id, v) : this.api.createMembership(v)).subscribe({
      next: () => { this.dialogOpen.set(false); this.load(); this.publicApi.reloadAll(); this.toast.show('Abonnement enregistré.'); },
      error: () => this.toast.show('Erreur lors de l’enregistrement.', 'error'),
    });
  }

  confirmDelete(item: MembershipPlanDto): void {
    if (!globalThis.confirm?.(`Supprimer la formule « ${item.nameFr} » ?`)) return;
    this.api.deleteMembership(item.id).subscribe({
      next: () => { this.load(); this.publicApi.reloadAll(); this.toast.show('Formule supprimée.'); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
