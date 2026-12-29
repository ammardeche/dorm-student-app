import { inject, Service, signal } from '@angular/core';
import { finalize } from 'rxjs';

import type { ApiError } from '../../../../core/api/api-error';
import type { Payment } from '../../../../core/models';
import { PaymentApi } from '../../data-access/payment.api';

@Service()
export class PaymentDetailService {
  paymentApi = inject(PaymentApi);

  private readonly _payment = signal<Payment | null>(null);

  readonly payment = this._payment.asReadonly();

  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  loadPayment(id: number): void {
    this._payment.set(null);
    this._error.set(null);
    this._loading.set(true);
    this.paymentApi
      .getMyPayment(id)
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (payment) => {
          this._payment.set(payment);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
        },
      });
  }
}
