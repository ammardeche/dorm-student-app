import type { Routes } from '@angular/router';

export const PAYMENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/reports/reports.page').then((m) => m.ReportsPage),
  },
  {
    path: 'create-report',
    loadComponent: () => import('./pages/report-create/report-create.page').then((m) => m.ReportCreatePage),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/report-detail/report-detail.page').then((m) => m.ReportDetailPage),
  },

  {
    path: 'report-submitted',
    loadComponent: () => import('./pages/report-submitted/report-submitted.page').then((m) => m.ReportSubmittedPage),
  },
];
