import { computed, inject, Service, signal } from '@angular/core';
import { finalize } from 'rxjs';

import type { ApiError } from '../../core/api/api-error';
import type { Pagination, Payment, PaymentsQuery, PaymentSummary } from '../../core/models';

import { PaymentApi } from './data-access/payment.api';

@Service()
export class PaymentService {
  private readonly paymentApi = inject(PaymentApi);

  private readonly _payments = signal<Payment[]>([]);
  private readonly _paymentSummary = signal<PaymentSummary | null>(null);

  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly payments = this._payments.asReadonly();
  readonly paymentSummary = this._paymentSummary.asReadonly();

  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  private readonly _pagination = signal<Pagination | null>(null);
  readonly pagination = this._pagination.asReadonly();

  readonly hasMore = computed(() => {
    const p = this._pagination();
    return p !== null && this._payments().length < p.totalCount;
  });

  // get All Payments
  loadPayments(query: PaymentsQuery = {}): void {
    this._loading.set(true);
    this._error.set(null);

    this.paymentApi
      .getMyPayments(query)
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (data) => {
          this._payments.set(Array.isArray(data) ? data : []);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
        },
      });
  }

  // get payment summary
  loadPaymentSummary(): void {
    this._loading.set(true);
    this._error.set(null);

    this.paymentApi
      .getMySummaryPayments()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (data) => {
          this._paymentSummary.set(data);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
        },
      });
  }
}
