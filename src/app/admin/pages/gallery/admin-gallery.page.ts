import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideUpload, LucideX } from '@lucide/angular';
import { GalleryImageDto, GallerySourceType } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-gallery-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideUpload, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Galerie & Médias</h1>
          <p class="text-sm text-zinc-400">Remplacez les visuels TEMPORARY par les photos OFFICIAL d'Energy Fight (JPEG, PNG, WebP — max 5 Mo).</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Ajouter une photo</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        @for (item of items(); track item.id) {
          <article class="rounded-sm border border-white/10 bg-[#121216] overflow-hidden flex flex-col">
            <div class="relative aspect-[4/3] bg-[#18181B]">
              <img [src]="item.imagePath" [alt]="item.altFr" loading="lazy" class="w-full h-full object-cover" />
              <span
                class="absolute top-2 start-2 rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                [class.bg-emerald-600/90]="item.sourceType === 'OFFICIAL'"
                [class.text-white]="item.sourceType === 'OFFICIAL'"
                [class.bg-amber-500/90]="item.sourceType === 'TEMPORARY'"
                [class.text-black]="item.sourceType === 'TEMPORARY'"
              >
                {{ item.sourceType }}
              </span>
              @if (!item.active) {
                <span class="absolute top-2 end-2 rounded-sm bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-400">Masquée</span>
              }
            </div>
            <div class="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">{{ item.category }} · #{{ item.displayOrder }}</p>
                <p class="text-xs text-zinc-200 line-clamp-2 mt-1">{{ item.altFr }}</p>
              </div>
              <div class="flex justify-end gap-2 pt-2 border-t border-white/8">
                <button type="button" (click)="openEdit(item)" class="p-1.5 rounded-sm border border-white/10 text-zinc-300 hover:text-white cursor-pointer"><svg lucidePencil [size]="14"></svg></button>
                <button type="button" (click)="confirmDelete(item)" class="p-1.5 rounded-sm border border-white/10 text-zinc-400 hover:text-[#E50914] cursor-pointer"><svg lucideTrash2 [size]="14"></svg></button>
              </div>
            </div>
          </article>
        }
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-2xl rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">{{ editingId() ? 'Modifier photo' : 'Nouvelle photo' }}</h2>
              <button type="button" (click)="dialogOpen.set(false)" class="text-zinc-400 hover:text-white cursor-pointer"><svg lucideX [size]="18"></svg></button>
            </div>

            <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
              @if (form.controls.imagePath.value) {
                <div class="aspect-[16/9] max-h-52 rounded-sm overflow-hidden border border-white/10 bg-black">
                  <img [src]="form.controls.imagePath.value" alt="Aperçu" class="w-full h-full object-contain" />
                </div>
              }

              <div class="flex flex-col sm:flex-row gap-2">
                <input formControlName="imagePath" placeholder="/uploads/gallery/..." class="flex-1 rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-xs text-white" />
                <label class="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E50914]/60 bg-[#E50914]/15 px-4 py-2 text-xs font-bold uppercase text-white cursor-pointer hover:bg-[#E50914]">
                  <svg lucideUpload [size]="14"></svg>
                  <span>Téléverser (5 Mo max)</span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" (change)="onUpload($event)" class="hidden" />
                </label>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Catégorie</label>
                  <select formControlName="category" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white">
                    <option value="salle">Salle</option>
                    <option value="musculation">Musculation</option>
                    <option value="boxe">Boxe</option>
                    <option value="sports-combat">Sports de combat</option>
                    <option value="cardio">Cardio</option>
                    <option value="fitness">Fitness</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Type de source</label>
                  <select formControlName="sourceType" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white">
                    <option value="OFFICIAL">OFFICIAL (Photo réelle du club)</option>
                    <option value="TEMPORARY">TEMPORARY (Visuel illustratif)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Ordre</label>
                  <input type="number" min="0" formControlName="displayOrder" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
              </div>

              <div class="flex gap-2">
                @for (tab of ['fr', 'ar', 'en']; track tab) {
                  <button type="button" (click)="langTab.set($any(tab))" class="px-3 py-1 rounded-sm text-xs font-bold uppercase border cursor-pointer" [class.bg-[#E50914]]="langTab() === tab" [class.border-[#E50914]]="langTab() === tab" [class.text-white]="langTab() === tab" [class.border-white/10]="langTab() !== tab" [class.text-zinc-400]="langTab() !== tab">{{ tab }}</button>
                }
              </div>

              @if (langTab() === 'fr') {
                <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Texte alternatif (FR) *</label><input formControlName="altFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              }
              @if (langTab() === 'ar') {
                <div dir="rtl"><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">النص البديل (AR) *</label><input formControlName="altAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              }
              @if (langTab() === 'en') {
                <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Alt text (EN) *</label><input formControlName="altEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
              }

              <label class="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input type="checkbox" formControlName="active" class="accent-[#E50914]" />
                <span>Visible dans la galerie publique</span>
              </label>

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
export class AdminGalleryPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<GalleryImageDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');

  readonly form = this.fb.nonNullable.group({
    imagePath: ['', Validators.required],
    category: ['salle', Validators.required],
    altFr: ['', Validators.required],
    altAr: ['', Validators.required],
    altEn: ['', Validators.required],
    sourceType: ['OFFICIAL' as GallerySourceType, Validators.required],
    active: [true],
    displayOrder: [0, Validators.min(0)],
  });

  ngOnInit(): void { this.load(); }
  load(): void { this.api.getGallery().subscribe((d) => this.items.set(d)); }

  openCreate(): void {
    this.editingId.set(null);
    this.langTab.set('fr');
    this.form.reset({ imagePath: '', category: 'salle', altFr: '', altAr: '', altEn: '', sourceType: 'OFFICIAL', active: true, displayOrder: this.items().length + 1 });
    this.dialogOpen.set(true);
  }

  openEdit(item: GalleryImageDto): void {
    this.editingId.set(item.id);
    this.langTab.set('fr');
    this.form.reset({ imagePath: item.imagePath, category: item.category, altFr: item.altFr, altAr: item.altAr, altEn: item.altEn, sourceType: item.sourceType, active: item.active, displayOrder: item.displayOrder });
    this.dialogOpen.set(true);
  }

  onUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.api.uploadMedia(file, 'gallery').subscribe({
      next: (res) => {
        this.form.controls.imagePath.setValue(res.path);
        this.form.controls.sourceType.setValue('OFFICIAL');
        this.toast.show(`Photo téléversée (${res.width}×${res.height}).`);
      },
      error: () => this.toast.show('Fichier rejeté : JPEG, PNG ou WebP uniquement (max 5 Mo).', 'error'),
    });
  }

  save(): void {
    if (this.form.invalid) { this.toast.show('Veuillez fournir une image et les textes FR, AR et EN.', 'error'); return; }
    const v = this.form.getRawValue();
    const id = this.editingId();
    (id ? this.api.updateGalleryImage(id, v) : this.api.createGalleryImage(v)).subscribe({
      next: () => { this.dialogOpen.set(false); this.load(); this.publicApi.reloadAll(); this.toast.show('Photo enregistrée.'); },
      error: () => this.toast.show('Erreur lors de l’enregistrement.', 'error'),
    });
  }

  confirmDelete(item: GalleryImageDto): void {
    if (!globalThis.confirm?.('Supprimer cette photo de la galerie ?')) return;
    this.api.deleteGalleryImage(item.id).subscribe({
      next: () => { this.load(); this.publicApi.reloadAll(); this.toast.show('Photo supprimée.'); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
