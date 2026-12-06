import { Routes } from '@angular/router';
import { adminAuthGuard } from '../core/guards/admin-auth.guard';
import { AdminLayoutComponent } from './layout/admin-layout.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/admin-login.page').then((m) => m.AdminLoginPage),
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [adminAuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        data: { breadcrumb: 'Tableau de bord' },
        loadComponent: () =>
          import('./pages/dashboard/admin-dashboard.page').then((m) => m.AdminDashboardPage),
      },
      {
        path: 'activities',
        data: { breadcrumb: 'Activités' },
        loadComponent: () =>
          import('./pages/activities/admin-activities.page').then((m) => m.AdminActivitiesPage),
      },
      {
        path: 'coaches',
        data: { breadcrumb: 'Coachs' },
        loadComponent: () =>
          import('./pages/coaches/admin-coaches.page').then((m) => m.AdminCoachesPage),
      },
      {
        path: 'schedule',
        data: { breadcrumb: 'Planning' },
        loadComponent: () =>
          import('./pages/schedule/admin-schedule.page').then((m) => m.AdminSchedulePage),
      },
      {
        path: 'memberships',
        data: { breadcrumb: 'Abonnements' },
        loadComponent: () =>
          import('./pages/memberships/admin-memberships.page').then((m) => m.AdminMembershipsPage),
      },
      {
        path: 'gallery',
        data: { breadcrumb: 'Galerie & Photos' },
        loadComponent: () =>
          import('./pages/gallery/admin-gallery.page').then((m) => m.AdminGalleryPage),
      },
      {
        path: 'news',
        data: { breadcrumb: 'Actualités' },
        loadComponent: () => import('./pages/news/admin-news.page').then((m) => m.AdminNewsPage),
      },
      {
        path: 'messages',
        data: { breadcrumb: 'Messages' },
        loadComponent: () =>
          import('./pages/messages/admin-messages.page').then((m) => m.AdminMessagesPage),
      },
      {
        path: 'registrations',
        data: { breadcrumb: 'Préinscriptions' },
        loadComponent: () =>
          import('./pages/registrations/admin-registrations.page').then(
            (m) => m.AdminRegistrationsPage,
          ),
      },
      {
        path: 'settings',
        data: { breadcrumb: 'Paramètres' },
        loadComponent: () =>
          import('./pages/settings/admin-settings.page').then((m) => m.AdminSettingsPage),
      },
    ],
  },
];
