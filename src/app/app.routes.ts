import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layout/public-layout.component';

export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'a-propos',
        loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage),
      },
      {
        path: 'activites',
        loadComponent: () => import('./pages/activities/activities.page').then((m) => m.ActivitiesPage),
      },
      {
        path: 'planning',
        loadComponent: () => import('./pages/schedule/schedule.page').then((m) => m.SchedulePage),
      },
      {
        path: 'abonnements',
        loadComponent: () => import('./pages/pricing/pricing.page').then((m) => m.PricingPage),
      },
      {
        path: 'galerie',
        loadComponent: () => import('./pages/gallery/gallery.page').then((m) => m.GalleryPage),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage),
      },
      {
        path: 'rejoindre',
        loadComponent: () =>
          import('./pages/registration/registration.page').then((m) => m.RegistrationPage),
      },
      {
        path: 'mentions-legales',
        loadComponent: () => import('./pages/legal/legal.page').then((m) => m.LegalPage),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
