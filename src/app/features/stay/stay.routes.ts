// TODO: the routes of the stay feature (lazy loaded from app.routes.ts).
import type { Routes } from '@angular/router';

export const STAY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/stay/stay.page').then((m) => m.StayPage),
  },

  {
    path: 'history',
    loadComponent: () =>
      import('./pages/reservation-history/reservation-history.page').then((m) => m.ReservationHistoryPage),
  },
  {
    path: 'history/:id',
    loadComponent: () => import('./pages/past-stay/past-stay.page').then((m) => m.PastStayPage),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/stay-detail/stay-detail.page').then((m) => m.StayDetailPage),
  },
];
