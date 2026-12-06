import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucidePlus, LucideTrash2, LucideX } from '@lucide/angular';
import { ActivityDto, CoachDto, DayOfWeekKey, ScheduleDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { PublicApiService } from '../../../core/services/public-api.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'ef-admin-schedule-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucidePlus, LucidePencil, LucideTrash2, LucideX],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-black uppercase text-white">Planning des cours</h1>
          <p class="text-sm text-zinc-400">Fuseau horaire : Africa/Tunis.</p>
        </div>
        <button type="button" (click)="openCreate()" class="ef-btn-primary !text-xs cursor-pointer">
          <svg lucidePlus [size]="16"></svg>
          <span>Ajouter un créneau</span>
        </button>
      </div>

      <div class="rounded-sm border border-white/10 bg-[#121216] overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.02]">
            <tr>
              <th class="px-4 py-3 text-start">Jour</th>
              <th class="px-4 py-3 text-start">Horaire</th>
              <th class="px-4 py-3 text-start">Activité</th>
              <th class="px-4 py-3 text-start">Coach</th>
              <th class="px-4 py-3 text-start">Statut</th>
              <th class="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/6">
            @for (item of items(); track item.id) {
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3 font-semibold text-white">{{ dayLabels[item.dayOfWeek] }}</td>
                <td class="px-4 py-3 text-[#E50914] font-mono">{{ item.startTime.slice(0, 5) }} - {{ item.endTime.slice(0, 5) }}</td>
                <td class="px-4 py-3 text-white">{{ item.activityNameFr }}</td>
                <td class="px-4 py-3 text-zinc-400">{{ item.coachName || '—' }}</td>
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
              <tr><td colspan="6" class="px-4 py-10 text-center text-zinc-500">Aucun créneau programmé.</td></tr>
            }
          </tbody>
        </table>
      </div>

      @if (dialogOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div class="w-full max-w-lg rounded-sm border border-white/15 bg-[#121216] p-6 space-y-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 class="font-display text-2xl font-bold uppercase text-white">{{ editingId() ? 'Modifier créneau' : 'Nouveau créneau' }}</h2>
              <button type="button" (click)="dialogOpen.set(false)" class="text-zinc-400 hover:text-white cursor-pointer"><svg lucideX [size]="18"></svg></button>
            </div>

            <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Activité *</label>
                <select formControlName="activityId" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white">
                  <option value="">Sélectionner une activité</option>
                  @for (act of activities(); track act.id) {
                    <option [value]="act.id">{{ act.nameFr }}</option>
                  }
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Coach (facultatif)</label>
                <select formControlName="coachId" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white">
                  <option value="">Aucun coach assigné</option>
                  @for (c of coaches(); track c.id) {
                    <option [value]="c.id">{{ c.fullName }}</option>
                  }
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Jour *</label>
                  <select formControlName="dayOfWeek" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white">
                    @for (d of days; track d) {
                      <option [value]="d">{{ dayLabels[d] }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Début *</label>
                  <input type="time" formControlName="startTime" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-zinc-300 mb-1">Fin *</label>
                  <input type="time" formControlName="endTime" class="w-full rounded-sm border border-white/12 bg-[#09090B] px-3 py-2 text-sm text-white" />
                </div>
              </div>

              <label class="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input type="checkbox" formControlName="active" class="accent-[#E50914]" />
                <span>Créneau actif sur le site public</span>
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
export class AdminSchedulePage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly publicApi = inject(PublicApiService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<ScheduleDto[]>([]);
  readonly activities = signal<ActivityDto[]>([]);
  readonly coaches = signal<CoachDto[]>([]);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);

  readonly days: DayOfWeekKey[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  readonly dayLabels: Record<DayOfWeekKey, string> = {
    MONDAY: 'Lundi', TUESDAY: 'Mardi', WEDNESDAY: 'Mercredi', THURSDAY: 'Jeudi',
    FRIDAY: 'Vendredi', SATURDAY: 'Samedi', SUNDAY: 'Dimanche',
  };

  readonly form = this.fb.nonNullable.group({
    activityId: ['', Validators.required],
    coachId: [''],
    dayOfWeek: ['MONDAY' as DayOfWeekKey, Validators.required],
    startTime: ['18:00', Validators.required],
    endTime: ['19:00', Validators.required],
    active: [true],
  });

  ngOnInit(): void {
    this.load();
    this.api.getActivities().subscribe((d) => this.activities.set(d));
    this.api.getCoaches().subscribe((d) => this.coaches.set(d));
  }

  load(): void { this.api.getSchedule().subscribe((d) => this.items.set(d)); }

  openCreate(): void {
    this.editingId.set(null);
    this.form.reset({ activityId: '', coachId: '', dayOfWeek: 'MONDAY', startTime: '18:00', endTime: '19:00', active: true });
    this.dialogOpen.set(true);
  }

  openEdit(item: ScheduleDto): void {
    this.editingId.set(item.id);
    this.form.reset({
      activityId: String(item.activityId),
      coachId: item.coachId ? String(item.coachId) : '',
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime.slice(0, 5),
      endTime: item.endTime.slice(0, 5),
      active: item.active,
    });
    this.dialogOpen.set(true);
  }

  save(): void {
    if (this.form.invalid) { this.toast.show('Veuillez choisir une activité et des horaires valides.', 'error'); return; }
    const v = this.form.getRawValue();
    const payload = {
      activityId: Number(v.activityId),
      coachId: v.coachId ? Number(v.coachId) : null,
      dayOfWeek: v.dayOfWeek,
      startTime: v.startTime,
      endTime: v.endTime,
      active: v.active,
    };
    const id = this.editingId();
    (id ? this.api.updateSchedule(id, payload) : this.api.createSchedule(payload)).subscribe({
      next: () => { this.dialogOpen.set(false); this.load(); this.publicApi.reloadAll(); this.toast.show('Créneau enregistré.'); },
      error: () => this.toast.show('Vérifiez que l’heure de fin est après l’heure de début.', 'error'),
    });
  }

  confirmDelete(item: ScheduleDto): void {
    if (!globalThis.confirm?.(`Supprimer ce créneau (${item.activityNameFr}) ?`)) return;
    this.api.deleteSchedule(item.id).subscribe({
      next: () => { this.load(); this.publicApi.reloadAll(); this.toast.show('Créneau supprimé.'); },
      error: () => this.toast.show('Erreur lors de la suppression.', 'error'),
    });
  }
}
