// TODO: the routes of the stay feature (lazy loaded from app.routes.ts).
import type { Routes } from '@angular/router';

export const STAY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/stay/stay.page').then((m) => m.StayPage),
  },
  {
    path: 'invite',
    loadComponent: () => import('./pages/invite-guest/invite-guest.page').then((m) => m.InviteGuestPage),
  },
];
