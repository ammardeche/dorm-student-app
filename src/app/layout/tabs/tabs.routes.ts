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
        loadChildren: () => import('../../features/more/more.routes').then((m) => m.MORE_ROUTES),
      },
      {
        path: 'notification',
        loadChildren: () =>
          import('../../features/notifications/notifications.routes').then((m) => m.NOTIFICATIONS_ROUTES),
      },
    ],
  },
  // { path: '', redirectTo: '/tabs/home', pathMatch: 'full' },
];
