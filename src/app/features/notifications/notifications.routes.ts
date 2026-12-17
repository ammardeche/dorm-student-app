import type { Routes } from '@angular/router';

export const NOTIFICATIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/notifications/notifications.page').then((m) => m.NotificationsPage),
  },

  {
    path: ':id',
    loadComponent: () =>
      import('./pages/notification-detail/notification-detail.page').then((m) => m.NotificationDetailPage),
  },
];
