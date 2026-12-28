import type { Routes } from '@angular/router';

export const PAYMENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/payments/payments.page').then((m) => m.PaymentsPage),
  },
  {
    path: ':id/blik',
    loadComponent: () => import('./pages/blik-payment/blik-payment.page').then((m) => m.BlikPaymentPage),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/payment-detail/payment-detail.page').then((m) => m.PaymentDetailPage),
  },
];
