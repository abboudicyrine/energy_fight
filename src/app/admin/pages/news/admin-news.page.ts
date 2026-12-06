import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideUpload, LucideX } from '@lucide/angular';
import { NewsDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-news-page',
  standalone: true,
  imports: [DatePipe, ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideUpload, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Actualités</h1>
          <p class="text-sm text-zinc-400">Publiez les annonces et événements officiels du club.</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Nouvel article</span>
        </button>
      </div>

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Titre (FR)</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-start">Date de publication</th>
              <th class="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (item of items(); track item.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3 font-semibold text-white">{{ item.titleFr }}</td>
                <td class="px-4 py-3">
                  <span class="rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase" [class.bg-emerald-500/15]="item.published" [class.text-emerald-300]="item.published" [class.bg-zinc-700/40]="!item.published" [class.text-zinc-400]="!item.published">
                    {{ item.published ? 'Publié' : 'Brouillon' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-zinc-400">{{ item.publishedAt ? (item.publishedAt | date: 'dd/MM/yyyy HH:mm') : '—' }}</td>
                <td class="px-4 py-3 text-end">
                  <div class="inline-flex gap-2">
                    <button type="button" (click)="openEdit(item)" class="p-2 rounded-sm border border-white/10 text-zinc-300 hover:text-white cursor-pointer"><svg lucidePencil [size]="14"></svg></button>
                    <button type="button" (click)="confirmDelete(item)" class="p-2 rounded-sm border border-white/10 text-zinc-400 hover:text-[#E50914] cursor-pointer"><svg lucideTrash2 [size]="14"></svg></button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="px-4 py-10 text-center text-zinc-500">Aucune actualité enregistrée.</td></tr>
            }
          </tbody>
        </table>
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-2xl rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">{{ editingId() ? 'Modifier article' : 'Nouvel article' }}</h2>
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
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Titre (FR) *</label><input formControlName="titleFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Contenu (FR) *</label><textarea rows="4" formControlName="contentFr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }
              @if (langTab() === 'ar') {
                <div class="space-y-3" dir="rtl">
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">العنوان (AR) *</label><input formControlName="titleAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">المحتوى (AR) *</label><textarea rows="4" formControlName="contentAr" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }
              @if (langTab() === 'en') {
                <div class="space-y-3">
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Title (EN) *</label><input formControlName="titleEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" /></div>
                  <div><label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Content (EN) *</label><textarea rows="4" formControlName="contentEn" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white"></textarea></div>
                </div>
              }

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Image (facultatif)</label>
                  <div class="flex gap-2">
                    <input formControlName="imagePath" class="flex-1 rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-xs text-white" />
                    <label class="inline-flex items-center rounded-sm border border-white/15 bg-white/5 px-3 py-2 cursor-pointer hover:border-[#E50914]">
                      <svg lucideUpload [size]="14"></svg>
                      <input type="file" accept="image/jpeg,image/png,image/webp" (change)="onUpload($event)" class="hidden" />
                    </label>
                  </div>
                </div>
                <div class="flex items-end pb-2">
                  <label class="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                    <input type="checkbox" formControlName="published" class="accent-[#E50914]" />
                    <span>Publier immédiatement sur le site</span>
                  </label>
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
export class AdminNewsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<NewsDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly langTab = signal<'fr' | 'ar' | 'en'>('fr');

  readonly form = this.fb.nonNullable.group({
    titleFr: ['', Validators.required],
    titleAr: ['', Validators.required],
    titleEn: ['', Validators.required],
    contentFr: ['', Validators.required],
    contentAr: ['', Validators.required],
    contentEn: ['', Validators.required],
    imagePath: [''],
    published: [true],
  });

  ngOnInit(): void { this.load(); }
  load(): void { this.api.getNews(0, 30).subscribe((p) => this.items.set(p.content)); }

  openCreate(): void {
    this.editingId.set(null);
    this.langTab.set('fr');
    this.form.reset({ titleFr: '', titleAr: '', titleEn: '', contentFr: '', contentAr: '', contentEn: '', imagePath: '', published: true });
    this.dialogOpen.set(true);
  }

  openEdit(item: NewsDto): void {
    this.editingId.set(item.id);
    this.langTab.set('fr');
    this.form.reset({ titleFr: item.titleFr, titleAr: item.titleAr, titleEn: item.titleEn, contentFr: item.contentFr, contentAr: item.contentAr, contentEn: item.contentEn, imagePath: item.imagePath ?? '', published: item.published });
    this.dialogOpen.set(true);
  }

  onUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.api.uploadMedia(file, 'news').subscribe({
      next: (res) => { this.form.controls.imagePath.setValue(res.path); this.toast.show('Image téléversée.'); },
      error: () => this.toast.show('Image invalide.', 'error'),
    });
  }

  save(): void {
    if (this.form.invalid) { this.toast.show('Veuillez remplir les champs FR, AR et EN.', 'error'); return; }
    const v = this.form.getRawValue();
    const payload = { ...v, imagePath: v.imagePath.trim() || null };
    const id = this.editingId();
    (id ? this.api.updateNews(id, payload) : this.api.createNews(payload)).subscribe({
      next: () => { this.dialogOpen.set(false); this.load(); this.publicApi.reloadAll(); this.toast.show('Article enregistré.'); },
      error: () => this.toast.show('Erreur lors de l’enregistrement.', 'error'),
    });
  }

  confirmDelete(item: NewsDto): void {
    if (!globalThis.confirm?.(`Supprimer l'article « ${item.titleFr} » ?`)) return;
    this.api.deleteNews(item.id).subscribe({
      next: () => { this.load(); this.publicApi.reloadAll(); this.toast.show('Article supprimé.'); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
