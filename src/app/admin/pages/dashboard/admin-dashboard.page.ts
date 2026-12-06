import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideDumbbell,
  LucideImage,
  LucideLoader2,
  LucideMail,
  LucideUserCheck,
  LucideUsers,
} from '@lucide/angular';
import { DashboardDto } from '../../../core/models/api.models';
import { AdminApiService } from '../../../core/services/admin-api.service';

@Component({
  selector: 'ef-admin-dashboard-page',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    LucideDumbbell,
    LucideUsers,
    LucideUserCheck,
    LucideMail,
    LucideImage,
    LucideArrowRight,
    LucideLoader2,
  ],
  template: `
    <div class="space-y-8">
      <div>
        <h1 class="font-display text-3xl sm:text-4xl font-black uppercase text-white">Tableau de bord</h1>
        <p class="text-sm text-zinc-400 mt-1">Indicateurs réels enregistrés dans la base Energy Fight.</p>
      </div>

      @if (loading()) {
        <div class="flex items-center gap-2 text-sm text-zinc-400 py-10">
          <svg lucideLoader2 [size]="18" class="animate-spin text-[#E50914]"></svg>
          <span>Chargement des statistiques...</span>
        </div>
      } @else if (data(); as d) {
        <!-- Real KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <a routerLink="/admin/activities" class="rounded-sm border border-white/10 bg-[#121216] p-5 hover:border-[#E50914]/50 transition-colors">
            <div class="flex items-center justify-between text-zinc-400">
              <span class="text-xs uppercase tracking-wider font-semibold">Activités actives</span>
              <svg lucideDumbbell [size]="18" class="text-[#E50914]"></svg>
            </div>
            <p class="font-display text-4xl font-black text-white mt-3">{{ d.activeActivities }}</p>
          </a>

          <a routerLink="/admin/coaches" class="rounded-sm border border-white/10 bg-[#121216] p-5 hover:border-[#E50914]/50 transition-colors">
            <div class="flex items-center justify-between text-zinc-400">
              <span class="text-xs uppercase tracking-wider font-semibold">Coachs actifs</span>
              <svg lucideUsers [size]="18" class="text-[#E50914]"></svg>
            </div>
            <p class="font-display text-4xl font-black text-white mt-3">{{ d.activeCoaches }}</p>
          </a>

          <a routerLink="/admin/registrations" class="rounded-sm border border-white/10 bg-[#121216] p-5 hover:border-[#E50914]/50 transition-colors">
            <div class="flex items-center justify-between text-zinc-400">
              <span class="text-xs uppercase tracking-wider font-semibold">Nouvelles préinscriptions</span>
              <svg lucideUserCheck [size]="18" class="text-[#E50914]"></svg>
            </div>
            <p class="font-display text-4xl font-black text-white mt-3">{{ d.newRegistrations }}</p>
          </a>

          <a routerLink="/admin/messages" class="rounded-sm border border-white/10 bg-[#121216] p-5 hover:border-[#E50914]/50 transition-colors">
            <div class="flex items-center justify-between text-zinc-400">
              <span class="text-xs uppercase tracking-wider font-semibold">Nouveaux messages</span>
              <svg lucideMail [size]="18" class="text-[#E50914]"></svg>
            </div>
            <p class="font-display text-4xl font-black text-white mt-3">{{ d.newMessages }}</p>
          </a>

          <a routerLink="/admin/gallery" class="rounded-sm border border-white/10 bg-[#121216] p-5 hover:border-[#E50914]/50 transition-colors">
            <div class="flex items-center justify-between text-zinc-400">
              <span class="text-xs uppercase tracking-wider font-semibold">Photos publiées</span>
              <svg lucideImage [size]="18" class="text-[#E50914]"></svg>
            </div>
            <p class="font-display text-4xl font-black text-white mt-3">{{ d.publishedPhotos }}</p>
          </a>
        </div>

        <!-- Latest Requests -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Recent Registrations -->
          <div class="rounded-sm border border-white/10 bg-[#121216] overflow-hidden">
            <div class="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 class="font-display text-xl font-bold uppercase text-white">Dernières préinscriptions</h2>
              <a routerLink="/admin/registrations" class="inline-flex items-center gap-1 text-xs font-semibold text-[#E50914] hover:text-white">
                <span>Tout voir</span>
                <svg lucideArrowRight [size]="13"></svg>
              </a>
            </div>
            <div class="divide-y divide-white/6">
              @for (req of d.recentRegistrations; track req.id) {
                <div class="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                  <div class="min-w-0">
                    <p class="font-semibold text-white truncate">{{ req.fullName }}</p>
                    <p class="text-xs text-zinc-400">{{ req.phone }} · {{ req.createdAt | date: 'dd/MM HH:mm' }}</p>
                  </div>
                  <span class="shrink-0 rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/8 text-zinc-200">
                    {{ req.status }}
                  </span>
                </div>
              } @empty {
                <p class="p-6 text-sm text-zinc-500 text-center">Aucune préinscription reçue pour le moment.</p>
              }
            </div>
          </div>

          <!-- Recent Contact Messages -->
          <div class="rounded-sm border border-white/10 bg-[#121216] overflow-hidden">
            <div class="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 class="font-display text-xl font-bold uppercase text-white">Derniers messages</h2>
              <a routerLink="/admin/messages" class="inline-flex items-center gap-1 text-xs font-semibold text-[#E50914] hover:text-white">
                <span>Tout voir</span>
                <svg lucideArrowRight [size]="13"></svg>
              </a>
            </div>
            <div class="divide-y divide-white/6">
              @for (msg of d.recentMessages; track msg.id) {
                <div class="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                  <div class="min-w-0">
                    <p class="font-semibold text-white truncate">{{ msg.fullName }}</p>
                    <p class="text-xs text-zinc-400 truncate">{{ msg.message }}</p>
                  </div>
                  <span class="shrink-0 rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/8 text-zinc-200">
                    {{ msg.status }}
                  </span>
                </div>
              } @empty {
                <p class="p-6 text-sm text-zinc-500 text-center">Aucun message reçu pour le moment.</p>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminDashboardPage implements OnInit {
  private readonly adminApi = inject(AdminApiService);
  readonly loading = signal(true);
  readonly data = signal<DashboardDto | null>(null);

  ngOnInit(): void {
    this.adminApi.getDashboard().subscribe({
      next: (res) => {
        this.data.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
