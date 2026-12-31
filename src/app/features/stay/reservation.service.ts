import { inject, Service, signal } from '@angular/core';
import type { Subscription } from 'rxjs';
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
  private readonly _offline = signal<boolean>(false);
  private readonly _loadedOnce = signal<boolean>(false);

  readonly reservation = this._reservation.asReadonly();

  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly offline = this._offline.asReadonly();
  readonly loadedOnce = this._loadedOnce.asReadonly();

  private activeRequest?: Subscription;

  loadActiveReservation(): void {
    this.activeRequest?.unsubscribe();

    this._loading.set(true);
    this._error.set(null);
    this._offline.set(false);

    this.activeRequest = this.reservationApi
      .getActive()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (data) => {
          this._reservation.set(data);
          this._loadedOnce.set(true);
        },
        error: (err: ApiError) => {
          if (err.isOffline) {
            this._offline.set(true);
          } else {
            this._error.set(err.message);
          }
          this._loadedOnce.set(true);
        },
      });
  }
}
