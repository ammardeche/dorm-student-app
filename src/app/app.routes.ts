import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'splash', pathMatch: 'full' },
  {
    path: 'splash',
    loadComponent: () => import('./features/auth/pages/splash/splash.page').then((m) => m.SplashPage),
  },
  {
    path: '',
    loadChildren: () => import('./layout/tabs/tabs.routes').then((m) => m.routes),
  },
];
