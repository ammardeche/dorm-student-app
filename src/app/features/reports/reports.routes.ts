import type { Routes } from '@angular/router';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/reports/reports.page').then((m) => m.ReportsPage),
  },
  {
    path: 'create-report',
    loadComponent: () => import('./pages/report-create/report-create.page').then((m) => m.ReportCreatePage),
  },
  // this one must stay BEFORE ':id', or the router reads "report-submitted" as an id
  {
    path: 'report-submitted',
    loadComponent: () => import('./pages/report-submitted/report-submitted.page').then((m) => m.ReportSubmittedPage),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/report-detail/report-detail.page').then((m) => m.ReportDetailPage),
  },
];
