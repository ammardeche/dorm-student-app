import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () => import('../../features/home/pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'payments',
        loadChildren: () => import('../../features/payments/payments.routes').then((m) => m.PAYMENTS_ROUTES),
      },
      {
        path: 'stay',
        loadChildren: () => import('../../features/stay/stay.routes').then((m) => m.STAY_ROUTES),
      },
      {
        path: 'more',
        loadChildren: () => import('../../features/profile/profile.routes').then((m) => m.PROFILE_ROUTES),
      },
      { path: '', redirectTo: '/tabs/home', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/home', pathMatch: 'full' },
];
