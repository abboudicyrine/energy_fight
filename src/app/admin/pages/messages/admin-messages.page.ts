import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideTrash2 } from '@lucide/angular';
import { ContactMessageDto, ContactStatus } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-messages-page',
  standalone: true,
  imports: [DatePipe, LucideTrash2],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Messages de contact</h1>
          <p class="text-sm text-zinc-400">{{ totalElements() }} message(s) enregistré(s).</p>
        </div>

        <div class="flex flex-wrap gap-2">
          @for (st of statuses; track st.value) {
            <button
              type="button"
              (click)="setFilter(st.value)"
              class="px-3 py-1.5 rounded-sm text-xs font-bold uppercase border cursor-pointer"
              [class.bg-[#E50914]]="statusFilter() === st.value"
              [class.border-[#E50914]]="statusFilter() === st.value"
              [class.text-white]="statusFilter() === st.value"
              [class.border-white/10]="statusFilter() !== st.value"
              [class.text-zinc-400]="statusFilter() !== st.value"
            >
              {{ st.label }}
            </button>
          }
        </div>
      </div>

      <div class="space-y-3">
        @for (msg of items(); track msg.id) {
          <article class="rounded-sm border border-white/10 bg-[#121216] p-5 space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 class="font-semibold text-white text-base">{{ msg.fullName }}</h2>
                <p class="text-xs text-zinc-400 mt-0.5">
                  <span dir="ltr">{{ msg.phone }}</span>
                  @if (msg.email) { · {{ msg.email }} }
                  · {{ msg.createdAt | date: 'dd/MM/yyyy HH:mm' }}
                </p>
              </div>
              <div class="flex items-center gap-2">
                <select
                  [value]="msg.status"
                  (change)="changeStatus(msg, $any($event.target).value)"
                  class="rounded-sm border border-white/15 bg-[#09090B] px-3 py-1.5 text-xs font-bold uppercase text-white"
                >
                  <option value="NEW">NEW</option>
                  <option value="READ">READ</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
                <button
                  type="button"
                  (click)="confirmDelete(msg)"
                  class="p-2 rounded-sm border border-white/10 text-zinc-400 hover:text-[#E50914] cursor-pointer"
                  aria-label="Supprimer"
                >
                  <svg lucideTrash2 [size]="14"></svg>
                </button>
              </div>
            </div>
            <p class="text-sm text-zinc-200 whitespace-pre-line border-t border-white/8 pt-3">{{ msg.message }}</p>
          </article>
        } @empty {
          <div class="rounded-sm border border-white/10 bg-[#121216] p-10 text-center text-sm text-zinc-500">
            Aucun message pour ce filtre.
          </div>
        }
      </div>

      @if (totalPages() > 1) {
        <div class="flex items-center justify-end gap-2">
          <button type="button" [disabled]="page() === 0" (click)="goPage(page() - 1)" class="ef-btn-secondary !py-1.5 !px-3 !text-xs cursor-pointer disabled:opacity-40">Précédent</button>
          <span class="text-xs text-zinc-400 px-2">{{ page() + 1 }} / {{ totalPages() }}</span>
          <button type="button" [disabled]="page() + 1 >= totalPages()" (click)="goPage(page() + 1)" class="ef-btn-secondary !py-1.5 !px-3 !text-xs cursor-pointer disabled:opacity-40">Suivant</button>
        </div>
      }
    </div>
  `,
})
export class AdminMessagesPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly toast = inject(ToastService);

  readonly items = signal<ContactMessageDto[]>([]);
  readonly statusFilter = signal<ContactStatus | ''>('');
  readonly page = signal(0);
  readonly totalPages = signal(0);
  readonly totalElements = signal(0);

  readonly statuses: readonly { value: ContactStatus | ''; label: string }[] = [
    { value: '', label: 'Tous' },
    { value: 'NEW', label: 'Nouveaux' },
    { value: 'READ', label: 'Lus' },
    { value: 'ARCHIVED', label: 'Archivés' },
  ];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.getMessages(this.statusFilter(), this.page(), 15).subscribe((res) => {
      this.items.set(res.content);
      this.totalPages.set(res.totalPages);
      this.totalElements.set(res.totalElements);
    });
  }

  setFilter(status: ContactStatus | ''): void {
    this.statusFilter.set(status);
    this.page.set(0);
    this.load();
  }

  goPage(p: number): void {
    this.page.set(p);
    this.load();
  }

  changeStatus(msg: ContactMessageDto, status: ContactStatus): void {
    this.api.updateMessageStatus(msg.id, status).subscribe({
      next: () => { this.toast.show('Statut mis à jour.'); this.load(); },
      error: () => this.toast.show('Erreur lors de la mise à jour.', 'error'),
    });
  }

  confirmDelete(msg: ContactMessageDto): void {
    if (!globalThis.confirm?.(`Supprimer le message de ${msg.fullName} ?`)) return;
    this.api.deleteMessage(msg.id).subscribe({
      next: () => { this.toast.show('Message supprimé.'); this.load(); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
