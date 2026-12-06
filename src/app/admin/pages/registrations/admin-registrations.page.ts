import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { LucideTrash2 } from '@lucide/angular';
import { RegistrationDto, RegistrationStatus } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-registrations-page',
  standalone: true,
  imports: [DatePipe, LucideTrash2],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Préinscriptions</h1>
          <p class="text-sm text-zinc-400">{{ totalElements() }} demande(s) reçue(s).</p>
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

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Candidat</th>
              <th class="px-4 py-3 text-start">Choix (Activité / Formule)</th>
              <th class="px-4 py-3 text-start">Date</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-end">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (req of items(); track req.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3">
                  <p class="font-semibold text-white">{{ req.fullName }}</p>
                  <p class="text-xs text-zinc-400" dir="ltr">{{ req.phone }} @if (req.email) { · {{ req.email }} }</p>
                  @if (req.message) {
                    <p class="text-xs text-zinc-300 mt-1 max-w-md">{{ req.message }}</p>
                  }
                </td>
                <td class="px-4 py-3 text-xs text-zinc-300 space-y-1">
                  @if (req.activityNameFr) {
                    <span class="inline-block rounded-sm bg-white/8 px-2 py-0.5 me-1">{{ req.activityNameFr }}</span>
                  }
                  @if (req.membershipPlanNameFr) {
                    <span class="inline-block rounded-sm bg-[#E50914]/15 text-[#ff6b72] px-2 py-0.5">{{ req.membershipPlanNameFr }}</span>
                  }
                  @if (!req.activityNameFr && !req.membershipPlanNameFr) {
                    <span class="text-zinc-500">—</span>
                  }
                </td>
                <td class="px-4 py-3 text-xs text-zinc-400 whitespace-nowrap">{{ req.createdAt | date: 'dd/MM/yyyy HH:mm' }}</td>
                <td class="px-4 py-3">
                  <select
                    [value]="req.status"
                    (change)="changeStatus(req, $any($event.target).value)"
                    class="rounded-sm border border-white/15 bg-[#09090B] px-2.5 py-1 text-xs font-bold uppercase text-white"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="ACCEPTED">ACCEPTED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </td>
                <td class="px-4 py-3 text-end">
                  <button type="button" (click)="confirmDelete(req)" class="p-2 rounded-sm border border-white/10 text-zinc-400 hover:text-[#E50914] cursor-pointer" aria-label="Supprimer">
                    <svg lucideTrash2 [size]="14"></svg>
                  </button>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="px-4 py-10 text-center text-zinc-500">Aucune préinscription pour ce filtre.</td></tr>
            }
          </tbody>
        </table>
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
export class AdminRegistrationsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly toast = inject(ToastService);

  readonly items = signal<RegistrationDto[]>([]);
  readonly statusFilter = signal<RegistrationStatus | ''>('');
  readonly page = signal(0);
  readonly totalPages = signal(0);
  readonly totalElements = signal(0);

  readonly statuses: readonly { value: RegistrationStatus | ''; label: string }[] = [
    { value: '', label: 'Toutes' },
    { value: 'NEW', label: 'Nouvelles' },
    { value: 'CONTACTED', label: 'Contactées' },
    { value: 'ACCEPTED', label: 'Acceptées' },
    { value: 'REJECTED', label: 'Refusées' },
  ];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.getRegistrations(this.statusFilter(), this.page(), 15).subscribe((res) => {
      this.items.set(res.content);
      this.totalPages.set(res.totalPages);
      this.totalElements.set(res.totalElements);
    });
  }

  setFilter(status: RegistrationStatus | ''): void {
    this.statusFilter.set(status);
    this.page.set(0);
    this.load();
  }

  goPage(p: number): void {
    this.page.set(p);
    this.load();
  }

  changeStatus(req: RegistrationDto, status: RegistrationStatus): void {
    this.api.updateRegistrationStatus(req.id, status).subscribe({
      next: () => { this.toast.show('Statut mis à jour.'); this.load(); },
      error: () => this.toast.show('Erreur lors de la mise à jour.', 'error'),
    });
  }

  confirmDelete(req: RegistrationDto): void {
    if (!globalThis.confirm?.(`Supprimer la préinscription de ${req.fullName} ?`)) return;
    this.api.deleteRegistration(req.id).subscribe({
      next: () => { this.toast.show('Demande supprimée.'); this.load(); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
