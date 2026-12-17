// TODO: the routes of the profile feature (lazy loaded from app.routes.ts).
import type { Routes } from '@angular/router';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/profile/profile.page').then((m) => m.ProfilePage),
  },
  {
    path: 'personal-info',
    loadComponent: () => import('./pages/personal-info/personal-info.page').then((m) => m.PersonalInfoPage),
  },
  {
    path: 'change-password',
    loadComponent: () => import('./pages/change-password/change-password.page').then((m) => m.ChangePasswordPage),
  },
  {
    path: 'password-changed',
    loadComponent: () => import('./pages/password-changed/password-changed.page').then((m) => m.PasswordChangedPage),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: 'reports',
    loadChildren: () => import('../reports/reports.routes').then((m) => m.PAYMENTS_ROUTES),
  },
];
