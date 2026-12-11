import type { Routes } from '@angular/router';

export const ONBOARDING_ROUTES: Routes = [
  { path: '', redirectTo: 'slides', pathMatch: 'full' },

  {
    path: 'language',
    loadComponent: () => import('./pages/language/language.page').then((m) => m.LanguagePage),
  },

  {
    path: 'slides',
    loadComponent: () => import('./pages/slides/slides.page').then((m) => m.SlidesPage),
  },
  // language route comes in the next step
];
