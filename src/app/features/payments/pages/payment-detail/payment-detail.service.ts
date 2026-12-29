import { inject, Service, signal } from '@angular/core';
import { finalize, type Subscription } from 'rxjs';

import type { ApiError } from '../../../../core/api/api-error';
import type { Payment } from '../../../../core/models';
import { PaymentApi } from '../../data-access/payment.api';

@Service()
export class PaymentDetailService {
  private readonly paymentApi = inject(PaymentApi);

  private currentRequest?: Subscription;

  private readonly _payment = signal<Payment | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);
  // true when the server could not be reached (then the page shows <app-no-connection>)
  private readonly _offline = signal(false);

  readonly payment = this._payment.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly offline = this._offline.asReadonly();

  loadPayment(id: number): void {
    // this line to cancel the old request
    this.currentRequest?.unsubscribe();

    this._payment.set(null);
    this._error.set(null);
    this._offline.set(false);
    this._loading.set(true);

    this.currentRequest = this.paymentApi
      .getMyPayment(id)
      .pipe(finalize(() => this._loading.set(false)))

      .subscribe({
        next: (payment) => {
          this._payment.set(payment);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
          this._offline.set(err.isOffline);
        },
      });
  }
}
