// features/more/more.routes.ts
import type { Routes } from '@angular/router';

export const MORE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/more/more.page').then((m) => m.MorePage),
  },
  // {
  //   path: 'invites',
  //   loadChildren: () => import('../invites/invites.routes').then((m) => m.INVITES_ROUTES),
  // },
  // {
  //   path: 'reports',
  //   loadChildren: () => import('../reports/reports.routes').then((m) => m.REPORTS_ROUTES),
  // },
  // {
  //   path: 'notifications',
  //   loadChildren: () => import('../notifications/notifications.routes').then((m) => m.NOTIFICATIONS_ROUTES),
  // },
  {
    path: 'profile',
    loadChildren: () => import('../profile/profile.routes').then((m) => m.PROFILE_ROUTES),
  },
  // settings and change-password: inside profile routes or here, your choice
];
