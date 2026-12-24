import type { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  // MVP: the app always starts at the splash screen
  { path: '', redirectTo: 'splash', pathMatch: 'full' },

  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'splash',
    loadComponent: () => import('./features/auth/pages/splash/splash.page').then((m) => m.SplashPage),
  },
  {
    path: 'onboarding',
    loadChildren: () => import('./features/onboarding/onboarding.routes').then((m) => m.ONBOARDING_ROUTES),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadChildren: () => import('./layout/tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'slides',
    loadComponent: () => import('./features/onboarding/pages/slides/slides.page').then((m) => m.SlidesPage),
  },
  {
    path: 'language',
    loadComponent: () => import('./features/onboarding/pages/language/language.page').then((m) => m.LanguagePage),
  },
  // MVP safety net: an unknown URL goes to Home instead of a blank screen
  { path: '**', redirectTo: 'tabs/home' },
];
