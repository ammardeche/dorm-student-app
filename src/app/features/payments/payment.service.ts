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
  private readonly _loadingMore = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly payments = this._payments.asReadonly();
  readonly paymentSummary = this._paymentSummary.asReadonly();

  readonly loading = this._loading.asReadonly();
  readonly loadingMore = this._loadingMore.asReadonly();
  readonly error = this._error.asReadonly();

  private readonly _pagination = signal<Pagination | null>(null);
  readonly pagination = this._pagination.asReadonly();

  readonly hasMore = computed(() => {
    // get the pagination
    const p = this._pagination();
    // check if the pagination is does not null and the payment less the total count
    return p !== null && this.payments().length < p.totalCount;
  });

  // the filter of the last load, so loadMore asks for the same list
  private lastQuery: PaymentsQuery = {};

  // get the first page of payments (replaces the list)
  loadPayments(query: PaymentsQuery = {}): void {
    this.lastQuery = query;
    this._loading.set(true);
    this._error.set(null);

    this.paymentApi
      .getMyPayments({ ...query, pageIndex: 1 })
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (page) => {
          this._payments.set(page.items);
          this._pagination.set(page.pagination);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
        },
      });
  }

  // get the next page and add it at the end of the list
  loadMore(): void {
    const p = this._pagination();

    // ignore taps when nothing is left or a request is already running
    if (!p || !this.hasMore() || this._loading() || this._loadingMore()) {
      return;
    }

    this._loadingMore.set(true);

    this.paymentApi
      .getMyPayments({ ...this.lastQuery, pageIndex: p.pageIndex + 1 })
      .pipe(finalize(() => this._loadingMore.set(false)))
      .subscribe({
        next: (page) => {
          this._payments.update((old) => [...old, ...page.items]);
          this._pagination.set(page.pagination);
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
