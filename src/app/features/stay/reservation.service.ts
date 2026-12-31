import { inject, Service, signal } from '@angular/core';
import { finalize } from 'rxjs';

import type { ApiError } from '../../core/api/api-error';
import type { Reservation } from '../../core/models';

import { ReservationApi } from './data-access/reservation.api';

@Service()
export class ReservationService {
  private readonly reservationApi = inject(ReservationApi);

  private readonly _reservation = signal<Reservation | null>(null);

  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly reservation = this._reservation.asReadonly();

  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  loadActiveReservation(): void {
    this._loading.set(true);
    this._error.set(null);

    this.reservationApi
      .getActive()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (data) => {
          this._reservation.set(data);
        },
        error: (err: ApiError) => {
          this._error.set(err.message);
        },
      });
  }
}
