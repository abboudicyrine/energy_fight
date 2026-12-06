import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import {
  LucideCalendar,
  LucideChevronRight,
  LucideCreditCard,
  LucideDumbbell,
  LucideExternalLink,
  LucideImage,
  LucideLayoutDashboard,
  LucideLogOut,
  LucideMail,
  LucideMenu,
  LucideNewspaper,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucideSettings,
  LucideUserCheck,
  LucideUsers,
  LucideX,
} from '@lucide/angular';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';

interface AdminNavLink {
  route: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'ef-admin-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    BrandLogoComponent,
    LucideLayoutDashboard,
    LucideDumbbell,
    LucideUsers,
    LucideCalendar,
    LucideCreditCard,
    LucideImage,
    LucideNewspaper,
    LucideMail,
    LucideUserCheck,
    LucideSettings,
    LucideLogOut,
    LucideExternalLink,
    LucideMenu,
    LucideX,
    LucidePanelLeftClose,
    LucidePanelLeftOpen,
    LucideChevronRight,
  ],
  template: `
    <div class="min-h-screen bg-[#0B0B0F] text-zinc-100 flex">
      <!-- Desktop Sidebar -->
      <aside
        class="hidden lg:flex flex-col border-e border-white/10 bg-[#101015] transition-all duration-200 shrink-0"
        [class.w-64]="!collapsed()"
        [class.w-20]="collapsed()"
      >
        <div class="h-16 px-4 flex items-center justify-between border-b border-white/10">
          @if (!collapsed()) {
            <a routerLink="/admin/dashboard" class="truncate">
              <ef-brand-logo size="sm" />
            </a>
          }
          <button
            type="button"
            (click)="collapsed.update(v => !v)"
            class="p-2 rounded-sm text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
            [attr.aria-label]="collapsed() ? 'Déplier le menu' : 'Réduire le menu'"
          >
            @if (collapsed()) {
              <svg lucidePanelLeftOpen [size]="18"></svg>
            } @else {
              <svg lucidePanelLeftClose [size]="18"></svg>
            }
          </button>
        </div>

        <nav class="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Menu administration">
          @for (item of navItems; track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="bg-[#E50914]/15 text-white border-[#E50914]"
              class="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 border-s-2 border-transparent transition-colors"
              [title]="item.label"
            >
              @switch (item.icon) {
                @case ('dashboard') { <svg lucideLayoutDashboard [size]="18" class="shrink-0"></svg> }
                @case ('activities') { <svg lucideDumbbell [size]="18" class="shrink-0"></svg> }
                @case ('coaches') { <svg lucideUsers [size]="18" class="shrink-0"></svg> }
                @case ('schedule') { <svg lucideCalendar [size]="18" class="shrink-0"></svg> }
                @case ('memberships') { <svg lucideCreditCard [size]="18" class="shrink-0"></svg> }
                @case ('gallery') { <svg lucideImage [size]="18" class="shrink-0"></svg> }
                @case ('news') { <svg lucideNewspaper [size]="18" class="shrink-0"></svg> }
                @case ('messages') { <svg lucideMail [size]="18" class="shrink-0"></svg> }
                @case ('registrations') { <svg lucideUserCheck [size]="18" class="shrink-0"></svg> }
                @case ('settings') { <svg lucideSettings [size]="18" class="shrink-0"></svg> }
              }
              @if (!collapsed()) {
                <span class="truncate">{{ item.label }}</span>
              }
            </a>
          }
        </nav>

        <div class="p-3 border-t border-white/10 space-y-1">
          <a
            routerLink="/"
            target="_blank"
            class="flex items-center gap-3 px-3 py-2 rounded-sm text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/5"
          >
            <svg lucideExternalLink [size]="16" class="shrink-0"></svg>
            @if (!collapsed()) {
              <span>Voir le site public</span>
            }
          </a>
        </div>
      </aside>

      <!-- Mobile Sidebar Drawer -->
      @if (mobileOpen()) {
        <div class="fixed inset-0 z-50 lg:hidden flex">
          <div class="fixed inset-0 bg-black/75" (click)="mobileOpen.set(false)"></div>
          <aside class="relative z-10 w-64 max-w-[80vw] bg-[#101015] border-e border-white/10 flex flex-col">
            <div class="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <ef-brand-logo size="sm" />
              <button
                type="button"
                (click)="mobileOpen.set(false)"
                class="p-2 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Fermer"
              >
                <svg lucideX [size]="20"></svg>
              </button>
            </div>
            <nav class="flex-1 p-3 space-y-1 overflow-y-auto">
              @for (item of navItems; track item.route) {
                <a
                  [routerLink]="item.route"
                  routerLinkActive="bg-[#E50914]/15 text-white border-[#E50914]"
                  (click)="mobileOpen.set(false)"
                  class="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-medium text-zinc-400 hover:text-white border-s-2 border-transparent"
                >
                  <span>{{ item.label }}</span>
                </a>
              }
            </nav>
          </aside>
        </div>
      }

      <!-- Main Column -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Top Header -->
        <header class="h-16 border-b border-white/10 bg-[#101015]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div class="flex items-center gap-3 min-w-0">
            <button
              type="button"
              (click)="mobileOpen.set(true)"
              class="lg:hidden p-2 rounded-sm border border-white/10 text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Menu"
            >
              <svg lucideMenu [size]="18"></svg>
            </button>

            <!-- Breadcrumb -->
            <nav class="flex items-center gap-1.5 text-xs sm:text-sm text-zinc-400 truncate" aria-label="Fil d'Ariane">
              <a routerLink="/admin/dashboard" class="hover:text-white">Admin</a>
              <svg lucideChevronRight [size]="14" class="shrink-0 text-zinc-600"></svg>
              <span class="font-semibold text-white truncate">{{ currentSectionLabel() }}</span>
            </nav>
          </div>

          <div class="flex items-center gap-3 shrink-0">
            <span class="hidden sm:inline-block rounded-sm border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
              {{ auth.user().email }}
            </span>

            <button
              type="button"
              (click)="onLogout()"
              class="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white transition-colors cursor-pointer"
            >
              <svg lucideLogOut [size]="14"></svg>
              <span class="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </header>

        <!-- Content Outlet -->
        <main class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <router-outlet />
        </main>
      </div>

      <!-- Toast Notifications -->
      <div class="fixed bottom-4 end-4 z-50 flex flex-col gap-2 max-w-sm">
        @for (toast of toastService.toasts(); track toast.id) {
          <div
            role="status"
            class="flex items-center justify-between gap-3 rounded-sm border px-4 py-3 text-xs sm:text-sm shadow-2xl backdrop-blur-md"
            [class.bg-emerald-950/95]="toast.type === 'success'"
            [class.border-emerald-500/40]="toast.type === 'success'"
            [class.text-emerald-100]="toast.type === 'success'"
            [class.bg-red-950/95]="toast.type === 'error'"
            [class.border-[#E50914]/60]="toast.type === 'error'"
            [class.text-red-100]="toast.type === 'error'"
            [class.bg-zinc-900/95]="toast.type === 'info'"
            [class.border-white/15]="toast.type === 'info'"
            [class.text-zinc-100]="toast.type === 'info'"
          >
            <span>{{ toast.text }}</span>
            <button type="button" (click)="toastService.dismiss(toast.id)" class="opacity-70 hover:opacity-100 cursor-pointer">
              <svg lucideX [size]="14"></svg>
            </button>
          </div>
        }
      </div>
    </div>
  `,
})
export class AdminLayoutComponent {
  readonly auth = inject(AuthService);
  readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  readonly collapsed = signal(false);
  readonly mobileOpen = signal(false);
  readonly currentSectionLabel = signal('Tableau de bord');

  readonly navItems: readonly AdminNavLink[] = [
    { route: '/admin/dashboard', label: 'Tableau de bord', icon: 'dashboard' },
    { route: '/admin/activities', label: 'Activités', icon: 'activities' },
    { route: '/admin/coaches', label: 'Coachs', icon: 'coaches' },
    { route: '/admin/schedule', label: 'Planning', icon: 'schedule' },
    { route: '/admin/memberships', label: 'Abonnements', icon: 'memberships' },
    { route: '/admin/gallery', label: 'Galerie & Photos', icon: 'gallery' },
    { route: '/admin/news', label: 'Actualités', icon: 'news' },
    { route: '/admin/messages', label: 'Messages', icon: 'messages' },
    { route: '/admin/registrations', label: 'Préinscriptions', icon: 'registrations' },
    { route: '/admin/settings', label: 'Paramètres', icon: 'settings' },
  ];

  constructor() {
    this.updateBreadcrumb(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateBreadcrumb(e.urlAfterRedirects);
        this.mobileOpen.set(false);
      });
  }

  private updateBreadcrumb(url: string): void {
    const match = this.navItems.find((item) => url.startsWith(item.route));
    this.currentSectionLabel.set(match ? match.label : 'Tableau de bord');
  }

  onLogout(): void {
    this.auth.logout().subscribe(() => {
      this.toastService.show('Session fermée avec succès.', 'info');
      this.router.navigate(['/admin/login']);
    });
  }
}
